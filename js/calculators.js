function computeMetrics() {
      const c = state.calc;
      const h = Math.max(100, Math.min(230, Number(c.heightCm) || 170));
      const w = Math.max(25, Math.min(220, Number(c.weightKg) || 65));
      const waist = Math.max(40, Math.min(180, Number(c.waistCm) || 78));
      const age = Math.max(15, Math.min(100, Number(c.age) || 30));
      const act = Number(c.activity) || 1.55;
      const waterMin = Math.max(0, Math.min(240, Number(c.waterActivityMin) || 0));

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
      const tdee = bmr * act;
      let targetCal = tdee;
      if (c.goal === "loss") targetCal = Math.max(1200, tdee - 400);
      else if (c.goal === "gain") targetCal = tdee + 300;

      // Protein range based on activity/goal (ISSN / NIH)
      let protMin = 0.8, protMax = 1.0;
      if (age >= 65) { protMin = 1.0; protMax = 1.2; }
      if (act >= 1.55 || c.goal !== "maintain") { protMin = 1.2; protMax = 1.6; }
      if (act >= 1.725 && c.goal === "gain") { protMin = 1.6; protMax = 2.0; }

      // Water estimate: 30-35 ml/kg + ~350 ml per 30 min exercise
      const baseWaterMl = w * 32;
      const exerciseWaterMl = (waterMin / 30) * 350;
      const totalWaterL = (baseWaterMl + exerciseWaterMl) / 1000;

      return {
        bmiNum: bmi,
        bmi: bmi.toFixed(1),
        bmiLabel,
        bmiBadgeClass,
        whtr: whtr.toFixed(2),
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
        waterLow: (totalWaterL - 0.2).toFixed(1),
        waterHigh: (totalWaterL + 0.2).toFixed(1)
      };
    }

    function computeFindrisc() {
      const c = state.calc;
      const f = state.findrisc;
      const m = computeMetrics();
      const age = m.age;
      const bmi = m.bmiNum;
      const waist = m.waist;
      const isMale = c.sex === "male";

      const pAge = age < 45 ? 0 : (age <= 54 ? 2 : (age <= 64 ? 3 : 4));
      const pBmi = bmi < 25 ? 0 : (bmi <= 30 ? 1 : 3);
      const pWaist = isMale
        ? (waist < 94 ? 0 : (waist <= 102 ? 3 : 4))
        : (waist < 80 ? 0 : (waist <= 88 ? 3 : 4));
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

      return { score, band, tenYearRisk, badgeClass, advice, breakdown, bmiNum: bmi, whtr: m.whtr };
    }

    function renderClinicalCalculators() {
      const mode = state.toolMode || "body";
      const toolNav = `
        <div class="chip-scroller" role="tablist" aria-label="Chọn nhóm công cụ lâm sàng">
          <button type="button" class="chip-btn ${mode === "body" ? "active" : ""}" data-tool-mode="body">BMI, WHtR &amp; TDEE</button>
          <button type="button" class="chip-btn ${mode === "findrisc" ? "active" : ""}" data-tool-mode="findrisc">Nguy cơ tiểu đường (FINDRISC)</button>
          <button type="button" class="chip-btn ${mode === "checker" ? "active" : ""}" data-tool-mode="checker">Kiểm tra Thuốc &amp; Vi chất</button>
        </div>
      `;

      if (mode === "findrisc") {
        return toolNav + renderFindriscTool();
      }
      if (mode === "checker") {
        return toolNav + renderInteractionChecker();
      }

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
                <option value="male" ${c.sex === "male" ? "selected" : ""}>Nam</option>
                <option value="female" ${c.sex === "female" ? "selected" : ""}>Nữ</option>
              </select>
            </div>
            <div class="form-field">
              <label class="form-label" for="calcAge">Tuổi (15–100)</label>
              <input type="number" class="form-input" id="calcAge" data-calc-field="age" min="15" max="100" value="${c.age}">
            </div>
            <div class="form-field">
              <label class="form-label" for="calcHeight">Chiều cao (cm)</label>
              <input type="number" class="form-input" id="calcHeight" data-calc-field="heightCm" min="100" max="230" value="${c.heightCm}">
            </div>
            <div class="form-field">
              <label class="form-label" for="calcWeight">Cân nặng (kg)</label>
              <input type="number" class="form-input" id="calcWeight" data-calc-field="weightKg" min="25" max="220" value="${c.weightKg}">
            </div>
            <div class="form-field full">
              <label class="form-label" for="calcWaist">Vòng eo ngang rốn (cm — đo cuối thì thở ra)</label>
              <input type="number" class="form-input" id="calcWaist" data-calc-field="waistCm" min="40" max="180" value="${c.waistCm}">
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
              <input type="number" class="form-input" id="calcWaterMin" data-calc-field="waterActivityMin" min="0" max="240" value="${c.waterActivityMin}">
            </div>
          </div>
        </div>

        <div class="calc-block" id="calcReadoutArea">
          ${renderCalcReadoutInner(m)}
        </div>
      `;
    }

    function renderCalcReadoutInner(m) {
      return `
        <h3 class="calc-title">1. Chỉ số Vòng eo / Chiều cao (WHtR — Chuẩn NICE)</h3>
        <div class="calc-result">
          <div class="calc-result-main">
            <span class="calc-value">${m.whtr}</span>
            <span class="badge ${m.whtrBadgeClass}">${escapeHtml(m.whtrLabel)}</span>
          </div>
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

        <h3 class="calc-title" style="margin-top:18px;">2. Chỉ số BMI (Chuẩn châu Á IDI &amp; WPRO)</h3>
        <div class="calc-result">
          <div class="calc-result-main">
            <span class="calc-value">${m.bmi} kg/m²</span>
            <span class="badge ${m.bmiBadgeClass}">${escapeHtml(m.bmiLabel)}</span>
          </div>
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
                <option value="male" ${c.sex === "male" ? "selected" : ""}>Nam</option>
                <option value="female" ${c.sex === "female" ? "selected" : ""}>Nữ</option>
              </select>
            </div>
            <div class="form-field">
              <label class="form-label" for="finAge">Tuổi</label>
              <input type="number" class="form-input" id="finAge" data-calc-field="age" min="15" max="100" value="${c.age}">
            </div>
            <div class="form-field">
              <label class="form-label" for="finHeight">Chiều cao (cm)</label>
              <input type="number" class="form-input" id="finHeight" data-calc-field="heightCm" min="100" max="230" value="${c.heightCm}">
            </div>
            <div class="form-field">
              <label class="form-label" for="finWeight">Cân nặng (kg)</label>
              <input type="number" class="form-input" id="finWeight" data-calc-field="weightKg" min="25" max="220" value="${c.weightKg}">
            </div>
            <div class="form-field full">
              <label class="form-label" for="finWaist">Vòng eo ngang rốn (cm)</label>
              <input type="number" class="form-input" id="finWaist" data-calc-field="waistCm" min="40" max="180" value="${c.waistCm}">
            </div>
            <div class="form-field full">
              <label class="form-label" for="finAct">Vận động thể chất ít nhất 30 phút mỗi ngày?</label>
              <select class="form-select" id="finAct" data-findrisc-field="activityDaily">
                <option value="yes" ${f.activityDaily === "yes" ? "selected" : ""}>Có (≥30 phút/ngày — 0 điểm)</option>
                <option value="no" ${f.activityDaily === "no" ? "selected" : ""}>Không (&lt;30 phút/ngày — +2 điểm)</option>
              </select>
            </div>
            <div class="form-field full">
              <label class="form-label" for="finVeg">Tần suất ăn rau xanh hoặc trái cây?</label>
              <select class="form-select" id="finVeg" data-findrisc-field="vegDaily">
                <option value="yes" ${f.vegDaily === "yes" ? "selected" : ""}>Mỗi ngày (0 điểm)</option>
                <option value="no" ${f.vegDaily === "no" ? "selected" : ""}>Không ăn mỗi ngày (+1 điểm)</option>
              </select>
            </div>
            <div class="form-field full">
              <label class="form-label" for="finBp">Từng uống thuốc điều trị tăng huyết áp đều đặn?</label>
              <select class="form-select" id="finBp" data-findrisc-field="bpMeds">
                <option value="no" ${f.bpMeds === "no" ? "selected" : ""}>Không (0 điểm)</option>
                <option value="yes" ${f.bpMeds === "yes" ? "selected" : ""}>Có (+2 điểm)</option>
              </select>
            </div>
            <div class="form-field full">
              <label class="form-label" for="finGlu">Từng phát hiện đường huyết cao (khi khám, ốm hoặc thai kỳ)?</label>
              <select class="form-select" id="finGlu" data-findrisc-field="highGlucose">
                <option value="no" ${f.highGlucose === "no" ? "selected" : ""}>Không (0 điểm)</option>
                <option value="yes" ${f.highGlucose === "yes" ? "selected" : ""}>Có (+5 điểm)</option>
              </select>
            </div>
            <div class="form-field full">
              <label class="form-label" for="finFam">Người thân trong gia đình mắc đái tháo đường (type 1 hoặc 2)?</label>
              <select class="form-select" id="finFam" data-findrisc-field="familyHistory">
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
      return `
        <h3 class="calc-title">Kết quả ước tính FINDRISC</h3>
        <div class="calc-result">
          <div class="calc-result-main">
            <span class="calc-value">${res.score} / 26 điểm</span>
            <span class="badge ${res.badgeClass}">${escapeHtml(res.band)}</span>
          </div>
          <p class="detail-p" style="margin:8px 0 4px;"><strong>Xác suất 10 năm:</strong> ${escapeHtml(res.tenYearRisk)}</p>
          <p class="calc-note" style="margin-top:4px;">${escapeHtml(res.advice)}</p>
          ${(res.bmiNum >= 23 && res.bmiNum < 25) ? `
            <p class="calc-note" style="color:#B54708;margin-top:6px;"><strong>Lưu ý người châu Á:</strong> Thang FINDRISC gốc tính điểm BMI từ 25, nhưng theo ADA/WHO người châu Á có BMI 23,0–24,9 hoặc WHtR ≥0,50 (hiện tại ${res.whtr}) đã có nguy cơ chuyển hóa tăng và nên xét nghiệm HbA1c từ tuổi 35.</p>
          ` : ""}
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

    function renderInteractionChecker() {
      const drugId = state.checker.drugId || "all";
      const nutrientId = state.checker.nutrientId || "all";
      const selectedDrug = drugId !== "all" ? findDrug(drugId) : null;
      const selectedNutrient = nutrientId !== "all" ? findNutrient(nutrientId) : null;

      let resultHtml = "";
      if (selectedDrug && selectedNutrient) {
        const directMatch = (selectedDrug.relatedNutrients || []).includes(selectedNutrient.id);
        const sevClass = selectedDrug.severity === "Nghiêm trọng" ? "badge-red" : "badge-grade-b";
        if (directMatch) {
          resultHtml = `
            <div class="red-flag-box" role="alert" style="margin-top:14px;">
              <h3 class="red-flag-title">${ICONS.alertRed} Phát hiện tương tác lâm sàng cần lưu ý</h3>
              <p class="detail-p"><strong>Cặp kiểm tra:</strong> ${escapeHtml(selectedDrug.name)} + ${escapeHtml(selectedNutrient.name)}</p>
              <div class="row-meta-line" style="margin:6px 0 8px;">
                <span class="badge ${sevClass}">Mức độ: ${escapeHtml(selectedDrug.severity)}</span>
                ${evidenceBadgeHtml(selectedDrug.evidenceGrade)}
              </div>
              <p class="detail-p"><strong>Quy tắc uống cách giờ:</strong> ${escapeHtml(selectedDrug.spacingRule)}</p>
              <p class="detail-p"><strong>Ghi chú từ hồ sơ dưỡng chất:</strong> ${escapeHtml(selectedNutrient.interactions)}</p>
            </div>
            <div class="crosslink-wrap" style="margin-top:12px;">
              <button type="button" class="crosslink-btn" data-open-type="drug" data-open-id="${selectedDrug.id}">
                ${ICONS.link}<span>Chi tiết ${escapeHtml(selectedDrug.name)}</span>
              </button>
              <button type="button" class="crosslink-btn" data-open-type="nutrient" data-open-id="${selectedNutrient.id}">
                ${ICONS.link}<span>Chi tiết ${escapeHtml(selectedNutrient.name)}</span>
              </button>
            </div>
          `;
        } else {
          resultHtml = `
            <div class="calc-result" style="margin-top:14px;">
              <div class="calc-result-main">
                <span class="badge badge-grade-a">Chưa ghi nhận tương tác trực tiếp</span>
              </div>
              <p class="calc-note" style="margin-top:8px;">Trong ma trận 10 nhóm thuốc cốt lõi của ứng dụng, cặp <strong>${escapeHtml(selectedDrug.name)}</strong> và <strong>${escapeHtml(selectedNutrient.name)}</strong> chưa có cảnh báo tương tác trực tiếp nổi bật. Tuy nhiên, vẫn nên uống cách nhau tối thiểu 2 giờ nếu đang dùng nhiều viên bổ sung và đối chiếu thêm mục tương tác của từng hoạt chất bên dưới.</p>
              <p class="calc-note" style="margin-top:6px;"><strong>Tương tác chung của ${escapeHtml(selectedNutrient.name)}:</strong> ${escapeHtml(selectedNutrient.interactions)}</p>
            </div>
            <div class="crosslink-wrap" style="margin-top:12px;">
              <button type="button" class="crosslink-btn" data-open-type="drug" data-open-id="${selectedDrug.id}">
                ${ICONS.link}<span>Xem đầy đủ ${escapeHtml(selectedDrug.name)}</span>
              </button>
              <button type="button" class="crosslink-btn" data-open-type="nutrient" data-open-id="${selectedNutrient.id}">
                ${ICONS.link}<span>Xem đầy đủ ${escapeHtml(selectedNutrient.name)}</span>
              </button>
            </div>
          `;
        }
      } else if (selectedDrug) {
        const linkedNutrients = (selectedDrug.relatedNutrients || []).map(findNutrient).filter(Boolean);
        resultHtml = `
          <div class="caution-box" style="margin-top:14px;">
            <h3 class="caution-title">Quy tắc uống cách giờ: ${escapeHtml(selectedDrug.name)}</h3>
            <p class="detail-p">${escapeHtml(selectedDrug.spacingRule)}</p>
            <p class="detail-p" style="margin-top:8px;"><strong>Cần tránh / thận trọng:</strong></p>
            <ul class="detail-list">
              ${selectedDrug.avoidList.map(x => `<li>${escapeHtml(x)}</li>`).join("")}
            </ul>
          </div>
          <div class="section-header" style="margin-top:14px;">
            <h3 class="section-title" style="font-size:15px;">Vi chất &amp; hoạt chất có tương tác (${linkedNutrients.length})</h3>
          </div>
          <div class="ios-group">
            ${linkedNutrients.map(renderNutrientRow).join("")}
          </div>
          <div style="margin-top:12px;">
            <button type="button" class="crosslink-btn" style="width:100%;justify-content:center;" data-open-type="drug" data-open-id="${selectedDrug.id}">
              ${ICONS.link}<span>Mở hồ sơ tương tác đầy đủ của ${escapeHtml(selectedDrug.name)}</span>
            </button>
          </div>
        `;
      } else if (selectedNutrient) {
        const linkedDrugs = (selectedNutrient.relatedDrugs || []).map(findDrug).filter(Boolean);
        resultHtml = `
          <div class="caution-box" style="margin-top:14px;">
            <h3 class="caution-title">Tương tác đã ghi nhận của ${escapeHtml(selectedNutrient.name)}</h3>
            <p class="detail-p">${escapeHtml(selectedNutrient.interactions)}</p>
          </div>
          ${linkedDrugs.length ? `
            <div class="section-header" style="margin-top:14px;">
              <h3 class="section-title" style="font-size:15px;">Nhóm thuốc tương tác trực tiếp (${linkedDrugs.length})</h3>
            </div>
            <div class="ios-group">
              ${linkedDrugs.map(renderDrugRow).join("")}
            </div>
          ` : `
            <p class="calc-note" style="margin-top:10px;">Không nằm trong danh sách cảnh báo trực tiếp của 10 nhóm thuốc kê đơn cốt lõi; vẫn nên trao đổi với dược sĩ nếu đang điều trị bệnh mạn tính.</p>
          `}
        `;
      } else {
        resultHtml = `
          <div class="section-header" style="margin-top:14px;">
            <h3 class="section-title" style="font-size:15px;">Toàn bộ ${DRUG_INTERACTIONS.length} nhóm thuốc phổ biến tại Việt Nam</h3>
          </div>
          <div class="ios-group">
            ${DRUG_INTERACTIONS.map(renderDrugRow).join("")}
          </div>
        `;
      }

      return `
        <div class="calc-block">
          <h2 class="calc-title">Bộ lọc kiểm tra tương tác Thuốc ↔ Vi chất</h2>
          <p class="calc-desc">Chọn nhóm thuốc kê đơn và/hoặc vi chất, thực phẩm bổ sung để kiểm tra nhanh nguy cơ tương tác và quy tắc uống cách giờ (FDA/NIH).</p>
          <div class="form-grid">
            <div class="form-field full">
              <label class="form-label" for="checkDrugSelect">1. Nhóm thuốc đang dùng</label>
              <select class="form-select" id="checkDrugSelect" data-checker-field="drugId">
                <option value="all" ${drugId === "all" ? "selected" : ""}>Tất cả (${DRUG_INTERACTIONS.length} nhóm thuốc)</option>
                ${DRUG_INTERACTIONS.map(dr => `
                  <option value="${dr.id}" ${drugId === dr.id ? "selected" : ""}>${escapeHtml(dr.name)}</option>
                `).join("")}
              </select>
            </div>
            <div class="form-field full">
              <label class="form-label" for="checkNutrientSelect">2. Vi chất / Bổ trợ cần kiểm tra</label>
              <select class="form-select" id="checkNutrientSelect" data-checker-field="nutrientId">
                <option value="all" ${nutrientId === "all" ? "selected" : ""}>Tất cả (${NUTRIENTS.length} dưỡng chất &amp; hoạt chất)</option>
                ${NUTRIENTS.map(n => `
                  <option value="${n.id}" ${nutrientId === n.id ? "selected" : ""}>${escapeHtml(n.name)}</option>
                `).join("")}
              </select>
            </div>
          </div>
          ${resultHtml}
        </div>
      `;
    }
