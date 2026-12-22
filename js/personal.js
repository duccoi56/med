// Nhóm B — Tiện ích cá nhân hóa lưu tại máy (Local-First):
// 1) Hồ sơ nhanh (Tuổi, Giới tính, Chiều cao, Cân nặng) -> đồng bộ Tầm soát, BMI/FINDRISC, eGFR & gợi ý RDA/AI
// 2) Nhật ký chỉ số cơ bản (Huyết áp, Đường huyết, Cân nặng) kèm biểu đồ SVG thuần
// 3) Phiếu mang đi khám bác sĩ (Pre-Visit Checklist) có thể sao chép / in

const PROFILE_STORAGE_KEY = "ykhoa_thuc_chung_profile_v1";
const VITALS_STORAGE_KEY = "ykhoa_thuc_chung_vitals_v1";
const PREVISIT_STORAGE_KEY = "ykhoa_thuc_chung_previsit_v1";
const MAX_VITALS_PER_TYPE = 2000; // tính riêng từng loại: hơn 2 năm nếu đo sáng và tối mỗi ngày
const VITALS_PAGE_SIZE = 15;

// =========================================================================
// 1. HỒ SƠ NHANH (TUỔI, GIỚI TÍNH, CHIỀU CAO, CÂN NẶNG, BỆNH NỀN QUAN TÂM)
// =========================================================================
const PROFILE_CONDITION_OPTIONS = [
  { id: "hypertension", label: "Tăng huyết áp" },
  { id: "t2dm", label: "Đái tháo đường" },
  { id: "dyslipidemia", label: "Mỡ máu cao" },
  { id: "gout", label: "Gout / Acid uric" },
  { id: "ckd", label: "Bệnh thận mạn" },
  { id: "gerd", label: "Trào ngược / Dạ dày" },
  { id: "masld", label: "Gan nhiễm mỡ" },
  { id: "hypothyroidism", label: "Bệnh tuyến giáp" },
  { id: "pregnancy", label: "Đang mang thai" } // tình trạng, không phải bệnh: không có trong DISEASES
];

const PREGNANCY_DISEASE_IDS = ["gestational-diabetes", "preeclampsia", "hyperemesis-gravidarum", "pregnancy-thyroid-disorders"];

const EMPTY_PROFILE = { saved: false, sex: "", age: "", heightCm: "", weightKg: "", conditions: [] };

function sanitizeProfileConditions(list) {
  if (!Array.isArray(list)) return [];
  const valid = new Set(PROFILE_CONDITION_OPTIONS.map(x => x.id));
  // Bản ≤4.2.2 lưu ô "Thai kỳ" dưới mã bệnh "gestational-diabetes"
  const migrated = list.map(id => (id === "gestational-diabetes" ? "pregnancy" : id));
  return Array.from(new Set(migrated.filter(id => typeof id === "string" && valid.has(id))));
}

function isProfilePregnant() {
  const p = state.profile;
  return Boolean(p && p.saved && p.sex === "female" && sanitizeProfileConditions(p.conditions).includes("pregnancy"));
}

function loadUserProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    const p = raw ? JSON.parse(raw) : null;
    if (!p || !p.saved) return Object.assign({}, EMPTY_PROFILE, { conditions: [] });
    const sex = p && p.sex === "male" ? "male" : "female";
    const age = Math.min(110, Math.max(1, Number(p && p.age) || 35));
    const heightCm = Math.min(230, Math.max(80, Number(p && p.heightCm) || 162));
    const weightKg = Math.min(250, Math.max(15, Number(p && p.weightKg) || 56));
    const conditions = sanitizeProfileConditions(p && p.conditions);
    return { saved: true, sex, age, heightCm, weightKg, conditions };
  } catch (e) {
    return Object.assign({}, EMPTY_PROFILE, { conditions: [] });
  }
}

function mapAgeToScreeningBucket(age) {
  const a = Number(age);
  if (!Number.isFinite(a) || a <= 0) return "18-39";
  if (a < 18) return "0-17";
  if (a < 40) return "18-39";
  if (a < 50) return "40-49";
  if (a < 65) return "50-64";
  return "65+";
}

function applyProfileToState(profile) {
  if (!profile || !profile.saved) return;
  state.screeningSex = profile.sex;
  state.screeningAge = mapAgeToScreeningBucket(profile.age);
  state.calc.sex = profile.sex;
  if (profile.age >= 15 && profile.age <= 100) state.calc.age = profile.age;
  if (profile.heightCm >= 100 && profile.heightCm <= 230) state.calc.heightCm = profile.heightCm;
  if (profile.weightKg >= 25 && profile.weightKg <= 220) state.calc.weightKg = profile.weightKg;
  state.egfr.sex = profile.sex;
  if (profile.age >= 18 && profile.age <= 100) state.egfr.age = profile.age;
  const pregnant = isProfilePregnant();
  if (pregnant) state.screeningRisk = "pregnancy";
  else if (state.screeningRisk === "pregnancy") state.screeningRisk = "none";
  if (state.labInterpreter) {
    const lab = state.labInterpreter;
    lab.sex = profile.sex === "male" ? "male" : "female";
    if (profile.age >= 18 && profile.age <= 100) lab.age = String(profile.age);
    if (profile.sex === "male") lab.pregnancy = "none";
    else if (pregnant && lab.pregnancy === "none") lab.pregnancy = "unspecified";
    else if (!pregnant && lab.pregnancy === "unspecified") lab.pregnancy = "none";
  }
}

function saveUserProfile(next) {
  const parseNum = typeof parseDecimalNumber === "function"
    ? parseDecimalNumber
    : v => Number(String(v == null ? "" : v).trim().replace(",", "."));
  const sex = next && (next.sex === "male" || next.sex === "female") ? next.sex : "";
  const age = Math.round(parseNum(next && next.age));
  const heightCm = Math.round(parseNum(next && next.heightCm));
  const weightKg = Number(parseNum(next && next.weightKg).toFixed(1));
  if (!sex || !(age >= 1 && age <= 110) || !(heightCm >= 80 && heightCm <= 230) || !(weightKg >= 15 && weightKg <= 250)) {
    showToast("Hãy điền đủ: giới tính, tuổi (1–110), chiều cao (80–230 cm), cân nặng (15–250 kg)");
    return false;
  }
  const conditions = sanitizeProfileConditions(next && Array.isArray(next.conditions) ? next.conditions : (state.profile && state.profile.conditions))
    .filter(id => sex === "female" || id !== "pregnancy");
  state.profile = { saved: true, sex, age, heightCm, weightKg, conditions };
  const savedOk = typeof safeStorageSet === "function"
    ? safeStorageSet(PROFILE_STORAGE_KEY, JSON.stringify(state.profile))
    : (() => { try { localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(state.profile)); return true; } catch (e) { return false; } })();
  applyProfileToState(state.profile);
  showToast(savedOk ? "Đã lưu hồ sơ & đồng bộ Tầm soát, BMI, eGFR" : (typeof STORAGE_ERR_MSG !== "undefined" ? STORAGE_ERR_MSG : "Không thể lưu hồ sơ vào bộ nhớ trình duyệt"));
  return savedOk;
}

function renderQuickProfileCard() {
  const p = state.profile || loadUserProfile();
  const bmi = p.saved && p.heightCm > 0 ? (p.weightKg / ((p.heightCm / 100) ** 2)).toFixed(1) : "--";
  return `
    <div class="detail-block" style="margin-bottom:16px;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
        <h2 class="detail-block-title" style="margin:0;">Hồ sơ nhanh của bạn</h2>
        ${p.saved ? `<span class="badge badge-grade-a">Đã đồng bộ</span>` : `<span class="badge badge-neutral">Chưa thiết lập</span>`}
      </div>
      <p class="detail-p" style="margin:0 0 10px;">Lưu 1 lần trên máy để tự điền cho <strong>Bản đồ tầm soát${p.saved ? ` (${escapeHtml(mapAgeToScreeningBucket(p.age))})` : ""}</strong>, <strong>BMI/FINDRISC</strong>, <strong>eGFR</strong> và gợi ý giới tính trong bảng RDA/AI.</p>
      <div class="calc-grid">
        <label class="calc-field">
          <span>Giới tính sinh học</span>
          <select id="profSex" class="calc-input">
            <option value="" ${p.sex ? "" : "selected"}>— Chọn —</option>
            <option value="female" ${p.sex === "female" ? "selected" : ""}>Nữ giới</option>
            <option value="male" ${p.sex === "male" ? "selected" : ""}>Nam giới</option>
          </select>
        </label>
        <label class="calc-field">
          <span>Tuổi</span>
          <input id="profAge" type="number" inputmode="numeric" min="1" max="110" class="calc-input tabular" placeholder="vd: 45" value="${escapeHtml(p.age)}">
        </label>
        <label class="calc-field">
          <span>Chiều cao (cm)</span>
          <input id="profHeight" type="number" inputmode="numeric" min="80" max="230" class="calc-input tabular" placeholder="vd: 160" value="${escapeHtml(p.heightCm)}">
        </label>
        <label class="calc-field">
          <span>Cân nặng (kg)</span>
          <input id="profWeight" type="number" inputmode="decimal" min="15" max="250" step="0.5" class="calc-input tabular" placeholder="vd: 55" value="${escapeHtml(p.weightKg)}">
        </label>
      </div>
      <div class="profile-cond-section">
        <span class="aa-pop-label" style="display:block;margin:10px 0 6px;">Tình trạng / Bệnh nền đang quan tâm (tùy chọn)</span>
        <div class="profile-cond-grid" role="group" aria-label="Chọn bệnh nền đang quan tâm">
          ${PROFILE_CONDITION_OPTIONS.map(opt => {
            const active = Array.isArray(p.conditions) && p.conditions.includes(opt.id);
            return `<button type="button" class="chip-btn ${active ? "active" : ""}" data-profile-cond="${escapeHtml(opt.id)}" aria-pressed="${active ? "true" : "false"}">${escapeHtml(opt.label)}</button>`;
          }).join("")}
        </div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:12px;">
        <span class="history-count-text tabular">BMI ước tính: <strong>${escapeHtml(bmi)}</strong></span>
        <button type="button" class="action-btn primary" id="saveProfileBtn" style="min-height:44px;padding:0 16px;">Lưu hồ sơ</button>
      </div>
    </div>
  `;
}

function renderPersonalizedOverviewCard() {
  const p = state.profile;
  if (!p || !p.saved) return "";
  const sexText = p.sex === "male" ? "Nam" : "Nữ";
  const bucket = mapAgeToScreeningBucket(p.age);
  const bmi = p.heightCm > 0 ? (p.weightKg / ((p.heightCm / 100) ** 2)).toFixed(1) : "--";
  const condIds = sanitizeProfileConditions(p.conditions);
  const condDiseases = condIds.map(id => typeof findDisease === "function" ? findDisease(id) : null).filter(Boolean);

  return `
    <div class="profile-overview-card" role="region" aria-label="Gợi ý cá nhân hóa theo hồ sơ">
      <div class="profile-overview-head">
        <div>
          <h2 class="profile-overview-title">Phù hợp với hồ sơ của bạn</h2>
          <p class="profile-overview-sub tabular">${sexText} · ${escapeHtml(p.age)} tuổi · BMI ${escapeHtml(bmi)}${isProfilePregnant() ? " · Đang mang thai" : ""} · Mốc tầm soát ${escapeHtml(bucket)}</p>
        </div>
        <button type="button" class="icon-btn" style="min-height:44px;padding:0 6px;font-size:13px;" data-jump-tab="saved">Sửa</button>
      </div>
      ${condDiseases.length ? `
        <div class="profile-overview-chips">
          ${condDiseases.map(d => `<button type="button" class="crosslink-btn" data-open-type="disease" data-open-id="${escapeHtml(d.id)}">${ICONS.link}<span>${escapeHtml(d.name)}</span></button>`).join("")}
        </div>
      ` : ""}
      <div class="profile-overview-actions">
        <button type="button" class="quick-btn" data-jump-screening="true">Tầm soát mốc ${escapeHtml(bucket)}</button>
        <button type="button" class="quick-btn" data-open-previsit="general">Phiếu mang đi khám</button>
      </div>
    </div>
  `;
}

function renderProfileRelevanceBanner(type, item) {
  const p = state.profile;
  if (!p || !p.saved || !item) return "";
  const conds = sanitizeProfileConditions(p.conditions);
  if (!conds.length) return "";
  const matchedIds = [];
  if (conds.includes("pregnancy") && type === "disease" && PREGNANCY_DISEASE_IDS.includes(item.id)) matchedIds.push("pregnancy");
  if (type === "disease" && conds.includes(item.id)) {
    matchedIds.push(item.id);
  } else if (Array.isArray(item.relatedDiseases)) {
    item.relatedDiseases.forEach(did => {
      if (conds.includes(did) && !matchedIds.includes(did)) matchedIds.push(did);
    });
  }
  if (!matchedIds.length) return "";
  const labels = matchedIds.map(id => {
    const opt = PROFILE_CONDITION_OPTIONS.find(x => x.id === id);
    return opt ? opt.label : id;
  });
  return `
    <div class="profile-match-banner" role="note">
      <strong>Liên quan hồ sơ của bạn:</strong> Nội dung này gắn trực tiếp với tình trạng <strong>${escapeHtml(labels.join(", "))}</strong> bạn đang theo dõi.
    </div>
  `;
}

function renderNutrientProfileHint() {
  const p = state.profile;
  if (!p || !p.saved) return "";
  const sexText = p.sex === "male" ? "Nam giới" : "Nữ giới";
  return `
    <div class="synonym-hint" style="margin-top:10px;">
      <strong>Hồ sơ của bạn:</strong> ${sexText}, ${escapeHtml(p.age)} tuổi — hãy đối chiếu ưu tiên dòng <strong>${sexText}</strong> trong bảng nhu cầu RDA/AI bên dưới.
    </div>
  `;
}

// =========================================================================
// 2. NHẬT KÝ CHỈ SỐ CƠ BẢN (HUYẾT ÁP / ĐƯỜNG HUYẾT / CÂN NẶNG) + BIỂU ĐỒ SVG
// =========================================================================
function loadVitalsLog() {
  try {
    const raw = localStorage.getItem(VITALS_STORAGE_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr.filter(x => {
      if (!x || typeof x !== "object" || !["bp", "glucose", "weight"].includes(x.type)) return false;
      if (x.type === "bp") return Number.isFinite(Number(x.sys)) && Number.isFinite(Number(x.dia)) && Number(x.sys) > 0 && Number(x.dia) > 0;
      return Number.isFinite(Number(x.val)) && Number(x.val) > 0;
    }).map(x => ({
      ...x,
      ts: Number.isFinite(Number(x.ts)) ? Number(x.ts) : Date.now(),
      sys: x.type === "bp" ? Number(x.sys) : undefined,
      dia: x.type === "bp" ? Number(x.dia) : undefined,
      pulse: x.type === "bp" && Number.isFinite(Number(x.pulse)) ? Number(x.pulse) : 0,
      val: x.type !== "bp" ? Number(x.val) : undefined
    }));
  } catch (e) {
    return [];
  }
}

function saveVitalsLog() {
  return typeof safeStorageSet === "function"
    ? safeStorageSet(VITALS_STORAGE_KEY, JSON.stringify(state.vitalsLog))
    : (() => { try { localStorage.setItem(VITALS_STORAGE_KEY, JSON.stringify(state.vitalsLog)); return true; } catch (e) { return false; } })();
}

// Danh sách luôn xếp mới nhất trước; giới hạn áp riêng cho từng loại nên đo huyết áp nhiều không làm mất cân nặng
function trimVitalsPerType(list) {
  const counts = {};
  return list.filter(x => {
    counts[x.type] = (counts[x.type] || 0) + 1;
    return counts[x.type] <= MAX_VITALS_PER_TYPE;
  });
}

function getVitalSavedMessage(rec, okMessage) {
  if (rec._savedOk === false) return STORAGE_ERR_MSG;
  if (rec._droppedOldest) return `${okMessage}. Nhật ký đã đủ ${MAX_VITALS_PER_TYPE} bản ghi nên bản cũ nhất đã bị bỏ — hãy xuất bản sao lưu.`;
  return okMessage;
}

function addVitalEntry(entry) {
  const rec = {
    id: `v_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    ts: Date.now(),
    ...entry
  };
  const next = [rec, ...state.vitalsLog];
  state.vitalsLog = trimVitalsPerType(next);
  const saved = saveVitalsLog();
  return Object.assign({}, rec, { _savedOk: saved, _droppedOldest: state.vitalsLog.length < next.length });
}

function deleteVitalEntry(id) {
  const removed = state.vitalsLog.filter(x => x.id === id);
  state.vitalsLog = state.vitalsLog.filter(x => x.id !== id);
  saveVitalsLog();
  showUndoToast("Đã xóa bản ghi chỉ số", () => {
    state.vitalsLog = [...state.vitalsLog, ...removed].sort((a, b) => b.ts - a.ts);
    saveVitalsLog();
  });
}

function classifyHomeBp(sys, dia) {
  if (sys >= 180 || dia >= 120) {
    return { label: "Cảnh báo đỏ (≥180/120) — Gọi 115 / Khám ngay", badge: "badge-grade-c", red: true };
  }
  if (sys >= 135 || dia >= 85) {
    return { label: "Cao tại nhà (≥135/85 mmHg — theo dõi & hỏi bác sĩ)", badge: "badge-grade-b", red: false };
  }
  if (sys < 90 || dia < 60) {
    return { label: "Thấp (<90/60 mmHg — lưu ý nếu chóng mặt)", badge: "badge-grade-b", red: false };
  }
  return { label: "Mục tiêu ổn định tại nhà (<135/85 mmHg)", badge: "badge-grade-a", red: false };
}

function classifyGlucose(mmol, timing) {
  const mgdl = Math.round(mmol * 18);
  if (mmol < 3.9) {
    return { label: `Hạ đường huyết (<3,9 mmol/L · ${mgdl} mg/dL) — xử trí ngay`, badge: "badge-grade-c", red: true };
  }
  if (mmol >= 16.7) {
    return { label: `Tăng đường huyết rất cao (≥16,7 mmol/L · ${mgdl} mg/dL) — cảnh giác DKA/HHS, khám cấp cứu ngay`, badge: "badge-grade-c", red: true };
  }
  if (timing === "postmeal") {
    if (mmol >= 11.1) return { label: `Cao sau ăn 2h (≥11,1 mmol/L · ${mgdl} mg/dL)`, badge: "badge-grade-c", red: false };
    if (mmol >= 7.8) return { label: `Ngưỡng cần theo dõi (${mgdl} mg/dL)`, badge: "badge-grade-b", red: false };
    return { label: `Ổn định sau ăn 2h (<7,8 mmol/L · ${mgdl} mg/dL)`, badge: "badge-grade-a", red: false };
  }
  if (mmol >= 7.0) return { label: `Cao lúc đói (≥7,0 mmol/L · ${mgdl} mg/dL)`, badge: "badge-grade-c", red: false };
  if (mmol >= 5.6) return { label: `Tiền đái tháo đường / cận cao (${mgdl} mg/dL)`, badge: "badge-grade-b", red: false };
  return { label: `Bình thường lúc đói (<5,6 mmol/L · ${mgdl} mg/dL)`, badge: "badge-grade-a", red: false };
}

function formatVitalShortDate(ts) {
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return "";
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function formatVitalDateTime(ts) {
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return "";
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

function renderVitalsSvgChart(type, entries) {
  const list = entries.slice(0, 14).reverse(); // tối đa 14 lần gần nhất theo thứ tự thời gian
  if (list.length < 2) {
    return `<p class="history-count-text" style="text-align:center;padding:16px 8px;">Thêm ít nhất <strong>2 lần đo</strong> để vẽ biểu đồ xu hướng.</p>`;
  }

  const W = 320, H = 136, padL = 34, padR = 12, padT = 14, padB = 24;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const xAt = i => padL + (list.length === 1 ? plotW / 2 : (i / (list.length - 1)) * plotW);

  let vals = [];
  let refLine = null;
  if (type === "bp") {
    vals = list.flatMap(e => [e.sys, e.dia]).concat([135, 85]);
    refLine = { yVal: 135, label: "135" };
  } else if (type === "glucose") {
    vals = list.map(e => e.val).concat([5.6, 7.0]);
    refLine = { yVal: 7.0, label: "7.0" };
  } else {
    vals = list.map(e => e.val);
  }

  let minV = Math.min(...vals);
  let maxV = Math.max(...vals);
  if (maxV - minV < 1) { maxV += 1; minV = Math.max(0, minV - 1); }
  const margin = (maxV - minV) * 0.12;
  minV = Math.max(0, minV - margin);
  maxV = maxV + margin;

  const yAt = v => padT + plotH - ((v - minV) / (maxV - minV)) * plotH;

  const refSvg = refLine
    ? `<line x1="${padL}" y1="${yAt(refLine.yVal).toFixed(1)}" x2="${W - padR}" y2="${yAt(refLine.yVal).toFixed(1)}" stroke="var(--amber)" stroke-dasharray="4 3" stroke-width="1" opacity="0.75"></line>
       <text x="${padL - 4}" y="${(yAt(refLine.yVal) + 3).toFixed(1)}" text-anchor="end" font-size="9" fill="var(--amber)">${refLine.label}</text>`
    : "";

  let seriesSvg = "";
  if (type === "bp") {
    const sysPts = list.map((e, i) => `${xAt(i).toFixed(1)},${yAt(e.sys).toFixed(1)}`).join(" ");
    const diaPts = list.map((e, i) => `${xAt(i).toFixed(1)},${yAt(e.dia).toFixed(1)}`).join(" ");
    seriesSvg = `
      <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="${sysPts}"></polyline>
      <polyline fill="none" stroke="var(--text-secondary)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 2" points="${diaPts}"></polyline>
      ${list.map((e, i) => `
        <circle cx="${xAt(i).toFixed(1)}" cy="${yAt(e.sys).toFixed(1)}" r="3.2" fill="var(--accent)"></circle>
        <circle cx="${xAt(i).toFixed(1)}" cy="${yAt(e.dia).toFixed(1)}" r="2.6" fill="var(--text-secondary)"></circle>
      `).join("")}
    `;
  } else {
    const pts = list.map((e, i) => `${xAt(i).toFixed(1)},${yAt(e.val).toFixed(1)}`).join(" ");
    seriesSvg = `
      <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="${pts}"></polyline>
      ${list.map((e, i) => `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(e.val).toFixed(1)}" r="3.2" fill="var(--accent)"></circle>`).join("")}
    `;
  }

  const firstLbl = formatVitalShortDate(list[0].ts);
  const lastLbl = formatVitalShortDate(list[list.length - 1].ts);

  return `
    <div class="vitals-chart-wrap">
      <svg viewBox="0 0 ${W} ${H}" class="vitals-svg" role="img" aria-label="Biểu đồ xu hướng chỉ số sức khỏe">
        <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="var(--border-hairline)" stroke-width="1"></line>
        <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--border-hairline)" stroke-width="1"></line>
        <text x="${padL - 4}" y="${padT + 4}" text-anchor="end" font-size="9" fill="var(--text-tertiary)">${Math.round(maxV)}</text>
        <text x="${padL - 4}" y="${H - padB}" text-anchor="end" font-size="9" fill="var(--text-tertiary)">${Math.round(minV)}</text>
        ${refSvg}
        ${seriesSvg}
        <text x="${padL}" y="${H - 6}" text-anchor="start" font-size="9.5" fill="var(--text-tertiary)">${escapeHtml(firstLbl)}</text>
        <text x="${W - padR}" y="${H - 6}" text-anchor="end" font-size="9.5" fill="var(--text-tertiary)">${escapeHtml(lastLbl)}</text>
      </svg>
      ${type === "bp" ? `<div class="vitals-legend"><span><i style="background:var(--accent)"></i> Tâm thu</span><span><i style="background:var(--text-secondary)"></i> Tâm trương</span><span><i style="background:var(--amber)"></i> Ngưỡng 135</span></div>` : ""}
    </div>
  `;
}

function buildVitalsSummaryText(type) {
  const entries = (state.vitalsLog || []).filter(x => x.type === type).slice(0, 14);
  if (!entries.length) return "Chưa có dữ liệu chỉ số.";
  const title = type === "bp" ? "NHẬT KÝ HUYẾT ÁP TẠI NHÀ" : type === "glucose" ? "NHẬT KÝ ĐƯỜNG HUYẾT" : "NHẬT KÝ CÂN NẶNG";
  const lines = [title];
  entries.forEach(e => {
    const dt = formatVitalDateTime(e.ts);
    if (type === "bp") lines.push(`- ${dt}: ${e.sys}/${e.dia} mmHg${e.pulse ? ` (mạch ${e.pulse})` : ""}`);
    else if (type === "glucose") lines.push(`- ${dt}: ${e.val} mmol/L (${Math.round(e.val * 18)} mg/dL, ${e.timing === "postmeal" ? "sau ăn 2h" : "lúc đói"})`);
    else lines.push(`- ${dt}: ${e.val} kg`);
  });
  return lines.join("\n");
}

function renderVitalsTrackerTool() {
  const vType = state.vitalType || "bp";
  const entries = (state.vitalsLog || []).filter(x => x.type === vType);
  const latest = entries[0];

  let formHtml = "";
  if (vType === "bp") {
    formHtml = `
      <div class="calc-grid">
        <label class="calc-field">
          <span>Tâm thu (mmHg)</span>
          <input id="vitalSys" type="number" inputmode="numeric" min="60" max="260" class="calc-input tabular" placeholder="vd: 125">
        </label>
        <label class="calc-field">
          <span>Tâm trương (mmHg)</span>
          <input id="vitalDia" type="number" inputmode="numeric" min="35" max="160" class="calc-input tabular" placeholder="vd: 80">
        </label>
        <label class="calc-field" style="grid-column:span 2;">
          <span>Nhịp tim (lần/phút — tùy chọn)</span>
          <input id="vitalPulse" type="number" inputmode="numeric" min="35" max="200" class="calc-input tabular" placeholder="vd: 72">
        </label>
      </div>
    `;
  } else if (vType === "glucose") {
    formHtml = `
      <div class="calc-grid">
        <label class="calc-field">
          <span>Đường huyết (mmol/L)</span>
          <input id="vitalGlucose" type="number" inputmode="decimal" min="1.5" max="35" step="0.1" class="calc-input tabular" placeholder="vd: 5.4">
        </label>
        <label class="calc-field">
          <span>Thời điểm đo</span>
          <select id="vitalTiming" class="calc-input">
            <option value="fasting">Lúc đói (≥8h)</option>
            <option value="postmeal">Sau ăn 2 giờ</option>
          </select>
        </label>
      </div>
    `;
  } else {
    formHtml = `
      <div class="calc-grid">
        <label class="calc-field" style="grid-column:span 2;">
          <span>Cân nặng (kg)</span>
          <input id="vitalWeight" type="number" inputmode="decimal" min="15" max="250" step="0.1" class="calc-input tabular" placeholder="vd: 60.0">
        </label>
      </div>
    `;
  }

  let latestBadgeHtml = "";
  if (latest) {
    if (vType === "bp") {
      const c = classifyHomeBp(latest.sys, latest.dia);
      latestBadgeHtml = `<div class="${c.red ? "red-flag-box" : "info-callout"}" style="margin:10px 0;"><p class="detail-p tabular" style="margin:0;"><strong>Mới nhất:</strong> ${latest.sys}/${latest.dia} mmHg — ${escapeHtml(c.label)}</p></div>`;
    } else if (vType === "glucose") {
      const c = classifyGlucose(latest.val, latest.timing);
      const gluGauge = typeof renderGlucoseGaugeSvg === "function" ? renderGlucoseGaugeSvg(latest.val, latest.timing) : "";
      latestBadgeHtml = `<div class="${c.red ? "red-flag-box" : "info-callout"}" style="margin:10px 0;"><p class="detail-p tabular" style="margin:0;"><strong>Mới nhất:</strong> ${latest.val} mmol/L — ${escapeHtml(c.label)}</p>${gluGauge}</div>`;
    } else {
      const h = state.profile && state.profile.saved ? state.profile.heightCm : 0;
      const bmiText = h ? ` (BMI ước tính ${(latest.val / ((h / 100) ** 2)).toFixed(1)} theo chiều cao ${h} cm)` : "";
      latestBadgeHtml = `<div class="info-callout" style="margin:10px 0;"><p class="detail-p tabular" style="margin:0;"><strong>Mới nhất:</strong> ${latest.val} kg${escapeHtml(bmiText)}</p></div>`;
    }
  }

  return `
    <div class="detail-block">
      <h2 class="detail-block-title">Nhật ký chỉ số cơ bản (lưu trên thiết bị)</h2>
      <div class="segmented" role="group" aria-label="Chọn loại chỉ số theo dõi" style="margin-bottom:12px;">
        <button type="button" class="segment-btn ${vType === "bp" ? "active" : ""}" data-vital-type="bp">Huyết áp</button>
        <button type="button" class="segment-btn ${vType === "glucose" ? "active" : ""}" data-vital-type="glucose">Đường huyết</button>
        <button type="button" class="segment-btn ${vType === "weight" ? "active" : ""}" data-vital-type="weight">Cân nặng</button>
      </div>
      ${formHtml}
      <div style="display:flex;gap:8px;margin-top:10px;">
        <button type="button" class="action-btn primary" id="addVitalBtn" style="flex:1;">+ Ghi chỉ số hôm nay</button>
        ${entries.length ? `<button type="button" class="action-btn" id="copyVitalsBtn">Sao chép</button>` : ""}
      </div>
      ${latestBadgeHtml}
      ${renderVitalsSvgChart(vType, entries)}
    </div>

    ${entries.length ? `
      <div class="section-header">
        <h3 class="section-title" style="font-size:15px;">Lịch sử đo gần đây</h3>
        <span class="section-count">${entries.length} lần</span>
      </div>
      <div class="ios-group">
        ${entries.slice(0, state.vitalsShown).map(e => {
          const valStr = vType === "bp"
            ? `${e.sys}/${e.dia} mmHg${e.pulse ? ` · Mạch ${e.pulse}` : ""}`
            : vType === "glucose"
              ? `${e.val} mmol/L (${Math.round(e.val * 18)} mg/dL · ${e.timing === "postmeal" ? "Sau ăn 2h" : "Lúc đói"})`
              : `${e.val} kg`;
          return `
            <div class="history-row-wrap">
              <div class="list-row history-row-main" style="cursor:default;">
                <div class="row-main">
                  <div class="row-title tabular">${escapeHtml(valStr)}</div>
                  <div class="row-meta-line"><span class="history-time">${escapeHtml(formatVitalDateTime(e.ts))}</span></div>
                </div>
              </div>
              <button type="button" class="history-remove-btn" data-delete-vital-id="${escapeHtml(e.id)}" aria-label="Xóa bản ghi">
                ${ICONS.closeSmall}
              </button>
            </div>
          `;
        }).join("")}
      </div>
      ${entries.length > state.vitalsShown ? `
        <button type="button" class="action-btn" id="showMoreVitalsBtn" style="width:100%;margin-top:10px;">Xem thêm (còn ${entries.length - state.vitalsShown} lần đo)</button>
      ` : ""}
    ` : ""}
  `;
}

// =========================================================================
// 3. PHIẾU MANG ĐI KHÁM BÁC SĨ (PRE-VISIT CHECKLIST)
// =========================================================================
const UNIVERSAL_DOCTOR_QS = [
  "Tôi cần làm thêm xét nghiệm hoặc chẩn đoán hình ảnh nào trước khi bắt đầu/đổi thuốc?",
  "Thuốc mới kê có tương tác với các thuốc hoặc thực phẩm bổ sung tôi đang dùng không?",
  "Dấu hiệu cảnh báo nào khiến tôi cần tái khám sớm hoặc đến cấp cứu ngay?"
];

function loadPrevisitDraft() {
  try {
    const raw = localStorage.getItem(PREVISIT_STORAGE_KEY);
    if (!raw) return { diseaseId: "", checkedSymptoms: [], customSymptoms: "", medsText: "", checkedQuestions: [], customQuestion: "" };
    const p = JSON.parse(raw);
    return {
      diseaseId: String((p && p.diseaseId) || ""),
      checkedSymptoms: Array.isArray(p && p.checkedSymptoms) ? p.checkedSymptoms : [],
      customSymptoms: String((p && p.customSymptoms) || ""),
      medsText: String((p && p.medsText) || ""),
      checkedQuestions: Array.isArray(p && p.checkedQuestions) ? p.checkedQuestions : [],
      customQuestion: String((p && p.customQuestion) || "")
    };
  } catch (e) {
    return { diseaseId: "", checkedSymptoms: [], customSymptoms: "", medsText: "", checkedQuestions: [], customQuestion: "" };
  }
}

function savePrevisitDraft() {
  return typeof safeStorageSet === "function"
    ? safeStorageSet(PREVISIT_STORAGE_KEY, JSON.stringify(state.previsit))
    : (() => { try { localStorage.setItem(PREVISIT_STORAGE_KEY, JSON.stringify(state.previsit)); return true; } catch (e) { return false; } })();
}

function openPrevisitFor(diseaseId) {
  const id = diseaseId || "";
  if (id && state.previsit.diseaseId !== id) {
    state.previsit.diseaseId = id;
    state.previsit.checkedSymptoms = [];
    const d = findDisease(id);
    const qs = d ? toStringArray(d.doctorQuestions) : [];
    state.previsit.checkedQuestions = qs.slice(0, 2);
    savePrevisitDraft();
  }
  openDetail("previsit", id || "general");
}

function buildPrevisitSummaryText() {
  const pv = state.previsit || loadPrevisitDraft();
  const d = pv.diseaseId ? findDisease(pv.diseaseId) : null;
  const p = state.profile || loadUserProfile();
  const lines = ["PHIẾU TÓM TẮT MANG ĐI KHÁM BÁC SĨ"];
  lines.push(`Ngày chuẩn bị: ${formatVitalDateTime(Date.now())}`);
  if (p.saved) {
    lines.push(`Hồ sơ: ${p.sex === "male" ? "Nam" : "Nữ"}, ${p.age} tuổi, ${p.heightCm} cm, ${p.weightKg} kg`);
  }
  if (d) {
    lines.push(`Vấn đề quan tâm: ${d.name} (${d.icd})`);
  }

  const latestBp = (state.vitalsLog || []).find(x => x.type === "bp");
  const latestGlu = (state.vitalsLog || []).find(x => x.type === "glucose");
  if (latestBp || latestGlu) {
    const vParts = [];
    if (latestBp) vParts.push(`HA gần nhất ${latestBp.sys}/${latestBp.dia} mmHg (${formatVitalShortDate(latestBp.ts)})`);
    if (latestGlu) vParts.push(`ĐH gần nhất ${latestGlu.val} mmol/L (${formatVitalShortDate(latestGlu.ts)})`);
    lines.push(`Chỉ số tự đo: ${vParts.join(" | ")}`);
  }

  const symList = [...(pv.checkedSymptoms || [])];
  if (pv.customSymptoms && pv.customSymptoms.trim()) symList.push(pv.customSymptoms.trim());
  lines.push("");
  lines.push("1. Triệu chứng đang gặp:");
  if (symList.length) symList.forEach(s => lines.push(`- ${s}`));
  else lines.push("- (Chưa ghi nhận triệu chứng cụ thể)");

  lines.push("");
  lines.push("2. Thuốc & thực phẩm bổ sung đang dùng:");
  lines.push(pv.medsText && pv.medsText.trim() ? pv.medsText.trim() : "- Không dùng / Chưa điền");

  const qList = [...(pv.checkedQuestions || [])];
  if (pv.customQuestion && pv.customQuestion.trim()) qList.push(pv.customQuestion.trim());
  lines.push("");
  lines.push("3. Câu hỏi muốn trao đổi với bác sĩ:");
  if (qList.length) qList.forEach((q, idx) => lines.push(`${idx + 1}. ${q}`));
  else lines.push("- (Chưa chọn câu hỏi)");

  return stripInlineBold(lines.join("\n"));
}

function renderPrevisitSheet(diseaseId) {
  const pv = state.previsit || loadPrevisitDraft();
  const activeDiseaseId = (diseaseId && diseaseId !== "general") ? diseaseId : pv.diseaseId;
  const d = activeDiseaseId ? findDisease(activeDiseaseId) : null;
  const p = state.profile || loadUserProfile();
  const latestBp = (state.vitalsLog || []).find(x => x.type === "bp");
  const latestGlu = (state.vitalsLog || []).find(x => x.type === "glucose");

  const symOptions = d ? toStringArray(d.symptoms) : [
    "Mệt mỏi kéo dài hoặc sụt cân không rõ nguyên nhân",
    "Đau đầu, chóng mặt hoặc choáng váng",
    "Khó thở, tức ngực hoặc hồi hộp đánh trống ngực",
    "Rối loạn tiêu hóa (đau bụng, ợ nóng, buồn nôn, tiêu chảy)",
    "Khó ngủ, ngủ chập chờn hoặc đau nhức cơ xương khớp"
  ];
  const baseQOptions = [...(d ? toStringArray(d.doctorQuestions) : []), ...UNIVERSAL_DOCTOR_QS];
  const extraCheckedQs = (pv.checkedQuestions || []).filter(q => !baseQOptions.includes(q));
  const qOptions = [...extraCheckedQs, ...baseQOptions];

  return `
    <div class="detail-block">
      <h2 class="detail-heading" style="margin-top:0;">Phiếu mang đi khám bác sĩ</h2>
      <p class="detail-p" style="margin:4px 0 0;">Tích chọn triệu chứng, điền thuốc đang uống và câu hỏi quan trọng để sao chép hoặc in mang vào phòng khám.</p>
      ${d ? `<div class="row-meta-line" style="margin-top:10px;"><span class="badge badge-grade-a">Bệnh lý: ${escapeHtml(d.name)}</span></div>` : ""}
      ${(p.saved || latestBp || latestGlu) ? `
        <div class="synonym-hint" style="margin-top:10px;margin-bottom:0;">
          ${p.saved ? `<strong>Hồ sơ:</strong> ${p.sex === "male" ? "Nam" : "Nữ"}, ${escapeHtml(p.age)} tuổi (${escapeHtml(p.heightCm)} cm · ${escapeHtml(p.weightKg)} kg)` : ""}
          ${latestBp ? `<br><strong>HA gần nhất:</strong> ${latestBp.sys}/${latestBp.dia} mmHg (${formatVitalShortDate(latestBp.ts)})` : ""}
          ${latestGlu ? ` · <strong>ĐH:</strong> ${latestGlu.val} mmol/L` : ""}
        </div>
      ` : ""}
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">1. Triệu chứng đang gặp</h3>
      <div class="previsit-checklist">
        ${symOptions.map((sym, idx) => {
          const checked = pv.checkedSymptoms.includes(sym);
          return `
            <label class="previsit-check-item">
              <input type="checkbox" data-pv-symptom-idx="${idx}" data-pv-val="${escapeHtml(sym)}" ${checked ? "checked" : ""}>
              <span>${escapeHtml(sym)}</span>
            </label>
          `;
        }).join("")}
      </div>
      <textarea id="pvCustomSymptoms" class="calc-input" rows="2" placeholder="Ghi thêm triệu chứng khác, thời gian khởi phát (ví dụ: đau âm ỉ 3 ngày nay)..." style="width:100%;margin-top:8px;">${escapeHtml(pv.customSymptoms)}</textarea>
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">2. Thuốc &amp; Thực phẩm bổ sung đang dùng</h3>
      <textarea id="pvMedsText" class="calc-input" rows="3" placeholder="Liệt kê thuốc kê đơn, thuốc không kê đơn (OTC), vitamin/thảo dược và liều đang uống..." style="width:100%;">${escapeHtml(pv.medsText)}</textarea>
    </div>

    <div class="detail-block">
      <h3 class="detail-block-title">3. Câu hỏi muốn hỏi bác sĩ</h3>
      <div class="previsit-checklist">
        ${qOptions.map((q, idx) => {
          const checked = pv.checkedQuestions.includes(q);
          return `
            <label class="previsit-check-item">
              <input type="checkbox" data-pv-question-idx="${idx}" data-pv-val="${escapeHtml(q)}" ${checked ? "checked" : ""}>
              <span>${escapeHtml(q)}</span>
            </label>
          `;
        }).join("")}
      </div>
      <input id="pvCustomQuestion" type="text" class="calc-input" placeholder="Thêm câu hỏi riêng của bạn..." value="${escapeHtml(pv.customQuestion)}" style="width:100%;margin-top:8px;">
    </div>

    <div class="detail-block" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
      <button type="button" class="action-btn primary" id="copyPrevisitBtn">Sao chép phiếu</button>
      <button type="button" class="action-btn" id="printPrevisitBtn">In / Lưu PDF</button>
      <button type="button" class="action-btn" id="resetPrevisitBtn" style="grid-column:span 2;color:var(--red);">Làm mới phiếu đi khám</button>
    </div>
  `;
}

function resetPrevisitDraft() {
  const previous = state.previsit;
  state.previsit = { diseaseId: "", checkedSymptoms: [], customSymptoms: "", medsText: "", checkedQuestions: [], customQuestion: "" };
  savePrevisitDraft();
  showUndoToast("Đã làm mới phiếu đi khám", () => {
    state.previsit = previous;
    savePrevisitDraft();
  });
}

function buildPrevisitPrintHtml() {
  const pv = state.previsit || loadPrevisitDraft();
  const d = pv.diseaseId ? findDisease(pv.diseaseId) : null;
  const p = state.profile || loadUserProfile();
  const bpEntries = (state.vitalsLog || []).filter(x => x.type === "bp").slice(0, 14);
  const gluEntries = (state.vitalsLog || []).filter(x => x.type === "glucose").slice(0, 10);

  let bpSummary = "Chưa ghi nhận";
  if (bpEntries.length) {
    const avgSys = Math.round(bpEntries.reduce((a, b) => a + b.sys, 0) / bpEntries.length);
    const avgDia = Math.round(bpEntries.reduce((a, b) => a + b.dia, 0) / bpEntries.length);
    const latest = bpEntries[0];
    bpSummary = `Gần nhất ${latest.sys}/${latest.dia} mmHg (${formatVitalShortDate(latest.ts)}) · TB ${bpEntries.length} lần: ${avgSys}/${avgDia} mmHg`;
  }
  let gluSummary = "Chưa ghi nhận";
  if (gluEntries.length) {
    const latestG = gluEntries[0];
    gluSummary = `Gần nhất ${latestG.val} mmol/L (${Math.round(latestG.val * 18)} mg/dL, ${latestG.timing === "postmeal" ? "sau ăn 2h" : "lúc đói"}, ${formatVitalShortDate(latestG.ts)})`;
  }

  const symList = [...(pv.checkedSymptoms || [])];
  if (pv.customSymptoms && pv.customSymptoms.trim()) symList.push(pv.customSymptoms.trim());
  const qList = [...(pv.checkedQuestions || [])];
  if (pv.customQuestion && pv.customQuestion.trim()) qList.push(pv.customQuestion.trim());
  const meds = pv.medsText && pv.medsText.trim() ? pv.medsText.trim() : "Không dùng / Chưa ghi nhận";

  return `
    <div class="print-doc-header">
      <h1 class="print-doc-title">PHIẾU TÓM TẮT MANG ĐI KHÁM BÁC SĨ</h1>
      <p class="print-doc-meta">Y Khoa Thực Chứng · Chuẩn bị lúc ${escapeHtml(formatVitalDateTime(Date.now()))}${d ? ` · Quan tâm: ${escapeHtml(d.name)} (${escapeHtml(d.icd)})` : ""}</p>
    </div>
    <div class="print-grid">
      <div><strong>Hồ sơ cơ bản:</strong> ${p.saved ? `${p.sex === "male" ? "Nam" : "Nữ"}, ${escapeHtml(p.age)} tuổi · ${escapeHtml(p.heightCm)} cm · ${escapeHtml(p.weightKg)} kg` : "Chưa thiết lập"}</div>
      <div><strong>Huyết áp tự đo:</strong> ${escapeHtml(bpSummary)}</div>
      <div style="grid-column:span 2;"><strong>Đường huyết tự đo:</strong> ${escapeHtml(gluSummary)}</div>
    </div>
    <div class="print-section">
      <h3>1. Triệu chứng đang gặp</h3>
      ${symList.length ? `<ul>${symList.map(s => `<li>${escapeHtml(stripInlineBold(s))}</li>`).join("")}</ul>` : `<p style="margin:0;">Chưa ghi nhận triệu chứng cụ thể.</p>`}
    </div>
    <div class="print-section">
      <h3>2. Thuốc &amp; Thực phẩm bổ sung đang dùng</h3>
      <p style="margin:0;white-space:pre-line;">${escapeHtml(meds)}</p>
    </div>
    <div class="print-section">
      <h3>3. Câu hỏi muốn trao đổi với bác sĩ</h3>
      ${qList.length ? `<ol>${qList.map(q => `<li>${escapeHtml(stripInlineBold(q))}</li>`).join("")}</ol>` : `<p style="margin:0;">Chưa chọn câu hỏi.</p>`}
    </div>
    <div class="print-footer">
      Tài liệu do người bệnh tự ghi nhận tại nhà bằng ứng dụng Y Khoa Thực Chứng (v${typeof APP_CLIENT_VERSION !== "undefined" ? APP_CLIENT_VERSION : "5.0.0"}) nhằm hỗ trợ trao đổi với bác sĩ, không thay thế hồ sơ bệnh án hay chẩn đoán chuyên khoa.
    </div>
  `;
}


// =========================================================================
// 4. TỦ THUỐC GIA ĐÌNH & NHẮC HẠN DÙNG (LOCAL-FIRST — v3.0.0)
// =========================================================================
const MED_CABINET_STORAGE_KEY = "ykhoa_thuc_chung_medcabinet_v1";

function loadMedCabinet() {
  try {
    const raw = localStorage.getItem(MED_CABINET_STORAGE_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr.filter(x => x && typeof x.name === "string" && x.name.trim()).slice(0, 60);
  } catch (e) { return []; }
}

function saveMedCabinet() {
  return typeof safeStorageSet === "function"
    ? safeStorageSet(MED_CABINET_STORAGE_KEY, JSON.stringify(state.medCabinet || []))
    : (() => { try { localStorage.setItem(MED_CABINET_STORAGE_KEY, JSON.stringify(state.medCabinet || [])); return true; } catch (e) { return false; } })();
}

function addMedCabinetItem(name, note, expiryDate) {
  const cleanName = String(name || "").trim();
  if (!cleanName) return false;
  if (!Array.isArray(state.medCabinet)) state.medCabinet = [];
  state.medCabinet.unshift({
    id: `m_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name: cleanName,
    note: String(note || "").trim(),
    expiryDate: String(expiryDate || "").trim()
  });
  saveMedCabinet();
  return true;
}

function deleteMedCabinetItem(id) {
  const index = (state.medCabinet || []).findIndex(x => x.id === id);
  if (index < 0) return;
  const [removed] = state.medCabinet.splice(index, 1);
  saveMedCabinet();
  showUndoToast("Đã xóa thuốc khỏi Tủ thuốc gia đình", () => {
    state.medCabinet.splice(index, 0, removed);
    saveMedCabinet();
  });
}

function getExpiryStatus(expiryDate) {
  if (!expiryDate) return { cls: "badge-neutral", label: "Chưa ghi HSD", urgent: false };
  const exp = new Date(expiryDate + "T23:59:59");
  if (Number.isNaN(exp.getTime())) return { cls: "badge-neutral", label: expiryDate, urgent: false };
  const now = Date.now();
  if (exp.getTime() < now) {
    const overdue = Math.max(1, Math.ceil((now - exp.getTime()) / 86400000));
    return { cls: "badge-red", label: `Đã hết hạn (${overdue} ngày)`, urgent: true };
  }
  const days = Math.ceil((exp.getTime() - now) / 86400000);
  if (days <= 30) return { cls: "badge-grade-b", label: `Sắp hết hạn (còn ${days} ngày)`, urgent: true };
  return { cls: "badge-grade-a", label: `HSD: ${expiryDate} (còn ${days} ngày)`, urgent: false };
}

function renderMedCabinetSection() {
  const items = state.medCabinet || [];
  const warningCount = items.filter(x => getExpiryStatus(x.expiryDate).urgent).length;
  return `
    <div class="section-header" style="margin-top:22px;">
      <h2 class="section-title">Tủ thuốc gia đình &amp; Hạn dùng</h2>
      <span class="section-count">${items.length} món${warningCount ? ` · ${warningCount} cảnh báo` : ""}</span>
    </div>
    <div class="calc-block" style="margin-top:0;">
      <p class="calc-desc" style="margin-bottom:10px;">Lưu thuốc thiết yếu sẵn có tại nhà kèm ngày hết hạn; ứng dụng tự gắn cảnh báo vàng khi còn &lt;30 ngày và đỏ khi đã quá hạn.</p>
      <div class="chip-scroller" style="margin-bottom:10px;" aria-label="Gợi ý nhanh tủ thuốc gia đình">
        <button type="button" class="chip-btn" data-preset-med="Oresol 245 mOsm/L (gói pha 200ml)">+ Oresol WHO</button>
        <button type="button" class="chip-btn" data-preset-med="Paracetamol đơn chất (Hạ sốt)">+ Paracetamol</button>
        <button type="button" class="chip-btn" data-preset-med="Nước muối sinh lý 0,9% (NaCl)">+ Nước muối 0,9%</button>
        <button type="button" class="chip-btn" data-preset-med="Nhiệt kế điện tử &amp; Băng gạc vô trùng">+ Nhiệt kế / Gạc</button>
      </div>
      <div class="calc-grid">
        <label class="calc-field" style="grid-column:span 2;">
          <span>Tên thuốc / Vật tư y tế</span>
          <input id="medNameInput" type="text" class="calc-input" placeholder="Ví dụ: Paracetamol 500mg, Oresol, Thuốc huyết áp...">
        </label>
        <label class="calc-field">
          <span>Hạn sử dụng (HSD)</span>
          <input id="medExpiryInput" type="date" class="calc-input tabular">
        </label>
        <label class="calc-field">
          <span>Ghi chú / Liều</span>
          <input id="medNoteInput" type="text" class="calc-input" placeholder="Ví dụ: 1 viên khi sốt">
        </label>
      </div>
      <button type="button" class="action-btn primary" id="addMedCabinetBtn" style="width:100%;margin-top:10px;">+ Thêm vào Tủ thuốc gia đình</button>

      ${items.length ? `
        <div class="med-card-list" style="margin-top:12px;">
          ${items.map(item => {
            const st = getExpiryStatus(item.expiryDate);
            return `
              <div class="med-card">
                <div style="flex:1;min-width:0;">
                  <div class="row-title">${escapeHtml(item.name)}</div>
                  ${item.note ? `<div class="row-sub">${escapeHtml(item.note)}</div>` : ""}
                  <div class="row-meta-line" style="margin-top:4px;">
                    <span class="badge ${st.cls} tabular">${escapeHtml(st.label)}</span>
                  </div>
                </div>
                <button type="button" class="history-remove-btn" data-delete-med-id="${escapeHtml(item.id)}" aria-label="Xóa khỏi tủ thuốc">
                  ${ICONS.closeSmall}
                </button>
              </div>
            `;
          }).join("")}
        </div>
      ` : `<p class="history-count-text" style="margin:10px 0 0;text-align:center;">Chưa có thuốc nào trong tủ thuốc gia đình.</p>`}
    </div>
  `;
}
