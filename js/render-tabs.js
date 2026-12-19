const TAB_TITLES = {
  overview: "Tổng quan",
  diseases: "Bệnh lý thực chứng",
  nutrients: "Kho dinh dưỡng",
  tips: "Mẹo & Công cụ",
  saved: "Đã lưu"
};

function setActiveTab(tab, opts) {
  const scroller = document.getElementById("mainScroll");
  const searchWrap = document.getElementById("searchWrap");
  if (searchWrap) searchWrap.classList.remove("collapsed");
  if (typeof renderRecentSearchBar === "function") renderRecentSearchBar(false);

  // Chạm lại tab đang mở từ thanh dưới -> cuộn mượt về đầu trang (chuẩn iOS)
  if (opts && opts.fromTabBar && state.activeTab === tab && !state.searchQuery) {
    if (scroller && typeof scroller.scrollTo === "function") {
      scroller.scrollTo({ top: 0, behavior: "smooth" });
    } else if (scroller) {
      scroller.scrollTop = 0;
    }
    if (state.tabScrollPos) state.tabScrollPos[tab] = 0;
    return;
  }

  // Ghi nhớ vị trí cuộn của tab hiện tại trước khi chuyển
  if (scroller && state.tabScrollPos && !state.searchQuery) {
    state.tabScrollPos[state.activeTab] = scroller.scrollTop;
  }

  state.activeTab = tab;
  const titleEl = document.getElementById("headerTitle");
  if (titleEl) titleEl.textContent = TAB_TITLES[tab] || "Tổng quan";
  document.querySelectorAll(".tab-btn").forEach(btn => {
    const active = btn.dataset.tab === tab;
    btn.classList.toggle("active", active);
    if (active) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });
  renderMain();
  if (scroller && state.tabScrollPos) {
    scroller.scrollTop = state.tabScrollPos[tab] || 0;
  }
}

function renderMain() {
  const container = document.getElementById("mainScroll");
  if (!container) return;

  if (state.searchQuery.trim().length > 0) {
    container.innerHTML = renderSearchResults(state.searchQuery.trim());
    if (typeof applySearchHighlights === "function" && Array.isArray(state._lastSearchTerms)) {
      applySearchHighlights(container, state._lastSearchTerms);
    }
    return;
  }

  if (state.activeTab === "overview") {
    container.innerHTML = renderOverviewTab();
  } else if (state.activeTab === "diseases") {
    container.innerHTML = renderDiseasesTab();
  } else if (state.activeTab === "nutrients") {
    container.innerHTML = renderNutrientsTab();
  } else if (state.activeTab === "tips") {
    container.innerHTML = renderTipsTab();
  } else if (state.activeTab === "saved") {
    container.innerHTML = renderSavedTab();
  }
}

function renderOverviewTab() {
  const featuredDiseases = ["hypertension", "t2dm", "hpylori", "insomnia"].map(findDisease).filter(Boolean);
  const featuredNutrients = ["vitamin-d3", "iron", "magnesium", "omega3"].map(findNutrient).filter(Boolean);
  const featuredTips = ["first-aid-stroke-befast", "first-aid-fever-dengue", "morning-sunlight"].map(findTip).filter(Boolean);

  return `
    <div class="disclaimer-strip">
      <div class="disclaimer-row">
        <span class="disclaimer-icon">${ICONS.shield}</span>
        <p class="disclaimer-text">
          <strong>Miễn trừ y khoa:</strong> Thông tin tổng hợp từ WHO, CDC, NIH, NHS, Cochrane và Bộ Y tế Việt Nam chỉ mang tính tham khảo giáo dục sức khỏe, không thay thế chẩn đoán hay phác đồ của bác sĩ. Gọi <strong>115</strong> khi có dấu hiệu cấp cứu.
        </p>
      </div>
    </div>

    <div class="stat-strip" role="region" aria-label="Tổng quan cơ sở dữ liệu">
      <button type="button" class="stat-cell" data-jump-tab="diseases">
        <span class="stat-num">${DISEASES.length}</span>
        <span class="stat-label">Bệnh lý phổ biến</span>
      </button>
      <button type="button" class="stat-cell" data-jump-tab="nutrients">
        <span class="stat-num">${NUTRIENTS.length}</span>
        <span class="stat-label">Dưỡng chất 4 tầng</span>
      </button>
      <button type="button" class="stat-cell" data-jump-tab="tips">
        <span class="stat-num">${TIPS.length}</span>
        <span class="stat-label">Giao thức hằng ngày</span>
      </button>
    </div>

    <div class="section-header">
      <h2 class="section-title">Bệnh lý trọng tâm tại Việt Nam</h2>
      <button type="button" class="icon-btn" style="min-height:32px;padding:0 4px;font-size:14px;" data-jump-tab="diseases">Xem tất cả</button>
    </div>
    <div class="ios-group">
      ${featuredDiseases.map(renderDiseaseRow).join("")}
    </div>

    <div class="section-header">
      <h2 class="section-title">Vi chất thường thiếu hụt</h2>
      <button type="button" class="icon-btn" style="min-height:32px;padding:0 4px;font-size:14px;" data-jump-tab="nutrients">Xem tất cả</button>
    </div>
    <div class="ios-group">
      ${featuredNutrients.map(renderNutrientRow).join("")}
    </div>

    <div class="section-header">
      <h2 class="section-title">Giao thức thực hành mức A</h2>
      <button type="button" class="icon-btn" style="min-height:32px;padding:0 4px;font-size:14px;" data-jump-tab="tips">Xem tất cả</button>
    </div>
    <div class="ios-group">
      ${featuredTips.map(renderTipRow).join("")}
    </div>

    <div class="section-header">
      <h2 class="section-title">Công cụ &amp; Tra cứu thực hành nhanh</h2>
    </div>
    <div class="ios-group">
      <button type="button" class="list-row" data-jump-screening="true">
        <div class="row-main">
          <p class="row-title">Bản đồ Tầm soát theo độ tuổi &amp; giới tính</p>
          <p class="row-sub">Lộ trình cá nhân hóa 18–39, 40–49, 50–64 và ≥65 tuổi theo chuẩn USPSTF 2024–2025 &amp; Bộ Y tế VN.</p>
        </div>
        <div class="row-right">${ICONS.chevronRight}</div>
      </button>
      <button type="button" class="list-row" data-jump-firstaid="true">
        <div class="row-main">
          <p class="row-title">Sổ tay Sơ cứu tại nhà &amp; Nhận diện cấp cứu</p>
          <p class="row-sub">Hạ sốt an toàn khi nghi Dengue, pha Oresol chuẩn WHO, đột quỵ BE-FAST, đau ngực, phản vệ &amp; bỏng.</p>
        </div>
        <div class="row-right">${ICONS.chevronRight}</div>
      </button>
      <button type="button" class="list-row" data-jump-vitals="true">
        <div class="row-main">
          <p class="row-title">Nhật ký chỉ số (Huyết áp, Đường huyết, Cân nặng)</p>
          <p class="row-sub">Ghi nhận chỉ số tại nhà trên máy, phân loại tự động và xem biểu đồ xu hướng 14 lần gần nhất.</p>
        </div>
        <div class="row-right">${ICONS.chevronRight}</div>
      </button>
      <button type="button" class="list-row" data-open-previsit="general">
        <div class="row-main">
          <p class="row-title">Phiếu mang đi khám bác sĩ</p>
          <p class="row-sub">Tích chọn triệu chứng, thuốc đang dùng &amp; câu hỏi quan trọng để sao chép hoặc in khi đi khám.</p>
        </div>
        <div class="row-right">${ICONS.chevronRight}</div>
      </button>
      <button type="button" class="list-row" data-jump-drugs="true">
        <div class="row-main">
          <p class="row-title">Tra cứu Tương tác Thuốc &amp; Vi chất (${DRUG_INTERACTIONS.length} nhóm thuốc)</p>
          <p class="row-sub">Kiểm tra nhanh Warfarin, Statin, Metformin, PPI, Levothyroxine, ACEi/ARB và kháng sinh cần tránh hoặc uống cách giờ.</p>
        </div>
        <div class="row-right">${ICONS.chevronRight}</div>
      </button>
      <button type="button" class="list-row" data-jump-tools="true">
        <div class="row-main">
          <p class="row-title">Công cụ lâm sàng: BMI, WHtR, FINDRISC, Hạ sốt, eGFR &amp; Huyết áp</p>
          <p class="row-sub">Đánh giá mỡ nội tạng (WHtR chuẩn NICE), thang FINDRISC, tính liều hạ sốt, CKD-EPI 2021 &amp; kiểm tra tương tác.</p>
        </div>
        <div class="row-right">${ICONS.chevronRight}</div>
      </button>
    </div>
  `;
}

function renderDiseaseRow(d) {
  return `
    <button type="button" class="list-row" data-open-type="disease" data-open-id="${escapeHtml(d.id)}">
      <div class="row-main">
        <p class="row-title">${escapeHtml(d.name)}</p>
        <p class="row-sub">${escapeHtml(d.epidemiology && d.epidemiology.vietnam)}</p>
        <div class="row-meta-line">
          <span class="badge badge-neutral">${escapeHtml(d.system)}</span>
          <span class="badge badge-neutral tabular">${escapeHtml(d.icd)}</span>
          ${evidenceBadgeHtml(d.evidenceGrade)}
        </div>
      </div>
      <div class="row-right">${ICONS.chevronRight}</div>
    </button>
  `;
}

function renderNutrientRow(n) {
  return `
    <button type="button" class="list-row" data-open-type="nutrient" data-open-id="${escapeHtml(n.id)}">
      <div class="row-main">
        <p class="row-title">${escapeHtml(n.name)}</p>
        <p class="row-sub">${escapeHtml(n.rda)}</p>
        <div class="row-meta-line">
          <span class="badge badge-accent">${escapeHtml(n.tier)}</span>
          ${evidenceBadgeHtml(n.evidenceGrade)}
        </div>
      </div>
      <div class="row-right">${ICONS.chevronRight}</div>
    </button>
  `;
}

function renderTipRow(t) {
  return `
    <button type="button" class="list-row" data-open-type="tip" data-open-id="${escapeHtml(t.id)}">
      <div class="row-main">
        <p class="row-title">${escapeHtml(t.title)}</p>
        <p class="row-sub">${escapeHtml(t.action)}</p>
        <div class="row-meta-line">
          ${t.isEmergency ? '<span class="badge badge-red">Sơ cứu / 115</span>' : `<span class="badge badge-neutral">${escapeHtml(t.pillar)}</span>`}
          ${evidenceBadgeHtml(t.evidenceGrade)}
        </div>
      </div>
      <div class="row-right">${ICONS.chevronRight}</div>
    </button>
  `;
}

// [FIX] Bỏ khối Sao lưu & Khôi phục (JSON) bị đặt nhầm ở tab Bệnh lý, chuyển sang đúng tab Đã lưu
function renderDiseasesTab() {
  const prevOptions = ["Tất cả", "Rất phổ biến", "Phổ biến"];
  const filtered = DISEASES.filter(d => {
    const matchSys = state.diseaseSystem === "Tất cả" || d.system === state.diseaseSystem;
    const matchPrev = state.diseasePrevalence === "Tất cả" || d.prevalenceLevel === state.diseasePrevalence;
    return matchSys && matchPrev;
  });

  return `
    <div class="chip-scroller" role="group" aria-label="Lọc theo hệ cơ quan">
      ${DISEASE_SYSTEMS.map(sys => `
        <button type="button" class="chip-btn ${state.diseaseSystem === sys ? "active" : ""}" data-filter-disease-sys="${escapeHtml(sys)}">${escapeHtml(sys)}</button>
      `).join("")}
    </div>
    <div class="segmented" role="group" aria-label="Lọc theo độ phổ biến">
      ${prevOptions.map(opt => `
        <button type="button" class="segment-btn ${state.diseasePrevalence === opt ? "active" : ""}" data-filter-disease-prev="${escapeHtml(opt)}">${escapeHtml(opt)}</button>
      `).join("")}
    </div>
    <div class="section-header">
      <h2 class="section-title">${escapeHtml(state.diseaseSystem === "Tất cả" ? "Danh mục bệnh lý" : state.diseaseSystem)}</h2>
      <span class="section-count">${filtered.length} bệnh lý</span>
    </div>
    ${filtered.length ? `<div class="ios-group">${filtered.map(renderDiseaseRow).join("")}</div>` : `
      <div class="empty-state">
        ${ICONS.searchEmpty}
        <p class="empty-title">Không có bệnh lý phù hợp bộ lọc</p>
        <p class="empty-desc">Thử chuyển về "Tất cả" để xem toàn bộ ${DISEASES.length} bệnh lý thực chứng.</p>
      </div>
    `}
  `;
}

function renderBackupRestoreBlock() {
  return `
    <div class="section-header" style="margin-top:22px;">
      <h2 class="section-title">Sao lưu &amp; Khôi phục (JSON)</h2>
      <span class="section-count">${totalBookmarks()} mục</span>
    </div>
    <div class="calc-block" style="margin-top:0;">
      <p class="calc-desc" style="margin-bottom:12px;">Xuất danh sách Đã lưu ra tệp JSON để chuyển sang iPhone mới hoặc khôi phục khi xóa bộ nhớ Safari. Dữ liệu chỉ lưu cục bộ trên máy của bạn.</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <button type="button" class="action-btn primary" id="exportJsonFileBtn">Tải file .json</button>
        <button type="button" class="action-btn" id="copyJsonBtn">Sao chép JSON</button>
        <button type="button" class="action-btn" id="triggerImportFileBtn">Nhập file .json</button>
        <button type="button" class="action-btn" id="togglePasteJsonBtn">${state.showImportBox ? "Ẩn ô dán JSON" : "Dán mã JSON"}</button>
      </div>
      <input type="file" id="importJsonFileInput" accept="application/json,.json" style="display:none;">
      ${state.showImportBox ? `
        <div style="margin-top:12px;">
          <label class="form-label" for="pasteJsonArea" style="display:block;margin-bottom:6px;">Dán nội dung JSON sao lưu vào đây:</label>
          <textarea id="pasteJsonArea" rows="4" style="width:100%;padding:10px 12px;border:0.5px solid #D1D5DB;border-radius:10px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:16px;color:#111827;background:#F9FAFB;resize:vertical;" placeholder='{"bookmarks":{"disease":[],"nutrient":[],"tip":[],"drug":[]}}'></textarea>
          <button type="button" class="action-btn primary" id="applyPasteJsonBtn" style="width:100%;margin-top:8px;">Khôi phục từ mã JSON</button>
        </div>
      ` : ""}
    </div>
  `;
}

function buildBookmarksBackupJson() {
  return JSON.stringify({
    app: "Y Khoa Thực Chứng",
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    bookmarks: state.bookmarks
  }, null, 2);
}

function downloadBookmarksJson() {
  try {
    const jsonStr = buildBookmarksBackupJson();
    const blob = new Blob([jsonStr], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const dateTag = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `ykhoa-thuc-chung-backup-${dateTag}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Đã xuất tệp sao lưu JSON");
  } catch (e) {
    showToast("Không thể tải tệp — hãy dùng Sao chép JSON");
  }
}

// [FIX] Kiểm tra chặt cấu trúc plain-object & có ít nhất 1 khóa mảng hợp lệ trước khi hợp nhất
function importBookmarksFromText(rawText) {
  try {
    const parsed = JSON.parse(String(rawText || "").trim());
    const bm = parsed && typeof parsed === "object" && !Array.isArray(parsed) && parsed.bookmarks
      ? parsed.bookmarks
      : parsed;
    if (!bm || typeof bm !== "object" || Array.isArray(bm)) {
      showToast("Định dạng JSON không hợp lệ");
      return;
    }
    const hasRecognizedKey = ["disease", "nutrient", "tip", "drug"].some(k => Array.isArray(bm[k]));
    if (!hasRecognizedKey) {
      showToast("JSON không chứa danh sách mục đã lưu hợp lệ");
      return;
    }

    const validD = new Set(DISEASES.map(x => x.id));
    const validN = new Set(NUTRIENTS.map(x => x.id));
    const validT = new Set(TIPS.map(x => x.id));
    const validDr = new Set(DRUG_INTERACTIONS.map(x => x.id));

    const mergeUnique = (existing, incoming, validSet) => {
      const set = new Set(existing);
      let added = 0;
      if (Array.isArray(incoming)) {
        incoming.forEach(id => {
          if (typeof id === "string" && validSet.has(id) && !set.has(id)) {
            set.add(id);
            added++;
          }
        });
      }
      return { list: Array.from(set), added };
    };

    const rD = mergeUnique(state.bookmarks.disease, bm.disease, validD);
    const rN = mergeUnique(state.bookmarks.nutrient, bm.nutrient, validN);
    const rT = mergeUnique(state.bookmarks.tip, bm.tip, validT);
    const rDr = mergeUnique(state.bookmarks.drug, bm.drug, validDr);

    state.bookmarks = { disease: rD.list, nutrient: rN.list, tip: rT.list, drug: rDr.list };
    saveBookmarks();
    state.showImportBox = false;
    renderMain();
    const totalAdded = rD.added + rN.added + rT.added + rDr.added;
    showToast(totalAdded > 0 ? `Đã khôi phục thêm ${totalAdded} mục` : "Danh sách đã đồng bộ (0 mục mới)");
  } catch (e) {
    showToast("Lỗi đọc JSON — kiểm tra lại nội dung tệp");
  }
}

function renderDrugRow(dr) {
  const sevClass = dr.severity === "Nghiêm trọng" ? "badge-red" : "badge-grade-b";
  return `
    <button type="button" class="list-row" data-open-type="drug" data-open-id="${escapeHtml(dr.id)}">
      <div class="row-main">
        <p class="row-title">${escapeHtml(dr.name)}</p>
        <p class="row-sub">${escapeHtml(dr.examples)}</p>
        <div class="row-meta-line">
          <span class="badge ${sevClass}">${escapeHtml(dr.severity)}</span>
          <span class="badge badge-neutral">${escapeHtml(dr.category)}</span>
        </div>
      </div>
      <div class="row-right">${ICONS.chevronRight}</div>
    </button>
  `;
}

function renderNutrientsTab() {
  const isDrugs = state.nutrientSubView === "drugs";
  const segHtml = `
    <div class="segmented" role="tablist" aria-label="Chọn kho dưỡng chất hoặc tương tác thuốc">
      <button type="button" class="segment-btn ${!isDrugs ? "active" : ""}" data-nutrient-subview="catalog" role="tab" aria-selected="${!isDrugs}">Kho dưỡng chất (${NUTRIENTS.length})</button>
      <button type="button" class="segment-btn ${isDrugs ? "active" : ""}" data-nutrient-subview="drugs" role="tab" aria-selected="${isDrugs}">Tương tác thuốc (${DRUG_INTERACTIONS.length})</button>
    </div>
  `;

  if (isDrugs) {
    return `
      ${segHtml}
      <div class="disclaimer-strip" style="margin-bottom:14px;">
        <div class="disclaimer-row">
          <span class="disclaimer-icon">${ICONS.shield}</span>
          <p class="disclaimer-text">
            <strong>Lưu ý dùng thuốc an toàn:</strong> Bảng tra cứu tập trung vào các tương tác Thuốc – Vi chất – Thực phẩm có bằng chứng lâm sàng rõ ràng (FDA/NIH). Không tự ý ngưng thuốc kê đơn khi thấy cảnh báo; hãy trao đổi với bác sĩ hoặc dược sĩ lâm sàng.
          </p>
        </div>
      </div>
      <div class="section-header">
        <h2 class="section-title">Ma trận tương tác nhóm thuốc phổ biến</h2>
        <span class="section-count">${DRUG_INTERACTIONS.length} nhóm</span>
      </div>
      <div class="ios-group">
        ${DRUG_INTERACTIONS.map(renderDrugRow).join("")}
      </div>
    `;
  }

  const filtered = NUTRIENTS.filter(n => {
    const matchTier = state.nutrientTier === "Tất cả" || n.tier === state.nutrientTier;
    const matchGoal = state.nutrientGoal === "Tất cả mục tiêu" || (Array.isArray(n.goals) && n.goals.includes(state.nutrientGoal));
    return matchTier && matchGoal;
  });

  return `
    ${segHtml}
    <div class="chip-scroller" role="group" aria-label="Lọc theo tầng dinh dưỡng">
      ${NUTRIENT_TIERS.map(t => `
        <button type="button" class="chip-btn ${state.nutrientTier === t ? "active" : ""}" data-filter-nutrient-tier="${escapeHtml(t)}">${escapeHtml(t)}</button>
      `).join("")}
    </div>
    <div class="chip-scroller" role="group" aria-label="Lọc theo mục tiêu sức khỏe">
      ${NUTRIENT_GOALS.map(g => `
        <button type="button" class="chip-btn ${state.nutrientGoal === g ? "active" : ""}" data-filter-nutrient-goal="${escapeHtml(g)}">${escapeHtml(g)}</button>
      `).join("")}
    </div>
    <div class="section-header">
      <h2 class="section-title">${escapeHtml(state.nutrientTier === "Tất cả" ? "Kho dưỡng chất & hoạt chất" : state.nutrientTier)}</h2>
      <span class="section-count">${filtered.length} chất</span>
    </div>
    ${filtered.length ? `<div class="ios-group">${filtered.map(renderNutrientRow).join("")}</div>` : `
      <div class="empty-state">
        ${ICONS.searchEmpty}
        <p class="empty-title">Không tìm thấy dưỡng chất khớp cả hai bộ lọc</p>
        <p class="empty-desc">Thử chọn "Tất cả mục tiêu" hoặc "Tất cả" để mở rộng danh sách.</p>
      </div>
    `}
  `;
}

function renderTipsTab() {
  const sub = state.tipSubView;
  const headerSwitch = `
    <div class="segmented" role="tablist" aria-label="Chọn giao thức, lịch tầm soát hoặc công cụ tính">
      <button type="button" class="segment-btn ${sub === "protocols" ? "active" : ""}" data-tip-subview="protocols" role="tab" aria-selected="${sub === "protocols"}">Giao thức (${TIPS.length})</button>
      <button type="button" class="segment-btn ${sub === "screening" ? "active" : ""}" data-tip-subview="screening" role="tab" aria-selected="${sub === "screening"}">Lịch tầm soát</button>
      <button type="button" class="segment-btn ${sub === "tools" ? "active" : ""}" data-tip-subview="tools" role="tab" aria-selected="${sub === "tools"}">Công cụ tính</button>
    </div>
  `;

  if (sub === "tools") {
    return headerSwitch + renderClinicalCalculators();
  }
  if (sub === "screening") {
    return headerSwitch + renderScreeningMap();
  }

  const filtered = TIPS.filter(t => state.tipPillar === "Tất cả" || t.pillar === state.tipPillar);
  return `
    ${headerSwitch}
    <div class="chip-scroller" role="group" aria-label="Lọc theo 6 trụ cột">
      ${TIP_PILLARS.map(p => `
        <button type="button" class="chip-btn ${state.tipPillar === p ? "active" : ""}" data-filter-tip-pillar="${escapeHtml(p)}">${escapeHtml(p)}</button>
      `).join("")}
    </div>
    <div class="section-header">
      <h2 class="section-title">${escapeHtml(state.tipPillar === "Tất cả" ? "Giao thức chăm sóc sức khỏe" : state.tipPillar)}</h2>
      <span class="section-count">${filtered.length} giao thức</span>
    </div>
    <div class="ios-group">
      ${filtered.map(renderTipRow).join("")}
    </div>
  `;
}

function renderScreeningRow(item) {
  const clickable = Boolean(item.relatedDiseaseId && findDisease(item.relatedDiseaseId));
  const tagOpen = clickable
    ? `<button type="button" class="list-row" data-open-type="disease" data-open-id="${escapeHtml(item.relatedDiseaseId)}">`
    : `<div class="list-row" style="cursor:default;">`;
  const tagClose = clickable ? `</button>` : `</div>`;
  return `
    ${tagOpen}
      <div class="row-main">
        <p class="row-title">${escapeHtml(item.title)}</p>
        <p class="row-sub" style="color:#0E5A52;font-weight:500;">${escapeHtml(item.freq)}</p>
        <p class="row-sub" style="margin-top:3px;">${escapeHtml(item.detail)}</p>
        <div class="row-meta-line">
          ${evidenceBadgeHtml(item.grade)}
          ${clickable ? `<span class="badge badge-neutral">Xem bệnh lý liên quan</span>` : ""}
        </div>
      </div>
      ${clickable ? `<div class="row-right">${ICONS.chevronRight}</div>` : ""}
    ${tagClose}
  `;
}

function renderScreeningMap() {
  const group = SCREENING_MAP[state.screeningAge] || SCREENING_MAP["40-49"];
  const sexItems = state.screeningSex === "female" ? group.female : group.male;
  const sexLabel = state.screeningSex === "female" ? "Nữ giới" : "Nam giới";
  const ageObj = SCREENING_AGES.find(a => a.id === state.screeningAge) || SCREENING_AGES[1];
  const activeRisk = (typeof SCREENING_RISK_PROFILES !== "undefined")
    ? SCREENING_RISK_PROFILES.find(r => r.id === state.screeningRisk)
    : null;

  return `
    <div class="segmented" role="group" aria-label="Chọn giới tính sinh học">
      <button type="button" class="segment-btn ${state.screeningSex === "female" ? "active" : ""}" data-screening-sex="female">Nữ giới</button>
      <button type="button" class="segment-btn ${state.screeningSex === "male" ? "active" : ""}" data-screening-sex="male">Nam giới</button>
    </div>
    <div class="chip-scroller" role="group" aria-label="Chọn nhóm độ tuổi">
      ${SCREENING_AGES.map(a => `
        <button type="button" class="chip-btn ${state.screeningAge === a.id ? "active" : ""}" data-screening-age="${escapeHtml(a.id)}">${escapeHtml(a.label)}</button>
      `).join("")}
    </div>
    ${typeof SCREENING_RISK_PROFILES !== "undefined" ? `
      <div class="chip-scroller" role="group" aria-label="Lọc thêm yếu tố nguy cơ đặc thù" style="margin-top:-4px;">
        <button type="button" class="chip-btn ${state.screeningRisk === "none" ? "active" : ""}" data-screening-risk="none">Nguy cơ chuẩn</button>
        ${SCREENING_RISK_PROFILES.map(r => `
          <button type="button" class="chip-btn ${state.screeningRisk === r.id ? "active" : ""}" data-screening-risk="${escapeHtml(r.id)}">+ ${escapeHtml(r.label)}</button>
        `).join("")}
      </div>
    ` : ""}

    <div class="disclaimer-strip" style="margin-bottom:14px;">
      <div class="disclaimer-row">
        <span class="disclaimer-icon">${ICONS.shield}</span>
        <p class="disclaimer-text">
          <strong>${escapeHtml(sexLabel)}, ${escapeHtml(ageObj.label)}:</strong> ${escapeHtml(group.headline)}
        </p>
      </div>
      ${group.tipId ? `
        <button type="button" class="crosslink-btn" style="margin-top:10px;width:100%;justify-content:center;" data-open-type="tip" data-open-id="${escapeHtml(group.tipId)}">
          ${ICONS.link}<span>Đọc hướng dẫn chi tiết cho mốc ${escapeHtml(ageObj.label)}</span>
        </button>
      ` : ""}
    </div>

    ${activeRisk ? `
      <div class="section-header">
        <h2 class="section-title">Bổ sung theo nguy cơ: ${escapeHtml(activeRisk.label)}</h2>
        <span class="section-count">${activeRisk.items.length} hạng mục</span>
      </div>
      <div class="info-callout" style="margin-bottom:10px;">
        <p class="detail-p" style="margin:0;">${escapeHtml(activeRisk.headline)}</p>
      </div>
      <div class="ios-group" style="margin-bottom:18px;">
        ${activeRisk.items.map(renderScreeningRow).join("")}
      </div>
    ` : ""}

    <div class="section-header">
      <h2 class="section-title">Tầm soát riêng cho ${escapeHtml(sexLabel)} (${escapeHtml(ageObj.label)})</h2>
      <span class="section-count">${sexItems.length} hạng mục</span>
    </div>
    <div class="ios-group">
      ${sexItems.map(renderScreeningRow).join("")}
    </div>

    <div class="section-header">
      <h2 class="section-title">Tầm soát nền tảng chung (${escapeHtml(ageObj.label)})</h2>
      <span class="section-count">${group.common.length} hạng mục</span>
    </div>
    <div class="ios-group">
      ${group.common.map(renderScreeningRow).join("")}
    </div>

    <div class="caution-box" style="margin-top:16px;">
      <h3 class="caution-title">Tránh tầm soát thừa không cần thiết</h3>
      <p class="detail-p">${escapeHtml(group.avoid)}</p>
    </div>
  `;
}

function renderSavedTab() {
  const segs = [
    { id: "all", label: "Tất cả" },
    { id: "disease", label: "Bệnh lý" },
    { id: "nutrient", label: "Dinh dưỡng" },
    { id: "tip", label: "Giao thức" }
  ];

  const savedDiseases = state.bookmarks.disease.map(findDisease).filter(Boolean);
  const savedNutrients = state.bookmarks.nutrient.map(findNutrient).filter(Boolean);
  const savedDrugs = state.bookmarks.drug.map(findDrug).filter(Boolean);
  const savedTips = state.bookmarks.tip.map(findTip).filter(Boolean);

  const showD = (state.savedSegment === "all" || state.savedSegment === "disease") && savedDiseases.length > 0;
  const showN = (state.savedSegment === "all" || state.savedSegment === "nutrient") && savedNutrients.length > 0;
  const showDr = (state.savedSegment === "all" || state.savedSegment === "nutrient") && savedDrugs.length > 0;
  const showT = (state.savedSegment === "all" || state.savedSegment === "tip") && savedTips.length > 0;
  const hasAny = showD || showN || showDr || showT;

  return `
    ${typeof renderQuickProfileCard === "function" ? renderQuickProfileCard() : ""}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;">
      <button type="button" class="action-btn" data-jump-vitals="true">Nhật ký chỉ số</button>
      <button type="button" class="action-btn" data-open-previsit="general">Phiếu đi khám</button>
    </div>
    <div class="segmented" role="group" aria-label="Lọc mục đã lưu">
      ${segs.map(s => `
        <button type="button" class="segment-btn ${state.savedSegment === s.id ? "active" : ""}" data-saved-seg="${escapeHtml(s.id)}">${escapeHtml(s.label)}</button>
      `).join("")}
    </div>
    ${!hasAny ? `
      <div class="empty-state">
        ${ICONS.emptyBookmark}
        <p class="empty-title">Chưa có mục nào trong danh sách theo dõi</p>
        <p class="empty-desc">Nhấn biểu tượng dấu trang ở góc trên phải khi xem chi tiết bệnh lý, dưỡng chất hoặc giao thức để lưu lại xem nhanh.</p>
      </div>
    ` : `
      ${showD ? `
        <div class="section-header"><h2 class="section-title">Bệnh lý đã lưu</h2><span class="section-count">${savedDiseases.length}</span></div>
        <div class="ios-group">${savedDiseases.map(renderDiseaseRow).join("")}</div>
      ` : ""}
      ${showN ? `
        <div class="section-header"><h2 class="section-title">Dưỡng chất đã lưu</h2><span class="section-count">${savedNutrients.length}</span></div>
        <div class="ios-group">${savedNutrients.map(renderNutrientRow).join("")}</div>
      ` : ""}
      ${showDr ? `
        <div class="section-header"><h2 class="section-title">Tương tác thuốc đã lưu</h2><span class="section-count">${savedDrugs.length}</span></div>
        <div class="ios-group">${savedDrugs.map(renderDrugRow).join("")}</div>
      ` : ""}
      ${showT ? `
        <div class="section-header"><h2 class="section-title">Giao thức đã lưu</h2><span class="section-count">${savedTips.length}</span></div>
        <div class="ios-group">${savedTips.map(renderTipRow).join("")}</div>
      ` : ""}
    `}
    ${renderBackupRestoreBlock()}
  `;
}
