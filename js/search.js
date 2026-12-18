// [FIX] Chuẩn hóa an toàn mọi trường mảng/chuỗi để tránh TypeError khi gặp dữ liệu đơn chuỗi
function toSearchChunk(val) {
  if (Array.isArray(val)) return val.join(" ");
  return val == null ? "" : String(val);
}

// [FIX] Xây dựng chỉ mục tìm kiếm chuẩn hóa sẵn 1 lần (tránh chạy NFD Unicode lặp lại trên từng phím gõ)
let _searchIndex = null;

function buildSearchIndex() {
  _searchIndex = {
    diseases: DISEASES.map(d => ({
      item: d,
      hay: normalizeText([
        d.name, d.enName, d.icd, d.system,
        toSearchChunk(d.symptoms),
        toSearchChunk(d.pathogenesis),
        toSearchChunk(d.redFlags),
        toSearchChunk(d.management),
        toSearchChunk(d.diagnostics),
        (Array.isArray(d.myths) ? d.myths : []).map(m => `${m.myth || ""} ${m.fact || m.truth || ""}`).join(" "),
        toSearchChunk(d.doctorQuestions),
        toSearchChunk(d.homeMonitoring)
      ].join(" "))
    })),
    nutrients: NUTRIENTS.map(n => ({
      item: n,
      hay: normalizeText([
        n.name, n.enName, n.tier,
        toSearchChunk(n.goals),
        toSearchChunk(n.role),
        toSearchChunk(n.interactions),
        toSearchChunk(n.absorption),
        toSearchChunk(n.deficiency),
        (Array.isArray(n.foods) ? n.foods : []).map(f => f.name || "").join(" ")
      ].join(" "))
    })),
    tips: TIPS.map(t => ({
      item: t,
      hay: normalizeText([
        t.title, t.pillar, t.action, t.mechanism,
        toSearchChunk(t.cautions),
        toSearchChunk(t.emergencyRule),
        toSearchChunk(t.neverDo)
      ].join(" "))
    })),
    drugs: DRUG_INTERACTIONS.map(dr => ({
      item: dr,
      hay: normalizeText([
        dr.name, dr.examples, dr.category, dr.severity,
        dr.summary, toSearchChunk(dr.avoidList), dr.spacingRule, dr.depletionRisk
      ].join(" "))
    }))
  };
}

function renderSearchResults(rawQuery) {
  if (!_searchIndex) buildSearchIndex();
  const q = normalizeText(rawQuery);
  const dMatches = _searchIndex.diseases.filter(x => x.hay.includes(q)).map(x => x.item);
  const nMatches = _searchIndex.nutrients.filter(x => x.hay.includes(q)).map(x => x.item);
  const tMatches = _searchIndex.tips.filter(x => x.hay.includes(q)).map(x => x.item);
  const drMatches = _searchIndex.drugs.filter(x => x.hay.includes(q)).map(x => x.item);

  const total = dMatches.length + nMatches.length + drMatches.length + tMatches.length;
  if (total === 0) {
    return `
      <div class="empty-state">
        ${ICONS.searchEmpty}
        <p class="empty-title">Không tìm thấy kết quả cho "${escapeHtml(rawQuery)}"</p>
        <p class="empty-desc">Thử tìm theo triệu chứng (ợ nóng, đau đầu), xét nghiệm (HbA1c, TSH, NS1), sơ cứu (BE-FAST, Oresol, bỏng, sốt xuất huyết), tầm soát (nhũ ảnh, DEXA) hoặc tên thuốc (Warfarin, Metformin).</p>
      </div>
    `;
  }

  return `
    <div class="section-header">
      <h2 class="section-title">Kết quả tìm kiếm</h2>
      <span class="section-count">${total} mục khớp</span>
    </div>
    ${dMatches.length ? `
      <div class="section-header"><h3 class="section-title" style="font-size:15px;">Bệnh lý</h3><span class="section-count">${dMatches.length}</span></div>
      <div class="ios-group">${dMatches.map(renderDiseaseRow).join("")}</div>
    ` : ""}
    ${nMatches.length ? `
      <div class="section-header"><h3 class="section-title" style="font-size:15px;">Dinh dưỡng &amp; Hoạt chất</h3><span class="section-count">${nMatches.length}</span></div>
      <div class="ios-group">${nMatches.map(renderNutrientRow).join("")}</div>
    ` : ""}
    ${drMatches.length ? `
      <div class="section-header"><h3 class="section-title" style="font-size:15px;">Tương tác thuốc &amp; vi chất</h3><span class="section-count">${drMatches.length}</span></div>
      <div class="ios-group">${drMatches.map(renderDrugRow).join("")}</div>
    ` : ""}
    ${tMatches.length ? `
      <div class="section-header"><h3 class="section-title" style="font-size:15px;">Giao thức thực hành</h3><span class="section-count">${tMatches.length}</span></div>
      <div class="ios-group">${tMatches.map(renderTipRow).join("")}</div>
    ` : ""}
  `;
}
