import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { ROOT, read, listScripts, loadApp } from "./helper.mjs";

const appVersion = /APP_CLIENT_VERSION = "([^"]+)"/.exec(read("js/main.js"))[1];

test("số phiên bản khớp ở mọi nơi", () => {
  assert.equal(/APP_VERSION = "ykhoa-v([^"]+)"/.exec(read("sw.js"))[1], appVersion);
  assert.equal(JSON.parse(read("version.json")).version, appVersion);
  const inHtml = [...read("index.html").matchAll(/\?v=([\d.]+)/g)].map(m => m[1]);
  assert.ok(inHtml.length > 0);
  assert.deepEqual([...new Set(inHtml)], [appVersion]);
});

test("mọi tệp index.html cần đều có trong bộ dùng khi mất mạng", () => {
  const assets = [...read("sw.js").split("CORE_ASSETS = [")[1].split("]")[0].matchAll(/"\.\/([^"]*)"/g)].map(m => m[1]);
  const styles = [...read("index.html").matchAll(/href="\.\/(styles\/[^"?]+)/g)].map(m => m[1]);
  listScripts().concat(styles).forEach(f => assert.ok(assets.includes(f), `thiếu ${f} trong CORE_ASSETS`));
  assets.filter(Boolean).forEach(f => assert.ok(fs.existsSync(path.join(ROOT, f)), `không có tệp ${f}`));
  const onDisk = ["js", "data"].flatMap(d => fs.readdirSync(path.join(ROOT, d)).filter(f => f.endsWith(".js")).map(f => `${d}/${f}`));
  assert.deepEqual(onDisk.filter(f => !assets.includes(f)), [], "tệp có trên đĩa nhưng chưa khai báo");
});

test("mã nội dung không trùng và liên kết chéo không gãy", () => {
  const app = loadApp(["DISEASES", "NUTRIENTS", "TIPS", "DRUG_INTERACTIONS", "LAB_TESTS", "VN_CLINICAL_FOODS"]);
  Object.entries(app).forEach(([name, list]) => {
    const ids = list.map(x => x.id);
    assert.equal(new Set(ids).size, ids.length, name);
  });
  const has = {
    relatedNutrients: new Set(app.NUTRIENTS.map(x => x.id)),
    relatedDiseases: new Set(app.DISEASES.map(x => x.id)),
    relatedTips: new Set(app.TIPS.map(x => x.id))
  };
  const broken = [];
  Object.values(app).flat().forEach(item => Object.entries(has).forEach(([key, ids]) => {
    (item[key] || []).forEach(id => { if (!ids.has(id)) broken.push(`${item.id}.${key}: ${id}`); });
  }));
  assert.deepEqual(broken, []);
});
