// Trang Tổng quan: thẻ mở đầu, mẹo hôm nay, công cụ dùng nhiều, lộ trình theo tuổi

// Chỉ chọn giao thức chung, phù hợp với đa số người lớn khỏe mạnh; lưu ý và ngoại lệ nằm trong bài chi tiết
const DAILY_TIP_IDS = [
  "morning-sunlight", "dash-sodium", "post-meal-walk", "sleep-hygiene", "fiber-first", "desk-ergonomics",
  "caffeine-cutoff", "sun-protection", "zone2-cardio", "breathing-stress", "meal-timing-sleep", "oral-hygiene-periodontitis"
];
let _dailyTipShift = 0;

function getDailyTip() {
  const tips = DAILY_TIP_IDS.map(findTip).filter(Boolean);
  if (!tips.length) return null;
  const now = new Date();
  const dayNumber = Math.floor((now.getTime() - now.getTimezoneOffset() * 60000) / 86400000);
  return tips[(dayNumber + _dailyTipShift) % tips.length];
}

function showNextDailyTip() {
  _dailyTipShift++;
  const box = document.getElementById("dailyTip");
  if (!box) return;
  box.innerHTML = renderDailyTipInner();
  box.classList.remove("tip-changed");
  void box.offsetWidth; // chạy lại hiệu ứng khi bấm liên tiếp
  box.classList.add("tip-changed");
}

function renderDailyTipInner() {
  const tip = getDailyTip();
  if (!tip) return "";
  const textLines = tip.title.length > 57 ? 2 : 3; // tiêu đề dài chiếm 3 dòng thì bớt một dòng nội dung
  return `
    <span class="row-icon tint-teal" aria-hidden="true">${lineIcon("bulb")}</span>
    <div class="hero-tip-body">
      <p class="section-eyebrow">Mẹo hôm nay</p>
      <h2 class="hero-tip-title">${escapeHtml(tip.title)}</h2>
      <p class="hero-tip-text" style="-webkit-line-clamp:${textLines}">${escapeHtml(tip.action)}</p>
    </div>
    <div class="hero-tip-actions">
      <button type="button" class="hero-tip-btn primary" data-open-type="tip" data-open-id="${escapeHtml(tip.id)}">Đọc cách làm</button>
      <button type="button" class="hero-tip-btn" data-next-tip="1">${lineIcon("refresh", 16)}<span>Mẹo khác</span></button>
    </div>
  `;
}

function renderHero() {
  return `
    <section class="hero-card" aria-label="Giới thiệu">
      <div class="hero-art">
        <svg class="hero-lines" viewBox="0 0 390 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <circle cx="330" cy="38" r="74"/><circle cx="330" cy="38" r="112"/><circle cx="330" cy="38" r="152"/>
          <path class="hero-pulse" d="M-6 48h148l9-9 11 18 13-42 15 50 10-17h198"/>
          <path class="hero-cross" d="M318 14h24v12h12v24h-12v12h-24v-12h-12v-24h12z"/>
        </svg>
        <h1 class="hero-title">Hiểu đúng bệnh,<br>chăm đúng cách</h1>
        <p class="hero-sub">Kiến thức y khoa có nguồn kiểm chứng, đọc được cả khi mất mạng. Không thay thế bác sĩ.</p>
        <div class="hero-stats" role="group" aria-label="Kho nội dung">
          <button type="button" class="hero-stat" data-jump-tab="diseases"><strong>${DISEASES.length}</strong> bệnh lý</button>
          <button type="button" class="hero-stat" data-jump-tab="nutrients"><strong>${NUTRIENTS.length}</strong> dưỡng chất</button>
          <button type="button" class="hero-stat" data-jump-tab="tips"><strong>${TIPS.length}</strong> giao thức</button>
        </div>
      </div>
      <div class="hero-tip" id="dailyTip">${renderDailyTipInner()}</div>
    </section>
  `;
}

function renderToolTile(tool) {
  return `
    <button type="button" class="tool-tile" ${tool.attr}>
      <span class="row-icon tint-${tool.tint}" aria-hidden="true">${lineIcon(tool.icon)}</span>
      <span class="tool-name">${tool.name}</span>
      <span class="tool-note">${tool.note}</span>
    </button>
  `;
}

function renderToolGrid() {
  const tools = [
    { attr: 'data-jump-tool-mode="checker"', icon: "pill", tint: "blue", name: "Tương tác thuốc", note: `${DRUG_INGREDIENTS.length} hoạt chất và biệt dược` },
    { attr: 'data-jump-tool-mode="lab"', icon: "testTube", tint: "violet", name: "Đọc phiếu xét nghiệm", note: "16 chỉ số thường gặp" },
    { attr: 'data-jump-vitals="true"', icon: "activity", tint: "teal", name: "Nhật ký chỉ số", note: "Huyết áp, đường huyết, cân nặng" },
    { attr: 'data-jump-tool-mode="fever"', icon: "thermometer", tint: "amber", name: "Tính liều hạ sốt", note: "Theo cân nặng và độ tuổi" },
    { attr: 'data-open-previsit="general"', icon: "clipboard", tint: "green", name: "Phiếu đi khám", note: "Triệu chứng, thuốc, câu hỏi" },
    { attr: 'data-jump-tool-mode="body"', icon: "calculator", tint: "teal", name: "BMI và công cụ khác", note: "WHtR, eGFR, FINDRISC…" }
  ];
  return `<div class="tool-grid">${tools.map(renderToolTile).join("")}</div>`;
}

const AGE_PATH_VISUALS = {
  "0-17": ["baby", "Tiêm chủng, sàng lọc sơ sinh, thị lực và phát triển"],
  "18-39": ["heartPulse", "Huyết áp, viêm gan B/C, sàng lọc theo yếu tố nguy cơ"],
  "40-49": ["shieldCheck", "Nhũ ảnh từ tuổi 40, đại trực tràng từ tuổi 45"],
  "50-64": ["stethoscope", "Đại trực tràng, phổi nếu hút thuốc, tim mạch, zona"],
  "65+": ["users", "Loãng xương, thị thính lực, trí nhớ, phế cầu"]
};

function renderAgePaths() {
  const myAge = state.profile && state.profile.saved ? mapAgeToScreeningBucket(state.profile.age) : "";
  return `
    <div class="card-scroller">
      ${SCREENING_AGES.map((age, i) => {
        const [icon, note] = AGE_PATH_VISUALS[age.id] || ["shieldCheck", ""];
        return `
          <button type="button" class="path-card path-${i}" data-jump-screening="true" data-screening-age-target="${escapeHtml(age.id)}">
            <span class="path-art" aria-hidden="true">${lineIcon(icon, 44)}</span>
            ${age.id === myAge ? '<span class="path-mine">Tuổi của bạn</span>' : ""}
            <span class="path-name">${escapeHtml(age.label)}</span>
            <span class="path-note">${escapeHtml(note)}</span>
          </button>
        `;
      }).join("")}
    </div>
  `;
}

function renderNutrientMiniCard(n) {
  return `
    <button type="button" class="mini-card" data-open-type="nutrient" data-open-id="${escapeHtml(n.id)}">
      ${rowIconHtml("nutrient", n)}
      <span class="mini-name">${escapeHtml(n.name.replace(/\s*\(.*\)$/, ""))}</span>
      <span class="mini-note">${escapeHtml(n.enName)}</span>
    </button>
  `;
}

function renderSectionHead(eyebrow, title, actionHtml) {
  return `
    <div class="section-header">
      <div>
        <p class="section-eyebrow">${eyebrow}</p>
        <h2 class="section-title">${title}</h2>
      </div>
      ${actionHtml || ""}
    </div>
  `;
}

function renderOverviewTab() {
  const featuredDiseases = ["hypertension", "t2dm", "hpylori", "insomnia"].map(findDisease).filter(Boolean);
  const featuredNutrients = ["vitamin-d3", "iron", "magnesium", "omega3", "calcium", "zinc"].map(findNutrient).filter(Boolean);
  const seeAll = tab => `<button type="button" class="link-btn" data-jump-tab="${tab}">Xem tất cả</button>`;

  return `
    <button type="button" class="emergency-banner-card" data-open-emergency="1">
      <span class="emergency-banner-icon" aria-hidden="true">${lineIcon("phone", 22)}</span>
      <span class="emergency-banner-text">
        <span class="emergency-banner-title">Cấp cứu 115</span>
        <span class="emergency-banner-sub">6 phác đồ sơ cứu, tính liều hạ sốt</span>
      </span>
      ${ICONS.chevronRight}
    </button>

    ${renderHero()}
    ${renderPersonalizedOverviewCard()}

    ${renderSectionHead("Làm ngay trên máy", "Công cụ dùng nhiều", '<button type="button" class="link-btn" data-jump-tools="true">Tất cả công cụ</button>')}
    ${renderToolGrid()}

    ${renderSectionHead("Khám đúng lúc", "Tầm soát theo độ tuổi")}
    ${renderAgePaths()}

    ${renderSectionHead("Hay gặp tại Việt Nam", "Bệnh lý trọng tâm", seeAll("diseases"))}
    <div class="ios-group">
      ${featuredDiseases.map(renderDiseaseRow).join("")}
    </div>

    ${renderSectionHead("Bữa ăn thường thiếu", "Vi chất cần để ý", seeAll("nutrients"))}
    <div class="card-scroller">
      ${featuredNutrients.map(renderNutrientMiniCard).join("")}
    </div>

    ${renderSectionHead("Tra cứu nhanh", "Sổ tay tại nhà")}
    <div class="ios-group">
      <button type="button" class="list-row" data-jump-firstaid="true">
        <span class="row-icon tint-red" aria-hidden="true">${lineIcon("siren")}</span>
        <span class="row-main">
          <span class="row-title">Sơ cứu và nhận diện cấp cứu</span>
          <span class="row-sub">Đột quỵ, đau ngực, phản vệ, bỏng, pha Oresol, sốt nghi Dengue.</span>
        </span>
        <span class="row-right">${ICONS.chevronRight}</span>
      </button>
      <button type="button" class="list-row" data-jump-drugs="true">
        <span class="row-icon tint-blue" aria-hidden="true">${lineIcon("pill")}</span>
        <span class="row-main">
          <span class="row-title">Lưu ý theo nhóm thuốc</span>
          <span class="row-sub">${DRUG_INTERACTIONS.length} nhóm: thứ cần tránh, thứ cần uống cách giờ.</span>
        </span>
        <span class="row-right">${ICONS.chevronRight}</span>
      </button>
    </div>

    <div class="disclaimer-strip home-disclaimer">
      <div class="disclaimer-row">
        <span class="disclaimer-icon">${ICONS.shield}</span>
        <p class="disclaimer-text">
          <strong>Miễn trừ y khoa:</strong> Thông tin tổng hợp từ WHO, CDC, NIH, NHS, Cochrane và Bộ Y tế Việt Nam chỉ mang tính tham khảo giáo dục sức khỏe, không thay thế chẩn đoán hay phác đồ của bác sĩ. Gọi <strong>115</strong> khi có dấu hiệu cấp cứu.
        </p>
      </div>
    </div>
  `;
}
