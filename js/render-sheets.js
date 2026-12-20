// [FIX] Lưu phần tử đang focus trước khi mở sheet để khôi phục khi đóng (trợ năng A11y)
let _lastFocusEl = null;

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

function openDetail(type, id) {
  if (typeof window !== "undefined" && typeof window._cancelSheetGestureTimers === "function") {
    window._cancelSheetGestureTimers();
  }
  if (!resolveDetailEntity(type, id)) {
    showToast("Không tìm thấy nội dung chi tiết");
    return;
  }
  if (state.detailStack.length === 0) {
    _lastFocusEl = document.activeElement;
  }
  const prevTop = state.detailStack[state.detailStack.length - 1];
  if (prevTop && prevTop.type === type && prevTop.id === id) {
    const bodyEl = document.getElementById("sheetBody");
    if (bodyEl && typeof bodyEl.scrollTo === "function") bodyEl.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  if (type === "disease" || type === "nutrient" || type === "tip" || type === "drug") {
    recordReadingHistory(type, id);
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
  if (typeof closeGlossarySheet === "function") closeGlossarySheet({ skipFocusRestore: true });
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
  const shareBtn = document.getElementById("sheetShareBtn");
  const top = state.detailStack[state.detailStack.length - 1];

  const canShare = Boolean(top && ["disease", "nutrient", "tip", "drug", "previsit"].includes(top.type));
  if (shareBtn) shareBtn.style.visibility = canShare ? "visible" : "hidden";

  const canBookmark = Boolean(top && ["disease", "nutrient", "tip", "drug"].includes(top.type));
  if (!btn || !canBookmark) {
    if (btn) btn.style.visibility = "hidden";
    return;
  }
  btn.style.visibility = "visible";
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
  return null;
}

function shareCurrentSheet() {
  const top = state.detailStack[state.detailStack.length - 1];
  const payload = buildSharePayload(top);
  if (!payload) return;
  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    navigator.share({ title: payload.title, text: payload.text }).catch(err => {
      if (err && err.name === "AbortError") return;
      copyTextToClipboard(payload.text);
    });
  } else {
    copyTextToClipboard(payload.text);
  }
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
  } else if (top.type === "food") {
    const f = typeof findFood === "function" ? findFood(top.id) : null;
    if (!f) return;
    navTitle.textContent = f.group;
    body.innerHTML = renderFoodDetail(f);
  } else if (top.type === "info") {
    navTitle.textContent = "Chuẩn thực chứng & PWA";
    body.innerHTML = renderInfoSheet();
  } else if (top.type === "history") {
    navTitle.textContent = "Lịch sử đọc";
    body.innerHTML = renderHistorySheet();
  } else if (top.type === "previsit") {
    navTitle.textContent = "Phiếu đi khám";
    body.innerHTML = typeof renderPrevisitSheet === "function" ? renderPrevisitSheet(top.id) : "";
  } else if (top.type === "emergency") {
    navTitle.textContent = "Khẩn cấp 115 & Hạ sốt nhanh";
    body.innerHTML = renderEmergencySheet();
  } else if (top.type === "lab") {
    const lab = typeof findLab === "function" ? findLab(top.id) : null;
    if (!lab) return;
    navTitle.textContent = lab.group;
    body.innerHTML = renderLabDetail(lab);
  }

  if (top.type === "disease" || top.type === "nutrient" || top.type === "drug" || top.type === "tip") {
    injectSheetJumpBar(body);
  }
  if (typeof annotateGlossaryTerms === "function") {
    annotateGlossaryTerms(body);
  }
  body.scrollTop = 0;
  const prog = document.getElementById("sheetReadProgress");
  if (prog) prog.style.transform = "scaleX(0)";
  if (typeof invalidateSheetScrollCache === "function") invalidateSheetScrollCache();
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
    <h2 class="detail-heading">${escapeHtml(d.name)}</h2>
    <p class="detail-en">${escapeHtml(d.enName)} (${escapeHtml(d.icd)})</p>
    <div class="row-meta-line" style="margin-top:0;">
      <span class="badge badge-neutral" style="display:inline-flex;align-items:center;gap:4px;">${typeof getSystemIconSvg === "function" ? getSystemIconSvg(d.system) : ""}${escapeHtml(d.system)}</span>
      <span class="badge badge-neutral">${escapeHtml(d.prevalenceLevel)}</span>
      ${evidenceBadgeHtml(d.evidenceGrade)}
    </div>
    ${d.evidenceDetails ? `<p class="calc-note" style="margin:6px 0 0;"><strong>Phân tầng bằng chứng:</strong> ${escapeHtml(d.evidenceDetails)}</p>` : ""}

    <div class="tldr-card" aria-label="Tóm tắt 30 giây">
      <h3 class="tldr-title">Tóm tắt nhanh 30 giây</h3>
      <ul class="tldr-list">
        ${diagnostics[0] ? `<li><strong>Chẩn đoán cốt lõi:</strong> ${escapeHtml(diagnostics[0])}</li>` : ""}
        ${mgmtList[0] ? `<li><strong>Xử trí nền tảng:</strong> ${escapeHtml(mgmtList[0])}</li>` : ""}
        ${redFlags[0] ? `<li><strong>Cảnh báo đi cấp cứu:</strong> ${escapeHtml(redFlags[0])}</li>` : ""}
      </ul>
    </div>

    ${(() => {
      const rf = splitRedFlagsByUrgency(redFlags);
      return `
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
        <p class="detail-en" style="margin:2px 0 0;">Phiên bản ${typeof APP_CLIENT_VERSION !== "undefined" ? escapeHtml(APP_CLIENT_VERSION) : "4.1.1"} · Cơ chế Network-First tự cập nhật</p>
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
    <div class="chip-scroller" style="margin:0 -4px 12px;">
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
    <h2 class="detail-heading">${escapeHtml(lab.shortName)} — ${escapeHtml(lab.name)}</h2>
    <div class="row-meta-line" style="margin-top:6px;">
      <span class="badge badge-neutral">${escapeHtml(lab.group)}</span>
      <span class="badge badge-grade-a tabular">Đơn vị: ${escapeHtml(lab.unit)}</span>
    </div>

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

    <div class="source-footer">
      <strong>Nguồn tham chiếu:</strong> ${escapeHtml(lab.sources)}
    </div>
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
    <div class="detail-hero">
      <div class="detail-badges">
        <span class="badge badge-info">${escapeHtml(f.group)}</span>
        <span class="badge">${escapeHtml(f.servingLabel)}</span>
      </div>
      <h1 class="detail-title">${escapeHtml(f.name)}</h1>
    </div>

    <div class="detail-card">
      <div class="detail-card-title">Thành phần tham khảo trên 100 g ăn được</div>
      <div class="food-macro-grid">
        <div class="food-macro-cell"><span class="food-macro-val">${p.kcal != null ? p.kcal : "—"}</span><span class="food-macro-lbl">kcal</span></div>
        <div class="food-macro-cell"><span class="food-macro-val">${p.proteinG != null ? p.proteinG + " g" : "—"}</span><span class="food-macro-lbl">Đạm</span></div>
        <div class="food-macro-cell"><span class="food-macro-val">${p.carbG != null ? p.carbG + " g" : "—"}</span><span class="food-macro-lbl">Tinh bột</span></div>
        <div class="food-macro-cell"><span class="food-macro-val">${p.sodiumMg != null ? p.sodiumMg + " mg" : "—"}</span><span class="food-macro-lbl">Natri</span></div>
        <div class="food-macro-cell"><span class="food-macro-val">${p.potassiumMg != null ? p.potassiumMg + " mg" : "—"}</span><span class="food-macro-lbl">Kali</span></div>
        <div class="food-macro-cell"><span class="food-macro-val">${p.phosphorusMg != null ? p.phosphorusMg + " mg" : "—"}</span><span class="food-macro-lbl">Photpho</span></div>
      </div>
    </div>

    <div class="detail-card">
      <div class="detail-card-title">Phân tầng 7 chỉ số lâm sàng</div>
      <div class="food-flag-grid">${flagCells}</div>
    </div>

    <div class="detail-card">
      <div class="detail-card-title">Quy đổi khẩu phần thực tế tại Việt Nam</div>
      <p class="detail-text">${escapeHtml(f.portionNote || "").replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")}</p>
    </div>

    <div class="detail-card">
      <div class="detail-card-title">Mẹo chế biến &amp; sử dụng thực chứng</div>
      <p class="detail-text">${escapeHtml(f.practicalTip || "").replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")}</p>
    </div>

    ${(relDiseases.length || relNutrients.length || relDrugs.length) ? `
      <div class="detail-card">
        <div class="detail-card-title">Liên kết Bệnh lý • Vi chất • Thuốc</div>
        <div class="related-chips">
          ${relDiseases.map(d => `<button type="button" class="related-chip" data-open-type="disease" data-open-id="${escapeHtml(d.id)}">${escapeHtml(d.name)}</button>`).join("")}
          ${relNutrients.map(n => `<button type="button" class="related-chip" data-open-type="nutrient" data-open-id="${escapeHtml(n.id)}">${escapeHtml(n.name)}</button>`).join("")}
          ${relDrugs.map(dr => `<button type="button" class="related-chip" data-open-type="drug" data-open-id="${escapeHtml(dr.id)}">${escapeHtml(dr.name)}</button>`).join("")}
        </div>
      </div>
    ` : ""}

    <div class="detail-source">
      <strong>Nguồn tham khảo:</strong> ${escapeHtml(f.source || "")}
    </div>
  `;
}
