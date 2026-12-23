/*
 * WinPlayer source for explicitly licensed, publicly downloadable Internet Archive audio.
 * All network access uses ctx.request and the documented public archive.org APIs.
 */
const BASE = "https://archive.org";
const UA = "WinPlayer-Archive-Open-Audio/1.0 (https://github.com/WinPlayer-dev/WinPlayer)";
const MAX_TRACKS = 300;
const CACHE_TTL = 5 * 60 * 1000;
const MAX_CACHE = 24;
let context;
let lastRequestAt = 0;
let requestGate = Promise.resolve();
const cache = new Map();
const inflight = new Map();

function str(value, limit = 300) {
  if (Array.isArray(value)) value = value.join(" / ");
  if (typeof value !== "string" && typeof value !== "number") return "";
  return String(value).replace(/<[^>]*>/g, " ").replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim().slice(0, limit);
}
function list(value) { return Array.isArray(value) ? value : value == null ? [] : [value]; }
function artists(value) { return list(value).map(v => str(v)).filter(Boolean).slice(0, 12); }
function isId(id) {
  return typeof id === "string" && /^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/.test(id) && id !== "." && id !== "..";
}
function isFile(name) {
  return typeof name === "string" && name.length > 0 && name.length <= 600 &&
    !/[\\\u0000-\u001f\u007f]/.test(name) &&
    name.split("/").every(part => part !== "" && part !== "." && part !== "..") &&
    /\.mp3$/i.test(name);
}
function truthy(value) {
  return value === true || value === 1 || /^(?:true|1|yes)$/i.test(String(value ?? ""));
}
function licenseOf(value) {
  // Require explicit CC/Public Domain license metadata, not just a collection name.
  for (const raw of list(value)) {
    if (typeof raw !== "string") continue;
    try {
      const u = new URL(raw.trim());
      if (!["http:", "https:"].includes(u.protocol) || u.username || u.password || u.port ||
          !["creativecommons.org", "www.creativecommons.org"].includes(u.hostname)) continue;
      const path = u.pathname.toLowerCase();
      if (/^\/licenses\/(?:by|by-sa|by-nd|by-nc|by-nc-sa|by-nc-nd)\/[0-9]+\.[0-9]+(?:\/[a-z-]+)?\/?$/.test(path) ||
          /^\/publicdomain\/(?:zero|mark)\/[0-9]+\.[0-9]+\/?$/.test(path) ||
          /^\/licenses\/publicdomain\/?$/.test(path)) return "https://creativecommons.org" + u.pathname;
    } catch {}
  }
  return null;
}
function restricted(metadata, response) {
  return truthy(response?.is_dark) || truthy(metadata?.["access-restricted-item"]) ||
    truthy(metadata?.restricted) || truthy(metadata?.private) || truthy(metadata?.is_dark);
}
function collection() {
  return context?.settings?.collection === "audiobooks" ? "librivoxaudio" : "opensource_audio";
}
function size(value, fallback = 20) {
  const n = Number(value ?? fallback);
  return Number.isFinite(n) ? Math.max(5, Math.min(40, Math.trunc(n))) : fallback;
}
function pageNo(value) {
  const n = Number(value);
  return Number.isFinite(n) ? Math.max(1, Math.min(100, Math.trunc(n))) : 1;
}
function phrase(keyword) {
  // Quote literal text and remove query operators supplied by search input.
  return str(keyword, 80).replace(/["\\:*?~^{}\[\]()]/g, " ").replace(/\s+/g, " ").trim();
}
function cover(id) { return `${BASE}/services/img/${encodeURIComponent(id)}`; }
function pageLink(id) { return `${BASE}/details/${encodeURIComponent(id)}`; }
function downloadLink(id, file) {
  return `${BASE}/download/${encodeURIComponent(id)}/${file.split("/").map(encodeURIComponent).join("/")}`;
}
function trackId(id, file) { return `${encodeURIComponent(id)}|${encodeURIComponent(file)}`; }
function decodeTrack(id) {
  if (typeof id !== "string" || id.length > 2500) return null;
  const parts = id.split("|");
  if (parts.length !== 2) return null;
  try {
    const item = decodeURIComponent(parts[0]), file = decodeURIComponent(parts[1]);
    return isId(item) && isFile(file) ? {item,file} : null;
  } catch { return null; }
}
function sleep(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }
async function api(path) {
  if (!context) throw new Error("音源尚未初始化");
  if (!path.startsWith("/advancedsearch.php?") && !path.startsWith("/metadata/")) {
    throw new Error("无效的 Archive API 路径");
  }
  // Serialize requests and leave a small interval for the public service.
  const task = requestGate.then(async () => {
    const delay = Math.max(0, 350 - (Date.now() - lastRequestAt));
    if (delay) await sleep(delay);
    lastRequestAt = Date.now();
    const res = await context.request({url:BASE + path, method:"GET",
      headers:{"User-Agent":UA, Accept:"application/json"}, responseType:"json",timeout:12000});
    if (!res?.ok) throw new Error(res?.status === 429 ? "Archive 请求频繁，请稍后重试" : `Archive 请求失败 (HTTP ${res?.status ?? "?"})`);
    const data = res.data;
    if (!data || typeof data !== "object" || data.error) throw new Error("Archive 暂时无法返回有效数据");
    return data;
  });
  requestGate = task.then(() => {}, () => {});
  return task;
}
function asPlaylist(doc) {
  if (!isId(doc?.identifier)) return null;
  const license = licenseOf(doc.licenseurl);
  if (!license || restricted(doc)) return null;
  const name = str(doc.title) || doc.identifier;
  return {id:doc.identifier, name, creator:artists(doc.creator).join(" / "),
    cover:cover(doc.identifier), description:`开放许可：${license} · ${pageLink(doc.identifier)}`};
}
async function searchCatalog({keyword="",page=1,pageSize}={}) {
  const selected = collection();
  const words = phrase(keyword);
  // Both filter clauses are fixed; metadata is revalidated prior to playback.
  // The public advanced search endpoint supports collection and license filters.
  const licensed = selected === "librivoxaudio" ? "" : " AND licenseurl:http*by*";
  const query = `collection:${selected} AND mediatype:audio${licensed}` +
    (words ? ` AND (title:"${words}" OR creator:"${words}")` : "");
  const rows = size(pageSize, size(context?.settings?.pageSize)), current = pageNo(page);
  const params = new URLSearchParams({q:query, rows:String(rows), page:String(current), output:"json"});
  for (const key of ["identifier","title","creator","licenseurl","access-restricted-item"]) params.append("fl[]",key);
  if (!words) params.append("sort[]","downloads desc");
  const data = await api("/advancedsearch.php?" + params.toString());
  if (!Array.isArray(data.response?.docs)) throw new Error("Archive 搜索格式异常");
  const playlists = data.response.docs.map(asPlaylist).filter(Boolean);
  const count = Number(data.response.numFound);
  const more = Number.isFinite(count) && current*rows < count;
  // Archive search counts include results without verified per-item rights.
  // Do not falsely report that all indexed results are playable.
  return {songs:[], playlists, hasMore:more};
}
function durationMs(value) {
  if (typeof value !== "string" && typeof value !== "number") return undefined;
  const parts = String(value).split(":");
  if (parts.length > 3 || parts.some(p => !/^\d+(?:\.\d+)?$/.test(p))) return undefined;
  const n = parts.reduce((a,p)=>a*60+Number(p),0);
  return Number.isFinite(n) && n>0 && n<604800 ? Math.round(n*1000) : undefined;
}
function qualityRank(file) {
  const rate = Number(file.bitrate);
  if (Number.isFinite(rate) && rate>0) return rate>1000 ? rate/1000 : rate;
  const m = String(file.format ?? "").match(/(\d+)\s*kbps/i);
  if (m) return Number(m[1]);
  if (/vbr/i.test(String(file.format))) return 160;
  return file.source === "original" ? 130 : 110;
}
function availableFiles(data,id) {
  const meta = data.metadata;
  if (!meta || meta.identifier !== id || meta.mediatype !== "audio" || restricted(meta,data) ||
      !licenseOf(meta.licenseurl) || !Array.isArray(data.files)) return [];
  if (!list(meta.collection).some(c=>c==="librivoxaudio"||c==="opensource_audio")) return [];
  return data.files.filter(f=>isFile(f?.name) && !truthy(f.private) && !truthy(f.restricted) &&
    Number(f.size)>0);
}
function distinctTracks(files) {
  const groups = new Map();
  for (const file of files) {
    // Different derivatives of the same original form one playable track.
    const key = typeof file.original === "string" && file.original.length <= 600 && file.original
      ? file.original : file.name;
    const previous = groups.get(key);
    if (!previous || qualityRank(file)>qualityRank(previous)) groups.set(key,file);
  }
  return [...groups.values()].sort((a,b)=>{
    const na=parseInt(a.track,10), nb=parseInt(b.track,10);
    if (Number.isFinite(na)&&Number.isFinite(nb)&&na!==nb) return na-nb;
    return a.name.localeCompare(b.name,undefined,{numeric:true,sensitivity:"base"});
  });
}
async function metadata(id, fresh=false) {
  if (!isId(id)) throw new Error("无效的 Archive 条目 ID");
  const old=cache.get(id);
  if (!fresh && old && Date.now()-old.at<CACHE_TTL) return old.data;
  if (inflight.has(id)) return inflight.get(id);
  const task=api("/metadata/"+encodeURIComponent(id)).then(data=>{
    cache.delete(id); cache.set(id,{at:Date.now(),data});
    while(cache.size>MAX_CACHE) cache.delete(cache.keys().next().value);
    return data;
  }).finally(()=>inflight.delete(id));
  inflight.set(id,task);
  return task;
}
export default {
  async init(ctx) { context=ctx; cache.clear(); inflight.clear(); requestGate=Promise.resolve();lastRequestAt=0; },
  async search(params={}) {
    if (params.type==="artist" || params.type==="album") return {songs:[],playlists:[],albums:[],artists:[],hasMore:false};
    return searchCatalog(params);
  },
  async getRecommendations(params={}) { return searchCatalog({page:params.page,pageSize:12}); },
  async getHotKeywords() {
    return collection()==="librivoxaudio" ? ["Alice","Sherlock Holmes","Poetry"] : ["piano","jazz","ambient"];
  },
  async getPlaylist({id}) {
    const data=await metadata(id);
    const files=distinctTracks(availableFiles(data,id));
    if (!files.length) throw new Error("该条目无明确开放许可的可下载 MP3");
    const meta=data.metadata;
    const title=str(meta.title)||id;
    const license=licenseOf(meta.licenseurl);
    const tracks=files.slice(0,MAX_TRACKS).map(f=>({
      id:trackId(id,f.name),
      name:str(f.title)||str(f.name.replace(/\.mp3$/i,"")),
      artists:artists(f.artist).length?artists(f.artist):artists(meta.creator).length?artists(meta.creator):["未知作者"],
      album:title, cover:cover(id), duration:durationMs(f.length),
      extra:{archiveItem:id, license, sourceUrl:pageLink(id)}
    }));
    return {id,name:title,cover:cover(id),creator:artists(meta.creator).join(" / "),
      description:`开放许可：${license} · ${pageLink(id)}`+(files.length>MAX_TRACKS?`（仅展示前 ${MAX_TRACKS} 个条目）`:""),
      trackCount:tracks.length, tracks};
  },
  async getSongUrl({id}) {
    const decoded=decodeTrack(id);
    if (!decoded) return null;
    const data=await metadata(decoded.item);
    const f=availableFiles(data,decoded.item).find(v=>v.name===decoded.file);
    if (!f) return null;
    return {url:downloadLink(decoded.item,f.name),quality:"standard",codec:"mp3"};
  },
  async dispose() { cache.clear();inflight.clear();context=undefined; }
};
