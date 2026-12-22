#!/usr/bin/env node
// Đổi số phiên bản ở mọi nơi cần đổi, rồi chạy kiểm thử.
//   node tools/release.mjs 4.3.1          đổi phiên bản, ngày phát hành là hôm nay
//   node tools/release.mjs --check        chỉ kiểm tra các nơi có khớp nhau không
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const file = name => path.join(ROOT, name);
const VERSION = "\\d+\\.\\d+\\.\\d+";

// count: số chỗ phải tìm thấy; "many" = ít nhất một
const TARGETS = [
  { name: "sw.js", re: new RegExp(`(const APP_VERSION = "ykhoa-v)(${VERSION})(")`, "g"), count: 1 },
  { name: "js/main.js", re: new RegExp(`(const APP_CLIENT_VERSION = ")(${VERSION})(")`, "g"), count: 1 },
  { name: "version.json", re: new RegExp(`("version": ")(${VERSION})(")`, "g"), count: 1 },
  { name: "index.html", re: new RegExp(`(\\?v=)(${VERSION})(")`, "g"), count: "many" },
  // Số dự phòng khi chưa nạp main.js
  ...["js/render-tabs.js", "js/personal.js", "js/render-sheets.js"].map(name => (
    { name, re: new RegExp(`(APP_CLIENT_VERSION\\)? : ")(${VERSION})(")`, "g"), count: "many" }
  ))
];

function readVersions() {
  return TARGETS.map(t => {
    const found = [...fs.readFileSync(file(t.name), "utf8").matchAll(t.re)].map(m => m[2]);
    const countOk = t.count === "many" ? found.length > 0 : found.length === t.count;
    return { name: t.name, versions: [...new Set(found)], countOk };
  });
}

function checkVersions() {
  const list = readVersions();
  const all = new Set(list.flatMap(x => x.versions));
  const ok = list.every(x => x.countOk) && all.size === 1;
  list.forEach(x => console.log(`${x.name}: ${x.versions.join(", ") || "không tìm thấy"}`));
  return ok ? [...all][0] : null;
}

const arg = process.argv[2];
if (arg === "--check") {
  const version = checkVersions();
  console.log(version ? `Khớp: ${version}` : "KHÔNG KHỚP");
  process.exit(version ? 0 : 1);
}
if (!new RegExp(`^${VERSION}$`).test(arg || "")) {
  console.error("Cách dùng: node tools/release.mjs <số phiên bản, ví dụ 4.3.1> | --check");
  process.exit(1);
}

// Kiểm tra đủ mọi chỗ trước khi ghi, để không đổi nửa chừng
const broken = readVersions().filter(x => !x.countOk);
if (broken.length) {
  console.error(`Không tìm thấy số phiên bản trong: ${broken.map(x => x.name).join(", ")}. Chưa đổi gì.`);
  process.exit(1);
}
TARGETS.forEach(t => {
  const src = fs.readFileSync(file(t.name), "utf8");
  fs.writeFileSync(file(t.name), src.replace(t.re, `$1${arg}$3`));
});
const now = new Date();
const today = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
const info = JSON.parse(fs.readFileSync(file("version.json"), "utf8"));
info.updatedAt = today;
fs.writeFileSync(file("version.json"), JSON.stringify(info, null, 2) + "\n");

if (!checkVersions()) process.exit(1);
console.log(`Đã đổi sang ${arg}, ngày ${today}. Đang chạy kiểm thử...`);
const result = spawnSync(process.execPath, ["--test"], { cwd: ROOT, stdio: "inherit" });
process.exit(result.status === null ? 1 : result.status);
