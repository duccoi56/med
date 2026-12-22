import test from "node:test";
import assert from "node:assert/strict";
import { loadApp, plain } from "./helper.mjs";

const app = loadApp([
  "DRUG_INGREDIENTS", "DRUG_PRODUCTS", "INTERACTION_RULES", "evaluateMultiInteractions", "searchCheckerItems",
  "findNutrient", "findDrug", "renderInteractionChecker", "renderCheckerSuggestions", "state"
]);
const check = (items, nutrients = []) => app.evaluateMultiInteractions(items, nutrients);
const ruleIds = (items, nutrients) => plain(check(items, nutrients).alerts.map(a => a.rule.id));
const worst = (items, nutrients) => {
  const list = plain(check(items, nutrients).alerts.map(a => a.rule.severity));
  return ["avoid", "monitor", "spacing"].find(s => list.includes(s)) || "none";
};

test("dữ liệu hoạt chất, biệt dược và quy tắc tham chiếu đúng", () => {
  const ids = app.DRUG_INGREDIENTS.map(x => x.id).concat(app.DRUG_PRODUCTS.map(x => x.id));
  assert.equal(new Set(ids).size, ids.length, "trùng mã");
  const tags = new Set(app.DRUG_INGREDIENTS.flatMap(x => x.tags));
  app.DRUG_INGREDIENTS.forEach(x => {
    if (x.mono) assert.ok(app.findDrug(x.mono), `${x.id}: không có bài ${x.mono}`);
  });
  app.DRUG_PRODUCTS.forEach(p => {
    assert.ok(p.contains.length >= 2, p.id);
    p.contains.forEach(id => assert.ok(ids.includes(id), `${p.id}: ${id}`));
  });
  const ruleIdList = app.INTERACTION_RULES.map(r => r.id);
  assert.equal(new Set(ruleIdList).size, ruleIdList.length, "trùng mã quy tắc");
  app.INTERACTION_RULES.forEach(rule => {
    assert.ok(["avoid", "monitor", "spacing"].includes(rule.severity), rule.id);
    assert.ok(rule.title && rule.detail && rule.action, rule.id);
    assert.ok(rule.sources.length, `${rule.id}: thiếu nguồn`);
    rule.sources.forEach(s => assert.match(s.url, /^https:\/\//, rule.id));
    (rule.replaces || []).forEach(id => assert.ok(ruleIdList.includes(id), `${rule.id} -> ${id}`));
    rule.sets.flat().forEach(sel => {
      if (sel === "*") return;
      if (sel.startsWith("#")) assert.ok(tags.has(sel.slice(1)), `${rule.id}: ${sel}`);
      else if (sel.startsWith("n:")) assert.ok(app.findNutrient(sel.slice(2)), `${rule.id}: ${sel}`);
      else assert.ok(ids.includes(sel), `${rule.id}: ${sel}`);
    });
  });
});

// Các cặp nguy hiểm đã biết: phải luôn có cảnh báo đỏ
const MUST_AVOID = [
  ["warfarin", "rivaroxaban"], ["warfarin", "ibuprofen"], ["warfarin", "fluconazole"], ["warfarin", "miconazole-gel"],
  ["warfarin", "metronidazole"], ["warfarin", "cotrimoxazole"], ["warfarin", "amiodarone"], ["warfarin", "rifampicin"],
  ["apixaban", "diclofenac"], ["rivaroxaban", "ketoconazole"], ["apixaban", "carbamazepine"], ["apixaban", "rivaroxaban"],
  ["clopidogrel", "omeprazole"], ["aspirin-low", "ibuprofen"], ["ibuprofen", "diclofenac"], ["prednisolone", "ibuprofen"],
  ["nitroglycerin", "sildenafil"], ["isosorbide", "tadalafil"], ["verapamil", "bisoprolol"], ["digoxin", "amiodarone"],
  ["digoxin", "clarithromycin"], ["lithium", "ibuprofen"], ["lithium", "hydrochlorothiazide"], ["lithium", "lisinopril"],
  ["methotrexate", "cotrimoxazole"], ["methotrexate", "ibuprofen"], ["methotrexate", "alcohol"], ["azathioprine", "allopurinol"],
  ["azathioprine", "febuxostat"], ["colchicine", "clarithromycin"], ["simvastatin", "clarithromycin"], ["atorvastatin", "itraconazole"],
  ["simvastatin", "gemfibrozil"], ["simvastatin", "grapefruit"], ["tramadol", "sertraline"], ["tramadol", "diazepam"],
  ["morphine", "alcohol"], ["codeine", "alprazolam"], ["oxycodone", "pregabalin"], ["diazepam", "alcohol"], ["zolpidem", "chlorpheniramine"],
  ["linezolid", "fluoxetine"], ["linezolid", "pseudoephedrine"], ["clarithromycin", "ergotamine"], ["ciprofloxacin", "tizanidine"],
  ["ciprofloxacin", "theophylline"], ["levofloxacin", "prednisolone"], ["glimepiride", "fluconazole"], ["gliclazide", "alcohol"],
  ["insulin", "alcohol"], ["metronidazole", "alcohol"], ["paracetamol", "alcohol"], ["isoniazid", "alcohol"], ["coc", "rifampicin"],
  ["levonorgestrel-ec", "carbamazepine"], ["lisinopril", "losartan"], ["enalapril", "sacubitril"], ["spironolactone", "potassium-chloride"],
  ["losartan", "cotrimoxazole"], ["cyclosporine", "simvastatin"], ["tacrolimus", "clarithromycin"], ["cyclosporine", "st-johns-wort"],
  ["amiodarone", "sofosbuvir"], ["escitalopram", "st-johns-wort"], ["domperidone", "clarithromycin"], ["azithromycin", "amiodarone"],
  ["propranolol", "salbutamol"], ["fluticasone", "paxlovid"], ["carbamazepine", "clarithromycin"], ["sumatriptan", "ergotamine"]
];

test("cặp nguy cơ cao đều có cảnh báo", () => {
  const missing = MUST_AVOID.filter(pair => worst(pair) !== "avoid");
  assert.deepEqual(missing, []);
});

test("cặp cần theo dõi đều có cảnh báo", () => {
  const pairs = [
    ["warfarin", "aspirin-low"], ["warfarin", "amoxicillin"], ["warfarin", "levothyroxine"], ["rivaroxaban", "sertraline"],
    ["atorvastatin", "colchicine"], ["simvastatin", "amlodipine"], ["digoxin", "furosemide"], ["losartan", "ibuprofen"],
    ["perindopril", "spironolactone"], ["insulin", "bisoprolol"], ["gliclazide", "levofloxacin"], ["allopurinol", "hydrochlorothiazide"],
    ["valproate", "lamotrigine"], ["coc", "lamotrigine"], ["sildenafil", "tamsulosin"], ["empagliflozin", "furosemide"]
  ];
  assert.deepEqual(pairs.filter(pair => worst(pair) !== "monitor"), []);
});

test("không báo động nhầm do gộp nhóm", () => {
  // Các cặp thường được kê chung, không được hiện cảnh báo của thuốc khác cùng nhóm
  assert.equal(worst(["amoxicillin", "atorvastatin"]), "none");
  assert.equal(worst(["azithromycin", "simvastatin"]), "none");
  assert.equal(worst(["pantoprazole", "clopidogrel"]), "none");
  assert.equal(worst(["rosuvastatin", "grapefruit"]), "none");
  assert.equal(worst(["loratadine", "diazepam"]), "none");
  assert.equal(worst(["amlodipine", "bisoprolol"]), "none");
  assert.equal(worst(["metformin", "empagliflozin"]), "none");
  assert.equal(worst(["allopurinol", "clarithromycin"]), "none");
  assert.equal(worst(["lamotrigine", "apixaban"]), "none");
  assert.equal(worst(["entecavir", "ibuprofen"]), "none");
  assert.equal(worst(["paracetamol", "amlodipine"]), "none");
  assert.equal(worst(["insulin", "smectite"]), "none");
});

test("một thuốc đứng một mình không tự tương tác với chính nó", () => {
  app.DRUG_INGREDIENTS.forEach(x => assert.equal(check([x.id]).alerts.length, 0, x.id));
});

test("bộ ba nguy hiểm chỉ hiện khi đủ ba nhóm, và thay cho cảnh báo hai nhóm", () => {
  assert.ok(ruleIds(["perindopril", "indapamide", "ibuprofen"]).includes("triple-whammy"));
  assert.ok(!ruleIds(["perindopril", "indapamide", "ibuprofen"]).includes("ras-nsaid"));
  assert.ok(!ruleIds(["perindopril", "ibuprofen"]).includes("triple-whammy"));
  assert.ok(ruleIds(["perindopril", "ibuprofen"]).includes("ras-nsaid"));
  // Còn cặp nằm ngoài bộ ba thì vẫn phải hiện
  assert.ok(ruleIds(["p-coversyl-plus", "ibuprofen"]).includes("triple-whammy"));
});

test("biệt dược phối hợp được tách thành hoạt chất", () => {
  assert.ok(ruleIds(["p-ultracet", "sertraline"]).includes("tramadol-serotonin"));
  assert.ok(ruleIds(["p-caduet", "clarithromycin"]).includes("statin-strong"));
  const dup = check(["p-panadol-extra", "p-tiffy"]).duplicates;
  assert.deepEqual(plain(dup.map(d => d.id)), ["paracetamol"]);
  assert.equal(check(["p-panadol-extra"]).duplicates.length, 0);
});

test("uống cách giờ với khoáng chất", () => {
  assert.equal(worst(["levothyroxine"], ["iron"]), "spacing");
  assert.equal(worst(["ciprofloxacin"], ["calcium"]), "spacing");
  assert.equal(worst(["alendronate"], ["magnesium"]), "spacing");
  assert.equal(worst(["amlodipine", "smectite"]), "spacing");
  assert.equal(worst(["spironolactone"], ["potassium"]), "avoid");
  assert.equal(worst(["warfarin"], ["vitamin-k2"]), "avoid");
});

test("cặp không có quy tắc phải được báo là chưa có dữ liệu", () => {
  const res = check(["loratadine", "metformin", "warfarin", "ibuprofen"]);
  const names = plain(res.unknownPairs.map(p => p.map(x => x.id).sort().join("+"))).sort();
  assert.deepEqual(names, ["ibuprofen+loratadine", "ibuprofen+metformin", "loratadine+metformin", "loratadine+warfarin", "metformin+warfarin"]);
});

test("tìm thuốc theo biệt dược, tên quốc tế, tên Việt hóa và không dấu", () => {
  const first = q => (app.searchCheckerItems(q)[0] || {}).id;
  const cases = {
    "panadol": "paracetamol", "Panadol Extra": "p-panadol-extra", "concor": "bisoprolol", "plavix": "clopidogrel", "augmentin": "p-augmentin",
    "omeprazole": "omeprazole", "omeprazol": "omeprazole", "methotrexate": "methotrexate", "lithium": "lithium", "clorpheniramin": "chlorpheniramine",
    "clopheniramin": "chlorpheniramine", "cyclosporin": "cyclosporine", "ruou": "alcohol", "rượu": "alcohol", "bưởi": "grapefruit", "nuoc buoi": "grapefruit",
    "paracetamol 500mg": "paracetamol", "metformin 850": "metformin", "sắt": "iron", "thuoc nam": "herbal-unknown", "viagra": "sildenafil",
    "acetaminophen": "paracetamol", "sintrom": "acenocoumarol", "codeine": "codeine", "prednisone": "prednisolone"
  };
  Object.entries(cases).forEach(([q, id]) => assert.equal(first(q), id, q));
  assert.equal(app.searchCheckerItems("xyzabc").length, 0);
  // Mọi tên trong dữ liệu đều tìm được chính nó
  app.DRUG_INGREDIENTS.filter(x => !x.tags.includes("companion")).forEach(x => {
    x.brands.forEach(b => assert.ok(app.searchCheckerItems(b, 20).some(r => r.id === x.id), b));
  });
});

test("bỏ qua mã nhóm thuốc của bản cũ và mã lạ", () => {
  app.state.multiChecker = { drugIds: ["drug-warfarin", "warfarin", "<img>"], nutrientIds: ["iron", "khong-co"] };
  const html = app.renderInteractionChecker();
  assert.ok(html.includes('data-checker-remove="warfarin"'));
  assert.ok(!html.includes("drug-warfarin\" data-checker"));
  assert.ok(!html.includes("<img>"));
  app.state.multiChecker = { drugIds: [], nutrientIds: [] };
});

test("nội dung người dùng gõ được thoát ký tự HTML", () => {
  assert.ok(!app.renderCheckerSuggestions("<img src=x onerror=alert(1)>").includes("<img"));
});
