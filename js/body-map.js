// Bản đồ vùng đau tương tác nhẹ SVG (Đau ngực & 7 vùng bụng trọng điểm) — v3.0.0
// Chạm vùng đau để xem nguyên nhân thường gặp, cảnh báo đỏ và ghi thẳng vào Phiếu đi khám bác sĩ

const BODY_PAIN_ZONES = {
  "chest": {
    label: "Đau ngực (Sau xương ức / Ngực trái)",
    causes: "Hội chứng mạch vành cấp (nhồi máu cơ tim), trào ngược dạ dày (GERD), căng cơ thành ngực, viêm màng phổi, cơn hoảng sợ.",
    redFlag: "Đau thắt bóp nghẹt sau xương ức lan vai trái/hàm/lưng, kèm khó thở, vã mồ hôi lạnh, buồn nôn: GỌI 115 NGAY.",
    relatedDiseases: ["hypertension", "gerd", "panic-disorder"],
    relatedTip: "first-aid-chest-pain-acs"
  },
  "ruq": {
    label: "Hạ sườn phải (Bụng trên bên phải)",
    causes: "Sỏi túi mật / viêm túi mật cấp, viêm gan cấp/mạn, gan nhiễm mỡ lớn, áp xe gan, tiền sản giật (ở thai phụ ≥20 tuần).",
    redFlag: "Đau dữ dội kèm sốt cao rét run, vàng da/vàng mắt (nghi nhiễm trùng đường mật) hoặc ở thai phụ ≥20 tuần kèm HA cao: Khám cấp cứu ngay.",
    relatedDiseases: ["masld", "hepatitis-b", "liver-cancer", "preeclampsia"]
  },
  "epigastric": {
    label: "Thượng vị (Vùng dưới mũi ức, giữa bụng trên)",
    causes: "Viêm loét dạ dày – tá tràng (H. pylori / NSAID), trào ngược GERD, viêm tụy cấp; ĐẶC BIỆT có thể là biểu hiện không điển hình của Nhồi máu cơ tim thành dưới.",
    redFlag: "Đau dữ dội như dao đâm lan sau lưng kèm nôn nhiều (viêm tụy cấp), nôn ra máu/phân đen, hoặc kèm khó thở vã mồ hôi ở người >45 tuổi: Gọi 115 / Cấp cứu ngay.",
    relatedDiseases: ["gerd", "hpylori", "preeclampsia"]
  },
  "luq": {
    label: "Hạ sườn trái (Bụng trên bên trái)",
    causes: "Viêm dạ dày vùng đáy vị, đầy hơi đại tràng góc lách, viêm tụy, tổn thương lách (nếu có chấn thương bụng).",
    redFlag: "Đau dữ dội sau chấn thương/té ngã kèm choáng váng, mạch nhanh (nghi vỡ lách) hoặc sốt cao lạnh run: Gọi 115 ngay.",
    relatedDiseases: ["hpylori", "ibs"]
  },
  "umbilical": {
    label: "Quanh rốn (Vùng giữa bụng)",
    causes: "Viêm ruột cấp / ngộ độc thực phẩm, hội chứng ruột kích thích (IBS), nhiễm giun đường ruột, giai đoạn đầu của Viêm ruột thừa (sau đó khu trú về hố chậu phải).",
    redFlag: "Đau quanh rốn sau vài giờ chuyển xuống hố chậu phải kèm sốt/buồn nôn, hoặc đau quặn từng cơn kèm nôn, bí trung đại tiện: Cấp cứu ngoại khoa ngay.",
    relatedDiseases: ["ibs", "helminthiasis"]
  },
  "rlq": {
    label: "Hố chậu phải (Bụng dưới bên phải)",
    causes: "VIÊM RUỘT THỪA CẤP (ưu tiên loại trừ hàng đầu), sỏi niệu quản phải, u nang buồng trứng xoắn hoặc thai ngoài tử cung vỡ (ở nữ).",
    redFlag: "Đau tăng dần ấn đau nhói, sốt nhẹ, buồn nôn, chán ăn: KHÔNG tự uống thuốc giảm đau/kháng sinh, đi cấp cứu ngoại khoa ngay (nữ trễ kinh đau đột ngột choáng váng: Gọi 115).",
    relatedDiseases: ["kidney-stones", "uti"]
  },
  "llq": {
    label: "Hố chậu trái (Bụng dưới bên trái)",
    causes: "Viêm túi thừa đại tràng (người >45 tuổi), táo bón nặng, hội chứng ruột kích thích (IBS), sỏi niệu quản trái, bệnh lý phần phụ ở nữ.",
    redFlag: "Đau dữ dội kèm sốt cao, đi ngoài ra máu, bụng gồng cứng hoặc nữ trễ kinh đau bụng đột ngột: Cấp cứu ngay.",
    relatedDiseases: ["ibs", "colorectal-cancer", "kidney-stones"]
  },
  "suprapubic": {
    label: "Hạ vị (Vùng bụng dưới chính giữa, trên xương mu)",
    causes: "Viêm bàng quang / nhiễm trùng đường tiểu, bí tiểu cấp (BPH ở nam lớn tuổi), đau bụng kinh / viêm vùng chậu (PID) ở nữ.",
    redFlag: "Không tiểu được (cầu bàng quang căng đau), sốt cao rét run đau hông lưng, hoặc ra máu âm đạo nhiều khi mang thai: Cấp cứu ngay.",
    relatedDiseases: ["uti", "bph", "vaginitis"]
  }
};

function renderBodyPainMapTool() {
  const activeId = state.painZone || "epigastric";
  const z = BODY_PAIN_ZONES[activeId] || BODY_PAIN_ZONES.epigastric;
  const fillOf = id => id === activeId ? "var(--red)" : "var(--accent-soft)";
  const strokeOf = id => id === activeId ? "var(--red)" : "var(--accent)";
  const txtOf = id => id === activeId ? "var(--on-red)" : "var(--text-primary)";

  const diseases = (z.relatedDiseases || []).map(findDisease).filter(Boolean);

  return `
    <div class="calc-block">
      <h2 class="calc-title">Bản đồ vùng đau tương tác (Ngực &amp; Bụng)</h2>
      <p class="calc-desc">Chạm trực tiếp vào vùng đang đau trên sơ đồ (theo góc nhìn giải phẫu của chính bạn: bên phải cơ thể nằm bên trái hình) để xem cảnh báo đỏ và ghi chính xác vào Phiếu đi khám.</p>
      <div class="bodymap-wrap">
        <svg viewBox="0 0 260 280" class="bodymap-svg" role="group" aria-label="Bản đồ tương tác vùng đau ngực và bụng">
          <!-- Khung thân người tối giản -->
          <path d="M82,18 C82,6 178,6 178,18 L214,48 L206,256 C206,268 186,274 130,274 C74,274 54,268 54,256 L46,48 Z" fill="var(--bg-subtle)" stroke="var(--border-hairline)" stroke-width="1.5"/>
          <text x="26" y="34" font-size="9" font-weight="700" fill="var(--text-tertiary)">PHẢI</text>
          <text x="210" y="34" font-size="9" font-weight="700" fill="var(--text-tertiary)">TRÁI</text>

          <!-- Ngực -->
          <g class="pain-zone-hit" data-pain-zone="chest" role="button" tabindex="0" aria-label="Vùng đau ngực">
            <rect x="64" y="36" width="132" height="50" rx="12" fill="${fillOf("chest")}" stroke="${strokeOf("chest")}" stroke-width="1.4" opacity="0.92"/>
            <text x="130" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="${txtOf("chest")}">ĐAU NGỰC</text>
          </g>

          <!-- Tầng bụng trên: Hạ sườn phải | Thượng vị | Hạ sườn trái -->
          <g class="pain-zone-hit" data-pain-zone="ruq" role="button" tabindex="0" aria-label="Hạ sườn phải">
            <rect x="58" y="94" width="44" height="52" rx="8" fill="${fillOf("ruq")}" stroke="${strokeOf("ruq")}" stroke-width="1.2"/>
            <text x="80" y="118" text-anchor="middle" font-size="8.8" font-weight="700" fill="${txtOf("ruq")}">Hạ sườn</text>
            <text x="80" y="130" text-anchor="middle" font-size="8.8" font-weight="700" fill="${txtOf("ruq")}">Phải</text>
          </g>
          <g class="pain-zone-hit" data-pain-zone="epigastric" role="button" tabindex="0" aria-label="Thượng vị">
            <rect x="106" y="94" width="48" height="52" rx="8" fill="${fillOf("epigastric")}" stroke="${strokeOf("epigastric")}" stroke-width="1.2"/>
            <text x="130" y="124" text-anchor="middle" font-size="9" font-weight="700" fill="${txtOf("epigastric")}">Thượng vị</text>
          </g>
          <g class="pain-zone-hit" data-pain-zone="luq" role="button" tabindex="0" aria-label="Hạ sườn trái">
            <rect x="158" y="94" width="44" height="52" rx="8" fill="${fillOf("luq")}" stroke="${strokeOf("luq")}" stroke-width="1.2"/>
            <text x="180" y="118" text-anchor="middle" font-size="8.8" font-weight="700" fill="${txtOf("luq")}">Hạ sườn</text>
            <text x="180" y="130" text-anchor="middle" font-size="8.8" font-weight="700" fill="${txtOf("luq")}">Trái</text>
          </g>

          <!-- Quanh rốn -->
          <g class="pain-zone-hit" data-pain-zone="umbilical" role="button" tabindex="0" aria-label="Quanh rốn">
            <rect x="86" y="152" width="88" height="44" rx="10" fill="${fillOf("umbilical")}" stroke="${strokeOf("umbilical")}" stroke-width="1.2"/>
            <text x="130" y="178" text-anchor="middle" font-size="10" font-weight="700" fill="${txtOf("umbilical")}">Quanh rốn</text>
          </g>

          <!-- Tầng bụng dưới: Hố chậu phải | Hạ vị | Hố chậu trái -->
          <g class="pain-zone-hit" data-pain-zone="rlq" role="button" tabindex="0" aria-label="Hố chậu phải">
            <rect x="58" y="202" width="44" height="56" rx="8" fill="${fillOf("rlq")}" stroke="${strokeOf("rlq")}" stroke-width="1.2"/>
            <text x="80" y="228" text-anchor="middle" font-size="8.8" font-weight="700" fill="${txtOf("rlq")}">Hố chậu</text>
            <text x="80" y="240" text-anchor="middle" font-size="8.8" font-weight="700" fill="${txtOf("rlq")}">Phải</text>
          </g>
          <g class="pain-zone-hit" data-pain-zone="suprapubic" role="button" tabindex="0" aria-label="Hạ vị">
            <rect x="106" y="202" width="48" height="56" rx="8" fill="${fillOf("suprapubic")}" stroke="${strokeOf("suprapubic")}" stroke-width="1.2"/>
            <text x="130" y="234" text-anchor="middle" font-size="9.5" font-weight="700" fill="${txtOf("suprapubic")}">Hạ vị</text>
          </g>
          <g class="pain-zone-hit" data-pain-zone="llq" role="button" tabindex="0" aria-label="Hố chậu trái">
            <rect x="158" y="202" width="44" height="56" rx="8" fill="${fillOf("llq")}" stroke="${strokeOf("llq")}" stroke-width="1.2"/>
            <text x="180" y="228" text-anchor="middle" font-size="8.8" font-weight="700" fill="${txtOf("llq")}">Hố chậu</text>
            <text x="180" y="240" text-anchor="middle" font-size="8.8" font-weight="700" fill="${txtOf("llq")}">Trái</text>
          </g>
        </svg>
      </div>

      <div class="calc-result" style="margin-top:12px;">
        <h3 class="detail-block-title" style="margin:0 0 6px;color:var(--red);">${escapeHtml(z.label)}</h3>
        <p class="detail-p" style="margin:0 0 8px;"><strong>Nguyên nhân thường gặp:</strong> ${escapeHtml(z.causes)}</p>
        <div class="red-flag-box" role="alert" style="margin:8px 0;">
          <h4 class="red-flag-title">${ICONS.alertRed} Cảnh báo đỏ cần cấp cứu</h4>
          <p class="detail-p" style="margin:0;">${escapeHtml(z.redFlag)}</p>
        </div>
        <button type="button" class="action-btn primary" id="addPainToPrevisitBtn" data-pain-label="${escapeHtml(z.label)}" style="width:100%;margin-top:8px;">
          + Ghi vị trí đau này vào Phiếu đi khám
        </button>
        ${(diseases.length || z.relatedTip) ? `
          <div class="crosslink-wrap" style="margin-top:10px;">
            ${z.relatedTip ? `<button type="button" class="crosslink-btn" data-open-type="tip" data-open-id="${escapeHtml(z.relatedTip)}">${ICONS.link}<span>Phác đồ cấp cứu đau ngực</span></button>` : ""}
            ${diseases.map(d => `<button type="button" class="crosslink-btn" data-open-type="disease" data-open-id="${escapeHtml(d.id)}">${ICONS.link}<span>${escapeHtml(d.name)}</span></button>`).join("")}
          </div>
        ` : ""}
      </div>
    </div>
  `;
}
