// Wikimedia Commons Action API + TimedMediaHandler.
// Only licensed audio files, only Wikimedia CDN, no account or credentials.
const API = "https://commons.wikimedia.org/w/api.php";
const UA = "WinPlayerCommonsPlugin/1.0 (https://github.com/WinPlayer-dev/WinPlayer)";
const VIDEO_PROPS = "url|size|mime|mediatype|extmetadata|metadata|derivatives";
const SEARCH_LIMIT = 10;
const MAX_OFFSET = 10000;
const MAX_SIZE = 1024 * 1024 * 1024;
const entities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
let context;

function plainText(value, limit = 240) {
  if (typeof value !== "string") return "";
  return value.replace(/<[^>]*>/g, " ").replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (_, code) => {
    if (!code.startsWith("#")) return entities[code.toLowerCase()] || "";
    const num = code[1].toLowerCase() === "x" ? parseInt(code.slice(2),16) : parseInt(code.slice(1),10);
    return num > 0 && num < 0x110000 && !(num >= 0xd800 && num <= 0xdfff) ? String.fromCodePoint(num) : "";
  }).replace(/[\u0000-\u001f\u007f<>]/g," ").replace(/\s+/g," ").trim().slice(0, limit);
}
function field(ext, key) {
  return typeof ext?.[key]?.value === "string" ? ext[key].value : "";
}
function allowedLicense(ext) {
  // Only CC BY, CC BY-SA, CC0, and explicitly marked public domain.
  // Never infer from a missing or unfamiliar declaration.
  if (!ext || field(ext, "Restrictions").trim()) return null;
  const raw = field(ext, "LicenseUrl");
  const short = plainText(field(ext, "LicenseShortName"), 80);
  let u;
  try { u = new URL(raw); } catch { return null; }
  if (!["http:","https:"].includes(u.protocol) || u.username || u.password || u.port || u.search || u.hash) return null;
  if (u.hostname === "creativecommons.org") {
    const match = u.pathname.match(/^\/licenses\/(by|by-sa)\/(1\.0|2\.0|2\.5|3\.0|4\.0)\/?$/i);
    if (match && new RegExp("^CC " + match[1].toUpperCase() + " " + match[2].replace(".","\\.") + "$","i").test(short)) {
      return { name: short, url: "https://creativecommons.org" + u.pathname.replace(/\/$/,"") + "/", requiresAuthor: true };
    }
    if (/^\/publicdomain\/zero\/1\.0\/?$/.test(u.pathname) && /^CC0(?: 1\.0)?$/i.test(short)) {
      return { name: "CC0 1.0", url: "https://creativecommons.org/publicdomain/zero/1.0/", requiresAuthor: false };
    }
    if (/^\/publicdomain\/mark\/1\.0\/?$/.test(u.pathname) && /^(?:Public domain|PDM(?: 1\.0)?)$/i.test(short)) {
      return { name: "Public domain", url: "https://creativecommons.org/publicdomain/mark/1.0/", requiresAuthor: false };
    }
  }
  if (u.hostname === "commons.wikimedia.org" && u.pathname === "/wiki/Help:Public_domain" && /^Public domain$/i.test(short)) {
    return { name: "Public domain", url: "https://commons.wikimedia.org/wiki/Help:Public_domain", requiresAuthor: false };
  }
  return null;
}

function originalUrl(raw) {
  if (typeof raw !== "string" || raw.includes("\\") || /[\u0000-\u0020\u007f]/.test(raw)) return null;
  let u; try { u = new URL(raw); } catch { return null; }
  if (u.protocol !== "https:" || u.host !== "upload.wikimedia.org" || u.username || u.password || u.hash) return null;
  // MediaWiki has optional UTM fields; drop them, and reject all unknown query parameters.
  for (const key of u.searchParams.keys()) if (!["utm_source","utm_campaign","utm_content"].includes(key)) return null;
  const m = /^\/wikipedia\/commons\/([0-9a-f])\/([0-9a-f]{2})\/([^/]+)$/.exec(u.pathname);
  if (!m || m[2][0] !== m[1]) return null;
  let decoded; try { decoded = decodeURIComponent(m[3]); } catch { return null; }
  if (!decoded || /[\/\\\u0000-\u001f\u007f]/.test(decoded) || decoded === "." || decoded === "..") return null;
  u.search = "";
  return u;
}

function derivedMp3(info, original) {
  const originalPath = original.pathname.slice("/wikipedia/commons/".length);
  const filename = originalPath.split("/").pop();
  const expected = "/wikipedia/commons/transcoded/" + originalPath + "/" + filename + ".mp3";
  for (const derivative of Array.isArray(info.derivatives) ? info.derivatives : []) {
    if (derivative?.transcodekey !== "mp3" || derivative.type !== "audio/mpeg" || derivative.height !== 0 || derivative.width !== 0) continue;
    let u; try { u = new URL(derivative.src); } catch { continue; }
    if (u.protocol === "https:" && u.host === "upload.wikimedia.org" && !u.username && !u.password && !u.search && !u.hash && u.pathname === expected) return u.href;
  }
  return null;
}
function vorbisOnly(metadata) {
  const streams = Array.isArray(metadata) && metadata.find(item => item?.name === "streams")?.value;
  return Array.isArray(streams) && streams.length === 1 &&
    Array.isArray(streams[0]?.value) &&
    streams[0].value.find(x => x?.name === "type")?.value === "Vorbis";
}

function parsePage(page) {
  if (page?.ns !== 6 || page.missing || !Number.isSafeInteger(page.pageid) || page.pageid < 1 || !page.title?.startsWith("File:")) return null;
  const info = page.videoinfo?.[0];
  if (!info || info.mediatype !== "AUDIO" || !Number.isFinite(info.duration) || info.duration <= 0 || info.duration > 24*3600 ||
      !Number.isSafeInteger(info.size) || info.size <= 0 || info.size > MAX_SIZE) return null;
  const ext = info.extmetadata;
  const license = allowedLicense(ext);
  if (!license) return null;
  const artist = plainText(field(ext,"Artist"));
  const credit = plainText(field(ext,"Credit"));
  if (license.requiresAuthor && (!artist || /^(?:unknown|unknown author|not known|未知)$/i.test(artist))) return null;
  const original = originalUrl(info.url);
  if (!original) return null;
  let url, codec;
  const mime = info.mime;
  if (/\.mp3$/i.test(original.pathname) && ["audio/mpeg","audio/mp3"].includes(mime)) {
    url = original.href; codec = "mp3";
  } else if (/\.flac$/i.test(original.pathname) && ["audio/flac","audio/x-flac"].includes(mime)) {
    url = original.href; codec = "flac";
  } else if (/\.(ogg|oga)$/i.test(original.pathname) && ["audio/ogg","application/ogg","audio/vorbis"].includes(mime) && vorbisOnly(info.metadata)) {
    url = original.href; codec = "vorbis";
  } else {
    // Official ready-made MP3 transcode only. Never guess a stream URL.
    url = derivedMp3(info, original);
    if (!url) return null;
    codec = "mp3";
  }
  const title = plainText(page.title.slice(5).replace(/_/g," ").replace(/\.[a-z0-9]{2,6}$/i, ""));
  if (!title) return null;
  const sourceUrl = "https://commons.wikimedia.org/?curid=" + page.pageid;
  return {
    track: {
      id: String(page.pageid), name: title,
      artists: [artist || "Wikimedia Commons"],
      album: "Wikimedia Commons · " + license.name,
      duration: Math.round(info.duration * 1000),
      extra: { attribution: artist, credit, licenseName: license.name, licenseUrl: license.url, sourceUrl }
    },
    playback: { url, quality: "standard", codec, headers: { "User-Agent": UA } }
  };
}

async function request(params) {
  const url = new URL(API);
  for (const [k,v] of Object.entries({action:"query",format:"json",formatversion:"2",maxlag:"5",...params})) url.searchParams.set(k,String(v));
  const response = await context.request({
    url: url.href, method: "GET",
    headers: {"User-Agent": UA, Accept: "application/json"},
    timeout: 15000, responseType: "json"
  });
  if (!response?.ok) throw new Error("维基共享资源请求失败（HTTP " + (response?.status || "?") + "）");
  const data = response.data;
  if (!data || typeof data !== "object") throw new Error("维基共享资源返回了无效数据");
  if (data.error) {
    if (/busy|maxlag|ratelimit/i.test(String(data.error.code))) throw new Error("维基共享资源当前繁忙，请稍后重试");
    throw new Error("维基共享资源 API 请求失败");
  }
  if (!data.query || typeof data.query !== "object") throw new Error("维基共享资源响应缺少查询结果");
  return data;
}

async function getPages(ids) {
  if (!ids.length) return [];
  const data = await request({pageids: ids.join("|"), prop:"videoinfo", viprop:VIDEO_PROPS});
  return Array.isArray(data.query.pages) ? data.query.pages : [];
}

export default {
  init(ctx) { context = ctx; },
  async search({keyword, type, page = 1, pageSize = SEARCH_LIMIT} = {}) {
    if (type && type !== "song") return {songs: [], hasMore: false};
    const term = typeof keyword === "string" ? keyword.trim().slice(0,200) : "";
    if (!term) return {songs: [], hasMore: false};
    const limit = Math.min(SEARCH_LIMIT, Math.max(1, Number.isInteger(pageSize) ? pageSize : SEARCH_LIMIT));
    const offset = (Math.max(1,Number.isSafeInteger(page) ? page : 1)-1) * limit;
    if (offset >= MAX_OFFSET) return {songs: [], hasMore: false};
    const result = await request({list:"search", srsearch:"filetype:audio " + term, srnamespace:6, srlimit:limit, sroffset:offset, srprop:""});
    const hits = Array.isArray(result.query.search) ? result.query.search : [];
    const ids = [...new Set(hits.filter(hit=>hit?.ns===6 && Number.isSafeInteger(hit.pageid) && hit.pageid>0).map(hit=>hit.pageid))].slice(0,limit);
    const pages = await getPages(ids);
    const songs = ids.map(id=>parsePage(pages.find(p=>p?.pageid===id))?.track).filter(Boolean);
    return {songs, hasMore:Number.isSafeInteger(result.continue?.sroffset) && result.continue.sroffset>offset && result.continue.sroffset<MAX_OFFSET};
  },
  async getSongUrl({id} = {}) {
    if (typeof id !== "string" || !/^[1-9]\d{0,15}$/.test(id) || !Number.isSafeInteger(Number(id))) return null;
    const pages = await getPages([Number(id)]);
    // Recheck current metadata in case the file has been changed/deleted/relicensed.
    return parsePage(pages.find(p=>p?.pageid === Number(id)))?.playback || null;
  }
};
