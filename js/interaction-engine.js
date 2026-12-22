// =========================================================================
// KIỂM TRA TƯƠNG TÁC THEO HOẠT CHẤT
// Không phụ thuộc giao diện để tests/ chạy được bằng Node.
// Dữ liệu: data/drug-ingredients.js (hoạt chất, biệt dược) và data/interaction-rules.js (quy tắc).
// =========================================================================
const MAX_CHECKER_ITEMS = 12;
const MAX_CHECKER_NUTRIENTS = 10;
const CHECKER_SEVERITY_ORDER = { avoid: 0, monitor: 1, spacing: 2 };

let _ingredientById = null;
let _productById = null;

function findIngredient(id) {
  if (!_ingredientById) _ingredientById = new Map(DRUG_INGREDIENTS.map(x => [x.id, x]));
  return _ingredientById.get(id) || null;
}

function findDrugProduct(id) {
  if (!_productById) _productById = new Map(DRUG_PRODUCTS.map(x => [x.id, x]));
  return _productById.get(id) || null;
}

function isCheckerItemId(id) {
  return Boolean(findIngredient(id) || findDrugProduct(id));
}

function getCheckerItemName(id) {
  const item = findIngredient(id) || findDrugProduct(id);
  return item ? item.name : "";
}

// Gộp các lựa chọn (thuốc đơn chất, biệt dược phối hợp, vi chất) thành danh sách hoạt chất không trùng.
// "from" giữ tên những mục người dùng đã chọn có chứa hoạt chất đó.
function expandCheckerSelection(itemIds, nutrientIds) {
  const byId = new Map();
  const add = (key, entry, fromName) => {
    const known = byId.get(key);
    if (known) {
      known.from.push(fromName);
      return;
    }
    byId.set(key, Object.assign({ key, from: [fromName] }, entry));
  };
  (itemIds || []).forEach(id => {
    const product = findDrugProduct(id);
    const parts = product ? product.contains : [id];
    parts.forEach(partId => {
      const ing = findIngredient(partId);
      if (ing) add(ing.id, { id: ing.id, name: ing.name, tags: ing.tags, mono: ing.mono }, product ? product.name : ing.name);
    });
  });
  (nutrientIds || []).forEach(id => {
    const n = findNutrient(id);
    if (n) add("n:" + id, { id: "n:" + id, name: n.name.split("(")[0].trim(), tags: [], mono: "", isNutrient: true }, n.name);
  });
  return [...byId.values()];
}

function matchesSelector(selector, item) {
  if (selector === "*") return !item.isNutrient && !item.tags.includes("food") && !item.tags.includes("notoral") && !item.tags.includes("companion");
  if (selector[0] === "#") return item.tags.includes(selector.slice(1));
  return selector === item.id;
}

// Tìm mọi cách chọn các hoạt chất KHÁC NHAU sao cho mỗi vế của quy tắc có một hoạt chất
function findRuleMatches(rule, items) {
  const candidates = rule.sets.map(set => items.filter(item => set.some(sel => matchesSelector(sel, item))));
  if (candidates.some(list => !list.length)) return [];
  const seen = new Set();
  const matches = [];
  const pick = (depth, chosen) => {
    if (depth === candidates.length) {
      const key = chosen.map(x => x.key).sort().join("|");
      if (!seen.has(key)) {
        seen.add(key);
        matches.push(chosen.slice());
      }
      return;
    }
    candidates[depth].forEach(item => {
      if (!chosen.includes(item)) pick(depth + 1, chosen.concat(item));
    });
  };
  pick(0, []);
  return matches;
}

function pairKey(a, b) {
  return [a.key, b.key].sort().join("|");
}

function evaluateMultiInteractions(selectedItemIds, selectedNutrientIds) {
  const items = expandCheckerSelection(selectedItemIds, selectedNutrientIds);
  const alerts = [];
  const coveredPairs = new Set();

  INTERACTION_RULES.forEach(rule => {
    const matches = findRuleMatches(rule, items);
    if (!matches.length) return;
    matches.forEach(m => {
      m.forEach((a, i) => m.slice(i + 1).forEach(b => coveredPairs.add(pairKey(a, b))));
    });
    alerts.push({ rule, matches });
  });

  // Quy tắc ba thuốc đã bao gồm quy tắc hai thuốc nêu trong "replaces" thì không hiện lặp
  const replaced = new Set();
  alerts.forEach(a => (a.rule.replaces || []).forEach(id => {
    const inner = alerts.find(x => x.rule.id === id);
    if (!inner) return;
    const covered = inner.matches.every(m => a.matches.some(big => m.every(x => big.includes(x))));
    if (covered) replaced.add(id);
  }));

  const visible = alerts
    .filter(a => !replaced.has(a.rule.id))
    .sort((a, b) => CHECKER_SEVERITY_ORDER[a.rule.severity] - CHECKER_SEVERITY_ORDER[b.rule.severity]);

  // Cùng một hoạt chất nằm trong nhiều mục đã chọn: nguy cơ uống quá liều
  const duplicates = items.filter(x => !x.isNutrient && !x.tags.includes("food") && x.from.length > 1);

  // Cặp thuốc chưa có quy tắc nào: phải nói rõ là chưa có dữ liệu
  const drugs = items.filter(x => !x.isNutrient);
  const unknownPairs = [];
  drugs.forEach((a, i) => drugs.slice(i + 1).forEach(b => {
    const sameProduct = a.from.some(name => b.from.includes(name));
    const skip = a.tags.includes("companion") || b.tags.includes("companion") || (a.tags.includes("food") && b.tags.includes("food"));
    if (!sameProduct && !skip && !coveredPairs.has(pairKey(a, b))) unknownPairs.push([a, b]);
  }));

  // Vi chất liên quan lấy từ bài chuyên khảo của thuốc, mỗi bài chỉ hiện một lần
  const nSet = new Set(selectedNutrientIds || []);
  const monographs = [];
  drugs.forEach(item => {
    const drug = item.mono ? findDrug(item.mono) : null;
    if (!drug) return;
    const known = monographs.find(m => m.drug === drug);
    if (known) {
      known.items.push(item);
      return;
    }
    monographs.push({
      drug,
      items: [item],
      nutrients: (drug.relatedNutrients || []).filter(id => nSet.has(id)).map(findNutrient).filter(Boolean)
    });
  });

  return { items, alerts: visible, duplicates, unknownPairs, monographs };
}

// Tìm thuốc theo tên hoạt chất hoặc biệt dược, không phân biệt dấu.
// Tên quốc tế và tên Việt hóa chỉ khác vài chữ (Methotrexate/Methotrexat, Clarithromycine/Clarithromycin)
// nên đưa về cùng một dạng trước khi so sánh.
function normalizeDrugName(text, dropEnding) {
  return normalizeText(text)
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(" ")
    .map(w => {
      const s = w.replace(/ph/g, "f").replace(/([ctr])h/g, "$1").replace(/y/g, "i");
      return dropEnding && s.length > 5 ? s.replace(/(ium|e|a|um)$/, "") : s;
    })
    .join(" ");
}

function scoreDrugName(query, name) {
  let best = 0;
  [false, true].forEach(dropEnding => {
    const q = normalizeDrugName(query, dropEnding);
    const n = normalizeDrugName(name, dropEnding);
    if (q.length < 2) return;
    if (n === q) best = Math.max(best, 100);
    else if (n.startsWith(q)) best = Math.max(best, 80);
    else if ((" " + n).includes(" " + q)) best = Math.max(best, 60);
    // Người dùng gõ thêm hàm lượng: "paracetamol 500mg"
    else if (n.split(" ")[0].length >= 5 && (q + " ").startsWith(n.split(" ")[0] + " ")) best = Math.max(best, 50);
    else if (q.length >= 4 && n.includes(q)) best = Math.max(best, 30);
  });
  return best;
}

function searchCheckerItems(query, limit) {
  const results = [];
  const scoreAll = names => names.reduce((best, name) => Math.max(best, scoreDrugName(query, name)), 0);
  DRUG_INGREDIENTS.forEach(x => {
    if (x.tags.includes("companion")) return;
    const s = scoreAll([x.name].concat(x.brands, x.aliases || []));
    if (s) results.push({ kind: "drug", id: x.id, name: x.name, note: x.brands.length ? x.brands.join(", ") : x.group, score: s });
  });
  DRUG_PRODUCTS.forEach(x => {
    const s = scoreDrugName(query, x.name);
    if (s) results.push({ kind: "drug", id: x.id, name: x.name, note: x.note, score: s });
  });
  NUTRIENTS.forEach(x => {
    const s = scoreDrugName(query, x.name);
    if (s) results.push({ kind: "nutrient", id: x.id, name: x.name.split("(")[0].trim(), note: "Vi chất, thực phẩm bổ sung", score: s - 5 });
  });
  return results
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, "vi"))
    .slice(0, limit || 8);
}
