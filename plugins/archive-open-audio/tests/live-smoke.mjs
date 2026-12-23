/** Optional live smoke, only public metadata and a tiny byte-range of licensed MP3. */
import {execFileSync, spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
import plugin from '../main.js';

for (const [collection, keyword] of [["audiobooks","Alice"],["music","piano"]]) {
  await plugin.init({settings:{collection,pageSize:5},request:async args=>{
    const result=execFileSync('curl',['-L','--max-time','20','--connect-timeout','8','-sS','-w','\n%{http_code}', '-A',args.headers['User-Agent'],args.url],{encoding:'utf8',maxBuffer:8*1024*1024});
    const split=result.lastIndexOf("\n"),status=Number(result.slice(split+1));
    return {ok:status>=200&&status<300,status,data:JSON.parse(result.slice(0,split))};
  }});
  const result=await plugin.search({keyword,pageSize:5});
  assert.ok(result.playlists.length>0, "no explicitly licensed search results");
  console.log(collection, 'search',result.playlists.length,result.playlists[0].name);
  let playlist;
  // A single reasonable retry for a collection legitimately without downloadable audio.
  for (const row of result.playlists.slice(0,2)) {
    try {playlist=await plugin.getPlaylist({id:row.id});break;} catch (e){console.log('skip',row.id,e.message);}
  }
  assert.ok(playlist?.tracks?.length,"no public MP3");
  const play=await plugin.getSongUrl({id:playlist.tracks[0].id});
  assert.ok(play?.url);
  console.log('playlist',playlist.name,playlist.trackCount,'first',playlist.tracks[0].name,play.url);
  const probe=spawnSync('curl',['-L','--max-time','15','--connect-timeout','8','-sS','--range','0-2047','--max-filesize','131072','-o','/dev/null','-w','%{http_code} %{content_type} %{size_download}',play.url],{encoding:'utf8'});
  console.log('range probe',probe.status,probe.stdout,probe.stderr);
  assert.equal(probe.status,0);
  assert.match(probe.stdout,/^206 audio\/(?:mpeg|mp3|x-mpeg)\b/);
}
