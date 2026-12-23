import test from 'node:test';
import assert from 'node:assert/strict';
import plugin from '../main.js';

const LICENSE="https://creativecommons.org/licenses/by/4.0/";
const ID="licensed_example";
function fixture(overrides={}) {
  return {metadata:{identifier:ID,title:"Example album",creator:["Artist"],mediatype:"audio",collection:["opensource_audio"],licenseurl:LICENSE,...overrides},files:[
    {name:"02 Song_128kb.mp3",title:"Song 2",track:"2",length:"2:05",format:"128Kbps MP3",size:"10000",source:"original"},
    {name:"02 Song_64kb.mp3",title:"Song 2",track:"2",length:"2:05",format:"64Kbps MP3",size:"10000",original:"02 Song_128kb.mp3"},
    {name:"01 Song.mp3",title:"Song 1",track:"1",length:"70.5",format:"VBR MP3",size:"10000"},
    {name:"private.mp3",size:"100",private:"true"},
    {name:"../escape.mp3",size:"100"},
    {name:"audio.ogg",size:"100"}
  ]};
}
async function setup({data=fixture(),searchDocs,settings={},status=200}={}) {
  const calls=[];
  await plugin.init({settings,request:async params=>{
    calls.push(params);
    const url=new URL(params.url);
    assert.equal(url.origin,"https://archive.org");
    assert.equal(params.method,"GET");
    assert.equal(params.responseType,"json");
    assert.ok(params.headers["User-Agent"]);
    if(status!==200)return {ok:false,status};
    if(url.pathname === "/advancedsearch.php")return {ok:true,status,data:{response:{numFound:80,docs:searchDocs??[
      {identifier:ID,title:"Example album",licenseurl:LICENSE,creator:"Artist"},
      {identifier:"unlicensed",title:"No license"},
      {identifier:"restricted",title:"Restricted",licenseurl:LICENSE,"access-restricted-item":"true"},
      {identifier:"spoof",title:"Spoof",licenseurl:"https://creativecommons.org.evil.test/licenses/by/4.0/"}
    ]}}};
    return {ok:true,status,data};
  }});
  return calls;
}

test("uses fixed public search, filters unlicensed & restricted items, paginates",async()=>{
  const calls=await setup();
  const r=await plugin.search({keyword:"piano",page:2,pageSize:10});
  assert.equal(r.playlists.length,1);
  assert.equal(r.playlists[0].id,ID);
  assert.equal(r.hasMore,true);
  const url=new URL(calls[0].url);
  assert.match(url.searchParams.get("q"),/collection:opensource_audio AND mediatype:audio/);
  assert.match(url.searchParams.get("q"),/title:"piano"/);
  assert.equal(url.searchParams.get("page"),"2");
  assert.ok(r.playlists[0].description.includes(LICENSE));
});

test("audiobook mode restricts search to LibriVox",async()=>{
  const calls=await setup({settings:{collection:"audiobooks"}});
  await plugin.search({keyword:"Alice"});
  assert.match(new URL(calls[0].url).searchParams.get("q"),/^collection:librivoxaudio/);
});
test("playlist sorts chapters/tracks, deduplicates derivatives and excludes unsafe files",async()=>{
  const calls=await setup();
  const r=await plugin.getPlaylist({id:ID});
  assert.equal(r.trackCount,2);
  assert.deepEqual(r.tracks.map(t=>t.name),["Song 1","Song 2"]);
  assert.deepEqual(r.tracks.map(t=>t.duration),[70500,125000]);
  assert.equal(r.tracks[1].extra.license,LICENSE);
  const song=await plugin.getSongUrl({id:r.tracks[1].id});
  assert.equal(song.url,"https://archive.org/download/licensed_example/02%20Song_128kb.mp3");
  assert.equal(song.codec,"mp3");
  assert.equal(calls.length,1);
});
test("track IDs survive reinit and metadata checked again",async()=>{
  await setup();
  const id=(await plugin.getPlaylist({id:ID})).tracks[0].id;
  const calls=await setup();
  assert.ok(await plugin.getSongUrl({id}));
  assert.equal(calls.length,1);
});
test("restricted source or absent license cannot yield playback, even when ID constructed",async()=>{
  for (const meta of [{licenseurl:undefined},{"access-restricted-item":"true"},{collection:["other"]}]) {
    await setup({data:fixture(meta)});
    assert.equal(await plugin.getSongUrl({id:"licensed_example|01%20Song.mp3"}),null);
  }
});
test("forged file not listed, private files and path traversal rejected",async()=>{
  const calls=await setup();
  for(const id of ["bad","https%3A%2F%2Fprivate|a.mp3","licensed_example|..%2Fa.mp3","licensed_example|a.ogg"]){
    assert.equal(await plugin.getSongUrl({id}),null);
  }
  assert.equal(calls.length,0);
  assert.equal(await plugin.getSongUrl({id:"licensed_example|private.mp3"}),null);
  assert.equal(await plugin.getSongUrl({id:"licensed_example|not-there.mp3"}),null);
});
test("search escapes query injection and clamps page sizes",async()=>{
  const calls=await setup();
  await plugin.search({keyword:'a" OR collection:*',page:-1,pageSize:999});
  const url=new URL(calls[0].url);
  assert.equal(url.searchParams.get("rows"),"40");
  assert.equal(url.searchParams.get("page"),"1");
  assert.ok(!url.searchParams.get("q").includes("collection:*"));
});
test("rate limit gives readable failure without repeated call",async()=>{
  const calls=await setup({status:429});
  await assert.rejects(()=>plugin.search({keyword:"x"}),/稍后重试/);
  assert.equal(calls.length,1);
});
