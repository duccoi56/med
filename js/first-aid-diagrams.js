// Bộ 7 Sơ đồ Sơ cứu & Diễn tiến bệnh SVG chuẩn thực chứng (v3.0.1)
// Vẽ vector tối giản, đối chiếu AHA / WHO / Bộ Y tế VN (QĐ 2760/QĐ-BYT), hỗ trợ Dark Mode & trình đọc màn hình

function renderFirstAidDiagram(tipId) {
  const map = {
    "first-aid-stroke-befast": {
      title: "Sơ đồ BE-FAST nhận diện Đột quỵ (Gọi 115 ngay)",
      caption: "Chỉ cần 1 trong 5 dấu hiệu xuất hiện đột ngột: ghi nhớ giờ khởi phát và gọi 115 ngay, không tự bấm huyệt hay cho uống thuốc hạ áp.",
      svg: `<svg viewBox="0 0 340 176" class="diagram-svg" role="img" aria-label="Sơ đồ BE-FAST gồm 6 bước: B mất thăng bằng, E mờ mắt, F méo mặt, A yếu tay, S nói khó, T gọi 115 ngay">
        <rect x="4" y="4" width="106" height="78" rx="10" fill="var(--bg-subtle)" stroke="var(--border-hairline)"/>
        <circle cx="24" cy="24" r="12" fill="var(--accent)"/><text x="24" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">B</text>
        <text x="42" y="27" font-size="10.5" font-weight="700" fill="var(--text-primary)">Balance</text>
        <text x="12" y="50" font-size="9.5" fill="var(--text-secondary)">Mất thăng bằng,</text>
        <text x="12" y="64" font-size="9.5" fill="var(--text-secondary)">chóng mặt đột ngột</text>

        <rect x="117" y="4" width="106" height="78" rx="10" fill="var(--bg-subtle)" stroke="var(--border-hairline)"/>
        <circle cx="137" cy="24" r="12" fill="var(--accent)"/><text x="137" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">E</text>
        <text x="155" y="27" font-size="10.5" font-weight="700" fill="var(--text-primary)">Eyes</text>
        <text x="125" y="50" font-size="9.5" fill="var(--text-secondary)">Mờ mắt, nhìn đôi</text>
        <text x="125" y="64" font-size="9.5" fill="var(--text-secondary)">hoặc mất thị lực</text>

        <rect x="230" y="4" width="106" height="78" rx="10" fill="var(--bg-subtle)" stroke="var(--border-hairline)"/>
        <circle cx="250" cy="24" r="12" fill="var(--accent)"/><text x="250" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">F</text>
        <text x="268" y="27" font-size="10.5" font-weight="700" fill="var(--text-primary)">Face</text>
        <text x="238" y="50" font-size="9.5" fill="var(--text-secondary)">Méo miệng, xệ một</text>
        <text x="238" y="64" font-size="9.5" fill="var(--text-secondary)">bên mặt khi cười</text>

        <rect x="4" y="90" width="106" height="78" rx="10" fill="var(--bg-subtle)" stroke="var(--border-hairline)"/>
        <circle cx="24" cy="110" r="12" fill="var(--accent)"/><text x="24" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">A</text>
        <text x="42" y="113" font-size="10.5" font-weight="700" fill="var(--text-primary)">Arm</text>
        <text x="12" y="136" font-size="9.5" fill="var(--text-secondary)">Tê yếu, rũ một bên</text>
        <text x="12" y="150" font-size="9.5" fill="var(--text-secondary)">tay hoặc chân</text>

        <rect x="117" y="90" width="106" height="78" rx="10" fill="var(--bg-subtle)" stroke="var(--border-hairline)"/>
        <circle cx="137" cy="110" r="12" fill="var(--accent)"/><text x="137" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">S</text>
        <text x="155" y="113" font-size="10.5" font-weight="700" fill="var(--text-primary)">Speech</text>
        <text x="125" y="136" font-size="9.5" fill="var(--text-secondary)">Nói ngọng, dính chữ</text>
        <text x="125" y="150" font-size="9.5" fill="var(--text-secondary)">hoặc không hiểu lời</text>

        <rect x="230" y="90" width="106" height="78" rx="10" fill="var(--red-soft)" stroke="var(--red-border)" stroke-width="1.4"/>
        <circle cx="250" cy="110" r="12" fill="var(--red)"/><text x="250" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">T</text>
        <text x="268" y="113" font-size="10.5" font-weight="700" fill="var(--red)">Time 115</text>
        <text x="238" y="136" font-size="9.5" font-weight="700" fill="var(--red)">GỌI 115 NGAY!</text>
        <text x="238" y="150" font-size="9.5" fill="var(--text-secondary)">Ghi mốc giờ đầu</text>
      </svg>`
    },

    "first-aid-drowning-cpr": {
      title: "Sơ đồ Ép tim ngoài lồng ngực chuẩn AHA (CPR)",
      caption: "Đặt nạn nhân nằm ngửa trên nền cứng; ép liên tục tại 1/2 dưới xương ức, tốc độ 100–120 lần/phút, sâu 5–6 cm (người lớn), để ngực nở lại hoàn toàn.",
      svg: `<svg viewBox="0 0 340 148" class="diagram-svg" role="img" aria-label="Sơ đồ CPR: 1. Đặt 2 tay chồng lên 1/2 dưới xương ức, 2. Tần số 100 đến 120 lần mỗi phút, 3. Độ sâu 5 đến 6 cm ở người lớn">
        <rect x="4" y="6" width="104" height="134" rx="10" fill="var(--bg-subtle)" stroke="var(--border-hairline)"/>
        <text x="56" y="24" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent)">1. VỊ TRÍ ĐẶT TAY</text>
        <ellipse cx="56" cy="54" rx="22" ry="14" fill="none" stroke="var(--text-secondary)" stroke-width="1.6"/>
        <line x1="56" y1="42" x2="56" y2="72" stroke="var(--text-tertiary)" stroke-width="1.4" stroke-dasharray="2 2"/>
        <circle cx="56" cy="60" r="7" fill="var(--red)" opacity="0.85"/>
        <text x="56" y="96" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--text-primary)">1/2 dưới xương ức</text>
        <text x="56" y="110" text-anchor="middle" font-size="8.8" fill="var(--text-secondary)">(Giữa 2 núm vú)</text>
        <text x="56" y="124" text-anchor="middle" font-size="8.8" fill="var(--text-secondary)">Khuỷu tay thẳng</text>

        <rect x="118" y="6" width="104" height="134" rx="10" fill="var(--bg-subtle)" stroke="var(--border-hairline)"/>
        <text x="170" y="24" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent)">2. TẦN SỐ &amp; ĐỘ SÂU</text>
        <text x="170" y="62" text-anchor="middle" font-size="20" font-weight="700" fill="var(--accent)">100–120</text>
        <text x="170" y="76" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">lần ép / phút</text>
        <line x1="134" y1="88" x2="206" y2="88" stroke="var(--border-hairline)"/>
        <text x="170" y="106" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text-primary)">Sâu 5–6 cm</text>
        <text x="170" y="122" text-anchor="middle" font-size="8.8" fill="var(--text-secondary)">(Trẻ nhỏ: ~1/3 ngực)</text>

        <rect x="232" y="6" width="104" height="134" rx="10" fill="var(--red-soft)" stroke="var(--red-border)"/>
        <text x="284" y="24" text-anchor="middle" font-size="10" font-weight="700" fill="var(--red)">3. NGUYÊN TẮC</text>
        <text x="242" y="48" font-size="9.2" fill="var(--text-primary)">• Gọi 115 trước</text>
        <text x="242" y="66" font-size="9.2" fill="var(--text-primary)">• Để ngực nở hết</text>
        <text x="242" y="84" font-size="9.2" fill="var(--text-primary)">• Không dốc ngược</text>
        <text x="242" y="97" font-size="9.2" fill="var(--text-primary)">  chạy vòng quanh</text>
        <text x="242" y="116" font-size="9.2" font-weight="700" fill="var(--red)">• Ép đến khi có</text>
        <text x="242" y="129" font-size="9.2" font-weight="700" fill="var(--red)">  115 hoặc thở lại</text>
      </svg>`
    },

    "first-aid-choking": {
      title: "Sơ đồ Sơ cứu Hóc dị vật chuẩn AHA 2025 (Người lớn vs Trẻ <1 tuổi)",
      caption: "AHA 2025: Người lớn/trẻ >1 tuổi luân phiên 5 vỗ lưng + 5 ép bụng Heimlich (bắt đầu bằng vỗ lưng). Trẻ <1 tuổi: CẤM ấn bụng — luân phiên 5 vỗ lưng đầu thấp + 5 ấn ngực bằng gót 1 bàn tay.",
      svg: `<svg viewBox="0 0 340 144" class="diagram-svg" role="img" aria-label="Sơ đồ xử trí hóc dị vật chuẩn AHA 2025: Người lớn luân phiên 5 vỗ lưng và 5 ép bụng Heimlich; Trẻ dưới 1 tuổi đặt đầu thấp 5 vỗ lưng luân phiên 5 ấn ngực bằng gót một bàn tay">
        <rect x="4" y="6" width="162" height="132" rx="10" fill="var(--accent-soft)" stroke="var(--border-hairline)"/>
        <text x="85" y="24" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent)">NGƯỜI LỚN &amp; TRẺ &gt;1 TUỔI</text>
        <text x="14" y="46" font-size="9.5" fill="var(--text-primary)">1. Hơi cúi: vỗ 5 cái giữa 2 vai</text>
        <text x="14" y="64" font-size="9.5" fill="var(--text-primary)">2. Đứng sau: nắm đấm TRÊN rốn</text>
        <text x="14" y="82" font-size="9.5" fill="var(--text-primary)">3. Ép bụng 5 cái vào trong &amp; LÊN</text>
        <text x="14" y="96" font-size="9.5" fill="var(--text-primary)">   Luân phiên 5 vỗ lưng – 5 ép bụng</text>
        <text x="14" y="116" font-size="9" font-weight="600" fill="var(--amber)">Thai phụ/béo phì: Ép giữa xương ức</text>

        <rect x="174" y="6" width="162" height="132" rx="10" fill="var(--red-soft)" stroke="var(--red-border)"/>
        <text x="255" y="24" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--red)">TRẺ NHŨ NHI (&lt;1 TUỔI)</text>
        <text x="184" y="46" font-size="9.5" fill="var(--text-primary)">1. Đặt nằm sấp dọc cẳng tay,</text>
        <text x="184" y="60" font-size="9.5" fill="var(--text-primary)">   ĐẦU THẤP HƠN THÂN, đỡ hàm</text>
        <text x="184" y="78" font-size="9.5" fill="var(--text-primary)">2. Vỗ 5 cái dứt khoát giữa 2 vai</text>
        <text x="184" y="96" font-size="9.5" fill="var(--text-primary)">3. Lật ngửa: GÓT 1 BÀN TAY ấn ngực 5 cái</text>
        <text x="184" y="116" font-size="9" font-weight="700" fill="var(--red)">✕ CẤM ấn bụng &amp; móc họng mù</text>
      </svg>`
    },

    "first-aid-burns-bleeding": {
      title: "Sơ đồ Sơ cứu Bỏng nhiệt chuẩn WHO",
      caption: "Xả nước mát sạch (15–25°C) liên tục 15–20 phút là bước quan trọng nhất giúp giảm độ sâu tổn thương.",
      svg: `<svg viewBox="0 0 340 132" class="diagram-svg" role="img" aria-label="Sơ đồ sơ cứu bỏng nhiệt: Nên xả nước mát 15 đến 20 phút và che gạc sạch; Cấm chườm đá, bôi kem đánh răng, nước mắm hoặc chọc vỡ bóng nước">
        <rect x="4" y="6" width="162" height="120" rx="10" fill="var(--green-soft)" stroke="var(--green-border)"/>
        <text x="85" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--green)">✓ NÊN LÀM NGAY</text>
        <text x="14" y="48" font-size="9.5" fill="var(--text-primary)">1. Xả dưới vòi NƯỚC MÁT sạch</text>
        <text x="14" y="62" font-size="9.5" font-weight="700" fill="var(--green)">   liên tục 15–20 phút</text>
        <text x="14" y="80" font-size="9.5" fill="var(--text-primary)">2. Tháo nhẫn/đồng hồ trước khi sưng</text>
        <text x="14" y="98" font-size="9.5" fill="var(--text-primary)">3. Che nhẹ bằng gạc vô trùng</text>
        <text x="14" y="113" font-size="9" fill="var(--text-secondary)">   hoặc màng bọc thực phẩm sạch</text>

        <rect x="174" y="6" width="162" height="120" rx="10" fill="var(--red-soft)" stroke="var(--red-border)"/>
        <text x="255" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--red)">✕ TUYỆT ĐỐI TRÁNH</text>
        <text x="184" y="48" font-size="9.5" fill="var(--text-primary)">✕ Không chườm NƯỚC ĐÁ lạnh</text>
        <text x="184" y="66" font-size="9.5" fill="var(--text-primary)">✕ Không bôi kem đánh răng,</text>
        <text x="184" y="80" font-size="9.5" fill="var(--text-primary)">  nước mắm, dầu gió, lá cây</text>
        <text x="184" y="98" font-size="9.5" fill="var(--text-primary)">✕ Không chọc vỡ nốt phồng nước</text>
        <text x="184" y="114" font-size="9.5" fill="var(--text-primary)">✕ Không lột quần áo dính vào da</text>
      </svg>`
    },

    "first-aid-ors-diarrhea": {
      title: "Sơ đồ Pha Oresol chuẩn WHO (245 mOsm/L)",
      caption: "Pha sai nồng độ (quá đặc hoặc chia nửa gói) có thể gây tăng natri máu nguy hiểm, đặc biệt ở trẻ nhỏ.",
      svg: `<svg viewBox="0 0 340 132" class="diagram-svg" role="img" aria-label="Sơ đồ pha Oresol chuẩn WHO: Pha trọn 1 gói vào đúng thể tích nước đun sôi để nguội ghi trên bao bì, dùng trong 24 giờ; cấm chia nửa gói hay pha đặc">
        <rect x="4" y="6" width="162" height="120" rx="10" fill="var(--accent-soft)" stroke="var(--border-hairline)"/>
        <text x="85" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent)">✓ PHA ĐÚNG CHUẨN WHO</text>
        <text x="14" y="48" font-size="9.5" fill="var(--text-primary)">1. Đọc kỹ thể tích trên gói</text>
        <text x="14" y="62" font-size="9.5" font-weight="700" fill="var(--accent)">   (đúng 200 ml hoặc 1.000 ml)</text>
        <text x="14" y="80" font-size="9.5" fill="var(--text-primary)">2. Đổ TRỌN 1 gói vào nước đun</text>
        <text x="14" y="94" font-size="9.5" fill="var(--text-primary)">   sôi để nguội, khuấy tan hết</text>
        <text x="14" y="112" font-size="9.5" fill="var(--text-primary)">3. Uống từng ngụm; bỏ sau 24 giờ</text>

        <rect x="174" y="6" width="162" height="120" rx="10" fill="var(--red-soft)" stroke="var(--red-border)"/>
        <text x="255" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--red)">✕ SAI LẦM NGUY HIỂM</text>
        <text x="184" y="48" font-size="9.5" fill="var(--text-primary)">✕ CẤM chia nửa gói pha ước lượng</text>
        <text x="184" y="68" font-size="9.5" fill="var(--text-primary)">✕ CẤM pha đặc hơn chỉ dẫn</text>
        <text x="184" y="88" font-size="9.5" fill="var(--text-primary)">✕ Không pha bằng sữa, nước</text>
        <text x="184" y="102" font-size="9.5" fill="var(--text-primary)">  ngọt hay nước khoáng có gas</text>
      </svg>`
    },

    "first-aid-anaphylaxis": {
      title: "Sơ đồ Xử trí Phản vệ trong phút đầu (Thông tư 51/2017/TT-BYT)",
      caption: "Adrenaline tiêm bắp mặt ngoài đùi là thuốc duy nhất cứu mạng trong sốc phản vệ; tuyệt đối không để người bệnh đứng dậy đột ngột.",
      svg: `<svg viewBox="0 0 340 134" class="diagram-svg" role="img" aria-label="Sơ đồ xử trí sốc phản vệ: Bước 1 ngừng tác nhân và gọi 115, Bước 2 nằm đầu thấp nâng cao chân, Bước 3 tiêm bắp Adrenaline mặt ngoài đùi nếu có sẵn; cấm đứng dậy đột ngột">
        <rect x="4" y="6" width="104" height="122" rx="10" fill="var(--red-soft)" stroke="var(--red-border)"/>
        <text x="56" y="24" text-anchor="middle" font-size="10" font-weight="700" fill="var(--red)">1. NGỪNG &amp; GỌI 115</text>
        <text x="12" y="48" font-size="9.2" fill="var(--text-primary)">• Ngừng ngay thuốc/</text>
        <text x="12" y="61" font-size="9.2" fill="var(--text-primary)">  thức ăn nghi ngờ</text>
        <text x="12" y="80" font-size="9.5" font-weight="700" fill="var(--red)">• GỌI 115 NGAY</text>
        <text x="12" y="98" font-size="9" fill="var(--text-secondary)">• Nếu có bút tiêm</text>
        <text x="12" y="111" font-size="9" fill="var(--text-secondary)">  Adrenaline: tiêm đùi</text>

        <rect x="118" y="6" width="104" height="122" rx="10" fill="var(--accent-soft)" stroke="var(--border-hairline)"/>
        <text x="170" y="24" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent)">2. TƯ THẾ AN TOÀN</text>
        <line x1="130" y1="68" x2="180" y2="68" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="180" y1="68" x2="206" y2="52" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="134" cy="60" r="6" fill="var(--accent)"/>
        <text x="170" y="92" text-anchor="middle" font-size="9.2" font-weight="600" fill="var(--text-primary)">Nằm phẳng, kê cao</text>
        <text x="170" y="105" text-anchor="middle" font-size="9.2" font-weight="600" fill="var(--text-primary)">hai chân (trừ khó thở)</text>

        <rect x="232" y="6" width="104" height="122" rx="10" fill="var(--bg-subtle)" stroke="var(--border-hairline)"/>
        <text x="284" y="24" text-anchor="middle" font-size="10" font-weight="700" fill="var(--amber)">3. LƯU Ý SỐNG CÒN</text>
        <text x="240" y="48" font-size="9.2" font-weight="700" fill="var(--red)">✕ CẤM đứng dậy</text>
        <text x="240" y="61" font-size="9.2" fill="var(--text-primary)">  đột ngột (dễ tụt HA</text>
        <text x="240" y="74" font-size="9.2" fill="var(--text-primary)">  ngừng tim)</text>
        <text x="240" y="94" font-size="9.2" fill="var(--text-primary)">• Nôn: nằm nghiêng</text>
        <text x="240" y="108" font-size="9.2" fill="var(--text-primary)">  an toàn</text>
      </svg>`
    },

    "first-aid-fever-dengue": {
      title: "Biểu đồ 3 Giai đoạn Sốt xuất huyết Dengue (QĐ 2760/QĐ-BYT)",
      caption: "CẢNH BÁO QUAN TRỌNG: Ngày 3–7 thường đã giảm hoặc hết sốt nhưng lại là GIAI ĐOẠN NGUY HIỂM NHẤT (thoát huyết tương, giảm tiểu cầu, dễ sốc). Chỉ dùng Paracetamol đơn chất, cấm tuyệt đối Ibuprofen/Aspirin.",
      svg: `<svg viewBox="0 0 340 148" class="diagram-svg" role="img" aria-label="Biểu đồ 3 giai đoạn Sốt xuất huyết Dengue: Ngày 1 đến 3 giai đoạn sốt cao; Ngày 3 đến 7 giai đoạn nguy hiểm dù đã hết sốt; Ngày 7 đến 10 giai đoạn hồi phục. Chỉ dùng Paracetamol, cấm Ibuprofen và Aspirin">
        <rect x="4" y="6" width="102" height="94" rx="8" fill="var(--amber-soft)" stroke="var(--amber-border)"/>
        <text x="55" y="22" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--amber)">NGÀY 1–3: SỐT</text>
        <text x="12" y="40" font-size="8.8" fill="var(--text-primary)">• Sốt cao 39–40°C</text>
        <text x="12" y="54" font-size="8.8" fill="var(--text-primary)">• Đau đầu, nhức hốc</text>
        <text x="12" y="66" font-size="8.8" fill="var(--text-primary)">  mắt, đau cơ khớp</text>
        <text x="12" y="82" font-size="8.8" font-weight="600" fill="var(--amber)">• Test NS1 nhạy nhất</text>

        <rect x="112" y="6" width="116" height="94" rx="8" fill="var(--red-soft)" stroke="var(--red-border)" stroke-width="1.5"/>
        <text x="170" y="22" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--red)">NGÀY 3–7: NGUY HIỂM</text>
        <text x="120" y="40" font-size="8.8" font-weight="700" fill="var(--red)">• ĐÃ HẾT/GIẢM SỐT!</text>
        <text x="120" y="54" font-size="8.8" fill="var(--text-primary)">• Thoát huyết tương,</text>
        <text x="120" y="66" font-size="8.8" fill="var(--text-primary)">  tụt tiểu cầu, dễ sốc</text>
        <text x="120" y="82" font-size="8.8" font-weight="600" fill="var(--red)">• XN máu hằng ngày</text>

        <rect x="234" y="6" width="102" height="94" rx="8" fill="var(--green-soft)" stroke="var(--green-border)"/>
        <text x="285" y="22" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--green)">NGÀY 7–10: HỒI PHỤC</text>
        <text x="242" y="40" font-size="8.8" fill="var(--text-primary)">• Tái hấp thu dịch</text>
        <text x="242" y="54" font-size="8.8" fill="var(--text-primary)">• Tiểu nhiều, thèm ăn</text>
        <text x="242" y="68" font-size="8.8" fill="var(--text-primary)">• Tiểu cầu tăng dần</text>
        <text x="242" y="84" font-size="8.8" fill="var(--green)">• Có thể ngứa da nhẹ</text>

        <rect x="4" y="108" width="162" height="34" rx="8" fill="var(--green-soft)" stroke="var(--green-border)"/>
        <text x="85" y="129" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--green)">✓ CHỈ DÙNG Paracetamol đơn chất</text>
        <rect x="174" y="108" width="162" height="34" rx="8" fill="var(--red-soft)" stroke="var(--red-border)"/>
        <text x="255" y="129" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--red)">✕ CẤM Ibuprofen / Aspirin / NSAID</text>
      </svg>`
    }
  };

  const item = map[tipId];
  if (!item) return "";
  return `
    <div class="detail-block diagram-card">
      <h3 class="detail-block-title">${escapeHtml(item.title)}</h3>
      <div class="diagram-wrap">${item.svg}</div>
      <p class="calc-note" style="margin-top:8px;">${escapeHtml(item.caption)}</p>
    </div>
  `;
}
