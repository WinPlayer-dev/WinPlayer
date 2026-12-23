import {execFileSync} from "node:child_process";
import assert from "node:assert/strict";
import plugin from "./main.js";
plugin.init({request:async request => {
  const data = execFileSync("curl",["--silent","--show-error","--fail","--max-time","20","--max-filesize","3000000","-A",request.headers["User-Agent"],request.url],{maxBuffer:3_100_000,encoding:"utf8"});
  return {ok:true,status:200,data:JSON.parse(data)};
}});
const result = await plugin.search({keyword:"piano",pageSize:5});
assert.ok(result.songs.length>0);
console.log(JSON.stringify(result.songs.map(({id,name,artists,album,duration,extra})=>({id,name,artists,album,duration,extra})),null,2));
const link = await plugin.getSongUrl({id:result.songs[0].id});
assert.ok(link);
console.log("verified playback URL:",link);
const output = execFileSync("curl",["--silent","--show-error","--fail","--max-time","20","--max-filesize","4096","-A",link.headers["User-Agent"],"--range","0-4095","--dump-header","-","--output","live-range.tmp",link.url],{encoding:"utf8"});
console.log(output);
assert.match(output,/HTTP\/(?:1\.1|2) 206/i);
assert.match(output,/content-range:\s*bytes 0-4095\//i);
