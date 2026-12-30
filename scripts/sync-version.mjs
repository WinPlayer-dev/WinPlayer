import fs from "node:fs";

const version = process.argv[2];
if (!version || !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/.test(version)) {
  throw new Error("Expected a semantic version");
}
const updates = [];
for (const file of ["package.json", "src-tauri/tauri.conf.json"]) {
  const original = fs.readFileSync(file, "utf8");
  const data = JSON.parse(original);
  data.version = version;
  updates.push([file, JSON.stringify(data, null, 2) + "\n"]);
}
for (const [file, pattern] of [
  ["src-tauri/Cargo.toml", /^(\[package\]\r?\nname = "winplayer"\r?\nversion = ")[^"]+(")/m],
  ["src-tauri/Cargo.lock", /^(\[\[package\]\]\r?\nname = "winplayer"\r?\nversion = ")[^"]+(")/m],
]) {
  const original = fs.readFileSync(file, "utf8");
  if (!pattern.test(original)) throw new Error(`Missing WinPlayer package version: ${file}`);
  updates.push([file, original.replace(pattern, (_, start, end) => start + version + end)]);
}
for (const [file, content] of updates) {
  if (fs.readFileSync(file, "utf8") !== content) fs.writeFileSync(file, content);
}
