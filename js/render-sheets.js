// [FIX] Lưu phần tử đang focus trước khi mở sheet để khôi phục khi đóng (trợ năng A11y)
let _lastFocusEl = null;

// [FIX] Xác thực bản ghi tồn tại trước khi đẩy vào detailStack tránh mở sheet rỗng/lệch stack
function resolveDetailEntity(type, id) {
  if (type === "disease") return findDisease(id);
  if (type === "nutrient") return findNutrient(id);
  if (type === "tip") return findTip(id);
  if (type === "drug") return findDrug(id);
  if (type === "info") return { id: "info" };
  return null;
}

function openDetail(type, id) {
  if (!resolveDetailEntity(type, id)) {
    showToast("Không tìm thấy nội dung chi tiết");
    return;
  }
  if (state.detailStack.length === 0) {
    _lastFocusEl = document.activeElement;
  }
  state.detailStack.push({ type, id });
  renderSheet();
  const backdrop = document.getElementById("sheetBackdrop");
  const panel = document.getElementById("sheetPanel");
  if (backdrop) {
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
  }
  if (panel) {
    panel.style.transition = "";
    panel.style.transform = "";
    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
  }
  const backBtn = document.getElementById("sheetBackBtn");
  if (backBtn) backBtn.focus({ preventScroll: true });
}

function goBackSheet() {
  if (state.detailStack.length > 1) {
    state.detailStack.pop();
    renderSheet();
  } else {
    closeSheet();
  }
}

function closeSheet() {
  state.detailStack = [];
  const panel = document.getElementById("sheetPanel");
  const backdrop = document.getElementById("sheetBackdrop");
  if (panel) {
    panel.style.transition = "";
    panel.style.transform = "";
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
  }
  if (backdrop) {
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
  }
  if (_lastFocusEl && typeof _lastFocusEl.focus === "function" && document.contains(_lastFocusEl)) {
    _lastFocusEl.focus({ preventScroll: true });
  }
  _lastFocusEl = null;
}

function updateSheetBookmarkButton() {
  const btn = document.getElementById("sheetBookmarkBtn");
  const top = state.detailStack[state.detailStack.length - 1];
  if (!btn || !top || top.type === "info") {
    if (btn) btn.style.visibility = "hidden";
    return;
  }
  btn.style.visibility = "visible";
  const saved = isBookmarked(top.type, top.id);
  btn.innerHTML = saved ? ICONS.bookmarkFilled : ICONS.bookmarkOutline;
  btn.setAttribute("aria-label", saved ? "Bỏ lưu mục này" : "Lưu mục này");
}

function renderSheet() {
  const top = state.detailStack[state.detailStack.length - 1];
  if (!top) return;

  const backLabel = document.getElementById("sheetBackLabel");
  const navTitle = document.getElementById("sheetNavTitle");
  const body = document.getElementById("sheetBody");
  if (!backLabel || !navTitle || !body) return;

  backLabel.textContent = state.detailStack.length > 1 ? "Quay lại" : "Đóng";
  updateSheetBookmarkButton();

  if (top.type === "disease") {
    const d = findDisease(top.id);
    if (!d) return;
    navTitle.textContent = d.system;
    body.innerHTML = renderDiseaseDetail(d);
  } else if (top.type === "nutrient") {
    const n = findNutrient(top.id);
    if (!n) return;
    navTitle.textContent = n.tier;
    body.innerHTML = renderNutrientDetail(n);
  } else if (top.type === "tip") {
    const t = findTip(top.id);
    if (!t) return;
    navTitle.textContent = t.pillar;
    body.innerHTML = renderTipDetail(t);
  } else if (top.type === "drug") {
    const dr = findDrug(top.id);
    if (!dr) return;
    navTitle.textContent = dr.category;
    body.innerHTML = renderDrugDetail(dr);
  } else if (top.type === "info") {
    navTitle.textContent = "Chuẩn thực chứng & PWA";
    body.innerHTML = renderInfoSheet();
  }

  body.scrollTop = 0;
}

// [FIX] Chuẩn hóa trường mảng/chuỗi an toàn tránh TypeError .map() trên dữ liệu mở rộng
function toStringArray(val) {
  if (Array.isArray(val)) return val.filter(x => x != null && String(x).trim() !== "");
  if (val == null || String(val).trim() === "") return [];
  return [String(val)];
}

function renderDiseaseDetail(d) {
  const nutrients = (d.relatedNutrients || []).map(findNutrient).filter(Boolean);
  const tips = (d.relatedTips || []).map(findTip).filter(Boolean);
  const mgmtList = toStringArray(d.management);
  const redFlags = toStringArray(d.redFlags);
  const nonMod = toStringArray(d.nonModifiable);
  const mod = toStringArray(d.modifiable);
  const symptoms = toStringArray(d.symptoms);
  const diagnostics = toStringArray(d.diagnostics);
  const doctorQs = toStringArray(d.doctorQuestions);

  return `
    <h2 class="detail-heading">${escapeHtml(d.name)}</h2>
    <p class="detail-en">${escapeHtml(d.enName)} (${escapeHtml(d.icd)})</p>
    <div class="row-meta-line" style="margin-top:0;">
      <span class="badge badge-neutral">${escapeHtml(d.system)}</span>
      <span class="badge badge-neutral">${escapeHtml(d.prevalenceLevel)}</span>
      ${evidenceBadgeHtml(d.evidenceGrade)}
    </div>

    <div class="red-flag-box" role="alert">
      <h3 class="red-flag-title">${ICONS.alertRed} Dấu hiệu cảnh báo đỏ (Khám ngay / Gọi 115)</h3>
      <ul class="detail-list">
        ${redFlags.map(f => `<li>${escapeHtml(f)}</li>`).join("")}
      </ul>
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">Độ phổ biến &amp; Dịch tễ học</h3>
      <p class="detail-p tabular"><strong>Toàn cầu:</strong> ${escapeHtml(d.epidemiology && d.epidemiology.global)}</p>
      <p class="detail-p tabular"><strong>Tại Việt Nam:</strong> ${escapeHtml(d.epidemiology && d.epidemiology.vietnam)}</p>
      <p class="detail-p"><strong>Nhóm nguy cơ &amp; xu hướng:</strong> ${escapeHtml(d.epidemiology && d.epidemiology.riskGroups)}</p>
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">Cơ chế bệnh sinh &amp; Lý do mắc phải</h3>
      <p class="detail-p">${escapeHtml(d.pathogenesis)}</p>
      <p class="detail-p" style="margin-top:12px;"><strong>Yếu tố không thể thay đổi:</strong></p>
      <ul class="detail-list">
        ${nonMod.map(x => `<li>${escapeHtml(x)}</li>`).join("")}
      </ul>
      <p class="detail-p" style="margin-top:12px;"><strong>Yếu tố có thể thay đổi:</strong></p>
      <ul class="detail-list">
        ${mod.map(x => `<li>${escapeHtml(x)}</li>`).join("")}
      </ul>
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">Triệu chứng điển hình</h3>
      <ul class="detail-list">
        ${symptoms.map(s => `<li>${escapeHtml(s)}</li>`).join("")}
      </ul>
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">Phòng ngừa &amp; Hỗ trợ kiểm soát thực chứng</h3>
      <ul class="detail-list">
        ${mgmtList.map(m => `<li>${escapeHtml(m)}</li>`).join("")}
      </ul>
    </div>

    ${diagnostics.length ? `
      <div class="detail-block">
        <h3 class="detail-block-title">Xét nghiệm chẩn đoán chuẩn &amp; Ngưỡng tham chiếu</h3>
        <ul class="detail-list tabular">
          ${diagnostics.map(x => `<li>${escapeHtml(x)}</li>`).join("")}
        </ul>
      </div>
    ` : ""}

    ${(Array.isArray(d.myths) && d.myths.length) ? `
      <div class="detail-block">
        <h3 class="detail-block-title">Hiểu lầm phổ biến cần tránh</h3>
        ${d.myths.map(item => `
          <div class="myth-item">
            <p class="myth-line"><span class="myth-tag">Hiểu lầm:</span> ${escapeHtml(item.myth)}</p>
            <p class="fact-line"><span class="fact-tag">Thực chứng:</span> ${escapeHtml(item.fact || item.truth)}</p>
          </div>
        `).join("")}
      </div>
    ` : ""}

    ${d.homeMonitoring ? `
      <div class="detail-block">
        <h3 class="detail-block-title">Theo dõi tại nhà &amp; Lịch tái khám</h3>
        <p class="detail-p">${escapeHtml(d.homeMonitoring)}</p>
      </div>
    ` : ""}

    ${(d.doDont && ((d.doDont.do && d.doDont.do.length) || (d.doDont.dont && d.doDont.dont.length))) ? `
      <div class="detail-block">
        <h3 class="detail-block-title">Thực hành Nên làm &amp; Tránh làm</h3>
        ${(d.doDont.do && d.doDont.do.length) ? `
          <div class="info-callout" style="margin-bottom:8px;">
            <p class="detail-p" style="margin:0 0 4px;"><strong>Nên làm:</strong></p>
            <ul class="detail-list">
              ${d.doDont.do.map(x => `<li>${escapeHtml(x)}</li>`).join("")}
            </ul>
          </div>
        ` : ""}
        ${(d.doDont.dont && d.doDont.dont.length) ? `
          <div class="caution-box" style="margin-bottom:0;">
            <p class="detail-p" style="margin:0 0 4px;"><strong>Tránh làm:</strong></p>
            <ul class="detail-list">
              ${d.doDont.dont.map(x => `<li>${escapeHtml(x)}</li>`).join("")}
            </ul>
          </div>
        ` : ""}
      </div>
    ` : ""}

    ${doctorQs.length ? `
      <div class="detail-block">
        <h3 class="detail-block-title">Câu hỏi gợi ý khi đi khám bác sĩ</h3>
        <ul class="detail-list">
          ${doctorQs.map(q => `<li>${escapeHtml(q)}</li>`).join("")}
        </ul>
      </div>
    ` : ""}

    ${nutrients.length ? `
      <div class="detail-block">
        <h3 class="detail-block-title">Dưỡng chất liên quan</h3>
        <div class="crosslink-wrap">
          ${nutrients.map(n => `
            <button type="button" class="crosslink-btn" data-open-type="nutrient" data-open-id="${escapeHtml(n.id)}">
              ${ICONS.link}<span>${escapeHtml(n.name)}</span>
            </button>
          `).join("")}
        </div>
      </div>
    ` : ""}

    ${tips.length ? `
      <div class="detail-block">
        <h3 class="detail-block-title">Giao thức thực hành liên quan</h3>
        <div class="crosslink-wrap">
          ${tips.map(t => `
            <button type="button" class="crosslink-btn" data-open-type="tip" data-open-id="${escapeHtml(t.id)}">
              ${ICONS.link}<span>${escapeHtml(t.title)}</span>
            </button>
          `).join("")}
        </div>
      </div>
    ` : ""}

    ${(d.relatedDrugs && d.relatedDrugs.length) ? `
      <div class="detail-block">
        <h3 class="detail-block-title">Tương tác thuốc cần lưu ý</h3>
        <div class="crosslink-wrap">
          ${d.relatedDrugs.map(findDrug).filter(Boolean).map(dr => `
            <button type="button" class="crosslink-btn" data-open-type="drug" data-open-id="${escapeHtml(dr.id)}">
              ${ICONS.link}<span>${escapeHtml(dr.name)}</span>
            </button>
          `).join("")}
        </div>
      </div>
    ` : ""}

    <div class="source-footer">
      <strong>Nguồn kiểm chứng:</strong> ${escapeHtml(d.sources)}
    </div>
  `;
}

function renderNutrientDetail(n) {
  const diseases = (n.relatedDiseases || []).map(findDisease).filter(Boolean);

  return `
    <h2 class="detail-heading">${escapeHtml(n.name)}</h2>
    <p class="detail-en">${escapeHtml(n.enName)}</p>
    <div class="row-meta-line" style="margin-top:0;">
      <span class="badge badge-accent">${escapeHtml(n.tier)}</span>
      ${evidenceBadgeHtml(n.evidenceGrade)}
      ${(n.goals || []).map(g => `<span class="badge badge-neutral">${escapeHtml(g)}</span>`).join("")}
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">Nhu cầu khuyến nghị &amp; Giới hạn an toàn</h3>
      <div class="kv-grid">
        <div class="kv-item">
          <span class="kv-label">Nhu cầu hằng ngày (RDA/AI)</span>
          <span class="kv-val">${escapeHtml(n.rda)}</span>
        </div>
        <div class="kv-item">
          <span class="kv-label">Ngưỡng tối đa an toàn (UL)</span>
          <span class="kv-val">${escapeHtml(n.ul)}</span>
        </div>
      </div>
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">Vai trò sinh học cốt lõi</h3>
      <p class="detail-p">${escapeHtml(n.role)}</p>
      <p class="detail-p" style="margin-top:10px;"><strong>Ai thực sự cần chú ý / bổ sung:</strong> ${escapeHtml(n.whoNeeds)}</p>
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">Nguồn thực phẩm tự nhiên (Ước tính / 100g)</h3>
      <table class="food-table">
        <thead>
          <tr>
            <th>Thực phẩm quen thuộc</th>
            <th style="text-align:right;">Hàm lượng</th>
          </tr>
        </thead>
        <tbody>
          ${(n.foods || []).map(f => `
            <tr>
              <td>
                <div>${escapeHtml(f.name)}</div>
                ${(f.state || f.serving) ? `<div style="font-size:12px;color:#636366;margin-top:2px;">${f.state ? escapeHtml(f.state) : ""}${(f.state && f.serving) ? " · " : ""}${f.serving ? escapeHtml(f.serving) : ""}</div>` : ""}
              </td>
              <td class="num-col">${escapeHtml(f.amount)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">Tối ưu hấp thu</h3>
      <p class="detail-p">${escapeHtml(n.absorption)}</p>
    </div>

    <div class="caution-box">
      <h3 class="caution-title">Thiếu hụt, Quá liều &amp; Tương tác thuốc</h3>
      <p class="detail-p"><strong>Dấu hiệu thiếu hụt:</strong> ${escapeHtml(n.deficiency)}</p>
      <p class="detail-p"><strong>Nguy cơ thừa / quá liều:</strong> ${escapeHtml(n.excessRisk)}</p>
      <p class="detail-p"><strong>Tương tác thuốc &amp; chống chỉ định:</strong> ${escapeHtml(n.interactions)}</p>
    </div>

    ${(n.relatedDrugs && n.relatedDrugs.length) ? `
      <div class="detail-block">
        <h3 class="detail-block-title">Thuốc có tương tác cần kiểm tra</h3>
        <div class="crosslink-wrap">
          ${n.relatedDrugs.map(findDrug).filter(Boolean).map(dr => `
            <button type="button" class="crosslink-btn" data-open-type="drug" data-open-id="${escapeHtml(dr.id)}">
              ${ICONS.link}<span>${escapeHtml(dr.name)}</span>
            </button>
          `).join("")}
        </div>
      </div>
    ` : ""}

    ${diseases.length ? `
      <div class="detail-block">
        <h3 class="detail-block-title">Bệnh lý liên quan</h3>
        <div class="crosslink-wrap">
          ${diseases.map(d => `
            <button type="button" class="crosslink-btn" data-open-type="disease" data-open-id="${escapeHtml(d.id)}">
              ${ICONS.link}<span>${escapeHtml(d.name)}</span>
            </button>
          `).join("")}
        </div>
      </div>
    ` : ""}

    <div class="source-footer">
      <strong>Nguồn kiểm chứng:</strong> ${escapeHtml(n.source)}
    </div>
  `;
}

function renderDrugDetail(dr) {
  const nutrients = (dr.relatedNutrients || []).map(findNutrient).filter(Boolean);
  const diseases = (dr.relatedDiseases || []).map(findDisease).filter(Boolean);
  const sevClass = dr.severity === "Nghiêm trọng" ? "badge-red" : "badge-grade-b";

  return `
    <h2 class="detail-heading">${escapeHtml(dr.name)}</h2>
    <p class="detail-en">Hoạt chất / tên phổ biến: ${escapeHtml(dr.examples)}</p>
    <div class="row-meta-line" style="margin-top:0;">
      <span class="badge ${sevClass}">${escapeHtml(dr.severity)}</span>
      <span class="badge badge-neutral">${escapeHtml(dr.category)}</span>
      ${evidenceBadgeHtml(dr.evidenceGrade)}
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">Cơ chế tương tác chính</h3>
      <p class="detail-p">${escapeHtml(dr.summary)}</p>
    </div>

    <div class="red-flag-box" role="alert">
      <h3 class="red-flag-title">${ICONS.alertRed} Cần tránh hoặc thận trọng cao</h3>
      <ul class="detail-list">
        ${(dr.avoidList || []).map(x => `<li>${escapeHtml(x)}</li>`).join("")}
      </ul>
    </div>

    <div class="caution-box">
      <h3 class="caution-title">Quy tắc uống cách giờ an toàn</h3>
      <p class="detail-p">${escapeHtml(dr.spacingRule)}</p>
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">Vi chất dễ hao hụt khi dùng kéo dài</h3>
      <p class="detail-p">${escapeHtml(dr.depletionRisk)}</p>
    </div>

    ${(dr.timingWindow || dr.minGapHours) ? `
      <div class="detail-block">
        <h3 class="detail-block-title">Khung giờ &amp; Khoảng cách uống chuẩn</h3>
        <div class="info-callout">
          ${dr.timingWindow ? `<p class="detail-p" style="margin:0 0 4px;"><strong>Thời điểm tối ưu:</strong> ${escapeHtml(dr.timingWindow)}</p>` : ""}
          ${dr.minGapHours ? `<p class="detail-p" style="margin:0;"><strong>Khoảng cách tối thiểu:</strong> ${escapeHtml(dr.minGapHours)}</p>` : ""}
        </div>
      </div>
    ` : ""}

    ${dr.toxicitySigns ? `
      <div class="red-flag-box" role="alert">
        <h3 class="red-flag-title">${ICONS.alertRed} Dấu hiệu ngộ độc / Tác dụng phụ cần báo bác sĩ ngay</h3>
        <p class="detail-p" style="margin:0;">${escapeHtml(dr.toxicitySigns)}</p>
      </div>
    ` : ""}

    <div class="detail-block">
      <h3 class="detail-block-title">Thực hành an toàn lâm sàng</h3>
      <p class="detail-p">${escapeHtml(dr.clinicalAdvice)}</p>
    </div>

    ${nutrients.length ? `
      <div class="detail-block">
        <h3 class="detail-block-title">Dưỡng chất &amp; hoạt chất liên quan</h3>
        <div class="crosslink-wrap">
          ${nutrients.map(n => `
            <button type="button" class="crosslink-btn" data-open-type="nutrient" data-open-id="${escapeHtml(n.id)}">
              ${ICONS.link}<span>${escapeHtml(n.name)}</span>
            </button>
          `).join("")}
        </div>
      </div>
    ` : ""}

    ${diseases.length ? `
      <div class="detail-block">
        <h3 class="detail-block-title">Bệnh lý thường dùng nhóm thuốc này</h3>
        <div class="crosslink-wrap">
          ${diseases.map(d => `
            <button type="button" class="crosslink-btn" data-open-type="disease" data-open-id="${escapeHtml(d.id)}">
              ${ICONS.link}<span>${escapeHtml(d.name)}</span>
            </button>
          `).join("")}
        </div>
      </div>
    ` : ""}

    <div class="source-footer">
      <strong>Nguồn kiểm chứng:</strong> ${escapeHtml(dr.source)}
    </div>
  `;
}

function renderTipDetail(t) {
  const diseases = (t.relatedDiseases || []).map(findDisease).filter(Boolean);
  const nutrients = (t.relatedNutrients || []).map(findNutrient).filter(Boolean);
  const drugs = (t.relatedDrugs || []).map(findDrug).filter(Boolean);

  return `
    <h2 class="detail-heading">${escapeHtml(t.title)}</h2>
    <div class="row-meta-line" style="margin-top:8px;">
      ${t.isEmergency ? '<span class="badge badge-red">Sơ cứu / Cấp cứu 115</span>' : `<span class="badge badge-neutral">${escapeHtml(t.pillar)}</span>`}
      ${evidenceBadgeHtml(t.evidenceGrade)}
    </div>

    ${(t.isEmergency && t.emergencyRule) ? `
      <div class="red-flag-box" role="alert">
        <h3 class="red-flag-title">${ICONS.alertRed} Khi nào cần đi cấp cứu ngay / Gọi 115</h3>
        <p class="detail-p" style="margin:0;">${escapeHtml(t.emergencyRule)}</p>
      </div>
    ` : ""}

    ${(t.neverDo && t.neverDo.length) ? `
      <div class="red-flag-box" role="alert">
        <h3 class="red-flag-title">${ICONS.alertRed} Tuyệt đối KHÔNG làm</h3>
        <ul class="detail-list">
          ${t.neverDo.map(x => `<li>${escapeHtml(x)}</li>`).join("")}
        </ul>
      </div>
    ` : ""}

    <div class="detail-block">
      <h3 class="detail-block-title">Hành động cụ thể</h3>
      <p class="detail-p">${escapeHtml(t.action)}</p>
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">Cơ chế khoa học</h3>
      <p class="detail-p">${escapeHtml(t.mechanism)}</p>
    </div>

    <div class="caution-box">
      <h3 class="caution-title">Lưu ý &amp; Ngoại lệ (Ai không nên áp dụng)</h3>
      <p class="detail-p">${escapeHtml(t.cautions)}</p>
    </div>

    ${diseases.length ? `
      <div class="detail-block">
        <h3 class="detail-block-title">Bệnh lý được hỗ trợ</h3>
        <div class="crosslink-wrap">
          ${diseases.map(d => `
            <button type="button" class="crosslink-btn" data-open-type="disease" data-open-id="${escapeHtml(d.id)}">
              ${ICONS.link}<span>${escapeHtml(d.name)}</span>
            </button>
          `).join("")}
        </div>
      </div>
    ` : ""}

    ${nutrients.length ? `
      <div class="detail-block">
        <h3 class="detail-block-title">Dưỡng chất liên quan</h3>
        <div class="crosslink-wrap">
          ${nutrients.map(n => `
            <button type="button" class="crosslink-btn" data-open-type="nutrient" data-open-id="${escapeHtml(n.id)}">
              ${ICONS.link}<span>${escapeHtml(n.name)}</span>
            </button>
          `).join("")}
        </div>
      </div>
    ` : ""}

    ${drugs.length ? `
      <div class="detail-block">
        <h3 class="detail-block-title">Tương tác thuốc cần lưu ý</h3>
        <div class="crosslink-wrap">
          ${drugs.map(dr => `
            <button type="button" class="crosslink-btn" data-open-type="drug" data-open-id="${escapeHtml(dr.id)}">
              ${ICONS.link}<span>${escapeHtml(dr.name)}</span>
            </button>
          `).join("")}
        </div>
      </div>
    ` : ""}

    <div class="source-footer">
      <strong>Nguồn kiểm chứng:</strong> ${escapeHtml(t.source)}
    </div>
  `;
}

const PWA_MANIFEST_JSON = JSON.stringify({
  name: "Y Khoa Thực Chứng",
  short_name: "Y Khoa",
  description: "Tra cứu bệnh lý, dinh dưỡng, tương tác thuốc và giao thức chăm sóc sức khỏe theo y học thực chứng",
  start_url: "./",
  scope: "./",
  display: "standalone",
  orientation: "portrait",
  background_color: "#F6F7F9",
  theme_color: "#0E5A52",
  lang: "vi",
  icons: [
    { src: "./assets/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
    { src: "./assets/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    { src: "./assets/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
  ]
}, null, 2);

function renderInfoSheet() {
  return `
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;">
      <img src="./assets/apple-touch-icon.png" alt="Biểu tượng Y Khoa Thực Chứng" width="60" height="60" style="border-radius:14px;box-shadow:0 4px 14px rgba(14,90,82,0.22);flex-shrink:0;">
      <div>
        <h2 class="detail-heading" style="margin:0;">Y Khoa Thực Chứng</h2>
        <p class="detail-en" style="margin:2px 0 0;">Phiên bản ${typeof APP_CLIENT_VERSION !== "undefined" ? escapeHtml(APP_CLIENT_VERSION) : "2.9.0"} · Cơ chế Network-First tự cập nhật</p>
      </div>
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">Thang đánh giá Mức độ bằng chứng</h3>
      <p class="detail-p">${evidenceBadgeHtml("A")} Tổng quan hệ thống, phân tích gộp (meta-analysis), thử nghiệm lâm sàng ngẫu nhiên có đối chứng (RCT) chất lượng cao hoặc khuyến cáo chuẩn từ WHO, NIH, AHA, ADA, Bộ Y tế Việt Nam.</p>
      <p class="detail-p">${evidenceBadgeHtml("B")} Nghiên cứu quan sát quy mô lớn, thử nghiệm lâm sàng cỡ mẫu trung bình hoặc đồng thuận lâm sàng có điều kiện.</p>
      <p class="detail-p">${evidenceBadgeHtml("C")} Bằng chứng sơ bộ còn hạn chế hoặc chỉ có lợi ở một số nhóm đối tượng cụ thể.</p>
    </div>

    <div class="red-flag-box">
      <h3 class="red-flag-title">${ICONS.alertRed} Tuyên bố miễn trừ trách nhiệm y khoa</h3>
      <p class="detail-p">Toàn bộ thông tin trong ứng dụng chỉ nhằm mục đích giáo dục sức khỏe và tra cứu tham khảo. Ứng dụng không chẩn đoán bệnh, không kê đơn và không thay thế buổi khám trực tiếp với bác sĩ chuyên khoa. Không tự ý ngưng thuốc đang điều trị hoặc uống liều cao thực phẩm bổ sung khi chưa tham khảo bác sĩ. Trong mọi tình huống cấp cứu, hãy gọi ngay <strong>115</strong> hoặc đến cơ sở y tế gần nhất.</p>
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">Cài đặt PWA &amp; Tự động cập nhật (Network-First)</h3>
      <p class="detail-p">Ứng dụng dùng Service Worker chiến lược <strong>Network-First</strong>: luôn ưu tiên tải bản mới nhất khi có mạng, tự xóa bộ nhớ đệm cũ và tự làm mới khi bạn phát hành phiên bản mới (giữ nguyên danh sách Đã lưu), đồng thời vẫn đọc được ngoại tuyến khi mất mạng.</p>
      <p class="detail-p">Trên Safari iPhone, nhấn nút <strong>Chia sẻ</strong> → <strong>Thêm vào MH chính</strong> để cài đặt với biểu tượng chuẩn iOS.</p>
      <div style="display:grid;grid-template-columns:1fr;gap:8px;margin-top:10px;">
        <button type="button" class="action-btn primary" id="forceResetAppBtn" style="width:100%;">Kiểm tra cập nhật &amp; Làm mới bộ nhớ đệm</button>
        <button type="button" class="action-btn" id="copyManifestBtn" style="width:100%;">Sao chép nội dung manifest.json</button>
      </div>
    </div>
  `;
}

function copyTextToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast("Đã sao chép vào bộ nhớ tạm");
    }).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    showToast("Đã sao chép vào bộ nhớ tạm");
  } catch (e) {
    showToast("Không thể sao chép tự động");
  }
  document.body.removeChild(ta);
}
