// ============================================================================
// TRÌNH ĐỌC & ĐỐI CHIẾU NHANH PHIẾU XÉT NGHIỆM TỔNG QUÁT (v4.0.5)
// 100% xử lý cục bộ trên trình duyệt — không gửi dữ liệu ra máy chủ ngoài.
// Nguồn chuẩn: ADA Standards of Care (2026), ESC/EAS Focused Update (2025),
// KDIGO CKD Guideline (2024), AASLD/EASL (2024), ACR Gout (2020), ATA,
// WHO (ferritin, 2020), Endocrine Society (2024), Viện Dinh dưỡng Quốc gia VN (2026) & Bộ Y tế VN.
// ============================================================================


const LAB_HISTORY_STORAGE_KEY = "ykhoa_thuc_chung_lab_history_v1";
const MAX_LAB_HISTORY = 20;

function getTodayLabDateStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function sanitizeLabHistoryEntry(raw) {
  if (!raw || typeof raw !== "object" || !raw.values || typeof raw.values !== "object") return null;
  const ts = Number.isFinite(Number(raw.ts)) ? Number(raw.ts) : Date.now();
  const dateStr = typeof raw.dateStr === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.dateStr)
    ? raw.dateStr
    : new Date(ts).toISOString().slice(0, 10);
  const cleanValues = {};
  Object.keys(raw.values).forEach(k => {
    const v = raw.values[k];
    if (v !== null && v !== undefined && String(v).trim() !== "") {
      cleanValues[k] = String(v).trim().slice(0, 20);
    }
  });
  if (Object.keys(cleanValues).length === 0) return null;
  // Phiếu lưu từ bản cũ không có "units": khi đó mọi giá trị theo chung raw.unitSystem
  const cleanUnits = {};
  const cleanConfirmed = {};
  LAB_DUAL_UNIT_KEYS.forEach(k => {
    const u = raw.units && typeof raw.units === "object" ? raw.units[k] : "";
    cleanUnits[k] = u === "si" || u === "conv" ? u : (raw.unitSystem === "conv" ? "conv" : "si");
    const confirmed = raw.unitConfirmed && typeof raw.unitConfirmed === "object" ? raw.unitConfirmed[k] : "";
    if (typeof confirmed === "string" && confirmed) cleanConfirmed[k] = confirmed.slice(0, 30);
  });
  const cleanSi = {};
  if (raw.siValues && typeof raw.siValues === "object") {
    Object.keys(raw.siValues).forEach(k => {
      const n = Number(raw.siValues[k]);
      if (Number.isFinite(n)) cleanSi[k] = Math.round(n * 1000) / 1000;
    });
  }
  return {
    id: typeof raw.id === "string" && raw.id.trim() ? raw.id.trim() : `lh_${ts}_${Math.random().toString(36).slice(2, 6)}`,
    ts,
    dateStr,
    label: String(raw.label || "").trim().slice(0, 80),
    sex: raw.sex === "male" ? "male" : "female",
    age: String(raw.age || "").slice(0, 5),
    fasting: raw.fasting !== false,
    pregnancy: ["none", "t1", "t23"].includes(raw.pregnancy) ? raw.pregnancy : "none",
    units: cleanUnits,
    unitConfirmed: cleanConfirmed,
    values: cleanValues,
    siValues: cleanSi,
    enteredCount: Math.max(0, Math.round(Number(raw.enteredCount) || Object.keys(cleanValues).length)),
    criticalCount: Math.max(0, Math.round(Number(raw.criticalCount) || 0)),
    abnormalCount: Math.max(0, Math.round(Number(raw.abnormalCount) || 0)),
    summaryText: String(raw.summaryText || "").slice(0, 160)
  };
}

function loadLabHistory() {
  try {
    const raw = localStorage.getItem(LAB_HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr
      .map(sanitizeLabHistoryEntry)
      .filter(Boolean)
      .sort((a, b) => (b.dateStr || "").localeCompare(a.dateStr || "") || b.ts - a.ts)
      .slice(0, MAX_LAB_HISTORY);
  } catch (e) {
    return [];
  }
}

let _lastLabHistorySaveOk = true;
function saveLabHistory(list) {
  const clean = (Array.isArray(list) ? list : [])
    .map(sanitizeLabHistoryEntry)
    .filter(Boolean)
    .sort((a, b) => (b.dateStr || "").localeCompare(a.dateStr || "") || b.ts - a.ts)
    .slice(0, MAX_LAB_HISTORY);
  state.labHistory = clean;
  _lastLabHistorySaveOk = typeof safeStorageSet === "function"
    ? safeStorageSet(LAB_HISTORY_STORAGE_KEY, JSON.stringify(clean))
    : (() => { try { localStorage.setItem(LAB_HISTORY_STORAGE_KEY, JSON.stringify(clean)); return true; } catch (e) { return false; } })();
  return clean;
}

function getLabHistoryList() {
  if (!Array.isArray(state.labHistory)) {
    state.labHistory = loadLabHistory();
  }
  return state.labHistory;
}

const LAB_INTERP_FIELDS = [
  {
    groupId: "glucose",
    groupTitle: "1. Đường huyết & Chuyển hóa",
    openDefault: true,
    items: [
      { key: "glucose", label: "Glucose máu", labId: "lab-glucose", siUnit: "mmol/L", convUnit: "mg/dL", toSi: v => v / 18.016, fromSi: v => v * 18.016, step: "0.1", placeholderSi: "vd: 5.2", placeholderConv: "vd: 94" },
      { key: "hba1c", label: "HbA1c", labId: "lab-hba1c", siUnit: "%", convUnit: "mmol/mol", toSi: v => (v + 23.5) / 10.929, fromSi: v => 10.929 * v - 23.5, step: "0.1", placeholderSi: "vd: 5.5", placeholderConv: "vd: 37" }
    ]
  },
  {
    groupId: "lipids",
    groupTitle: "2. Bộ mỡ máu (tự tính Non-HDL-C)",
    openDefault: true,
    items: [
      { key: "tc", label: "Cholesterol TP (TC)", labId: "lab-cholesterol", siUnit: "mmol/L", convUnit: "mg/dL", toSi: v => v / 38.67, fromSi: v => v * 38.67, step: "0.1", placeholderSi: "vd: 4.8", placeholderConv: "vd: 185" },
      { key: "ldl", label: "LDL-Cholesterol", labId: "lab-ldl", siUnit: "mmol/L", convUnit: "mg/dL", toSi: v => v / 38.67, fromSi: v => v * 38.67, step: "0.1", placeholderSi: "vd: 2.5", placeholderConv: "vd: 97" },
      { key: "hdl", label: "HDL-Cholesterol", labId: "lab-hdl", siUnit: "mmol/L", convUnit: "mg/dL", toSi: v => v / 38.67, fromSi: v => v * 38.67, step: "0.1", placeholderSi: "vd: 1.4", placeholderConv: "vd: 54" },
      { key: "tg", label: "Triglyceride", labId: "lab-triglyceride", siUnit: "mmol/L", convUnit: "mg/dL", toSi: v => v / 88.57, fromSi: v => v * 88.57, step: "0.1", placeholderSi: "vd: 1.5", placeholderConv: "vd: 133" }
    ]
  },
  {
    groupId: "kidney",
    groupTitle: "3. Chức năng thận (tự tính eGFR CKD-EPI 2021 & KDIGO)",
    openDefault: true,
    items: [
      { key: "creatinine", label: "Creatinine máu", labId: "lab-creatinine", siUnit: "µmol/L", convUnit: "mg/dL", toSi: v => v * 88.4, fromSi: v => v / 88.4, step: "0.1", placeholderSi: "vd: 78", placeholderConv: "vd: 0.88" },
      { key: "uacr", label: "uACR (Albumin/Creatinine niệu)", labId: "lab-uacr", siUnit: "mg/g", convUnit: "mg/mmol", toSi: v => v * 8.84, fromSi: v => v / 8.84, step: "0.1", placeholderSi: "vd: 12", placeholderConv: "vd: 1.4" }
    ]
  },
  {
    groupId: "liver",
    groupTitle: "4. Men gan – Mật (tự tính tỷ số AST/ALT)",
    openDefault: false,
    items: [
      { key: "ast", label: "AST (SGOT)", labId: "lab-ast", siUnit: "U/L", convUnit: "U/L", toSi: v => v, fromSi: v => v, step: "1", placeholderSi: "vd: 24", placeholderConv: "vd: 24" },
      { key: "alt", label: "ALT (SGPT)", labId: "lab-alt", siUnit: "U/L", convUnit: "U/L", toSi: v => v, fromSi: v => v, step: "1", placeholderSi: "vd: 26", placeholderConv: "vd: 26" },
      { key: "ggt", label: "GGT", labId: "lab-ggt", siUnit: "U/L", convUnit: "U/L", toSi: v => v, fromSi: v => v, step: "1", placeholderSi: "vd: 30", placeholderConv: "vd: 30" }
    ]
  },
  {
    groupId: "thyroid_micro",
    groupTitle: "5. Acid Uric, Tuyến giáp & Vi chất",
    openDefault: false,
    items: [
      { key: "uric", label: "Acid Uric máu", labId: "lab-uric-acid", siUnit: "µmol/L", convUnit: "mg/dL", toSi: v => v * 59.48, fromSi: v => v / 59.48, step: "0.1", placeholderSi: "vd: 340", placeholderConv: "vd: 5.7" },
      { key: "tsh", label: "TSH", labId: "lab-tsh", siUnit: "mIU/L", convUnit: "mIU/L", toSi: v => v, fromSi: v => v, step: "0.01", placeholderSi: "vd: 2.1", placeholderConv: "vd: 2.1" },
      { key: "ft4", label: "Free T4 (FT4)", labId: "lab-ft4", siUnit: "pmol/L", convUnit: "ng/dL", toSi: v => v * 12.87, fromSi: v => v / 12.87, step: "0.1", placeholderSi: "vd: 16.0", placeholderConv: "vd: 1.24" },
      { key: "ferritin", label: "Ferritin huyết thanh", labId: "lab-ferritin", siUnit: "ng/mL", convUnit: "ng/mL", toSi: v => v, fromSi: v => v, step: "1", placeholderSi: "vd: 65", placeholderConv: "vd: 65" },
      { key: "vitd", label: "Vitamin D 25-OH", labId: "lab-vitd-25oh", siUnit: "ng/mL", convUnit: "nmol/L", toSi: v => v / 2.496, fromSi: v => v * 2.496, step: "0.1", placeholderSi: "vd: 32", placeholderConv: "vd: 80" }
    ]
  }
];


const LAB_DUAL_UNIT_KEYS = LAB_INTERP_FIELDS
  .flatMap(g => g.items)
  .filter(item => item.siUnit !== item.convUnit)
  .map(item => item.key);

// Ngoài khoảng này: không đọc (chắc chắn gõ nhầm)
const LAB_PHYSIO_BOUNDS_SI = {
  glucose:    { min: 0.5,   max: 60,    allowZero: false },
  hba1c:      { min: 3.0,   max: 25,    allowZero: false },
  tc:         { min: 1.0,   max: 30,    allowZero: false },
  ldl:        { min: 0.2,   max: 25,    allowZero: false },
  hdl:        { min: 0.1,   max: 6,     allowZero: false },
  tg:         { min: 0.1,   max: 100,   allowZero: false },
  creatinine: { min: 18,    max: 2650,  allowZero: false },
  uacr:       { min: 0,     max: 20000, allowZero: true  },
  ast:        { min: 1,     max: 15000, allowZero: false },
  alt:        { min: 1,     max: 15000, allowZero: false },
  ggt:        { min: 1,     max: 10000, allowZero: false },
  uric:       { min: 30,    max: 2000,  allowZero: false },
  tsh:        { min: 0.001, max: 500,   allowZero: false },
  ft4:        { min: 1,     max: 150,   allowZero: false },
  ferritin:   { min: 1,     max: 50000, allowZero: false },
  vitd:       { min: 1,     max: 300,   allowZero: false }
};

// Khoảng hay gặp trên phiếu thật (kể cả khi bệnh nặng). Chỉ dùng để phát hiện nhầm đơn vị:
// số nằm NGOÀI khoảng này theo đơn vị đang chọn nhưng nằm TRONG khoảng này theo đơn vị kia thì phải hỏi lại.
// Không đặt cho uACR và Vitamin D vì hai đơn vị của chúng quá gần nhau để phân biệt.
const LAB_USUAL_RANGE_SI = {
  glucose:    { min: 2.0, max: 33.3 },
  hba1c:      { min: 4.0, max: 20 },
  tc:         { min: 1.5, max: 20 },
  ldl:        { min: 0.4, max: 15 },
  hdl:        { min: 0.3, max: 4 },
  tg:         { min: 0.3, max: 22.6 },
  creatinine: { min: 20,  max: 1800 },
  uric:       { min: 60,  max: 1200 },
  ft4:        { min: 5,   max: 80 }
};

// Đơn vị nhanh cho cả phiếu. HbA1c luôn mặc định % vì cả phòng xét nghiệm VN lẫn Mỹ đều trả %.
function buildLabUnitPreset(system) {
  const units = {};
  LAB_DUAL_UNIT_KEYS.forEach(k => { units[k] = system === "conv" && k !== "hba1c" ? "conv" : "si"; });
  return units;
}

function isLabConvUnit(ctx, key) {
  return LAB_DUAL_UNIT_KEYS.includes(key) && Boolean(ctx.units) && ctx.units[key] === "conv";
}

function getActiveLabPreset(ctx) {
  return ["si", "conv"].find(sys => {
    const preset = buildLabUnitPreset(sys);
    return LAB_DUAL_UNIT_KEYS.every(k => ctx.units[k] === preset[k]);
  }) || "";
}

// Dấu xác nhận "số này đúng đơn vị" chỉ có hiệu lực với đúng con số và đơn vị đó
function labConfirmToken(rawStr, isConv) {
  return `${String(rawStr).trim()}|${isConv ? "conv" : "si"}`;
}

function isWithin(range, value) {
  return Boolean(range) && value >= range.min && value <= range.max;
}

function looksLikeWrongLabUnit(item, raw, isConv) {
  if (item.siUnit === item.convUnit) return false;
  const usual = LAB_USUAL_RANGE_SI[item.key];
  const bounds = LAB_PHYSIO_BOUNDS_SI[item.key];
  const asTyped = isConv ? item.toSi(raw) : raw;
  const asOther = isConv ? raw : item.toSi(raw);
  if (usual && !isWithin(usual, asTyped) && isWithin(usual, asOther)) return true;
  return !isWithin(bounds, asTyped) && isWithin(bounds, asOther);
}

function getLabInterpState() {
  if (!state.labInterpreter) {
    const prof = state.profile && state.profile.saved ? state.profile : {};
    const adult = Number(prof.age) >= 18 && Number(prof.age) <= 100;
    state.labInterpreter = {
      sex: prof.sex === "male" || prof.sex === "female" ? prof.sex : "",
      age: adult ? String(prof.age) : "",
      fasting: true,
      pregnancy: typeof isProfilePregnant === "function" && isProfilePregnant() ? "unspecified" : "none", // "none" | "unspecified" | "t1" | "t23"
      units: buildLabUnitPreset("si"), // { [chỉ số]: "si" | "conv" }
      unitConfirmed: {},
      values: {},
      dateStr: getTodayLabDateStr(),
      noteLabel: "",
      compareId: ""
    };
  }
  return state.labInterpreter;
}

// Những thông tin bắt buộc trước khi đọc kết quả (ngưỡng phụ thuộc giới, tuổi, thai kỳ)
function getMissingLabContext(ctx) {
  const missing = [];
  const age = labNum(ctx.age);
  if (ctx.sex !== "male" && ctx.sex !== "female") missing.push("chọn giới tính");
  if (!Number.isFinite(age) || age < 18 || age > 100) missing.push("nhập tuổi (18–100)");
  if (ctx.sex === "female" && ctx.pregnancy === "unspecified") missing.push("chọn quý thai kỳ");
  return missing;
}

function labNum(raw, allowZero) {
  if (raw === null || raw === undefined || String(raw).trim() === "") return NaN;
  const n = Number(String(raw).trim().replace(",", "."));
  if (!Number.isFinite(n)) return NaN;
  return allowZero ? (n >= 0 ? n : NaN) : (n > 0 ? n : NaN);
}

function calcCkdEpi2021(scrMg, age, sex) {
  if (!Number.isFinite(scrMg) || scrMg < 0.2 || scrMg > 30 || !Number.isFinite(age) || age < 18 || age > 100) return null;
  const isFemale = sex === "female";
  const kappa = isFemale ? 0.7 : 0.9;
  const alpha = isFemale ? -0.241 : -0.302;
  const ratio = scrMg / kappa;
  const egfr = 142 * Math.pow(Math.min(ratio, 1), alpha) * Math.pow(Math.max(ratio, 1), -1.2) * Math.pow(0.9938, age) * (isFemale ? 1.012 : 1);
  return Math.round(egfr * 10) / 10;
}

function evaluateLabPanel(ctx) {
  const sex = ctx.sex === "male" ? "male" : "female";
  const age = labNum(ctx.age);
  const fasting = ctx.fasting !== false;
  const preg = sex === "female" ? (ctx.pregnancy || "none") : "none";
  const vals = ctx.values || {};
  const confirmed = ctx.unitConfirmed || {};

  // Build map of canonical SI values & collect invalid / out-of-range inputs
  const si = {};
  const metaMap = {};
  const invalidInputs = [];
  const suspectInputs = [];
  LAB_INTERP_FIELDS.forEach(g => {
    g.items.forEach(item => {
      metaMap[item.key] = item;
      const rawStr = vals[item.key];
      if (rawStr === null || rawStr === undefined || String(rawStr).trim() === "") return;
      const bounds = LAB_PHYSIO_BOUNDS_SI[item.key];
      const allowZero = Boolean(bounds && bounds.allowZero);
      const isConv = isLabConvUnit(ctx, item.key);
      const unitLabel = isConv ? item.convUnit : item.siUnit;
      const raw = labNum(rawStr, allowZero);
      if (!Number.isFinite(raw)) {
        invalidInputs.push({
          key: item.key,
          label: item.label,
          raw: String(rawStr).trim(),
          reason: allowZero
            ? `Giá trị phải là số không âm (đơn vị ${unitLabel}).`
            : `Giá trị phải lớn hơn 0 (đơn vị ${unitLabel}).`
        });
        return;
      }
      const siVal = isConv ? item.toSi(raw) : raw;
      if (looksLikeWrongLabUnit(item, raw, isConv) && confirmed[item.key] !== labConfirmToken(rawStr, isConv)) {
        suspectInputs.push({
          key: item.key,
          label: item.label,
          raw: String(rawStr).trim(),
          unit: unitLabel,
          otherUnit: isConv ? item.siUnit : item.convUnit,
          canKeep: isWithin(bounds, siVal)
        });
        return;
      }
      if (bounds && (siVal < bounds.min || siVal > bounds.max)) {
        const minDisp = isConv && item.siUnit !== item.convUnit ? Number(item.fromSi(bounds.min).toFixed(2)) : bounds.min;
        const maxDisp = isConv && item.siUnit !== item.convUnit ? Number(item.fromSi(bounds.max).toFixed(1)) : bounds.max;
        invalidInputs.push({
          key: item.key,
          label: item.label,
          raw: String(rawStr).trim(),
          reason: `Ngoài ngưỡng sinh lý (${minDisp}–${maxDisp} ${unitLabel}) — vui lòng kiểm tra lại số và đơn vị trên phiếu.`
        });
        return;
      }
      si[item.key] = siVal;
    });
  });

  const results = [];
  const criticals = [];
  const clusters = [];
  const questions = [];
  const diseaseIds = new Set();
  const labIds = new Set();

  function addItem(obj) {
    results.push(obj);
    if (obj.labId) labIds.add(obj.labId);
    (obj.diseases || []).forEach(id => diseaseIds.add(id));
    if (obj.status === "critical") criticals.push(obj);
  }

  function fmtVal(key, siVal) {
    const m = metaMap[key];
    if (!m) return String(siVal);
    const cmp = LAB_COMPARE_META[key];
    const decSi = cmp ? cmp.decSi : (m.step === "1" ? 0 : 2);
    const decConv = cmp ? cmp.decConv : 1;
    if (isLabConvUnit(ctx, key)) {
      const convVal = m.fromSi(siVal);
      return `${convVal.toFixed(decConv)} ${m.convUnit} (${siVal.toFixed(decSi)} ${m.siUnit})`;
    }
    return `${siVal.toFixed(decSi)} ${m.siUnit}`;
  }

  // --- 1. Glucose ---
  if (Number.isFinite(si.glucose)) {
    const g = si.glucose;
    let status = "normal", badge = "Bình thường", note = "";
    const dList = ["t2dm"];
    if (preg !== "none") dList.push("gestational-diabetes");

    if (g < 3.9) {
      status = "critical";
      badge = g < 3.0 ? "Hạ đường huyết nặng" : "Hạ đường huyết";
      note = "Đường huyết <3,9 mmol/L (<70 mg/dL). Nếu có run tay, vã mồ hôi, chóng mặt cần xử trí Quy tắc 15–15 ngay và báo bác sĩ.";
    } else if (g >= 16.7) {
      status = "critical";
      badge = "Tăng rất cao (Cảnh báo đỏ)";
      note = "Glucose ≥16,7 mmol/L (≥300 mg/dL) — cần khám/cấp cứu sớm, đặc biệt nếu kèm khát nhiều, nôn ói, đau bụng hoặc thở nhanh (cảnh giác nhiễm toan ceton DKA/HHS).";
    } else if (!fasting) {
      if (g >= 11.1) {
        status = "high"; badge = "Tăng cao (không nhịn đói)";
        note = "Đường huyết bất kỳ ≥11,1 mmol/L (≥200 mg/dL) đạt ngưỡng nghi Đái tháo đường nếu kèm triệu chứng khát/tiểu nhiều; cần làm lại Glucose đói hoặc HbA1c.";
      } else if (g >= 7.8) {
        status = "borderline"; badge = "Cần kiểm tra lúc đói";
        note = "Mẫu không nhịn đói ≥7,8 mmol/L; nên kiểm tra lại Glucose tĩnh mạch sau nhịn ăn ≥8 giờ.";
      } else {
        note = "Trong giới hạn chấp nhận được cho mẫu không nhịn đói (<7,8 mmol/L).";
      }
    } else if (preg !== "none") {
      if (g >= 7.0) {
        status = "high"; badge = "Nghi ĐTĐ rõ trong thai kỳ";
        note = "Glucose đói thai kỳ ≥7,0 mmol/L (≥126 mg/dL) gợi ý đái tháo đường rõ từ trước/trong thai kỳ — cần khám Sản – Nội tiết sớm (ADA 2026).";
      } else if (preg === "t1") {
        if (g >= 6.1) {
          status = "high"; badge = "Rối loạn đường huyết sớm thai kỳ (Quý 1)";
          note = "Theo ADA 2026, Glucose đói 6,1–6,9 mmol/L (110–125 mg/dL) trước tuần 15 gợi ý rối loạn đường huyết sớm thai kỳ; cần khám Sản – Nội tiết để tư vấn dinh dưỡng và theo dõi sát.";
        } else if (g >= 5.1) {
          status = "borderline"; badge = "Cận cao quý 1 (cần theo dõi)";
          note = "Glucose đói 5,1–6,0 mmol/L ở quý 1 chưa mặc định kết luận ĐTĐ thai kỳ như mốc tuần 24–28 (ADA 2026); nên tối ưu dinh dưỡng và thực hiện nghiệm pháp OGTT 75g chuẩn ở tuần 24–28.";
        } else {
          note = "Đạt ngưỡng Glucose đói bình thường trong quý 1 thai kỳ (<5,1 mmol/L).";
        }
      } else {
        if (g >= 5.1) {
          status = "high"; badge = "Đạt ngưỡng ĐTĐ thai kỳ (≥5,1 mmol/L)";
          note = "Theo ADA 2026 & Bộ Y tế VN (2024), Glucose đói ≥5,1 mmol/L (≥92 mg/dL) ở tuần 24–28 đạt tiêu chuẩn chẩn đoán Đái tháo đường thai kỳ (xác nhận theo quy trình OGTT 75g chuẩn).";
        } else {
          note = "Đạt ngưỡng Glucose đói bình thường trong thai kỳ (<5,1 mmol/L).";
        }
      }
    } else {
      if (g >= 7.0) {
        status = "high"; badge = "Ngưỡng Đái tháo đường";
        note = "Glucose đói ≥7,0 mmol/L (≥126 mg/dL). Theo ADA 2026, cần lặp lại xét nghiệm hoặc kết hợp HbA1c để xác nhận chẩn đoán nếu không có triệu chứng tăng đường huyết rõ.";
      } else if (g >= 5.6) {
        status = "borderline"; badge = "Tiền Đái tháo đường";
        note = "Tiền ĐTĐ theo ADA 2026 (5,6–6,9 mmol/L; WHO dùng 6,1–6,9 mmol/L). Can thiệp lối sống giúp đảo ngược nguy cơ tiến triển.";
      } else {
        note = "Đường huyết đói bình thường (<5,6 mmol/L theo ADA 2026).";
      }
    }
    addItem({ key: "glucose", label: fasting ? "Glucose đói" : "Glucose (không nhịn đói)", labId: "lab-glucose", valueDisplay: fmtVal("glucose", g), status, badge, note, source: "ADA Standards of Care (2026); WHO; Bộ Y tế VN (2024)", diseases: dList });
  }

  // --- 2. HbA1c ---
  if (Number.isFinite(si.hba1c)) {
    const a1c = si.hba1c;
    let status = "normal", badge = "Bình thường", note = "Đường huyết trung bình 2–3 tháng ổn định (<5,7%).";
    const a1cDiseases = preg !== "none" ? ["gestational-diabetes", "t2dm"] : ["t2dm"];
    if (a1c >= 9.0) {
      status = "critical"; badge = "Tăng rất cao (Cảnh báo đỏ)";
      note = "HbA1c ≥9,0% phản ánh đường huyết tăng cao kéo dài — cần khám Nội tiết sớm để đánh giá và điều chỉnh phác đồ.";
    } else if (a1c < 4.0) {
      status = "borderline"; badge = "Thấp bất thường (<4%)";
      note = "HbA1c dưới 4% hiếm gặp và không chứng tỏ đường huyết tốt: có thể do tan máu, mất máu, mới truyền máu hoặc bệnh gan làm kết quả thiếu tin cậy. Hãy kiểm tra lại số trên phiếu và hỏi bác sĩ.";
    } else if (preg !== "none") {
      if (a1c >= 6.5) {
        status = "high"; badge = "Nghi ĐTĐ rõ trong thai kỳ (≥6,5%)";
        note = "HbA1c ≥6,5% gợi ý đái tháo đường rõ trong thai kỳ — cần khám Sản – Nội tiết sớm. Lưu ý: mục tiêu HbA1c ở thai phụ đái tháo đường là <6,0% nếu đạt được an toàn không hạ đường huyết (ADA 2026).";
      } else if (a1c >= 5.9) {
        status = "borderline"; badge = "Cảnh báo nguy cơ sớm thai kỳ (5,9–6,4%)";
        note = "Theo ADA 2026, HbA1c 5,9–6,4% đầu thai kỳ làm tăng nguy cơ biến chứng thai kỳ; lưu ý HbA1c giảm sinh lý ở quý 2–3 nên KHÔNG dùng thay thế OGTT 75g để chẩn đoán ĐTĐ thai kỳ (mục tiêu điều trị <6,0%).";
      } else {
        note = "Trong giới hạn tham khảo thai kỳ (<5,9%). Lưu ý: HbA1c giảm sinh lý do tăng chu chuyển hồng cầu khi mang thai nên KHÔNG thay thế nghiệm pháp OGTT 75g ở tuần 24–28 (ADA 2026).";
      }
    } else if (a1c >= 6.5) {
      status = "high"; badge = "Ngưỡng Đái tháo đường";
      note = "HbA1c ≥6,5% đạt tiêu chuẩn chẩn đoán Đái tháo đường (ADA 2026). Nếu đang điều trị ĐTĐ, mục tiêu chung đa số người trưởng thành là <7,0%.";
    } else if (a1c >= 5.7) {
      status = "borderline"; badge = "Tiền Đái tháo đường";
      note = "HbA1c 5,7–6,4% thuộc vùng Tiền Đái tháo đường (ADA 2026); nên kiểm soát cân nặng, đĩa ăn GL thấp và tập ≥150 phút/tuần.";
    }
    addItem({ key: "hba1c", label: "HbA1c", labId: "lab-hba1c", valueDisplay: fmtVal("hba1c", a1c), status, badge, note, source: "ADA Standards of Care (2026); Bộ Y tế VN", diseases: a1cDiseases });
  }

  // --- 3. Lipids (TC, LDL, HDL, TG + auto Non-HDL) ---
  if (Number.isFinite(si.tc)) {
    const tc = si.tc;
    let status = "normal", badge = "Mong muốn", note = "Cholesterol toàn phần trong mức mong muốn (<5,2 mmol/L).";
    if (tc >= 7.5) {
      status = "critical"; badge = "Rất cao (Cảnh báo đỏ)";
      note = "Cholesterol TP ≥7,5 mmol/L — cần khám tim mạch sớm để tầm soát Tăng cholesterol máu gia đình (FH).";
    } else if (tc >= 6.2) {
      status = "high"; badge = "Cao";
      note = "Cholesterol TP ≥6,2 mmol/L (≥240 mg/dL); cần đánh giá kèm LDL-C và Non-HDL-C.";
    } else if (tc >= 5.2) {
      status = "borderline"; badge = "Giới hạn cao";
      note = "Cholesterol TP 5,2–6,1 mmol/L; nên giảm mỡ bão hòa và tăng chất xơ hòa tan.";
    }
    addItem({ key: "tc", label: "Cholesterol toàn phần", labId: "lab-cholesterol", valueDisplay: fmtVal("tc", tc), status, badge, note, source: "ESC/EAS (2025); Hội Tim mạch học VN", diseases: ["dyslipidemia"] });
  }

  if (Number.isFinite(si.ldl)) {
    const ldl = si.ldl;
    let status = "normal", badge = "Tối ưu (người khỏe)", note = "LDL-C <2,6 mmol/L (<100 mg/dL). Lưu ý: nếu có ĐTĐ/bệnh tim mạch, mục tiêu cần chặt hơn (<1,8 hoặc <1,4 mmol/L theo ESC/EAS 2025).";
    if (ldl >= 4.9) {
      status = "critical"; badge = "Rất cao (Cảnh báo đỏ)";
      note = "LDL-C ≥4,9 mmol/L (≥190 mg/dL) — nhóm nguy cơ cao cần khám Tim mạch sớm để cân nhắc điều trị hạ mỡ máu và tầm soát FH (ESC/EAS 2025).";
    } else if (ldl >= 3.4) {
      status = "high"; badge = "Cao";
      note = "LDL-C ≥3,4 mmol/L (≥130 mg/dL); cần phân tầng nguy cơ tim mạch 10 năm để quyết định thay đổi lối sống đơn độc hay phối hợp Statin.";
    } else if (ldl >= 2.6) {
      status = "borderline"; badge = "Trên mức tối ưu";
      note = "LDL-C 2,6–3,3 mmol/L; tối ưu chế độ ăn giảm mỡ bão hòa <7–10% và tăng chất xơ 25–40 g/ngày.";
    }
    addItem({ key: "ldl", label: "LDL-Cholesterol", labId: "lab-ldl", valueDisplay: fmtVal("ldl", ldl), status, badge, note, source: "ESC/EAS Focused Update (2025); AHA/ACC", diseases: ["dyslipidemia", "coronary-artery-disease"] });
  }

  if (Number.isFinite(si.hdl)) {
    const hdl = si.hdl;
    const minHdl = sex === "male" ? 1.0 : 1.2;
    let status = "normal", badge = "Đạt chuẩn", note = `HDL-C bảo vệ tim mạch đạt ngưỡng khuyến nghị theo giới (${sex === "male" ? "Nam >1,0" : "Nữ >1,2"} mmol/L theo ESC/EAS 2025).`;
    if (hdl < 0.65) {
      status = "critical"; badge = "Rất thấp";
      note = "HDL-C <0,65 mmol/L (<25 mg/dL) — tăng nguy cơ xơ vữa mạch; cần kiểm tra thêm Triglyceride và vận động hiếu khí đều đặn.";
    } else if (hdl < minHdl) {
      status = "borderline"; badge = "Thấp theo giới";
      note = `HDL-C thấp hơn ngưỡng khuyến nghị (${sex === "male" ? "<1,0" : "<1,2"} mmol/L); cai thuốc lá, giảm vòng eo và tập Zone 2 giúp cải thiện HDL-C.`;
    }
    addItem({ key: "hdl", label: "HDL-Cholesterol", labId: "lab-hdl", valueDisplay: fmtVal("hdl", hdl), status, badge, note, source: "ESC/EAS (2025); AHA/ACC", diseases: ["dyslipidemia"] });
  }

  if (Number.isFinite(si.tg)) {
    const tg = si.tg;
    let status = "normal", badge = "Bình thường", note = "Triglyceride đạt mục tiêu (<1,7 mmol/L hay <150 mg/dL).";
    if (tg >= 5.6) {
      status = "critical"; badge = "Nguy cơ Viêm tụy cấp";
      note = "Triglyceride ≥5,6 mmol/L (≥500 mg/dL, đặc biệt ≥10 mmol/L) — CẢNH BÁO nguy cơ viêm tụy cấp; cần khám sớm, kiêng tuyệt đối rượu bia và đường lỏng.";
    } else if (tg >= 2.3) {
      status = "high"; badge = "Cao";
      note = "Triglyceride 2,3–5,5 mmol/L; thường gắn với gan nhiễm mỡ, rượu bia, trà sữa/nước ngọt hoặc kháng insulin.";
    } else if (tg >= 1.7) {
      status = "borderline"; badge = "Giới hạn cao";
      note = fasting ? "Triglyceride đói 1,7–2,2 mmol/L; giảm tinh bột tinh chế, đường tự do và tăng cá béo." : "Mẫu không nhịn đói có thể làm Triglyceride tăng tạm thời sau ăn; nên kiểm tra lại lúc đói ≥8–12 giờ.";
    }
    addItem({ key: "tg", label: "Triglyceride", labId: "lab-triglyceride", valueDisplay: fmtVal("tg", tg), status, badge, note, source: "ESC/EAS (2025); Bộ Y tế VN", diseases: ["dyslipidemia", "masld"] });
  }

  // Auto Non-HDL-C
  let nonHdlVal = NaN;
  if (Number.isFinite(si.tc) && Number.isFinite(si.hdl) && si.tc > si.hdl) {
    nonHdlVal = si.tc - si.hdl;
    let status = "normal", badge = "Mong muốn", note = "Tự tính từ TC − HDL-C (<3,4 mmol/L ở người nguy cơ thấp; <2,6 mmol/L ở nguy cơ cao — ESC/EAS 2025).";
    if (nonHdlVal >= 5.7) {
      status = "critical"; badge = "Rất cao";
      note = "Non-HDL-C ≥5,7 mmol/L (≥220 mg/dL) phản ánh tổng gánh nặng hạt mỡ gây xơ vữa rất lớn.";
    } else if (nonHdlVal >= 3.4) {
      status = "high"; badge = "Cao";
      note = "Non-HDL-C ≥3,4 mmol/L (≥130 mg/dL); chỉ số dự báo nguy cơ tim mạch chính xác hơn LDL-C đơn độc khi Triglyceride cao.";
    }
    const disp = isLabConvUnit(ctx, "tc") ? `${(nonHdlVal * 38.67).toFixed(1)} mg/dL (${nonHdlVal.toFixed(2)} mmol/L)` : `${nonHdlVal.toFixed(2)} mmol/L`;
    addItem({ key: "nonhdl", label: "Non-HDL-C (tự tính)", labId: "lab-non-hdl", valueDisplay: disp, status, badge, note, source: "ESC/EAS Focused Update (2025)", diseases: ["dyslipidemia", "coronary-artery-disease"] });
  }

  // --- 4. Kidney (Creatinine -> eGFR CKD-EPI 2021 + uACR -> KDIGO GxA) ---
  let egfrVal = null, gStage = null, aStage = null;
  if (Number.isFinite(si.creatinine)) {
    if (preg !== "none") {
      const crUmol = si.creatinine;
      let status = "normal", badge = "Tham chiếu thai kỳ", note = "Không áp dụng công thức eGFR CKD-EPI 2021 khi đang mang thai do tăng lọc cầu thận sinh lý (KDIGO 2024). Creatinine huyết thanh thai kỳ bình thường thường thấp hơn bình thường (~35–70 µmol/L).";
      if (crUmol > 90) {
        status = "high"; badge = "Cao trong thai kỳ (>90 µmol/L)";
        note = "Creatinine >90 µmol/L (>1,0 mg/dL) trong thai kỳ là dấu hiệu bất thường cần khám Sản – Thận sớm (loại trừ tổn thương thận hoặc tiền sản giật); KHÔNG dùng eGFR CKD-EPI 2021 để đánh giá thận thai kỳ (KDIGO 2024).";
      } else if (crUmol > 75) {
        status = "borderline"; badge = "Cận cao thai kỳ (>75 µmol/L)";
        note = "Trong thai kỳ, Creatinine huyết thanh thường giảm sinh lý (<70–75 µmol/L). Không dùng eGFR CKD-EPI 2021 khi mang thai — nên trao đổi bác sĩ Sản khoa kèm đo huyết áp và đạm niệu.";
      }
      addItem({
        key: "creatinine",
        label: "Creatinine máu (Thai kỳ — không dùng eGFR CKD-EPI)",
        labId: "lab-creatinine",
        valueDisplay: fmtVal("creatinine", si.creatinine),
        status, badge, note,
        source: "KDIGO CKD Guideline (2024); ACOG",
        diseases: ["preeclampsia", "ckd"]
      });
    } else {
    const scrMg = si.creatinine / 88.4;
    egfrVal = calcCkdEpi2021(scrMg, age, sex);
    if (egfrVal !== null) {
      let status = "normal", badge = "G1 — Bình thường (≥90)", note = "Độ lọc cầu thận ước tính (CKD-EPI 2021) bình thường.";
      gStage = "G1";
      if (egfrVal < 15) {
        gStage = "G5"; status = "critical"; badge = "G5 — Suy thận giai đoạn cuối (<15)";
        note = "eGFR <15 mL/phút/1,73m² — cần khám chuyên khoa Thận học ngay lập tức.";
      } else if (egfrVal < 30) {
        gStage = "G4"; status = "critical"; badge = "G4 — Giảm nặng (15–29)";
        note = "eGFR 15–29 mL/phút/1,73m² — cần khám chuyên khoa Thận sớm để chuẩn bị phác đồ bảo vệ thận và chỉnh liều thuốc.";
      } else if (egfrVal < 45) {
        gStage = "G3b"; status = "high"; badge = "G3b — Giảm vừa–nặng (30–44)";
        note = "Cần kiểm tra uACR, rà soát tránh thuốc hại thận (NSAIDs) và đánh giá lặp lại sau 3 tháng theo KDIGO 2024.";
      } else if (egfrVal < 60) {
        gStage = "G3a"; status = "high"; badge = "G3a — Giảm nhẹ–vừa (45–59)";
        note = "eGFR <60 mL/phút/1,73m²; nếu kéo dài ≥3 tháng là tiêu chuẩn chẩn đoán Bệnh thận mạn (KDIGO 2024).";
      } else if (egfrVal < 90) {
        gStage = "G2"; status = "normal"; badge = "G2 — Bình thường/giảm nhẹ (60–89)";
        note = "eGFR 60–89 được xem là bình thường nếu KHÔNG kèm đạm niệu (uACR <30 mg/g) hay tổn thương cấu trúc thận.";
      }
      addItem({
        key: "egfr",
        label: "eGFR tự tính (CKD-EPI 2021)",
        labId: "lab-egfr",
        valueDisplay: `${egfrVal} mL/phút/1,73m² (từ Cr ${fmtVal("creatinine", si.creatinine)})`,
        status, badge, note,
        source: "KDIGO CKD Guideline (2024); CKD-EPI 2021",
        diseases: ["ckd", "hypertension"]
      });
    } else {
      addItem({
        key: "creatinine",
        label: "Creatinine máu",
        labId: "lab-creatinine",
        valueDisplay: fmtVal("creatinine", si.creatinine),
        status: "borderline", badge: "Cần tuổi 18–100 để tính eGFR",
        note: "Nhập tuổi hợp lệ (18–100) ở Bước 1 để tự động tính eGFR theo CKD-EPI 2021.",
        source: "KDIGO (2024)",
        diseases: ["ckd"]
      });
    }
    }
  }

  if (Number.isFinite(si.uacr)) {
    const u = si.uacr;
    let status = "normal", badge = "A1 — Bình thường (<30 mg/g)", note = "Không phát hiện tăng Albumin niệu bệnh lý.";
    aStage = "A1";
    if (u > 300) {
      aStage = "A3"; status = "critical"; badge = "A3 — Tiểu đạm nặng (>300 mg/g)";
      note = "uACR >300 mg/g (>30 mg/mmol) — dấu hiệu tổn thương cầu thận rõ, nguy cơ cao tiến triển suy thận và tim mạch (KDIGO 2024).";
    } else if (u >= 30) {
      aStage = "A2"; status = "high"; badge = "A2 — Tiểu đạm vi thể (30–300 mg/g)";
      note = "Dấu hiệu sớm của tổn thương thận (đặc biệt ở người ĐTĐ/THA); cần làm lại mẫu nước tiểu buổi sáng để xác nhận kéo dài ≥3 tháng.";
    }
    addItem({ key: "uacr", label: "uACR niệu", labId: "lab-uacr", valueDisplay: fmtVal("uacr", u), status, badge, note, source: "KDIGO CKD Guideline (2024)", diseases: ["ckd", "t2dm", "hypertension"] });
  }

  // --- 5. Liver (AST, ALT, GGT + AST/ALT ratio) ---
  const altUln = sex === "male" ? 40 : 33;
  const astUln = 40;
  const ggtUln = sex === "male" ? 60 : 40;

  if (Number.isFinite(si.ast)) {
    const v = si.ast;
    let status = "normal", badge = "Bình thường", note = `Trong khoảng tham chiếu phổ biến (≤${astUln} U/L).`;
    if (v >= astUln * 5) { status = "critical"; badge = "Tăng ≥5× giới hạn trên"; note = `Men gan AST tăng rất cao (≥${astUln * 5} U/L) — cần khám chuyên khoa Gan mật sớm để loại trừ viêm gan cấp, độc gan do thuốc/rượu hoặc tổn thương cơ.`; }
    else if (v > astUln * 2) { status = "high"; badge = "Tăng rõ (>2× ULN)"; note = "AST tăng hơn 2 lần giới hạn trên; cần kiểm tra siêu âm gan, HBsAg/Anti-HCV và rà soát thuốc/rượu bia."; }
    else if (v > astUln) { status = "borderline"; badge = "Tăng nhẹ"; note = "AST tăng nhẹ (1–2× ULN); có thể gặp trong gan nhiễm mỡ, uống rượu gần ngày xét nghiệm hoặc sau tập nặng."; }
    addItem({ key: "ast", label: "Men gan AST", labId: "lab-ast", valueDisplay: fmtVal("ast", v), status, badge, note, source: "AASLD / EASL (2024); Bộ Y tế VN", diseases: ["masld", "hepatitis-b", "cirrhosis-ald"] });
  }

  if (Number.isFinite(si.alt)) {
    const v = si.alt;
    let status = "normal", badge = "Bình thường", note = `Trong khoảng tham chiếu theo giới (${sex === "male" ? "Nam ≤40" : "Nữ ≤33"} U/L).`;
    if (v >= altUln * 5) { status = "critical"; badge = "Tăng ≥5× giới hạn trên"; note = `Men gan ALT tăng rất cao (≥${altUln * 5} U/L) — dấu hiệu tổn thương tế bào gan cấp rõ rệt, cần khám sớm (đặc biệt nếu vàng da, nước tiểu sẫm, buồn nôn).`; }
    else if (v > altUln * 2) { status = "high"; badge = "Tăng rõ (>2× ULN)"; note = "ALT đặc hiệu cho gan tăng rõ; cần làm siêu âm gan, xét nghiệm Viêm gan B/C và rà soát TPCN/thuốc Đông y."; }
    else if (v > altUln) { status = "borderline"; badge = "Tăng nhẹ"; note = "ALT tăng nhẹ; nguyên nhân phổ biến nhất tại VN là gan nhiễm mỡ chuyển hóa (MASLD) hoặc viêm gan virus."; }
    addItem({ key: "alt", label: "Men gan ALT", labId: "lab-alt", valueDisplay: fmtVal("alt", v), status, badge, note, source: "AASLD / EASL (2024); Bộ Y tế VN", diseases: ["masld", "hepatitis-b", "hepatitis-c"] });
  }

  if (Number.isFinite(si.ggt)) {
    const v = si.ggt;
    let status = "normal", badge = "Bình thường", note = `Trong khoảng tham chiếu theo giới (${sex === "male" ? "Nam ≤60" : "Nữ ≤40"} U/L).`;
    if (v >= ggtUln * 5) { status = "critical"; badge = "Tăng rất cao (≥5× ULN)"; note = "GGT tăng rất cao — cần khám sớm để loại trừ tắc mật (sỏi mật) hoặc tổn thương gan nặng do rượu/thuốc."; }
    else if (v > ggtUln * 2) { status = "high"; badge = "Tăng rõ"; note = "GGT tăng rõ thường gặp ở người uống rượu bia thường xuyên, gan nhiễm mỡ hoặc ứ mật."; }
    else if (v > ggtUln) { status = "borderline"; badge = "Tăng nhẹ"; note = "GGT tăng nhẹ; nên hạn chế rượu bia, đồ ngọt và siêu âm gan mật."; }
    addItem({ key: "ggt", label: "Men gan – mật GGT", labId: "lab-ggt", valueDisplay: fmtVal("ggt", v), status, badge, note, source: "EASL (2024); Bộ Y tế VN", diseases: ["cirrhosis-ald", "masld", "gallstones"] });
  }

  // --- 6. Acid Uric ---
  if (Number.isFinite(si.uric)) {
    const u = si.uric;
    const lim = sex === "male" ? 420 : 360;
    let status = "normal", badge = "Bình thường", note = `Dưới ngưỡng bão hòa tinh thể urat theo giới (${sex === "male" ? "<420" : "<360"} µmol/L).`;
    if (u >= 540) {
      status = "critical"; badge = "Tăng rất cao (≥540 µmol/L)";
      note = "Acid Uric ≥540 µmol/L (≥9,0 mg/dL) — nguy cơ rất cao khởi phát cơn Gout cấp và sỏi urat; cần khám Nội khoa/Cơ xương khớp.";
    } else if (u >= lim) {
      status = "high"; badge = "Tăng Acid Uric";
      note = "Tăng acid uric máu; nếu chưa từng sưng đau khớp (tăng không triệu chứng) ưu tiên điều chỉnh chế độ ăn/giảm bia rượu–fructose và theo dõi, chưa tự ý uống thuốc hạ acid uric (ACR 2020).";
    }
    addItem({ key: "uric", label: "Acid Uric máu", labId: "lab-uric-acid", valueDisplay: fmtVal("uric", u), status, badge, note, source: "ACR Gout Guideline (2020); Bộ Y tế VN", diseases: ["gout", "kidney-stones"] });
  }

  // --- 7. Thyroid (TSH & FT4) ---
  if (Number.isFinite(si.tsh)) {
    const t = si.tsh;
    let status = "normal", badge = "Bình thường", note = "Chức năng trục tuyến giáp bình thường (0,4–4,0 mIU/L).";
    if (t < 0.1) {
      status = "critical";
      badge = preg !== "none" ? "Ức chế sâu (<0,1 — Cần phân biệt hCG/Cường giáp)" : "Ức chế sâu (<0,1 — Nghi cường giáp)";
      note = preg !== "none"
        ? "TSH <0,1 mIU/L trong thai kỳ cần đo kèm FT4 và TRAb để phân biệt cường giáp thoáng qua sinh lý do hCG (quý 1) với bệnh Basedow (ATA 2017)."
        : "TSH <0,1 mIU/L gợi ý cường giáp rõ (hoặc quá liều Levothyroxine); cần kiểm tra kèm FT4/FT3 và khám Nội tiết sớm.";
    } else if (t > 10.0) {
      status = "critical"; badge = "Tăng rất cao (>10 — Nghi suy giáp rõ)";
      note = "TSH >10,0 mIU/L gợi ý suy giáp rõ cần khám Nội tiết đánh giá điều trị Levothyroxine ngay (ATA).";
    } else if (preg !== "none") {
      if (t > 4.0) {
        status = "high"; badge = "Cao trong thai kỳ (>4,0 mIU/L)";
        note = "TSH >4,0 mIU/L vượt giới hạn trên tham khảo thai kỳ (ATA 2017) — cần khám Sản – Nội tiết sớm và làm xét nghiệm FT4, Anti-TPO để cân nhắc điều trị Levothyroxine.";
      } else if (t > 2.5) {
        status = "borderline"; badge = "Vùng cần kiểm tra Anti-TPO (2,5–4,0)";
        note = "Theo ATA (2017), khi không có khoảng tham chiếu riêng theo tam cá nguyệt, giới hạn trên tham khảo là ~4,0 mIU/L nhưng mức 2,5–4,0 mIU/L cần xét nghiệm Anti-TPO (nếu dương tính, bác sĩ cân nhắc Levothyroxine).";
      } else {
        note = "Trong ngưỡng mục tiêu thai kỳ (0,1–2,5 mIU/L; lưu ý TSH quý 1–2 có thể giảm sinh lý tới ~0,1–0,2 mIU/L do hCG và cần đối chiếu khoảng tham chiếu riêng của phòng xét nghiệm; ATA 2017).";
      }
    } else if (t > 4.0) {
      status = "high"; badge = "Tăng nhẹ (4,0–10,0)";
      note = "Gợi ý suy giáp dưới lâm sàng nếu FT4 bình thường; nên kiểm tra lại sau 6–12 tuần kèm Anti-TPO.";
    } else if (t < 0.4) {
      status = "borderline"; badge = "Giảm nhẹ";
      note = "TSH thấp nhẹ (0,1–0,4 mIU/L); cần đọc kèm FT4 để phân biệt cường giáp dưới lâm sàng.";
    }
    addItem({ key: "tsh", label: "TSH", labId: "lab-tsh", valueDisplay: fmtVal("tsh", t), status, badge, note, source: "ATA Thyroid & Pregnancy Guidelines (2017); Bộ Y tế VN", diseases: preg !== "none" ? ["pregnancy-thyroid-disorders", "hypothyroidism", "hyperthyroidism"] : ["hypothyroidism", "hyperthyroidism"] });
  }

  if (Number.isFinite(si.ft4)) {
    const f = si.ft4;
    let status = "normal", badge = "Bình thường", note = "Trong khoảng tham chiếu phổ biến (12–22 pmol/L hay 0,9–1,7 ng/dL).";
    if (f < 7) { status = "critical"; badge = "Giảm nặng (<7 pmol/L)"; note = "FT4 giảm sâu gợi ý suy giáp nặng — cần khám Nội tiết sớm."; }
    else if (f > 30) { status = "critical"; badge = "Tăng rất cao (>30 pmol/L)"; note = "FT4 tăng rất cao gợi ý cường giáp rõ (nếu kèm sốt, tim đập >130 lần/phút cần cấp cứu loại trừ cơn bão giáp)."; }
    else if (f < 12) { status = "high"; badge = "Thấp"; note = "FT4 thấp hơn khoảng tham chiếu chung; cần đối chiếu cùng TSH."; }
    else if (f > 22) { status = "high"; badge = "Cao"; note = "FT4 cao hơn khoảng tham chiếu chung; cần đối chiếu cùng TSH."; }
    addItem({ key: "ft4", label: "Free T4 (FT4)", labId: "lab-ft4", valueDisplay: fmtVal("ft4", f), status, badge, note, source: "ATA Guidelines", diseases: ["hypothyroidism", "hyperthyroidism"] });
  }

  // --- 8. Ferritin ---
  if (Number.isFinite(si.ferritin)) {
    const fe = si.ferritin;
    const highFe = sex === "male" ? 400 : 150;
    let status = "normal", badge = "Đủ dự trữ sắt", note = `Dự trữ sắt bình thường (30–${highFe} ng/mL). Lưu ý: khi đang viêm cấp, Ferritin có thể tăng giả tạo; theo WHO 2020, ở người lớn đang viêm hoặc nhiễm trùng, dưới 70 ng/mL vẫn có thể là thiếu sắt.`;
    if (fe < 15) {
      status = "critical"; badge = "Cạn kiệt dự trữ sắt (<15)";
      note = "Ferritin <15 ng/mL là thiếu sắt ở người lớn (WHO 2020), dự trữ sắt gần như đã hết; cần kiểm tra Công thức máu (Hb, MCV) và tìm nguyên nhân mất máu nền.";
    } else if (fe < 30) {
      status = "high"; badge = "Thiếu dự trữ sắt (<30)";
      note = "Ferritin <30 ng/mL gợi ý thiếu dự trữ sắt (ngay cả khi chưa thiếu máu rõ); nên tăng thực phẩm giàu sắt + Vitamin C và hỏi bác sĩ bổ sung sắt.";
    } else if (fe > 1000) {
      status = "critical"; badge = "Tăng rất cao (>1.000)";
      note = "Ferritin >1.000 ng/mL — cần khám sớm để loại trừ quá tải sắt (hemochromatosis), bệnh gan mạn hoặc tình trạng viêm nặng.";
    } else if (fe > highFe) {
      status = "borderline"; badge = "Tăng trên ngưỡng";
      note = "Ferritin tăng vừa thường gặp do viêm mạn, gan nhiễm mỡ hoặc uống rượu — cần đọc kèm CRP và men gan, KHÔNG tự uống thêm viên sắt.";
    }
    addItem({ key: "ferritin", label: "Ferritin huyết thanh", labId: "lab-ferritin", valueDisplay: fmtVal("ferritin", fe), status, badge, note, source: "WHO Ferritin Guideline (2020); NIH ODS", diseases: ["iron-deficiency-anemia", "masld"] });
  }

  // --- 9. Vitamin D 25-OH ---
  if (Number.isFinite(si.vitd)) {
    const d = si.vitd;
    let status = "normal", badge = "Đủ Vitamin D", note = "25(OH)D 30–50 ng/mL (75–125 nmol/L) là mức đủ. Hướng dẫn Endocrine Society 2024 chưa tìm thấy bằng chứng rõ cho một mức tối ưu, nên không cần cố nâng cao hơn.";
    if (d > 100) {
      status = "critical"; badge = "Nguy cơ ngộ độc (>100 ng/mL)";
      note = "Vitamin D >100 ng/mL (>250 nmol/L) — cần ngừng ngay các chế phẩm bổ sung Vitamin D và kiểm tra Canxi máu.";
    } else if (d > 50) {
      status = "borderline"; badge = "Cao hơn mức cần thiết (>50 ng/mL)";
      note = "Nồng độ 25(OH)D >50 ng/mL (>125 nmol/L) cao hơn mức cần thiết và chưa thấy thêm lợi ích; nên rà soát lại liều viên bổ sung Vitamin D3 đang dùng để tránh tích lũy dư thừa và tăng Canxi máu (NAM/IOM).";
    } else if (d < 12) {
      status = "critical"; badge = "Thiếu nặng (<12 ng/mL)";
      note = "Thiếu Vitamin D nặng (<30 nmol/L) — nguy cơ cao loãng xương, yếu cơ và hạ Canxi máu; cần bổ sung theo phác đồ bác sĩ.";
    } else if (d < 20) {
      status = "high"; badge = "Thiếu Vitamin D (<20 ng/mL)";
      note = "Thiếu Vitamin D (<50 nmol/L); cần bổ sung Vitamin D3 theo hướng dẫn bác sĩ và kiểm tra lại sau 3 tháng.";
    } else if (d < 30) {
      status = "normal"; badge = "Đủ cho đa số người khỏe mạnh (20–29 ng/mL)";
      note = "Đạt mức đủ cho đa số người khỏe mạnh (≥20 ng/mL theo NAM/IOM). Nếu có loãng xương hoặc bệnh thận mạn, bác sĩ có thể đặt mục tiêu cao hơn.";
    }
    addItem({ key: "vitd", label: "Vitamin D 25-OH", labId: "lab-vitd-25oh", valueDisplay: fmtVal("vitd", d), status, badge, note, source: "NAM/IOM; NIH ODS; Endocrine Society (2024)", diseases: ["osteoporosis", "pediatric-rickets-vitd"] });
  }

  // === BUILD CLINICAL CLUSTERS & AUTO DOCTOR QUESTIONS ===
  // Cluster 1: Glycemic
  const gluRes = results.find(r => r.key === "glucose");
  const a1cRes = results.find(r => r.key === "hba1c");
  if ((gluRes && gluRes.status !== "normal") || (a1cRes && a1cRes.status !== "normal")) {
    clusters.push({
      title: "Cụm Đường huyết – Chuyển hóa",
      summary: "Có bất thường ở Glucose và/hoặc HbA1c. Theo ADA 2026, nếu chưa có triệu chứng khát/tiểu nhiều rõ, cần lặp lại xét nghiệm để xác nhận chẩn đoán Đái tháo đường.",
      diseaseIds: preg !== "none" ? ["gestational-diabetes", "t2dm"] : ["t2dm", "masld"],
      tipIds: ["diet-diabetes-vn-plate"]
    });
    questions.push("Kết quả Glucose/HbA1c hiện tại của tôi có cần làm lại xét nghiệm xác nhận (hoặc OGTT 75g) không, và mục tiêu HbA1c cá nhân của tôi là bao nhiêu?");
  }

  // Cluster 2: Lipids
  const lipidAbn = results.filter(r => ["tc", "ldl", "hdl", "tg", "nonhdl"].includes(r.key) && r.status !== "normal");
  if (lipidAbn.length > 0) {
    clusters.push({
      title: "Cụm Mỡ máu – Nguy cơ Xơ vữa Tim mạch",
      summary: Number.isFinite(si.tg) && si.tg >= 5.6
        ? "Triglyceride ở mức rất cao (≥5,6 mmol/L) làm tăng nguy cơ viêm tụy cấp — cần khám sớm, kiêng tuyệt đối rượu bia và đường lỏng."
        : "Có rối loạn bộ mỡ máu. Cần kết hợp tuổi, huyết áp và hút thuốc để đánh giá nguy cơ tim mạch 10 năm trước khi quyết định dùng Statin (ESC/EAS 2025).",
      diseaseIds: ["dyslipidemia", "coronary-artery-disease"],
      tipIds: ["diet-dyslipidemia-vn"]
    });
    questions.push("Với bộ mỡ máu (LDL-C, Non-HDL-C, Triglyceride) và nguy cơ tim mạch hiện tại, tôi cần điều chỉnh ăn uống 3 tháng trước hay nên bắt đầu thuốc hạ mỡ máu ngay?");
  }

  // Cluster 3: Kidney KDIGO 2024 GxA
  if (gStage || aStage) {
    const g = gStage || "chưa có eGFR";
    const a = aStage || "chưa có uACR";
    let kdigoRisk = "Thấp (chưa ghi nhận dấu hiệu suy giảm thận rõ)";
    let isAbn = false;
    if (gStage === "G5" || gStage === "G4" || (gStage === "G3b" && (aStage === "A2" || aStage === "A3")) || (gStage === "G3a" && aStage === "A3")) {
      kdigoRisk = "RẤT CAO (KDIGO 2024) — cần khám chuyên khoa Thận học sớm";
      isAbn = true;
    } else if (gStage === "G3b" || (gStage === "G3a" && aStage === "A2") || aStage === "A3") {
      kdigoRisk = "CAO (KDIGO 2024) — cần theo dõi sát và bảo vệ thận tích cực";
      isAbn = true;
    } else if (gStage === "G3a" || aStage === "A2") {
      kdigoRisk = "TRUNG BÌNH (KDIGO 2024) — cần lặp lại sau 3 tháng để xác nhận CKD";
      isAbn = true;
    }
    if (isAbn) {
      clusters.push({
        title: `Phân tầng Thận KDIGO 2024 (${g} × ${a})`,
        summary: `Mức nguy cơ: ${kdigoRisk}. Tránh tự mua thuốc giảm đau NSAIDs, kiểm soát huyết áp <130/80 và giữ muối <5 g/ngày.`,
        diseaseIds: ["ckd", "hypertension"],
        tipIds: ["diet-ckd-stages"]
      });
      questions.push(`Chỉ số thận (${g} / ${a}) của tôi có cần lặp lại sau 3 tháng để xác định Bệnh thận mạn và rà soát chỉnh liều các thuốc đang uống không?`);
    }
  }

  // Cluster 4: Liver + AST/ALT ratio
  const liverAbn = results.filter(r => ["ast", "alt", "ggt"].includes(r.key) && r.status !== "normal");
  if (liverAbn.length > 0) {
    let ratioNote = "";
    if (Number.isFinite(si.ast) && Number.isFinite(si.alt) && si.alt > 0) {
      const ratio = si.ast / si.alt;
      ratioNote = ` Tỷ số AST/ALT = ${ratio.toFixed(2)}` + (ratio > 2 ? " (>2: thường gặp trong tổn thương gan do rượu hoặc xơ hóa tiến triển)." : ratio < 1 ? " (<1: thường gặp trong gan nhiễm mỡ MASLD hoặc viêm gan virus)." : ".");
    }
    clusters.push({
      title: "Cụm Men gan – Mật",
      summary: "Men gan tăng cần phối hợp siêu âm bụng, xét nghiệm tầm soát Viêm gan B/C (HBsAg, Anti-HCV) và rà soát toàn bộ thuốc/TPCN/rượu bia." + ratioNote,
      diseaseIds: ["masld", "hepatitis-b", "cirrhosis-ald"],
      tipIds: []
    });
    questions.push("Men gan của tôi tăng do gan nhiễm mỡ, viêm gan virus hay do thuốc/thực phẩm chức năng đang uống, và tôi có cần làm thêm HBsAg/Anti-HCV hoặc siêu âm gan không?");
  }

  // Cluster 5: Thyroid
  const thyAbn = results.filter(r => ["tsh", "ft4"].includes(r.key) && r.status !== "normal");
  if (thyAbn.length > 0) {
    clusters.push({
      title: "Cụm Chức năng Tuyến giáp (TSH × FT4)",
      summary: "Bất thường TSH/FT4 cần đối chiếu với triệu chứng lâm sàng, siêu âm tuyến giáp và xét nghiệm kháng thể (Anti-TPO hoặc TRAb) trước khi quyết định điều trị.",
      diseaseIds: preg !== "none" ? ["pregnancy-thyroid-disorders", "hypothyroidism", "hyperthyroidism"] : ["hypothyroidism", "hyperthyroidism"],
      tipIds: []
    });
    questions.push("Với kết quả TSH/FT4 này, tôi thuộc nhóm suy giáp/cường giáp rõ hay dưới lâm sàng và có cần làm thêm xét nghiệm Anti-TPO/TRAb hoặc siêu âm tuyến giáp không?");
  }

  // Cluster 6: Uric / Ferritin / Vit D
  const microAbn = results.filter(r => ["uric", "ferritin", "vitd"].includes(r.key) && r.status !== "normal");
  if (microAbn.length > 0) {
    clusters.push({
      title: "Cụm Acid Uric & Vi chất (Ferritin / Vitamin D)",
      summary: "Lưu ý đọc Ferritin kèm CRP nếu đang viêm; Acid Uric cao không triệu chứng ưu tiên thay đổi chế độ ăn; thiếu Vitamin D cần bổ sung đúng liều theo chỉ định.",
      diseaseIds: ["gout", "iron-deficiency-anemia", "osteoporosis"],
      tipIds: ["diet-gout-purine-vn"]
    });
    questions.push("Các chỉ số Acid Uric / Ferritin / Vitamin D bất thường này cần thay đổi chế độ ăn hay bổ sung/dùng thuốc liều bao nhiêu và kiểm tra lại sau mấy tháng?");
  }

  const siValues = Object.assign({}, si);
  if (Number.isFinite(nonHdlVal)) siValues.nonhdl = Math.round(nonHdlVal * 100) / 100;
  if (egfrVal !== null) siValues.egfr = egfrVal;
  const abnormalCount = results.filter(r => r.status !== "normal").length;

  return {
    enteredCount: results.length,
    abnormalCount,
    siValues,
    results,
    criticals,
    clusters,
    questions,
    invalidInputs,
    suspectInputs,
    diseaseIds: Array.from(diseaseIds),
    labIds: Array.from(labIds)
  };
}


function saveCurrentLabEntry() {
  const ctx = getLabInterpState();
  const res = evaluateLabPanel(ctx);
  if (res.enteredCount === 0) {
    if (typeof showToast === "function") showToast("Hãy nhập ít nhất 1 chỉ số trước khi lưu");
    return null;
  }
  const dateStr = ctx.dateStr && /^\d{4}-\d{2}-\d{2}$/.test(ctx.dateStr) ? ctx.dateStr : getTodayLabDateStr();
  const previewParts = res.results.slice(0, 3).map(r => `${r.label.replace(" (tự tính)", "").replace(" tự tính (CKD-EPI 2021)", "")}: ${r.valueDisplay.split(" (")[0]}`);
  const entry = sanitizeLabHistoryEntry({
    id: `lh_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    ts: Date.now(),
    dateStr,
    label: (ctx.noteLabel || "").trim() || "Phiếu xét nghiệm tổng quát",
    sex: ctx.sex,
    age: ctx.age,
    fasting: ctx.fasting,
    pregnancy: ctx.pregnancy,
    units: Object.assign({}, ctx.units),
    unitConfirmed: Object.assign({}, ctx.unitConfirmed),
    values: Object.assign({}, ctx.values),
    siValues: res.siValues,
    enteredCount: res.enteredCount,
    criticalCount: res.criticals.length,
    abnormalCount: res.abnormalCount,
    summaryText: previewParts.join(" · ")
  });
  const list = getLabHistoryList().slice();
  list.unshift(entry);
  saveLabHistory(list);
  ctx.noteLabel = "";
  if (typeof renderMain === "function") renderMain();
  if (typeof showToast === "function") {
    showToast(_lastLabHistorySaveOk ? "Đã lưu phiếu xét nghiệm vào lịch sử cục bộ" : (typeof STORAGE_ERR_MSG !== "undefined" ? STORAGE_ERR_MSG : "Không thể lưu lịch sử xét nghiệm vào bộ nhớ trình duyệt"));
  }
  return entry;
}

function loadLabHistoryEntry(id) {
  const entry = getLabHistoryList().find(x => x.id === id);
  if (!entry) return false;
  const ctx = getLabInterpState();
  ctx.sex = entry.sex;
  ctx.age = entry.age;
  ctx.fasting = entry.fasting;
  ctx.pregnancy = entry.pregnancy;
  ctx.units = Object.assign({}, entry.units);
  ctx.unitConfirmed = Object.assign({}, entry.unitConfirmed);
  ctx.values = Object.assign({}, entry.values);
  ctx.dateStr = entry.dateStr;
  ctx.noteLabel = entry.label;
  if (ctx.compareId === id) ctx.compareId = "";
  if (typeof renderMain === "function") renderMain();
  if (typeof showToast === "function") showToast(`Đã mở lại phiếu ngày ${entry.dateStr}`);
  return true;
}

function deleteLabHistoryEntry(id) {
  const ctx = getLabInterpState();
  const removed = getLabHistoryList().filter(x => x.id === id);
  const next = getLabHistoryList().filter(x => x.id !== id);
  if (ctx.compareId === id) ctx.compareId = "";
  saveLabHistory(next);
  if (typeof renderMain === "function") renderMain();
  showUndoToast("Đã xóa phiếu khỏi lịch sử máy", () => saveLabHistory([...getLabHistoryList(), ...removed]));
}

function exportLabToPrevisit() {
  const ctx = getLabInterpState();
  const res = evaluateLabPanel(ctx);
  if (res.enteredCount === 0) {
    if (typeof showToast === "function") showToast("Hãy nhập ít nhất 1 chỉ số trước khi chuyển sang Phiếu đi khám");
    return false;
  }
  if (!state.previsit && typeof loadPrevisitDraft === "function") {
    state.previsit = loadPrevisitDraft();
  }
  if (!state.previsit) {
    state.previsit = { diseaseId: "", checkedSymptoms: [], customSymptoms: "", medsText: "", checkedQuestions: [], customQuestion: "" };
  }

  const dateTag = ctx.dateStr || getTodayLabDateStr();
  const abnormalItems = res.results.filter(r => r.status !== "normal");
  const heldItems = [...res.suspectInputs, ...res.invalidInputs];
  const heldText = heldItems.length ? ` Chưa đọc được, cần xem lại số/đơn vị: ${heldItems.map(x => `${x.label} ${x.raw}`).join("; ")}.` : "";
  const labLine = (abnormalItems.length
    ? `[Xét nghiệm ${dateTag}] ${abnormalItems.map(r => `${r.label}: ${r.valueDisplay.split(" (")[0]} (${r.badge})`).join("; ")}`
    : `[Xét nghiệm ${dateTag}] ${res.enteredCount} chỉ số đã đọc nằm trong ngưỡng bình thường.`) + heldText;

  const existingSym = String(state.previsit.customSymptoms || "").trim();
  const symLines = existingSym ? existingSym.split(/\r?\n/).map(s => s.trim()).filter(Boolean) : [];
  if (!symLines.includes(labLine)) {
    symLines.push(labLine);
    state.previsit.customSymptoms = symLines.join("\n");
  }

  if (!Array.isArray(state.previsit.checkedQuestions)) state.previsit.checkedQuestions = [];
  let addedQ = 0;
  res.questions.forEach(q => {
    if (!state.previsit.checkedQuestions.includes(q)) {
      state.previsit.checkedQuestions.push(q);
      addedQ++;
    }
  });

  if (typeof savePrevisitDraft === "function") savePrevisitDraft();
  if (typeof showToast === "function") {
    showToast(addedQ > 0 ? `Đã thêm tóm tắt XN & ${addedQ} câu hỏi vào Phiếu đi khám` : "Đã đồng bộ tóm tắt XN sang Phiếu đi khám");
  }
  if (typeof openDetail === "function") {
    openDetail("previsit", state.previsit.diseaseId || "general");
  }
  return true;
}

const LAB_COMPARE_META = {
  glucose: { label: "Glucose", unitSi: "mmol/L", unitConv: "mg/dL", toConv: v => v * 18.016, decSi: 2, decConv: 0, lowerBetter: true },
  hba1c: { label: "HbA1c", unitSi: "%", unitConv: "mmol/mol", toConv: v => 10.929 * v - 23.5, decSi: 1, decConv: 0, lowerBetter: true },
  tc: { label: "Cholesterol TP", unitSi: "mmol/L", unitConv: "mg/dL", toConv: v => v * 38.67, decSi: 2, decConv: 0, lowerBetter: true },
  ldl: { label: "LDL-C", unitSi: "mmol/L", unitConv: "mg/dL", toConv: v => v * 38.67, decSi: 2, decConv: 0, lowerBetter: true },
  hdl: { label: "HDL-C", unitSi: "mmol/L", unitConv: "mg/dL", toConv: v => v * 38.67, decSi: 2, decConv: 0, lowerBetter: false },
  tg: { label: "Triglyceride", unitSi: "mmol/L", unitConv: "mg/dL", toConv: v => v * 88.57, decSi: 2, decConv: 0, lowerBetter: true },
  nonhdl: { label: "Non-HDL-C", unitSi: "mmol/L", unitConv: "mg/dL", toConv: v => v * 38.67, decSi: 2, decConv: 0, lowerBetter: true },
  creatinine: { label: "Creatinine", unitSi: "µmol/L", unitConv: "mg/dL", toConv: v => v / 88.4, decSi: 0, decConv: 2, lowerBetter: true },
  egfr: { label: "eGFR", unitSi: "mL/ph", unitConv: "mL/ph", toConv: v => v, decSi: 1, decConv: 1, lowerBetter: false },
  uacr: { label: "uACR", unitSi: "mg/g", unitConv: "mg/mmol", toConv: v => v / 8.84, decSi: 1, decConv: 1, lowerBetter: true },
  ast: { label: "AST", unitSi: "U/L", unitConv: "U/L", toConv: v => v, decSi: 0, decConv: 0, lowerBetter: true },
  alt: { label: "ALT", unitSi: "U/L", unitConv: "U/L", toConv: v => v, decSi: 0, decConv: 0, lowerBetter: true },
  ggt: { label: "GGT", unitSi: "U/L", unitConv: "U/L", toConv: v => v, decSi: 0, decConv: 0, lowerBetter: true },
  uric: { label: "Acid Uric", unitSi: "µmol/L", unitConv: "mg/dL", toConv: v => v / 59.48, decSi: 0, decConv: 1, lowerBetter: true },
  tsh: { label: "TSH", unitSi: "mIU/L", unitConv: "mIU/L", toConv: v => v, decSi: 2, decConv: 2, lowerBetter: null },
  ft4: { label: "FT4", unitSi: "pmol/L", unitConv: "ng/dL", toConv: v => v / 12.87, decSi: 1, decConv: 2, lowerBetter: null },
  ferritin: { label: "Ferritin", unitSi: "ng/mL", unitConv: "ng/mL", toConv: v => v, decSi: 0, decConv: 0, lowerBetter: null },
  vitd: { label: "Vitamin D", unitSi: "ng/mL", unitConv: "nmol/L", toConv: v => v * 2.496, decSi: 1, decConv: 0, lowerBetter: null }
};

function renderLabCompareCard(currentEval, ctx, compareEntry) {
  if (!compareEntry) return "";
  const prevEval = evaluateLabPanel(compareEntry);
  // Luôn đọc lại từ số gốc: siValues lưu bởi bản cũ có thể đã quy đổi sai đơn vị
  const prevSi = prevEval.siValues;
  const curSi = currentEval.siValues || {};
  const curStatusMap = {};
  (currentEval.results || []).forEach(r => { curStatusMap[r.key] = r.status; });
  const prevStatusMap = {};
  (prevEval.results || []).forEach(r => { prevStatusMap[r.key] = r.status; });

  const rows = [];
  Object.keys(LAB_COMPARE_META).forEach(k => {
    if (Number.isFinite(prevSi[k]) && Number.isFinite(curSi[k])) {
      const m = LAB_COMPARE_META[k];
      const isConv = isLabConvUnit(ctx, k === "nonhdl" ? "tc" : k);
      const dec = isConv ? m.decConv : m.decSi;
      const pVal = isConv ? m.toConv(prevSi[k]) : prevSi[k];
      const cVal = isConv ? m.toConv(curSi[k]) : curSi[k];
      const unit = isConv ? m.unitConv : m.unitSi;
      const diff = cVal - pVal;
      const pct = Math.abs(pVal) > 0.0001 ? (diff / pVal) * 100 : 0;
      const eqEps = dec === 0 ? 0.5 : (dec === 1 ? 0.05 : 0.005);
      const isEq = Math.abs(diff) < eqEps;
      let arrow = "=";
      let deltaCls = "lab-delta-eq";
      if (!isEq) {
        arrow = diff > 0 ? `↑ +${diff.toFixed(dec)}` : `↓ ${diff.toFixed(dec)}`;
        const pSt = prevStatusMap[k];
        const cSt = curStatusMap[k];
        if (k === "glucose" && curSi.glucose < 3.9) {
          deltaCls = "lab-delta-bad";
        } else if (k === "glucose" && prevSi.glucose < 3.9 && curSi.glucose >= 3.9 && cSt === "normal") {
          deltaCls = "lab-delta-good";
        } else if (k === "creatinine" && curSi.creatinine < 44) {
          deltaCls = "lab-delta-neutral";
        } else if (pSt && cSt && pSt !== "normal" && cSt === "normal") {
          deltaCls = "lab-delta-good";
        } else if (pSt === "normal" && cSt && cSt !== "normal") {
          deltaCls = "lab-delta-bad";
        } else if (pSt === "normal" && cSt === "normal") {
          deltaCls = "lab-delta-neutral";
        } else if (m.lowerBetter === true) {
          deltaCls = (diff < 0 && cSt !== "critical") ? "lab-delta-good" : "lab-delta-bad";
        } else if (m.lowerBetter === false) {
          deltaCls = (diff > 0 && cSt !== "critical") ? "lab-delta-good" : "lab-delta-bad";
        } else {
          deltaCls = "lab-delta-neutral";
        }
      }
      rows.push(`
        <tr>
          <td><strong>${escapeHtml(m.label)}</strong> <small>(${escapeHtml(unit)})</small></td>
          <td>${pVal.toFixed(dec)}</td>
          <td><strong>${cVal.toFixed(dec)}</strong></td>
          <td><span class="lab-delta ${deltaCls}">${escapeHtml(arrow)}${!isEq ? ` (${pct > 0 ? "+" : ""}${Math.round(pct)}%)` : ""}</span></td>
        </tr>
      `);
    }
  });

  return `
    <div class="lab-compare-card">
      <div class="lab-compare-head">
        <div>
          <div class="lab-interp-sec-title" style="margin:0;">So sánh xu hướng với phiếu ${escapeHtml(compareEntry.dateStr)}</div>
          <div class="lab-interp-src">${escapeHtml(compareEntry.label || "Phiếu đã lưu")} → Phiếu đang nhập</div>
        </div>
        <button type="button" class="action-btn" id="labInterpCloseCompareBtn" style="min-height:44px;padding:0 10px;">Đóng</button>
      </div>
      ${rows.length ? `
        <div style="overflow-x:auto;margin-top:8px;">
          <table class="lab-compare-table">
            <thead>
              <tr><th>Chỉ số</th><th>Trước (${escapeHtml(compareEntry.dateStr.slice(5))})</th><th>Hiện tại</th><th>Chênh lệch</th></tr>
            </thead>
            <tbody>${rows.join("")}</tbody>
          </table>
        </div>
      ` : `<p class="lab-interp-note" style="margin-top:8px;">Chưa có chỉ số trùng nhau giữa phiếu đang nhập và phiếu ngày ${escapeHtml(compareEntry.dateStr)}. Hãy nhập các chỉ số tương ứng ở trên để so sánh.</p>`}
    </div>
  `;
}

function renderLabHistorySection(currentEval, ctx) {
  const history = getLabHistoryList();
  const compareEntry = ctx.compareId ? history.find(x => x.id === ctx.compareId) : null;
  const compareHtml = compareEntry ? renderLabCompareCard(currentEval, ctx, compareEntry) : "";

  if (!history.length) {
    return `
      <div class="lab-history-empty">
        Chưa có phiếu xét nghiệm nào lưu trên máy. Sau khi nhập chỉ số, bấm <strong>Lưu lịch sử cục bộ</strong> để theo dõi xu hướng qua các kỳ khám (tối đa ${MAX_LAB_HISTORY} phiếu, hỗ trợ sao lưu JSON).
      </div>
    `;
  }

  return `
    ${compareHtml}
    <div class="lab-interp-section" style="margin-top:14px;">
      <div class="lab-interp-sec-title">Lịch sử phiếu xét nghiệm trên máy (${history.length}/${MAX_LAB_HISTORY})</div>
      <div class="lab-history-list">
        ${history.map(item => {
          const isComparing = ctx.compareId === item.id;
          const live = evaluateLabPanel(item);
          const heldCount = live.suspectInputs.length + live.invalidInputs.length;
          return `
            <div class="lab-history-item ${isComparing ? "is-comparing" : ""}">
              <div class="lab-history-top">
                <div>
                  <div class="lab-history-title">${escapeHtml(item.dateStr)} · ${escapeHtml(item.label || "Phiếu xét nghiệm")}</div>
                  <div class="lab-history-meta">${live.enteredCount} chỉ số${live.criticals.length ? ` · <strong style="color:var(--red);">${live.criticals.length} cảnh báo đỏ</strong>` : ""}${live.abnormalCount ? ` · ${live.abnormalCount} bất thường` : (live.enteredCount ? " · Bình thường" : "")}${heldCount ? ` · <strong style="color:var(--amber);">${heldCount} số cần xem lại đơn vị</strong>` : ""}</div>
                  ${item.summaryText && !heldCount ? `<div class="lab-interp-src" style="margin-top:2px;">${escapeHtml(item.summaryText)}</div>` : ""}
                </div>
              </div>
              <div class="lab-history-actions">
                <button type="button" class="action-btn" data-lab-hist-load="${escapeHtml(item.id)}" style="min-height:44px;padding:0 10px;font-size:12.5px;">Mở lại</button>
                <button type="button" class="action-btn ${isComparing ? "primary" : ""}" data-lab-hist-compare="${escapeHtml(item.id)}" style="min-height:44px;padding:0 10px;font-size:12.5px;">${isComparing ? "Đang so sánh" : "So sánh"}</button>
                <button type="button" class="action-btn" data-lab-hist-del="${escapeHtml(item.id)}" style="min-height:44px;padding:0 10px;font-size:12.5px;color:var(--red,#dc2626);">Xóa</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function buildLabInterpSummaryText(evalRes, ctx) {
  const lines = [
    `TÓM TẮT PHIẾU XÉT NGHIỆM (${ctx.sex === "male" ? "Nam" : "Nữ"}, ${ctx.age || "?"} tuổi, ${ctx.fasting ? "nhịn đói" : "không nhịn đói"})`,
    "----------------------------------------"
  ];
  evalRes.results.forEach(r => {
    lines.push(`• ${r.label}: ${r.valueDisplay} — [${r.badge}]`);
  });
  [...evalRes.suspectInputs, ...evalRes.invalidInputs].forEach(x => {
    lines.push(`• ${x.label}: ${x.raw} — [Chưa đọc được: cần xem lại số/đơn vị trên phiếu]`);
  });
  if (evalRes.questions.length) {
    lines.push("", "CÂU HỎI CẦN HỎI BÁC SĨ:");
    evalRes.questions.forEach((q, i) => lines.push(`${i + 1}. ${q}`));
  }
  lines.push("", "(Chỉ mang tính tham khảo từ Y Khoa Thực Chứng — không thay thế chẩn đoán bác sĩ)");
  return lines.join("\n");
}

function renderLabInterpResultsInner() {
  const ctx = getLabInterpState();
  const missing = getMissingLabContext(ctx);
  if (missing.length) {
    return `
      <div class="info-callout">
        <p class="detail-p" style="margin:0;"><strong>Để đọc kết quả, hãy ${escapeHtml(missing.join(", "))}.</strong> Ngưỡng của nhiều chỉ số thay đổi theo giới tính, tuổi và thai kỳ.</p>
      </div>
    `;
  }
  const res = evaluateLabPanel(ctx);

  const suspectHtml = res.suspectInputs.length ? `
    <div class="caution-box" role="alert" style="margin-bottom:10px;">
      <h3 class="caution-title">Kiểm tra lại đơn vị (${res.suspectInputs.length} chỉ số chưa được đọc)</h3>
      ${res.suspectInputs.map(x => `
        <div class="lab-interp-suspect">
          <p class="detail-p" style="margin:0;"><strong>${escapeHtml(x.label)}:</strong> có phải phiếu ghi <strong>${escapeHtml(x.raw)} ${escapeHtml(x.otherUnit)}</strong> chứ không phải ${escapeHtml(x.raw)} ${escapeHtml(x.unit)}?</p>
          ${x.key === "glucose" ? `<p class="detail-p" style="margin:4px 0 0;">Nếu người bệnh đang vã mồ hôi, run, lơ mơ, hoặc khát nhiều kèm thở nhanh: gọi <strong>115</strong> ngay, đừng chờ xem lại số.</p>` : ""}
          <div class="lab-interp-suspect-actions">
            <button type="button" class="action-btn primary" data-lab-unit-switch="${escapeHtml(x.key)}">Đúng, là ${escapeHtml(x.otherUnit)}</button>
            ${x.canKeep ? `<button type="button" class="action-btn" data-lab-unit-keep="${escapeHtml(x.key)}">Không, đúng là ${escapeHtml(x.unit)}</button>` : ""}
          </div>
        </div>
      `).join("")}
    </div>
  ` : "";

  const invalidHtml = suspectHtml + (res.invalidInputs.length ? `
    <div class="lab-interp-cluster" style="margin-bottom:10px;border-left:3px solid var(--warning, #d97706);">
      <div class="lab-interp-cluster-title">Cần kiểm tra lại ${res.invalidInputs.length} giá trị chưa hợp lệ</div>
      <ul class="lab-interp-list">
        ${res.invalidInputs.map(inv => `<li><strong>${escapeHtml(inv.label)} (${escapeHtml(inv.raw)}):</strong> ${escapeHtml(inv.reason)}</li>`).join("")}
      </ul>
    </div>
  ` : "");

  if (res.enteredCount === 0) {
    return `
      ${invalidHtml}
      <div class="empty-state" style="padding:18px 12px;">
        <div class="empty-title">Nhập ít nhất 1 chỉ số hợp lệ từ phiếu xét nghiệm</div>
        <div class="empty-sub">Kết quả phân tầng nguy cơ, tự tính Non-HDL-C, eGFR CKD-EPI 2021 và câu hỏi hỏi bác sĩ sẽ hiện ngay tại đây (100% xử lý cục bộ trên máy của bạn).</div>
      </div>
    `;
  }

  const critHtml = res.criticals.length ? `
    <div class="lab-interp-critical">
      <div class="lab-interp-critical-title">CẢNH BÁO ĐỎ — CẦN KHÁM SỚM (${res.criticals.length} chỉ số)</div>
      <ul class="lab-interp-list">
        ${res.criticals.map(c => `<li><strong>${escapeHtml(c.label)} (${escapeHtml(c.valueDisplay)}):</strong> ${escapeHtml(c.note)}</li>`).join("")}
      </ul>
    </div>
  ` : "";

  const clustersHtml = res.clusters.length ? `
    <div class="lab-interp-section">
      <div class="lab-interp-sec-title">Gom cụm bất thường cần lưu ý (${res.clusters.length})</div>
      ${res.clusters.map(cl => `
        <div class="lab-interp-cluster">
          <div class="lab-interp-cluster-title">${escapeHtml(cl.title)}</div>
          <p class="lab-interp-cluster-desc">${escapeHtml(cl.summary)}</p>
          <div class="related-chips" style="margin-top:6px;">
            ${(cl.diseaseIds || []).map(id => {
              const d = typeof findDisease === "function" ? findDisease(id) : null;
              return d ? `<button type="button" class="related-chip" data-open-type="disease" data-open-id="${escapeHtml(d.id)}">${escapeHtml(d.name)}</button>` : "";
            }).join("")}
            ${(cl.tipIds || []).map(id => {
              const t = typeof findTip === "function" ? findTip(id) : null;
              return t ? `<button type="button" class="related-chip" data-open-type="tip" data-open-id="${escapeHtml(t.id)}">${escapeHtml(t.title)}</button>` : "";
            }).join("")}
          </div>
        </div>
      `).join("")}
    </div>
  ` : (res.abnormalCount === 0 && !res.suspectInputs.length && !res.invalidInputs.length ? `
    <div class="lab-interp-ok-banner">
      Tất cả ${res.enteredCount} chỉ số đã nhập đều nằm trong ngưỡng bình thường / mục tiêu chung. Hãy đối chiếu thêm khoảng tham chiếu in trên phiếu của phòng xét nghiệm.
    </div>
  ` : "");

  const itemsHtml = res.results.map(r => {
    const cls = r.status === "critical" ? "lab-badge-crit" : r.status === "high" ? "lab-badge-high" : r.status === "borderline" ? "lab-badge-warn" : "lab-badge-ok";
    return `
      <div class="lab-interp-item">
        <div class="lab-interp-item-top">
          <button type="button" class="lab-interp-link" data-open-type="lab" data-open-id="${escapeHtml(r.labId)}">${escapeHtml(r.label)} →</button>
          <span class="lab-badge ${cls}">${escapeHtml(r.badge)}</span>
        </div>
        <div class="lab-interp-val">${escapeHtml(r.valueDisplay)}</div>
        <p class="lab-interp-note">${escapeHtml(r.note)}</p>
        <div class="lab-interp-src">Nguồn: ${escapeHtml(r.source)}</div>
      </div>
    `;
  }).join("");

  const actionsHtml = `
    <div class="lab-interp-actions">
      <button type="button" class="action-btn primary" id="labInterpPrevisitBtn">Chuyển sang Phiếu đi khám</button>
      <button type="button" class="action-btn" id="labInterpCopyBtn">Sao chép tóm tắt</button>
    </div>
    <div class="lab-interp-savebar">
      <input type="date" class="lab-interp-input" id="labInterpDate" value="${escapeHtml(ctx.dateStr || getTodayLabDateStr())}" aria-label="Ngày làm xét nghiệm" />
      <input type="text" class="lab-interp-input" id="labInterpNote" placeholder="Ghi chú (vd: Khám định kỳ BV...)" value="${escapeHtml(ctx.noteLabel || "")}" maxlength="80" />
      <button type="button" class="action-btn" id="labInterpSaveBtn">Lưu lịch sử cục bộ</button>
    </div>
  `;

  const questionsHtml = res.questions.length ? `
    <div class="lab-interp-section">
      <div class="lab-interp-sec-title">Gợi ý Câu hỏi cần hỏi bác sĩ</div>
      <ol class="lab-interp-qlist">
        ${res.questions.map(q => `<li>${escapeHtml(q)}</li>`).join("")}
      </ol>
      ${actionsHtml}
    </div>
  ` : `
    <div class="lab-interp-section" style="margin-top:10px;">
      ${actionsHtml}
    </div>
  `;

  return `
    ${invalidHtml}
    ${critHtml}
    ${clustersHtml}
    <div class="lab-interp-section">
      <div class="lab-interp-sec-title">Chi tiết từng chỉ số (${res.enteredCount})</div>
      ${itemsHtml}
    </div>
    ${questionsHtml}
    <div class="disclaimer-strip" style="margin-top:10px;">
      <div class="disclaimer-row">
        <span class="disclaimer-icon">${ICONS.shield}</span>
        <p class="disclaimer-text">
          <strong>Miễn trừ trách nhiệm:</strong> Khoảng tham chiếu có thể chênh lệch nhẹ theo từng máy xét nghiệm và phòng xét nghiệm. Công cụ hỗ trợ đọc hiểu theo guideline (ADA 2026, ESC/EAS 2025, KDIGO 2024, ATA, WHO 2024, Bộ Y tế VN), không thay thế chẩn đoán lâm sàng.
        </p>
      </div>
    </div>
  `;
}

function updateLabInterpreterResultsOnly() {
  const ctx = getLabInterpState();
  const el = document.getElementById("labInterpreterResults");
  if (el) {
    el.innerHTML = renderLabInterpResultsInner();
    if (typeof annotateGlossaryTerms === "function") annotateGlossaryTerms(el);
  }
  const histEl = document.getElementById("labHistoryContainer");
  if (histEl) {
    histEl.innerHTML = renderLabHistorySection(evaluateLabPanel(ctx), ctx);
    if (typeof annotateGlossaryTerms === "function") annotateGlossaryTerms(histEl);
  }
}

function renderLabInterpreterTool() {
  const ctx = getLabInterpState();
  const activePreset = getActiveLabPreset(ctx);

  const groupsHtml = LAB_INTERP_FIELDS.map(g => {
    const hasEnteredVal = g.items.some(it => ctx.values[it.key] != null && String(ctx.values[it.key]).trim() !== "");
    return `
    <details class="lab-interp-group" ${(g.openDefault || hasEnteredVal) ? "open" : ""}>
      <summary class="lab-interp-group-sum">${escapeHtml(g.groupTitle)}</summary>
      <div class="lab-interp-grid lab-interp-grid-values">
        ${g.items.map(item => {
          const isConv = isLabConvUnit(ctx, item.key);
          const ph = isConv ? item.placeholderConv : item.placeholderSi;
          const curVal = ctx.values[item.key] != null ? ctx.values[item.key] : "";
          const inputId = `labField_${item.key}`;
          const unitHtml = item.siUnit === item.convUnit
            ? `<span class="lab-interp-unit-fixed">${escapeHtml(item.siUnit)}</span>`
            : `<select class="lab-interp-unit" data-lab-unit-key="${item.key}" aria-label="Đơn vị của ${escapeHtml(item.label)}">
                <option value="si" ${isConv ? "" : "selected"}>${escapeHtml(item.siUnit)}</option>
                <option value="conv" ${isConv ? "selected" : ""}>${escapeHtml(item.convUnit)}</option>
              </select>`;
          return `
            <div class="lab-interp-field">
              <label class="lab-interp-lbl" for="${inputId}">${escapeHtml(item.label)}</label>
              <div class="lab-interp-inputrow">
                <input type="number" inputmode="decimal" step="${item.step}" class="lab-interp-input" id="${inputId}" data-lab-key="${item.key}" placeholder="${escapeHtml(ph)}" value="${escapeHtml(curVal)}" />
                ${unitHtml}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </details>
  `;
  }).join("");

  return `
    <div class="calc-block" id="labInterpreterCard">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <h2 class="calc-title" style="margin:0;">Đọc phiếu xét nghiệm</h2>
        <button type="button" class="action-btn" id="labInterpResetBtn" style="min-height:44px;padding:0 10px;">Xóa nhập</button>
      </div>
      <p class="calc-desc" style="margin-top:6px;">Nhập nhanh các chỉ số trên phiếu khám tổng quát (bỏ trống mục không làm) để tự tính <strong>Non-HDL-C</strong>, <strong>eGFR CKD-EPI 2021</strong>, phân tầng <strong>KDIGO 2024</strong> và gom cụm bất thường. 100% xử lý cục bộ.</p>

      <div class="lab-interp-ctx">
        <label class="lab-interp-field">
          <span class="lab-interp-lbl">Giới tính</span>
          <select class="lab-interp-input" id="labInterpSex">
            <option value="" ${ctx.sex ? "" : "selected"}>— Chọn —</option>
            <option value="female" ${ctx.sex === "female" ? "selected" : ""}>Nữ</option>
            <option value="male" ${ctx.sex === "male" ? "selected" : ""}>Nam</option>
          </select>
        </label>
        <label class="lab-interp-field">
          <span class="lab-interp-lbl">Tuổi (18–100)</span>
          <input type="number" inputmode="numeric" min="18" max="100" class="lab-interp-input" id="labInterpAge" placeholder="vd: 45" value="${escapeHtml(ctx.age)}" />
        </label>
        <label class="lab-interp-field">
          <span class="lab-interp-lbl">Tình trạng lấy mẫu</span>
          <select class="lab-interp-input" id="labInterpFasting">
            <option value="1" ${ctx.fasting ? "selected" : ""}>Nhịn đói ≥8 giờ</option>
            <option value="0" ${!ctx.fasting ? "selected" : ""}>Không nhịn đói</option>
          </select>
        </label>
        ${ctx.sex === "female" ? `
          <label class="lab-interp-field">
            <span class="lab-interp-lbl">Thai kỳ</span>
            <select class="lab-interp-input" id="labInterpPreg">
              <option value="none" ${ctx.pregnancy === "none" ? "selected" : ""}>Không mang thai</option>
              ${ctx.pregnancy === "unspecified" ? `<option value="unspecified" selected>Đang mang thai — chọn quý</option>` : ""}
              <option value="t1" ${ctx.pregnancy === "t1" ? "selected" : ""}>Quý 1 (tuần 1–12)</option>
              <option value="t23" ${ctx.pregnancy === "t23" ? "selected" : ""}>Quý 2–3</option>
            </select>
          </label>
        ` : ""}
      </div>

      <div class="segmented" style="margin:10px 0 12px;" role="group" aria-label="Đặt nhanh đơn vị cho cả phiếu">
        <button type="button" class="segment-btn ${activePreset === "si" ? "active" : ""}" data-lab-unit-sys="si">Phiếu Việt Nam (mmol/L)</button>
        <button type="button" class="segment-btn ${activePreset === "conv" ? "active" : ""}" data-lab-unit-sys="conv">Phiếu kiểu Mỹ (mg/dL)</button>
      </div>
      <p class="calc-note" style="margin:0 0 10px;">Đối chiếu đơn vị in trên phiếu với ô đơn vị cạnh từng chỉ số. HbA1c mặc định là %.</p>

      ${groupsHtml}

      <div id="labInterpreterResults" style="margin-top:12px;">
        ${renderLabInterpResultsInner()}
      </div>
      <div id="labHistoryContainer">
        ${renderLabHistorySection(evaluateLabPanel(ctx), ctx)}
      </div>
    </div>
  `;
}

// Đổi đơn vị của một chỉ số: giữ nguyên con số đã gõ, chỉ đọc lại theo đơn vị mới
function setLabFieldUnit(key, unit) {
  const ctx = getLabInterpState();
  ctx.units[key] = unit === "conv" ? "conv" : "si";
  delete ctx.unitConfirmed[key];
  if (typeof renderMain === "function") renderMain();
}

// Đổi đơn vị cả phiếu: số đang đọc được thì quy đổi; số đang bị nghi sai đơn vị thì giữ nguyên để đọc lại
function applyLabUnitPreset(system) {
  const ctx = getLabInterpState();
  const nextUnits = buildLabUnitPreset(system);
  const evalRes = evaluateLabPanel(ctx);
  const held = new Set([...evalRes.suspectInputs, ...evalRes.invalidInputs].map(x => x.key));
  LAB_INTERP_FIELDS.forEach(g => g.items.forEach(item => {
    const nowConv = isLabConvUnit(ctx, item.key);
    const nextConv = nextUnits[item.key] === "conv";
    if (nowConv === nextConv || held.has(item.key)) return;
    const raw = labNum(ctx.values[item.key], LAB_PHYSIO_BOUNDS_SI[item.key].allowZero);
    if (!Number.isFinite(raw)) return;
    const converted = nextConv ? item.fromSi(raw) : item.toSi(raw);
    ctx.values[item.key] = String(Math.round(converted * 100) / 100);
  }));
  ctx.units = nextUnits;
  ctx.unitConfirmed = {};
  if (typeof renderMain === "function") renderMain();
}

// Event delegation for Lab Interpreter (100% live, zero focus loss)
if (typeof document !== "undefined") {
  document.addEventListener("input", e => {
    const t = e.target;
    if (!t) return;
    if (t.matches && t.matches("[data-lab-key]")) {
      const ctx = getLabInterpState();
      ctx.values[t.dataset.labKey] = t.value;
      updateLabInterpreterResultsOnly();
    } else if (t.id === "labInterpAge") {
      getLabInterpState().age = t.value;
      updateLabInterpreterResultsOnly();
    } else if (t.id === "labInterpNote") {
      getLabInterpState().noteLabel = t.value;
    }
  });

  document.addEventListener("change", e => {
    const t = e.target;
    if (!t) return;
    if (t.id === "labInterpSex") {
      const ctx = getLabInterpState();
      ctx.sex = t.value;
      if (ctx.sex !== "female") ctx.pregnancy = "none";
      if (typeof renderMain === "function") renderMain();
    } else if (t.dataset && t.dataset.labUnitKey) {
      setLabFieldUnit(t.dataset.labUnitKey, t.value);
    } else if (t.id === "labInterpFasting") {
      getLabInterpState().fasting = t.value === "1";
      updateLabInterpreterResultsOnly();
    } else if (t.id === "labInterpPreg") {
      getLabInterpState().pregnancy = t.value;
      updateLabInterpreterResultsOnly();
    } else if (t.id === "labInterpDate") {
      getLabInterpState().dateStr = t.value || getTodayLabDateStr();
    }
  });

  document.addEventListener("click", e => {
    const unitBtn = e.target.closest && e.target.closest("[data-lab-unit-sys]");
    if (unitBtn) {
      applyLabUnitPreset(unitBtn.dataset.labUnitSys === "conv" ? "conv" : "si");
      return;
    }

    const switchBtn = e.target.closest && e.target.closest("[data-lab-unit-switch]");
    if (switchBtn) {
      const key = switchBtn.dataset.labUnitSwitch;
      setLabFieldUnit(key, isLabConvUnit(getLabInterpState(), key) ? "si" : "conv");
      return;
    }

    const keepBtn = e.target.closest && e.target.closest("[data-lab-unit-keep]");
    if (keepBtn) {
      const ctx = getLabInterpState();
      const key = keepBtn.dataset.labUnitKeep;
      ctx.unitConfirmed[key] = labConfirmToken(ctx.values[key], isLabConvUnit(ctx, key));
      updateLabInterpreterResultsOnly();
      return;
    }

    if (e.target.closest && e.target.closest("#labInterpResetBtn")) {
      const ctx = getLabInterpState();
      const previous = ctx.values;
      ctx.values = {};
      if (typeof renderMain === "function") renderMain();
      showUndoToast("Đã xóa các chỉ số xét nghiệm", () => { ctx.values = previous; });
      return;
    }

    if (e.target.closest && e.target.closest("#labInterpSaveBtn")) {
      saveCurrentLabEntry();
      return;
    }

    if (e.target.closest && e.target.closest("#labInterpPrevisitBtn")) {
      exportLabToPrevisit();
      return;
    }

    if (e.target.closest && e.target.closest("#labInterpCloseCompareBtn")) {
      getLabInterpState().compareId = "";
      updateLabInterpreterResultsOnly();
      return;
    }

    const loadHistBtn = e.target.closest && e.target.closest("[data-lab-hist-load]");
    if (loadHistBtn) {
      loadLabHistoryEntry(loadHistBtn.dataset.labHistLoad);
      return;
    }

    const cmpHistBtn = e.target.closest && e.target.closest("[data-lab-hist-compare]");
    if (cmpHistBtn) {
      const ctx = getLabInterpState();
      const targetId = cmpHistBtn.dataset.labHistCompare;
      ctx.compareId = ctx.compareId === targetId ? "" : targetId;
      updateLabInterpreterResultsOnly();
      return;
    }

    const delHistBtn = e.target.closest && e.target.closest("[data-lab-hist-del]");
    if (delHistBtn) {
      deleteLabHistoryEntry(delHistBtn.dataset.labHistDel);
      return;
    }

    if (e.target.closest && e.target.closest("#labInterpCopyBtn")) {
      const ctx = getLabInterpState();
      const res = evaluateLabPanel(ctx);
      const text = buildLabInterpSummaryText(res, ctx);
      if (typeof copyTextToClipboard === "function") {
        copyTextToClipboard(text);
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          if (typeof showToast === "function") showToast("Đã sao chép tóm tắt xét nghiệm");
        }).catch(() => {
          if (typeof showToast === "function") showToast("Không thể sao chép — vui lòng chọn và sao chép thủ công");
        });
      }
      return;
    }
  });
}
