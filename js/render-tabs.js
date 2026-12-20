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
  renderMain({ fromTabSwitch: true });
  if (scroller && state.tabScrollPos) {
    scroller.scrollTop = state.tabScrollPos[tab] || 0;
  }
}

const _tabPanes = {};
const _renderedTabs = new Set();
const _dirtyTabs = new Set(["overview", "diseases", "nutrients", "tips", "saved"]);
let _activePaneKey = "";
let _lastRenderedSearchQuery = "";

function markTabDirty(tab) {
  if (tab) _dirtyTabs.add(tab);
}

function markAllTabsDirty() {
  ["overview", "diseases", "nutrients", "tips", "saved"].forEach(t => _dirtyTabs.add(t));
}

function ensureTabPanes(container) {
  if (_tabPanes.overview && container.contains(_tabPanes.overview)) return _tabPanes;
  container.innerHTML = "";
  const keys = ["overview", "diseases", "nutrients", "tips", "saved", "search"];
  keys.forEach(key => {
    const pane = document.createElement("div");
    pane.id = "tab-pane-" + key;
    pane.className = "tab-pane";
    pane.dataset.pane = key;
    container.appendChild(pane);
    _tabPanes[key] = pane;
  });
  _renderedTabs.clear();
  markAllTabsDirty();
  _activePaneKey = "";
  _lastRenderedSearchQuery = "";
  return _tabPanes;
}

function showTabPane(key) {
  if (_activePaneKey === key) return;
  Object.keys(_tabPanes).forEach(k => {
    if (_tabPanes[k]) _tabPanes[k].classList.toggle("active", k === key);
  });
  _activePaneKey = key;
}

function renderTabContentHtml(tab) {
  if (tab === "overview") return renderOverviewTab();
  if (tab === "diseases") return renderDiseasesTab();
  if (tab === "nutrients") return renderNutrientsTab();
  if (tab === "tips") return renderTipsTab();
  if (tab === "saved") return renderSavedTab();
  return "";
}

function renderMain(opts) {
  const container = document.getElementById("mainScroll");
  if (!container) return;
  const panes = ensureTabPanes(container);
  const q = state.searchQuery.trim();

  if (q.length > 0) {
    showTabPane("search");
    if (q !== _lastRenderedSearchQuery || (opts && opts.force)) {
      _lastRenderedSearchQuery = q;
      const searchPane = panes.search;
      searchPane.innerHTML = renderSearchResults(q);
      if (typeof applySearchHighlights === "function" && Array.isArray(state._lastSearchTerms)) {
        applySearchHighlights(searchPane, state._lastSearchTerms);
      }
      container.scrollTop = 0;
    }
    return;
  }

  _lastRenderedSearchQuery = "";
  const tab = state.activeTab || "overview";
  const fromTabSwitch = Boolean(opts && opts.fromTabSwitch);
  if (!fromTabSwitch) {
    _dirtyTabs.add(tab);
  }

  const pane = panes[tab];
  if (pane && (!_renderedTabs.has(tab) || _dirtyTabs.has(tab) || (opts && opts.force))) {
    pane.innerHTML = renderTabContentHtml(tab);
    if (typeof annotateGlossaryTerms === "function") {
      annotateGlossaryTerms(pane);
    }
    _renderedTabs.add(tab);
    _dirtyTabs.delete(tab);
  }
  showTabPane(tab);
}

function renderOverviewTab() {
  const featuredDiseases = ["hypertension", "t2dm", "hpylori", "insomnia"].map(findDisease).filter(Boolean);
  const featuredNutrients = ["vitamin-d3", "iron", "magnesium", "omega3"].map(findNutrient).filter(Boolean);
  const featuredTips = ["first-aid-stroke-befast", "first-aid-fever-dengue", "morning-sunlight"].map(findTip).filter(Boolean);

  return `
    <button type="button" class="emergency-banner-card" data-open-emergency="1" aria-label="Mở chế độ Khẩn cấp 115 và Hạ sốt nhanh">
      <div>
        <div class="emergency-banner-title">Khẩn cấp 115 &amp; Hạ sốt nhanh (1 chạm)</div>
        <div class="emergency-banner-sub">Gọi 115, 6 phác đồ sinh tử (BE-FAST, CPR, hóc dị vật, co giật) &amp; tính liều hạ sốt ngay</div>
      </div>
      <span style="flex-shrink:0;color:var(--red);">${ICONS.chevronRight}</span>
    </button>

    <div class="disclaimer-strip">
      <div class="disclaimer-row">
        <span class="disclaimer-icon">${ICONS.shield}</span>
        <p class="disclaimer-text">
          <strong>Miễn trừ y khoa:</strong> Thông tin tổng hợp từ WHO, CDC, NIH, NHS, Cochrane và Bộ Y tế Việt Nam chỉ mang tính tham khảo giáo dục sức khỏe, không thay thế chẩn đoán hay phác đồ của bác sĩ. Gọi <strong>115</strong> khi có dấu hiệu cấp cứu.
        </p>
      </div>
    </div>

    ${typeof renderPersonalizedOverviewCard === "function" ? renderPersonalizedOverviewCard() : ""}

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
function renderDiseasesListInner() {
  const filtered = DISEASES.filter(d => {
    const matchSys = state.diseaseSystem === "Tất cả" || d.system === state.diseaseSystem;
    const matchPrev = state.diseasePrevalence === "Tất cả" || d.prevalenceLevel === state.diseasePrevalence;
    return matchSys && matchPrev;
  });
  return `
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

function updateDiseasesListOnly() {
  const pane = _tabPanes.diseases;
  const listWrap = pane && pane.querySelector("#diseaseListSection");
  if (!pane || !listWrap) {
    renderMain();
    return;
  }
  pane.querySelectorAll("[data-filter-disease-sys]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filterDiseaseSys === state.diseaseSystem);
  });
  pane.querySelectorAll("[data-filter-disease-prev]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filterDiseasePrev === state.diseasePrevalence);
  });
  listWrap.innerHTML = renderDiseasesListInner();
  if (typeof annotateGlossaryTerms === "function") annotateGlossaryTerms(listWrap);
}

function renderDiseasesTab() {
  const prevOptions = ["Tất cả", "Rất phổ biến", "Phổ biến"];
  return `
    <div class="chip-scroller" role="group" aria-label="Lọc theo hệ cơ quan">
      ${DISEASE_SYSTEMS.map(sys => `
        <button type="button" class="chip-btn ${state.diseaseSystem === sys ? "active" : ""}" data-filter-disease-sys="${escapeHtml(sys)}">${typeof getSystemIconSvg === "function" ? getSystemIconSvg(sys) : ""}<span>${escapeHtml(sys)}</span></button>
      `).join("")}
    </div>
    <div class="segmented" role="group" aria-label="Lọc theo độ phổ biến">
      ${prevOptions.map(opt => `
        <button type="button" class="segment-btn ${state.diseasePrevalence === opt ? "active" : ""}" data-filter-disease-prev="${escapeHtml(opt)}">${escapeHtml(opt)}</button>
      `).join("")}
    </div>
    <div id="diseaseListSection">${renderDiseasesListInner()}</div>
  `;
}

function renderBackupRestoreBlock() {
  const lastTs = typeof getLastBackupAt === "function" ? getLastBackupAt() : 0;
  const vitalsCount = (state.vitalsLog || []).length;
  const daysSinceBackup = lastTs ? Math.floor((Date.now() - lastTs) / 86400000) : 999;
  const needsReminder = vitalsCount > 10 && (!lastTs || daysSinceBackup >= 7);
  const lastBackupText = lastTs && typeof formatVitalDateTime === "function"
    ? `Sao lưu gần nhất: ${formatVitalDateTime(lastTs)}`
    : "Chưa sao lưu lần nào trên thiết bị này";

  return `
    <div class="section-header" style="margin-top:22px;">
      <h2 class="section-title">Sao lưu &amp; Khôi phục Toàn bộ (v2)</h2>
      <span class="section-count">${totalBookmarks()} lưu · ${vitalsCount} chỉ số</span>
    </div>
    <div class="calc-block" style="margin-top:0;">
      <p class="calc-desc" style="margin-bottom:8px;">Xuất 1 tệp JSON duy nhất gom đủ <strong>Đã lưu, Hồ sơ cá nhân, Nhật ký chỉ số (${vitalsCount}), Phiếu đi khám, Lịch sử đọc và Cài đặt hiển thị</strong> để không mất dữ liệu khi đổi iPhone hoặc dọn bộ nhớ Safari. Tương thích ngược với tệp sao lưu v1 cũ.</p>
      <p class="history-count-text" style="margin:0 0 10px;">${escapeHtml(lastBackupText)}</p>
      ${needsReminder ? `
        <div class="caution-box" style="margin-bottom:10px;">
          <p class="detail-p" style="margin:0;">Bạn đang có <strong>${vitalsCount} bản ghi Nhật ký chỉ số</strong> chưa sao lưu gần đây — nên tải tệp JSON để tránh mất dữ liệu khi Safari dọn bộ nhớ.</p>
        </div>
      ` : ""}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <button type="button" class="action-btn primary" id="exportJsonFileBtn">Tải file .json</button>
        <button type="button" class="action-btn" id="copyJsonBtn">Sao chép JSON</button>
        <button type="button" class="action-btn" id="triggerImportFileBtn">Nhập file .json</button>
        <button type="button" class="action-btn" id="togglePasteJsonBtn">${state.showImportBox ? "Ẩn ô dán JSON" : "Dán mã JSON"}</button>
      </div>
      <input type="file" id="importJsonFileInput" accept="application/json,.json" style="display:none;">
      ${state.showImportBox ? `
        <div style="margin-top:12px;">
          <label class="form-label" for="pasteJsonArea" style="display:block;margin-bottom:6px;">Dán nội dung JSON sao lưu (v1 hoặc v2) vào đây:</label>
          <textarea id="pasteJsonArea" rows="4" style="width:100%;padding:10px 12px;border:0.5px solid var(--border-hairline);border-radius:10px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:16px;color:var(--text-primary);background:var(--bg-subtle);resize:vertical;" placeholder='{"schemaVersion":2,"bookmarks":{...},"vitalsLog":[...]}'></textarea>
          <button type="button" class="action-btn primary" id="applyPasteJsonBtn" style="width:100%;margin-top:8px;">Khôi phục từ mã JSON</button>
        </div>
      ` : ""}
    </div>
  `;
}

function buildFullBackupJson() {
  return JSON.stringify({
    app: "Y Khoa Thực Chứng",
    appVersion: typeof APP_CLIENT_VERSION !== "undefined" ? APP_CLIENT_VERSION : "4.2.2",
    schemaVersion: 2,
    exportedAt: new Date().toISOString(),
    bookmarks: state.bookmarks,
    profile: state.profile,
    vitalsLog: state.vitalsLog || [],
    previsit: state.previsit || {},
    readingHistory: state.readingHistory || [],
    prefs: state.prefs || { theme: "system", fontScale: "md" },
    recentSearches: state.recentSearches || [],
    medCabinet: state.medCabinet || [],
    labHistory: state.labHistory || [],
    savedMeta: state.savedMeta || { notes: {}, tags: {} }
  }, null, 2);
}

function buildBookmarksBackupJson() {
  if (typeof setLastBackupAt === "function") setLastBackupAt(Date.now());
  return buildFullBackupJson();
}

function downloadBookmarksJson() {
  try {
    const jsonStr = buildBookmarksBackupJson();
    const blob = new Blob([jsonStr], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const dateTag = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `ykhoa-thuc-chung-backup-v2-${dateTag}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    renderMain();
    showToast("Đã xuất tệp sao lưu toàn diện (v2)");
  } catch (e) {
    showToast("Không thể tải tệp — hãy dùng Sao chép JSON");
  }
}

// Khôi phục dữ liệu hỗ trợ cả schemaVersion: 2 (toàn diện) và schemaVersion: 1 (tương thích ngược)
function importBookmarksFromText(rawText) {
  try {
    const parsed = JSON.parse(String(rawText || "").trim());
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      showToast("Định dạng JSON không hợp lệ");
      return;
    }

    const bm = parsed.bookmarks && typeof parsed.bookmarks === "object" && !Array.isArray(parsed.bookmarks)
      ? parsed.bookmarks
      : parsed;
    const hasRecognizedBm = bm && ["disease", "nutrient", "tip", "drug", "lab", "food"].some(k => Array.isArray(bm[k]));
    const hasV2Payload = Number(parsed.schemaVersion) >= 2 && (
      Array.isArray(parsed.vitalsLog) ||
      Array.isArray(parsed.medCabinet) ||
      Array.isArray(parsed.labHistory) ||
      (parsed.profile && typeof parsed.profile === "object") ||
      (parsed.previsit && typeof parsed.previsit === "object")
    );

    if (!hasRecognizedBm && !hasV2Payload) {
      showToast("JSON không chứa dữ liệu sao lưu hợp lệ");
      return;
    }

    let totalBmAdded = 0;
    if (hasRecognizedBm) {
      const validD = new Set(DISEASES.map(x => x.id));
      const validN = new Set(NUTRIENTS.map(x => x.id));
      const validT = new Set(TIPS.map(x => x.id));
      const validDr = new Set(DRUG_INTERACTIONS.map(x => x.id));
      const validL = new Set((typeof LAB_TESTS !== "undefined" ? LAB_TESTS : []).map(x => x.id));
      const validF = new Set((typeof VN_CLINICAL_FOODS !== "undefined" ? VN_CLINICAL_FOODS : []).map(x => x.id));

      const mergeUnique = (existing, incoming, validSet) => {
        const set = new Set(Array.isArray(existing) ? existing : []);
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
      const rL = mergeUnique(state.bookmarks.lab, bm.lab, validL);
      const rF = mergeUnique(state.bookmarks.food, bm.food, validF);
      state.bookmarks = { disease: rD.list, nutrient: rN.list, tip: rT.list, drug: rDr.list, lab: rL.list, food: rF.list };
      saveBookmarks();
      totalBmAdded = rD.added + rN.added + rT.added + rDr.added + rL.added + rF.added;
    }

    let vitalsAdded = 0;
    let restoredSections = [];

    if (Number(parsed.schemaVersion) >= 2) {
      // 1. Hồ sơ nhanh
      if (parsed.profile && typeof parsed.profile === "object" && parsed.profile.saved) {
        const p = parsed.profile;
        state.profile = {
          saved: true,
          sex: p.sex === "male" ? "male" : "female",
          age: Math.min(110, Math.max(1, Math.round(Number(p.age) || 35))),
          heightCm: Math.min(230, Math.max(80, Math.round(Number(p.heightCm) || 162))),
          weightKg: Math.min(250, Math.max(15, Number((Number(p.weightKg) || 56).toFixed(1)))),
          conditions: typeof sanitizeProfileConditions === "function" ? sanitizeProfileConditions(p.conditions) : []
        };
        try { localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(state.profile)); } catch (e) {}
        if (typeof applyProfileToState === "function") applyProfileToState(state.profile);
        restoredSections.push("Hồ sơ");
      }

      // 1b. Nhãn & Ghi chú cá nhân cho mục Đã lưu
      if (parsed.savedMeta && typeof parsed.savedMeta === "object") {
        if (!state.savedMeta) state.savedMeta = { notes: {}, tags: {} };
        const validMetaKeyRe = /^(disease|nutrient|tip|drug|lab|food):[a-z0-9-]+$/i;
        const inNotes = parsed.savedMeta.notes && typeof parsed.savedMeta.notes === "object" ? parsed.savedMeta.notes : {};
        Object.keys(inNotes).forEach(k => {
          if (!validMetaKeyRe.test(k)) return;
          const v = String(inNotes[k] || "").trim().slice(0, 600);
          if (v && !state.savedMeta.notes[k]) state.savedMeta.notes[k] = v;
        });
        const inTags = parsed.savedMeta.tags && typeof parsed.savedMeta.tags === "object" ? parsed.savedMeta.tags : {};
        const presets = typeof SAVED_TAG_PRESETS !== "undefined" ? SAVED_TAG_PRESETS : [];
        Object.keys(inTags).forEach(k => {
          if (!validMetaKeyRe.test(k)) return;
          if (Array.isArray(inTags[k])) {
            const merged = new Set(Array.isArray(state.savedMeta.tags[k]) ? state.savedMeta.tags[k] : []);
            inTags[k].forEach(t => { if (presets.includes(t)) merged.add(t); });
            if (merged.size) state.savedMeta.tags[k] = Array.from(merged);
          }
        });
        if (typeof saveSavedMeta === "function") saveSavedMeta();
        restoredSections.push("Ghi chú & Nhãn");
      }

      // 2. Nhật ký chỉ số (hợp nhất chống trùng theo id hoặc ts+type)
      if (Array.isArray(parsed.vitalsLog) && parsed.vitalsLog.length) {
        const existingKeys = new Set((state.vitalsLog || []).map(x => `${x.type}:${x.ts}`));
        parsed.vitalsLog.forEach(x => {
          if (!x || typeof x !== "object" || !["bp", "glucose", "weight"].includes(x.type)) return;
          const ts = Number.isFinite(Number(x.ts)) ? Number(x.ts) : Date.now();
          const key = `${x.type}:${ts}`;
          if (existingKeys.has(key)) return;
          if (x.type === "bp") {
            const s = Number(x.sys), d = Number(x.dia);
            if (!Number.isFinite(s) || !Number.isFinite(d) || s < 60 || s > 260 || d < 35 || d > 160 || s <= d) return;
          } else if (x.type === "glucose") {
            const v = Number(x.val);
            if (!Number.isFinite(v) || v < 0.5 || v > 60) return;
          } else {
            const v = Number(x.val);
            if (!Number.isFinite(v) || v < 2 || v > 300) return;
          }
          existingKeys.add(key);
          const safeId = typeof x.id === "string" && x.id.trim() ? x.id.trim().slice(0, 64) : `v_${ts}_${Math.random().toString(36).slice(2, 6)}`;
          state.vitalsLog.push({
            id: safeId,
            type: x.type,
            ts,
            sys: x.type === "bp" ? Number(x.sys) : undefined,
            dia: x.type === "bp" ? Number(x.dia) : undefined,
            pulse: x.type === "bp" && Number.isFinite(Number(x.pulse)) && Number(x.pulse) >= 0 && Number(x.pulse) <= 240 ? Number(x.pulse) : 0,
            val: x.type !== "bp" ? Number(x.val) : undefined,
            timing: x.timing === "postmeal" ? "postmeal" : "fasting"
          });
          vitalsAdded++;
        });
        state.vitalsLog.sort((a, b) => b.ts - a.ts);
        if (typeof MAX_VITAL_ENTRIES !== "undefined" && state.vitalsLog.length > MAX_VITAL_ENTRIES) {
          state.vitalsLog.length = MAX_VITAL_ENTRIES;
        }
        if (typeof saveVitalsLog === "function") saveVitalsLog();
        if (vitalsAdded > 0) restoredSections.push(`${vitalsAdded} chỉ số`);
      }

      // 3. Phiếu đi khám
      if (parsed.previsit && typeof parsed.previsit === "object") {
        const pv = parsed.previsit;
        const hasPvData = Boolean(
          pv.diseaseId ||
          (Array.isArray(pv.checkedSymptoms) && pv.checkedSymptoms.length) ||
          (typeof pv.customSymptoms === "string" && pv.customSymptoms.trim()) ||
          (typeof pv.medsText === "string" && pv.medsText.trim()) ||
          (Array.isArray(pv.checkedQuestions) && pv.checkedQuestions.length) ||
          (typeof pv.customQuestion === "string" && pv.customQuestion.trim())
        );
        if (hasPvData) {
        state.previsit = {
          diseaseId: String(pv.diseaseId || ""),
          checkedSymptoms: Array.isArray(pv.checkedSymptoms) ? pv.checkedSymptoms : [],
          customSymptoms: String(pv.customSymptoms || ""),
          medsText: String(pv.medsText || ""),
          checkedQuestions: Array.isArray(pv.checkedQuestions) ? pv.checkedQuestions : [],
          customQuestion: String(pv.customQuestion || "")
        };
        if (typeof savePrevisitDraft === "function") savePrevisitDraft();
        restoredSections.push("Phiếu khám");
        }
      }

      // 4. Lịch sử đọc
      if (Array.isArray(parsed.readingHistory) && parsed.readingHistory.length) {
        state.readingHistory = sanitizeReadingHistory([...(parsed.readingHistory || []), ...(state.readingHistory || [])]);
        saveReadingHistory();
      }

      // 5. Cài đặt hiển thị
      if (parsed.prefs && typeof parsed.prefs === "object") {
        if (["system", "light", "dark"].includes(parsed.prefs.theme)) state.prefs.theme = parsed.prefs.theme;
        if (["sm", "md", "lg", "xl"].includes(parsed.prefs.fontScale)) state.prefs.fontScale = parsed.prefs.fontScale;
        if (typeof parsed.prefs.seniorMode === "boolean") state.prefs.seniorMode = parsed.prefs.seniorMode;
        if (typeof parsed.prefs.glossaryUnderline === "boolean") state.prefs.glossaryUnderline = parsed.prefs.glossaryUnderline;
        saveDisplayPrefs();
        applyDisplayPrefs();
      }

      // 6. Từ khóa tìm gần đây (hợp nhất & chống trùng lặp, không xóa lịch sử cũ)
      if (Array.isArray(parsed.recentSearches) && parsed.recentSearches.length) {
        const merged = [];
        const seen = new Set();
        [...parsed.recentSearches, ...(state.recentSearches || [])].forEach(x => {
          if (typeof x !== "string") return;
          const t = x.trim();
          if (!t || seen.has(t.toLowerCase())) return;
          seen.add(t.toLowerCase());
          merged.push(t);
        });
        state.recentSearches = merged.slice(0, MAX_RECENT_SEARCHES);
        saveRecentSearches();
      }

      // 7. Tủ thuốc gia đình
      if (Array.isArray(parsed.medCabinet) && parsed.medCabinet.length) {
        const existingNames = new Set((state.medCabinet || []).map(x => `${x.name}|${x.expiryDate || ""}`));
        let medAdded = 0;
        parsed.medCabinet.forEach(m => {
          if (!m || typeof m.name !== "string" || !m.name.trim()) return;
          const k = `${m.name.trim()}|${m.expiryDate || ""}`;
          if (existingNames.has(k)) return;
          existingNames.add(k);
          if (!Array.isArray(state.medCabinet)) state.medCabinet = [];
          state.medCabinet.push({
            id: m.id || `m_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            name: m.name.trim(),
            note: String(m.note || "").trim(),
            expiryDate: String(m.expiryDate || "").trim()
          });
          medAdded++;
        });
        if (Array.isArray(state.medCabinet) && state.medCabinet.length > 60) {
          state.medCabinet = state.medCabinet.slice(0, 60);
        }
        if (medAdded > 0) {
          if (typeof saveMedCabinet === "function") saveMedCabinet();
          restoredSections.push("Tủ thuốc");
        }
      }

      // 8. Lịch sử phiếu xét nghiệm
      if (Array.isArray(parsed.labHistory) && parsed.labHistory.length) {
        const existingLab = Array.isArray(state.labHistory) ? state.labHistory.slice() : [];
        const existingKeys = new Set(existingLab.map(x => x.id || `${x.dateStr}|${x.ts}`));
        let labHistAdded = 0;
        parsed.labHistory.forEach(rawItem => {
          const item = typeof sanitizeLabHistoryEntry === "function" ? sanitizeLabHistoryEntry(rawItem) : null;
          if (!item) return;
          const k = item.id || `${item.dateStr}|${item.ts}`;
          if (existingKeys.has(k)) return;
          existingKeys.add(k);
          existingLab.push(item);
          labHistAdded++;
        });
        if (typeof saveLabHistory === "function") saveLabHistory(existingLab);
        if (labHistAdded > 0) restoredSections.push(`${labHistAdded} phiếu XN`);
      }
    }

    state.showImportBox = false;
    markTabDirty("saved");
    markTabDirty("tips");
    renderMain();
    const parts = [];
    if (totalBmAdded > 0) parts.push(`${totalBmAdded} mục lưu`);
    if (restoredSections.length) parts.push(restoredSections.join(", "));
    showToast(parts.length ? `Đã khôi phục: ${parts.join(" · ")}` : "Dữ liệu đã đồng bộ (0 mục mới)");
  } catch (e) {
    showToast("Lỗi đọc JSON — kiểm tra lại nội dung tệp");
  }
}


function renderOtcSafetyMatrix() {
  if (typeof OTC_SAFETY_GROUPS === "undefined" || typeof OTC_SAFETY_MATRIX === "undefined") return "";
  const activeGroup = state.otcGroup || "children";
  const levelMeta = {
    safe: { cls: "badge-grade-a", label: "Ưu tiên / An toàn" },
    caution: { cls: "badge-grade-b", label: "Thận trọng" },
    avoid: { cls: "badge-red", label: "Tránh / Cấm tự dùng" }
  };
  return `
    <div class="section-header" style="margin-top:20px;">
      <h2 class="section-title">Ma trận an toàn thuốc OTC theo đối tượng</h2>
      <span class="section-count">${OTC_SAFETY_MATRIX.length} nhóm</span>
    </div>
    <div class="chip-scroller" role="group" aria-label="Chọn đối tượng nhạy cảm">
      ${OTC_SAFETY_GROUPS.map(g => `
        <button type="button" class="chip-btn ${activeGroup === g.id ? "active" : ""}" data-filter-otc-group="${escapeHtml(g.id)}">${escapeHtml(g.label)}</button>
      `).join("")}
    </div>
    <div class="otc-card-list">
      ${OTC_SAFETY_MATRIX.map(item => {
        const info = item.groups[activeGroup] || { level: "caution", text: "" };
        const meta = levelMeta[info.level] || levelMeta.caution;
        return `
          <div class="otc-card otc-level-${escapeHtml(info.level)}">
            <div class="otc-card-head">
              <div>
                <p class="row-title" style="margin:0;">${escapeHtml(item.name)}</p>
                <p class="row-sub" style="margin:2px 0 0;">${escapeHtml(item.use)}</p>
              </div>
              <span class="badge ${meta.cls}" style="flex-shrink:0;">${escapeHtml(meta.label)}</span>
            </div>
            <p class="detail-p" style="margin:8px 0 0;">${escapeHtml(info.text)}</p>
            ${item.relatedDrugId ? `
              <div style="margin-top:8px;">
                <button type="button" class="crosslink-btn" data-open-type="drug" data-open-id="${escapeHtml(item.relatedDrugId)}">${ICONS.link}<span>Xem chi tiết tương tác</span></button>
              </div>
            ` : ""}
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function renderLabRow(lab) {
  return `
    <button type="button" class="lab-card" data-open-type="lab" data-open-id="${escapeHtml(lab.id)}">
      <div class="lab-card-head">
        <div>
          <span class="lab-short-badge">${escapeHtml(lab.shortName)}</span>
          <span class="lab-card-title">${escapeHtml(lab.name)}</span>
        </div>
        <span style="color:var(--text-tertiary);flex-shrink:0;">${ICONS.chevronRight}</span>
      </div>
      <div class="lab-ref-line tabular"><strong>Tham chiếu:</strong> ${escapeHtml(lab.refRange)}</div>
      <div class="lab-sub-line">${escapeHtml(lab.highMeaning)}</div>
    </button>
  `;
}

function renderLabsView() {
  if (typeof LAB_GROUPS === "undefined" || typeof LAB_TESTS === "undefined") return "";
  const grp = state.labGroup || "Tất cả";
  const filtered = LAB_TESTS.filter(l => grp === "Tất cả" || l.group === grp);
  return `
    <div class="disclaimer-strip" style="margin-bottom:12px;">
      <div class="disclaimer-row">
        <span class="disclaimer-icon">${ICONS.shield}</span>
        <p class="disclaimer-text">
          <strong>Sổ tay đọc xét nghiệm:</strong> Khoảng tham chiếu có thể chênh lệch nhẹ theo từng phòng xét nghiệm. Chạm vào từng chỉ số để xem ý nghĩa tăng/giảm, lỗi chuẩn bị mẫu và ngưỡng cần khám ngay.
        </p>
      </div>
    </div>
    <div class="ios-group" style="margin-bottom:12px;">
      <button type="button" class="ios-row" data-open-lab-interpreter="1">
        <div class="row-content">
          <div class="row-title">Đọc nhanh Phiếu Xét nghiệm Tổng quát</div>
          <div class="row-sub">Nhập nhanh 16 chỉ số (đổi đơn vị SI ↔ mg/dL, tự tính eGFR &amp; Non-HDL-C, gom cụm bất thường)</div>
        </div>
        <div class="row-meta"><span class="badge badge-info">Mới</span><span class="chevron">${ICONS.chevronRight}</span></div>
      </button>
    </div>
    <div class="chip-scroller" role="group" aria-label="Lọc theo nhóm xét nghiệm">
      ${LAB_GROUPS.map(g => `
        <button type="button" class="chip-btn ${grp === g ? "active" : ""}" data-filter-lab-group="${escapeHtml(g)}">${escapeHtml(g)}</button>
      `).join("")}
    </div>
    <div class="section-header">
      <h2 class="section-title">${escapeHtml(grp === "Tất cả" ? "Chỉ số xét nghiệm thường gặp" : grp)}</h2>
      <span class="section-count">${filtered.length} chỉ số</span>
    </div>
    <div class="lab-card-list">
      ${filtered.map(renderLabRow).join("")}
    </div>
  `;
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


const VN_FOOD_CONDITION_FILTERS = [
  { id: "all", label: "Tất cả" },
  { id: "hypertension", label: "Tăng huyết áp (Ít Natri)" },
  { id: "diabetes", label: "Đái tháo đường (GI thấp–vừa)" },
  { id: "ckd", label: "Thận mạn CKD (Ít Kali & P)" },
  { id: "gout", label: "Gout (Ít Purin)" },
  { id: "stones", label: "Sỏi thận (Ít Oxalat)" },
  { id: "warfarin", label: "Uống Warfarin (Lưu ý Vit K)" },
  { id: "caution", label: "Cần hạn chế (Cảnh báo cao)" }
];

const VN_FLAG_META = [
  { key: "gi", label: "GI/GL" },
  { key: "sodium", label: "Natri" },
  { key: "potassium", label: "Kali" },
  { key: "phosphorus", label: "Photpho" },
  { key: "purine", label: "Purin" },
  { key: "oxalate", label: "Oxalat" },
  { key: "vitaminK", label: "Vit K" }
];

function formatFoodFlagLevel(lvl) {
  if (lvl === "high") return "Cao";
  if (lvl === "moderate") return "Vừa";
  if (lvl === "low") return "Thấp";
  return "—";
}

function filterVnFoods() {
  const list = typeof VN_CLINICAL_FOODS !== "undefined" ? VN_CLINICAL_FOODS : [];
  const grp = state.foodGroup || "Tất cả";
  const cond = state.foodCondition || "all";
  const rawQ = (state.foodQuery || "").trim();
  const normQ = typeof normalizeText === "function" ? normalizeText(rawQ) : rawQ.toLowerCase();

  return list.filter(f => {
    if (grp !== "Tất cả" && f.group !== grp) return false;
    const fl = f.clinicalFlags || {};
    if (cond === "hypertension" && fl.sodium !== "low") return false;
    if (cond === "diabetes" && !(fl.gi === "low" || fl.gi === "moderate")) return false;
    if (cond === "ckd" && !(fl.potassium === "low" && fl.phosphorus === "low" && fl.sodium === "low")) return false;
    if (cond === "gout" && fl.purine !== "low") return false;
    if (cond === "stones" && fl.oxalate !== "low") return false;
    if (cond === "warfarin" && !(fl.vitaminK === "high" || fl.vitaminK === "moderate")) return false;
    if (cond === "caution") {
      const hasHigh = Object.values(fl).includes("high");
      if (!hasHigh) return false;
    }
    if (normQ) {
      const hay = [f.name, f.group, f.servingLabel, f.portionNote, f.practicalTip].join(" ");
      const normHay = typeof normalizeText === "function" ? normalizeText(hay) : hay.toLowerCase();
      if (!normHay.includes(normQ)) return false;
    }
    return true;
  });
}

function renderVnFoodFlagsCompact(flags) {
  const fl = flags || {};
  const badges = [];
  VN_FLAG_META.forEach(m => {
    const val = fl[m.key];
    if (val === "high") {
      badges.push(`<span class="food-flag food-flag-high">${m.label}: Cao</span>`);
    }
  });
  if (badges.length === 0) {
    if (fl.gi === "low") badges.push('<span class="food-flag food-flag-low">GI thấp</span>');
    if (fl.sodium === "low" && fl.potassium === "low") badges.push('<span class="food-flag food-flag-low">Ít Na &amp; Kali</span>');
    else if (fl.sodium === "low") badges.push('<span class="food-flag food-flag-low">Ít Natri</span>');
  }
  return badges.slice(0, 4).join("");
}

function renderVnFoodRow(f) {
  const p = f.per100g || {};
  const badges = renderVnFoodFlagsCompact(f.clinicalFlags);
  return `
    <button type="button" class="ios-row" data-open-type="food" data-open-id="${escapeHtml(f.id)}">
      <div class="row-content">
        <div class="row-title">${escapeHtml(f.name)}</div>
        <div class="row-sub">${escapeHtml(f.servingLabel)} • ${p.kcal != null ? p.kcal + " kcal" : ""} • Na ${p.sodiumMg != null ? p.sodiumMg : "—"} mg • K ${p.potassiumMg != null ? p.potassiumMg : "—"} mg / 100g</div>
        ${badges ? `<div class="food-flag-row">${badges}</div>` : ""}
      </div>
      <div class="row-meta">
        <span class="chevron">${ICONS.chevronRight}</span>
      </div>
    </button>
  `;
}

function renderVnFoodsListInner() {
  const filtered = filterVnFoods();
  const condObj = VN_FOOD_CONDITION_FILTERS.find(c => c.id === state.foodCondition);
  const hint = state.foodCondition === "warfarin"
    ? "Đang hiển thị thực phẩm giàu/vừa Vitamin K — nguyên tắc chuẩn là GIỮ ỔN ĐỊNH lượng ăn mỗi ngày, KHÔNG kiêng tuyệt đối."
    : state.foodCondition === "caution"
      ? "Đang hiển thị thực phẩm có ít nhất 1 chỉ số ở mức CAO (GI, Natri, Kali, Photpho, Purin, Oxalat hoặc Vitamin K) cần chú ý khẩu phần."
      : "";
  return `
    ${hint ? `<div class="disclaimer-strip" style="margin:6px 0 12px;"><div class="disclaimer-row"><span class="disclaimer-icon">${ICONS.info || ICONS.shield}</span><p class="disclaimer-text">${hint}</p></div></div>` : ""}
    <div class="section-header">
      <h2 class="section-title">${escapeHtml(condObj && condObj.id !== "all" ? condObj.label : "Bảng tra cứu Thực phẩm & Gia vị VN")}</h2>
      <span class="section-count">${filtered.length} mục</span>
    </div>
    ${filtered.length ? `
      <div class="ios-group">
        ${filtered.map(renderVnFoodRow).join("")}
      </div>
    ` : `
      <div class="empty-state">
        <div class="empty-title">Không tìm thấy thực phẩm phù hợp</div>
        <div class="empty-sub">Thử đổi bộ lọc bệnh nền hoặc xóa từ khóa tìm kiếm.</div>
      </div>
    `}
  `;
}

function updateVnFoodsListOnly() {
  const pane = document.getElementById("tab-pane-nutrients");
  if (!pane) { renderMain(); return; }
  pane.querySelectorAll("[data-filter-food-group]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filterFoodGroup === state.foodGroup);
  });
  pane.querySelectorAll("[data-filter-food-cond]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filterFoodCond === state.foodCondition);
  });
  const listEl = pane.querySelector("#vnFoodsListContainer");
  if (listEl) {
    listEl.innerHTML = renderVnFoodsListInner();
    if (typeof annotateGlossaryTerms === "function") annotateGlossaryTerms(listEl);
  }
  else renderMain();
}

function renderVnFoodsView(segHtml) {
  const groups = typeof VN_FOOD_GROUPS !== "undefined" ? VN_FOOD_GROUPS : ["Tất cả"];
  return `
    ${segHtml}
    <div class="disclaimer-strip" style="margin-bottom:12px;">
      <div class="disclaimer-row">
        <span class="disclaimer-icon">${ICONS.shield}</span>
        <p class="disclaimer-text">
          <strong>Tra cứu Thực phẩm Việt Nam Thực chứng:</strong> Số liệu đối chiếu Bảng thành phần thực phẩm VN (Viện Dinh dưỡng Quốc gia), WHO, ADA 2026, KDIGO 2024, ESC/EAS 2025 &amp; AUA/EAU. Chạm từng mục để xem quy đổi khẩu phần, mẹo chế biến và tương tác thuốc.
        </p>
      </div>
    </div>
    <div class="food-search-wrap">
      <input type="search" id="vnFoodSearchInput" class="food-search-input" placeholder="Tìm thực phẩm, gia vị (vd: nước mắm, rau muống, chuối, bưởi...)" value="${escapeHtml(state.foodQuery || "")}" autocomplete="off" />
    </div>
    <div class="chip-scroller" role="group" aria-label="Lọc nhanh theo bệnh nền">
      ${VN_FOOD_CONDITION_FILTERS.map(c => `
        <button type="button" class="chip-btn ${state.foodCondition === c.id ? "active" : ""}" data-filter-food-cond="${c.id}">${escapeHtml(c.label)}</button>
      `).join("")}
    </div>
    <div class="chip-scroller" role="group" aria-label="Lọc theo nhóm thực phẩm">
      ${groups.map(g => `
        <button type="button" class="chip-btn ${state.foodGroup === g ? "active" : ""}" data-filter-food-group="${escapeHtml(g)}">${escapeHtml(g)}</button>
      `).join("")}
    </div>
    <div id="vnFoodsListContainer">
      ${renderVnFoodsListInner()}
    </div>
  `;
}

function renderNutrientsTab() {
  const sub = state.nutrientSubView || "catalog";
  const isDrugs = sub === "drugs";
  const isFoods = sub === "foods";
  const isCatalog = !isDrugs && !isFoods;
  const foodCount = typeof VN_CLINICAL_FOODS !== "undefined" ? VN_CLINICAL_FOODS.length : 0;
  const segHtml = `
    <div class="segmented" role="tablist" aria-label="Chọn dưỡng chất, thực phẩm Việt Nam hoặc tương tác thuốc">
      <button type="button" class="segment-btn ${isCatalog ? "active" : ""}" data-nutrient-subview="catalog" role="tab" aria-selected="${isCatalog}">Dưỡng chất (${NUTRIENTS.length})</button>
      <button type="button" class="segment-btn ${isFoods ? "active" : ""}" data-nutrient-subview="foods" role="tab" aria-selected="${isFoods}">Thực phẩm VN (${foodCount})</button>
      <button type="button" class="segment-btn ${isDrugs ? "active" : ""}" data-nutrient-subview="drugs" role="tab" aria-selected="${isDrugs}">Thuốc (${DRUG_INTERACTIONS.length})</button>
    </div>
  `;

  if (isFoods) {
    return renderVnFoodsView(segHtml);
  }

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
      ${renderOtcSafetyMatrix()}
    `;
  }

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
    <div id="nutrientListSection">${renderNutrientsListInner()}</div>
  `;
}

function renderNutrientsListInner() {
  const filtered = NUTRIENTS.filter(n => {
    const matchTier = state.nutrientTier === "Tất cả" || n.tier === state.nutrientTier;
    const matchGoal = state.nutrientGoal === "Tất cả mục tiêu" || (Array.isArray(n.goals) && n.goals.includes(state.nutrientGoal));
    return matchTier && matchGoal;
  });
  return `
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

function updateNutrientsListOnly() {
  const pane = _tabPanes.nutrients;
  const listWrap = pane && pane.querySelector("#nutrientListSection");
  if (!pane || !listWrap) {
    renderMain();
    return;
  }
  pane.querySelectorAll("[data-filter-nutrient-tier]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filterNutrientTier === state.nutrientTier);
  });
  pane.querySelectorAll("[data-filter-nutrient-goal]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filterNutrientGoal === state.nutrientGoal);
  });
  listWrap.innerHTML = renderNutrientsListInner();
  if (typeof annotateGlossaryTerms === "function") annotateGlossaryTerms(listWrap);
}

function renderTipsTab() {
  const sub = state.tipSubView;
  const headerSwitch = `
    <div class="segmented segmented-4" role="tablist" aria-label="Chọn giao thức, xét nghiệm, tầm soát hoặc công cụ tính">
      <button type="button" class="segment-btn ${sub === "protocols" ? "active" : ""}" data-tip-subview="protocols" role="tab" aria-selected="${sub === "protocols"}">Giao thức</button>
      <button type="button" class="segment-btn ${sub === "labs" ? "active" : ""}" data-tip-subview="labs" role="tab" aria-selected="${sub === "labs"}">Xét nghiệm</button>
      <button type="button" class="segment-btn ${sub === "screening" ? "active" : ""}" data-tip-subview="screening" role="tab" aria-selected="${sub === "screening"}">Tầm soát</button>
      <button type="button" class="segment-btn ${sub === "tools" ? "active" : ""}" data-tip-subview="tools" role="tab" aria-selected="${sub === "tools"}">Công cụ</button>
    </div>
  `;

  if (sub === "tools") {
    return headerSwitch + renderClinicalCalculators();
  }
  if (sub === "screening") {
    return headerSwitch + renderScreeningMap();
  }
  if (sub === "labs") {
    return headerSwitch + renderLabsView();
  }

  return `
    ${headerSwitch}
    <div class="chip-scroller" role="group" aria-label="Lọc theo 6 trụ cột">
      ${TIP_PILLARS.map(p => `
        <button type="button" class="chip-btn ${state.tipPillar === p ? "active" : ""}" data-filter-tip-pillar="${escapeHtml(p)}">${escapeHtml(p)}</button>
      `).join("")}
    </div>
    <div id="tipListSection">${renderTipsListInner()}</div>
  `;
}

function renderTipsListInner() {
  const filtered = TIPS.filter(t => state.tipPillar === "Tất cả" || t.pillar === state.tipPillar);
  return `
    <div class="section-header">
      <h2 class="section-title">${escapeHtml(state.tipPillar === "Tất cả" ? "Giao thức chăm sóc sức khỏe" : state.tipPillar)}</h2>
      <span class="section-count">${filtered.length} giao thức</span>
    </div>
    <div class="ios-group">
      ${filtered.map(renderTipRow).join("")}
    </div>
  `;
}

function updateTipsListOnly() {
  const pane = _tabPanes.tips;
  const listWrap = pane && pane.querySelector("#tipListSection");
  if (!pane || !listWrap) {
    renderMain();
    return;
  }
  pane.querySelectorAll("[data-filter-tip-pillar]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filterTipPillar === state.tipPillar);
  });
  listWrap.innerHTML = renderTipsListInner();
  if (typeof annotateGlossaryTerms === "function") annotateGlossaryTerms(listWrap);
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
        <p class="row-sub" style="color:var(--accent);font-weight:500;">${escapeHtml(item.freq)}</p>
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


function renderVaccineScheduleView() {
  if (typeof VACCINE_SCHEDULE_VN === "undefined") return "";
  const v = VACCINE_SCHEDULE_VN;
  return `
    <div class="disclaimer-strip" style="margin-bottom:12px;">
      <div class="disclaimer-row">
        <span class="disclaimer-icon">${ICONS.shield}</span>
        <p class="disclaimer-text">
          <strong>Lịch Tiêm chủng trọn đời tại Việt Nam:</strong> Đồng bộ Thông tư 10/2024/TT-BYT và Kế hoạch TCMR 2026–2028 (Quyết định 2780/QĐ-BYT &amp; Quyết định 3245/QĐ-BYT ngày 16/10/2026) cùng khuyến cáo WHO/CDC.
        </p>
      </div>
    </div>

    <div class="section-header">
      <h2 class="section-title">1. Tiêm chủng mở rộng bắt buộc (Trẻ em)</h2>
      <span class="section-count">${v.tcmr.length} mốc</span>
    </div>
    <div class="lab-card-list" style="margin-bottom:16px;">
      ${v.tcmr.map(item => `
        <div class="otc-card otc-level-safe">
          <div class="row-title" style="color:var(--accent);">${escapeHtml(item.age)}</div>
          <p class="detail-p" style="margin:4px 0;"><strong>Mũi tiêm:</strong> ${escapeHtml(item.vaccines)}</p>
          <p class="calc-note" style="margin:0;">${escapeHtml(item.note)}</p>
        </div>
      `).join("")}
    </div>

    <div class="section-header">
      <h2 class="section-title">2. Vắc-xin khuyến nghị Người lớn &amp; Thai kỳ</h2>
      <span class="section-count">${v.adult.length} loại</span>
    </div>
    <div class="lab-card-list">
      ${v.adult.map(item => `
        <div class="otc-card otc-level-caution">
          <div class="row-title">${escapeHtml(item.name)}</div>
          <p class="detail-p" style="margin:4px 0;"><strong>Phác đồ:</strong> ${escapeHtml(item.schedule)}</p>
          <p class="calc-note" style="margin:0;"><strong>Đối tượng:</strong> ${escapeHtml(item.target)}</p>
        </div>
      `).join("")}
    </div>

    <div class="source-footer" style="margin-top:12px;">
      <strong>Nguồn văn bản:</strong> ${escapeHtml(v.sources)}
    </div>
  `;
}

function renderScreeningMap() {
  const scrSub = state.screeningSubView || "map";
  const subBar = `
    <div class="segmented" role="tablist" aria-label="Chọn bản đồ tầm soát hoặc lịch tiêm chủng VN" style="margin-bottom:10px;">
      <button type="button" class="segment-btn ${scrSub === "map" ? "active" : ""}" data-screening-subview="map" role="tab" aria-selected="${scrSub === "map"}">Bản đồ tầm soát</button>
      <button type="button" class="segment-btn ${scrSub === "vaccines" ? "active" : ""}" data-screening-subview="vaccines" role="tab" aria-selected="${scrSub === "vaccines"}">Lịch tiêm chủng VN</button>
    </div>
  `;
  if (scrSub === "vaccines") {
    return subBar + renderVaccineScheduleView();
  }
  const group = SCREENING_MAP[state.screeningAge] || SCREENING_MAP["40-49"];
  const sexItems = state.screeningSex === "female" ? group.female : group.male;
  const sexLabel = state.screeningSex === "female" ? "Nữ giới" : "Nam giới";
  const ageObj = SCREENING_AGES.find(a => a.id === state.screeningAge) || SCREENING_AGES[1];
  const activeRisk = (typeof SCREENING_RISK_PROFILES !== "undefined")
    ? SCREENING_RISK_PROFILES.find(r => r.id === state.screeningRisk)
    : null;

  return `
    ${subBar}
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

function renderSavedMetaStrip(type, id) {
  const tags = typeof getSavedTags === "function" ? getSavedTags(type, id) : [];
  const note = typeof getSavedNote === "function" ? getSavedNote(type, id) : "";
  if (!tags.length && !note) return "";
  return `
    <div class="saved-meta-strip">
      ${tags.length ? `<div class="saved-item-tags">${tags.map(t => `<span class="saved-tag-pill">${escapeHtml(t)}</span>`).join("")}</div>` : ""}
      ${note ? `<p class="saved-item-note-preview">Ghi chú: ${escapeHtml(note)}</p>` : ""}
    </div>
  `;
}

function wrapSavedRow(type, item, rowHtml) {
  const metaHtml = renderSavedMetaStrip(type, item.id);
  if (!metaHtml) return rowHtml;
  return `<div class="saved-row-wrap">${rowHtml}${metaHtml}</div>`;
}

function renderSavedTab() {
  const segs = [
    { id: "all", label: "Tất cả" },
    { id: "disease", label: "Bệnh lý" },
    { id: "nutrient", label: "Dinh dưỡng & Thuốc" },
    { id: "lab", label: "Xét nghiệm" },
    { id: "food", label: "Thực phẩm VN" },
    { id: "tip", label: "Giao thức" }
  ];

  const activeTag = state.savedTagFilter || "all";
  const matchTag = (type, id) => {
    if (activeTag === "all") return true;
    const tags = typeof getSavedTags === "function" ? getSavedTags(type, id) : [];
    return tags.includes(activeTag);
  };

  const savedDiseases = (state.bookmarks.disease || []).map(findDisease).filter(x => x && matchTag("disease", x.id));
  const savedNutrients = (state.bookmarks.nutrient || []).map(findNutrient).filter(x => x && matchTag("nutrient", x.id));
  const savedDrugs = (state.bookmarks.drug || []).map(findDrug).filter(x => x && matchTag("drug", x.id));
  const savedLabs = (state.bookmarks.lab || []).map(findLab).filter(x => x && matchTag("lab", x.id));
  const savedFoods = (state.bookmarks.food || []).map(findFood).filter(x => x && matchTag("food", x.id));
  const savedTips = (state.bookmarks.tip || []).map(findTip).filter(x => x && matchTag("tip", x.id));

  const showD = (state.savedSegment === "all" || state.savedSegment === "disease") && savedDiseases.length > 0;
  const showN = (state.savedSegment === "all" || state.savedSegment === "nutrient") && savedNutrients.length > 0;
  const showDr = (state.savedSegment === "all" || state.savedSegment === "nutrient") && savedDrugs.length > 0;
  const showL = (state.savedSegment === "all" || state.savedSegment === "lab") && savedLabs.length > 0;
  const showF = (state.savedSegment === "all" || state.savedSegment === "food") && savedFoods.length > 0;
  const showT = (state.savedSegment === "all" || state.savedSegment === "tip") && savedTips.length > 0;
  const hasAny = showD || showN || showDr || showL || showF || showT;
  const presets = typeof SAVED_TAG_PRESETS !== "undefined" ? SAVED_TAG_PRESETS : [];

  return `
    ${typeof renderQuickProfileCard === "function" ? renderQuickProfileCard() : ""}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;">
      <button type="button" class="action-btn" data-jump-vitals="true">Nhật ký chỉ số</button>
      <button type="button" class="action-btn" data-open-previsit="general">Phiếu đi khám</button>
    </div>
    <div class="chip-scroller" role="group" aria-label="Lọc mục đã lưu theo danh mục">
      ${segs.map(s => `
        <button type="button" class="chip-btn ${state.savedSegment === s.id ? "active" : ""}" data-saved-seg="${escapeHtml(s.id)}">${escapeHtml(s.label)}</button>
      `).join("")}
    </div>
    ${totalBookmarks() > 0 && presets.length ? `
      <div class="chip-scroller saved-tag-scroller" role="group" aria-label="Lọc theo nhãn phân nhóm gia đình">
        <button type="button" class="chip-btn ${activeTag === "all" ? "active" : ""}" data-saved-tag-filter="all">Tất cả nhãn</button>
        ${presets.map(tag => `
          <button type="button" class="chip-btn ${activeTag === tag ? "active" : ""}" data-saved-tag-filter="${escapeHtml(tag)}">${escapeHtml(tag)}</button>
        `).join("")}
      </div>
    ` : ""}
    ${!hasAny ? `
      <div class="empty-state">
        ${ICONS.emptyBookmark}
        <p class="empty-title">${activeTag !== "all" ? `Chưa có mục nào gắn nhãn "${escapeHtml(activeTag)}"` : "Chưa có mục nào trong danh sách theo dõi"}</p>
        <p class="empty-desc">${activeTag !== "all" ? "Mở bài chi tiết bất kỳ và chọn nhãn trong mục Ghi chú & Phân nhóm cá nhân." : "Nhấn biểu tượng dấu trang ở góc trên phải khi xem chi tiết bệnh lý, dưỡng chất, xét nghiệm, thực phẩm VN hoặc giao thức để lưu lại xem nhanh."}</p>
      </div>
    ` : `
      ${showD ? `
        <div class="section-header"><h2 class="section-title">Bệnh lý đã lưu</h2><span class="section-count">${savedDiseases.length}</span></div>
        <div class="ios-group">${savedDiseases.map(d => wrapSavedRow("disease", d, renderDiseaseRow(d))).join("")}</div>
      ` : ""}
      ${showN ? `
        <div class="section-header"><h2 class="section-title">Dưỡng chất đã lưu</h2><span class="section-count">${savedNutrients.length}</span></div>
        <div class="ios-group">${savedNutrients.map(n => wrapSavedRow("nutrient", n, renderNutrientRow(n))).join("")}</div>
      ` : ""}
      ${showDr ? `
        <div class="section-header"><h2 class="section-title">Tương tác thuốc đã lưu</h2><span class="section-count">${savedDrugs.length}</span></div>
        <div class="ios-group">${savedDrugs.map(dr => wrapSavedRow("drug", dr, renderDrugRow(dr))).join("")}</div>
      ` : ""}
      ${showL ? `
        <div class="section-header"><h2 class="section-title">Xét nghiệm đã lưu</h2><span class="section-count">${savedLabs.length}</span></div>
        <div class="lab-card-list">${savedLabs.map(l => wrapSavedRow("lab", l, renderLabRow(l))).join("")}</div>
      ` : ""}
      ${showF ? `
        <div class="section-header"><h2 class="section-title">Thực phẩm VN đã lưu</h2><span class="section-count">${savedFoods.length}</span></div>
        <div class="ios-group">${savedFoods.map(f => wrapSavedRow("food", f, renderVnFoodRow(f))).join("")}</div>
      ` : ""}
      ${showT ? `
        <div class="section-header"><h2 class="section-title">Giao thức đã lưu</h2><span class="section-count">${savedTips.length}</span></div>
        <div class="ios-group">${savedTips.map(t => wrapSavedRow("tip", t, renderTipRow(t))).join("")}</div>
      ` : ""}
    `}
    ${typeof renderMedCabinetSection === "function" ? renderMedCabinetSection() : ""}
    ${renderBackupRestoreBlock()}
  `;
}
