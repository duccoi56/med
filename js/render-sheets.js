// [FIX] Lưu phần tử đang focus trước khi mở sheet để khôi phục khi đóng (trợ năng A11y)
let _lastFocusEl = null;

// [v4.1.5] Focus Trap dùng chung cho Bottom Sheet & Glossary Mini Sheet (WCAG 2.1 A11y)
function trapFocusInDialog(e, container) {
  if (!e || e.key !== "Tab" || !container) return;
  const selector = 'button:not([disabled]):not([hidden]), a[href]:not([hidden]), input:not([disabled]):not([hidden]), select:not([disabled]):not([hidden]), textarea:not([disabled]):not([hidden]), [tabindex]:not([tabindex="-1"]):not([hidden])';
  const focusables = Array.from(container.querySelectorAll(selector)).filter(el => {
    if (el.closest && el.closest("[hidden]")) return false;
    const style = typeof getComputedStyle === "function" ? getComputedStyle(el) : null;
    if (style && (style.display === "none" || style.visibility === "hidden")) return false;
    return true;
  });
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey) {
    if (document.activeElement === first || !container.contains(document.activeElement)) {
      e.preventDefault();
      last.focus();
    }
  } else {
    if (document.activeElement === last || !container.contains(document.activeElement)) {
      e.preventDefault();
      first.focus();
    }
  }
}
if (typeof window !== "undefined") {
  window.trapFocusInDialog = trapFocusInDialog;
}

function isDesktopMasterDetail() {
  return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(min-width: 900px)").matches;
}

function setBackgroundInertForSheet(isOpen) {
  if (typeof document === "undefined") return;
  const shell = document.getElementById("appShell");
  if (shell) shell.classList.toggle("has-detail-open", Boolean(isOpen));
  const shouldLockBg = Boolean(isOpen) && !isDesktopMasterDetail();
  const els = [
    document.querySelector(".app-header"),
    document.getElementById("mainScroll"),
    document.querySelector(".tab-bar")
  ];
  els.forEach(el => {
    if (!el) return;
    el.inert = shouldLockBg;
    if (shouldLockBg) el.setAttribute("aria-hidden", "true");
    else el.removeAttribute("aria-hidden");
  });
}

function getDetailShortTitle(type, id) {
  if (type === "disease") { const d = findDisease(id); return d ? d.name : "Bệnh lý"; }
  if (type === "nutrient") { const n = findNutrient(id); return n ? n.name : "Dưỡng chất"; }
  if (type === "tip") { const t = findTip(id); return t ? t.title : "Giao thức"; }
  if (type === "drug") { const dr = findDrug(id); return dr ? dr.name : "Thuốc"; }
  if (type === "lab") { const l = typeof findLab === "function" ? findLab(id) : null; return l ? (l.shortName || l.name) : "Xét nghiệm"; }
  if (type === "food") { const f = typeof findFood === "function" ? findFood(id) : null; return f ? f.name : "Thực phẩm VN"; }
  if (type === "emergency") return "Khẩn cấp 115";
  if (type === "previsit") return "Phiếu khám";
  if (type === "history") return "Lịch sử đọc";
  if (type === "info") return "Thông tin";
  return "Quay lại";
}

function truncateSheetBackTitle(str, maxLen) {
  const s = String(str || "").trim();
  if (!s) return "Quay lại";
  return s.length > maxLen ? s.slice(0, maxLen - 1).trim() + "…" : s;
}

const SOURCE_AUTHORITY_PATTERNS = [
  { re: /\bWHO\b/i, label: "WHO" },
  { re: /Bộ Y tế|BYT|TT-BYT|QĐ-BYT/i, label: "Bộ Y tế VN" },
  { re: /Viện Dinh dưỡng|VDD/i, label: "Viện Dinh dưỡng VN" },
  { re: /\bNIH\b|ODS/i, label: "NIH" },
  { re: /\bCDC\b/i, label: "CDC" },
  { re: /\bADA\b/i, label: "ADA" },
  { re: /\bAHA\b|\bACC\b/i, label: "AHA / ACC" },
  { re: /\bESC\b|\bEAS\b/i, label: "ESC / EAS" },
  { re: /\bKDIGO\b/i, label: "KDIGO" },
  { re: /\bNICE\b/i, label: "NICE" },
  { re: /\bUSPSTF\b/i, label: "USPSTF" },
  { re: /\bNHS\b/i, label: "NHS" },
  { re: /Cochrane/i, label: "Cochrane" },
  { re: /\bFDA\b/i, label: "FDA" },
  { re: /\bGINA\b|\bGOLD\b/i, label: "GINA / GOLD" },
  { re: /\bACG\b|\bAGA\b|\bAASLD\b/i, label: "Hội Tiêu hóa – Gan mật" }
];

function renderSourceFooterHtml(sourcesStr, headingLabel) {
  const raw = String(sourcesStr || "").trim();
  const badges = [];
  if (raw) {
    for (let i = 0; i < SOURCE_AUTHORITY_PATTERNS.length; i++) {
      if (SOURCE_AUTHORITY_PATTERNS[i].re.test(raw)) {
        badges.push(SOURCE_AUTHORITY_PATTERNS[i].label);
      }
      if (badges.length >= 5) break;
    }
  }
  return `
    <div class="source-footer">
      <div class="source-footer-head">
        <strong>${escapeHtml(headingLabel || "Nguồn kiểm chứng")}:</strong>
      </div>
      ${badges.length ? `<div class="source-badges" aria-label="Tổ chức y khoa tham chiếu">${badges.map(b => `<span class="source-badge">${escapeHtml(b)}</span>`).join("")}</div>` : ""}
      ${raw ? `<p class="source-footer-text">${escapeHtml(raw)}</p>` : ""}
    </div>
  `;
}

// [v4.2.0] Ánh xạ trực tiếp Bệnh lý -> Công cụ lâm sàng liên quan (mở 1 chạm)
const DISEASE_TO_TOOLS = {
  "hypertension": [
    { mode: "hbpm", label: "Tính TB Huyết áp tại nhà (HBPM)" },
    { mode: "vitals", label: "Nhật ký Huyết áp" }
  ],
  "t2dm": [
    { mode: "findrisc", label: "Đánh giá nguy cơ Đái tháo đường (FINDRISC)" },
    { mode: "lab", label: "Đọc nhanh Phiếu Xét nghiệm" },
    { mode: "vitals", label: "Nhật ký Đường huyết" }
  ],
  "gestational-diabetes": [
    { mode: "vitals", label: "Nhật ký Đường huyết" },
    { mode: "lab", label: "Đọc nhanh Phiếu Xét nghiệm" }
  ],
  "ckd": [
    { mode: "egfr", label: "Tính mức lọc cầu thận eGFR (CKD-EPI 2021)" },
    { mode: "lab", label: "Đọc nhanh Phiếu Xét nghiệm" }
  ],
  "dengue": [
    { mode: "fever", label: "Tính liều hạ sốt an toàn (không dùng NSAID)" }
  ],
  "copd": [
    { mode: "packyears", label: "Tính Pack-Years & Tầm soát phổi LDCT" }
  ],
  "lung-cancer": [
    { mode: "packyears", label: "Tính Pack-Years & Tầm soát phổi LDCT" }
  ],
  "gerd": [
    { mode: "bodymap", label: "Bản đồ vùng đau Ngực & Bụng" }
  ],
  "hpylori": [
    { mode: "bodymap", label: "Bản đồ vùng đau Ngực & Bụng" }
  ],
  "ibs": [
    { mode: "bodymap", label: "Bản đồ vùng đau Ngực & Bụng" }
  ],
  "kidney-stones": [
    { mode: "bodymap", label: "Bản đồ vùng đau Ngực & Bụng" }
  ],
  "dyslipidemia": [
    { mode: "lab", label: "Đọc nhanh Phiếu Xét nghiệm" }
  ],
  "masld": [
    { mode: "lab", label: "Đọc nhanh Phiếu Xét nghiệm" }
  ],
  "hepatitis-b": [
    { mode: "lab", label: "Đọc nhanh Phiếu Xét nghiệm" }
  ],
  "hepatitis-c": [
    { mode: "lab", label: "Đọc nhanh Phiếu Xét nghiệm" }
  ],
  "gout": [
    { mode: "lab", label: "Đọc nhanh Phiếu Xét nghiệm" }
  ],
  "hypothyroidism": [
    { mode: "lab", label: "Đọc nhanh Phiếu Xét nghiệm" }
  ],
  "hyperthyroidism": [
    { mode: "lab", label: "Đọc nhanh Phiếu Xét nghiệm" }
  ],
  "iron-deficiency-anemia": [
    { mode: "lab", label: "Đọc nhanh Phiếu Xét nghiệm" }
  ],
  "stroke-tia": [
    { mode: "hbpm", label: "Tính TB Huyết áp tại nhà (HBPM)" }
  ]
};

// [FIX] Xác thực bản ghi tồn tại trước khi đẩy vào detailStack tránh mở sheet rỗng/lệch stack
function resolveDetailEntity(type, id) {
  if (type === "disease") return findDisease(id);
  if (type === "nutrient") return findNutrient(id);
  if (type === "tip") return findTip(id);
  if (type === "drug") return findDrug(id);
  if (type === "info") return { id: "info" };
  if (type === "history") return { id: "history" };
  if (type === "previsit") return { id: id || "general" };
  if (type === "emergency") return { id: id || "115" };
  if (type === "lab") return typeof findLab === "function" ? findLab(id) : null;
  if (type === "food") return typeof findFood === "function" ? findFood(id) : null;
  return null;
}

function openDetail(type, id, opts) {
  if (typeof window !== "undefined" && typeof window._cancelSheetGestureTimers === "function") {
    window._cancelSheetGestureTimers();
  }
  if (typeof window !== "undefined" && typeof window.closeSheetAaPopover === "function") {
    window.closeSheetAaPopover();
  }
  if (!resolveDetailEntity(type, id)) {
    showToast("Không tìm thấy nội dung chi tiết");
    return;
  }
  if (state.detailStack.length === 0) {
    _lastFocusEl = document.activeElement;
  }
  const bodyEl = document.getElementById("sheetBody");
  const prevTop = state.detailStack[state.detailStack.length - 1];
  if (prevTop && prevTop.type === type && prevTop.id === id) {
    if (bodyEl && typeof bodyEl.scrollTo === "function") bodyEl.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  if (opts && opts.replaceRoot && isDesktopMasterDetail()) {
    state.detailStack = [];
  } else if (prevTop && bodyEl) {
    prevTop.scrollTop = bodyEl.scrollTop || 0;
  }
  if (["disease", "nutrient", "tip", "drug", "lab", "food"].includes(type)) {
    recordReadingHistory(type, id);
  }
  state.detailStack.push({ type, id, title: getDetailShortTitle(type, id), scrollTop: 0 });
  renderSheet(0);
  showSheetPanel();
  syncNavigation();
}

// Mở đúng chuỗi trang chi tiết lấy từ lịch sử trình duyệt (Back / Forward / tải lại trang)
function showDetailStack(items) {
  if (!items.length) {
    closeSheet();
    return;
  }
  const isGoingBack = items.length <= state.detailStack.length && getSharedNavDepth(items, state.detailStack) === items.length;
  if (state.detailStack.length === 0) _lastFocusEl = document.activeElement;
  state.detailStack = isGoingBack
    ? state.detailStack.slice(0, items.length)
    : items.map(x => ({ type: x.type, id: x.id, title: getDetailShortTitle(x.type, x.id), scrollTop: 0 }));
  if (typeof window.closeSheetAaPopover === "function") window.closeSheetAaPopover();
  renderSheet(state.detailStack[state.detailStack.length - 1].scrollTop || 0);
  showSheetPanel();
  syncNavigation();
}

function showSheetPanel() {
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
    panel.inert = false;
  }
  setBackgroundInertForSheet(true);
  const backBtn = document.getElementById("sheetBackBtn");
  if (backBtn) backBtn.focus({ preventScroll: true });
}

function goBackSheet() {
  if (typeof window !== "undefined" && typeof window.closeSheetAaPopover === "function") {
    window.closeSheetAaPopover();
  }
  if (state.detailStack.length > 1) {
    state.detailStack.pop();
    const targetTop = state.detailStack[state.detailStack.length - 1];
    renderSheet(targetTop ? (targetTop.scrollTop || 0) : 0);
    syncNavigation();
  } else {
    closeSheet();
  }
}

function closeSheet() {
  if (typeof window !== "undefined" && typeof window.closeSheetAaPopover === "function") {
    window.closeSheetAaPopover();
  }
  if (typeof closeGlossarySheet === "function") closeGlossarySheet({ skipFocusRestore: true });
  state.detailStack = [];
  const panel = document.getElementById("sheetPanel");
  const backdrop = document.getElementById("sheetBackdrop");
  const stackBadge = document.getElementById("sheetStackBadge");
  const closeAllBtn = document.getElementById("sheetCloseAllBtn");
  if (stackBadge) stackBadge.hidden = true;
  if (closeAllBtn) closeAllBtn.hidden = true;
  if (panel) {
    panel.style.transition = "";
    panel.style.transform = "";
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
    panel.inert = true; // phím Tab và trình đọc màn hình không được đi vào bảng đang đóng
  }
  if (backdrop) {
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
  }
  setBackgroundInertForSheet(false);
  if (_lastFocusEl && typeof _lastFocusEl.focus === "function" && document.contains(_lastFocusEl)) {
    _lastFocusEl.focus({ preventScroll: true });
  }
  _lastFocusEl = null;
  syncNavigation();
}

function updateSheetBookmarkButton() {
  const btn = document.getElementById("sheetBookmarkBtn");
  const shareBtn = document.getElementById("sheetShareBtn");
  const top = state.detailStack[state.detailStack.length - 1];

  const canShare = Boolean(top && ["disease", "nutrient", "tip", "drug", "lab", "food", "previsit"].includes(top.type));
  if (shareBtn) shareBtn.hidden = !canShare;

  const canBookmark = Boolean(top && ["disease", "nutrient", "tip", "drug", "lab", "food"].includes(top.type));
  if (!btn || !canBookmark) {
    if (btn) btn.hidden = true;
    return;
  }
  btn.hidden = false;
  const saved = isBookmarked(top.type, top.id);
  btn.innerHTML = saved ? ICONS.bookmarkFilled : ICONS.bookmarkOutline;
  btn.setAttribute("aria-label", saved ? "Bỏ lưu mục này" : "Lưu mục này");
}

function buildSharePayload(top) {
  if (!top) return null;
  if (top.type === "previsit" && typeof buildPrevisitSummaryText === "function") {
    return { title: "Phiếu mang đi khám bác sĩ", text: buildPrevisitSummaryText() };
  }
  if (top.type === "disease") {
    const d = findDisease(top.id);
    if (!d) return null;
    const flags = toStringArray(d.redFlags).slice(0, 2).map(x => "- " + x).join("\n");
    return {
      title: `${d.name} (${d.icd}) — Y Khoa Thực Chứng`,
      text: `${d.name} (${d.icd})\nCảnh báo đỏ (Khám ngay / Gọi 115):\n${flags}\n\nNguồn tham khảo giáo dục sức khỏe — không thay thế chẩn đoán bác sĩ.`
    };
  }
  if (top.type === "nutrient") {
    const n = findNutrient(top.id);
    if (!n) return null;
    return {
      title: `${n.name} — Y Khoa Thực Chứng`,
      text: `${n.name} (${n.tier})\nNhu cầu (RDA/AI): ${n.rda || "Xem chi tiết"} | Giới hạn an toàn (UL): ${n.ul || "Xem chi tiết"}\nVai trò: ${n.role || ""}`
    };
  }
  if (top.type === "drug") {
    const dr = findDrug(top.id);
    if (!dr) return null;
    return {
      title: `Tương tác thuốc: ${dr.name}`,
      text: `Tương tác thuốc: ${dr.name}\n${dr.summary || ""}\nQuy tắc giãn cách: ${dr.spacingRule || ""}`
    };
  }
  if (top.type === "tip") {
    const t = findTip(top.id);
    if (!t) return null;
    return {
      title: `${t.title} — Y Khoa Thực Chứng`,
      text: `${t.title}\nThực hành: ${t.action || ""}${t.emergencyRule ? `\nCấp cứu: ${t.emergencyRule}` : ""}`
    };
  }
  if (top.type === "lab") {
    const lab = typeof findLab === "function" ? findLab(top.id) : null;
    if (!lab) return null;
    return {
      title: `Xét nghiệm ${lab.shortName} (${lab.name}) — Y Khoa Thực Chứng`,
      text: `${lab.shortName} — ${lab.name}
Khoảng tham chiếu: ${lab.refRange || ""}
Ngưỡng khám sớm / cấp cứu: ${lab.urgentThreshold || ""}`
    };
  }
  if (top.type === "food") {
    const f = typeof findFood === "function" ? findFood(top.id) : null;
    if (!f) return null;
    const p = f.per100g || {};
    return {
      title: `Thực phẩm VN: ${f.name} — Y Khoa Thực Chứng`,
      text: `${f.name} (${f.group})
Trên 100g: ${p.kcal != null ? p.kcal + " kcal" : "—"}, Natri ${p.sodiumMg != null ? p.sodiumMg + " mg" : "—"}, Kali ${p.potassiumMg != null ? p.potassiumMg + " mg" : "—"}
Mẹo sử dụng: ${f.practicalTip || ""}`
    };
  }
  return null;
}

function shareCurrentSheet() {
  const top = state.detailStack[state.detailStack.length - 1];
  const payload = buildSharePayload(top);
  if (!payload) return;
  payload.text = stripInlineBold(payload.text);
  const url = getShareableDetailUrl(top);
  const textWithLink = url ? `${payload.text}\n${url}` : payload.text;
  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    navigator.share(Object.assign({ title: payload.title, text: payload.text }, url ? { url } : {})).catch(err => {
      if (err && err.name === "AbortError") return;
      copyTextToClipboard(textWithLink);
    });
  } else {
    copyTextToClipboard(textWithLink);
  }
}

function renderSheet(restoreScrollTop) {
  const top = state.detailStack[state.detailStack.length - 1];
  if (!top) return;

  const backBtn = document.getElementById("sheetBackBtn");
  const backLabel = document.getElementById("sheetBackLabel");
  const stackBadge = document.getElementById("sheetStackBadge");
  const closeAllBtn = document.getElementById("sheetCloseAllBtn");
  const navTitle = document.getElementById("sheetNavTitle");
  const body = document.getElementById("sheetBody");
  if (!backLabel || !navTitle || !body) return;

  if (state.detailStack.length > 1) {
    const prev = state.detailStack[state.detailStack.length - 2];
    const prevTitle = (prev && prev.title) || getDetailShortTitle(prev && prev.type, prev && prev.id);
    backLabel.textContent = truncateSheetBackTitle(prevTitle, 14);
    if (backBtn) backBtn.setAttribute("aria-label", `Quay lại ${prevTitle}`);
    if (stackBadge) {
      stackBadge.textContent = String(state.detailStack.length);
      stackBadge.hidden = false;
    }
    if (closeAllBtn) closeAllBtn.hidden = false;
  } else {
    backLabel.textContent = "Đóng";
    if (backBtn) backBtn.setAttribute("aria-label", "Đóng trang chi tiết");
    if (stackBadge) stackBadge.hidden = true;
    if (closeAllBtn) closeAllBtn.hidden = true;
  }
  updateSheetBookmarkButton();

  if (top.type === "disease") {
    const d = findDisease(top.id);
    if (!d) return;
    navTitle.textContent = d.name;
    body.innerHTML = renderDiseaseDetail(d);
  } else if (top.type === "nutrient") {
    const n = findNutrient(top.id);
    if (!n) return;
    navTitle.textContent = n.name;
    body.innerHTML = renderNutrientDetail(n);
  } else if (top.type === "tip") {
    const t = findTip(top.id);
    if (!t) return;
    navTitle.textContent = t.title;
    body.innerHTML = renderTipDetail(t);
  } else if (top.type === "drug") {
    const dr = findDrug(top.id);
    if (!dr) return;
    navTitle.textContent = dr.name;
    body.innerHTML = renderDrugDetail(dr);
  } else if (top.type === "food") {
    const f = typeof findFood === "function" ? findFood(top.id) : null;
    if (!f) return;
    navTitle.textContent = f.name;
    body.innerHTML = renderFoodDetail(f);
  } else if (top.type === "info") {
    navTitle.textContent = "Cài đặt & thông tin";
    body.innerHTML = renderInfoSheet();
  } else if (top.type === "history") {
    navTitle.textContent = "Lịch sử đọc";
    body.innerHTML = renderHistorySheet();
  } else if (top.type === "previsit") {
    navTitle.textContent = "Phiếu đi khám";
    body.innerHTML = typeof renderPrevisitSheet === "function" ? renderPrevisitSheet(top.id) : "";
  } else if (top.type === "emergency") {
    navTitle.textContent = "Khẩn cấp 115 & Hạ sốt";
    body.innerHTML = renderEmergencySheet();
  } else if (top.type === "lab") {
    const lab = typeof findLab === "function" ? findLab(top.id) : null;
    if (!lab) return;
    navTitle.textContent = lab.shortName;
    body.innerHTML = renderLabDetail(lab);
  }

  const isArticle = LINKABLE_DETAIL_TYPES.includes(top.type);
  const panel = document.getElementById("sheetPanel");
  if (panel) {
    panel.classList.toggle("is-article", isArticle);
    panel.classList.remove("title-passed");
  }
  if (isArticle) {
    const entity = resolveDetailEntity(top.type, top.id);
    if (typeof renderProfileRelevanceBanner === "function" && entity) {
      const bannerHtml = renderProfileRelevanceBanner(top.type, entity);
      if (bannerHtml) {
        const headingEl = body.querySelector(".article-hero");
        if (headingEl) headingEl.insertAdjacentHTML("afterend", bannerHtml);
        else body.insertAdjacentHTML("afterbegin", bannerHtml);
      }
    }
    const extraFooterHtml = renderPersonalNoteBox(top.type, top.id) + renderSheetPrintActionRow();
    const srcFooter = body.querySelector(".source-footer");
    if (srcFooter) srcFooter.insertAdjacentHTML("beforebegin", extraFooterHtml);
    else body.insertAdjacentHTML("beforeend", extraFooterHtml);
    injectSheetJumpBar(body);
  }
  if (typeof annotateGlossaryTerms === "function") {
    annotateGlossaryTerms(body);
  }
  const targetScrollY = Number.isFinite(restoreScrollTop) && restoreScrollTop > 0 ? restoreScrollTop : 0;
  body.scrollTop = targetScrollY;
  const prog = document.getElementById("sheetReadProgress");
  if (prog && targetScrollY === 0) prog.style.transform = "scaleX(0)";
  if (typeof invalidateSheetScrollCache === "function") invalidateSheetScrollCache();
  if (targetScrollY > 0 && typeof requestAnimationFrame === "function") {
    requestAnimationFrame(() => {
      body.scrollTop = targetScrollY;
      body.dispatchEvent(new Event("scroll"));
    });
  }
}

function shortenJumpLabel(rawTitle) {
  const t = String(rawTitle || "").replace(/\s+/g, " ").trim();
  const n = normalizeText(t);
  if (n.includes("115") || n.includes("cap cuu")) return "Cấp cứu 115";
  if (n.includes("canh bao do")) return "Cảnh báo đỏ";
  if (n.includes("dich te")) return "Dịch tễ";
  if (n.includes("phong ngua") || n.includes("kiem soat")) return "Phòng ngừa";
  if (n.includes("nguy co") || n.includes("nguyen nhan")) return "Nguyên nhân";
  if (n.includes("trieu chung")) return "Triệu chứng";
  if (n.includes("chan doan") || n.includes("xet nghiem")) return "Chẩn đoán";
  if (n.includes("dieu tri") || n.includes("quan ly")) return "Điều trị";
  if (n.includes("theo doi") || n.includes("tai nha")) return "Theo dõi";
  if (n.includes("hieu lam")) return "Hiểu lầm";
  if (n.includes("bac si")) return "Hỏi bác sĩ";
  if (n.includes("thuc pham")) return "Thực phẩm VN";
  if (n.includes("nhu cau") || n.includes("rda")) return "Nhu cầu";
  if (n.includes("hap thu") || n.includes("thoi diem")) return "Hấp thu";
  if (n.includes("thieu") || n.includes("ngo doc")) return "Thiếu & Thừa";
  if (n.includes("tuong tac")) return "Tương tác";
  if (n.includes("tranh") || n.includes("kieng")) return "Cần tránh";
  if (n.includes("gian cach")) return "Giãn cách";
  if (n.includes("co che") || n.includes("vai tro")) return "Cơ chế";
  if (n.includes("quy trinh") || n.includes("thuc hanh") || n.includes("buoc")) return "Thực hành";
  if (n.includes("luu y") || n.includes("than trong")) return "Lưu ý";
  if (n.includes("lien ket") || n.includes("lien quan")) return "Liên quan";
  return t.length > 18 ? t.slice(0, 17).trim() + "…" : t;
}

function injectSheetJumpBar(body) {
  if (!body || !body.querySelectorAll || typeof document === "undefined" || !document.createElement) return;
  const blocks = body.querySelectorAll(".red-flag-box, .detail-block, .caution-box");
  if (!blocks || blocks.length < 3) return;

  const chips = [];
  blocks.forEach((blk, idx) => {
    const titleEl = blk.querySelector(".red-flag-title, .detail-block-title, .caution-title");
    if (!titleEl) return;
    const secId = `sheet-sec-${idx}`;
    blk.setAttribute("data-section-id", secId);
    chips.push({ id: secId, label: shortenJumpLabel(titleEl.textContent) });
  });

  if (chips.length < 3) return;

  const bar = document.createElement("div");
  bar.className = "sheet-jump-bar chip-scroller";
  bar.id = "sheetJumpBar";
  bar.setAttribute("role", "navigation");
  bar.setAttribute("aria-label", "Mục lục nhảy nhanh");
  bar.innerHTML = chips.map((c, i) => `
    <button type="button" class="chip-btn sheet-jump-chip ${i === 0 ? "active" : ""}" data-jump-section="${escapeHtml(c.id)}">${escapeHtml(c.label)}</button>
  `).join("");
  body.insertBefore(bar, body.firstChild);
}

// [FIX] Chuẩn hóa trường mảng/chuỗi an toàn tránh TypeError .map() trên dữ liệu mở rộng
function toStringArray(val) {
  if (Array.isArray(val)) return val.filter(x => x != null && String(x).trim() !== "");
  if (val == null || String(val).trim() === "") return [];
  return [String(val)];
}


function splitRedFlagsByUrgency(redFlags) {
  const urgent = [];
  const soon = [];
  const urgentRe = /115|cấp cứu|đột ngột|khó thở|tím tái|đau ngực|ngất|co giật|liệt|méo miệng|nói khó|xuất huyết|nôn ra máu|đi ngoài phân đen|sốc|lơ mơ|hôn mê|180\/120|phản vệ|sưng môi|nghẹn/i;
  redFlags.forEach(item => {
    if (urgentRe.test(item)) urgent.push(item);
    else soon.push(item);
  });
  if (!urgent.length && soon.length) {
    return { urgent: soon, soon: [] };
  }
  return { urgent, soon };
}

function renderEmergencySheet() {
  const emergencyProtos = [
    { id: "first-aid-stroke-befast", title: "Đột quỵ (BE-FAST)", sub: "Méo miệng, yếu tay, nói khó" },
    { id: "first-aid-chest-pain-acs", title: "Đau ngực cấp", sub: "Nghi nhồi máu cơ tim" },
    { id: "first-aid-choking", title: "Hóc dị vật", sub: "Heimlich / Vỗ lưng–Ấn ngực" },
    { id: "first-aid-anaphylaxis", title: "Sốc phản vệ", sub: "Khó thở, nổi mề đay, tụt HA" },
    { id: "first-aid-febrile-seizure", title: "Sốt co giật ở trẻ", sub: "Xử trí an toàn phút đầu" },
    { id: "first-aid-drowning-cpr", title: "Đuối nước & CPR", sub: "Ép tim 100–120 lần/phút" }
  ];
  const feverToolHtml = typeof renderFeverTool === "function" ? renderFeverTool() : "";
  return `
    <div class="detail-block" style="border-color:var(--red-border);background:var(--red-soft);">
      <a href="tel:115" class="emergency-call-cta" aria-label="Gọi cấp cứu 115 ngay lập tức">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"></path>
        </svg>
        <span>GỌI CẤP CỨU 115 NGAY</span>
      </a>
      <p class="detail-p" style="margin:10px 0 0;font-size:calc(13px * var(--text-scale));">Khi người bệnh khó thở dữ dội, đau thắt ngực, méo miệng/yếu liệt, bất tỉnh, co giật kéo dài &gt;5 phút hoặc sốc phản vệ: gọi 115 ngay và mở phác đồ bên dưới trong khi chờ xe.</p>
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">6 Phác đồ cấp cứu sinh tử (mở 1 chạm)</h3>
      <div class="emergency-proto-grid">
        ${emergencyProtos.map(p => `
          <button type="button" class="emergency-proto-btn" data-open-type="tip" data-open-id="${escapeHtml(p.id)}">
            <strong>${escapeHtml(p.title)}</strong>
            <span>${escapeHtml(p.sub)}</span>
          </button>
        `).join("")}
      </div>
      <div class="crosslink-wrap" style="margin-top:10px;">
        <button type="button" class="crosslink-btn" style="width:100%;justify-content:center;" data-open-type="tip" data-open-id="first-aid-fever-dengue">
          ${ICONS.link}<span>Hướng dẫn hạ sốt &amp; Dấu hiệu cảnh báo Sốt xuất huyết</span>
        </button>
      </div>
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">Đường dây hỗ trợ khác</h3>
      ${renderSupportHotlines({ include115: false })}
    </div>

    <div id="emergencyFeverWrap">
      ${feverToolHtml}
    </div>
  `;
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
    ${renderArticleHero("disease", d, {
      title: escapeHtml(d.name),
      subtitle: `${escapeHtml(d.enName)} (${escapeHtml(d.icd)})`,
      badges: `
        <span class="badge badge-neutral">${escapeHtml(d.system)}</span>
        <span class="badge badge-neutral">${escapeHtml(d.prevalenceLevel)}</span>
        ${evidenceBadgeHtml(d.evidenceGrade)}
      `
    })}
    ${CRISIS_RELATED_DISEASE_IDS.includes(d.id) ? renderCrisisCard() : ""}
    ${d.evidenceDetails ? `<p class="calc-note" style="margin:6px 0 0;"><strong>Phân tầng bằng chứng:</strong> ${escapeHtml(d.evidenceDetails)}</p>` : ""}

    <div class="tldr-card" aria-label="Tóm tắt 30 giây">
      <h3 class="tldr-title">Tóm tắt nhanh 30 giây</h3>
      <ul class="tldr-list">
        ${diagnostics[0] ? `<li><strong>Chẩn đoán cốt lõi:</strong> ${escapeHtml(diagnostics[0])}</li>` : ""}
        ${mgmtList[0] ? `<li><strong>Xử trí nền tảng:</strong> ${escapeHtml(mgmtList[0])}</li>` : ""}
      </ul>
      ${redFlags.length ? `
        <button type="button" class="tldr-jump-btn" data-jump-redflag="1">
          <span>Kiểm tra ${redFlags.length} dấu hiệu cảnh báo đỏ &amp; cấp cứu 115</span>
          <span aria-hidden="true">↓</span>
        </button>
      ` : ""}
    </div>

    ${(() => {
      const rf = splitRedFlagsByUrgency(redFlags);
      return `
        <div class="calm-triage-note">
          <span class="calm-triage-icon" aria-hidden="true">${ICONS.shield}</span>
          <span>Nếu <strong>không có</strong> các dấu hiệu khẩn cấp dưới đây, bạn có thể bình tĩnh theo dõi và đọc tiếp hướng dẫn chăm sóc tại nhà.</span>
        </div>
        <div class="red-flag-box" role="alert">
          <h3 class="red-flag-title">${ICONS.alertRed} Gọi 115 / Cấp cứu ngay</h3>
          <ul class="detail-list">
            ${rf.urgent.map(f => `<li>${escapeHtml(f)}</li>`).join("")}
          </ul>
        </div>
        ${rf.soon.length ? `
          <div class="red-flag-soon-box">
            <h3 class="red-flag-soon-title">Khám sớm trong 24–48 giờ nếu có</h3>
            <ul class="detail-list">
              ${rf.soon.map(f => `<li>${escapeHtml(f)}</li>`).join("")}
            </ul>
          </div>
        ` : ""}
      `;
    })()}

    <div class="detail-block">
      <h3 class="detail-block-title">Độ phổ biến &amp; Dịch tễ học</h3>
      <p class="detail-p tabular"><strong>Toàn cầu:</strong> ${escapeHtml(d.epidemiology && d.epidemiology.global)}</p>
      <p class="detail-p tabular"><strong>Tại Việt Nam:</strong> ${escapeHtml(d.epidemiology && d.epidemiology.vietnam)}</p>
      <p class="detail-p"><strong>Nhóm nguy cơ &amp; xu hướng:</strong> ${escapeHtml(d.epidemiology && d.epidemiology.riskGroups)}</p>
    </div>

    <details class="detail-accordion">
      <summary>Cơ chế bệnh sinh &amp; Yếu tố nguy cơ</summary>
      <div class="accordion-body">
        <p class="detail-p" style="margin-top:10px;">${escapeHtml(d.pathogenesis)}</p>
        <p class="detail-p" style="margin-top:12px;"><strong>Yếu tố không thể thay đổi:</strong></p>
        <ul class="detail-list">
          ${nonMod.map(x => `<li>${escapeHtml(x)}</li>`).join("")}
        </ul>
        <p class="detail-p" style="margin-top:12px;"><strong>Yếu tố có thể thay đổi:</strong></p>
        <ul class="detail-list">
          ${mod.map(x => `<li>${escapeHtml(x)}</li>`).join("")}
        </ul>
      </div>
    </details>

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
      <details class="detail-accordion">
        <summary>Hiểu lầm phổ biến cần tránh (${d.myths.length})</summary>
        <div class="accordion-body" style="padding-top:10px;">
          ${d.myths.map(item => `
            <div class="myth-item">
              <p class="myth-line"><span class="myth-tag">Hiểu lầm:</span> ${escapeHtml(item.myth)}</p>
              <p class="fact-line"><span class="fact-tag">Thực chứng:</span> ${escapeHtml(item.fact || item.truth)}</p>
            </div>
          `).join("")}
        </div>
      </details>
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
        <button type="button" class="action-btn primary" data-open-previsit="${escapeHtml(d.id)}" style="width:100%;margin-top:10px;">Tạo phiếu mang đi khám cho bệnh này</button>
      </div>
    ` : `
      <div class="detail-block">
        <button type="button" class="action-btn primary" data-open-previsit="${escapeHtml(d.id)}" style="width:100%;">Tạo phiếu mang đi khám cho bệnh này</button>
      </div>
    `}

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

    ${(() => {
      const labs = (d.relatedLabs || []).map(findLab).filter(Boolean);
      const foods = (d.relatedFoods || []).map(findFood).filter(Boolean).slice(0, 8);
      const tools = DISEASE_TO_TOOLS[d.id] || [];
      return `
        ${labs.length ? `
          <div class="detail-block">
            <h3 class="detail-block-title">Xét nghiệm liên quan</h3>
            <div class="crosslink-wrap">
              ${labs.map(l => `
                <button type="button" class="crosslink-btn" data-open-type="lab" data-open-id="${escapeHtml(l.id)}">
                  ${ICONS.link}<span>${escapeHtml(l.shortName)} — ${escapeHtml(l.name)}</span>
                </button>
              `).join("")}
            </div>
          </div>
        ` : ""}
        ${foods.length ? `
          <div class="detail-block">
            <h3 class="detail-block-title">Thực phẩm Việt Nam cần chú ý</h3>
            <div class="crosslink-wrap">
              ${foods.map(f => `
                <button type="button" class="crosslink-btn" data-open-type="food" data-open-id="${escapeHtml(f.id)}">
                  ${ICONS.link}<span>${escapeHtml(f.name)}</span>
                </button>
              `).join("")}
            </div>
          </div>
        ` : ""}
        ${tools.length ? `
          <div class="detail-block">
            <h3 class="detail-block-title">Công cụ lâm sàng liên quan</h3>
            <div class="crosslink-wrap">
              ${tools.map(tl => `
                <button type="button" class="crosslink-btn crosslink-tool-btn" data-jump-tool-mode="${escapeHtml(tl.mode)}">
                  ${ICONS.link}<span>${escapeHtml(tl.label)}</span>
                </button>
              `).join("")}
            </div>
          </div>
        ` : ""}
      `;
    })()}

    ${renderSourceFooterHtml(d.sources, "Nguồn kiểm chứng")}
  `;
}

function renderNutrientDetail(n) {
  const diseases = (n.relatedDiseases || []).map(findDisease).filter(Boolean);

  return `
    ${renderArticleHero("nutrient", n, {
      title: escapeHtml(n.name),
      subtitle: escapeHtml(n.enName),
      badges: `
        <span class="badge badge-neutral">${escapeHtml(n.tier)}</span>
        ${evidenceBadgeHtml(n.evidenceGrade)}
        ${(n.goals || []).map(g => `<span class="badge badge-neutral">${escapeHtml(g)}</span>`).join("")}
      `
    })}
    ${typeof renderNutrientProfileHint === "function" ? renderNutrientProfileHint() : ""}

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
                ${(f.state || f.serving) ? `<div style="font-size:12px;color:var(--text-secondary);margin-top:2px;">${f.state ? escapeHtml(f.state) : ""}${(f.state && f.serving) ? " · " : ""}${f.serving ? escapeHtml(f.serving) : ""}</div>` : ""}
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

    ${(() => {
      const foods = (n.relatedFoods || []).map(findFood).filter(Boolean).slice(0, 8);
      return foods.length ? `
        <div class="detail-block">
          <h3 class="detail-block-title">Thực phẩm Việt Nam giàu / liên quan</h3>
          <div class="crosslink-wrap">
            ${foods.map(f => `
              <button type="button" class="crosslink-btn" data-open-type="food" data-open-id="${escapeHtml(f.id)}">
                ${ICONS.link}<span>${escapeHtml(f.name)}</span>
              </button>
            `).join("")}
          </div>
        </div>
      ` : "";
    })()}

    ${renderSourceFooterHtml(n.source, "Nguồn kiểm chứng")}
  `;
}

function renderDrugDetail(dr) {
  const nutrients = (dr.relatedNutrients || []).map(findNutrient).filter(Boolean);
  const diseases = (dr.relatedDiseases || []).map(findDisease).filter(Boolean);
  const sevClass = dr.severity === "Nghiêm trọng" ? "badge-red" : "badge-grade-b";

  return `
    ${renderArticleHero("drug", dr, {
      title: escapeHtml(dr.name),
      subtitle: `Hoạt chất / tên phổ biến: ${escapeHtml(dr.examples)}`,
      badges: `
        <span class="badge ${sevClass}">${escapeHtml(dr.severity)}</span>
        <span class="badge badge-neutral">${escapeHtml(dr.category)}</span>
        ${evidenceBadgeHtml(dr.evidenceGrade)}
      `
    })}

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

    ${(() => {
      const foods = (dr.relatedFoods || []).map(findFood).filter(Boolean).slice(0, 8);
      return foods.length ? `
        <div class="detail-block">
          <h3 class="detail-block-title">Thực phẩm Việt Nam cần lưu ý tương tác</h3>
          <div class="crosslink-wrap">
            ${foods.map(f => `
              <button type="button" class="crosslink-btn" data-open-type="food" data-open-id="${escapeHtml(f.id)}">
                ${ICONS.link}<span>${escapeHtml(f.name)}</span>
              </button>
            `).join("")}
          </div>
        </div>
      ` : "";
    })()}

    ${renderSourceFooterHtml(dr.source, "Nguồn kiểm chứng")}
  `;
}

function renderTipDetail(t) {
  const diseases = (t.relatedDiseases || []).map(findDisease).filter(Boolean);
  const nutrients = (t.relatedNutrients || []).map(findNutrient).filter(Boolean);
  const drugs = (t.relatedDrugs || []).map(findDrug).filter(Boolean);

  return `
    ${renderArticleHero("tip", t, {
      title: escapeHtml(t.title),
      badges: `
        ${t.isEmergency ? '<span class="badge badge-red">Sơ cứu / Cấp cứu 115</span>' : `<span class="badge badge-neutral">${escapeHtml(t.pillar)}</span>`}
        ${evidenceBadgeHtml(t.evidenceGrade)}
      `
    })}

    ${typeof renderFirstAidDiagram === "function" ? renderFirstAidDiagram(t.id) : ""}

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

    ${renderSourceFooterHtml(t.source, "Nguồn kiểm chứng")}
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
        <p class="detail-en" style="margin:2px 0 0;">Phiên bản ${typeof APP_CLIENT_VERSION !== "undefined" ? escapeHtml(APP_CLIENT_VERSION) : "5.0.0"} · Dùng được khi không có mạng</p>
      </div>
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">Giao diện &amp; Cỡ chữ đọc</h3>
      <p class="pref-row-label">Chế độ màu (Dark Mode chuẩn iOS)</p>
      <div class="segmented" role="group" aria-label="Chọn giao diện sáng hoặc tối" style="margin-bottom:10px;">
        <button type="button" class="segment-btn ${(state.prefs && state.prefs.theme) === "system" ? "active" : ""}" data-set-theme="system">Tự động</button>
        <button type="button" class="segment-btn ${(state.prefs && state.prefs.theme) === "light" ? "active" : ""}" data-set-theme="light">Sáng</button>
        <button type="button" class="segment-btn ${(state.prefs && state.prefs.theme) === "dark" ? "active" : ""}" data-set-theme="dark">Tối</button>
      </div>
      <p class="pref-row-label">Cỡ chữ đọc bài</p>
      <div class="font-scale-grid" role="group" aria-label="Điều chỉnh cỡ chữ">
        <button type="button" class="font-scale-btn ${(state.prefs && state.prefs.fontScale) === "sm" ? "active" : ""}" data-set-font="sm" style="font-size:13px;">A-</button>
        <button type="button" class="font-scale-btn ${(!state.prefs || state.prefs.fontScale === "md") ? "active" : ""}" data-set-font="md" style="font-size:14.5px;">Chuẩn</button>
        <button type="button" class="font-scale-btn ${(state.prefs && state.prefs.fontScale) === "lg" ? "active" : ""}" data-set-font="lg" style="font-size:16px;">A+</button>
        <button type="button" class="font-scale-btn ${(state.prefs && state.prefs.fontScale) === "xl" ? "active" : ""}" data-set-font="xl" style="font-size:18px;">A++</button>
      </div>
      <div class="aa-pop-toggles" style="margin-top:12px;">
        <label class="aa-toggle-row">
          <span><strong>Chế độ chữ rõ (Người lớn tuổi)</strong><small>Tăng giãn dòng, độ tương phản và kích thước nút chạm</small></span>
          <input type="checkbox" class="aa-switch" data-toggle-senior="1" ${state.prefs && state.prefs.seniorMode ? "checked" : ""}>
        </label>
        <label class="aa-toggle-row">
          <span><strong>Gạch chân thuật ngữ y khoa</strong><small>Chạm thuật ngữ để xem thẻ giải thích nhanh</small></span>
          <input type="checkbox" class="aa-switch" data-toggle-glossary="1" ${!state.prefs || state.prefs.glossaryUnderline !== false ? "checked" : ""}>
        </label>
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
      <h3 class="detail-block-title">Cài đặt PWA &amp; Cập nhật</h3>
      <p class="detail-p">Ứng dụng được lưu trên máy nên mở nhanh và đọc được khi mất mạng. Khi có phiên bản mới, ứng dụng tải ngầm rồi hiện nút <strong>Cập nhật</strong>; trang không tự tải lại khi bạn đang nhập số liệu. Mục Đã lưu, nhật ký và hồ sơ được giữ nguyên.</p>
      <p class="detail-p">Trên Safari iPhone, nhấn nút <strong>Chia sẻ</strong> → <strong>Thêm vào MH chính</strong> để cài đặt với biểu tượng chuẩn iOS.</p>
      <div style="display:grid;grid-template-columns:1fr;gap:8px;margin-top:10px;">
        <button type="button" class="action-btn primary" id="forceResetAppBtn" style="width:100%;">Kiểm tra cập nhật &amp; Tải lại ứng dụng</button>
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

function getHistoryEntityMeta(entry) {
  if (entry.type === "disease") {
    const d = findDisease(entry.id);
    return d ? { title: d.name, typeLabel: "Bệnh lý", sub: d.system, badgeClass: "badge-grade-a" } : null;
  }
  if (entry.type === "nutrient") {
    const n = findNutrient(entry.id);
    return n ? { title: n.name, typeLabel: "Dưỡng chất", sub: n.tier, badgeClass: "badge-grade-b" } : null;
  }
  if (entry.type === "drug") {
    const dr = findDrug(entry.id);
    return dr ? { title: dr.name, typeLabel: "Tương tác thuốc", sub: dr.category, badgeClass: "badge-grade-c" } : null;
  }
  if (entry.type === "tip") {
    const t = findTip(entry.id);
    return t ? { title: t.title, typeLabel: "Giao thức", sub: t.pillar, badgeClass: "badge-neutral" } : null;
  }
  if (entry.type === "lab") {
    const l = typeof findLab === "function" ? findLab(entry.id) : null;
    return l ? { title: `${l.shortName} — ${l.name}`, typeLabel: "Xét nghiệm", sub: l.group, badgeClass: "badge-grade-a" } : null;
  }
  if (entry.type === "food") {
    const f = typeof findFood === "function" ? findFood(entry.id) : null;
    return f ? { title: f.name, typeLabel: "Thực phẩm VN", sub: f.group, badgeClass: "badge-accent" } : null;
  }
  return null;
}

function renderHistorySheet() {
  const allEntries = state.readingHistory || [];
  if (allEntries.length === 0) {
    return `
      <div class="empty-state" style="padding:52px 16px;">
        ${ICONS.historyEmpty}
        <h3>Chưa có lịch sử đọc</h3>
        <p>Các bệnh lý, dưỡng chất, tương tác thuốc và giao thức bạn mở xem sẽ tự động lưu tại đây để tra cứu lại nhanh.</p>
      </div>
    `;
  }

  const filter = state.historyFilter || "all";
  const filters = [
    { key: "all", label: `Tất cả (${allEntries.length})` },
    { key: "disease", label: "Bệnh lý" },
    { key: "nutrient", label: "Dưỡng chất" },
    { key: "drug", label: "Thuốc" },
    { key: "lab", label: "Xét nghiệm" },
    { key: "food", label: "Thực phẩm VN" },
    { key: "tip", label: "Giao thức" }
  ];

  const filtered = allEntries
    .filter(item => filter === "all" || item.type === filter)
    .map(item => ({ item, meta: getHistoryEntityMeta(item) }))
    .filter(x => x.meta);

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startOfYesterday = startOfToday - 86400000;

  const groups = [
    { title: "Hôm nay", items: [] },
    { title: "Hôm qua", items: [] },
    { title: "Trước đó", items: [] }
  ];

  filtered.forEach(entry => {
    const ts = entry.item.viewedAt || 0;
    if (ts >= startOfToday) groups[0].items.push(entry);
    else if (ts >= startOfYesterday) groups[1].items.push(entry);
    else groups[2].items.push(entry);
  });

  const chipsHtml = `
    <div class="chip-scroller">
      ${filters.map(f => `
        <button type="button" class="chip-btn ${filter === f.key ? "active" : ""}" data-history-filter="${f.key}">${escapeHtml(f.label)}</button>
      `).join("")}
    </div>
  `;

  const bodyHtml = filtered.length === 0
    ? `<div class="empty-state" style="padding:36px 12px;"><p>Chưa có mục nào thuộc nhóm này trong lịch sử đọc.</p></div>`
    : groups.filter(g => g.items.length > 0).map(g => `
        <div class="history-group-title">${escapeHtml(g.title)}</div>
        <div class="ios-group">
          ${g.items.map(({ item, meta }) => `
            <div class="history-row-wrap">
              <button type="button" class="list-row history-row-main" data-open-type="${escapeHtml(item.type)}" data-open-id="${escapeHtml(item.id)}">
                <div class="row-main">
                  <div class="row-title">${escapeHtml(meta.title)}</div>
                  <div class="row-meta-line">
                    <span class="badge ${meta.badgeClass}">${escapeHtml(meta.typeLabel)}</span>
                    <span class="history-time">${escapeHtml(formatRelativeTimeVi(item.viewedAt))}</span>
                  </div>
                </div>
                <span class="row-right">${ICONS.chevronRight}</span>
              </button>
              <button type="button" class="history-remove-btn" data-remove-history-type="${escapeHtml(item.type)}" data-remove-history-id="${escapeHtml(item.id)}" aria-label="Xóa khỏi lịch sử đọc">
                ${ICONS.closeSmall}
              </button>
            </div>
          `).join("")}
        </div>
      `).join("");

  return `
    <div class="history-toolbar">
      <p class="history-count-text">Lưu tối đa ${MAX_HISTORY_ITEMS} mục xem gần nhất trên thiết bị này</p>
      <button type="button" class="history-clear-btn" id="clearHistoryBtn">Xóa tất cả</button>
    </div>
    ${chipsHtml}
    ${bodyHtml}
  `;
}

function renderLabDetail(lab) {
  const diseases = (lab.relatedDiseases || []).map(findDisease).filter(Boolean);
  return `
    ${renderArticleHero("lab", lab, {
      title: escapeHtml(lab.shortName),
      subtitle: escapeHtml(lab.name),
      badges: `
        <span class="badge badge-neutral">${escapeHtml(lab.group)}</span>
        <span class="badge badge-neutral tabular">Đơn vị: ${escapeHtml(lab.unit)}</span>
      `
    })}

    <div class="tldr-card">
      <h3 class="tldr-title">Khoảng tham chiếu phổ biến tại Việt Nam</h3>
      <p class="detail-p tabular" style="margin:0;font-weight:700;">${escapeHtml(lab.refRange)}</p>
      <p class="calc-note" style="margin-top:6px;">Mỗi phòng xét nghiệm và hệ máy có khoảng tham chiếu riêng — luôn đối chiếu cột "Trị số bình thường" in trên tờ kết quả của bạn.</p>
    </div>

    <div class="red-flag-box" role="alert">
      <h3 class="red-flag-title">${ICONS.alertRed} Ngưỡng cần đi khám sớm / cấp cứu</h3>
      <p class="detail-p" style="margin:0;">${escapeHtml(lab.urgentThreshold)}</p>
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">Ý nghĩa khi TĂNG cao (hoặc Dương tính)</h3>
      <p class="detail-p">${escapeHtml(lab.highMeaning)}</p>
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">Ý nghĩa khi GIẢM thấp (hoặc Âm tính)</h3>
      <p class="detail-p">${escapeHtml(lab.lowMeaning)}</p>
    </div>

    <div class="caution-box">
      <h3 class="caution-title">Lỗi chuẩn bị mẫu thường gặp gây sai lệch</h3>
      <p class="detail-p" style="margin:0;">${escapeHtml(lab.prepMistakes)}</p>
    </div>

    ${diseases.length ? `
      <div class="detail-block">
        <h3 class="detail-block-title">Bệnh lý liên quan</h3>
        <div class="crosslink-wrap">
          ${diseases.map(d => `<button type="button" class="crosslink-btn" data-open-type="disease" data-open-id="${escapeHtml(d.id)}">${ICONS.link}<span>${escapeHtml(d.name)}</span></button>`).join("")}
        </div>
      </div>
    ` : ""}

    ${renderSourceFooterHtml(lab.sources, "Nguồn tham chiếu")}
  `;
}


function renderFoodDetail(f) {
  const p = f.per100g || {};
  const fl = f.clinicalFlags || {};
  const flagMeta = [
    { key: "gi", label: "GI / GL" },
    { key: "sodium", label: "Natri" },
    { key: "potassium", label: "Kali" },
    { key: "phosphorus", label: "Photpho" },
    { key: "purine", label: "Purin" },
    { key: "oxalate", label: "Oxalat" },
    { key: "vitaminK", label: "Vitamin K" }
  ];

  const flagCells = flagMeta.map(m => {
    const val = fl[m.key] || "na";
    const cls = val === "high" ? "food-flag-high" : val === "moderate" ? "food-flag-mod" : val === "low" ? "food-flag-low" : "";
    const txt = val === "high" ? "Cao" : val === "moderate" ? "Vừa" : val === "low" ? "Thấp" : "Không áp dụng";
    return `<div class="food-flag-card"><span class="food-flag-name">${m.label}</span><span class="food-flag ${cls}">${txt}</span></div>`;
  }).join("");

  const relDiseases = (f.relatedDiseases || []).map(findDisease).filter(Boolean);
  const relNutrients = (f.relatedNutrients || []).map(findNutrient).filter(Boolean);
  const relDrugs = (f.relatedDrugs || []).map(findDrug).filter(Boolean);

  return `
    ${renderArticleHero("food", f, {
      title: escapeHtml(f.name),
      badges: `
        <span class="badge badge-neutral">${escapeHtml(f.group)}</span>
        <span class="badge badge-neutral">${escapeHtml(f.servingLabel)}</span>
      `
    })}

    <div class="detail-block">
      <h3 class="detail-block-title">Thành phần tham khảo trên 100 g ăn được</h3>
      <div class="food-macro-grid">
        <div class="food-macro-cell"><span class="food-macro-val tabular">${p.kcal != null ? p.kcal : "—"}</span><span class="food-macro-lbl">kcal</span></div>
        <div class="food-macro-cell"><span class="food-macro-val tabular">${p.proteinG != null ? p.proteinG + " g" : "—"}</span><span class="food-macro-lbl">Đạm</span></div>
        <div class="food-macro-cell"><span class="food-macro-val tabular">${p.carbG != null ? p.carbG + " g" : "—"}</span><span class="food-macro-lbl">Tinh bột</span></div>
        <div class="food-macro-cell"><span class="food-macro-val tabular">${p.sodiumMg != null ? p.sodiumMg + " mg" : "—"}</span><span class="food-macro-lbl">Natri</span></div>
        <div class="food-macro-cell"><span class="food-macro-val tabular">${p.potassiumMg != null ? p.potassiumMg + " mg" : "—"}</span><span class="food-macro-lbl">Kali</span></div>
        <div class="food-macro-cell"><span class="food-macro-val tabular">${p.phosphorusMg != null ? p.phosphorusMg + " mg" : "—"}</span><span class="food-macro-lbl">Photpho</span></div>
      </div>
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">Phân tầng 7 chỉ số lâm sàng</h3>
      <div class="food-flag-grid">${flagCells}</div>
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">Quy đổi khẩu phần thực tế tại Việt Nam</h3>
      <p class="detail-p">${escapeHtml(f.portionNote || "").replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")}</p>
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">Mẹo chế biến &amp; sử dụng thực chứng</h3>
      <p class="detail-p">${escapeHtml(f.practicalTip || "").replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")}</p>
    </div>

    ${(relDiseases.length || relNutrients.length || relDrugs.length) ? `
      <div class="detail-block">
        <h3 class="detail-block-title">Liên kết Bệnh lý • Vi chất • Thuốc</h3>
        <div class="crosslink-wrap">
          ${relDiseases.map(d => `<button type="button" class="crosslink-btn" data-open-type="disease" data-open-id="${escapeHtml(d.id)}">${ICONS.link}<span>${escapeHtml(d.name)}</span></button>`).join("")}
          ${relNutrients.map(n => `<button type="button" class="crosslink-btn" data-open-type="nutrient" data-open-id="${escapeHtml(n.id)}">${ICONS.link}<span>${escapeHtml(n.name)}</span></button>`).join("")}
          ${relDrugs.map(dr => `<button type="button" class="crosslink-btn" data-open-type="drug" data-open-id="${escapeHtml(dr.id)}">${ICONS.link}<span>${escapeHtml(dr.name)}</span></button>`).join("")}
        </div>
      </div>
    ` : ""}

    ${renderSourceFooterHtml(f.source || "", "Nguồn tham khảo")}
  `;
}

// [v4.2.1] Ghi chú cá nhân, Nhãn phân nhóm gia đình & In A4 toàn ứng dụng
function renderPersonalNoteBox(type, id) {
  const tags = typeof getSavedTags === "function" ? getSavedTags(type, id) : [];
  const note = typeof getSavedNote === "function" ? getSavedNote(type, id) : "";
  const presets = typeof SAVED_TAG_PRESETS !== "undefined" ? SAVED_TAG_PRESETS : [];
  return `
    <div class="detail-block personal-note-box">
      <h3 class="detail-block-title">Ghi chú &amp; Phân nhóm cá nhân</h3>
      <p class="detail-p" style="margin:0 0 8px;font-size:calc(13px * var(--text-scale));color:var(--text-secondary);">Gắn nhãn để lọc nhanh trong mục <strong>Đã lưu</strong> (tự lưu trên thiết bị này, không gửi lên mạng).</p>
      <div class="personal-tag-row" role="group" aria-label="Nhãn phân nhóm gia đình">
        ${presets.map(tag => {
          const active = tags.includes(tag);
          return `<button type="button" class="chip-btn ${active ? "active" : ""}" data-saved-tag-toggle="${escapeHtml(tag)}" data-saved-type="${escapeHtml(type)}" data-saved-id="${escapeHtml(id)}" aria-pressed="${active ? "true" : "false"}">${escapeHtml(tag)}</button>`;
        }).join("")}
      </div>
      <textarea id="sheetPersonalNote" class="personal-note-textarea" rows="3" maxlength="600" data-note-type="${escapeHtml(type)}" data-note-id="${escapeHtml(id)}" placeholder="Ghi chú riêng (liều thuốc bác sĩ kê, ngày tái khám, câu hỏi cần hỏi...)...">${escapeHtml(note)}</textarea>
      <div class="personal-note-actions">
        <span class="history-count-text">Sẽ đi kèm khi In / Lưu PDF (A4)</span>
        <button type="button" class="action-btn primary" id="saveSheetNoteBtn" style="min-height:44px;padding:0 14px;">Lưu ghi chú</button>
      </div>
    </div>
  `;
}

function renderSheetPrintActionRow() {
  return `
    <div class="sheet-print-action-row">
      <button type="button" class="action-btn" data-print-sheet="1" style="width:100%;">In / Lưu PDF (khổ A4) cho bác sĩ hoặc người thân</button>
    </div>
  `;
}

function buildCurrentSheetPrintHtml() {
  const top = state.detailStack[state.detailStack.length - 1];
  const body = document.getElementById("sheetBody");
  if (!top || !body) return "";
  if (top.type === "previsit" && typeof buildPrevisitPrintHtml === "function") {
    return buildPrevisitPrintHtml();
  }
  const clone = body.cloneNode(true);
  clone.querySelectorAll(
    ".sheet-jump-bar, .tldr-jump-btn, .crosslink-wrap, .personal-note-box, .sheet-print-action-row, .action-btn"
  ).forEach(el => el.remove());

  const title = getDetailShortTitle(top.type, top.id);
  const ver = typeof APP_CLIENT_VERSION !== "undefined" ? APP_CLIENT_VERSION : "5.0.0";
  const nowStr = new Date().toLocaleDateString("vi-VN");
  const note = typeof getSavedNote === "function" ? getSavedNote(top.type, top.id) : "";
  const tags = typeof getSavedTags === "function" ? getSavedTags(top.type, top.id) : [];

  const noteHtml = (note || tags.length) ? `
    <div class="print-section print-personal-note">
      <h3>Ghi chú cá nhân${tags.length ? ` (${escapeHtml(tags.join(", "))})` : ""}</h3>
      ${note ? `<p style="margin:0;white-space:pre-line;">${escapeHtml(note)}</p>` : ""}
    </div>
  ` : "";

  return `
    <div class="print-doc-header">
      <h1 class="print-doc-title">${escapeHtml(title)}</h1>
      <p class="print-doc-meta">Y Khoa Thực Chứng (v${escapeHtml(ver)}) · In ngày ${escapeHtml(nowStr)} · Tài liệu giáo dục sức khỏe chuẩn thực chứng, không thay thế chẩn đoán bác sĩ.</p>
    </div>
    ${noteHtml}
    <div class="print-sheet-body">${clone.innerHTML}</div>
  `;
}

function printCurrentSheet() {
  const printArea = document.getElementById("printArea");
  if (!printArea) return;
  const html = buildCurrentSheetPrintHtml();
  if (!html) {
    showToast("Chưa có nội dung chi tiết để in");
    return;
  }
  printArea.innerHTML = html;
  document.body.classList.add("printing-previsit");
  let cleaned = false;
  let mql = null;
  const cleanupPrint = () => {
    if (cleaned) return;
    cleaned = true;
    document.body.classList.remove("printing-previsit");
    printArea.innerHTML = "";
    if (mql) {
      if (typeof mql.removeEventListener === "function") mql.removeEventListener("change", onMediaChange);
      else if (typeof mql.removeListener === "function") mql.removeListener(onMediaChange);
    }
  };
  const onMediaChange = ev => {
    if (!ev.matches) cleanupPrint();
  };
  window.addEventListener("afterprint", cleanupPrint, { once: true });
  if (typeof window.matchMedia === "function") {
    mql = window.matchMedia("print");
    if (typeof mql.addEventListener === "function") mql.addEventListener("change", onMediaChange);
    else if (typeof mql.addListener === "function") mql.addListener(onMediaChange);
  }
  if (typeof window.print === "function") {
    window.print();
  } else {
    cleanupPrint();
    showToast("Trình duyệt không hỗ trợ in — hãy dùng nút Chia sẻ");
  }
}
