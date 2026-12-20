// Module trực quan hóa thang đo nguy cơ SVG thuần (v2.16.0)
// Không phụ thuộc thư viện ngoài, tự thích ứng Dark/Light Mode qua biến CSS

function renderLinearGaugeSvg(opts) {
  const min = Number(opts.min);
  const max = Number(opts.max);
  const rawVal = Number(opts.value);
  if (!Number.isFinite(rawVal) || !Number.isFinite(min) || !Number.isFinite(max) || max <= min) return "";

  const clamped = Math.max(min, Math.min(max, rawVal));
  const pct = (clamped - min) / (max - min);
  const W = 320, H = 56, padL = 10, padR = 10, barY = 22, barH = 12;
  const barW = W - padL - padR;
  const xPos = v => padL + ((Math.max(min, Math.min(max, v)) - min) / (max - min)) * barW;
  const ptrX = padL + pct * barW;

  const colorMap = {
    green: "var(--green)",
    accent: "var(--accent)",
    amber: "var(--amber)",
    orange: "#D97706",
    red: "var(--red)",
    neutral: "var(--text-tertiary)"
  };

  const zones = Array.isArray(opts.zones) ? opts.zones : [];
  const segs = zones.map((z, i) => {
    const x1 = xPos(z.from);
    const x2 = xPos(z.to);
    const w = Math.max(1, x2 - x1);
    const fill = colorMap[z.color] || colorMap.neutral;
    const rx = (i === 0 || i === zones.length - 1) ? 4 : 0;
    const midX = (x1 + x2) / 2;
    return `
      <rect x="${x1.toFixed(1)}" y="${barY}" width="${w.toFixed(1)}" height="${barH}" rx="${rx}" fill="${fill}" opacity="0.85"></rect>
      ${z.label && w >= 32 ? `<text x="${midX.toFixed(1)}" y="${barY + barH + 13}" text-anchor="middle" font-size="8.5" fill="var(--text-tertiary)">${escapeHtml(z.label)}</text>` : ""}
    `;
  }).join("");

  const ticks = Array.isArray(opts.ticks) ? opts.ticks.map(t => {
    const tx = xPos(t.val);
    return `
      <line x1="${tx.toFixed(1)}" y1="${barY}" x2="${tx.toFixed(1)}" y2="${barY + barH}" stroke="var(--bg-surface)" stroke-width="1.2"></line>
      <text x="${tx.toFixed(1)}" y="${barY - 5}" text-anchor="middle" font-size="8.5" fill="var(--text-tertiary)">${escapeHtml(t.label)}</text>
    `;
  }).join("") : "";

  const markerText = opts.markerLabel || String(rawVal);

  return `
    <div class="svg-gauge-wrap">
      <svg viewBox="0 0 ${W} ${H}" class="svg-gauge" role="img" aria-label="${escapeHtml(opts.ariaLabel || "Thang đo mức độ nguy cơ")}">
        ${segs}
        ${ticks}
        <polygon points="${ptrX.toFixed(1)},${barY - 1} ${(ptrX - 5.5).toFixed(1)},${barY - 10} ${(ptrX + 5.5).toFixed(1)},${barY - 10}" fill="var(--text-primary)"></polygon>
        <circle cx="${ptrX.toFixed(1)}" cy="${barY + barH / 2}" r="4.5" fill="var(--bg-surface)" stroke="var(--text-primary)" stroke-width="2"></circle>
      </svg>
      <div class="svg-gauge-caption tabular">Vị trí của bạn: <strong>${escapeHtml(markerText)}</strong></div>
    </div>
  `;
}

function renderBmiGaugeSvg(bmiNum) {
  return renderLinearGaugeSvg({
    value: bmiNum,
    min: 15,
    max: 32,
    markerLabel: `BMI ${Number(bmiNum).toFixed(1)} kg/m²`,
    ariaLabel: `Thang đo BMI châu Á hiện tại ${Number(bmiNum).toFixed(1)} kg/m²`,
    zones: [
      { from: 15, to: 18.5, color: "amber", label: "Thiếu cân" },
      { from: 18.5, to: 23, color: "green", label: "Bình thường" },
      { from: 23, to: 25, color: "amber", label: "Thừa cân" },
      { from: 25, to: 32, color: "red", label: "Béo phì (≥25)" }
    ],
    ticks: [
      { val: 18.5, label: "18,5" },
      { val: 23, label: "23" },
      { val: 25, label: "25" }
    ]
  });
}

function renderWhtrGaugeSvg(whtrNum) {
  return renderLinearGaugeSvg({
    value: whtrNum,
    min: 0.35,
    max: 0.70,
    markerLabel: `WHtR ${Number(whtrNum).toFixed(2)}`,
    ariaLabel: `Thang đo tỷ lệ vòng eo trên chiều cao WHtR hiện tại ${Number(whtrNum).toFixed(2)}`,
    zones: [
      { from: 0.35, to: 0.40, color: "amber", label: "Gầy" },
      { from: 0.40, to: 0.50, color: "green", label: "Khỏe mạnh" },
      { from: 0.50, to: 0.60, color: "amber", label: "Tăng nguy cơ" },
      { from: 0.60, to: 0.70, color: "red", label: "Cao (≥0,60)" }
    ],
    ticks: [
      { val: 0.40, label: "0,40" },
      { val: 0.50, label: "0,50" },
      { val: 0.60, label: "0,60" }
    ]
  });
}

function renderFindriscGaugeSvg(score) {
  return renderLinearGaugeSvg({
    value: score,
    min: 0,
    max: 26,
    markerLabel: `${score} / 26 điểm`,
    ariaLabel: `Thang điểm nguy cơ đái tháo đường FINDRISC ${score} trên 26 điểm`,
    zones: [
      { from: 0, to: 7, color: "green", label: "Thấp" },
      { from: 7, to: 12, color: "accent", label: "Nhẹ" },
      { from: 12, to: 15, color: "amber", label: "TB" },
      { from: 15, to: 21, color: "orange", label: "Cao" },
      { from: 21, to: 26, color: "red", label: "Rất cao" }
    ],
    ticks: [
      { val: 7, label: "7" },
      { val: 12, label: "12" },
      { val: 15, label: "15" },
      { val: 21, label: "21" }
    ]
  });
}

function renderHbpmGaugeSvg(avgSys) {
  return renderLinearGaugeSvg({
    value: avgSys,
    min: 95,
    max: 195,
    markerLabel: `Tâm thu TB ${avgSys} mmHg`,
    ariaLabel: `Thang đo huyết áp tâm thu trung bình tại nhà ${avgSys} mmHg`,
    zones: [
      { from: 95, to: 120, color: "green", label: "Ổn định" },
      { from: 120, to: 135, color: "amber", label: "Tăng nhẹ" },
      { from: 135, to: 180, color: "orange", label: "Tăng HA tại nhà" },
      { from: 180, to: 195, color: "red", label: "≥180" }
    ],
    ticks: [
      { val: 120, label: "120" },
      { val: 135, label: "135" },
      { val: 180, label: "180" }
    ]
  });
}

function renderGlucoseGaugeSvg(mmol, timing) {
  const isPost = timing === "postmeal";
  return renderLinearGaugeSvg({
    value: mmol,
    min: 2.5,
    max: 14.0,
    markerLabel: `${mmol} mmol/L (${Math.round(mmol * 18)} mg/dL)`,
    ariaLabel: `Thang đo đường huyết ${isPost ? "sau ăn 2 giờ" : "lúc đói"} ${mmol} mmol/L`,
    zones: isPost ? [
      { from: 2.5, to: 3.9, color: "red", label: "Hạ ĐH" },
      { from: 3.9, to: 7.8, color: "green", label: "Ổn định" },
      { from: 7.8, to: 11.1, color: "amber", label: "Theo dõi" },
      { from: 11.1, to: 14.0, color: "red", label: "Cao ≥11,1" }
    ] : [
      { from: 2.5, to: 3.9, color: "red", label: "Hạ ĐH" },
      { from: 3.9, to: 5.6, color: "green", label: "Bình thường" },
      { from: 5.6, to: 7.0, color: "amber", label: "Tiền ĐTĐ" },
      { from: 7.0, to: 14.0, color: "red", label: "Cao ≥7,0" }
    ],
    ticks: isPost ? [
      { val: 3.9, label: "3,9" },
      { val: 7.8, label: "7,8" },
      { val: 11.1, label: "11,1" }
    ] : [
      { val: 3.9, label: "3,9" },
      { val: 5.6, label: "5,6" },
      { val: 7.0, label: "7,0" }
    ]
  });
}

// Bản đồ nhiệt KDIGO (G1–G5 x A1–A3) thu gọn cho công cụ eGFR
function renderKdigoHeatmapSvg(egfrVal) {
  const v = Number(egfrVal);
  if (!Number.isFinite(v)) return "";
  const activeRow = v >= 90 ? 0 : v >= 60 ? 1 : v >= 45 ? 2 : v >= 30 ? 3 : v >= 15 ? 4 : 5;
  const rows = [
    { code: "G1", range: "≥90", cells: ["green", "amber", "orange"] },
    { code: "G2", range: "60–89", cells: ["green", "amber", "orange"] },
    { code: "G3a", range: "45–59", cells: ["amber", "orange", "red"] },
    { code: "G3b", range: "30–44", cells: ["orange", "red", "red"] },
    { code: "G4", range: "15–29", cells: ["red", "red", "red"] },
    { code: "G5", range: "<15", cells: ["red", "red", "red"] }
  ];
  const fills = {
    green: "rgba(6, 118, 71, 0.25)",
    amber: "rgba(217, 119, 6, 0.28)",
    orange: "rgba(234, 88, 12, 0.35)",
    red: "rgba(180, 35, 24, 0.42)"
  };
  const labels = { green: "Thấp", amber: "TB", orange: "Cao", red: "Rất cao" };

  const W = 320, rowH = 22, topY = 26, leftW = 86, colW = 74;
  const H = topY + rows.length * rowH + 8;

  const bodySvg = rows.map((r, ri) => {
    const y = topY + ri * rowH;
    const isAct = ri === activeRow;
    const cellsSvg = r.cells.map((c, ci) => {
      const x = leftW + ci * colW;
      return `
        <rect x="${x}" y="${y}" width="${colW - 3}" height="${rowH - 3}" rx="4" fill="${fills[c]}" ${isAct ? 'stroke="var(--text-primary)" stroke-width="1.6"' : 'stroke="var(--border-hairline)" stroke-width="0.6"'}></rect>
        <text x="${x + (colW - 3) / 2}" y="${y + 13}" text-anchor="middle" font-size="9" font-weight="${isAct ? "700" : "500"}" fill="var(--text-primary)">${labels[c]}</text>
      `;
    }).join("");
    return `
      <text x="4" y="${y + 13}" font-size="9.5" font-weight="${isAct ? "700" : "500"}" fill="${isAct ? "var(--accent)" : "var(--text-secondary)"}">${isAct ? "▶ " : ""}${r.code} (${r.range})</text>
      ${cellsSvg}
    `;
  }).join("");

  return `
    <div class="svg-gauge-wrap" style="margin-top:12px;">
      <div class="svg-gauge-caption" style="margin-bottom:6px;text-align:left;"><strong>Bản đồ nhiệt KDIGO 2024 (eGFR × uACR):</strong> Hàng <strong>${rows[activeRow].code}</strong> là vị trí hiện tại của bạn</div>
      <svg viewBox="0 0 ${W} ${H}" class="svg-gauge" role="img" aria-label="Bản đồ nhiệt phân tầng nguy cơ bệnh thận mạn KDIGO, hiện tại ở mức ${rows[activeRow].code}">
        <text x="4" y="16" font-size="9" font-weight="600" fill="var(--text-tertiary)">eGFR</text>
        <text x="${leftW + colW * 0.5}" y="16" text-anchor="middle" font-size="8.5" font-weight="600" fill="var(--text-tertiary)">A1 (&lt;30)</text>
        <text x="${leftW + colW * 1.5}" y="16" text-anchor="middle" font-size="8.5" font-weight="600" fill="var(--text-tertiary)">A2 (30–300)</text>
        <text x="${leftW + colW * 2.5}" y="16" text-anchor="middle" font-size="8.5" font-weight="600" fill="var(--text-tertiary)">A3 (&gt;300)</text>
        ${bodySvg}
      </svg>
    </div>
  `;
}
