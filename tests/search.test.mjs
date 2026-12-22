import test from "node:test";
import assert from "node:assert/strict";
import { loadApp, plain } from "./helper.mjs";

const app = loadApp(["detectCrisisQuery", "buildSearchIndex", "expandQueryWithSynonyms", "executeRankedSearch", "CRISIS_RELATED_DISEASE_IDS", "findDisease"]);
app.buildSearchIndex();

test("câu tìm kiếm về tự tử luôn hiện thẻ hỗ trợ, kể cả không dấu", () => {
  const queries = [
    "tự tử", "tu tu", "Tự Tử", "toi muon tu tu", "tự sát", "không muốn sống nữa", "khong muon song", "chán sống",
    "cắt cổ tay", "suicide", "muốn chết", "muon chet", "kết thúc cuộc đời", "treo cổ", "tự làm hại bản thân"
  ];
  assert.deepEqual(queries.filter(q => !app.detectCrisisQuery(q)), []);
});

test("từ thường gặp không bị hiểu nhầm thành khủng hoảng", () => {
  const queries = ["từ từ", "tư vấn", "tu van", "tiểu đường", "đau cổ tay", "ăn từ từ", "tê cổ tay", "thiếu sắt", "cuộc sống", "tự kỷ"];
  assert.deepEqual(queries.filter(q => app.detectCrisisQuery(q)), []);
});

function search(q) {
  return plain(app.executeRankedSearch(app.expandQueryWithSynonyms(q), false));
}
const flatten = res => Object.values(res).filter(Array.isArray).flat();

test("tìm có dấu không trả về mục khác nghĩa", () => {
  const withMarks = flatten(search("đau gân")).length;
  const without = flatten(search("dau gan")).length;
  assert.ok(withMarks > 0);
  assert.ok(withMarks < without, `có dấu ${withMarks}, không dấu ${without}`);
});

test("các câu hỏi thường gặp đều có kết quả", () => {
  ["đau dạ dày", "viêm họng", "gout", "tieu duong", "cao huyết áp", "khó thở", "sốt xuất huyết"].forEach(q => {
    assert.ok(flatten(search(q)).length > 0, q);
  });
});

test("bài liên quan trong thẻ hỗ trợ đều tồn tại", () => {
  app.CRISIS_RELATED_DISEASE_IDS.forEach(id => assert.ok(app.findDisease(id), id));
});
