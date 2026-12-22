// [FIX] Hàm đọc số dương/hợp lệ chặt chẽ, không lặng lẽ thay bằng giá trị mặc định ảo khi ô đang rỗng
function parseFiniteNumber(val) {
  if (val === null || val === undefined || String(val).trim() === "") return NaN;
  const n = Number(String(val).trim().replace(",", "."));
  return Number.isFinite(n) ? n : NaN;
}

function computeMetrics() {
  const c = state.calc;
  const h = parseFiniteNumber(c.heightCm);
  const w = parseFiniteNumber(c.weightKg);
  const waist = parseFiniteNumber(c.waistCm);
  const age = parseFiniteNumber(c.age);
  const act = parseFiniteNumber(c.activity);
  const waterMinRaw = parseFiniteNumber(c.waterActivityMin);

  const hasWaist = String(c.waistCm == null ? "" : c.waistCm).trim() !== "";
  if (c.sex !== "male" && c.sex !== "female") {
    return { valid: false, reason: "Hãy chọn giới tính rồi nhập tuổi, chiều cao và cân nặng của bạn để xem kết quả." };
  }

  // [FIX] Báo lỗi rõ khi thông số cơ thể rỗng hoặc ngoài biên sinh lý thay vì tự điền ngầm
  if (!Number.isFinite(h) || h < 100 || h > 230 ||
      !Number.isFinite(w) || w < 25 || w > 220 ||
      (hasWaist && (!Number.isFinite(waist) || waist < 40 || waist > 180)) ||
      !Number.isFinite(age) || age < 15 || age > 100) {
    return {
      valid: false,
      reason: "Vui lòng nhập đầy đủ chỉ số hợp lệ: Tuổi (15–100), Chiều cao (100–230 cm), Cân nặng (25–220 kg). Vòng eo (40–180 cm) có thể để trống."
    };
  }

  const safeAct = Number.isFinite(act) && act >= 1.1 && act <= 2.5 ? act : 1.55;
  const waterMin = Number.isFinite(waterMinRaw) ? Math.max(0, Math.min(240, waterMinRaw)) : 0;

  const bmi = w / ((h / 100) * (h / 100));
  let bmiLabel = "Bình thường";
  let bmiBadgeClass = "badge-grade-a";
  if (bmi < 18.5) { bmiLabel = "Thiếu cân"; bmiBadgeClass = "badge-grade-b"; }
  else if (bmi < 23.0) { bmiLabel = "Bình thường (Châu Á)"; bmiBadgeClass = "badge-grade-a"; }
  else if (bmi < 25.0) { bmiLabel = "Thừa cân (Nguy cơ tăng)"; bmiBadgeClass = "badge-grade-b"; }
  else if (bmi < 30.0) { bmiLabel = "Béo phì độ I"; bmiBadgeClass = "badge-red"; }
  else { bmiLabel = "Béo phì độ II"; bmiBadgeClass = "badge-red"; }

  // Waist-to-Height Ratio (WHtR - NICE NG246)
  const whtr = waist / h;
  const maxHealthyWaist = Math.floor(h * 0.5);
  let whtrLabel = "Mỡ nội tạng khỏe mạnh";
  let whtrBadgeClass = "badge-grade-a";
  if (whtr < 0.40) { whtrLabel = "Thấp (Có thể thiếu cân)"; whtrBadgeClass = "badge-grade-b"; }
  else if (whtr < 0.50) { whtrLabel = "Mỡ nội tạng khỏe mạnh"; whtrBadgeClass = "badge-grade-a"; }
  else if (whtr < 0.60) { whtrLabel = "Tăng mỡ nội tạng (Nguy cơ tăng)"; whtrBadgeClass = "badge-grade-b"; }
  else { whtrLabel = "Mỡ nội tạng cao (Nguy cơ cao)"; whtrBadgeClass = "badge-red"; }

  // Mifflin-St Jeor BMR
  const bmr = c.sex === "male"
    ? (10 * w) + (6.25 * h) - (5 * age) + 5
    : (10 * w) + (6.25 * h) - (5 * age) - 161;
  const tdee = bmr * safeAct;
  let targetCal = tdee;
  let lowTdeeLossWarning = false;
  if (c.goal === "loss") {
    if (tdee <= 1200 || bmi < 18.5) {
      targetCal = tdee;
      lowTdeeLossWarning = true;
    } else {
      targetCal = Math.max(1200, tdee - 400);
    }
  } else if (c.goal === "gain") {
    targetCal = tdee + 300;
  }

  // Protein range based on activity/goal (ISSN / NIH)
  let protMin = 0.8, protMax = 1.0;
  if (age >= 65) { protMin = 1.0; protMax = 1.2; }
  if (safeAct >= 1.55 || c.goal !== "maintain") { protMin = 1.2; protMax = 1.6; }
  if (safeAct >= 1.725 && c.goal === "gain") { protMin = 1.6; protMax = 2.0; }

  // Water estimate: ~32 ml/kg + ~350 ml per 30 min exercise
  const baseWaterMl = w * 32;
  const exerciseWaterMl = (waterMin / 30) * 350;
  const totalWaterL = (baseWaterMl + exerciseWaterMl) / 1000;

  return {
    valid: true,
    lowTdeeLossWarning,
    bmiNum: bmi,
    bmi: bmi.toFixed(1),
    bmiLabel,
    bmiBadgeClass,
    hasWaist,
    whtr: hasWaist ? whtr.toFixed(2) : "",
    whtrLabel,
    whtrBadgeClass,
    maxHealthyWaist,
    waist,
    age,
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    targetCal: Math.round(targetCal),
    protLow: Math.round(w * protMin),
    protHigh: Math.round(w * protMax),
    protPerKg: `${protMin.toFixed(1)}–${protMax.toFixed(1)} g/kg`,
    waterLow: Math.max(0.5, totalWaterL - 0.2).toFixed(1),
    waterHigh: (totalWaterL + 0.2).toFixed(1)
  };
}

function computeFindrisc() {
  const c = state.calc;
  const f = state.findrisc;
  const m = computeMetrics();
  if (!m.valid) {
    return { valid: false, reason: m.reason };
  }
  if (!m.hasWaist) {
    return { valid: false, reason: "Hãy nhập vòng eo (cm): đây là một trong 8 tiêu chí của thang FINDRISC." };
  }
  const unanswered = ["activityDaily", "vegDaily", "bpMeds", "highGlucose", "familyHistory"].filter(k => !f[k]).length;
  if (unanswered) {
    return { valid: false, reason: `Còn ${unanswered} câu hỏi chưa trả lời. Điểm chỉ được tính khi đã trả lời đủ.` };
  }
  const age = m.age;
  const bmi = m.bmiNum;
  const waist = m.waist;
  const isMale = c.sex === "male";

  const isAsian = (f.thresholdMode || "asian") === "asian";
  const pAge = age < 45 ? 0 : (age <= 54 ? 2 : (age <= 64 ? 3 : 4));
  const pBmi = isAsian
    ? (bmi < 23 ? 0 : (bmi < 25 ? 1 : 3))
    : (bmi < 25 ? 0 : (bmi <= 30 ? 1 : 3));
  const pWaist = isAsian
    ? (isMale
      ? (waist < 90 ? 0 : (waist <= 99 ? 3 : 4))
      : (waist < 80 ? 0 : (waist <= 87 ? 3 : 4)))
    : (isMale
      ? (waist < 94 ? 0 : (waist <= 102 ? 3 : 4))
      : (waist < 80 ? 0 : (waist <= 88 ? 3 : 4)));
  const pAct = f.activityDaily === "yes" ? 0 : 2;
  const pVeg = f.vegDaily === "yes" ? 0 : 1;
  const pBp = f.bpMeds === "yes" ? 2 : 0;
  const pGlu = f.highGlucose === "yes" ? 5 : 0;
  const pFam = f.familyHistory === "first" ? 5 : (f.familyHistory === "second" ? 3 : 0);

  const score = pAge + pBmi + pWaist + pAct + pVeg + pBp + pGlu + pFam;
  let band = "Nguy cơ thấp";
  let tenYearRisk = "Khoảng 1% (1/100 người) trong 10 năm";
  let badgeClass = "badge-grade-a";
  let advice = "Duy trì lối sống vận động đều đặn, ăn giàu chất xơ và kiểm tra sức khỏe định kỳ theo độ tuổi.";

  if (score >= 7 && score <= 11) {
    band = "Nguy cơ tăng nhẹ";
    tenYearRisk = "Khoảng 4% (1/25 người) trong 10 năm";
    badgeClass = "badge-grade-a";
    advice = "Tối ưu vòng eo (WHtR <0,50), đi bộ 10–15 phút sau bữa ăn và cân nhắc đo đường huyết đói/HbA1c khi khám định kỳ.";
  } else if (score >= 12 && score <= 14) {
    band = "Nguy cơ trung bình";
    tenYearRisk = "Khoảng 17% (1/6 người) trong 10 năm";
    badgeClass = "badge-grade-b";
    advice = "Nên xét nghiệm đường huyết đói và HbA1c sớm để tầm soát tiền đái tháo đường, đồng thời tăng vận động và giảm tinh bột tinh chế.";
  } else if (score >= 15 && score <= 20) {
    band = "Nguy cơ cao";
    tenYearRisk = "Khoảng 33% (1/3 người) trong 10 năm";
    badgeClass = "badge-red";
    advice = "Khuyến nghị khám bác sĩ và làm xét nghiệm HbA1c / đường huyết đói sớm; can thiệp lối sống tích cực giúp giảm tới 58% nguy cơ tiến triển (nghiên cứu DPP).";
  } else if (score > 20) {
    band = "Nguy cơ rất cao";
    tenYearRisk = "Khoảng 50% (1/2 người) trong 10 năm";
    badgeClass = "badge-red";
    advice = "Cần đến khám chuyên khoa Nội tiết và làm xét nghiệm đường huyết đói, HbA1c (hoặc nghiệm pháp dung nạp glucose OGTT) trong thời gian sớm nhất.";
  }

  const breakdown = [
    { label: `Độ tuổi (${age} tuổi)`, pts: pAge },
    { label: `BMI (${m.bmi} kg/m²)`, pts: pBmi },
    { label: `Vòng eo (${waist} cm, ${isMale ? "Nam" : "Nữ"})`, pts: pWaist },
    { label: "Vận động ≥30 phút/ngày", pts: pAct },
    { label: "Ăn rau xanh / trái cây mỗi ngày", pts: pVeg },
    { label: "Tiền sử dùng thuốc tăng huyết áp", pts: pBp },
    { label: "Từng phát hiện đường huyết cao", pts: pGlu },
    { label: "Tiền sử gia đình đái tháo đường", pts: pFam }
  ];

  if (age < 18) {
    advice = "Lưu ý: Thang điểm FINDRISC được chuẩn hóa cho người trưởng thành (≥18 tuổi); kết quả dưới 18 tuổi chỉ mang tính tham khảo. " + advice;
  }
  return { valid: true, score, band, tenYearRisk, badgeClass, advice, breakdown, bmiNum: bmi, whtr: m.whtr, isAsian };
}

function renderClinicalCalculators() {
  const mode = state.toolMode || "body";
  const toolNav = `
    <div class="chip-scroller" role="group" aria-label="Chọn nhóm công cụ lâm sàng">
      <button type="button" class="chip-btn ${mode === "body" ? "active" : ""}" data-tool-mode="body">BMI, WHtR &amp; TDEE</button>
      <button type="button" class="chip-btn ${mode === "vitals" ? "active" : ""}" data-tool-mode="vitals">Nhật ký chỉ số</button>
      <button type="button" class="chip-btn ${mode === "lab" ? "active" : ""}" data-tool-mode="lab">Đọc phiếu Xét nghiệm</button>
      <button type="button" class="chip-btn ${mode === "findrisc" ? "active" : ""}" data-tool-mode="findrisc">Nguy cơ tiểu đường (FINDRISC)</button>
      <button type="button" class="chip-btn ${mode === "checker" ? "active" : ""}" data-tool-mode="checker">Kiểm tra Thuốc &amp; Vi chất</button>
      <button type="button" class="chip-btn ${mode === "fever" ? "active" : ""}" data-tool-mode="fever">Tính liều Hạ sốt</button>
      <button type="button" class="chip-btn ${mode === "packyears" ? "active" : ""}" data-tool-mode="packyears">Bao-năm hút thuốc (LDCT)</button>
      <button type="button" class="chip-btn ${mode === "hbpm" ? "active" : ""}" data-tool-mode="hbpm">Trung bình Huyết áp 7 ngày</button>
      <button type="button" class="chip-btn ${mode === "egfr" ? "active" : ""}" data-tool-mode="egfr">Ước tính eGFR (CKD-EPI 2021)</button>
      <button type="button" class="chip-btn ${mode === "bodymap" ? "active" : ""}" data-tool-mode="bodymap">Bản đồ vùng đau</button>
    </div>
  `;

  if (mode === "vitals" && typeof renderVitalsTrackerTool === "function") return toolNav + renderVitalsTrackerTool();
  if (mode === "lab" && typeof renderLabInterpreterTool === "function") return toolNav + renderLabInterpreterTool();
  if (mode === "findrisc") return toolNav + renderFindriscTool();
  if (mode === "checker") return toolNav + renderInteractionChecker();
  if (mode === "fever") return toolNav + renderFeverTool();
  if (mode === "packyears") return toolNav + renderPackYearsTool();
  if (mode === "hbpm") return toolNav + renderHbpmTool();
  if (mode === "egfr") return toolNav + renderEgfrTool();
  if (mode === "bodymap" && typeof renderBodyPainMapTool === "function") return toolNav + renderBodyPainMapTool();

  const c = state.calc;
  const m = computeMetrics();

  return `
    ${toolNav}
    <div class="calc-block">
      <h2 class="calc-title">Thông số cơ thể của bạn</h2>
      <p class="calc-desc">Thay đổi các chỉ số bên dưới — kết quả BMI châu Á, Vòng eo/Chiều cao (WHtR), TDEE và nước cập nhật tức thì (và đồng bộ sang thang FINDRISC).</p>
      <div class="form-grid">
        <div class="form-field">
          <label class="form-label" for="calcSex">Giới tính sinh học</label>
          <select class="form-select" id="calcSex" data-calc-field="sex">
            <option value="" ${c.sex ? "" : "selected"}>— Chọn —</option>
            <option value="male" ${c.sex === "male" ? "selected" : ""}>Nam</option>
            <option value="female" ${c.sex === "female" ? "selected" : ""}>Nữ</option>
          </select>
        </div>
        <div class="form-field">
          <label class="form-label" for="calcAge">Tuổi (15–100)</label>
          <input type="number" inputmode="numeric" class="form-input" id="calcAge" data-calc-field="age" placeholder="vd: 45" min="15" max="100" value="${escapeHtml(c.age)}">
        </div>
        <div class="form-field">
          <label class="form-label" for="calcHeight">Chiều cao (cm)</label>
          <input type="number" inputmode="numeric" class="form-input" id="calcHeight" data-calc-field="heightCm" placeholder="vd: 160" min="100" max="230" value="${escapeHtml(c.heightCm)}">
        </div>
        <div class="form-field">
          <label class="form-label" for="calcWeight">Cân nặng (kg)</label>
          <input type="number" inputmode="decimal" class="form-input" id="calcWeight" data-calc-field="weightKg" placeholder="vd: 55" min="25" max="220" value="${escapeHtml(c.weightKg)}">
        </div>
        <div class="form-field full">
          <label class="form-label" for="calcWaist">Vòng eo ngang rốn (cm — đo cuối thì thở ra)</label>
          <input type="number" inputmode="decimal" class="form-input" id="calcWaist" data-calc-field="waistCm" placeholder="vd: 75 (có thể để trống)" min="40" max="180" value="${escapeHtml(c.waistCm)}">
        </div>
        <div class="form-field full">
          <label class="form-label" for="calcActivity">Mức độ vận động hằng tuần</label>
          <select class="form-select" id="calcActivity" data-calc-field="activity">
            <option value="1.2" ${Number(c.activity) === 1.2 ? "selected" : ""}>Ít vận động (ngồi văn phòng, ít tập)</option>
            <option value="1.375" ${Number(c.activity) === 1.375 ? "selected" : ""}>Nhẹ (tập nhẹ 1–3 buổi/tuần)</option>
            <option value="1.55" ${Number(c.activity) === 1.55 ? "selected" : ""}>Vừa phải (tập 3–5 buổi/tuần)</option>
            <option value="1.725" ${Number(c.activity) === 1.725 ? "selected" : ""}>Năng động (tập nặng 6–7 buổi/tuần)</option>
          </select>
        </div>
        <div class="form-field">
          <label class="form-label" for="calcGoal">Mục tiêu cân nặng</label>
          <select class="form-select" id="calcGoal" data-calc-field="goal">
            <option value="maintain" ${c.goal === "maintain" ? "selected" : ""}>Duy trì</option>
            <option value="loss" ${c.goal === "loss" ? "selected" : ""}>Giảm mỡ an toàn</option>
            <option value="gain" ${c.goal === "gain" ? "selected" : ""}>Tăng cơ</option>
          </select>
        </div>
        <div class="form-field">
          <label class="form-label" for="calcWaterMin">Tập đổ mồ hôi (phút/ngày)</label>
          <input type="number" inputmode="numeric" class="form-input" id="calcWaterMin" data-calc-field="waterActivityMin" placeholder="vd: 30" min="0" max="240" value="${escapeHtml(c.waterActivityMin)}">
        </div>
      </div>
    </div>

    <div class="calc-block" id="calcReadoutArea">
      ${renderCalcReadoutInner(m)}
    </div>
  `;
}

function renderCalcReadoutInner(m) {
  if (!m.valid) {
    return `<div class="caution-box"><p class="detail-p" style="margin:0;">${escapeHtml(m.reason)}</p></div>`;
  }
  const whtrHtml = !m.hasWaist ? `
    <h3 class="calc-title">1. Chỉ số Vòng eo / Chiều cao (WHtR — Chuẩn NICE)</h3>
    <p class="calc-note">Nhập vòng eo ở trên để xem chỉ số này. Với chiều cao của bạn, vòng eo nên dưới ${m.maxHealthyWaist} cm.</p>
  ` : `
    <h3 class="calc-title">1. Chỉ số Vòng eo / Chiều cao (WHtR — Chuẩn NICE)</h3>
    <div class="calc-result">
      <div class="calc-result-main">
        <span class="calc-value">${m.whtr}</span>
        <span class="badge ${m.whtrBadgeClass}">${escapeHtml(m.whtrLabel)}</span>
      </div>
      ${typeof renderWhtrGaugeSvg === "function" ? renderWhtrGaugeSvg(parseFloat(m.whtr)) : ""}
      <div class="calc-subgrid">
        <div>
          <span class="calc-sub-label">Vòng eo hiện tại</span>
          <span class="calc-sub-val">${m.waist} cm</span>
        </div>
        <div>
          <span class="calc-sub-label">Ngưỡng khỏe mạnh (&lt;0,50)</span>
          <span class="calc-sub-val">&lt; ${m.maxHealthyWaist} cm</span>
        </div>
      </div>
      <p class="calc-note">Theo khuyến cáo NICE NG246, giữ vòng eo nhỏ hơn một nửa chiều cao (WHtR &lt;0,50) nhạy hơn BMI trong phát hiện mỡ nội tạng ở người châu Á (kể cả khi BMI bình thường nhưng "béo bụng"): 0,40–0,49 Khỏe mạnh; 0,50–0,59 Nguy cơ tăng; ≥0,60 Nguy cơ tim mạch–chuyển hóa cao.</p>
    </div>
  `;
  return `
    ${whtrHtml}
    <h3 class="calc-title" style="margin-top:18px;">2. Chỉ số BMI (Chuẩn châu Á IDI &amp; WPRO)</h3>
    <div class="calc-result">
      <div class="calc-result-main">
        <span class="calc-value">${m.bmi} kg/m²</span>
        <span class="badge ${m.bmiBadgeClass}">${escapeHtml(m.bmiLabel)}</span>
      </div>
      ${typeof renderBmiGaugeSvg === "function" ? renderBmiGaugeSvg(m.bmiNum) : ""}
      <p class="calc-note">Ngưỡng châu Á: &lt;18,5 Thiếu cân; 18,5–22,9 Bình thường; 23,0–24,9 Thừa cân; ≥25,0 Béo phì. Luôn đọc kết hợp với WHtR vì BMI không phân biệt cơ bắp và mỡ bụng.</p>
    </div>

    <h3 class="calc-title" style="margin-top:18px;">3. Năng lượng (TDEE) &amp; Nhu cầu Protein</h3>
    <div class="calc-result">
      <div class="calc-result-main">
        <span class="calc-value">${m.tdee.toLocaleString("vi-VN")} kcal/ngày</span>
        <span class="badge badge-neutral">BMR: ${m.bmr.toLocaleString("vi-VN")} kcal</span>
      </div>
      <div class="calc-subgrid">
        <div>
          <span class="calc-sub-label">Mục tiêu gợi ý</span>
          <span class="calc-sub-val">${m.targetCal.toLocaleString("vi-VN")} kcal/ngày</span>
        </div>
        <div>
          <span class="calc-sub-label">Protein (${m.protPerKg})</span>
          <span class="calc-sub-val">${m.protLow}–${m.protHigh} g/ngày</span>
        </div>
      </div>
      ${m.lowTdeeLossWarning ? `
        <div class="caution-box" style="margin-top:10px;">
          <p class="detail-p" style="margin:0;"><strong>Lưu ý an toàn năng lượng:</strong> ${m.bmiNum < 18.5 ? "Chỉ số BMI của bạn đang ở mức thiếu cân (&lt;18,5)" : "Mức TDEE của bạn ≤1.200 kcal/ngày"} — hệ thống giữ nguyên mức calo duy trì để tránh suy dinh dưỡng và mất cơ. Hãy trao đổi bác sĩ hoặc chuyên gia dinh dưỡng trước khi cắt giảm năng lượng.</p>
        </div>
      ` : ""}
      <p class="calc-note">Tính theo công thức Mifflin-St Jeor (sai số tự nhiên ±10% tùy thành phần cơ thể và nội tiết). Người suy thận mạn không áp dụng mức đạm cao mà cần bác sĩ điều chỉnh riêng.</p>
    </div>

    <h3 class="calc-title" style="margin-top:18px;">4. Nhu cầu nước ước tính</h3>
    <div class="calc-result">
      <div class="calc-result-main">
        <span class="calc-value">${m.waterLow}–${m.waterHigh} lít/ngày</span>
        <span class="badge badge-accent">Bao gồm nước từ canh &amp; trái cây</span>
      </div>
      <p class="calc-note">Ước tính từ nền ~32 ml/kg cộng bù mồ hôi khi tập. Cần tăng thêm khi trời nắng nóng/sốt và tuyệt đối tuân theo hạn mức dịch của bác sĩ nếu mắc suy tim sung huyết hoặc suy thận mạn.</p>
    </div>
  `;
}

function renderFindriscTool() {
  const c = state.calc;
  const f = state.findrisc;
  const res = computeFindrisc();

  return `
    <div class="calc-block">
      <h2 class="calc-title">Thang đánh giá nguy cơ tiền đái tháo đường (FINDRISC)</h2>
      <p class="calc-desc">Bộ 8 câu hỏi chuẩn Phần Lan (thang 0–26 điểm) ước tính nguy cơ mắc đái tháo đường type 2 trong 10 năm tới. Thông số tuổi, chiều cao, cân nặng, vòng eo đồng bộ trực tiếp với tab Chỉ số cơ thể.</p>
      <div class="form-grid">
        <div class="form-field">
          <label class="form-label" for="finSex">Giới tính</label>
          <select class="form-select" id="finSex" data-calc-field="sex">
            <option value="" ${c.sex ? "" : "selected"}>— Chọn —</option>
            <option value="male" ${c.sex === "male" ? "selected" : ""}>Nam</option>
            <option value="female" ${c.sex === "female" ? "selected" : ""}>Nữ</option>
          </select>
        </div>
        <div class="form-field">
          <label class="form-label" for="finAge">Tuổi</label>
          <input type="number" inputmode="numeric" class="form-input" id="finAge" data-calc-field="age" placeholder="vd: 45" min="15" max="100" value="${escapeHtml(c.age)}">
        </div>
        <div class="form-field">
          <label class="form-label" for="finHeight">Chiều cao (cm)</label>
          <input type="number" inputmode="numeric" class="form-input" id="finHeight" data-calc-field="heightCm" placeholder="vd: 160" min="100" max="230" value="${escapeHtml(c.heightCm)}">
        </div>
        <div class="form-field">
          <label class="form-label" for="finWeight">Cân nặng (kg)</label>
          <input type="number" inputmode="decimal" class="form-input" id="finWeight" data-calc-field="weightKg" placeholder="vd: 55" min="25" max="220" value="${escapeHtml(c.weightKg)}">
        </div>
        <div class="form-field full">
          <label class="form-label" for="finWaist">Vòng eo ngang rốn (cm)</label>
          <input type="number" inputmode="decimal" class="form-input" id="finWaist" data-calc-field="waistCm" placeholder="vd: 75" min="40" max="180" value="${escapeHtml(c.waistCm)}">
        </div>
        <div class="form-field full">
          <label class="form-label" for="finThresholdMode">Ngưỡng nhân trắc BMI &amp; Vòng eo</label>
          <select class="form-select" id="finThresholdMode" data-findrisc-field="thresholdMode">
            <option value="asian" ${(f.thresholdMode || "asian") === "asian" ? "selected" : ""}>Chuẩn Châu Á – Việt Nam (BMI ≥23, eo nam ≥90 cm — Khuyến nghị)</option>
            <option value="european" ${f.thresholdMode === "european" ? "selected" : ""}>Thang gốc Phần Lan / Châu Âu (BMI ≥25, eo nam ≥94 cm)</option>
          </select>
        </div>
        <div class="form-field full">
          <label class="form-label" for="finAct">Vận động thể chất ít nhất 30 phút mỗi ngày?</label>
          <select class="form-select" id="finAct" data-findrisc-field="activityDaily">
            <option value="" ${f.activityDaily ? "" : "selected"}>— Chọn —</option>
            <option value="yes" ${f.activityDaily === "yes" ? "selected" : ""}>Có (≥30 phút/ngày — 0 điểm)</option>
            <option value="no" ${f.activityDaily === "no" ? "selected" : ""}>Không (&lt;30 phút/ngày — +2 điểm)</option>
          </select>
        </div>
        <div class="form-field full">
          <label class="form-label" for="finVeg">Tần suất ăn rau xanh hoặc trái cây?</label>
          <select class="form-select" id="finVeg" data-findrisc-field="vegDaily">
            <option value="" ${f.vegDaily ? "" : "selected"}>— Chọn —</option>
            <option value="yes" ${f.vegDaily === "yes" ? "selected" : ""}>Mỗi ngày (0 điểm)</option>
            <option value="no" ${f.vegDaily === "no" ? "selected" : ""}>Không ăn mỗi ngày (+1 điểm)</option>
          </select>
        </div>
        <div class="form-field full">
          <label class="form-label" for="finBp">Từng uống thuốc điều trị tăng huyết áp đều đặn?</label>
          <select class="form-select" id="finBp" data-findrisc-field="bpMeds">
            <option value="" ${f.bpMeds ? "" : "selected"}>— Chọn —</option>
            <option value="no" ${f.bpMeds === "no" ? "selected" : ""}>Không (0 điểm)</option>
            <option value="yes" ${f.bpMeds === "yes" ? "selected" : ""}>Có (+2 điểm)</option>
          </select>
        </div>
        <div class="form-field full">
          <label class="form-label" for="finGlu">Từng phát hiện đường huyết cao (khi khám, ốm hoặc thai kỳ)?</label>
          <select class="form-select" id="finGlu" data-findrisc-field="highGlucose">
            <option value="" ${f.highGlucose ? "" : "selected"}>— Chọn —</option>
            <option value="no" ${f.highGlucose === "no" ? "selected" : ""}>Không (0 điểm)</option>
            <option value="yes" ${f.highGlucose === "yes" ? "selected" : ""}>Có (+5 điểm)</option>
          </select>
        </div>
        <div class="form-field full">
          <label class="form-label" for="finFam">Người thân trong gia đình mắc đái tháo đường (type 1 hoặc 2)?</label>
          <select class="form-select" id="finFam" data-findrisc-field="familyHistory">
            <option value="" ${f.familyHistory ? "" : "selected"}>— Chọn —</option>
            <option value="no" ${f.familyHistory === "no" ? "selected" : ""}>Không có (0 điểm)</option>
            <option value="second" ${f.familyHistory === "second" ? "selected" : ""}>Có: Ông bà, cô chú, bác, anh chị em họ (+3 điểm)</option>
            <option value="first" ${f.familyHistory === "first" ? "selected" : ""}>Có: Cha, mẹ, anh chị em ruột hoặc con ruột (+5 điểm)</option>
          </select>
        </div>
      </div>
    </div>

    <div class="calc-block" id="findriscReadoutArea">
      ${renderFindriscReadoutInner(res)}
    </div>
  `;
}

function renderFindriscReadoutInner(res) {
  if (!res.valid) {
    return `<div class="caution-box"><p class="detail-p" style="margin:0;">${escapeHtml(res.reason)}</p></div>`;
  }
  return `
    <h3 class="calc-title">Kết quả ước tính FINDRISC</h3>
    <div class="calc-result">
      <div class="calc-result-main">
        <span class="calc-value">${res.score} / 26 điểm</span>
        <span class="badge ${res.badgeClass}">${escapeHtml(res.band)}</span>
      </div>
      ${typeof renderFindriscGaugeSvg === "function" ? renderFindriscGaugeSvg(res.score) : ""}
      ${res.isAsian ? "" : `<p class="detail-p" style="margin:8px 0 4px;"><strong>Xác suất 10 năm (theo nghiên cứu gốc tại Phần Lan):</strong> ${escapeHtml(res.tenYearRisk)}</p>`}
      <p class="calc-note" style="margin-top:4px;">${escapeHtml(res.advice)}</p>
      ${res.isAsian ? `
        <p class="calc-note" style="margin-top:6px;"><strong>Đang áp dụng hiệu chỉnh nhân trắc Châu Á:</strong> Điểm BMI tính từ ≥23 kg/m² và vòng eo nam từ ≥90 cm (nữ ≥80 cm) theo chuẩn WHO/ADA Châu Á để không bỏ sót nguy cơ chuyển hóa ở người Việt. Tỷ lệ phần trăm 10 năm không hiển thị vì chỉ được nghiên cứu với thang gốc châu Âu. Có thể chuyển về thang gốc Châu Âu ở ô phía trên để đối chiếu.</p>
      ` : ((res.bmiNum >= 23 && res.bmiNum < 25) ? `
        <p class="calc-note" style="color:var(--amber);margin-top:6px;"><strong>Lưu ý người châu Á:</strong> Thang FINDRISC gốc tính điểm BMI từ 25, nhưng theo ADA/WHO người châu Á có BMI 23,0–24,9 hoặc WHtR ≥0,50 (hiện tại ${res.whtr}) đã có nguy cơ chuyển hóa tăng và nên xét nghiệm HbA1c từ tuổi 35.</p>
      ` : "")}
    </div>

    <table class="food-table" style="margin-top:14px;">
      <thead>
        <tr>
          <th>Tiêu chí FINDRISC</th>
          <th style="text-align:right;">Điểm</th>
        </tr>
      </thead>
      <tbody>
        ${res.breakdown.map(b => `
          <tr>
            <td>${escapeHtml(b.label)}</td>
            <td class="num-col">+${b.pts}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>

    <div style="margin-top:14px;">
      <button type="button" class="crosslink-btn" style="width:100%;justify-content:center;" data-open-type="disease" data-open-id="t2dm">
        ${ICONS.link}<span>Xem chuyên khảo Đái tháo đường type 2 &amp; Ngưỡng HbA1c</span>
      </button>
    </div>
    <p class="calc-note" style="margin-top:10px;">Nguồn: Finnish Diabetes Association (Lindström &amp; Tuomilehto); ADA Standards of Care. Thang điểm chỉ mang tính sàng lọc nguy cơ, không thay thế xét nghiệm HbA1c hay đường huyết đói.</p>
  `;
}

// Lựa chọn hiện tại của công cụ kiểm tra tương tác; bỏ qua mã nhóm thuốc của bản trước v4.3
function getCheckerSelection() {
  const mc = state.multiChecker || {};
  return {
    items: (Array.isArray(mc.drugIds) ? mc.drugIds : []).filter(isCheckerItemId),
    nutrients: (Array.isArray(mc.nutrientIds) ? mc.nutrientIds : []).filter(id => Boolean(findNutrient(id)))
  };
}

const CHECKER_QUICK_ITEMS = ["paracetamol", "ibuprofen", "alcohol", "grapefruit", "tea-coffee", "herbal-unknown"];
const CHECKER_QUICK_NUTRIENTS = ["calcium", "iron", "magnesium", "vitamin-k2", "vitamin-d3", "vitamin-b12", "potassium", "zinc", "omega3", "vitamin-b9"];

function shortName(name) {
  return String(name || "").split("(")[0].trim();
}

function renderCheckerSuggestions(query) {
  const q = String(query || "").trim();
  if (q.length < 2) return "";
  const found = searchCheckerItems(q);
  if (!found.length) {
    return `
      <div class="checker-empty">
        <p class="detail-p" style="margin:0;"><strong>Không tìm thấy “${escapeHtml(q)}”.</strong> Hãy thử tên hoạt chất in trên vỏ hộp. Nếu vẫn không có, công cụ chưa có thuốc này: hãy hỏi dược sĩ.</p>
      </div>`;
  }
  const sel = getCheckerSelection();
  return `
    <ul class="checker-suggest-list">
      ${found.map(r => {
        const picked = (r.kind === "nutrient" ? sel.nutrients : sel.items).includes(r.id);
        return `
          <li>
            <button type="button" class="checker-suggest-btn" data-checker-pick="${escapeHtml(r.id)}" data-checker-kind="${r.kind}" ${picked ? "disabled" : ""}>
              <span class="checker-suggest-name">${escapeHtml(r.name)}</span>
              <span class="checker-suggest-note">${picked ? "Đã chọn" : escapeHtml(r.note)}</span>
            </button>
          </li>`;
      }).join("")}
    </ul>`;
}

function renderCheckerSources(sources) {
  if (!sources || !sources.length) return "";
  return `<p class="checker-source">Nguồn: ${sources.map(s => `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.name)}</a>`).join("; ")}</p>`;
}

function renderCheckerAlert(alert) {
  const pairs = alert.matches.map(m => m.map(x => shortName(x.name)).join(" + "));
  const shown = pairs.slice(0, 6);
  return `
    <div class="checker-alert">
      <p class="checker-alert-pair">${shown.map(escapeHtml).join("<br>")}${pairs.length > shown.length ? `<br>và ${pairs.length - shown.length} cặp khác` : ""}</p>
      <p class="detail-p" style="margin:2px 0 0;font-weight:700;">${escapeHtml(alert.rule.title)}</p>
      <p class="detail-p" style="margin:2px 0 0;">${escapeHtml(alert.rule.detail)}</p>
      <p class="detail-p" style="margin:4px 0 0;"><strong>Nên làm:</strong> ${escapeHtml(alert.rule.action)}</p>
      ${renderCheckerSources(alert.rule.sources)}
    </div>`;
}

function renderCheckerUnknownPairs(pairs) {
  if (!pairs.length) return "";
  const shown = pairs.slice(0, 8);
  return `
    <div class="caution-box" style="margin-top:10px;">
      <h4 class="caution-title">Chưa có dữ liệu (${pairs.length} cặp)</h4>
      <ul class="detail-list" style="margin:0 0 6px;">
        ${shown.map(([a, b]) => `<li>${escapeHtml(shortName(a.name))} + ${escapeHtml(shortName(b.name))}</li>`).join("")}
        ${pairs.length > shown.length ? `<li>và ${pairs.length - shown.length} cặp khác</li>` : ""}
      </ul>
      <p class="detail-p" style="margin:0;">Điều này <strong>không có nghĩa là an toàn</strong>. Hãy hỏi dược sĩ hoặc bác sĩ trước khi dùng chung.</p>
    </div>`;
}

// Dòng tóm tắt ngay dưới danh sách đã chọn, bấm để xuống phần kết quả
function renderCheckerSummary(sel, res) {
  if (!sel.items.length) return "";
  const count = sev => res.alerts.filter(a => a.rule.severity === sev).length;
  const parts = [
    res.duplicates.length ? "trùng hoạt chất" : "",
    count("avoid") ? `${count("avoid")} nguy cơ cao` : "",
    count("monitor") ? `${count("monitor")} cần theo dõi` : "",
    count("spacing") ? `${count("spacing")} phải uống cách giờ` : "",
    res.unknownPairs.length ? `${res.unknownPairs.length} cặp chưa có dữ liệu` : ""
  ].filter(Boolean);
  const isDanger = res.duplicates.length || count("avoid");
  if (!parts.length) parts.push(sel.items.length + sel.nutrients.length < 2 ? "hãy thêm ít nhất một mục nữa" : "chưa tìm thấy cảnh báo");
  return `<button type="button" class="checker-summary ${isDanger ? "is-danger" : ""}" id="checkerJumpBtn"><strong>Kết quả:</strong> ${escapeHtml(parts.join(", "))} <span aria-hidden="true">↓</span></button>`;
}

function renderCheckerReadout(sel, knownResult) {
  if (!sel.items.length) {
    return `<p class="calc-note">Hãy thêm các thuốc đang uống ở trên để bắt đầu kiểm tra.</p>`;
  }
  const res = knownResult || evaluateMultiInteractions(sel.items, sel.nutrients);
  const bySeverity = sev => res.alerts.filter(a => a.rule.severity === sev);
  const avoid = bySeverity("avoid");
  const monitor = bySeverity("monitor");
  const spacing = bySeverity("spacing");
  const nutrientNotes = res.monographs.filter(m => m.nutrients.length);
  const monographSpacing = res.monographs.filter(m => m.drug.spacingRule);
  return `
    ${res.duplicates.length ? `
      <div class="red-flag-box" role="alert" style="margin-bottom:10px;">
        <h4 class="red-flag-title">${ICONS.alertRed} Trùng hoạt chất: dễ uống quá liều</h4>
        ${res.duplicates.map(d => `<p class="detail-p" style="margin:0 0 4px;"><strong>${escapeHtml(shortName(d.name))}</strong> có trong: ${escapeHtml([...new Set(d.from)].map(shortName).join(", "))}.</p>`).join("")}
        <p class="detail-p" style="margin:0;">Chỉ dùng một loại chứa hoạt chất này. Hỏi dược sĩ nếu đơn thuốc ghi cả hai.</p>
      </div>
    ` : ""}

    ${avoid.length ? `
      <div class="red-flag-box" role="alert">
        <h4 class="red-flag-title">${ICONS.alertRed} Nguy cơ cao, không tự dùng chung (${avoid.length})</h4>
        ${avoid.map(renderCheckerAlert).join("")}
      </div>
    ` : ""}

    ${monitor.length ? `
      <div class="caution-box" style="margin-top:10px;">
        <h4 class="caution-title">Cần theo dõi hoặc hỏi bác sĩ (${monitor.length})</h4>
        ${monitor.map(renderCheckerAlert).join("")}
      </div>
    ` : ""}

    ${spacing.length ? `
      <div class="info-callout" style="margin-top:10px;">
        <h4 class="caution-title" style="color:var(--accent);">Phải uống cách giờ (${spacing.length})</h4>
        ${spacing.map(renderCheckerAlert).join("")}
      </div>
    ` : ""}

    ${(avoid.length || monitor.length) ? `
      <p class="calc-note" style="margin-top:10px;"><strong>Không tự ngừng thuốc bác sĩ đã kê.</strong> Hãy gọi bác sĩ hoặc dược sĩ và đọc cho họ nghe cảnh báo này.</p>
    ` : ""}

    ${renderCheckerUnknownPairs(res.unknownPairs)}

    ${nutrientNotes.length ? `
      <div style="margin-top:12px;">
        <h4 class="detail-block-title">Lưu ý khi dùng cùng vi chất đã chọn</h4>
        ${nutrientNotes.map(m => `
          <div class="calc-result" style="margin-bottom:8px;">
            <p class="detail-p" style="margin:0;font-weight:700;">${escapeHtml(m.items.map(x => shortName(x.name)).join(", "))} và ${escapeHtml(m.nutrients.map(n => shortName(n.name)).join(", "))}</p>
            <ul class="detail-list" style="margin-top:4px;">
              ${(m.drug.avoidList || []).slice(0, 2).map(ix => `<li>${escapeHtml(ix)}</li>`).join("")}
            </ul>
            ${m.drug.depletionRisk ? `<p class="calc-note" style="margin-top:4px;"><strong>Nguy cơ hao hụt:</strong> ${escapeHtml(m.drug.depletionRisk)}</p>` : ""}
          </div>
        `).join("")}
      </div>
    ` : ""}

    ${monographSpacing.length ? `
      <details class="detail-accordion" style="margin-top:12px;">
        <summary>Cách uống từng thuốc trong ngày</summary>
        <div class="accordion-body">
          <ul class="detail-list" style="margin-top:8px;">
            ${monographSpacing.map(m => `<li><strong>${escapeHtml(m.items.map(x => shortName(x.name)).join(", "))}:</strong> ${escapeHtml(m.drug.spacingRule)}</li>`).join("")}
          </ul>
        </div>
      </details>
    ` : ""}

    ${res.monographs.length ? `
      <div class="multi-chip-wrap" style="margin-top:12px;">
        ${res.monographs.map(m => `<button type="button" class="crosslink-btn" data-open-type="drug" data-open-id="${escapeHtml(m.drug.id)}">${ICONS.link}<span>${escapeHtml(shortName(m.drug.name))}</span></button>`).join("")}
      </div>
    ` : ""}
  `;
}

function renderCheckerBrowse(sel) {
  const groups = new Map();
  DRUG_INGREDIENTS.filter(x => !x.tags.includes("companion")).forEach(x => {
    if (!groups.has(x.group)) groups.set(x.group, []);
    groups.get(x.group).push(x);
  });
  return [...groups].map(([group, list]) => `
    <p class="form-label" style="margin:12px 0 6px;">${escapeHtml(group)}</p>
    <div class="multi-chip-wrap">${list.map(x => renderCheckerChip(x.id, "drug", shortName(x.name), sel.items.includes(x.id))).join("")}</div>
  `).join("");
}

function renderCheckerChip(id, kind, label, active) {
  return `<button type="button" class="chip-btn ${active ? "active" : ""}" aria-pressed="${active}" data-checker-toggle="${escapeHtml(id)}" data-checker-kind="${kind}">${active ? "✓ " : ""}${escapeHtml(label)}</button>`;
}

function renderInteractionChecker() {
  const sel = getCheckerSelection();
  const total = sel.items.length + sel.nutrients.length;
  const res = evaluateMultiInteractions(sel.items, sel.nutrients);
  const removeChip = (id, kind, name) => `<button type="button" class="checker-selected-chip" data-checker-remove="${escapeHtml(id)}" data-checker-kind="${kind}" aria-label="Bỏ ${escapeHtml(name)}"><span>${escapeHtml(name)}</span>${ICONS.closeSmall}</button>`;
  return `
    <div class="calc-block">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <h2 class="calc-title" style="margin:0;">Kiểm tra tương tác thuốc</h2>
        ${total ? `<button type="button" class="action-btn" id="clearMultiCheckerBtn" style="min-height:44px;padding:0 12px;">Xóa hết</button>` : ""}
      </div>
      <p class="calc-desc" style="margin-top:6px;">Thêm từng thuốc đang uống theo <strong>tên trên hộp</strong> hoặc <strong>tên hoạt chất</strong>, kể cả rượu bia, thảo dược và viên bổ sung.</p>

      <label class="form-label" for="checkerSearchInput" style="display:block;margin:10px 0 6px;">Tìm thuốc</label>
      <input type="search" id="checkerSearchInput" class="form-input" placeholder="Ví dụ: Panadol, Concor, metformin" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" />
      <div id="checkerSuggestions" aria-live="polite"></div>

      ${total ? `
        <p class="form-label" style="margin:12px 0 6px;">Đã chọn (${total})</p>
        <div class="multi-chip-wrap" id="checkerSelected">
          ${sel.items.map(id => removeChip(id, "drug", shortName(getCheckerItemName(id)))).join("")}
          ${sel.nutrients.map(id => removeChip(id, "nutrient", shortName(findNutrient(id).name))).join("")}
        </div>
        <div role="status">${renderCheckerSummary(sel, res)}</div>
      ` : ""}

      <p class="form-label" style="margin:14px 0 6px;">Hay dùng kèm</p>
      <div class="multi-chip-wrap">
        ${CHECKER_QUICK_ITEMS.map(id => renderCheckerChip(id, "drug", shortName(getCheckerItemName(id)), sel.items.includes(id))).join("")}
        ${CHECKER_QUICK_NUTRIENTS.map(findNutrient).filter(Boolean).map(n => renderCheckerChip(n.id, "nutrient", shortName(n.name), sel.nutrients.includes(n.id))).join("")}
      </div>

      <details class="detail-accordion" id="checkerBrowse" style="margin-top:14px;" ${state.checkerBrowseOpen ? "open" : ""}>
        <summary>Chọn từ danh sách ${DRUG_INGREDIENTS.filter(x => !x.tags.includes("companion")).length} mục</summary>
        <div class="accordion-body">${renderCheckerBrowse(sel)}</div>
      </details>
    </div>

    <div class="calc-block" id="multiCheckerReadout">
      <h3 class="calc-title">Kết quả</h3>
      ${renderCheckerReadout(sel, res)}
      <div class="caution-box" style="margin-top:12px;">
        <h4 class="caution-title">Công cụ này chưa đầy đủ</h4>
        <p class="detail-p" style="margin:0;">Hiện có ${INTERACTION_RULES.length} quy tắc cho các thuốc thường gặp. Không thấy cảnh báo <strong>không có nghĩa là an toàn</strong>. Tuổi, bệnh gan, bệnh thận, thai kỳ và liều dùng cũng làm nguy cơ thay đổi. Luôn đưa danh sách thuốc cho dược sĩ hoặc bác sĩ xem.</p>
      </div>
    </div>
  `;
}

// Khoảng cân nặng chấp nhận cho từng nhóm tuổi: nới rộng quanh ±3 SD của chuẩn tăng trưởng WHO,
// chỉ để bắt lỗi gõ nhầm tuổi hoặc cân nặng, không dùng để đánh giá dinh dưỡng.
const FEVER_AGE_GROUPS = [
  { id: "under-3m", label: "Trẻ dưới 3 tháng (Khám ngay)" },
  { id: "3m-6m", label: "Trẻ 3 – dưới 6 tháng", minKg: 3.5, maxKg: 11 },
  { id: "6m-2y", label: "Trẻ 6 tháng – dưới 2 tuổi", minKg: 5, maxKg: 18 },
  { id: "2y-6y", label: "Trẻ 2 – dưới 6 tuổi", minKg: 8, maxKg: 35 },
  { id: "6y-12y", label: "Trẻ 6 – 12 tuổi", minKg: 13, maxKg: 80 },
  { id: "adult", label: "Từ 13 tuổi & Người lớn", minKg: 28, maxKg: 130 }
];

function computeFeverDose() {
  const f = state.fever;
  const group = FEVER_AGE_GROUPS.find(g => g.id === f.ageGroup);
  if (!group) {
    return { valid: false, isWarning: false, isPrompt: true, reason: "Hãy chọn nhóm tuổi và nhập cân nặng thực tế để xem liều." };
  }
  if (group.id === "under-3m") {
    return {
      valid: false,
      isWarning: true,
      reason: "Trẻ dưới 3 tháng tuổi sốt ≥38°C là tình huống CẤP CỨU NHI KHOA — KHÔNG tự tính hay tự cho uống thuốc hạ sốt tại nhà trước khi được bác sĩ thăm khám (cần loại trừ nhiễm khuẩn huyết/viêm màng não; AAP 2021 / WHO 2024)."
    };
  }

  const wRaw = parseFiniteNumber(f.weightKg);
  if (!Number.isFinite(wRaw)) {
    return { valid: false, isWarning: false, isPrompt: true, reason: "Vui lòng nhập cân nặng thực tế (từ 3 đến 130 kg) để tính liều hạ sốt an toàn." };
  }
  if (wRaw < 3) {
    return { valid: false, isWarning: true, reason: "Trẻ dưới 3 kg (sơ sinh nhẹ cân) KHÔNG tự tính liều hạ sốt tại nhà — cần đưa đi khám bác sĩ nhi khoa ngay nếu sốt ≥38°C." };
  }
  if (wRaw > 130) {
    return { valid: false, isWarning: false, reason: "Cân nặng vượt quá 130 kg — liều Paracetamol ở người lớn không vượt quá trần 1.000 mg/lần và tối đa 4.000 mg/24 giờ (nên trao đổi bác sĩ nếu có bệnh gan)." };
  }

  const w = wRaw;
  const ageGroup = group.id;
  const isDengue = f.dengueSuspect === "yes";

  if (w < group.minKg || w > group.maxKg) {
    return {
      valid: false,
      isWarning: true,
      reason: `Cân nặng ${String(w).replace(".", ",")} kg không khớp với nhóm "${group.label}" (thường ${String(group.minKg).replace(".", ",")}–${group.maxKg} kg). Hãy kiểm tra lại tuổi và cân nặng. Nếu cả hai đều đúng, không tự tính liều — hãy hỏi bác sĩ.`
    };
  }

  const paraMin = Math.min(1000, Math.round(w * 10));
  const paraMax = Math.min(1000, Math.round(w * 15));
  const paraDailySafe = Math.min(4000, Math.round(w * 60));
  const ibuMin = Math.min(400, Math.round(w * 5));
  const ibuMax = Math.min(400, Math.round(w * 10));
  const ibuDailyCap = Math.min(1200, Math.round(w * 30));

  return {
    valid: true,
    w,
    ageGroup,
    isDengue,
    paraMin,
    paraMax,
    paraDailySafe,
    dengueAnswered: f.dengueSuspect === "yes" || f.dengueSuspect === "no",
    ibuMin,
    ibuMax,
    ibuDailyCap
  };
}

function renderFeverTool() {
  const f = state.fever;
  const res = computeFeverDose();
  return `
    <div class="calc-block">
      <h2 class="calc-title">Tính liều Hạ sốt theo Cân nặng (Chuẩn WHO / AAP)</h2>
      <p class="calc-desc">Nhập cân nặng thực tế và tình trạng lâm sàng để ước tính khoảng liều Paracetamol &amp; Ibuprofen an toàn (tự động áp trần liều tối đa/24 giờ).</p>
      <div class="form-grid">
        <div class="form-field">
          <label class="form-label" for="feverWeight">Cân nặng (kg)</label>
          <input id="feverWeight" class="form-input" type="number" inputmode="decimal" step="0.5" min="3" max="130" placeholder="vd: 12.5" value="${escapeHtml(f.weightKg)}" data-fever-field="weightKg">
        </div>
        <div class="form-field">
          <label class="form-label" for="feverAge">Nhóm tuổi</label>
          <select id="feverAge" class="form-select" data-fever-field="ageGroup">
            <option value="" ${f.ageGroup ? "" : "selected"}>— Chọn nhóm tuổi —</option>
            ${FEVER_AGE_GROUPS.map(g => `<option value="${g.id}" ${f.ageGroup === g.id ? "selected" : ""}>${escapeHtml(g.label)}</option>`).join("")}
          </select>
        </div>
        <div class="form-field" style="grid-column: 1 / -1;">
          <label class="form-label" for="feverDengue">Có đang nghi Sốt xuất huyết Dengue hoặc mất nước nôn nhiều?</label>
          <select id="feverDengue" class="form-select" data-fever-field="dengueSuspect">
            <option value="" ${f.dengueSuspect ? "" : "selected"}>— Chọn —</option>
            <option value="no" ${f.dengueSuspect === "no" ? "selected" : ""}>Không nghi ngờ</option>
            <option value="yes" ${f.dengueSuspect === "yes" ? "selected" : ""}>Có — Nghi Sốt xuất huyết / Mất nước</option>
          </select>
        </div>
      </div>

      <div id="feverReadoutArea" style="margin-top:16px;">
        ${renderFeverReadoutInner(res)}
      </div>
    </div>
  `;
}

function renderFeverReadoutInner(r) {
  if (!r.valid) {
    const cls = r.isWarning ? "red-flag-box" : (r.isPrompt ? "info-callout" : "caution-box");
    return `<div class="${cls}" ${r.isWarning ? 'role="alert"' : ""}><p class="detail-p" style="margin:0;">${escapeHtml(r.reason)}</p></div>`;
  }
  let ibuBlock = "";
  if (r.isDengue) {
    ibuBlock = `
      <div class="red-flag-box" role="alert" style="margin-top:14px;">
        <h3 class="red-flag-title">${ICONS.alertRed} CẤM DÙNG IBUPROFEN &amp; ASPIRIN</h3>
        <p class="detail-p" style="margin:0;">Khi nghi ngờ Sốt xuất huyết Dengue hoặc đang mất nước nặng, tuyệt đối không dùng Ibuprofen/NSAIDs hay Aspirin vì gây xuất huyết tiêu hóa nặng và tổn thương thận cấp. Chỉ dùng Paracetamol đơn chất và đi khám sớm.</p>
      </div>
    `;
  } else if (r.ageGroup === "3m-6m") {
    ibuBlock = `
      <div class="caution-box" style="margin-top:14px;">
        <h3 class="caution-title">Ibuprofen: KHÔNG khuyến cáo dưới 6 tháng tuổi</h3>
        <p class="detail-p" style="margin:0;">Trẻ dưới 3 tháng sốt ≥38°C cần đi khám bác sĩ ngay lập tức. Với trẻ 3–6 tháng, chỉ dùng Paracetamol theo hướng dẫn bác sĩ nhi khoa.</p>
      </div>
    `;
  } else if (!r.dengueAnswered) {
    ibuBlock = `
      <div class="info-callout" style="margin-top:14px;">
        <p class="detail-p" style="margin:0;"><strong>Ibuprofen:</strong> hãy trả lời câu hỏi về Sốt xuất huyết ở trên trước. Ibuprofen nguy hiểm khi đang mắc bệnh này.</p>
      </div>
    `;
  } else if (r.ageGroup === "adult" && typeof isProfilePregnant === "function" && isProfilePregnant()) {
    ibuBlock = `
      <div class="caution-box" style="margin-top:14px;">
        <h3 class="caution-title">Ibuprofen: không tự dùng khi đang mang thai</h3>
        <p class="detail-p" style="margin:0;">Hồ sơ của bạn ghi đang mang thai. Hãy hỏi bác sĩ sản khoa trước khi dùng Ibuprofen hoặc thuốc cùng nhóm (NSAID), đặc biệt từ tuần 20. Sốt khi mang thai nên được khám sớm.</p>
      </div>
    `;
  } else {
    ibuBlock = `
      <h3 class="calc-title" style="margin-top:18px;">2. Ibuprofen (Lựa chọn thay thế — uống sau ăn)</h3>
      <div class="calc-result">
        <div class="calc-result-main">
          <span class="calc-value">${r.ibuMin} – ${r.ibuMax} mg / lần</span>
          <span class="badge badge-grade-b">5–10 mg/kg/lần</span>
        </div>
        <div class="calc-subgrid">
          <div>
            <span class="calc-sub-label">Khoảng cách liều</span>
            <span class="calc-sub-val">Mỗi 6–8 giờ</span>
          </div>
          <div>
            <span class="calc-sub-label">Trần tối đa 24 giờ</span>
            <span class="calc-sub-val">≤ ${r.ibuDailyCap.toLocaleString("vi-VN")} mg/ngày</span>
          </div>
        </div>
        <p class="calc-note">Tối đa 3 lần/24 giờ (trần OTC 400 mg/lần, 1.200 mg/ngày). Không dùng khi mất nước, nôn nhiều, loét dạ dày, hen nhạy cảm NSAID, thủy đậu, bệnh thận, suy tim, đang mang thai, đang uống thuốc chống đông hoặc nghi Sốt xuất huyết.</p>
      </div>
    `;
  }

  return `
    <h3 class="calc-title">1. Paracetamol (Lựa chọn đầu tay — ${r.w} kg)</h3>
    <div class="calc-result">
      <div class="calc-result-main">
        <span class="calc-value">${r.paraMin} – ${r.paraMax} mg / lần</span>
        <span class="badge badge-grade-a">10–15 mg/kg/lần</span>
      </div>
      <div class="calc-subgrid">
        <div>
          <span class="calc-sub-label">Khoảng cách liều</span>
          <span class="calc-sub-val">Mỗi 4–6 giờ (tối đa 4 lần/24 giờ)</span>
        </div>
        <div>
          <span class="calc-sub-label">Trần an toàn tại nhà / 24h</span>
          <span class="calc-sub-val">≤ ${r.paraDailySafe.toLocaleString("vi-VN")} mg/ngày</span>
        </div>
      </div>
      <p class="calc-note">${r.isDengue
        ? `Đang nghi Sốt xuất huyết Dengue: trần tối đa TUYỆT ĐỐI không vượt quá 60 mg/kg/ngày (${r.paraDailySafe.toLocaleString("vi-VN")} mg/24h, QĐ 2760/QĐ-BYT 2023) để bảo vệ gan.`
        : `Không vượt quá 60 mg/kg/ngày và 4.000 mg/ngày. Người có bệnh gan, uống nhiều rượu bia hoặc suy dinh dưỡng cần hỏi bác sĩ vì ngưỡng an toàn thấp hơn.`
      } Luôn kiểm tra kỹ thuốc cảm cúm phối hợp để tránh cộng dồn quá liều Paracetamol.</p>
    </div>
    ${ibuBlock}
    <div class="crosslink-wrap" style="margin-top:14px;">
      <button type="button" class="crosslink-btn" data-open-type="tip" data-open-id="first-aid-fever-dengue">${ICONS.link}<span>Phác đồ hạ sốt &amp; Dengue</span></button>
      <button type="button" class="crosslink-btn" data-open-type="drug" data-open-id="drug-paracetamol-otc">${ICONS.link}<span>An toàn Paracetamol OTC</span></button>
    </div>
    <div class="source-footer" style="margin-top:12px;">
      <strong>Nguồn tham chiếu:</strong> WHO Pocket Book of Hospital Care for Children; AAP; NHS; Bộ Y tế Việt Nam. Công cụ chỉ hỗ trợ ước tính tham khảo — luôn đối chiếu nồng độ mg/ml trên chai thuốc và hỏi bác sĩ với trẻ dưới 3 tháng hoặc có bệnh gan/thận.
    </div>
  `;
}

// [FIX] Kiểm tra đầu vào hợp lệ thay vì tự gán ngầm tuổi = 55 khi người dùng xóa trống
function computePackYears() {
  const p = state.packyears;
  const age = parseFiniteNumber(p.age);
  const cigs = parseFiniteNumber(p.cigsPerDay);
  const years = parseFiniteNumber(p.yearsSmoked);
  const quitStatus = p.quitStatus === "former" ? "former" : "current";
  const yearsQuitRaw = parseFiniteNumber(p.yearsQuit);

  if (!Number.isFinite(age) || age < 18 || age > 100 ||
      !Number.isFinite(cigs) || cigs < 0 || cigs > 100 ||
      !Number.isFinite(years) || years < 0 || years > 80) {
    return { valid: false, reason: "Vui lòng nhập đầy đủ Tuổi (18–100), Số điếu/ngày (0–100) và Số năm hút thuốc (0–80)." };
  }
  if (quitStatus === "former" && (!Number.isFinite(yearsQuitRaw) || yearsQuitRaw < 0 || yearsQuitRaw > 60)) {
    return { valid: false, reason: "Vui lòng nhập số năm đã bỏ thuốc hợp lệ (0–60 năm)." };
  }

  const yearsQuit = quitStatus === "current" ? 0 : yearsQuitRaw;
  if (years > age || (quitStatus === "former" && years + yearsQuit > age)) {
    return { valid: false, reason: "Tổng số năm hút thuốc (và số năm đã bỏ) không thể lớn hơn tuổi hiện tại — vui lòng kiểm tra lại." };
  }
  const packYears = Number(((cigs / 20) * years).toFixed(1));
  const ageOk = age >= 50 && age <= 80;
  const pyOk = packYears >= 20;
  const quitOk = quitStatus === "current" || yearsQuit <= 15;
  const ldctEligible = ageOk && pyOk && quitOk;

  let reason = "";
  if (ldctEligible) {
    reason = "Đủ cả 3 tiêu chuẩn USPSTF (Mức B) để chụp CT ngực liều thấp (LDCT) tầm soát ung thư phổi hằng năm.";
  } else {
    const missing = [];
    if (!ageOk) missing.push("độ tuổi ngoài khung 50–80");
    if (!pyOk) missing.push("chỉ số dưới 20 bao-năm");
    if (!quitOk) missing.push("đã bỏ thuốc trên 15 năm");
    reason = "Chưa thuộc diện khuyến cáo chụp LDCT thường quy của USPSTF do " + missing.join(", ") + ".";
  }

  return { valid: true, age, cigs, years, quitStatus, yearsQuit, packYears, ldctEligible, reason };
}

function renderPackYearsTool() {
  const p = state.packyears;
  const res = computePackYears();
  const isCurrent = p.quitStatus !== "former";
  return `
    <div class="calc-block">
      <h2 class="calc-title">Tính chỉ số Bao-năm hút thuốc &amp; Điều kiện LDCT (USPSTF)</h2>
      <p class="calc-desc">Công thức chuẩn: (Số điếu/ngày ÷ 20) × Số năm hút. Tự động đối chiếu tiêu chuẩn chụp CT ngực liều thấp tầm soát ung thư phổi.</p>
      <div class="form-grid">
        <div class="form-field">
          <label class="form-label" for="pyAge">Tuổi hiện tại</label>
          <input id="pyAge" class="form-input" placeholder="vd: 55" type="number" inputmode="numeric" min="18" max="100" value="${escapeHtml(p.age)}" data-packyears-field="age">
        </div>
        <div class="form-field">
          <label class="form-label" for="pyCigs">Số điếu hút trung bình / ngày</label>
          <input id="pyCigs" class="form-input" placeholder="vd: 20" type="number" inputmode="numeric" min="0" max="100" value="${escapeHtml(p.cigsPerDay)}" data-packyears-field="cigsPerDay">
        </div>
        <div class="form-field">
          <label class="form-label" for="pyYears">Tổng số năm hút thuốc</label>
          <input id="pyYears" class="form-input" placeholder="vd: 20" type="number" inputmode="numeric" min="0" max="80" value="${escapeHtml(p.yearsSmoked)}" data-packyears-field="yearsSmoked">
        </div>
        <div class="form-field">
          <label class="form-label" for="pyStatus">Tình trạng hút thuốc</label>
          <select id="pyStatus" class="form-select" data-packyears-field="quitStatus">
            <option value="current" ${isCurrent ? "selected" : ""}>Vẫn đang hút</option>
            <option value="former" ${!isCurrent ? "selected" : ""}>Đã bỏ thuốc</option>
          </select>
        </div>
        <div class="form-field" style="grid-column: 1 / -1;">
          <label class="form-label" for="pyQuit">Nếu đã bỏ, bỏ được bao nhiêu năm?</label>
          <input id="pyQuit" class="form-input" placeholder="vd: 5" type="number" inputmode="numeric" min="0" max="60" value="${escapeHtml(p.yearsQuit)}" data-packyears-field="yearsQuit" ${isCurrent ? "disabled" : ""}>
        </div>
      </div>
      <div id="packyearsReadoutArea" style="margin-top:16px;">
        ${renderPackYearsReadoutInner(res)}
      </div>
    </div>
  `;
}

function renderPackYearsReadoutInner(r) {
  if (!r.valid) {
    return `<div class="caution-box"><p class="detail-p" style="margin:0;">${escapeHtml(r.reason)}</p></div>`;
  }
  return `
    <div class="calc-result">
      <div class="calc-result-main">
        <span class="calc-value">${r.packYears} bao-năm</span>
        <span class="badge ${r.ldctEligible ? "badge-red" : "badge-grade-a"}">${r.ldctEligible ? "Đủ điều kiện chụp LDCT" : "Chưa cần LDCT thường quy"}</span>
      </div>
      <p class="calc-note">${escapeHtml(r.reason)}</p>
    </div>
    <div class="source-footer" style="margin-top:12px;">
      <strong>Nguồn tham chiếu:</strong> USPSTF Lung Cancer Screening Recommendation (Grade B: tuổi 50–80, ≥20 bao-năm, đang hút hoặc bỏ trong vòng 15 năm). Cai thuốc lá là biện pháp giảm nguy cơ ung thư phổi và COPD hiệu quả nhất ở mọi độ tuổi.
    </div>
  `;
}

// [FIX] Regex ranh giới số tương thích Safari (tránh nhận nhầm 1200/80 thành 200/80)
//       và lưu nguyên cặp đo cao nhất thực tế thay vì ghép maxSys + maxDia từ 2 lần đo khác nhau
function computeHbpm() {
  const h = state.hbpm;
  const lines = String(h.readingsText || "").split(/\n+/).map(s => s.trim()).filter(Boolean);
  const excludeDay1 = h.excludeDay1 === "yes";
  const parsedDays = [];
  let hasCrisis = false;
  let peakReading = null;
  let crisisReading = null;
  const bpRegex = /(?:^|[^\d])(\d{2,3})\s*\/\s*(\d{2,3})(?=[^\d]|$)/g;

  for (const line of lines) {
    const dayPairs = [];
    let m;
    bpRegex.lastIndex = 0;
    while ((m = bpRegex.exec(line)) !== null) {
      const sys = parseInt(m[1], 10);
      const dia = parseInt(m[2], 10);
      if (sys >= 60 && sys <= 260 && dia >= 35 && dia <= 160 && sys > dia) {
        const pair = { sys, dia };
        dayPairs.push(pair);
        if (!peakReading || sys > peakReading.sys || (sys === peakReading.sys && dia > peakReading.dia)) {
          peakReading = pair;
        }
        if (sys >= 180 || dia >= 120) {
          hasCrisis = true;
          if (!crisisReading || sys > crisisReading.sys || (sys === crisisReading.sys && dia > crisisReading.dia)) {
            crisisReading = pair;
          }
        }
      }
    }
    if (dayPairs.length) parsedDays.push(dayPairs);
  }

  const excludedFirst = excludeDay1 && parsedDays.length >= 4;
  const usedDays = excludedFirst ? parsedDays.slice(1) : parsedDays;
  const usedPairs = usedDays.flat();

  if (!usedPairs.length) {
    return { count: 0, dayCount: 0, excludedFirst: false, hasCrisis: false };
  }

  const avgSys = Math.round(usedPairs.reduce((a, b) => a + b.sys, 0) / usedPairs.length);
  const avgDia = Math.round(usedPairs.reduce((a, b) => a + b.dia, 0) / usedPairs.length);

  let category = "Bình thường tại nhà (<120/80)";
  let badgeClass = "badge-grade-a";
  if (avgSys >= 135 || avgDia >= 85) {
    category = "Ngưỡng Tăng huyết áp tại nhà (≥135/85)";
    badgeClass = "badge-red";
  } else if (avgSys >= 120 || avgDia >= 80) {
    category = "Huyết áp tăng nhẹ / Cần theo dõi (120–134 / 80–84)";
    badgeClass = "badge-grade-b";
  }

  return {
    count: usedPairs.length,
    dayCount: parsedDays.length,
    excludedFirst,
    avgSys,
    avgDia,
    peakReading,
    crisisReading,
    hasCrisis,
    isElevatedByEscOnly: avgSys < 120 && avgDia >= 70 && avgDia < 80,
    category,
    badgeClass
  };
}


function buildHbpmTextFromVitalsLog() {
  const bpList = (state.vitalsLog || []).filter(x => x.type === "bp" && x.sys && x.dia);
  if (!bpList.length) return { ok: false, text: "", days: 0, readings: 0 };
  const byDay = new Map();
  // vitalsLog is newest-first; iterate chronologically (oldest -> newest) for HBPM Day 1..N
  bpList.slice().reverse().forEach(entry => {
    const d = new Date(entry.ts);
    const key = Number.isNaN(d.getTime())
      ? "unknown"
      : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    if (!byDay.has(key)) byDay.set(key, []);
    byDay.get(key).push(`${entry.sys}/${entry.dia}`);
  });
  const recentDays = Array.from(byDay.values()).slice(-7);
  const text = recentDays.map(pairs => pairs.join(", ")).join("\n");
  const readings = recentDays.reduce((acc, arr) => acc + arr.length, 0);
  return { ok: true, text, days: recentDays.length, readings };
}

function renderHbpmTool() {
  const h = state.hbpm;
  const res = computeHbpm();
  const bpCount = (state.vitalsLog || []).filter(x => x.type === "bp").length;
  return `
    <div class="calc-block">
      <h2 class="calc-title">Trung bình Huyết áp tại nhà 7 ngày</h2>
      <p class="calc-desc">Nhập mỗi ngày 1 dòng theo định dạng <strong>Tâm thu/Tâm trương</strong> (ví dụ: <code>132/82, 128/80</code> cho Sáng và Tối). Theo khuyến cáo AHA và ESC, cần đo tối thiểu 3 ngày (lý tưởng 7 ngày) và bỏ số liệu Ngày 1.</p>
      <div style="margin-bottom:12px;">
        <button type="button" class="action-btn ${bpCount ? "primary" : ""}" id="loadHbpmFromVitalsBtn" style="width:100%;">
          ${bpCount ? `Nạp tự động từ Nhật ký chỉ số (${bpCount} lần đo HA)` : "Nạp từ Nhật ký chỉ số (chưa có dữ liệu HA)"}
        </button>
      </div>
      <div class="form-grid">
        <div class="form-field" style="grid-column: 1 / -1;">
          <label class="form-label" for="hbpmText">Nhật ký huyết áp (mỗi dòng 1 ngày)</label>
          <textarea id="hbpmText" class="form-input" rows="5" style="min-height:112px;font-family:ui-monospace,Menlo,monospace;" placeholder="132/82, 128/80&#10;130/80, 126/78&#10;(mỗi ngày một dòng)" data-hbpm-field="readingsText">${escapeHtml(h.readingsText)}</textarea>
        </div>
        <div class="form-field" style="grid-column: 1 / -1;">
          <label class="form-label" for="hbpmExcl">Quy chuẩn loại trừ Ngày 1 (khi có ≥4 ngày đo)</label>
          <select id="hbpmExcl" class="form-select" data-hbpm-field="excludeDay1">
            <option value="yes" ${h.excludeDay1 === "yes" ? "selected" : ""}>Có — Loại trừ Ngày 1 (Khuyến cáo AHA/ESC)</option>
            <option value="no" ${h.excludeDay1 === "no" ? "selected" : ""}>Không — Tính trung bình tất cả các ngày</option>
          </select>
        </div>
      </div>
      <div id="hbpmReadoutArea" style="margin-top:16px;">
        ${renderHbpmReadoutInner(res)}
      </div>
    </div>
  `;
}

function renderHbpmReadoutInner(r) {
  if (!r.count) {
    return `<div class="caution-box"><p class="detail-p" style="margin:0;">Chưa nhận diện được chỉ số huyết áp hợp lệ. Hãy nhập theo định dạng <code>130/80</code> (Tâm thu lớn hơn Tâm trương).</p></div>`;
  }
  return `
    ${r.hasCrisis && r.crisisReading ? `
      <div class="red-flag-box" role="alert" style="margin-bottom:12px;">
        <h3 class="red-flag-title">${ICONS.alertRed} CẢNH BÁO CƠN TĂNG HUYẾT ÁP (≥180/120 mmHg)</h3>
        <p class="detail-p" style="margin:0;">Ghi nhận lần đo đạt <strong>${r.crisisReading.sys}/${r.crisisReading.dia} mmHg</strong> trong nhật ký. Nếu kèm đau ngực, khó thở, yếu liệt tay chân, nói khó hoặc đau đầu dữ dội: GỌI 115 NGAY. Nếu không có triệu chứng, nghỉ 5 phút đo lại; nếu vẫn ≥180/120 mmHg, liên hệ bác sĩ ngay trong ngày.</p>
      </div>
    ` : ""}
    <div class="calc-result">
      <div class="calc-result-main">
        <span class="calc-value">${r.avgSys}/${r.avgDia} mmHg</span>
        <span class="badge ${r.badgeClass}">${escapeHtml(r.category)}</span>
      </div>
      ${typeof renderHbpmGaugeSvg === "function" ? renderHbpmGaugeSvg(r.avgSys) : ""}
      <div class="calc-subgrid">
        <div>
          <span class="calc-sub-label">Số lần đo tính trung bình</span>
          <span class="calc-sub-val">${r.count} lần (${r.dayCount} ngày${r.excludedFirst ? ", đã bỏ Ngày 1" : ""})</span>
        </div>
        <div>
          <span class="calc-sub-label">Lần đo cao nhất ghi nhận</span>
          <span class="calc-sub-val">${r.peakReading.sys}/${r.peakReading.dia} mmHg</span>
        </div>
      </div>
      <p class="calc-note">Ngưỡng chẩn đoán tăng huyết áp khi đo tại nhà theo ESC 2024 &amp; Hội Tim mạch học VN là trung bình <strong>≥135/85 mmHg</strong> (tương đương ≥140/90 mmHg tại phòng khám). Mang kết quả này khi đi tái khám tim mạch.</p>
      ${r.isElevatedByEscOnly ? `<p class="calc-note"><strong>Hai khuyến cáo xếp loại khác nhau:</strong> AHA coi dưới 120/80 là bình thường; ESC 2024 xếp tâm trương từ 70 mmHg vào nhóm "huyết áp tăng nhẹ". Nhóm này thường chỉ cần giữ lối sống lành mạnh và đo lại định kỳ.</p>` : ""}
    </div>
    <div class="crosslink-wrap" style="margin-top:12px;">
      <button type="button" class="crosslink-btn" data-open-type="tip" data-open-id="home-bp-protocol">${ICONS.link}<span>Quy trình đo huyết áp chuẩn</span></button>
      <button type="button" class="crosslink-btn" data-open-type="disease" data-open-id="hypertension">${ICONS.link}<span>Tăng huyết áp nguyên phát</span></button>
    </div>
  `;
}

// [FIX] Kiểm tra biên sinh lý Creatinine (0,2–30 mg/dL hay 18–2.650 µmol/L) và tuổi ≥18
function computeEgfr() {
  const e = state.egfr;
  if (e.sex !== "male" && e.sex !== "female") {
    return { valid: false, reason: "Hãy chọn giới tính, nhập tuổi và creatinine trên phiếu xét nghiệm để ước tính eGFR." };
  }
  const sex = e.sex;
  const age = parseFiniteNumber(e.age);
  const unit = e.unit === "mg" ? "mg" : "umol";
  const rawCr = parseFiniteNumber(e.creatinine);

  if (!Number.isFinite(age) || age < 18 || age > 100) {
    return { valid: false, reason: "Hãy nhập tuổi từ 18 đến 100: công thức CKD-EPI 2021 chỉ áp dụng cho người trưởng thành." };
  }
  if (!Number.isFinite(rawCr) || rawCr <= 0) {
    return { valid: false, reason: "Vui lòng nhập giá trị Creatinine máu hợp lệ (>0)." };
  }
  const scrMg = unit === "umol" ? rawCr / 88.4 : rawCr;
  const scrUmol = unit === "umol" ? rawCr : rawCr * 88.4;

  const outOfRange = unit === "umol" ? (scrUmol < 18 || scrUmol > 2650) : (scrMg < 0.2 || scrMg > 30);
  if (outOfRange) {
    return {
      valid: false,
      reason: `Giá trị Creatinine (${rawCr} ${unit === "umol" ? "µmol/L" : "mg/dL"}) nằm ngoài ngưỡng sinh lý hợp lệ (18–2.650 µmol/L hoặc 0,2–30 mg/dL). Hãy kiểm tra lại đơn vị trên phiếu xét nghiệm.`
    };
  }

  // CKD-EPI 2021 race-free Creatinine equation (Inker et al., NEJM 2021)
  const kappa = sex === "female" ? 0.7 : 0.9;
  const alpha = sex === "female" ? -0.241 : -0.302;
  const sexFactor = sex === "female" ? 1.012 : 1.0;
  const ratio = scrMg / kappa;
  const egfrVal = Math.round(
    142 * Math.pow(Math.min(ratio, 1), alpha) * Math.pow(Math.max(ratio, 1), -1.2) * Math.pow(0.9938, age) * sexFactor
  );

  let stage = "G1 — Bình thường hoặc cao (≥90)";
  let badgeClass = "badge-grade-a";
  let note = "Mức lọc cầu thận ước tính bình thường. Lưu ý: nếu vẫn có đạm niệu (uACR ≥30 mg/g) kéo dài ≥3 tháng vẫn được phân loại bệnh thận mạn giai đoạn G1.";
  if (egfrVal < 15) {
    stage = "G5 — Suy thận giai đoạn cuối (<15)";
    badgeClass = "badge-red";
    note = "Mức lọc cầu thận rất thấp, cần quản lý chuyên khoa Thận học ngay lập tức để đánh giá điều trị thay thế thận.";
  } else if (egfrVal < 30) {
    stage = "G4 — Giảm nặng (15–29)";
    badgeClass = "badge-red";
    note = "Cần theo dõi chặt bởi bác sĩ chuyên khoa Thận, rà soát chỉnh liều toàn bộ thuốc và tránh tuyệt đối NSAIDs/thuốc cản quang không cần thiết.";
  } else if (egfrVal < 45) {
    stage = "G3b — Giảm vừa đến nặng (30–44)";
    badgeClass = "badge-red";
    note = "Nguy cơ tiến triển suy thận và biến chứng tim mạch tăng rõ; cần kiểm soát chặt huyết áp, đường huyết, uACR và rà soát thuốc thải qua thận.";
  } else if (egfrVal < 60) {
    stage = "G3a — Giảm nhẹ đến vừa (45–59)";
    badgeClass = "badge-grade-b";
    note = "Cần xét nghiệm lặp lại sau 3 tháng kết hợp đạm niệu uACR để xác định có mắc bệnh thận mạn (CKD) hay không và bảo vệ thận sớm.";
  } else if (egfrVal < 90) {
    stage = "G2 — Giảm nhẹ (60–89)";
    badgeClass = "badge-grade-a";
    note = "Thường là bình thường theo tuổi nếu KHÔNG có đạm niệu (uACR <30 mg/g) và không có bất thường cấu trúc thận trên siêu âm.";
  }

  return {
    valid: true,
    sex,
    age,
    scrMg: Number(scrMg.toFixed(2)),
    scrUmol: Math.round(scrUmol),
    egfr: egfrVal,
    stage,
    badgeClass,
    note
  };
}

function renderEgfrTool() {
  const e = state.egfr;
  const res = computeEgfr();
  const isMg = e.unit === "mg";
  return `
    <div class="calc-block">
      <h2 class="calc-title">Ước tính mức lọc cầu thận eGFR (CKD-EPI 2021)</h2>
      <p class="calc-desc">Công thức chuẩn KDIGO 2024 (không phân biệt chủng tộc), hỗ trợ cả đơn vị <strong>µmol/L</strong> (phổ biến tại bệnh viện VN) và <strong>mg/dL</strong> (tự động quy đổi khi đổi đơn vị).</p>
      <div class="form-grid">
        <div class="form-field">
          <label class="form-label" for="egfrSex">Giới tính sinh học</label>
          <select id="egfrSex" class="form-select" data-egfr-field="sex">
            <option value="" ${e.sex ? "" : "selected"}>— Chọn —</option>
            <option value="male" ${e.sex === "male" ? "selected" : ""}>Nam</option>
            <option value="female" ${e.sex === "female" ? "selected" : ""}>Nữ</option>
          </select>
        </div>
        <div class="form-field">
          <label class="form-label" for="egfrAge">Tuổi (≥18)</label>
          <input id="egfrAge" class="form-input" placeholder="vd: 50" type="number" inputmode="numeric" min="18" max="100" value="${escapeHtml(e.age)}" data-egfr-field="age">
        </div>
        <div class="form-field">
          <label class="form-label" for="egfrCr">Creatinine máu</label>
          <input id="egfrCr" class="form-input" placeholder="${isMg ? "vd: 0.9" : "vd: 80"}" type="number" inputmode="decimal" step="${isMg ? "0.05" : "1"}" min="${isMg ? "0.2" : "18"}" max="${isMg ? "30" : "2650"}" value="${escapeHtml(e.creatinine)}" data-egfr-field="creatinine">
        </div>
        <div class="form-field">
          <label class="form-label" for="egfrUnit">Đơn vị trên phiếu xét nghiệm</label>
          <select id="egfrUnit" class="form-select" data-egfr-field="unit">
            <option value="umol" ${!isMg ? "selected" : ""}>µmol/L (chuẩn SI tại VN)</option>
            <option value="mg" ${isMg ? "selected" : ""}>mg/dL</option>
          </select>
        </div>
      </div>
      <div id="egfrReadoutArea" style="margin-top:16px;">
        ${renderEgfrReadoutInner(res)}
      </div>
    </div>
  `;
}

function renderEgfrReadoutInner(r) {
  if (!r.valid) {
    return `<div class="caution-box"><p class="detail-p" style="margin:0;">${escapeHtml(r.reason)}</p></div>`;
  }
  return `
    <div class="calc-result">
      <div class="calc-result-main">
        <span class="calc-value">${r.egfr} mL/phút/1,73m²</span>
        <span class="badge ${r.badgeClass}">${escapeHtml(r.stage)}</span>
      </div>
      <div class="calc-subgrid">
        <div>
          <span class="calc-sub-label">Creatinine quy đổi</span>
          <span class="calc-sub-val">${r.scrUmol} µmol/L (${r.scrMg} mg/dL)</span>
        </div>
        <div>
          <span class="calc-sub-label">Tiêu chuẩn CKD</span>
          <span class="calc-sub-val">Cần lặp lại ≥3 tháng + uACR</span>
        </div>
      </div>
      ${typeof renderKdigoHeatmapSvg === "function" ? renderKdigoHeatmapSvg(r.egfr) : ""}
      <p class="calc-note">${escapeHtml(r.note)}</p>
    </div>
    <div class="caution-box" style="margin-top:12px;">
      <h3 class="caution-title">Giới hạn bắt buộc phải biết của eGFR Creatinine</h3>
      <p class="detail-p" style="margin:0;">KHÔNG áp dụng công thức này khi đang tổn thương thận cấp (AKI), đang mang thai, phù nặng, người có khối cơ quá lớn (vận động viên thể hình/dùng Creatine liều cao làm tăng giả Creatinine máu) hoặc suy kiệt teo cơ nặng (nên cân nhắc xét nghiệm Cystatin C theo bác sĩ).</p>
    </div>
    <div class="crosslink-wrap" style="margin-top:12px;">
      <button type="button" class="crosslink-btn" data-open-type="disease" data-open-id="ckd">${ICONS.link}<span>Bệnh thận mạn (CKD)</span></button>
      <button type="button" class="crosslink-btn" data-open-type="drug" data-open-id="drug-nsaids">${ICONS.link}<span>Cảnh báo NSAIDs với thận</span></button>
    </div>
    <div class="source-footer" style="margin-top:12px;">
      <strong>Nguồn tham chiếu:</strong> Inker LA et al., NEJM 2021 (CKD-EPI 2021 Race-Free Equation); KDIGO 2024 Clinical Practice Guideline for CKD.
    </div>
  `;
}
