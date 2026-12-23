import assert from "node:assert/strict";
import test from "node:test";
import plugin from "./main.js";

const page = (overrides = {}, pageOverrides = {}) => ({
  ns: 6, pageid: 123, title: "File:Open piano recording.ogg",
  videoinfo: [{
    mediatype: "AUDIO", mime: "application/ogg", size: 50000, duration: 42.123,
    url: "https://upload.wikimedia.org/wikipedia/commons/a/ab/Open_piano_recording.ogg?utm_source=commons.wikimedia.org",
    extmetadata: {
      LicenseUrl: {value:"https://creativecommons.org/licenses/by-sa/4.0"},
      LicenseShortName: {value:"CC BY-SA 4.0"},
      Artist: {value:"<a>Alice &amp; Bob</a>"},
      Credit: {value:"Own work"},
      Restrictions: {value:""}
    },
    metadata: [{name:"streams",value:[{name:42,value:[{name:"type",value:"Vorbis"}]}]}],
    ...overrides
  }],
  ...pageOverrides
});
const success = data => ({ok:true,status:200,data});
function setup(handler) {
  const calls = [];
  plugin.init({request: async request => {
    const u = new URL(request.url);
    assert.equal(u.origin,"https://commons.wikimedia.org");
    assert.equal(u.pathname,"/w/api.php");
    assert.equal(request.responseType,"json");
    assert.match(request.headers["User-Agent"],/WinPlayerCommonsPlugin/);
    calls.push(u.searchParams);
    return handler(u.searchParams);
  }});
  return calls;
}
const responsePage = p => success({query:{pages:[p]}});
test("search preserves rank and records visible license, attribution, source and duration", async ()=>{
  const calls=setup(q=>q.get("list")
    ? success({continue:{sroffset:10},query:{search:[{ns:6,pageid:123},{ns:6,pageid:456}]}})
    : success({query:{pages:[page({}, {pageid:456}), page()]}}));
  const r=await plugin.search({keyword:"piano",page:2,pageSize:10});
  assert.deepEqual(r.songs.map(s=>s.id),["123","456"]);
  assert.equal(r.songs[0].artists[0],"Alice & Bob");
  assert.equal(r.songs[0].album,"Wikimedia Commons · CC BY-SA 4.0");
  assert.equal(r.songs[0].extra.sourceUrl,"https://commons.wikimedia.org/?curid=123");
  assert.equal(r.songs[0].duration,42123);
  assert.equal(calls[0].get("sroffset"),"10");
  assert.equal(calls[0].get("srsearch"),"filetype:audio piano");
  assert.equal(calls[1].get("pageids"),"123|456");
});
test("valid Vorbis and direct MP3, FLAC",async()=>{
  setup(()=>responsePage(page()));
  assert.deepEqual(await plugin.getSongUrl({id:"123"}),{
    url:"https://upload.wikimedia.org/wikipedia/commons/a/ab/Open_piano_recording.ogg",
    quality:"standard",codec:"vorbis",headers:{"User-Agent":"WinPlayerCommonsPlugin/1.0 (https://github.com/WinPlayer-dev/WinPlayer)"}
  });
  for (const [ext,mime,codec] of [["mp3","audio/mpeg","mp3"],["flac","audio/flac","flac"]]) {
    setup(()=>responsePage(page({mime,url:"https://upload.wikimedia.org/wikipedia/commons/a/ab/test."+ext})));
    assert.equal((await plugin.getSongUrl({id:"123"})).codec,codec);
  }
});
test("uses only declared MP3 derivative from exact original file",async()=>{
  const derivative={src:"https://upload.wikimedia.org/wikipedia/commons/transcoded/a/ab/Open_piano_recording.ogg/Open_piano_recording.ogg.mp3",type:"audio/mpeg",transcodekey:"mp3",height:0,width:0};
  setup(()=>responsePage(page({metadata:[],derivatives:[derivative]})));
  assert.equal((await plugin.getSongUrl({id:"123"})).url,derivative.src);
  setup(()=>responsePage(page({metadata:[],derivatives:[{...derivative,src:derivative.src.replace("Open_piano_recording.ogg.mp3","wrong.mp3")}]})));
  assert.equal(await plugin.getSongUrl({id:"123"}),null);
});
test("rejects unsupported/unlicensed/restricted/ambiguous metadata and unsafe URLs",async()=>{
  const base = page().videoinfo[0].extmetadata;
  const overrides = [
    {duration:0},{duration:Infinity},{size:0},{size:Infinity},{mediatype:"VIDEO"},
    {metadata:[]},{metadata:[{name:"streams",value:[{value:[{name:"type",value:"Opus"}]}]}]},
    {extmetadata:undefined},{extmetadata:{...base,LicenseUrl:{value:"https://creativecommons.org/licenses/by-nc/4.0"}}},
    {extmetadata:{...base,LicenseShortName:{value:"Unknown"}}},{extmetadata:{...base,Artist:{value:""}}},
    {extmetadata:{...base,Restrictions:{value:"Non-copyright restriction"}}},
    {url:"https://upload.wikimedia.org.evil.test/wikipedia/commons/a/ab/x.ogg"},
    {url:"https://upload.wikimedia.org@evil.test/wikipedia/commons/a/ab/x.ogg"},
    {url:"https://upload.wikimedia.org/wikipedia/commons/a/ab/x%2Fy.ogg"},
    {url:"https://upload.wikimedia.org/wikipedia/commons/a/ab/x.ogg?token=secret"},
    {url:"http://upload.wikimedia.org/wikipedia/commons/a/ab/x.ogg"},
    {url:"https://upload.wikimedia.org/wikipedia/commons/a/ab/x.ogg#fragment"}
  ];
  for (const bad of overrides) {
    setup(()=>responsePage(page(bad)));
    assert.equal(await plugin.getSongUrl({id:"123"}),null,JSON.stringify(bad));
  }
});
test("CC0 accepted, unknown license rejected; id must be numeric and exact",async()=>{
  setup(()=>responsePage(page({extmetadata:{
    LicenseUrl:{value:"https://creativecommons.org/publicdomain/zero/1.0/"},
    LicenseShortName:{value:"CC0 1.0"}
  }})));
  assert.equal((await plugin.getSongUrl({id:"123"})).codec,"vorbis");
  const calls=setup(()=>responsePage(page()));
  assert.equal(await plugin.getSongUrl({id:"https://evil.test/123"}),null);
  assert.equal(await plugin.getSongUrl({id:"9007199254740993"}),null);
  assert.equal(calls.length,0);
  assert.equal(await plugin.getSongUrl({id:"124"}),null);
});
test("does not fake results on service errors; search type and empty searches don't call API",async()=>{
  const calls=setup(()=>success({error:{code:"cirrussearch-too-busy-error"}}));
  assert.deepEqual(await plugin.search({keyword:"piano",type:"playlist"}),{songs:[],hasMore:false});
  assert.deepEqual(await plugin.search({keyword:"  "}),{songs:[],hasMore:false});
  assert.equal(calls.length,0);
  await assert.rejects(plugin.search({keyword:"piano"}),/繁忙/);
});
test("rechecks license on playback",async()=>{
  setup(q=>q.get("list") ? success({query:{search:[{ns:6,pageid:123}]}}) : responsePage(page()));
  assert.equal((await plugin.search({keyword:"piano"})).songs.length,1);
  setup(()=>responsePage(page({extmetadata:undefined})));
  assert.equal(await plugin.getSongUrl({id:"123"}),null);
});
