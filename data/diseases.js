// 60 bệnh lý thực chứng trên 12 hệ cơ quan (WHO, CDC, NIH, NHS, AAP, ADA, ACOG, AAD, AAO, ESC, EPOS, Bộ Y tế VN)
const DISEASE_SYSTEMS = [
  "Tất cả",
  "Tim mạch – Chuyển hóa",
  "Tiêu hóa",
  "Hô hấp – Miễn dịch",
  "Cơ xương khớp",
  "Thần kinh – Giấc ngủ",
  "Da liễu & Huyết học",
  "Nội tiết – Tuyến giáp",
  "Thận – Tiết niệu",
  "Truyền nhiễm phổ biến",
  "Sinh sản – Lão khoa",
  "Nhi khoa",
  "TMH – Mắt – Răng miệng"
];

const DISEASES = [
  {
    "id": "hypertension",
    "name": "Tăng huyết áp nguyên phát",
    "enName": "Essential Hypertension",
    "icd": "ICD-11: BA00",
    "system": "Tim mạch – Chuyển hóa",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Ước tính 1,4 tỷ người trưởng thành từ 30–79 tuổi trên toàn cầu mắc tăng huyết áp năm 2024 (tương đương 33% dân số nhóm tuổi này; WHO, 2025).",
      "vietnam": "Theo khảo sát quốc gia WHO STEPS 2021 tại Việt Nam, tỷ lệ tăng huyết áp ở người 18–69 tuổi là 26,2% (nam 33,3%, nữ 19,1%); ở nhóm 25–64 tuổi là 28,3% và tăng lên 55,3% ở nhóm 55–64 tuổi. Khoảng 46% người mắc chưa được chẩn đoán.",
      "riskGroups": "Người trên 45 tuổi, nam giới, người ăn mặn (>5g muối/ngày), thừa cân/béo phì, đái tháo đường, tiền sử gia đình có bệnh tim mạch sớm. Đang có xu hướng trẻ hóa ở nhóm 25–34 tuổi (10,7% tại Việt Nam)."
    },
    "pathogenesis": "Huyết áp tăng kéo dài (≥140/90 mmHg theo chuẩn WHO/Bộ Y tế hoặc ≥130/80 mmHg theo ACC/AHA) do tăng sức cản mạch máu ngoại biên, rối loạn điều hòa hệ Renin–Angiotensin–Aldosterone (RAAS), giữ natri tại thận và xơ cứng thành động mạch theo tuổi.",
    "nonModifiable": [
      "Tuổi cao (thành mạch giảm độ đàn hồi tự nhiên).",
      "Di truyền và tiền sử gia đình có tăng huyết áp sớm.",
      "Giới tính (nam giới có tỷ lệ mắc cao hơn nữ trước tuổi mãn kinh)."
    ],
    "modifiable": [
      "Ăn nhiều natri/muối (người Việt tiêu thụ trung bình gần gấp đôi mức <5g/ngày của WHO).",
      "Thừa cân, béo phì bụng và ít vận động thể lực.",
      "Uống rượu bia thường xuyên, hút thuốc lá, căng thẳng kéo dài và ngưng thở khi ngủ."
    ],
    "symptoms": [
      "Đa số không có triệu chứng rõ ràng trong nhiều năm (được gọi là kẻ giết người thầm lặng).",
      "Đôi khi đau đầu vùng chẩm buổi sáng, chóng mặt nhẹ, ù tai hoặc hồi hộp khi huyết áp tăng cao."
    ],
    "redFlags": [
      "Huyết áp ≥180/120 mmHg kèm đau ngực dữ dội, khó thở hoặc đau lan ra cánh tay/lưng.",
      "Yếu liệt nửa người, méo miệng, nói khó, nhìn mờ đột ngột (dấu hiệu đột quỵ — gọi cấp cứu 115 ngay).",
      "Đau đầu dữ dội bất thường, lú lẫn, co giật hoặc tiểu ra máu."
    ],
    "management": [
      "Áp dụng chế độ ăn DASH giàu rau xanh, trái cây, ngũ cốc nguyên hạt, giảm muối xuống <5g/ngày (<2.000 mg natri) (Mức A — WHO/AHA). AHA/ACC 2025 khuyến cáo cân nhắc muối thay thế giàu kali ở nhóm phù hợp (Class 2a, Mức A — thận trọng/tránh nếu bệnh thận mạn tiến triển hoặc đang dùng thuốc ACEi/ARB/MRA gây tăng kali máu).",
      "Vận động aerobic tối thiểu 150 phút/tuần kết hợp tập kháng lực 2 buổi/tuần (Mức A).",
      "Duy trì BMI chuẩn châu Á 18,5–22,9 kg/m²; giảm mỗi 1 kg cân nặng dư thừa giúp hạ khoảng 1 mmHg huyết áp tâm thu (Mức A).",
      "Đo huyết áp định kỳ tại nhà bằng máy đo bắp tay đạt chuẩn; mục tiêu điều trị tâm thu 120–129 mmHg ở đa số người lớn dung nạp được (ESC 2024) và ưu tiên viên phối hợp cố định liều để tăng tuân thủ (AHA/ACC 2025, Class 1). Không tự ý ngưng thuốc khi thấy chỉ số đẹp."
    ],
    "sources": "ESC Guidelines for Elevated BP & Hypertension (2024); AHA/ACC High Blood Pressure Guideline (2025); Đồng thuận VSH/VNHA (2024) & Hướng dẫn chẩn đoán, điều trị THA – Bộ Y tế VN; WHO (2025).",
    "relatedNutrients": ["potassium","magnesium","fiber","omega3","unsaturated-fat","taurine","sports-electrolytes","ginseng-reishi","plant-sterols","nattokinase","sodium"],
    "relatedTips": ["dash-sodium","zone2-cardio","periodic-screening","social-connection","first-aid-stroke-befast","first-aid-chest-pain-acs","screening-18-39","screening-40-49","screening-50-64","home-bp-protocol","nutrition-label-sodium-sugar","first-aid-nosebleed","polypharmacy-brown-bag-review","post-stroke-rehab-basics","first-aid-syncope","diet-hypertension-dash-vn","diet-ckd-stages"],
    "diagnostics": [
      "Đo huyết áp tại phòng khám đúng kỹ thuật (nghỉ 5 phút, ≥2 lần đo ở ≥2 lần khám): Đối chiếu 3 chuẩn — Bộ Y tế VN / VSH–VNHA 2024 chẩn đoán ≥140/90 mmHg (mục tiêu <140/90, nhóm nguy cơ cao <130/80 mmHg); ESC 2024 xếp 120–139/70–89 mmHg là 'Huyết áp tăng cao' (mục tiêu 120–129/70–79 nếu dung nạp); AHA/ACC 2025 giữ Độ 1 từ 130–139/80–89 mmHg, khởi trị thuốc khi ≥130/80 kèm nguy cơ 10 năm PREVENT ≥7,5%, mục tiêu <130/80 mmHg và dùng thuật ngữ 'Tăng huyết áp nặng' (>180/120 mmHg không tổn thương cơ quan đích).",
      "Đo huyết áp lưu động 24 giờ (ABPM) hoặc tự đo tại nhà (HBPM): ngưỡng tăng huyết áp trung bình ≥135/85 mmHg, giúp loại trừ tăng huyết áp áo choàng trắng.",
      "Xét nghiệm đánh giá tổn thương cơ quan đích & nguyên nhân thứ phát: Điện tâm đồ (ECG), Creatinine/eGFR, tỷ số Albumin/Creatinine niệu (uACR), đường huyết đói, bộ mỡ máu; AHA/ACC 2025 khuyến cáo tầm soát cường Aldosterone nguyên phát (tỷ số ARR) cho mọi người THA độ 2 hoặc kháng trị bất kể nồng độ Kali máu, đồng thời cân nhắc thay thế một phần muối ăn bằng muối giàu Kali (Class 2a-A, thận trọng ở bệnh thận mạn hoặc đang dùng ACEi/ARB/MRA)."
    ],
    "myths": [
      {
        "myth": "Không thấy đau đầu, chóng mặt nghĩa là huyết áp bình thường, không cần uống thuốc.",
        "fact": "Đa số người tăng huyết áp hoàn toàn không có triệu chứng cho tới khi xảy ra đột quỵ hoặc nhồi máu cơ tim; việc duy trì thuốc đều đặn giúp bảo vệ mạch máu âm thầm mỗi ngày."
      },
      {
        "myth": "Uống thuốc huyết áp thấy chỉ số đẹp là có thể tự ngưng thuốc để khỏi 'lờn thuốc'.",
        "fact": "Huyết áp ổn định chính là nhờ tác dụng của thuốc. Tự ý ngưng thuốc đột ngột dễ gây tăng huyết áp dội ngược (rebound) rất nguy hiểm."
      }
    ],
    "doctorQuestions": [
      "Mục tiêu huyết áp tối ưu cho độ tuổi và bệnh nền của tôi là bao nhiêu?",
      "Tôi nên đo huyết áp tại nhà vào khung giờ nào và ghi sổ theo dõi ra sao?",
      "Thuốc hạ áp hiện tại có tác dụng phụ nào cần theo dõi (như ho khan, phù cổ chân, tăng/hạ kali máu) không?"
    ],
    "relatedDrugs": [
      "drug-statin",
      "drug-acei-arb",
      "drug-diuretics",
      "drug-antiplatelets",
      "drug-ccb-betablocker",
      "drug-cocs",
      "drug-herbal-tcm",
      "drug-grapefruit-pomelo",
      "drug-alcohol-meds"
    ],
    "homeMonitoring": "Đo huyết áp tại nhà sáng và tối trong 7 ngày trước mỗi kỳ tái khám (bỏ Ngày 1, tính trung bình bằng công cụ HBPM); tái khám định kỳ 1–3 tháng kèm kiểm tra eGFR, điện giải và mỡ máu hằng năm.",
    "doDont": {
      "do": [
        "Uống thuốc hạ áp đều đặn mỗi ngày ngay cả khi không nhức đầu",
        "Giảm muối ăn xuống dưới 5 g/ngày và vận động 150 phút/tuần"
      ],
      "dont": [
        "Không tự ý ngưng thuốc khi thấy huyết áp về bình thường",
        "Không tự mua thuốc cảm cúm chứa chất co mạch hoặc NSAIDs kéo dài"
      ]
    }
  },
  {
    "id": "t2dm",
    "name": "Đái tháo đường type 2",
    "enName": "Type 2 Diabetes Mellitus",
    "icd": "ICD-11: 5A11",
    "system": "Tim mạch – Chuyển hóa",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "830 triệu người toàn cầu sống chung với đái tháo đường năm 2022, chiếm 14,1% người trưởng thành từ 18 tuổi trở lên (hơn 95% là type 2; WHO, 2024).",
      "vietnam": "Theo khảo sát quốc gia WHO STEPS 2021 tại Việt Nam, tỷ lệ đái tháo đường ở người 18–69 tuổi đạt 7,1% (nam 7,3%, nữ 6,9%; cao hơn ở khu vực thành thị), tăng mạnh theo tuổi; hơn 50% trường hợp chưa được chẩn đoán.",
      "riskGroups": "Người thừa cân/béo phì (BMI ≥23 kg/m² theo chuẩn châu Á), vòng bụng lớn, tiền đái tháo đường, tiền sử đái tháo đường thai kỳ, ít vận động. Xu hướng trẻ hóa rõ rệt ở người dưới 40 tuổi."
    },
    "pathogenesis": "Cơ thể phát triển tình trạng đề kháng insulin ở mô cơ, gan và mô mỡ, đồng thời tế bào beta tuyến tụy suy giảm dần khả năng tiết bù insulin, dẫn đến tăng đường huyết mạn tính và tổn thương mạch máu nhỏ/lớn.",
    "nonModifiable": [
      "Tiền sử gia đình có người thân bậc một mắc đái tháo đường type 2.",
      "Chủng tộc châu Á (dễ tích tụ mỡ nội tạng và đề kháng insulin ở mức BMI thấp hơn người Âu–Mỹ).",
      "Tuổi ≥45 và tiền sử đái tháo đường thai kỳ."
    ],
    "modifiable": [
      "Chế độ ăn dư năng lượng, nhiều đường tinh luyện, nước ngọt và tinh bột hấp thu nhanh.",
      "Tích tụ mỡ nội tạng, lối sống tĩnh tại ngồi nhiều.",
      "Thiếu ngủ mạn tính (<6 giờ/đêm) làm giảm độ nhạy insulin rõ rệt."
    ],
    "symptoms": [
      "Giai đoạn đầu thường âm thầm không triệu chứng trong nhiều năm.",
      "Khát nước nhiều, tiểu nhiều (đặc biệt ban đêm), sụt cân không rõ nguyên nhân, mệt mỏi.",
      "Nhìn mờ thoáng qua, vết thương chậm lành, tê bì bàn chân hoặc nhiễm nấm tái phát."
    ],
    "redFlags": [
      "Đường huyết quá cao kèm thở nhanh sâu, hơi thở có mùi trái cây chín (acetone), buồn nôn, đau bụng, lơ mơ (nghi ngờ nhiễm toan ceton hoặc tăng áp lực thẩm thấu — gọi 115 ngay).",
      "Hạ đường huyết nặng (<3,0 mmol/L): vã mồ hôi lạnh, run tay, lú lẫn hoặc ngất ở người đang dùng thuốc hạ đường huyết.",
      "Vết loét bàn chân sưng nóng đỏ, có mủ hoặc đổi màu tím đen."
    ],
    "management": [
      "Giảm 5–10% cân nặng ở người thừa cân giúp cải thiện kiểm soát đường huyết rõ rệt, thậm chí lui bệnh giai đoạn sớm (Mức A — ADA 2026); cần theo dõi đủ đạm và vi chất khi dùng thuốc điều trị béo phì (nhóm chủ vận GLP-1/GIP).",
      "Ưu tiên carbohydrate phức hợp, tăng chất xơ hòa tan ≥25–30g/ngày, kết hợp đi bộ 10–15 phút ngay sau bữa ăn chính (Mức A).",
      "Tập thể dục tối thiểu 150 phút/tuần kèm 2–3 buổi tập kháng lực tăng khối cơ tiêu thụ glucose (Mức A).",
      "Theo ADA Standards of Care 2026: xem xét theo dõi đường huyết liên tục (CGM) sớm từ khi chẩn đoán để tối ưu kiểm soát; đặt mục tiêu huyết áp tâm thu <120 mmHg ở nhóm nguy cơ tim–thận cao dung nạp được; ưu tiên nhóm thuốc bảo vệ tim–thận–gan (SGLT2i, GLP-1 RA) theo chỉ định bác sĩ và tầm soát đường huyết/HbA1c định kỳ mỗi 1–3 năm nếu có yếu tố nguy cơ."
    ],
    "sources": "ADA Standards of Care in Diabetes (2026); Bộ Y tế Việt Nam – QĐ 5481/QĐ-BYT (2020); WHO Fact Sheet: Diabetes (2024); WHO STEPS Việt Nam (2021).",
    "relatedNutrients": ["fiber","complex-carbs","magnesium","protein","vitamin-b12","vitamin-b1","berberine","psyllium","inositol","prebiotics-inulin","whey-soy-protein","ginseng-reishi","apple-cider-vinegar","edible-bird-nest"],
    "relatedTips": ["post-meal-walk","fiber-first","periodic-screening","zone2-cardio","strength-training","first-aid-stroke-befast","first-aid-chest-pain-acs","first-aid-burns-bleeding","screening-18-39","screening-40-49","screening-50-64","nutrition-label-sodium-sugar","first-aid-hypoglycemia","oral-hygiene-periodontitis","polypharmacy-brown-bag-review","smart-lab-prep-fasting","diet-diabetes-vn-plate","diet-ckd-stages"],
    "diagnostics": [
      "HbA1c (đường huyết trung bình 2–3 tháng): Bình thường <5,7%; Tiền đái tháo đường 5,7–6,4%; Chẩn đoán Đái tháo đường ≥6,5% (ADA 2026 & Bộ Y tế VN – QĐ 5481/QĐ-BYT 2020). Tầm soát đại trà từ tuổi 35 hoặc sớm hơn nếu BMI châu Á ≥23 kg/m² kèm ≥1 yếu tố nguy cơ.",
      "Đường huyết tĩnh mạch lúc đói (nhịn ≥8 giờ): Bình thường <5,6 mmol/L (<100 mg/dL); Đái tháo đường ≥7,0 mmol/L (≥126 mg/dL).",
      "Nghiệm pháp dung nạp glucose đường uống (OGTT 75g sau 2 giờ): Đái tháo đường ≥11,1 mmol/L (≥200 mg/dL). Theo ADA 2026 (Rec 2.18–2.22), cần chủ động theo dõi đường huyết sau ăn/ngẫu nhiên ở người dùng corticoid kéo dài hoặc một số thuốc điều trị ung thư (ICI, ức chế PI3Kα, mTOR)."
    ],
    "myths": [
      {
        "myth": "Chỉ cần bỏ hoàn toàn cơm trắng và ăn nhiều trái cây ngọt thay thế là kiểm soát được đường huyết.",
        "fact": "Trái cây ngọt chứa lượng lớn đường fructose/glucose tự do vẫn làm tăng đường huyết và mỡ gan nếu ăn nhiều. Kiểm soát tổng lượng tinh bột, tăng rau xơ và đạm cân đối mới là nền tảng."
      },
      {
        "myth": "Dùng thực phẩm chức năng 'hạ đường huyết tự nhiên' có thể thay thế thuốc bác sĩ kê.",
        "fact": "Chưa có thực phẩm chức năng nào thay thế được phác đồ chuẩn; nhiều chế phẩm không rõ nguồn gốc bị trộn lén thuốc hạ đường huyết cũ (như phenformin) gây nhiễm toan lactic nguy hiểm."
      }
    ],
    "doctorQuestions": [
      "Mục tiêu HbA1c cá nhân hóa của tôi nên là <7,0% hay mức khác?",
      "Bao lâu tôi cần kiểm tra đáy mắt, chức năng thận (eGFR, ACR niệu) và khám bàn chân định kỳ?",
      "Tôi có cần theo dõi Vitamin B12 định kỳ nếu đang uống Metformin kéo dài không?"
    ],
    "relatedDrugs": [
      "drug-statin",
      "drug-metformin",
      "drug-corticosteroids",
      "drug-sulfonylurea-sglt2i",
      "drug-glp1",
      "drug-alcohol-meds",
      "drug-insulin"
    ],
    "homeMonitoring": "Xét nghiệm HbA1c mỗi 3 tháng (hoặc 6 tháng khi ổn định); tự kiểm tra bàn chân mỗi tối tìm vết trầy xước; khám đáy mắt và xét nghiệm chức năng thận (eGFR + uACR) hằng năm.",
    "doDont": {
      "do": [
        "Áp dụng thứ tự ăn Rau → Đạm → Tinh bột phức hợp và đi bộ 10–15 phút sau bữa ăn",
        "Mang theo kẹo đường/nước ngọt phòng hạ đường huyết nếu đang dùng Insulin hoặc Sulfonylurea"
      ],
      "dont": [
        "Không tự ý bỏ thuốc tiểu đường chuyển sang uống nước lá/thảo dược không rõ nguồn gốc",
        "Không đi chân trần trên sàn nóng hoặc cắt móng chân quá sát gây loét bàn chân"
      ]
    }
  },
  {
    "id": "dyslipidemia",
    "name": "Rối loạn mỡ máu",
    "enName": "Dyslipidemia",
    "icd": "ICD-11: 5C80",
    "system": "Tim mạch – Chuyển hóa",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "WHO ước tính khoảng 39% người trưởng thành toàn cầu có mức cholesterol toàn phần tăng cao (≥5,0 mmol/L), là nguyên nhân góp phần vào khoảng 1/3 gánh nặng bệnh tim thiếu máu cục bộ.",
      "vietnam": "Theo khảo sát quốc gia WHO STEPS 2021 tại Việt Nam, tỷ lệ tăng cholesterol toàn phần (≥5,0 mmol/L hoặc đang dùng thuốc) ở người 18–69 tuổi đã tăng từ 30,2% (năm 2015) lên 44,1%, cao hơn rõ rệt ở khu vực thành thị; tỷ lệ được tầm soát và kiểm soát còn thấp.",
      "riskGroups": "Người ăn nhiều chất béo bão hòa/chất béo chuyển hóa, thừa cân, đái tháo đường, hút thuốc lá, ít vận động hoặc mắc tăng cholesterol máu gia đình."
    },
    "pathogenesis": "Rối loạn chuyển hóa lipoprotein làm tăng LDL-Cholesterol (hoặc ApoB) và Triglyceride, giảm HDL-Cholesterol. Các hạt LDL dư thừa xâm nhập lớp nội mạc động mạch, bị oxy hóa và tạo mảng xơ vữa gây hẹp hoặc tắc mạch.",
    "nonModifiable": [
      "Yếu tố di truyền (đặc biệt tăng cholesterol máu có tính gia đình).",
      "Tuổi tác và thay đổi nội tiết sau mãn kinh ở phụ nữ."
    ],
    "modifiable": [
      "Tiêu thụ nhiều chất béo bão hòa (mỡ động vật, phủ tạng, da gia cầm) và chất béo chuyển hóa (đồ chiên rán tái sử dụng, bánh công nghiệp).",
      "Dư thừa đường tự do và rượu bia (làm tăng mạnh Triglyceride).",
      "Ít vận động, hút thuốc lá (làm giảm HDL bảo vệ)."
    ],
    "symptoms": [
      "Hầu như không có triệu chứng cho đến khi xảy ra biến cố tim mạch.",
      "Trường hợp di truyền nặng có thể xuất hiện u vàng quanh mí mắt (xanthelasma) hoặc gân gót."
    ],
    "redFlags": [
      "Đau thắt ngực sau xương ức, cảm giác đè ép lan lên cổ/vai/tay trái, kèm vã mồ hôi hoặc khó thở (nghi ngờ nhồi máu cơ tim — gọi 115 ngay).",
      "Triglyceride cực cao (>11,3 mmol/L) kèm đau bụng thượng vị dữ dội lan ra sau lưng, nôn ói (nghi ngờ viêm tụy cấp)."
    ],
    "management": [
      "Thay thế chất béo bão hòa bằng chất béo không bão hòa (dầu ô-liu, cá béo, quả bơ, các loại hạt) giúp giảm LDL-C rõ rệt (Mức A — AHA).",
      "Bổ sung 5–10g chất xơ hòa tan/ngày (yến mạch, đậu, hạt chia, rau nhớt) giúp gắn kết muối mật và giảm hấp thu cholesterol (Mức A).",
      "Hạn chế rượu bia và đường tinh luyện để hạ Triglyceride; xét nghiệm bộ mỡ máu (LDL-C, HDL-C, Triglyceride) định kỳ."
    ],
    "sources": "ESC/EAS Focused Update on Management of Dyslipidaemias (2025); AHA/ACC Blood Cholesterol Guideline (2018); Hội Tim mạch học Việt Nam – VNHA (2024); WHO STEPS Việt Nam (2021).",
    "relatedNutrients": ["unsaturated-fat","fiber","omega3","coq10","vitamin-b3","berberine","psyllium","plant-sterols","red-yeast-rice","spirulina","green-tea-egcg","soy-isoflavones"],
    "relatedTips": ["dash-sodium","zone2-cardio","periodic-screening","first-aid-stroke-befast","first-aid-chest-pain-acs","screening-40-49","screening-50-64","nutrition-label-sodium-sugar","post-stroke-rehab-basics","smart-lab-prep-fasting","diet-gout-purine-vn","diet-dyslipidemia-vn"],
    "diagnostics": [
      "Bộ lipid máu đầy đủ (Lipid Panel): Cholesterol toàn phần (<5,2 mmol/L), LDL-Cholesterol (mục tiêu <2,6 mmol/L ở người nguy cơ trung bình; <1,8 hoặc <1,4 mmol/L ở người nguy cơ tim mạch cao/rất cao), HDL-C (nam >1,0; nữ >1,2 mmol/L), Triglyceride (<1,7 mmol/L).",
      "ApoB hoặc Non-HDL-Cholesterol: Đánh giá chính xác hơn tổng gánh nặng hạt lipoprotein gây xơ vữa ở người có Triglyceride cao hoặc đái tháo đường.",
      "Lp(a) (Lipoprotein(a)): Theo ESC/EAS 2025 Focused Update (Class IIa, mức B), khuyến cáo xét nghiệm ít nhất 1 lần trong đời ở mọi người trưởng thành (cân nhắc lặp lại sau mãn kinh ở nữ nếu cận ngưỡng); mức >50 mg/dL (≥105 nmol/L) là yếu tố làm tăng nguy cơ tim mạch rõ rệt. ESC/EAS 2025 cũng cập nhật ngưỡng khởi trị thuốc hạ LDL-C dự phòng tiên phát (nguy cơ rất cao ≥1,8 mmol/L Class I-A, cân nhắc từ 1,4–<1,8 Class IIa-A; nguy cơ cao ≥2,6 mmol/L Class I-A), Bempedoic acid khi không dung nạp Statin, Icosapent ethyl 2×2 g/ngày khi TG 1,52–5,63 mmol/L ở nhóm nguy cơ cao/rất cao (Class IIa-B) và Statin cho người nhiễm HIV ≥40 tuổi (Class I-B)."
    ],
    "myths": [
      {
        "myth": "Người gầy không thể bị mỡ máu cao.",
        "fact": "Khoảng 70–80% cholesterol được gan tự tổng hợp do yếu tố di truyền và chuyển hóa; người gầy vẫn có thể có LDL-C rất cao và xơ vữa động mạch."
      },
      {
        "myth": "Uống thuốc Statin lâu dài gây hại gan nên cứ thấy mỡ máu hạ là tự bỏ.",
        "fact": "Tổn thương gan nặng do Statin rất hiếm (<0,1%), trong khi lợi ích giảm nhồi máu cơ tim và đột quỵ của Statin đạt bằng chứng Mức A mạnh nhất trong tim mạch học."
      }
    ],
    "doctorQuestions": [
      "Dựa trên tuổi, huyết áp và bệnh nền, ngưỡng LDL-C mục tiêu cụ thể của tôi là bao nhiêu?",
      "Tôi có thể thử thay đổi lối sống 3 tháng trước hay cần bắt đầu thuốc hạ mỡ máu ngay?",
      "Nếu dùng Statin, tôi cần theo dõi men gan (ALT) hay dấu hiệu đau cơ như thế nào?"
    ],
    "relatedDrugs": ["drug-statin","drug-grapefruit-pomelo"],
    "homeMonitoring": "Làm lại bộ mỡ máu (LDL-C, Triglyceride, HDL-C) sau 4–12 tuần kể từ khi khởi trị hoặc chỉnh liều Statin, sau đó kiểm tra định kỳ mỗi 6–12 tháng cùng men gan ALT khi có chỉ định.",
    "doDont": {
      "do": [
        "Thay chất béo bão hòa (mỡ động vật, đồ chiên rán) bằng cá biển, dầu ô-liu, hạt và tăng chất xơ hòa tan",
        "Uống Statin đúng liều bác sĩ kê để đạt mục tiêu LDL-C theo phân tầng nguy cơ tim mạch"
      ],
      "dont": [
        "Không tự ý ngưng Statin khi thấy mỡ máu vừa hạ về ngưỡng bình thường",
        "Không tự mua thực phẩm chức năng 'lọc mỡ máu' thay thế thuốc kê đơn"
      ]
    }
  },
  {
    "id": "masld",
    "name": "Gan nhiễm mỡ chuyển hóa (MASLD)",
    "enName": "Metabolic Dysfunction-Associated Steatotic Liver Disease",
    "icd": "ICD-11: DB92",
    "system": "Tim mạch – Chuyển hóa",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Ảnh hưởng khoảng 30% dân số trưởng thành toàn cầu (phân tích gộp quốc tế 2023–2024), là nguyên nhân hàng đầu gây bệnh gan mạn tính trên thế giới.",
      "vietnam": "Các khảo sát siêu âm cộng đồng tại đô thị Việt Nam ghi nhận tỷ lệ gan nhiễm mỡ khoảng 25–30% ở người trưởng thành, tăng mạnh ở nhóm thừa cân và rối loạn chuyển hóa.",
      "riskGroups": "Người thừa cân/béo phì, đái tháo đường type 2, rối loạn mỡ máu, tăng huyết áp, người thường xuyên uống nước ngọt chứa đường fructose."
    },
    "pathogenesis": "Đề kháng insulin thúc đẩy giải phóng acid béo tự do từ mô mỡ về gan và tăng tổng hợp mỡ mới tại gan (de novo lipogenesis). Tích tụ triglyceride >5% tế bào gan có thể tiến triển thành viêm gan thoái hóa mỡ (MASH) và xơ gan.",
    "nonModifiable": [
      "Đa hình gen chuyển hóa lipid tại gan (như PNPLA3).",
      "Tuổi trung niên trở lên."
    ],
    "modifiable": [
      "Thừa cân, đặc biệt tích tụ mỡ nội tạng vùng bụng.",
      "Tiêu thụ nhiều đồ uống có đường (fructose), tinh bột tinh chế và thực phẩm siêu chế biến.",
      "Ít vận động thể lực và uống rượu bia làm nặng thêm tổn thương gan."
    ],
    "symptoms": [
      "Phần lớn không có triệu chứng, thường phát hiện tình cờ qua siêu âm bụng hoặc men gan (ALT/AST) tăng nhẹ.",
      "Một số ít cảm thấy mệt mỏi nhẹ hoặc tức nặng âm ỉ vùng hạ sườn phải."
    ],
    "redFlags": [
      "Vàng da, vàng củng mạc mắt, nước tiểu sẫm màu.",
      "Bụng to nhanh (cổ trướng), phù chân, nôn ra máu hoặc đi ngoài phân đen (dấu hiệu xơ gan mất bù — khám cấp cứu ngay)."
    ],
    "management": [
      "Giảm 5% cân nặng giúp giảm mỡ gan rõ rệt; giảm 7–10% cân nặng giúp cải thiện viêm và xơ hóa gan (Mức A — EASL/AASLD 2024).",
      "Áp dụng chế độ ăn kiểu Địa Trung Hải, cắt giảm tối đa nước ngọt có đường và tránh rượu bia (Mức A).",
      "Vận động aerobic + kháng lực 150–240 phút/tuần giúp giảm mỡ gan ngay cả khi cân nặng chưa giảm nhiều (Mức A)."
    ],
    "sources": "EASL–EASD–EASO Clinical Practice Guidelines on MASLD (2024); AASLD Practice Guidance; WHO.",
    "relatedNutrients": ["fiber","unsaturated-fat","omega3","vitamin-e","caffeine","complex-carbs","choline","berberine","psyllium","milk-thistle-silymarin","plant-sterols","red-yeast-rice","artichoke-solanum"],
    "relatedTips": ["post-meal-walk","zone2-cardio","fiber-first","periodic-screening","screening-40-49","nutrition-label-sodium-sugar","supplement-safety-audit","diet-diabetes-vn-plate","diet-gout-purine-vn","diet-dyslipidemia-vn"],
    "diagnostics": [
      "Siêu âm ổ bụng tổng quát: Phát hiện nhiễm mỡ gan (thường nhạy khi mỡ gan >20%).",
      "Chỉ số FIB-4 (tính từ tuổi, AST, ALT, tiểu cầu): Công cụ sàng lọc sơ cấp nguy cơ xơ hóa gan (<1,3 nguy cơ thấp; >2,67 nguy cơ cao cần khám chuyên khoa gan).",
      "Đo độ đàn hồi gan thoáng qua (FibroScan / CAP): Đánh giá định lượng mức độ nhiễm mỡ (CAP) và độ cứng/xơ hóa gan (kPa) không xâm lấn."
    ],
    "myths": [
      {
        "myth": "Uống nước lá mát gan hoặc thuốc giải độc gan sẽ làm tan mỡ trong gan.",
        "fact": "Chưa có loại trà thảo mộc hay thuốc 'giải độc gan' nào làm sạch mỡ gan; giảm 5–10% cân nặng, cắt đường fructose và tập thể dục mới là biện pháp được chứng minh giảm mỡ và xơ hóa gan."
      },
      {
        "myth": "Men gan ALT/AST bình thường nghĩa là gan nhiễm mỡ hoàn toàn vô hại.",
        "fact": "Nhiều người bị viêm gan thoái hóa mỡ (MASH) hoặc xơ hóa gan tiến triển vẫn có men gan nằm trong giới hạn bình thường."
      }
    ],
    "doctorQuestions": [
      "Chỉ số FIB-4 hoặc kết quả FibroScan của tôi đang ở mức nguy cơ xơ hóa thấp hay cao?",
      "Tôi cần tầm soát thêm đái tháo đường, rối loạn mỡ máu và viêm gan B/C đi kèm không?",
      "Tốc độ giảm cân an toàn cho tôi nên là bao nhiêu kg mỗi tháng?"
    ],
    "relatedDrugs": ["drug-statin", "drug-metformin", "drug-glp1"],
    "homeMonitoring": "Theo dõi cân nặng và vòng eo hằng tuần (mục tiêu giảm 7–10% cân nặng nếu thừa cân); kiểm tra men gan (AST/ALT), chỉ số xơ hóa FIB-4 và siêu âm/FibroScan mỗi 6–12 tháng.",
    "doDont": {
      "do": [
        "Cắt tối đa nước ngọt có đường/fructose, trà sữa, bánh kẹo và duy trì tập kháng lực + đi bộ nhanh",
        "Kiêng rượu bia và kiểm soát chặt đường huyết, mỡ máu đi kèm"
      ],
      "dont": [
        "Không uống các loại thuốc nam hoặc viên 'giải độc gan' không rõ nguồn gốc gây tổn thương gan thêm",
        "Không nhịn ăn cực đoan giảm cân quá nhanh (>1,5 kg/tuần)"
      ]
    }
  },
  {
    "id": "gerd",
    "name": "Trào ngược dạ dày thực quản (GERD)",
    "enName": "Gastroesophageal Reflux Disease",
    "icd": "ICD-11: DA22",
    "system": "Tiêu hóa",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Ước tính ảnh hưởng khoảng 13,9% dân số trưởng thành toàn cầu (phân tích gộp quốc tế), dao động 10–20% ở các khu vực đô thị hóa nhanh.",
      "vietnam": "Tại các phòng khám tiêu hóa ở Việt Nam, GERD là một trong những lý do khám ngoại trú thường gặp nhất ở người trưởng thành trẻ và trung niên do thói quen ăn muộn và căng thẳng.",
      "riskGroups": "Người thừa cân/béo phì bụng, phụ nữ mang thai, người hút thuốc lá, ăn sát giờ ngủ, người bị thoát vị hoành."
    },
    "pathogenesis": "Cơ thắt thực quản dưới (LES) giãn thoáng qua bất thường hoặc suy yếu, kết hợp tăng áp lực ổ bụng, khiến dịch vị acid và pepsin trào ngược lên niêm mạc thực quản gây viêm và kích thích.",
    "nonModifiable": [
      "Thoát vị khe hoành bẩm sinh hoặc mắc phải theo tuổi.",
      "Thay đổi giải phẫu và nội tiết trong thai kỳ."
    ],
    "modifiable": [
      "Ăn quá no, nằm ngay trong vòng 2–3 giờ sau bữa tối.",
      "Thừa cân, mặc quần áo bó chặt vùng bụng.",
      "Hút thuốc lá, uống rượu bia, cà phê đậm lúc đói, đồ ăn nhiều dầu mỡ/cay/chua."
    ],
    "symptoms": [
      "Ợ nóng (cảm giác nóng rát sau xương ức lan lên cổ), đặc biệt sau ăn no hoặc khi nằm.",
      "Ợ chua, trớ dịch đắng/chua lên họng.",
      "Triệu chứng ngoài thực quản: ho khan kéo dài về đêm, khàn tiếng sáng sớm, vướng họng."
    ],
    "redFlags": [
      "Nuốt nghẹn, nuốt đau tiến triển tăng dần.",
      "Nôn ra máu, nôn dịch màu bã cà phê hoặc đi ngoài phân đen.",
      "Sụt cân không rõ nguyên nhân, thiếu máu hoặc đau ngực kiểu chèn ép (cần loại trừ bệnh tim mạch ngay)."
    ],
    "management": [
      "Kết thúc bữa tối ít nhất 3 giờ trước khi nằm ngủ; nâng cao đầu giường 15–20 cm (dùng gối nêm toàn thân trên, không chỉ kê cao cổ) và ưu tiên nằm nghiêng trái (Mức A — ACG 2022).",
      "Giảm cân nếu thừa cân hoặc tăng cân gần đây (Mức A).",
      "Chia nhỏ bữa ăn, xác định và hạn chế thực phẩm kích phát triệu chứng cá nhân thay vì kiêng khem cực đoan."
    ],
    "sources": "ACG Clinical Guideline for Diagnosis and Management of GERD (2022); NHS; Mayo Clinic.",
    "relatedNutrients": ["fiber","protein","magnesium","vitamin-b12","ginger","apple-cider-vinegar"],
    "relatedTips": [
      "meal-timing-sleep",
      "post-meal-walk",
      "breathing-stress",
      "first-aid-chest-pain-acs"
    ],
    "diagnostics": [
      "Chẩn đoán lâm sàng dựa trên triệu chứng điển hình (ợ nóng, ợ chua) và đáp ứng thử nghiệm thuốc PPI ngắn ngày ở người trẻ không có dấu hiệu báo động.",
      "Nội soi thực quản – dạ dày – tá tràng: Chỉ định bắt buộc khi có dấu hiệu báo động (nuốt nghẹn, sụt cân, thiếu máu), triệu chứng kéo dài >5 năm, trên 45–50 tuổi hoặc không đáp ứng điều trị chuẩn.",
      "Đo pH – trở kháng thực quản 24 giờ: Dùng cho trường hợp trào ngược kháng trị hoặc triệu chứng ngoài thực quản khó chẩn đoán."
    ],
    "myths": [
      {
        "myth": "Uống nước chanh mật ong lúc bụng đói buổi sáng giúp trung hòa acid dạ dày.",
        "fact": "Nước chanh có pH acid mạnh (~2,0–2,5), uống lúc đói dễ kích thích niêm mạc thực quản đang viêm và làm nặng thêm cơn ợ nóng ở người GERD."
      },
      {
        "myth": "Chỉ cần kê 2–3 chiếc gối cao dưới đầu là chống được trào ngược ban đêm.",
        "fact": "Kê nhiều gối chỉ gập cổ mà không nâng phần thân trên, thậm chí tăng áp lực vùng bụng; cần nâng cả đầu giường cao 15–20 cm hoặc dùng gối nêm dốc toàn thân trên."
      }
    ],
    "doctorQuestions": [
      "Triệu chứng của tôi có cần nội soi dạ dày ngay hay có thể điều trị thử bằng thuốc và lối sống trước?",
      "Tôi nên uống thuốc giảm acid (PPI) trước bữa ăn bao lâu và dự kiến dùng trong mấy tuần?",
      "Làm thế nào để giảm liều thuốc từ từ tránh hiện tượng tăng tiết acid dội ngược khi ngưng?"
    ],
    "relatedDrugs": [
      "drug-ppi"
    ],
    "homeMonitoring": "Ghi nhật ký các bữa ăn/thực phẩm dễ kích phát ợ nóng và theo dõi tần suất triệu chứng ban đêm; tái khám ngay nếu triệu chứng kéo dài >8 tuần dùng PPI không đỡ.",
    "doDont": {
      "do": [
        "Kết thúc bữa tối ít nhất 3 giờ trước khi nằm ngủ và kê cao đầu giường 15–20 cm nếu hay trào ngược đêm",
        "Giảm cân nếu thừa cân và uống thuốc PPI đúng thời điểm 30–60 phút trước bữa sáng"
      ],
      "dont": [
        "Không nằm ngay sau khi ăn no hoặc mặc quần áo bó chặt vùng bụng",
        "Không tự ý dùng kéo dài thuốc PPI nhiều năm mà không trao đổi bác sĩ đánh giá lại chỉ định"
      ]
    }
  },
  {
    "id": "hpylori",
    "name": "Viêm loét dạ dày tá tràng do H. pylori",
    "enName": "Peptic Ulcer Disease / H. pylori Gastritis",
    "icd": "ICD-11: DA60–DA63",
    "system": "Tiêu hóa",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Tỷ lệ nhiễm H. pylori ở người trưởng thành toàn cầu giai đoạn 2015–2022 là 43,9% (phân tích gộp trên Gastroenterology, 2024).",
      "vietnam": "Tổng quan hệ thống và phân tích gộp trên 25 nghiên cứu tại Việt Nam ghi nhận tỷ lệ nhiễm H. pylori gộp là 58,7% ở người lớn (thành thị 60,7%, nông thôn 46,8%); Hội Khoa học Tiêu hóa Việt Nam (VNAGE) ước tính khoảng 60–70% dân số.",
      "riskGroups": "Thành viên sống chung hộ gia đình có người nhiễm H. pylori, thói quen ăn uống chung bát chấm/đũa, người lạm dụng thuốc giảm đau kháng viêm NSAIDs."
    },
    "pathogenesis": "Vi khuẩn Gram âm Helicobacter pylori tiết men urease trung hòa acid để cư trú trong lớp nhầy niêm mạc dạ dày, gây phản ứng viêm mạn tính, phá vỡ hàng rào bảo vệ và tạo vết loét; nhiễm kéo dài là yếu tố nguy cơ hàng đầu của ung thư dạ dày.",
    "nonModifiable": [
      "Nhiễm khuẩn từ thời thơ ấu trong môi trường gia đình.",
      "Tiền sử gia đình có người mắc ung thư dạ dày."
    ],
    "modifiable": [
      "Lây truyền qua đường miệng–miệng hoặc phân–miệng (dùng chung dụng cụ ăn uống, nước chấm, vệ sinh tay kém).",
      "Lạm dụng thuốc kháng viêm giảm đau không steroid (NSAIDs như ibuprofen, diclofenac, aspirin không bảo vệ).",
      "Hút thuốc lá làm chậm lành ổ loét và tăng nguy cơ tái phát."
    ],
    "symptoms": [
      "Đau âm ỉ hoặc nóng rát vùng thượng vị (trên rốn), thường đau khi đói hoặc 2–3 giờ sau ăn.",
      "Đầy bụng, chậm tiêu, buồn nôn, ợ hơi, nhanh no."
    ],
    "redFlags": [
      "Nôn ra máu đỏ tươi hoặc dịch đen như bã cà phê; đi ngoài phân đen mùi khắm (xuất huyết tiêu hóa — gọi 115 ngay).",
      "Đau bụng trên dữ dội đột ngột như dao đâm, bụng cứng như gỗ (nghi ngờ thủng dạ dày — cấp cứu ngoại khoa ngay).",
      "Sụt cân nhanh, chán ăn kéo dài, thiếu máu không rõ nguyên nhân ở người trên 40–45 tuổi."
    ],
    "management": [
      "Tuân thủ tuyệt đối phác đồ tiệt trừ kháng sinh phối hợp thuốc ức chế bơm proton (PPI) đủ 14 ngày theo kê đơn của bác sĩ tiêu hóa; tự ý bỏ thuốc gây kháng kháng sinh (Mức A).",
      "Kiểm tra lại hiệu quả tiệt trừ (test thở C13/C14 hoặc xét nghiệm phân) sau khi ngưng kháng sinh ≥4 tuần và ngưng PPI ≥2 tuần (Mức A).",
      "Rửa tay bằng xà phòng trước khi ăn, dùng muỗng đũa riêng khi gắp thức ăn chung để giảm tái nhiễm; bổ sung chủng probiotic phù hợp như S. boulardii trong đợt dùng kháng sinh có thể giảm tiêu chảy (Mức A)."
    ],
    "sources": "Gastroenterology Global Meta-analysis (2024); PMC Vietnam H. pylori Systematic Review (2024); VNAGE; Bộ Y tế Việt Nam.",
    "relatedNutrients": ["probiotics","iron","vitamin-b12","vitamin-c","apple-cider-vinegar"],
    "relatedTips": [
      "hand-hygiene-vaccine",
      "periodic-screening"
    ],
    "diagnostics": [
      "Test thở Ure (C13 hoặc C14): Độ nhạy và độ đặc hiệu >95%, là chuẩn vàng không xâm lấn để chẩn đoán và kiểm tra lại sau tiệt trừ.",
      "Xét nghiệm kháng nguyên H. pylori trong phân (Stool Antigen Test): Chính xác cao, dùng được cho cả trẻ em và người lớn.",
      "Nội soi dạ dày kèm sinh thiết / CLO-test: Khuyến cáo cho người có dấu hiệu báo động hoặc ≥40–45 tuổi tại Việt Nam để đánh giá đồng thời tổn thương niêm mạc dạ dày."
    ],
    "myths": [
      {
        "myth": "Xét nghiệm máu thấy kháng thể H. pylori dương tính nghĩa là đang nhiễm và phải uống kháng sinh ngay.",
        "fact": "Kháng thể IgG trong máu vẫn dương tính nhiều năm sau khi vi khuẩn đã được diệt sạch; không dùng xét nghiệm máu để đánh giá hiệu quả điều trị hay quyết định uống lại kháng sinh."
      },
      {
        "myth": "Cứ phát hiện H. pylori là chắc chắn sẽ bị ung thư dạ dày.",
        "fact": "Chỉ một tỷ lệ nhỏ (~1–3%) người nhiễm H. pylori tiến triển thành ung thư dạ dày; tuân thủ phác đồ tiệt trừ khi có chỉ định và theo dõi đúng cách giúp giảm mạnh nguy cơ này."
      }
    ],
    "doctorQuestions": [
      "Trường hợp của tôi có chỉ định tiệt trừ H. pylori ngay không và phác đồ gồm những thuốc nào?",
      "Tôi cần ngưng thuốc giảm acid và kháng sinh bao lâu trước khi làm test thở kiểm tra lại?",
      "Các thành viên sống chung gia đình không có triệu chứng có cần đi xét nghiệm không?"
    ],
    "relatedDrugs": ["drug-ppi", "drug-quinolone-tetra", "drug-nsaids", "drug-nitroimidazole", "drug-antiplatelets", "drug-macrolide-betalactam", "drug-alcohol-meds"],
    "homeMonitoring": "Bắt buộc làm lại test hơi thở (UBT) hoặc xét nghiệm kháng nguyên phân sau khi kết thúc phác đồ tiệt trừ ít nhất 4 tuần (đã ngưng PPI ≥2 tuần và kháng sinh ≥4 tuần) để xác nhận đã sạch vi khuẩn.",
    "doDont": {
      "do": [
        "Uống đủ 100% số ngày (thường 14 ngày) và đúng giờ theo đơn tiệt trừ để tránh kháng kháng sinh",
        "Giữ vệ sinh ăn uống sạch, dùng đũa gắp chung hợp vệ sinh trong gia đình"
      ],
      "dont": [
        "Không tự ý bỏ dở đơn thuốc khi thấy hết đau thượng vị sau vài ngày đầu",
        "Không dùng thuốc giảm đau NSAIDs hay uống rượu bia khi đang viêm loét dạ dày"
      ]
    }
  },
  {
    "id": "ibs",
    "name": "Hội chứng ruột kích thích (IBS)",
    "enName": "Irritable Bowel Syndrome",
    "icd": "ICD-11: DD91",
    "system": "Tiêu hóa",
    "prevalenceLevel": "Phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Ảnh hưởng khoảng 4,1% người trưởng thành toàn cầu theo tiêu chuẩn Rome IV chặt chẽ (và ~9–11% theo Rome III; Khảo sát toàn cầu Rome Foundation).",
      "vietnam": "Thường gặp ở người trẻ và trung niên (20–45 tuổi), đặc biệt nhóm làm việc áp lực cao; nữ giới có tỷ lệ mắc cao hơn nam khoảng 1,5–2 lần.",
      "riskGroups": "Người dưới 50 tuổi, nữ giới, người có tiền sử nhiễm khuẩn tiêu hóa cấp tính trước đó, người mắc rối loạn lo âu hoặc căng thẳng kéo dài."
    },
    "pathogenesis": "Rối loạn tương tác trục não–ruột (gut–brain axis), biểu hiện bằng tăng nhạy cảm nội tạng, rối loạn nhu động ruột, thay đổi hệ vi sinh vật đường ruột và hàng rào niêm mạc mà không có tổn thương thực thể trên nội soi.",
    "nonModifiable": [
      "Yếu tố di truyền và giới tính nữ.",
      "Tiền sử nhiễm trùng đường ruột nặng (IBS hậu nhiễm trùng)."
    ],
    "modifiable": [
      "Căng thẳng tâm lý, thiếu ngủ làm rối loạn dẫn truyền thần kinh ruột.",
      "Thực phẩm giàu FODMAP (đường lên men ngắn), cà phê, rượu bia, đồ nhiều dầu mỡ."
    ],
    "symptoms": [
      "Đau bụng tái diễn ít nhất 1 ngày/tuần trong 3 tháng gần nhất, liên quan đến đại tiện.",
      "Thay đổi tần suất hoặc hình thái phân: thể tiêu chảy (IBS-D), táo bón (IBS-C) hoặc xen kẽ (IBS-M).",
      "Chướng bụng, đầy hơi rõ hơn về cuối ngày, cảm giác đi cầu chưa hết."
    ],
    "redFlags": [
      "Khởi phát triệu chứng lần đầu ở người trên 50 tuổi.",
      "Đi ngoài ra máu đỏ tươi hoặc phân đen, tiêu chảy đánh thức dậy vào ban đêm.",
      "Sốt, sụt cân không rõ nguyên nhân, thiếu máu hoặc tiền sử gia đình có ung thư đại trực tràng/viêm ruột mạn (IBD)."
    ],
    "management": [
      "Bổ sung chất xơ hòa tan (như vỏ hạt mã đề psyllium) tăng liều từ từ, tránh chất xơ không hòa tan dạng cám thô nếu gây đầy hơi (Mức A — ACG).",
      "Áp dụng chế độ ăn Low-FODMAP ngắn hạn (2–6 tuần) rồi thử lại từng nhóm thực phẩm có hướng dẫn để tránh kiêng khem thiếu chất (Mức A).",
      "Tập thể dục đều đặn, quản lý stress và liệu pháp nhận thức hành vi (CBT) hướng trục não–ruột giúp giảm triệu chứng rõ rệt (Mức A)."
    ],
    "sources": "ACG Clinical Guideline: Management of IBS (2021); Rome IV Foundation (2016); Cochrane Reviews (2022).",
    "relatedNutrients": ["fiber","probiotics","water-electrolytes","magnesium","psyllium","oresol","prebiotics-inulin"],
    "relatedTips": [
      "breathing-stress",
      "sleep-hygiene",
      "fiber-first",
      "first-aid-ors-diarrhea"
    ],
    "diagnostics": [
      "Tiêu chuẩn lâm sàng Rome IV: Đau bụng tái diễn ≥1 ngày/tuần trong 3 tháng gần nhất liên quan đại tiện, thay đổi tần suất hoặc hình thái phân.",
      "Xét nghiệm loại trừ bệnh lý thực thể: Công thức máu, CRP, Calprotectin phân (phân biệt IBS với viêm ruột mạn IBD), xét nghiệm phân tìm máu ẩn/ký sinh trùng.",
      "Nội soi đại tràng: Không bắt buộc ở người trẻ không có dấu hiệu báo động, nhưng bắt buộc ở người ≥45–50 tuổi hoặc có máu trong phân/sụt cân."
    ],
    "myths": [
      {
        "myth": "Hội chứng ruột kích thích để lâu sẽ biến chứng thành ung thư đại tràng.",
        "fact": "IBS là rối loạn chức năng trục não–ruột, KHÔNG gây viêm loét đại tràng và KHÔNG làm tăng nguy cơ ung thư đại trực tràng."
      },
      {
        "myth": "Phải kiêng khem trọn đời theo chế độ Low-FODMAP.",
        "fact": "Low-FODMAP chỉ là chế độ loại trừ ngắn hạn 2–6 tuần để tìm ra đúng 1–2 nhóm thực phẩm kích phát; kiêng kéo dài sẽ làm nghèo hệ vi sinh đường ruột."
      }
    ],
    "doctorQuestions": [
      "Tôi cần làm xét nghiệm Calprotectin phân hay nội soi đại tràng để loại trừ bệnh viêm ruột không?",
      "Với thể IBS của tôi (tiêu chảy hay táo bón), loại chất xơ hoặc thuốc hỗ trợ nào phù hợp nhất?",
      "Tôi nên theo dõi nhật ký ăn uống và căng thẳng trong bao lâu để tìm tác nhân kích phát?"
    ],
    "relatedDrugs": ["drug-ssri-snri", "drug-gi-otc"],
    "homeMonitoring": "Ghi nhật ký thực phẩm – phân (theo thang Bristol) – mức độ căng thẳng trong 2–4 tuần để nhận diện nhóm thực phẩm kích phát cá nhân.",
    "doDont": {
      "do": [
        "Ăn đúng giờ, bổ sung chất xơ hòa tan (như Psyllium Husk tăng liều chậm) và quản lý stress",
        "Áp dụng thử chế độ Low-FODMAP ngắn hạn (2–6 tuần) rồi ăn thử lại từng nhóm để không kiêng khem quá mức"
      ],
      "dont": [
        "Không kiêng khem cực đoan kéo dài nhiều nhóm thực phẩm gây thiếu vi chất",
        "Không bỏ qua dấu hiệu đỏ như đi cầu ra máu, sụt cân không rõ nguyên nhân hoặc khởi phát sau tuổi 50"
      ]
    }
  },
  {
    "id": "allergic-rhinitis",
    "name": "Viêm mũi dị ứng",
    "enName": "Allergic Rhinitis",
    "icd": "ICD-11: CA08",
    "system": "Hô hấp – Miễn dịch",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Ước tính ảnh hưởng 10–30% người lớn và lên tới 40% trẻ em trên toàn cầu (WAO / ARIA).",
      "vietnam": "Tỷ lệ mắc tại các đô thị lớn ở Việt Nam dao động 12–20% dân số, thường bùng phát khi giao mùa, độ ẩm cao hoặc ô nhiễm bụi mịn PM2.5.",
      "riskGroups": "Người có cơ địa dị ứng (hen phế quản, viêm da cơ địa), tiền sử gia đình dị ứng, người sống trong môi trường nhiều mạt bụi nhà, nấm mốc hoặc ô nhiễm không khí."
    },
    "pathogenesis": "Phản ứng quá mẫn type I qua trung gian kháng thể IgE khi niêm mạc mũi tiếp xúc dị nguyên (mạt bụi nhà, phấn hoa, lông thú), giải phóng histamin và các chất trung gian gây viêm, phù nề và tăng tiết dịch mũi.",
    "nonModifiable": [
      "Cơ địa dị ứng di truyền (atopy).",
      "Tiền sử cá nhân mắc hen phế quản hoặc chàm thể tạng."
    ],
    "modifiable": [
      "Phơi nhiễm mạt bụi nhà (chăn ga lâu ngày không giặt nước nóng), nấm mốc, lông thú nuôi.",
      "Bụi mịn PM2.5, khói thuốc lá và thay đổi nhiệt độ điều hòa đột ngột."
    ],
    "symptoms": [
      "Hắt hơi thành tràng (nhất là sáng sớm thức dậy), chảy nước mũi trong loãng.",
      "Ngứa mũi, ngứa mắt/vòm họng, nghẹt mũi luân phiên hai bên.",
      "Giảm chất lượng giấc ngủ và mệt mỏi ban ngày nếu nghẹt mũi kéo dài."
    ],
    "redFlags": [
      "Khó thở, thở khò khè, nặng ngực (cảnh báo đi kèm cơn hen phế quản hoặc phản vệ — gọi 115 nếu sưng môi/lưỡi, khó thở nhanh).",
      "Nghẹt mũi kéo dài chỉ một bên kèm chảy máu mũi tái phát hoặc đau nhức mặt dữ dội."
    ],
    "management": [
      "Rửa mũi hằng ngày bằng nước muối sinh lý đẳng trương (0,9%) dùng nước đun sôi để nguội hoặc nước vô khuẩn giúp cuốn trôi dị nguyên và giảm triệu chứng an toàn (Mức A — Cochrane).",
      "Kiểm soát mạt bụi: giặt ga gối bằng nước ≥60°C hàng tuần, dùng máy lọc không khí HEPA, tránh khói thuốc (Mức B).",
      "Thuốc xịt mũi corticosteroid liều chuẩn (theo hướng dẫn bác sĩ/dược sĩ) và thuốc kháng histamin thế hệ 2 ít gây buồn ngủ là nền tảng điều trị (Mức A — ARIA)."
    ],
    "sources": "ARIA Guidelines (2019–2024); World Allergy Organization (WAO, 2023); Cochrane Nasal Saline Review (2018).",
    "relatedNutrients": ["vitamin-d3","vitamin-c","omega3","probiotics","spirulina"],
    "relatedTips": ["sleep-hygiene","hand-hygiene-vaccine","first-aid-anaphylaxis","saline-nasal-irrigation","first-aid-nosebleed"],
    "diagnostics": [
      "Chẩn đoán chủ yếu dựa trên bệnh sử điển hình (hắt hơi, ngứa mũi, chảy mũi trong theo mùa hoặc quanh năm) và khám nội soi mũi.",
      "Test lẩy da (Skin Prick Test) hoặc xét nghiệm IgE đặc hiệu trong máu: Giúp xác định chính xác dị nguyên (mạt bụi nhà, phấn hoa, lông mèo/chó) khi triệu chứng nặng hoặc cân nhắc giải mẫn cảm."
    ],
    "myths": [
      {
        "myth": "Dùng thuốc xịt mũi co mạch (oxymetazoline/xylometazoline) hằng ngày để hết nghẹt mũi.",
        "fact": "Dùng thuốc xịt co mạch quá 3–5 ngày liên tục sẽ gây 'viêm mũi do thuốc' (nghẹt mũi phản hồi nặng hơn rất nhiều). Thuốc xịt corticosteroid mũi mới là nhóm kiểm soát dài ngày an toàn."
      },
      {
        "myth": "Rửa mũi bằng nước máy trực tiếp hoặc tự pha muối ăn tại nhà là đủ an toàn.",
        "fact": "Nước máy chưa đun sôi có thể chứa amip hoặc vi khuẩn gây nhiễm trùng xoang nặng; phải dùng nước muối sinh lý 0,9% y tế hoặc nước đun sôi để nguội/nước cất pha gói muối chuẩn."
      }
    ],
    "doctorQuestions": [
      "Cách cầm vòi xịt mũi corticosteroid hướng ra phía ngoài cánh mũi thế nào để tránh chảy máu cam?",
      "Tôi có dấu hiệu đi kèm hen phế quản tiềm ẩn cần đo chức năng hô hấp không?",
      "Trường hợp của tôi có phù hợp xét nghiệm dị nguyên hoặc liệu pháp miễn dịch (giải mẫn cảm) không?"
    ],
    "relatedDrugs": ["drug-corticosteroids", "drug-antihistamine", "drug-grapefruit-pomelo"],
    "homeMonitoring": "Theo dõi mức độ nghẹt mũi, hắt hơi theo mùa/chất lượng không khí (AQI) và chất lượng giấc ngủ để điều chỉnh thuốc xịt duy trì kịp thời.",
    "doDont": {
      "do": [
        "Rửa mũi bằng nước muối sinh lý vô trùng và xịt mũi Corticoid đúng kỹ thuật (hướng vòi xịt ra phía cánh mũi, tránh xịt thẳng vào vách ngăn)",
        "Giặt ga gối bằng nước nóng ≥55°C hàng tuần và đóng cửa kính những ngày bụi mịn cao"
      ],
      "dont": [
        "Không lạm dụng thuốc xịt co mạch mũi (Oxymetazoline/Xylometazoline) quá 3–5 ngày liên tiếp",
        "Không dùng nước máy chưa đun sôi để rửa mũi"
      ]
    }
  },
  {
    "id": "asthma",
    "name": "Hen phế quản",
    "enName": "Asthma",
    "icd": "ICD-11: CA23",
    "system": "Hô hấp – Miễn dịch",
    "prevalenceLevel": "Phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "WHO ước tính khoảng 262 triệu người trên toàn cầu mắc hen phế quản (2019), là bệnh mạn tính phổ biến nhất ở trẻ em và gây gánh nặng đáng kể ở người lớn.",
      "vietnam": "Tỷ lệ hen phế quản tại Việt Nam ước tính khoảng 3,9–4,1% dân số (tương đương ~4 triệu người; Bộ Y tế / Hội Hô hấp Việt Nam), song tỷ lệ kiểm soát hoàn toàn còn hạn chế.",
      "riskGroups": "Người có cơ địa dị ứng, viêm mũi dị ứng, tiền sử gia đình hen, người tiếp xúc khói thuốc/bụi nghề nghiệp, trẻ từng nhiễm virus hô hấp nặng sớm."
    },
    "pathogenesis": "Viêm mạn tính đường thở làm tăng tính phản ứng phế quản, gây co thắt cơ trơn phế quản, phù nề niêm mạc và tăng tiết đờm nhầy dẫn đến tắc nghẽn luồng khí có hồi phục.",
    "nonModifiable": [
      "Di truyền và cơ địa dị ứng (atopy).",
      "Sinh non hoặc nhẹ cân khi sinh."
    ],
    "modifiable": [
      "Hút thuốc lá chủ động và thụ động, ô nhiễm không khí trong nhà và ngoài trời.",
      "Dị nguyên (mạt bụi, nấm mốc, gián, lông thú), nhiễm virus đường hô hấp.",
      "Béo phì và trào ngược dạ dày thực quản (GERD) chưa được kiểm soát."
    ],
    "symptoms": [
      "Thở khò khè (tiếng rít khi thở ra), khó thở, nặng ngực.",
      "Ho khan hoặc ho có đờm kéo dài, thường nặng hơn về đêm, rạng sáng, khi gắng sức hoặc trời lạnh."
    ],
    "redFlags": [
      "Khó thở dữ dội, không thể nói trọn một câu, thở rút lõm hõm ức/liên sườn.",
      "Môi hoặc đầu ngón tay tím tái, lơ mơ, hoặc thuốc cắt cơn xịt không cải thiện sau 15–20 phút (cơn hen ác tính — gọi cấp cứu 115 ngay lập tức)."
    ],
    "management": [
      "Tuân thủ thuốc xịt kiểm soát nền chứa corticosteroid hít (ICS) hằng ngày theo phác đồ GINA và luôn mang thuốc cắt cơn bên mình; không lạm dụng thuốc giãn phế quản tác dụng ngắn đơn độc (Mức A — GINA 2024).",
      "Tiêm vắc-xin cúm hằng năm và vắc-xin phế cầu theo tư vấn bác sĩ để phòng đợt cấp (Mức A).",
      "Tập kỹ thuật hít đúng cách, kiểm soát cân nặng và duy trì vận động vừa sức sau khi khởi động kỹ."
    ],
    "sources": "GINA Global Strategy for Asthma Management and Prevention (2025–2026); WHO Fact Sheet: Asthma (2024); Bộ Y tế Việt Nam (2020).",
    "relatedNutrients": [
      "vitamin-d3",
      "magnesium",
      "omega3",
      "vitamin-c",
      "nac"
    ],
    "relatedTips": [
      "hand-hygiene-vaccine",
      "breathing-stress",
      "zone2-cardio",
      "first-aid-anaphylaxis"
    ],
    "diagnostics": [
      "Đo hô hấp ký (Spirometry) kèm test giãn phế quản: Chẩn đoán xác định khi có tắc nghẽn luồng khí hồi phục (FEV1 tăng ≥12% và ≥200 mL sau hít thuốc giãn phế quản).",
      "Đo lưu lượng đỉnh thở ra (PEF) theo dõi tại nhà (dao động sáng–chiều >10%) và đo FeNO (đánh giá mức độ viêm tăng bạch cầu ái toan đường thở)."
    ],
    "myths": [
      {
        "myth": "Chỉ cần mang bình xịt cắt cơn màu xanh (Salbutamol) khi nào khó thở thì xịt, không cần dùng bình kiểm soát hằng ngày.",
        "fact": "Hướng dẫn GINA mới nhất khuyến cáo KHÔNG dùng thuốc cắt cơn SABA đơn độc vì không xử lý viêm nền đường thở và làm tăng nguy cơ cơn hen nặng nhập viện."
      },
      {
        "myth": "Người bị hen phế quản phải kiêng hoàn toàn thể thao.",
        "fact": "Khi được kiểm soát tốt bằng thuốc hít nền và khởi động kỹ 10–15 phút, người hen vẫn có thể tập bơi, chạy bộ, đạp xe và cải thiện chức năng phổi rõ rệt."
      }
    ],
    "doctorQuestions": [
      "Bác sĩ có thể kiểm tra trực tiếp kỹ thuật hít bình xịt của tôi xem đã đúng chưa?",
      "Kế hoạch hành động hen (Asthma Action Plan) của tôi khi triệu chứng trở nặng vào vùng Vàng/Đỏ là gì?",
      "Tôi có cần súc miệng kỹ sau khi xịt thuốc chứa ICS để tránh nấm miệng và khàn tiếng không?"
    ],
    "relatedDrugs": ["drug-corticosteroids", "drug-inhalers"],
    "homeMonitoring": "Theo dõi số lần dùng ống xịt cắt cơn mỗi tuần (GINA 2025–2026 ưu tiên phác đồ chống viêm ICS-formoterol [MART], giảm phụ thuộc SABA đơn trị và quản trị chặt corticoid đường uống OCS); nếu cần cắt cơn >2 lần/tuần cần tái khám chỉnh bậc thuốc nền.",
    "doDont": {
      "do": [
        "Duy trì thuốc hít dự phòng chứa ICS đều đặn theo Kế hoạch hành động hen và súc miệng nhổ bỏ ngay sau khi hít để tránh nấm miệng",
        "Luôn mang theo ống xịt cắt cơn bên người và tiêm phòng Cúm hằng năm"
      ],
      "dont": [
        "Tuyệt đối không tự ý ngưng thuốc hít dự phòng (ICS) chỉ vì thấy hết khò khè và không chỉ dựa vào ống xịt cắt cơn SABA đơn độc",
        "Không tiếp xúc khói thuốc lá, nhang khói nồng hoặc tự dùng Aspirin/NSAIDs nếu có cơ địa hen nhạy cảm NSAID"
      ]
    }
  },
  {
    "id": "influenza",
    "name": "Cúm mùa",
    "enName": "Seasonal Influenza",
    "icd": "ICD-11: 1E30",
    "system": "Hô hấp – Miễn dịch",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "WHO ước tính toàn cầu có khoảng 1 tỷ ca cúm mùa mỗi năm, trong đó 3–5 triệu ca diễn tiến nặng và 290.000–650.000 ca tử vong liên quan hô hấp.",
      "vietnam": "Lưu hành quanh năm tại Việt Nam với các đỉnh dịch vào mùa đông–xuân ở miền Bắc và mùa mưa ở miền Nam (chủ yếu chủng A/H1N1, A/H3N2 và cúm B; Cục Y tế Dự phòng – Bộ Y tế).",
      "riskGroups": "Người ≥65 tuổi, trẻ dưới 5 tuổi, phụ nữ mang thai, người mắc bệnh mạn tính (tim mạch, hen, COPD, đái tháo đường, suy giảm miễn dịch)."
    },
    "pathogenesis": "Virus cúm (Influenza A hoặc B) lây qua giọt bắn hô hấp và bề mặt nhiễm khuẩn, xâm nhập tế bào biểu mô đường hô hấp gây phản ứng viêm cấp toàn thân và làm suy yếu tạm thời hàng rào niêm mạc dễ bội nhiễm vi khuẩn.",
    "nonModifiable": [
      "Tuổi quá cao (≥65 tuổi) hoặc trẻ nhỏ (<5 tuổi).",
      "Thai kỳ và các bệnh nền mạn tính."
    ],
    "modifiable": [
      "Chưa tiêm nhắc vắc-xin cúm hằng năm.",
      "Tiếp xúc gần nơi đông người kín gió không đeo khẩu trang, vệ sinh tay kém.",
      "Thiếu ngủ mạn tính làm suy giảm đáp ứng miễn dịch niêm mạc."
    ],
    "symptoms": [
      "Khởi phát đột ngột: sốt cao (38,5–40°C), ớn lạnh, đau nhức cơ khớp toàn thân, đau đầu.",
      "Ho khan, đau họng, nghẹt mũi, kiệt sức rõ rệt trong 3–7 ngày."
    ],
    "redFlags": [
      "Khó thở, thở nhanh, đau tức ngực, SpO2 <94% (nếu có máy đo).",
      "Lơ mơ, co giật, chóng mặt liên tục, tiểu ít rõ rệt (mất nước nặng).",
      "Triệu chứng sốt và ho tưởng đã giảm rồi bất ngờ sốt cao trở lại kèm đờm đục (dấu hiệu viêm phổi bội nhiễm — đi khám ngay)."
    ],
    "management": [
      "Tiêm vắc-xin cúm mùa hằng năm là biện pháp phòng bệnh hiệu quả nhất, đặc biệt cho nhóm nguy cơ cao (Mức A — WHO/CDC).",
      "Khi mắc bệnh: nghỉ ngơi hoàn toàn, bù đủ nước và điện giải, hạ sốt bằng paracetamol đúng liều; tuyệt đối không tự ý dùng kháng sinh vì kháng sinh không diệt được virus (Mức A).",
      "Người thuộc nhóm nguy cơ cao nên khám sớm trong 48 giờ đầu để bác sĩ cân nhắc thuốc kháng virus (như oseltamivir)."
    ],
    "sources": "WHO Fact Sheet: Influenza (Seasonal, 2025); CDC Influenza Prevention (2025–2026); Bộ Y tế Việt Nam (2024).",
    "relatedNutrients": ["water-electrolytes","vitamin-d3","zinc","vitamin-c","oresol","colostrum"],
    "relatedTips": ["hand-hygiene-vaccine","sleep-hygiene","first-aid-fever-dengue","first-aid-febrile-seizure"],
    "diagnostics": [
      "Test nhanh kháng nguyên cúm A/B (tăm bông dịch tỵ hầu): Cho kết quả trong 15 phút, độ chính xác cao nhất trong 48–72 giờ đầu khởi phát sốt.",
      "Xét nghiệm RT-PCR đa mồi hô hấp: Chuẩn vàng khi cần phân biệt chính xác cúm A/B, RSV, COVID-19 ở bệnh nhân nhập viện hoặc có nguy cơ cao."
    ],
    "myths": [
      {
        "myth": "Bị cúm sốt cao phải uống ngay kháng sinh (như Amoxicillin, Azithromycin) cho nhanh khỏi.",
        "fact": "Cúm do virus gây ra; kháng sinh hoàn toàn vô tác dụng với virus, chỉ gây tiêu chảy, rối loạn hệ vi sinh và gia tăng vi khuẩn kháng thuốc."
      },
      {
        "myth": "Tiêm vắc-xin cúm sẽ làm mình bị nhiễm bệnh cúm ngay sau tiêm.",
        "fact": "Vắc-xin cúm tiêm tại Việt Nam là vắc-xin bất hoạt (virus đã chết), không thể gây bệnh cúm; cảm giác hơi mỏi cơ hoặc sốt nhẹ 1–2 ngày chỉ là đáp ứng tạo miễn dịch."
      }
    ],
    "doctorQuestions": [
      "Với tuổi và bệnh nền của tôi, tôi có cần uống thuốc kháng virus trong 48 giờ đầu không?",
      "Những dấu hiệu cụ thể nào cho thấy tôi bị bội nhiễm phổi cần quay lại khám ngay?",
      "Khoảng thời gian nào trong năm phù hợp nhất để tôi tiêm nhắc vắc-xin cúm?"
    ],
    "relatedDrugs": ["drug-paracetamol-otc"],
    "homeMonitoring": "Đo nhiệt độ mỗi 6 giờ, đếm nhịp thở và theo dõi dấu hiệu mất nước hoặc khó thở trong 5–7 ngày đầu (nhất là trẻ nhỏ, thai phụ và người cao tuổi).",
    "doDont": {
      "do": [
        "Nghỉ ngơi, bù nước/Oresol đầy đủ, hạ sốt bằng Paracetamol đúng liều và đeo khẩu trang tránh lây cho người nhà",
        "Đi khám sớm trong 48 giờ đầu nếu thuộc nhóm nguy cơ cao để bác sĩ cân nhắc thuốc kháng virus (Oseltamivir)"
      ],
      "dont": [
        "Không tự mua kháng sinh uống để trị cúm mùa (cúm do virus)",
        "Không cho trẻ em và thanh thiếu niên dưới 18 tuổi uống Aspirin khi sốt cúm (nguy cơ hội chứng Reye)"
      ]
    }
  },
  {
    "id": "osteoarthritis",
    "name": "Thoái hóa khớp",
    "enName": "Osteoarthritis",
    "icd": "ICD-11: FA00",
    "system": "Cơ xương khớp",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Năm 2019 có khoảng 528 triệu người toàn cầu sống chung với thoái hóa khớp (tăng 113% so với năm 1990), trong đó khớp gối phổ biến nhất (~365 triệu ca) và 73% người bệnh trên 55 tuổi (WHO, 2023).",
      "vietnam": "Là bệnh lý cơ xương khớp mạn tính đứng đầu tại các bệnh viện tuyến trung ương ở người trên 50 tuổi, ảnh hưởng khoảng 30% người trên 35 tuổi và >60% người trên 65 tuổi trên phim X-quang.",
      "riskGroups": "Người trên 50 tuổi, nữ giới sau mãn kinh, người thừa cân/béo phì, người từng chấn thương khớp/đứt dây chằng, người lao động mang vác nặng hoặc ngồi xổm lâu."
    },
    "pathogenesis": "Quá trình mất cân bằng giữa hủy hoại và tái tạo sụn khớp kèm viêm màng hoạt dịch mức độ thấp và tái cấu trúc xương dưới sụn, làm mỏng khe khớp, hình thành gai xương và gây đau cơ học.",
    "nonModifiable": [
      "Tuổi cao và giới tính nữ sau mãn kinh.",
      "Yếu tố di truyền và dị dạng trục khớp bẩm sinh."
    ],
    "modifiable": [
      "Thừa cân/béo phì (mỗi 1 kg tăng thêm tạo áp lực gấp 3–4 lần lên khớp gối khi bước đi).",
      "Chấn thương thể thao không phục hồi đúng cách, tư thế ngồi xổm/quỳ gối kéo dài.",
      "Yếu cơ tứ đầu đùi và cơ quanh khớp do ít vận động."
    ],
    "symptoms": [
      "Đau khớp kiểu cơ học: đau tăng khi đi lại, leo cầu thang, giảm khi nghỉ ngơi.",
      "Cứng khớp buổi sáng ngắn (<30 phút), tiếng lạo xạo khi co duỗi khớp, giảm biên độ vận động."
    ],
    "redFlags": [
      "Khớp sưng nóng đỏ dữ dội đột ngột kèm sốt (nghi ngờ viêm khớp nhiễm khuẩn — cấp cứu ngay).",
      "Khớp bị khóa cứng đột ngột không duỗi được hoặc biến dạng trục nặng kèm yếu chân."
    ],
    "management": [
      "Tập tăng cường cơ quanh khớp (cơ tứ đầu đùi, cơ mông) kết hợp vận động ít chịu tải (bơi lội, đạp xe, đi bộ mặt phẳng) là điều trị nền tảng số 1 (Mức A — OARSI/WHO).",
      "Giảm ≥5–10% cân nặng nếu thừa cân giúp giảm đau khớp gối và cải thiện chức năng rõ rệt (Mức A).",
      "Tránh ngồi xổm, leo cầu thang quá mức khi đang đau cấp; cân nhắc vật lý trị liệu trước khi lạm dụng thuốc giảm đau kéo dài."
    ],
    "sources": "WHO Fact Sheet: Osteoarthritis (2023); OARSI Guidelines; Mayo Clinic.",
    "relatedNutrients": ["protein","vitamin-d3","calcium","omega3","collagen","curcumin","creatine","glucosamine","shark-cartilage"],
    "relatedTips": ["strength-training","desk-ergonomics","zone2-cardio","screening-65-plus","venous-calf-pump-elevation","fall-prevention-elderly","first-aid-sprain-fracture"],
    "diagnostics": [
      "Chụp X-quang khớp tư thế đứng chịu lực (phân độ Kellgren–Lawrence độ 1–4): Phát hiện hẹp khe khớp, gai xương và xơ xương dưới sụn.",
      "Siêu âm khớp hoặc MRI: Chỉ định khi nghi ngờ tràn dịch khớp, rách sụn chêm hoặc cần phân biệt viêm khớp dạng thấp/gout (xét nghiệm RF, anti-CCP, CRP, acid uric máu)."
    ],
    "myths": [
      {
        "myth": "Đau khớp gối do thoái hóa thì phải hạn chế đi lại hoàn toàn để 'đỡ mòn sụn'.",
        "fact": "Sụn khớp không có mạch máu mà được nuôi dưỡng nhờ lực nén–nhả dịch khớp khi vận động; bất động làm cơ tứ đầu đùi teo nhanh và khớp đau nặng hơn."
      },
      {
        "myth": "Tiêm trực tiếp corticoid vào khớp nhiều lần để hết đau vĩnh viễn.",
        "fact": "Tiêm corticoid nội khớp chỉ giảm đau ngắn hạn trong đợt viêm tràn dịch cấp; tiêm lặp lại quá thường xuyên có thể đẩy nhanh thoái hóa sụn khớp."
      }
    ],
    "doctorQuestions": [
      "Mức độ thoái hóa khớp của tôi đang ở giai đoạn mấy và tôi nên tập những bài tập cơ đùi nào an toàn?",
      "Thuốc giảm đau bôi ngoài da hay uống phù hợp hơn với dạ dày và thận của tôi?",
      "Khi nào tôi nên cân nhắc vật lý trị liệu chuyên sâu hoặc đánh giá ngoại khoa?"
    ],
    "relatedDrugs": [
      "drug-nsaids"
    ],
    "homeMonitoring": "Đánh giá mức độ đau khớp theo thang 0–10, quãng đường đi bộ không đau và cân nặng định kỳ mỗi tháng.",
    "doDont": {
      "do": [
        "Tập mạnh cơ tứ đầu đùi/cơ quanh khớp, đạp xe, bơi lội và giảm 5–10% cân nặng nếu thừa cân",
        "Ưu tiên thuốc bôi giảm đau NSAIDs tại chỗ (gel Diclofenac) trước khi dùng thuốc uống nếu chỉ đau khu trú khớp gối"
      ],
      "dont": [
        "Không tự ý mua thuốc nam/thuốc gia truyền trộn Corticoid uống kéo dài gây suy thượng thận và loãng xương",
        "Không nằm bất động hoàn toàn khiến cơ quanh khớp teo yếu nhanh hơn"
      ]
    }
  },
  {
    "id": "low-back-pain",
    "name": "Đau thắt lưng cơ học",
    "enName": "Non-Specific Low Back Pain",
    "icd": "ICD-11: ME84.2",
    "system": "Cơ xương khớp",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Năm 2020 có 619 triệu người toàn cầu bị đau thắt lưng (và ước tính 635 triệu năm 2023), dự báo tăng lên 843 triệu người vào năm 2050; là nguyên nhân hàng đầu gây giảm năm sống khỏe mạnh toàn cầu (WHO, 2023).",
      "vietnam": "Rất phổ biến ở dân văn phòng ngồi >8 giờ/ngày và người lao động phổ thông; ước tính 70–80% người trưởng thành trải qua ít nhất một đợt đau thắt lưng trong đời.",
      "riskGroups": "Nhân viên văn phòng ít vận động, người lao động khuân vác sai tư thế, người hút thuốc lá (giảm tưới máu đĩa đệm), thừa cân và căng thẳng kéo dài."
    },
    "pathogenesis": "Khoảng 90% ca đau thắt lưng là không đặc hiệu (cơ học), xuất phát từ căng giãn cơ–dây chằng cạnh sống, thoái hóa diện khớp hoặc đĩa đệm nhẹ mà không có chèn ép rễ thần kinh nghiêm trọng.",
    "nonModifiable": [
      "Thoái hóa đĩa đệm tự nhiên theo tuổi.",
      "Tiền sử chấn thương cột sống trước đây."
    ],
    "modifiable": [
      "Ngồi liên tục nhiều giờ sai tư thế, ít đứng dậy vận động.",
      "Cơ lõi (core) và cơ mông yếu; kỹ thuật nâng vật nặng bằng cách cúi gập lưng.",
      "Hút thuốc lá, thừa cân, căng thẳng tâm lý và lo sợ vận động quá mức."
    ],
    "symptoms": [
      "Đau âm ỉ hoặc căng cứng vùng thắt lưng, thay đổi theo tư thế (tăng khi ngồi lâu hoặc cúi gập).",
      "Đa số đợt cấp cải thiện rõ sau 2–6 tuần nếu duy trì sinh hoạt nhẹ nhàng đúng cách."
    ],
    "redFlags": [
      "Tê vùng yên ngựa (quanh hậu môn, bộ phận sinh dục), bí tiểu hoặc tiểu/đại tiện không tự chủ (hội chứng chùm đuôi ngựa — cấp cứu ngoại thần kinh ngay lập tức).",
      "Yếu đột ngột bàn chân (rớt bàn chân) hoặc đau lan xuống chân kèm tê liệt tiến triển.",
      "Đau lưng kèm sốt, sụt cân không rõ nguyên nhân, tiền sử ung thư hoặc sau chấn thương mạnh."
    ],
    "management": [
      "Duy trì vận động nhẹ nhàng (đi bộ ngắn, sinh hoạt bình thường trong ngưỡng chịu được); tránh nằm bất động trên giường quá 1–2 ngày vì làm chậm hồi phục (Mức A — WHO 2023 / NICE).",
      "Tập tăng sức bền cơ lõi (bird-dog, plank biến thể, glute bridge) và giãn cơ hông khi qua giai đoạn đau cấp (Mức A).",
      "Chườm ấm tại chỗ để giảm co thắt cơ; thiết lập quy tắc đứng dậy đi lại mỗi 45–60 phút làm việc."
    ],
    "sources": "WHO Guideline for Non-Surgical Management of Chronic Primary Low Back Pain (2023); NICE NG59; Lancet Low Back Pain Series.",
    "relatedNutrients": [
      "vitamin-d3",
      "magnesium",
      "protein",
      "calcium"
    ],
    "relatedTips": [
      "desk-ergonomics",
      "strength-training",
      "zone2-cardio"
    ],
    "diagnostics": [
      "Khám lâm sàng thần kinh – cơ xương khớp là nền tảng (kiểm tra phản xạ, sức cơ, dấu hiệu Lasègue).",
      "Chụp MRI cột sống thắt lưng: KHÔNG khuyến cáo chụp thường quy trong 4–6 tuần đầu nếu không có dấu hiệu báo động đỏ, vì 30–50% người khỏe mạnh không đau cũng có phồng đĩa đệm trên phim."
    ],
    "myths": [
      {
        "myth": "Phim MRI ghi 'phồng/thoát vị đĩa đệm' nghĩa là phải nằm bất động hoặc mổ ngay.",
        "fact": "Đa số các ca đau lưng kèm thoát vị đĩa đệm nhẹ–vừa hồi phục tốt bằng điều trị bảo tồn và tập phục hồi chức năng sau 6–12 tuần mà không cần phẫu thuật."
      },
      {
        "myth": "Đeo đai cố định cột sống cả ngày sẽ giúp lưng khỏe hơn.",
        "fact": "Lạm dụng đai lưng kéo dài làm yếu nhóm cơ lõi tự nhiên; chỉ nên đeo ngắn hạn khi buộc phải đứng/di chuyển trong đợt đau cấp nặng."
      }
    ],
    "doctorQuestions": [
      "Cơn đau của tôi là đau cơ học thông thường hay có dấu hiệu chèn ép rễ thần kinh?",
      "Những bài tập giãn cơ và tăng sức bền cơ lõi nào tôi có thể bắt đầu ngay tuần này?",
      "Sau mấy tuần điều trị bảo tồn mà không đỡ thì tôi cần tái khám hoặc chụp MRI?"
    ],
    "relatedDrugs": [
      "drug-nsaids"
    ],
    "homeMonitoring": "Theo dõi sự cải thiện của cơn đau và tầm vận động sau 2–4 tuần vận động nhẹ; kiểm tra ngay nếu xuất hiện tê lan xuống chân hoặc yếu bàn chân.",
    "doDont": {
      "do": [
        "Duy trì đi bộ nhẹ nhàng, chườm ấm và tập dần các bài tăng sức mạnh cơ lõi (core) khi cơn đau cấp dịu xuống",
        "Giữ tư thế thẳng lưng, gập gối khi nâng vật nặng"
      ],
      "dont": [
        "Không nằm bất động trên giường quá 1–2 ngày (làm đau lưng kéo dài hơn)",
        "Không đi bẻ khớp, đấm lưng mạnh hoặc tự chụp MRI ngay lập tức khi không có dấu hiệu đỏ thần kinh"
      ]
    }
  },
  {
    "id": "gout",
    "name": "Bệnh Gout (Gút)",
    "enName": "Gout",
    "icd": "ICD-11: FA25",
    "system": "Cơ xương khớp",
    "prevalenceLevel": "Phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Tỷ lệ mắc toàn cầu khoảng 1–4% dân số trưởng thành (khoảng 55,8 triệu ca theo GBD 2020), cao gấp 3–4 lần ở nam giới so với nữ giới.",
      "vietnam": "Đang tăng nhanh và trẻ hóa ở nam giới 30–45 tuổi tại các thành phố lớn do tiêu thụ bia rượu, đồ uống chứa fructose và chế độ ăn giàu đạm động vật (Hội Thấp khớp học Việt Nam).",
      "riskGroups": "Nam giới trung niên, phụ nữ sau mãn kinh, người thừa cân, tăng huyết áp, suy thận mạn, người thường xuyên uống bia/rượu mạnh và đồ uống ngọt."
    },
    "pathogenesis": "Tăng acid uric máu kéo dài (>420 µmol/L ở nam, >360 µmol/L ở nữ) chủ yếu do giảm thải trừ qua thận (90%) hoặc tăng tổng hợp purin, dẫn đến kết tủa tinh thể monosodium urate tại khớp và kích hoạt phản ứng viêm dữ dội.",
    "nonModifiable": [
      "Đa hình gen vận chuyển acid uric tại ống thận.",
      "Giới tính nam và tuổi tác (nữ tăng nguy cơ sau mãn kinh do giảm estrogen)."
    ],
    "modifiable": [
      "Uống bia (chứa nhiều guanosine purin) và rượu mạnh (ức chế thận thải acid uric).",
      "Thức uống chứa đường fructose/HFCS, phủ tạng động vật, hải sản vỏ cứng và thịt đỏ ăn nhiều.",
      "Thừa cân, mất nước và một số thuốc lợi tiểu (như thiazide) không được điều chỉnh."
    ],
    "symptoms": [
      "Cơn viêm khớp cấp khởi phát đột ngột (thường về đêm): sưng, nóng, đỏ, đau dữ dội nhất tại khớp bàn ngón chân cái (podagra), cổ chân hoặc gối.",
      "Cơn đau đạt đỉnh trong 12–24 giờ, da trên khớp căng bóng và rất nhạy cảm ngay cả khi chạm nhẹ."
    ],
    "redFlags": [
      "Khớp sưng nóng đỏ kèm sốt cao rét run và sức khỏe suy sụp nhanh (cần phân biệt ngay với viêm khớp nhiễm khuẩn).",
      "Đau quặn thắt vùng thắt lưng lan xuống bẹn, tiểu ra máu (nghi ngờ sỏi thận urate gây tắc nghẽn)."
    ],
    "management": [
      "Uống đủ 2–2,5 lít nước mỗi ngày để tăng thải acid uric qua thận; kiêng bia rượu và nước ngọt chứa fructose (Mức A — ACR 2020).",
      "Giảm cân từ từ nếu thừa cân (tránh nhịn ăn cực đoan vì làm tăng ceton cản trở thải acid uric) (Mức A).",
      "Hạn chế nội tạng, nước dùng xương hầm đặc, hải sản vỏ; ưu tiên đạm từ sữa ít béo, trứng, đậu phụ (đạm thực vật không làm tăng nguy cơ cơn gout) và bổ sung Vitamin C 500 mg/ngày có thể hỗ trợ hạ nhẹ acid uric (Mức B)."
    ],
    "sources": "ACR Guideline for the Management of Gout (2020); EULAR Gout Recommendations (2024); Bộ Y tế Việt Nam (2023).",
    "relatedNutrients": ["water-electrolytes","vitamin-c","protein","caffeine","vitamin-b3","potassium-citrate","molybdenum"],
    "relatedTips": ["hydration-habit","dash-sodium","periodic-screening","nutrition-label-sodium-sugar","kidney-stone-prevention-diet","diet-gout-purine-vn"],
    "diagnostics": [
      "Xét nghiệm Acid uric máu: Tăng khi >420 µmol/L (7,0 mg/dL) ở nam và >360 µmol/L (6,0 mg/dL) ở nữ. Lưu ý: trong cơn gout cấp, acid uric máu có thể tụt tạm thời về mức bình thường nên cần đo lại sau cơn 2–4 tuần.",
      "Siêu âm khớp (dấu hiệu đường đôi) hoặc chọc hút dịch khớp soi kính hiển vi phân cực tìm tinh thể monosodium urate hình kim (chuẩn vàng).",
      "Đánh giá chức năng thận (Creatinine/eGFR), siêu âm thận tìm sỏi urate và bộ chuyển hóa đi kèm."
    ],
    "myths": [
      {
        "myth": "Hết đau khớp là đã khỏi bệnh gout, không cần uống thuốc hạ acid uric nữa.",
        "fact": "Hết cơn đau chỉ là tạm dừng phản ứng viêm cấp; nếu acid uric máu vẫn cao >360 µmol/L, tinh thể vẫn âm thầm lắng đọng phá hủy khớp và gây sỏi thận."
      },
      {
        "myth": "Người bị gout phải kiêng tuyệt đối đậu phụ, nấm và các loại đậu thực vật.",
        "fact": "Nhiều nghiên cứu lớn và hướng dẫn ACR xác nhận thực phẩm giàu purin có nguồn gốc thực vật (đậu đỗ, đậu phụ, nấm) KHÔNG làm tăng nguy cơ bùng phát cơn gout như thịt đỏ, nội tạng hay bia rượu."
      }
    ],
    "doctorQuestions": [
      "Tôi đã có chỉ định dùng thuốc hạ acid uric nền (như Allopurinol/Febuxostat) lâu dài chưa?",
      "Nếu dùng Allopurinol, tôi có cần xét nghiệm gen HLA-B*5801 (rất quan trọng ở người Việt để phòng dị ứng da nặng) trước khi uống không?",
      "Ngưỡng acid uric máu mục tiêu của tôi là <360 hay <300 µmol/L?"
    ],
    "relatedDrugs": [
      "drug-diuretics",
      "drug-corticosteroids",
      "drug-gout-meds",
      "drug-grapefruit-pomelo",
      "drug-anti-tb",
      "drug-alcohol-meds"
    ],
    "homeMonitoring": "Xét nghiệm Acid Uric máu mỗi 2–4 tuần trong giai đoạn chỉnh liều thuốc hạ uric (mục tiêu <360 µmol/L hoặc <300 µmol/L nếu có hạt tophi), sau đó mỗi 6 tháng.",
    "doDont": {
      "do": [
        "Uống thuốc hạ acid uric nền (Allopurinol/Febuxostat) đều đặn mỗi ngày và uống đủ 2–2,5 lít nước lọc/ngày",
        "Hạn chế rượu bia, nội tạng động vật, hải sản giàu purin và nước ngọt chứa fructose"
      ],
      "dont": [
        "Không tự ngưng Allopurinol khi đang lên cơn gút cấp nếu đã uống ổn định trước đó",
        "Không uống nước ép bưởi chùm hoặc tăng liều Colchicine vượt chỉ định khi đau khớp"
      ]
    }
  },
  {
    "id": "osteoporosis",
    "name": "Loãng xương",
    "enName": "Osteoporosis",
    "icd": "ICD-11: FB83.1",
    "system": "Cơ xương khớp",
    "prevalenceLevel": "Phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Phân tích gộp toàn cầu ghi nhận tỷ lệ loãng xương khoảng 18,3% (nữ 23,1%, nam 11,7%); ước tính 1/3 phụ nữ và 1/5 nam giới trên 50 tuổi sẽ gặp gãy xương do loãng xương trong đời (IOF).",
      "vietnam": "Theo Hội Loãng xương TP.HCM và các khảo sát cộng đồng, khoảng 28–30% phụ nữ trên 50 tuổi tại Việt Nam có loãng xương (T-score ≤ -2,5), nhiều trường hợp chỉ phát hiện sau khi gãy xương.",
      "riskGroups": "Phụ nữ sau mãn kinh, người ≥65 tuổi, người gầy (BMI <18,5), người dùng corticoid đường uống kéo dài (≥3 tháng), hút thuốc lá, thiếu Vitamin D và canxi mạn tính."
    },
    "pathogenesis": "Tốc độ hủy xương vượt quá tạo xương do suy giảm estrogen/testosterone theo tuổi, thiếu nguyên liệu khoáng hóa và ít chịu lực cơ học, khiến mật độ xương giảm và vi cấu trúc bè xương trở nên giòn dễ gãy.",
    "nonModifiable": [
      "Tuổi cao, giới tính nữ, mãn kinh sớm (<45 tuổi).",
      "Tiền sử cha mẹ gãy cổ xương đùi, khung xương nhỏ."
    ],
    "modifiable": [
      "Thiếu hụt Canxi, Vitamin D3 và Protein kéo dài.",
      "Ít vận động chịu lực, hút thuốc lá, uống nhiều rượu bia.",
      "Lạm dụng thuốc chứa corticoid không theo dõi mật độ xương."
    ],
    "symptoms": [
      "Diễn tiến hoàn toàn thầm lặng cho đến khi xảy ra gãy xương do chấn thương nhẹ (té ngã ngang tầm đứng).",
      "Dấu hiệu gợi ý muộn: giảm chiều cao >3 cm, gù lưng tiến triển, đau lưng mạn tính do xẹp đốt sống."
    ],
    "redFlags": [
      "Đau dữ dội vùng háng/khớp háng và không thể đứng dậy sau cú trượt ngã nhẹ (nghi ngờ gãy cổ xương đùi — cố định và gọi 115 ngay).",
      "Đau cột sống lưng đột ngột dữ dội sau cúi nhặt đồ nhẹ kèm tê yếu hai chân."
    ],
    "management": [
      "Tập kháng lực (tạ nhẹ/dây kháng lực) và bài tập chịu trọng lượng cơ thể kèm tập thăng bằng 2–3 buổi/tuần giúp kích thích tạo xương và phòng té ngã (Mức A — IOF/NOF).",
      "Đảm bảo đủ Canxi (1.000–1.200 mg/ngày, ưu tiên từ thực phẩm), Vitamin D3 (600–800 IU/ngày) và đủ Protein (1,0–1,2 g/kg ở người lớn tuổi) (Mức A).",
      "Đo mật độ xương bằng phương pháp DEXA cho nữ ≥65 tuổi, nam ≥70 tuổi hoặc sớm hơn nếu có yếu tố nguy cơ."
    ],
    "sources": "USPSTF Osteoporosis Screening Recommendation (01/2025); International Osteoporosis Foundation (IOF, 2024); Endocrine Society (2020).",
    "relatedNutrients": ["calcium","vitamin-d3","vitamin-k2","protein","magnesium","creatine","phosphorus","manganese","whey-soy-protein","soy-isoflavones"],
    "relatedTips": ["strength-training","morning-sunlight","periodic-screening","screening-50-64","screening-65-plus","fall-prevention-elderly","first-aid-sprain-fracture","first-aid-head-injury"],
    "diagnostics": [
      "Đo mật độ khoáng xương bằng máy DEXA (chuẩn vàng) tại cột sống thắt lưng và cổ xương đùi: Bình thường T-score ≥ -1,0; Thiếu xương (Osteopenia) từ -1,0 đến -2,5; Loãng xương khi T-score ≤ -2,5.",
      "Công cụ FRAX: Tính xác suất gãy xương trong 10 năm để quyết định ngưỡng cần dùng thuốc chống hủy xương.",
      "Xét nghiệm tìm nguyên nhân thứ phát: Canxi máu, Vitamin D 25(OH)D, TSH tuyến giáp, chức năng thận, PTH."
    ],
    "myths": [
      {
        "myth": "Đo loãng xương bằng máy siêu âm gót chân ở hội thảo/nhà thuốc là đủ để chẩn đoán và mua thuốc.",
        "fact": "Siêu âm gót chân chỉ mang tính sàng lọc sơ bộ, không dùng để chẩn đoán xác định loãng xương hay theo dõi hiệu quả điều trị — bắt buộc phải đo DEXA."
      },
      {
        "myth": "Uống nước hầm xương ống mỗi ngày sẽ bổ sung đủ canxi chống loãng xương.",
        "fact": "Lượng canxi hòa tan từ xương ống vào nước hầm rất thấp (chỉ ~10–20 mg mỗi bát), trong khi lại chứa nhiều chất béo bão hòa; cá nhỏ ăn xương, đậu phụ và sữa giàu canxi gấp hàng chục lần."
      }
    ],
    "doctorQuestions": [
      "Kết quả T-score DEXA và nguy cơ gãy xương 10 năm (FRAX) của tôi đang ở mức nào?",
      "Tôi cần dùng thuốc chống hủy xương đặc hiệu hay chỉ cần Canxi, Vitamin D3 và tập kháng lực?",
      "Bao lâu tôi nên đo lại DEXA để đánh giá đáp ứng điều trị (thường sau 1–2 năm)?"
    ],
    "relatedDrugs": [
      "drug-ppi",
      "drug-bisphosphonate",
      "drug-corticosteroids",
      "drug-tea-coffee-tannin",
      "drug-hbv-antivirals",
      "drug-antiepileptics"
    ],
    "homeMonitoring": "Đo lại mật độ xương DEXA mỗi 1–2 năm theo chỉ định bác sĩ; theo dõi chiều cao hằng năm (giảm >2–4 cm gợi ý xẹp đốt sống thầm lặng) và đánh giá an toàn chống té ngã tại nhà.",
    "doDont": {
      "do": [
        "Đảm bảo đủ Canxi (1.000–1.200 mg/ngày ưu tiên thực phẩm), Vitamin D3, đủ đạm và tập kháng lực + thăng bằng",
        "Uống Bisphosphonate đúng chuẩn lúc bụng đói với 1 ly nước đầy và giữ tư thế đứng/ngồi thẳng ít nhất 30–60 phút"
      ],
      "dont": [
        "Không nằm ngay sau khi uống Bisphosphonate hoặc uống cùng sữa/viên Canxi",
        "Không bỏ qua việc báo nha sĩ trước khi nhổ răng/cấy ghép implant nếu đang điều trị chống hủy xương dài ngày"
      ]
    }
  },
  {
    "id": "gad",
    "name": "Rối loạn lo âu lan tỏa (GAD)",
    "enName": "Generalized Anxiety Disorder",
    "icd": "ICD-11: 6B00",
    "system": "Thần kinh – Giấc ngủ",
    "prevalenceLevel": "Phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "WHO ước tính khoảng 4% dân số toàn cầu (~301 triệu người) sống chung với các rối loạn lo âu; GAD là một trong những thể phổ biến nhất ở người trưởng thành.",
      "vietnam": "Theo Bộ Y tế Việt Nam, các rối loạn tâm thần phổ biến (bao gồm lo âu, trầm cảm) ảnh hưởng khoảng 14,9% dân số; rối loạn lo âu gia tăng đáng kể ở nhóm tuổi lao động trẻ 18–35 tuổi.",
      "riskGroups": "Người chịu căng thẳng kéo dài, tiền sử sang chấn tâm lý, mất ngủ mạn tính, người có bệnh mạn tính hoặc tiền sử gia đình rối loạn lo âu/trầm cảm."
    },
    "pathogenesis": "Rối loạn điều hòa mạng lưới hạch hạnh nhân (amygdala) – vỏ não trước trán và các chất dẫn truyền thần kinh (serotonin, GABA, norepinephrine), khiến hệ thần kinh giao cảm duy trì trạng thái cảnh giác quá mức ngay cả khi không có mối đe dọa thực sự.",
    "nonModifiable": [
      "Yếu tố di truyền và tính khí nhạy cảm với căng thẳng.",
      "Giới tính nữ (tỷ lệ chẩn đoán cao hơn nam khoảng 1,5–2 lần)."
    ],
    "modifiable": [
      "Áp lực công việc/tài chính kéo dài, thiếu ngủ mạn tính.",
      "Lạm dụng caffeine (>400 mg/ngày), rượu bia hoặc chất kích thích.",
      "Thiếu vận động thể lực và cô lập xã hội."
    ],
    "symptoms": [
      "Lo lắng quá mức, khó kiểm soát về nhiều khía cạnh đời sống kéo dài ≥6 tháng.",
      "Bồn chồn, dễ cáu gắt, khó tập trung, căng cơ vùng cổ vai gáy, mệt mỏi.",
      "Khó vào giấc hoặc ngủ chập chờn; đôi khi hồi hộp, đổ mồ hôi, khó chịu dạ dày."
    ],
    "redFlags": [
      "Xuất hiện ý nghĩ tự làm hại bản thân hoặc tự sát (cần liên hệ ngay người thân, cơ sở y tế gần nhất hoặc gọi 115 / tổng đài hỗ trợ tâm lý).",
      "Đau ngực dữ dội, khó thở hoặc ngất xỉu (luôn loại trừ nguyên nhân tim mạch/hô hấp trước khi quy cho cơn hoảng loạn)."
    ],
    "management": [
      "Liệu pháp nhận thức hành vi (CBT) là điều trị tâm lý nền tảng có hiệu quả bền vững cao nhất (Mức A — NICE/APA).",
      "Vận động aerobic đều đặn 150 phút/tuần giúp giảm điểm lo âu tương đương can thiệp hỗ trợ chuẩn (Mức A).",
      "Thực hành thở chậm kéo dài thì thở ra (physiological sigh / thở 4-6), giảm caffeine sau 14 giờ và khám chuyên khoa Tâm thần nếu triệu chứng ảnh hưởng sinh hoạt."
    ],
    "sources": "WHO Fact Sheet: Anxiety Disorders (2023); NICE Guideline CG113; NIMH.",
    "relatedNutrients": [
      "magnesium",
      "omega3",
      "vitamin-b6",
      "l-theanine",
      "caffeine",
      "ashwagandha"
    ],
    "relatedTips": [
      "breathing-stress",
      "sleep-hygiene",
      "caffeine-cutoff",
      "zone2-cardio",
      "mindfulness-journal",
      "social-connection"
    ],
    "diagnostics": [
      "Thang đo sàng lọc GAD-7 (0–21 điểm): 5–9 nhẹ, 10–14 trung bình, ≥15 lo âu nặng — giúp theo dõi diễn tiến khách quan.",
      "Xét nghiệm loại trừ nguyên nhân thực thể gây triệu chứng giống lo âu: TSH/FT4 (loại trừ cường giáp), công thức máu (thiếu máu), đường huyết và điện tâm đồ (nếu có hồi hộp đánh trống ngực)."
    ],
    "myths": [
      {
        "myth": "Lo âu chỉ là do yếu đuối tinh thần, cố gắng 'nghĩ tích cực lên' là tự hết.",
        "fact": "Rối loạn lo âu lan tỏa có cơ sở sinh học thần kinh rõ ràng; trị liệu tâm lý CBT và/hoặc thuốc chuẩn giúp tái cân bằng hệ thần kinh hiệu quả cao."
      },
      {
        "myth": "Uống thuốc điều trị lo âu (nhóm SSRI/SNRI) sẽ gây nghiện và phải lệ thuộc cả đời.",
        "fact": "Các thuốc nền SSRI/SNRI KHÔNG gây nghiện (khác với thuốc an thần cắt cơn benzodiazepine); lộ trình điều trị thường kéo dài 6–12 tháng rồi giảm liều từ từ dưới giám sát bác sĩ."
      }
    ],
    "doctorQuestions": [
      "Tôi có cần làm xét nghiệm tuyến giáp hay tim mạch để loại trừ nguyên nhân thực thể không?",
      "Tôi nên bắt đầu bằng trị liệu tâm lý CBT, thuốc hay phối hợp cả hai?",
      "Nếu dùng thuốc nền SSRI, mất bao lâu (thường 2–6 tuần) thuốc mới phát huy tác dụng rõ?"
    ],
    "relatedDrugs": ["drug-ssri-snri", "drug-sedatives-hypnotics"],
    "homeMonitoring": "Tự chấm thang điểm GAD-7 mỗi 2–4 tuần để theo dõi đáp ứng với trị liệu tâm lý (CBT) hoặc thuốc, kết hợp ghi nhật ký giờ ngủ và yếu tố kích hoạt lo âu.",
    "doDont": {
      "do": [
        "Thực hành thở dài sinh lý (Physiological Sigh), vận động hiếu khí đều đặn và tuân thủ trị liệu CBT hoặc thuốc SSRI theo bác sĩ",
        "Cắt giảm Caffeine và giữ giờ thức dậy cố định"
      ],
      "dont": [
        "Không tự ý dùng rượu bia hay thuốc an thần (Benzodiazepine) kéo dài để 'dập' cơn lo âu",
        "Không tự ý ngưng đột ngột thuốc SSRI/SNRI khi mới thấy dễ chịu"
      ]
    }
  },
  {
    "id": "insomnia",
    "name": "Mất ngủ mạn tính",
    "enName": "Chronic Insomnia Disorder",
    "icd": "ICD-11: 7A00",
    "system": "Thần kinh – Giấc ngủ",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Khoảng 10% người trưởng thành toàn cầu đáp ứng tiêu chuẩn rối loạn mất ngủ mạn tính, và 20–30% gặp triệu chứng mất ngủ từng đợt (AASM / NIH).",
      "vietnam": "Khảo sát tại các phòng khám thần kinh và tâm thần ở Việt Nam ghi nhận khoảng 15–20% người trưởng thành gặp vấn đề giấc ngủ kéo dài, phổ biến hơn ở người lớn tuổi và nhân viên văn phòng dùng thiết bị điện tử khuya.",
      "riskGroups": "Người làm việc theo ca kíp, người lớn tuổi, người mắc rối loạn lo âu/trầm cảm, đau mạn tính, GERD hoặc dùng thiết bị phát sáng mạnh trước khi ngủ."
    },
    "pathogenesis": "Tình trạng tăng kích thích sinh lý và nhận thức (hyperarousal) về đêm kết hợp lệch pha nhịp sinh học (ức chế tiết melatonin nội sinh) và hình thành phản xạ lo âu gắn liền với chiếc giường.",
    "nonModifiable": [
      "Tuổi cao (cấu trúc giấc ngủ sâu tự nhiên giảm dần theo tuổi).",
      "Thay đổi nội tiết (tiền mãn kinh, thai kỳ)."
    ],
    "modifiable": [
      "Giờ đi ngủ và thức dậy thất thường, ngủ bù quá lâu vào cuối tuần.",
      "Uống cà phê/trà đặc sau 14 giờ, uống rượu bia buổi tối (phá vỡ giấc ngủ REM).",
      "Tiếp xúc ánh sáng xanh mạnh sát giờ ngủ và nằm trằn trọc trên giường quá lâu."
    ],
    "symptoms": [
      "Khó đi vào giấc (>30 phút), thức giấc nhiều lần giữa đêm hoặc dậy quá sớm không ngủ lại được, xảy ra ≥3 đêm/tuần trong ≥3 tháng.",
      "Mệt mỏi ban ngày, giảm trí nhớ/tập trung, dễ cáu gắt dù có đủ cơ hội để ngủ."
    ],
    "redFlags": [
      "Ngáy to kèm cơn ngưng thở, thở hổn hển ban đêm và buồn ngủ gục bất thường ban ngày (nghi ngờ hội chứng ngưng thở khi ngủ tắc nghẽn OSA — cần đo đa ký giấc ngủ).",
      "Buồn ngủ quá mức gây nguy cơ tai nạn khi lái xe, hoặc kèm trầm cảm nặng/ý nghĩ tự hại."
    ],
    "management": [
      "Liệu pháp nhận thức hành vi cho mất ngủ (CBT-I: kiểm soát kích thích, cố định giờ thức dậy, giới hạn thời gian nằm trằn trọc) là điều trị đầu tay ưu tiên hơn thuốc ngủ (Mức A — AASM/ACP).",
      "Phơi sáng tự nhiên 15–30 phút trong 1 giờ đầu sau khi thức dậy và ngưng caffeine tối thiểu 8–10 giờ trước giờ ngủ (Mức A).",
      "Không tự ý dùng thuốc ngủ nhóm benzodiazepine kéo dài; Melatonin liều thấp (0,5–3 mg) chủ yếu hữu ích khi lệch múi giờ hoặc lệch pha nhịp sinh học (Mức B)."
    ],
    "sources": "AASM Clinical Practice Guideline for Chronic Insomnia (2021); ACP Guideline (2016); NIH NHLBI (2024).",
    "relatedNutrients": ["magnesium","melatonin","l-theanine","caffeine","vitamin-d3","ashwagandha","glycine","ginseng-reishi","green-tea-egcg"],
    "relatedTips": [
      "morning-sunlight",
      "sleep-hygiene",
      "caffeine-cutoff",
      "meal-timing-sleep",
      "mindfulness-journal"
    ],
    "diagnostics": [
      "Nhật ký giấc ngủ 2 tuần và thang đo mức độ mất ngủ ISI (Insomnia Severity Index).",
      "Đo đa ký giấc ngủ (Polysomnography): Chỉ định khi nghi ngờ hội chứng ngưng thở khi ngủ tắc nghẽn (OSA), hội chứng chân không yên hoặc rối loạn hành vi giấc ngủ REM.",
      "Xét nghiệm bổ trợ khi nghi ngờ nguyên nhân thứ phát: Ferritin (thiếu sắt gây hội chứng chân không yên), TSH tuyến giáp."
    ],
    "myths": [
      {
        "myth": "Uống một ly rượu vang hoặc bia trước khi ngủ giúp ngủ ngon và sâu hơn.",
        "fact": "Rượu giúp buồn ngủ nhanh lúc đầu nhưng khi chuyển hóa sau 3–4 giờ sẽ phá vỡ giấc ngủ REM, gây tỉnh giấc nửa đêm, ngáy to hơn và mệt rũ buổi sáng."
      },
      {
        "myth": "Ai cũng bắt buộc phải ngủ đúng 8 tiếng không thiếu phút nào mới là khỏe mạnh.",
        "fact": "Nhu cầu ngủ bình thường ở người trưởng thành dao động từ 7–9 giờ; ám ảnh đếm từng phút ngủ trên đồng hồ thông minh lại làm tăng kích thích lo âu (orthosomnia)."
      }
    ],
    "doctorQuestions": [
      "Triệu chứng của tôi có dấu hiệu gợi ý ngưng thở khi ngủ hay hội chứng chân không yên không?",
      "Tôi có thể áp dụng lộ trình CBT-I (liệu pháp nhận thức hành vi cho mất ngủ) như thế nào?",
      "Thuốc hỗ trợ ngủ tôi đang cân nhắc có nguy cơ lệ thuộc hoặc ảnh hưởng trí nhớ ban ngày không?"
    ],
    "relatedDrugs": ["drug-ssri-snri", "drug-tea-coffee-tannin", "drug-alcohol-meds", "drug-sedatives-hypnotics"],
    "homeMonitoring": "Ghi nhật ký giấc ngủ trong 2 tuần (giờ lên giường, giờ ngủ thực tế, số lần thức giấc, giờ thức dậy) để tính hiệu suất giấc ngủ theo chuẩn CBT-I.",
    "doDont": {
      "do": [
        "Cố định một giờ thức dậy duy nhất tất cả các ngày, phơi sáng tự nhiên buổi sáng và áp dụng quy tắc rời giường sau 20 phút nếu không ngủ được",
        "Ngưng Caffeine ít nhất 8–10 giờ trước khi đi ngủ"
      ],
      "dont": [
        "Không nằm trằn trọc trên giường nhìn đồng hồ hoặc lướt điện thoại hàng giờ",
        "Không tự mua thuốc ngủ an thần kê đơn hoặc uống rượu để dễ vào giấc"
      ]
    }
  },
  {
    "id": "migraine",
    "name": "Đau nửa đầu (Migraine)",
    "enName": "Migraine",
    "icd": "ICD-11: 8A80",
    "system": "Thần kinh – Giấc ngủ",
    "prevalenceLevel": "Phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Ảnh hưởng khoảng 14–15% dân số toàn cầu (~1,1 tỷ người; GBD/WHO), phổ biến nhất trong độ tuổi lao động 20–50 và cao gấp 2–3 lần ở nữ giới so với nam giới.",
      "vietnam": "Là nguyên nhân đau đầu nguyên phát thường gặp hàng đầu tại các phòng khám thần kinh ở Việt Nam, ảnh hưởng khoảng 10–14% người trưởng thành nhưng thường bị nhầm lẫn với thiếu máu não hoặc viêm xoang.",
      "riskGroups": "Nữ giới tuổi sinh sản (liên quan dao động estrogen), người có cha mẹ mắc migraine, người thường xuyên thiếu ngủ, bỏ bữa hoặc chịu căng thẳng cao."
    },
    "pathogenesis": "Rối loạn thần kinh mạch máu phức tạp liên quan đến hoạt hóa hệ thống thần kinh sinh ba – mạch máu (trigeminovascular) và giải phóng peptide CGRP gây giãn mạch màng não và viêm thần kinh vô khuẩn.",
    "nonModifiable": [
      "Yếu tố di truyền mạnh.",
      "Giới tính nữ và dao động hormone estrogen theo chu kỳ kinh nguyệt."
    ],
    "modifiable": [
      "Bỏ bữa, mất nước, rối loạn giờ ngủ (thiếu ngủ hoặc ngủ bù quá giấc).",
      "Căng thẳng đột ngột (hoặc giai đoạn thả lỏng sau stress), ánh sáng chói, tiếng ồn lớn.",
      "Lạm dụng thuốc giảm đau (>10–15 ngày/tháng) gây đau đầu do lạm dụng thuốc."
    ],
    "symptoms": [
      "Đau đầu kiểu mạch đập (thường một bên), mức độ vừa đến nặng, kéo dài 4–72 giờ, tăng khi vận động nhẹ.",
      "Kèm buồn nôn/nôn, sợ ánh sáng (photophobia) và sợ tiếng ồn (phonophobia).",
      "Khoảng 25–30% có tiền triệu (aura) 15–60 phút trước cơn: thấy vệt sáng ngoằn ngoèo, điểm mù thoáng qua hoặc tê nhẹ tay/mặt."
    ],
    "redFlags": [
      "Đau đầu dữ dội đột ngột đạt đỉnh trong vài giây như sét đánh (nghi ngờ xuất huyết dưới nhện — gọi 115 ngay).",
      "Đau đầu kèm sốt cao, cứng cổ, lú lẫn, yếu liệt chi, nói khó hoặc nhìn đôi.",
      "Đau đầu kiểu mới hoàn toàn khởi phát sau 50 tuổi hoặc sau chấn thương đầu."
    ],
    "management": [
      "Ghi nhật ký cơn đau để nhận diện yếu tố kích phát; duy trì giờ ăn, giờ ngủ và lượng nước ổn định hằng ngày (Mức A — AHS).",
      "Điều trị cắt cơn sớm ngay khi bắt đầu đau theo chỉ định bác sĩ; tránh dùng thuốc giảm đau quá 2 ngày/tuần để phòng đau đầu tái hồi.",
      "Bổ sung Magie (400–600 mg/ngày dạng hấp thu tốt), Vitamin B2 hoặc CoQ10 có bằng chứng hỗ trợ dự phòng giảm tần suất cơn ở một số người (Mức B — AAN)."
    ],
    "sources": "WHO Fact Sheet: Headache Disorders (2024); American Headache Society Consensus (AHS, 2024); AAN Guidelines (2021).",
    "relatedNutrients": ["magnesium","coq10","water-electrolytes","caffeine","vitamin-b2","ginkgo-biloba"],
    "relatedTips": [
      "sleep-hygiene",
      "hydration-habit",
      "breathing-stress"
    ],
    "diagnostics": [
      "Chẩn đoán lâm sàng theo tiêu chuẩn Hội Đau đầu Quốc tế (ICHD-3) dựa trên đặc điểm cơn đau và nhật ký đau đầu.",
      "Chụp MRI hoặc CT sọ não: Không cần thiết ở cơn migraine điển hình ổn định lâu năm, nhưng bắt buộc nếu có dấu hiệu báo động đỏ (đau sét đánh, khởi phát sau 50 tuổi, dấu hiệu thần kinh khu trú)."
    ],
    "myths": [
      {
        "myth": "Đau nửa đầu là do 'thiếu máu lên não' nên chỉ cần uống hoạt huyết dưỡng não là khỏi.",
        "fact": "Migraine là bệnh lý thần kinh mạch máu nguyên phát liên quan peptide CGRP, không phải thiếu máu não; tự uống hoạt huyết không cắt được cơn đau thực sự."
      },
      {
        "myth": "Cứ đau đầu là uống thuốc giảm đau nhiều ngày liên tiếp cho dứt hẳn.",
        "fact": "Dùng thuốc giảm đau thông thường ≥15 ngày/tháng hoặc triptan/thuốc phối hợp chứa caffeine ≥10 ngày/tháng sẽ gây 'đau đầu do lạm dụng thuốc' khiến cơn đau chuyển thành hằng ngày."
      }
    ],
    "doctorQuestions": [
      "Thuốc cắt cơn đặc hiệu (như nhóm Triptan) có phù hợp để tôi dùng ngay khi mới chớm đau không?",
      "Tần suất cơn đau của tôi (≥4 ngày/tháng) đã cần cân nhắc thuốc dự phòng hằng ngày chưa?",
      "Tôi có nên dùng bổ sung Magie hay Vitamin B2 phối hợp dự phòng không?"
    ],
    "relatedDrugs": ["drug-nsaids", "drug-paracetamol-otc", "drug-cocs", "drug-antiepileptics"],
    "homeMonitoring": "Ghi nhật ký cơn đau nửa đầu (tần suất ngày đau/tháng, yếu tố khởi phát như thiếu ngủ/chu kỳ kinh, thuốc đã uống) — nếu đau ≥4 ngày/tháng nên trao đổi bác sĩ về thuốc dự phòng.",
    "doDont": {
      "do": [
        "Uống thuốc cắt cơn sớm ngay khi cơn đau vừa chớm và nghỉ trong phòng tối yên tĩnh",
        "Giữ nhịp sinh học ăn – ngủ – uống nước đều đặn hằng ngày"
      ],
      "dont": [
        "Không lạm dụng thuốc giảm đau cắt cơn quá 10–15 ngày/tháng (gây đau đầu do lạm dụng thuốc)",
        "Phụ nữ bị Migraine có tiền triệu (aura) không dùng thuốc tránh thai chứa Estrogen mà chưa hỏi bác sĩ"
      ]
    }
  },
  {
    "id": "acne",
    "name": "Mụn trứng cá",
    "enName": "Acne Vulgaris",
    "icd": "ICD-11: ED80",
    "system": "Da liễu & Huyết học",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Ảnh hưởng khoảng 9,4% dân số toàn cầu mọi lứa tuổi và tới ~85% thanh thiếu niên/người trẻ 12–24 tuổi (GBD / AAD).",
      "vietnam": "Rất phổ biến ở học sinh, sinh viên và người trưởng thành trẻ dưới 35 tuổi tại Việt Nam, đặc biệt nặng hơn trong điều kiện khí hậu nóng ẩm và ô nhiễm bụi mịn.",
      "riskGroups": "Thanh thiếu niên dậy thì, phụ nữ có hội chứng buồng trứng đa nang (PCOS), người có tiền sử gia đình mụn nặng, người dùng mỹ phẩm gây bít tắc hoặc kem trộn chứa corticoid."
    },
    "pathogenesis": "Bốn cơ chế chính: tăng tiết bã nhờn dưới tác động của androgen, sừng hóa bất thường cổ nang lông gây bít tắc, tăng sinh vi khuẩn Cutibacterium acnes và đáp ứng viêm tại nang lông tuyến bã.",
    "nonModifiable": [
      "Yếu tố di truyền quyết định độ nhạy của tuyến bã với hormone.",
      "Thay đổi nội tiết sinh lý tuổi dậy thì và chu kỳ kinh nguyệt."
    ],
    "modifiable": [
      "Chế độ ăn có chỉ số đường huyết cao (nhiều đường, bánh ngọt, nước ngọt) và tiêu thụ nhiều sữa tách béo/whey protein ở người nhạy cảm.",
      "Tự ý nặn mụn, rửa mặt quá mạnh/nhiều lần hoặc dùng kem trộn không rõ nguồn gốc chứa corticoid.",
      "Thiếu ngủ và căng thẳng làm tăng cortisol kích thích tuyến bã."
    ],
    "symptoms": [
      "Tổn thương không viêm: mụn đầu trắng (nhân đóng), mụn đầu đen (nhân mở).",
      "Tổn thương viêm: sẩn đỏ, mụn mủ, nặng hơn là mụn bọc/nang sâu dễ để lại sẹo lõm hoặc thâm sau viêm."
    ],
    "redFlags": [
      "Mụn bọc, mụn nang lan rộng, đau nhức nhiều hoặc có dấu hiệu hình thành sẹo lõm (cần khám bác sĩ da liễu sớm để tránh sẹo vĩnh viễn).",
      "Mụn bùng phát đột ngột kèm sốt, đau khớp (acne fulminans) hoặc kèm rậm lông, rối loạn kinh nguyệt ở nữ (cần tầm soát PCOS)."
    ],
    "management": [
      "Chăm sóc da tối giản: rửa mặt dịu nhẹ 2 lần/ngày (pH ~5,5), dùng dưỡng ẩm không gây bít tắc (non-comedogenic) và kem chống nắng phổ rộng (Mức A — AAD 2024).",
      "Các hoạt chất bôi chuẩn thực chứng gồm Benzoyl Peroxide, Retinoid bôi (Adapalene) và Salicylic Acid; dùng kiên trì 8–12 tuần để đánh giá hiệu quả (Mức A).",
      "Giảm thực phẩm có tải lượng đường huyết cao (trà sữa, đồ ngọt); tuyệt đối tránh sản phẩm lột tẩy hay kem trộn chứa corticoid."
    ],
    "sources": "American Academy of Dermatology (AAD) Acne Guidelines (2024); NHS; Cochrane Reviews.",
    "relatedNutrients": [
      "zinc",
      "omega3",
      "vitamin-a",
      "complex-carbs",
      "vitamin-b5"
    ],
    "relatedTips": [
      "fiber-first",
      "sleep-hygiene",
      "sun-protection"
    ],
    "diagnostics": [
      "Đánh giá lâm sàng mức độ mụn (nhẹ, trung bình, nặng/nang cục) và nguy cơ sẹo bởi bác sĩ da liễu.",
      "Xét nghiệm nội tiết (Testosterone tự do, DHEA-S, LH/FSH, siêu âm buồng trứng): Chỉ định ở nữ giới có mụn nặng vùng quai hàm kèm kinh nguyệt thưa/rậm lông để tầm soát PCOS."
    ],
    "myths": [
      {
        "myth": "Mụn trứng cá là do 'nóng gan', chỉ cần uống trà giải độc gan và bôi kem đánh răng lên nốt mụn.",
        "fact": "Mụn xuất phát từ bít tắc nang lông, bã nhờn, vi khuẩn C. acnes và viêm tại chỗ — không phải do nóng gan. Kem đánh răng gây kích ứng và bỏng rát hàng rào da."
      },
      {
        "myth": "Rửa mặt càng nhiều lần bằng sữa rửa mặt tẩy mạnh thì càng hết nhờn và hết mụn.",
        "fact": "Rửa mặt quá 2 lần/ngày hoặc chà xát mạnh phá hủy hàng rào lipid bảo vệ da, làm da kích ứng, tăng viêm và kích thích tiết bã nhờn bù trừ."
      }
    ],
    "doctorQuestions": [
      "Mức độ mụn của tôi nên dùng thuốc bôi chuẩn (Adapalene/Benzoyl Peroxide) hay cần phối hợp thuốc uống?",
      "Tôi nên xử lý tình trạng đẩy mụn/khô bong da trong 4 tuần đầu dùng Retinoid như thế nào?",
      "Phác đồ hiện tại cần duy trì tối thiểu mấy tháng để ngăn mụn tái phát và phòng sẹo lõm?"
    ],
    "relatedDrugs": [
      "drug-quinolone-tetra"
    ],
    "homeMonitoring": "Chụp ảnh so sánh cùng góc ánh sáng mỗi 4–6 tuần (phác đồ chuẩn thường cần 8–12 tuần mới thấy rõ hiệu quả tối đa) và theo dõi mức độ khô kích ứng da.",
    "doDont": {
      "do": [
        "Rửa mặt dịu nhẹ 2 lần/ngày, dùng sản phẩm không gây bít tắc (non-comedogenic) và kiên trì thuốc bôi thực chứng (Retinoid/Benzoyl Peroxide)",
        "Thoa kem chống nắng phổ rộng mỗi sáng khi đang dùng Retinoid/AHA"
      ],
      "dont": [
        "Không tự nặn mụn viêm sâu (gây sẹo rỗ và thâm kéo dài)",
        "Không bôi kem trộn chứa Corticoid làm lặn mụn cấp tốc gây mụn bùng phát nặng và teo da"
      ]
    }
  },
  {
    "id": "iron-deficiency-anemia",
    "name": "Thiếu máu thiếu sắt",
    "enName": "Iron Deficiency Anemia",
    "icd": "ICD-11: 3A00",
    "system": "Da liễu & Huyết học",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Thiếu máu ảnh hưởng khoảng 24,3% dân số toàn cầu mọi lứa tuổi (GBD 2021/WHO), trong đó thiếu sắt là nguyên nhân hàng đầu, đặc biệt ở phụ nữ tuổi sinh sản (~30%).",
      "vietnam": "Theo Tổng điều tra Dinh dưỡng Quốc gia 2019–2020 và các khảo sát của Viện Dinh dưỡng, tỷ lệ thiếu máu ở phụ nữ có thai và phụ nữ tuổi sinh sản tại Việt Nam vẫn ở mức 25–29%, cao hơn ở vùng nông thôn và miền núi.",
      "riskGroups": "Phụ nữ tuổi sinh sản (đặc biệt khi rong kinh), phụ nữ mang thai, trẻ em đang lớn, người ăn chay trường không bổ sung hợp lý, người có bệnh lý xuất huyết tiêu hóa mạn tính hoặc nhiễm H. pylori."
    },
    "pathogenesis": "Khi dự trữ sắt (ferritin) cạn kiệt, tủy xương không đủ nguyên liệu tổng hợp hemoglobin để vận chuyển oxy trong hồng cầu, dẫn đến hồng cầu nhỏ, nhược sắc và thiếu oxy mô.",
    "nonModifiable": [
      "Nhu cầu sắt tăng sinh lý trong thai kỳ, cho con bú và chu kỳ kinh nguyệt.",
      "Một số bệnh lý di truyền hoặc kém hấp thu ruột (như bệnh Celiac)."
    ],
    "modifiable": [
      "Khẩu phần ăn ít sắt heme (thịt đỏ, gan, hải sản) hoặc uống trà/cà phê ngay sát bữa ăn làm cản trở hấp thu sắt.",
      "Nhiễm giun móc hoặc viêm loét dạ dày gây mất máu rỉ rả không được điều trị.",
      "Chế độ ăn kiêng cực đoan kéo dài."
    ],
    "symptoms": [
      "Mệt mỏi kéo dài, giảm sức bền khi gắng sức, chóng mặt khi đứng lên đột ngột.",
      "Da xanh xao, niêm mạc mắt nhợt nhạt, tay chân lạnh, móng tay dễ gãy, rụng tóc nhiều.",
      "Khó tập trung, tim đập nhanh khi leo cầu thang."
    ],
    "redFlags": [
      "Khó thở ngay cả khi nghỉ ngơi, đau ngực, đánh trống ngực dữ dội hoặc ngất xỉu.",
      "Thiếu máu mới phát hiện ở nam giới trưởng thành hoặc phụ nữ sau mãn kinh (bắt buộc tầm soát nguồn mất máu đường tiêu hóa).",
      "Đi ngoài phân đen, tiểu ra máu hoặc rong kinh nặng ướt đẫm băng vệ sinh mỗi giờ."
    ],
    "management": [
      "Xác định nguyên nhân gốc và chẩn đoán xác nhận bằng xét nghiệm công thức máu + Ferritin huyết thanh trước khi uống sắt liều điều trị (Mức A — WHO).",
      "Kết hợp thực phẩm giàu sắt với nguồn Vitamin C (ổi, cam, ớt chuông) để tăng hấp thu sắt thực vật gấp 2–3 lần; uống trà/cà phê cách bữa ăn tối thiểu 1–2 giờ (Mức A).",
      "Nếu cần uống viên sắt, phác đồ uống cách ngày (alternate-day dosing) được chứng minh tăng tỷ lệ hấp thu và giảm táo bón/buồn nôn (Mức A)."
    ],
    "sources": "WHO Guideline on Haemoglobin Cutoffs to Define Anaemia in Individuals and Populations (2024); Tổng điều tra Dinh dưỡng Quốc gia Việt Nam & Viện Dinh dưỡng Quốc gia (2026); NIH ODS Iron Fact Sheet.",
    "relatedNutrients": ["iron","vitamin-c","vitamin-b9","vitamin-b12","vitamin-b6","vitamin-b2","copper","green-tea-egcg"],
    "relatedTips": ["iron-absorption-pair","periodic-screening","screening-18-39","first-aid-syncope"],
    "diagnostics": ["Công thức máu toàn phần (CBC): Theo **WHO 2024**, ngưỡng Hemoglobin chẩn đoán thiếu máu là: nam <130 g/L, nữ không mang thai <120 g/L; **trẻ 6–23 tháng <105 g/L**, trẻ 24–59 tháng <110 g/L, trẻ 5–11 tuổi <115 g/L; **phụ nữ mang thai chia theo tam cá nguyệt: quý 1 & quý 3 <110 g/L, quý 2 <105 g/L** (ghi chú song song: nhiều tài liệu cũ và thực hành tại VN vẫn quen dùng mốc chung <110 g/L cho trẻ 6–59 tháng và cả thai kỳ). MCV và MCH giảm (hồng cầu nhỏ, nhược sắc).","Ferritin huyết thanh: Chỉ số nhạy nhất phản ánh dự trữ sắt (<30 ng/mL ở người lớn hoặc <12–15 ng/mL ở trẻ nhỏ gợi ý thiếu sắt; cần đọc kèm CRP vì khi đang viêm cấp Ferritin có thể tăng giả tạo).","Tìm nguyên nhân mất máu nền: Xét nghiệm phân tìm máu ẩn, H. pylori hoặc nội soi tiêu hóa ở nam giới và phụ nữ sau mãn kinh; tầm soát giun sán và Thalassemia ở trẻ em Việt Nam."],
    "myths": [
      {
        "myth": "Thấy chóng mặt, mệt mỏi là mua ngay viên sắt uống mà không cần xét nghiệm máu.",
        "fact": "Thalassemia (tan máu bẩm sinh, rất phổ biến ở Việt Nam) cũng có hồng cầu nhỏ giống hệt thiếu sắt nhưng lại bị ứ sắt; uống thêm sắt ở người Thalassemia gây ngộ độc sắt nặng cho gan và tim."
      },
      {
        "myth": "Chỉ cần uống sắt 2–3 tuần thấy đỡ mệt là có thể ngưng ngay.",
        "fact": "Hemoglobin thường hồi phục sau 4–8 tuần, nhưng cần tiếp tục uống thêm 2–3 tháng sau đó (theo chỉ định bác sĩ) để lấp đầy kho dự trữ Ferritin."
      }
    ],
    "doctorQuestions": [
      "Kết quả công thức máu và Ferritin của tôi đã loại trừ bệnh tan máu bẩm sinh (Thalassemia) chưa?",
      "Nguyên nhân gốc gây thiếu sắt của tôi là do khẩu phần, kinh nguyệt hay cần tầm soát đường tiêu hóa?",
      "Tôi có thể uống sắt cách ngày (thứ 2-4-6) để giảm táo bón và tăng hấp thu không?"
    ],
    "relatedDrugs": ["drug-ppi","drug-nsaids","drug-tea-coffee-tannin"],
    "homeMonitoring": "Xét nghiệm lại công thức máu (Hemoglobin) sau 4 tuần uống sắt và kiểm tra Ferritin sau 3 tháng điều trị để đảm bảo đã lấp đầy kho dự trữ sắt.",
    "doDont": {
      "do": [
        "Uống viên sắt cùng Vitamin C (hoặc cách ngày nếu hay táo bón/buồn nôn) và tách trà/cà phê/sữa khỏi bữa ăn giàu sắt ít nhất 1–2 giờ",
        "Tìm và điều trị tận gốc nguyên nhân mất sắt (rong kinh, xuất huyết tiêu hóa, H. pylori)"
      ],
      "dont": [
        "Không tự ý uống viên sắt liều cao kéo dài khi chưa xét nghiệm xác nhận thiếu sắt (nguy cơ quá tải sắt)",
        "Không tự ngưng sắt ngay khi vừa hết chóng mặt mà chưa đủ thời gian bù dự trữ Ferritin"
      ]
    }
  },
  {
    "id": "hypothyroidism",
    "name": "Suy giáp",
    "enName": "Hypothyroidism",
    "icd": "ICD-11: 5A00",
    "system": "Nội tiết – Tuyến giáp",
    "prevalenceLevel": "Phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Tỷ lệ suy giáp lâm sàng toàn cầu khoảng 0,5–2% dân số trưởng thành và suy giáp dưới lâm sàng 4–10%, cao gấp 5–8 lần ở nữ giới so với nam giới (ATA / NIH).",
      "vietnam": "Gặp phổ biến ở phụ nữ 30–60 tuổi tại các phòng khám nội tiết; nguyên nhân hàng đầu tại khu vực đủ i-ốt là viêm tuyến giáp tự miễn Hashimoto, trong khi vùng núi cao vẫn còn gặp do thiếu i-ốt.",
      "riskGroups": "Phụ nữ sau sinh, người trên 50 tuổi, người có tiền sử gia đình bệnh tuyến giáp tự miễn, đái tháo đường type 1, từng phẫu thuật tuyến giáp hoặc xạ trị vùng cổ."
    },
    "pathogenesis": "Tuyến giáp không sản xuất đủ hormone T4 và T3 (chủ yếu do kháng thể tự miễn tấn công nhu mô tuyến giáp trong bệnh Hashimoto hoặc thiếu i-ốt), làm chậm tốc độ chuyển hóa cơ bản ở hầu hết các cơ quan.",
    "nonModifiable": [
      "Giới tính nữ và tuổi tác tăng dần.",
      "Yếu tố di truyền bệnh lý tự miễn tuyến giáp."
    ],
    "modifiable": [
      "Thiếu hụt hoặc dư thừa i-ốt cực đoan kéo dài.",
      "Một số thuốc ảnh hưởng tuyến giáp (amiodarone, lithium) không được theo dõi TSH định kỳ."
    ],
    "symptoms": [
      "Mệt mỏi kéo dài, buồn ngủ, sợ lạnh hơn người xung quanh, tăng cân nhẹ khó giải thích.",
      "Da khô, rụng tóc, táo bón, chậm nhịp tim, giảm trí nhớ/tập trung, rối loạn kinh nguyệt hoặc rong kinh."
    ],
    "redFlags": [
      "Lơ mơ, hạ thân nhiệt (<35°C), thở chậm, nhịp tim rất chậm hoặc phù toàn thân nặng (nghi ngờ hôn mê phù niêm — cấp cứu 115 ngay).",
      "Phụ nữ đang mang thai phát hiện suy giáp chưa điều chỉnh liều (nguy cơ ảnh hưởng phát triển thần kinh thai nhi — cần khám nội tiết sớm)."
    ],
    "management": [
      "Điều trị thay thế bằng Levothyroxine đường uống hằng ngày theo chỉ định bác sĩ nội tiết là chuẩn vàng (Mức A — ATA).",
      "Uống Levothyroxine lúc bụng đói buổi sáng với nước lọc, cách bữa sáng 30–60 phút và cách viên Sắt, Canxi, cà phê tối thiểu 4 giờ để đảm bảo hấp thu ổn định (Mức A).",
      "Theo dõi TSH sau mỗi 6–8 tuần khi chỉnh liều, sau đó kiểm tra định kỳ mỗi 6–12 tháng khi đã ổn định."
    ],
    "diagnostics": [
      "TSH huyết thanh: Xét nghiệm sàng lọc đầu tay nhạy nhất (tăng cao >4,0–4,5 mIU/L trong suy giáp nguyên phát).",
      "FT4 (Free T4): Giảm thấp trong suy giáp rõ; bình thường trong suy giáp dưới lâm sàng.",
      "Kháng thể Anti-TPO: Dương tính xác nhận nguyên nhân viêm tuyến giáp tự miễn Hashimoto."
    ],
    "myths": [
      {
        "myth": "Bị suy giáp phải ăn thật nhiều rong biển và uống viên tảo biển giàu i-ốt để kích thích tuyến giáp.",
        "fact": "Nếu nguyên nhân là Hashimoto, nạp i-ốt liều cao từ rong biển có thể làm nặng thêm phản ứng viêm tự miễn và suy giáp."
      },
      {
        "myth": "Uống Levothyroxine thấy hết mệt là có thể tự ngưng thuốc.",
        "fact": "Suy giáp mạn tính do Hashimoto hoặc sau cắt tuyến giáp thường cần bổ sung hormone suốt đời; ngưng thuốc sẽ làm triệu chứng quay lại và tăng mỡ máu/nguy cơ tim mạch."
      }
    ],
    "doctorQuestions": [
      "Nguyên nhân suy giáp của tôi có phải do tự miễn Hashimoto không và tôi có cần xét nghiệm Anti-TPO?",
      "Ngưỡng TSH mục tiêu cho độ tuổi (hoặc kế hoạch mang thai) của tôi là bao nhiêu?",
      "Các thực phẩm bổ sung Sắt/Canxi tôi đang dùng cần uống cách Levothyroxine mấy giờ?"
    ],
    "sources": "American Thyroid Association (ATA) Guidelines (2014–2024); NICE NG145 (2023); NHS (2024).",
    "relatedNutrients": [
      "iodine",
      "selenium",
      "iron",
      "vitamin-d3",
      "calcium",
      "vitamin-b7"
    ],
    "relatedTips": ["periodic-screening","sleep-hygiene","smart-lab-prep-fasting"],
    "relatedDrugs": [
      "drug-levothyroxine",
      "drug-tea-coffee-tannin"
    ],
    "homeMonitoring": "Xét nghiệm lại TSH (và FT4) sau 6–8 tuần mỗi khi bắt đầu hoặc thay đổi liều Levothyroxine; khi đã ổn định, kiểm tra định kỳ mỗi 6–12 tháng.",
    "doDont": {
      "do": [
        "Uống Levothyroxine lúc bụng đói buổi sáng với nước lọc, cách bữa ăn sáng 30–60 phút và cách viên Sắt/Canxi/Magie ít nhất 4 giờ",
        "Giữ cố định một hãng thuốc và báo bác sĩ ngay khi có thai (nhu cầu thuốc thường tăng 25–30% trong thai kỳ)"
      ],
      "dont": [
        "Không uống Levothyroxine cùng cà phê, sữa hoặc đậu nành",
        "Không uống viên Biotin liều cao trong vòng 48–72 giờ trước ngày xét nghiệm TSH/FT4"
      ]
    }
  },
  {
    "id": "hyperthyroidism",
    "name": "Cường giáp & Bệnh Basedow",
    "enName": "Hyperthyroidism & Graves' Disease",
    "icd": "ICD-11: 5A02",
    "system": "Nội tiết – Tuyến giáp",
    "prevalenceLevel": "Phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Tỷ lệ cường giáp khoảng 0,2–1,3% dân số toàn cầu ở vùng đủ i-ốt, trong đó bệnh Basedow (Graves) chiếm 60–80% tổng số ca (ATA / WHO).",
      "vietnam": "Bệnh Basedow gặp rất thường xuyên tại các khoa nội tiết ở Việt Nam, chủ yếu ở phụ nữ trẻ và trung niên 20–50 tuổi (tỷ lệ nữ/nam khoảng 5:1 đến 8:1).",
      "riskGroups": "Phụ nữ 20–50 tuổi, người có tiền sử gia đình bệnh tuyến giáp tự miễn, người hút thuốc lá (tăng mạnh nguy cơ lồi mắt Basedow), giai đoạn sau sinh."
    },
    "pathogenesis": "Trong bệnh Basedow, cơ thể tạo tự kháng thể TRAb kích thích liên tục thụ thể TSH trên tuyến giáp, khiến tuyến giáp tiết dư thừa hormone T3/T4 làm tăng chuyển hóa quá mức toàn thân.",
    "nonModifiable": [
      "Di truyền và giới tính nữ.",
      "Tiền sử bệnh tự miễn khác."
    ],
    "modifiable": [
      "Hút thuốc lá (làm nặng thêm gấp nhiều lần bệnh lý mắt Basedow và giảm đáp ứng điều trị).",
      "Nạp lượng lớn i-ốt đột ngột (thuốc cản quang, thực phẩm chức năng giàu i-ốt, rong biển)."
    ],
    "symptoms": [
      "Hồi hộp, tim đập nhanh (>100 lần/phút ngay cả khi nghỉ), run tay biên độ nhỏ, đổ mồ hôi nhiều, sợ nóng.",
      "Sụt cân nhanh dù ăn ngon miệng, đi ngoài nhiều lần trong ngày, bồn chồn khó ngủ, yếu cơ đùi.",
      "Bướu cổ lan tỏa vùng trước cổ; ở bệnh Basedow có thể kèm mắt lồi, cộm mắt hoặc nhìn đôi."
    ],
    "redFlags": [
      "Sốt cao (>39°C), tim đập rất nhanh (>140 lần/phút) hoặc loạn nhịp, vật vã, mê sảng, nôn mửa (nghi ngờ cơn bão giáp — cấp cứu 115 ngay lập tức).",
      "Đang uống thuốc kháng giáp (Methimazole/PTU) đột ngột sốt cao kèm đau họng nặng (nguy cơ giảm bạch cầu hạt — ngưng thuốc và xét nghiệm công thức máu cấp cứu ngay)."
    ],
    "management": [
      "Điều trị đặc hiệu theo bác sĩ chuyên khoa Nội tiết bằng 1 trong 3 phương pháp chuẩn: thuốc kháng giáp tổng hợp (12–18 tháng), i-ốt phóng xạ (I-131) hoặc phẫu thuật (Mức A — ATA).",
      "Ngưng hút thuốc lá tuyệt đối (đặc biệt để bảo vệ thị lực trong bệnh mắt Basedow) và hạn chế thực phẩm quá giàu i-ốt như rong biển/tảo bẹ trong giai đoạn đang cường giáp (Mức A).",
      "Tránh caffeine đậm và vận động gắng sức quá mức cho đến khi nhịp tim và hormone giáp ổn định; đảm bảo đủ Canxi và Vitamin D3 vì cường giáp kéo dài gây mất xương."
    ],
    "diagnostics": [
      "TSH huyết thanh: Bị ức chế rất thấp (<0,1 mIU/L), kèm tăng FT4 và/hoặc FT3.",
      "Kháng thể TRAb (TSH Receptor Antibody): Dương tính xác định bệnh Basedow.",
      "Siêu âm Doppler tuyến giáp (tăng sinh mạch máu lan tỏa) và xạ hình tuyến giáp khi cần phân biệt nhân độc tuyến giáp với viêm giáp bán cấp."
    ],
    "myths": [
      {
        "myth": "Ăn rau họ cải (bắp cải, bông cải) chữa khỏi được bệnh cường giáp mà không cần uống thuốc.",
        "fact": "Chất goitrogen trong rau họ cải quá yếu để kiểm soát cường giáp lâm sàng; trì hoãn điều trị chuẩn có thể gây rung nhĩ, suy tim và loãng xương nặng."
      },
      {
        "myth": "Bệnh cường giáp và bướu cổ đơn thuần đều cần ăn thật nhiều muối i-ốt và hải sản.",
        "fact": "Ngược lại với bướu cổ thiếu i-ốt, người đang bị cường giáp Basedow cần tránh nạp thừa i-ốt từ rong biển và viên uống bổ sung."
      }
    ],
    "doctorQuestions": [
      "Giữa thuốc kháng giáp uống, i-ốt phóng xạ và phẫu thuật, phương án nào tối ưu nhất cho tôi?",
      "Tôi cần xét nghiệm công thức máu và men gan định kỳ bao lâu khi đang uống thuốc kháng giáp?",
      "Nếu tôi có biểu hiện cộm mắt hoặc mờ mắt, tôi có cần khám thêm chuyên khoa mắt không?"
    ],
    "sources": "ATA Guidelines for Diagnosis and Management of Hyperthyroidism (2016); NICE NG145 (2023); Mayo Clinic (2024).",
    "relatedNutrients": [
      "iodine",
      "calcium",
      "vitamin-d3",
      "selenium",
      "caffeine",
      "vitamin-b7",
      "ashwagandha"
    ],
    "relatedTips": ["caffeine-cutoff","periodic-screening","smart-lab-prep-fasting"],
    "relatedDrugs": ["drug-ccb-betablocker", "drug-antithyroid"],
    "homeMonitoring": "Theo dõi nhịp tim nghỉ buổi sáng, cân nặng và xét nghiệm FT4/TSH mỗi 4–6 tuần trong giai đoạn đầu dùng thuốc kháng giáp; kiểm tra công thức máu ngay nếu có sốt đau họng.",
    "doDont": {
      "do": [
        "Tuân thủ đúng liều thuốc kháng giáp (Methimazole/PTU) và thuốc chẹn Beta bảo vệ nhịp tim theo bác sĩ nội tiết",
        "Hạn chế thực phẩm cực giàu I-ốt (rong biển, tảo bẹ khô) và ngừng hút thuốc lá (đặc biệt nếu có lồi mắt Basedow)"
      ],
      "dont": [
        "Không tự ý ngưng thuốc kháng giáp đột ngột (nguy cơ cơn bão giáp đe dọa tính mạng)",
        "Không bỏ qua triệu chứng sốt cao kèm đau họng khi đang uống thuốc kháng giáp (cần xét nghiệm bạch cầu hạt ngay)"
      ]
    }
  },
  {
    "id": "pcos",
    "name": "Hội chứng buồng trứng đa nang (PCOS)",
    "enName": "Polycystic Ovary Syndrome",
    "icd": "ICD-11: 5A80.1",
    "system": "Nội tiết – Tuyến giáp",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "WHO (2026) ước tính PCOS ảnh hưởng 10–13% phụ nữ trong độ tuổi sinh sản trên toàn cầu, nhưng tới ~70% trường hợp chưa được chẩn đoán chính thức.",
      "vietnam": "Là nguyên nhân nội tiết hàng đầu gây rối loạn kinh nguyệt và hiếm muộn do không rụng trứng ở phụ nữ trẻ 18–35 tuổi tại Việt Nam.",
      "riskGroups": "Phụ nữ có tiền sử gia đình (mẹ/chị em gái) mắc PCOS, người thừa cân/đề kháng insulin, người có tiền sử mụn trứng cá nặng kéo dài sau tuổi dậy thì."
    },
    "pathogenesis": "Rối loạn nội tiết – chuyển hóa phức tạp đặc trưng bởi đề kháng insulin tăng bù trừ (thúc đẩy buồng trứng tiết nhiều androgen) và mất cân bằng trục hạ đồi – tuyến yên – buồng trứng gây rối loạn phóng noãn.",
    "nonModifiable": [
      "Yếu tố di truyền đa gen rõ rệt.",
      "Môi trường nội tiết từ giai đoạn bào thai."
    ],
    "modifiable": [
      "Thừa cân, tích mỡ bụng làm nặng thêm tình trạng đề kháng insulin và cường androgen.",
      "Chế độ ăn nhiều đường tinh luyện, chỉ số đường huyết cao và lối sống ít vận động."
    ],
    "symptoms": [
      "Kinh nguyệt thưa (>35 ngày/chu kỳ), không đều hoặc vô kinh nhiều tháng.",
      "Dấu hiệu cường androgen: mụn trứng cá dai dẳng vùng hàm/lưng, rậm lông mặt/bụng, rụng tóc đỉnh đầu kiểu hói nam.",
      "Khó thụ thai, tăng cân vùng bụng và vết sạm da vùng gáy/nách (gai đen do đề kháng insulin)."
    ],
    "redFlags": [
      "Vô kinh kéo dài >3–4 tháng ở phụ nữ không mang thai (tăng nguy cơ tăng sản nội mạc tử cung — cần khám phụ khoa để bảo vệ nội mạc).",
      "Xuất huyết âm đạo bất thường ồ ạt, kéo dài hoặc đau bụng dưới dữ dội đột ngột."
    ],
    "management": [
      "Thay đổi lối sống (chế độ ăn chỉ số đường huyết thấp giàu chất xơ/đạm + tập kháng lực & cardio ≥150 phút/tuần) là nền tảng số 1; giảm 5–10% cân nặng ở người thừa cân giúp phục hồi chu kỳ rụng trứng rõ rệt (Mức A — International PCOS Guideline 2023).",
      "Tầm soát định kỳ đường huyết (OGTT/HbA1c) và bộ mỡ máu mỗi 1–3 năm do nguy cơ đái tháo đường type 2 tăng cao (Mức A).",
      "Tùy mục tiêu sinh con hay điều hòa kinh nguyệt, bác sĩ sẽ cân nhắc thuốc tránh thai phối hợp, Metformin hoặc thuốc kích thích rụng trứng chuẩn."
    ],
    "diagnostics": [
      "Tiêu chuẩn Rotterdam (cần ≥2/3 tiêu chí sau khi loại trừ bệnh lý khác): (1) Rối loạn phóng noãn/kinh thưa; (2) Cường androgen lâm sàng hoặc xét nghiệm máu (Testosterone tự do tăng); (3) Hình ảnh buồng trứng đa nang trên siêu âm phụ khoa.",
      "Xét nghiệm loại trừ: TSH, Prolactin, 17-OH Progesterone.",
      "Tầm soát chuyển hóa đi kèm: Nghiệm pháp dung nạp glucose (OGTT) hoặc HbA1c, bộ lipid máu."
    ],
    "myths": [
      {
        "myth": "Siêu âm thấy nhiều nang nhỏ ở buồng trứng là chắc chắn bị PCOS và sẽ vô sinh.",
        "fact": "Hình ảnh nhiều nang nhỏ có thể gặp bình thường ở phụ nữ trẻ dưới 25 tuổi; chẩn đoán PCOS cần đủ tiêu chuẩn Rotterdam, và đa số phụ nữ PCOS vẫn có thể mang thai khỏe mạnh khi điều trị đúng."
      },
      {
        "myth": "Phải cắt hoàn toàn tinh bột (Keto cực đoan) và sữa mới kiểm soát được PCOS.",
        "fact": "Hướng dẫn quốc tế 2023 khẳng định không có một chế độ kiêng khem cực đoan duy nhất nào vượt trội; chế độ ăn cân bằng giàu chất xơ, đạm nạc và tinh bột phức hợp dễ duy trì lâu dài mới hiệu quả nhất."
      }
    ],
    "doctorQuestions": [
      "Tôi đã đủ tiêu chuẩn chẩn đoán PCOS chưa hay cần làm thêm xét nghiệm loại trừ tuyến giáp/prolactin?",
      "Tôi có dấu hiệu đề kháng insulin cần làm nghiệm pháp dung nạp đường (OGTT) không?",
      "Nếu chưa có kế hoạch sinh con lúc này, làm sao bảo vệ lớp niêm mạc tử cung an toàn?"
    ],
    "sources": "WHO Fact Sheet: PCOS (2026); International Evidence-Based Guideline for PCOS (2023); NHS.",
    "relatedNutrients": [
      "fiber",
      "complex-carbs",
      "vitamin-d3",
      "omega3",
      "magnesium",
      "berberine",
      "inositol"
    ],
    "relatedTips": ["fiber-first","strength-training","post-meal-walk","screening-18-39","diet-diabetes-vn-plate"],
    "relatedDrugs": [
      "drug-metformin",
      "drug-cocs"
    ],
    "homeMonitoring": "Theo dõi chu kỳ kinh nguyệt hằng tháng, cân nặng/vòng eo và tầm soát đường huyết (75g OGTT/HbA1c), mỡ máu, huyết áp định kỳ mỗi 1–3 năm.",
    "doDont": {
      "do": [
        "Tập kháng lực kết hợp đi bộ để cải thiện trực tiếp độ nhạy insulin (giảm 5–10% cân nặng nếu thừa cân giúp phục hồi rụng trứng rõ rệt)",
        "Ưu tiên tinh bột chỉ số đường huyết thấp, đủ đạm và rau xanh"
      ],
      "dont": [
        "Không bỏ qua tình trạng mất kinh kéo dài >3 tháng mà không đi khám phụ khoa (tăng nguy cơ tăng sản nội mạc tử cung)",
        "Không tin các quảng cáo 'thải độc buồng trứng' không có cơ sở khoa học"
      ]
    }
  },
  {
    "id": "thyroid-nodule",
    "name": "Nhân tuyến giáp lành tính",
    "enName": "Benign Thyroid Nodule",
    "icd": "ICD-11: 5A01",
    "system": "Nội tiết – Tuyến giáp",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Siêu âm độ phân giải cao phát hiện nhân tuyến giáp ở 20–67% người trưởng thành trên toàn cầu, nhưng khoảng 90–95% là nhân lành tính (ATA / Endocrine Society).",
      "vietnam": "Phát hiện rất thường xuyên qua khám sức khỏe tổng quát tại Việt Nam, đặc biệt ở phụ nữ trên 35 tuổi, thường gây tâm lý lo âu quá mức dù đa số chỉ cần theo dõi định kỳ.",
      "riskGroups": "Nữ giới, người trên 40 tuổi, tiền sử thiếu i-ốt nhẹ trước đây, người từng chiếu xạ vùng đầu cổ thời thơ ấu hoặc tiền sử gia đình ung thư tuyến giáp."
    },
    "pathogenesis": "Sự tăng sinh khu trú của tế bào biểu mô tuyến giáp tạo thành khối đặc, nang dịch hoặc hỗn hợp; đại đa số phát triển chậm, không tiết hormone thừa và không chuyển hóa ác tính.",
    "nonModifiable": [
      "Tuổi tác và giới tính nữ.",
      "Tiền sử gia đình ung thư tuyến giáp thể nhú hoặc thể tủy."
    ],
    "modifiable": [
      "Tình trạng thiếu i-ốt kéo dài kích thích tăng sản tuyến giáp.",
      "Phơi nhiễm bức xạ ion hóa vùng cổ không cần thiết."
    ],
    "symptoms": [
      "Phần lớn hoàn toàn không triệu chứng, chỉ phát hiện tình cờ khi siêu âm cổ.",
      "Nhân kích thước lớn (>3–4 cm) có thể thấy khối phồng vùng trước cổ di động theo nhịp nuốt, cảm giác vướng nhẹ khi nuốt."
    ],
    "redFlags": [
      "Khối vùng cổ to lên nhanh trong vài tuần, mật độ cứng chắc, kém di động kèm nổi hạch cổ cứng.",
      "Khàn tiếng kéo dài >2–3 tuần, nuốt nghẹn rõ rệt hoặc khó thở khi nằm ngửa (cần khám chuyên khoa ung bướu/nội tiết ngay)."
    ],
    "management": [
      "Theo dõi chủ động bằng siêu âm định kỳ (mỗi 6–12–24 tháng tùy phân độ TIRADS) với nhân lành tính nhỏ không triệu chứng — KHÔNG tự ý phẫu thuật hoặc uống thuốc 'tiêu nhân' không kiểm chứng (Mức A — ATA).",
      "Chọc hút tế bào bằng kim nhỏ dưới hướng dẫn siêu âm (FNA) chỉ khi nhân đạt ngưỡng kích thước và đặc điểm TIRADS cần sinh thiết (Mức A).",
      "Duy trì lượng i-ốt vừa đủ qua muối i-ốt hằng ngày, tránh uống thực phẩm chức năng chứa liều i-ốt cao."
    ],
    "diagnostics": [
      "Siêu âm tuyến giáp phân loại ACR TI-RADS (TR1 đến TR5): Đánh giá cấu trúc, độ hồi âm, bờ nhân và vi vôi hóa để quyết định theo dõi hay chọc tế bào.",
      "Xét nghiệm TSH huyết thanh: Kiểm tra xem nhân có gây cường giáp (nhân nóng) hay không.",
      "Chọc hút tế bào kim nhỏ (FNA) phân loại Bethesda (I–VI): Tiêu chuẩn xác định lành tính hay nghi ngờ ác tính."
    ],
    "myths": [
      {
        "myth": "Phát hiện nhân tuyến giáp TIRADS 3 hoặc 4 nghĩa là chắc chắn bị ung thư và phải mổ ngay.",
        "fact": "TIRADS 3 có nguy cơ ác tính rất thấp (<5%), ngay cả TIRADS 4 đa số kết quả sinh thiết FNA vẫn là lành tính. Chỉ định mổ hay theo dõi phụ thuộc kết quả tế bào học Bethesda và kích thước."
      },
      {
        "myth": "Uống nấm lim xanh, xạ đen hoặc thuốc nam giúp làm tan biến nhân tuyến giáp.",
        "fact": "Chưa có bằng chứng lâm sàng nào cho thấy thảo dược làm tiêu nhân tuyến giáp; nhiều sản phẩm không rõ nguồn gốc còn gây tăng men gan."
      }
    ],
    "doctorQuestions": [
      "Nhân tuyến giáp của tôi thuộc phân độ TIRADS mấy và đã đạt ngưỡng kích thước cần chọc FNA chưa?",
      "Nếu lành tính, tôi cần siêu âm theo dõi lại sau 1 năm hay 2 năm?",
      "Tôi có cần làm xét nghiệm TSH để kiểm tra chức năng tuyến giáp đi kèm không?"
    ],
    "sources": "ACR TI-RADS Guidelines (2017); American Thyroid Association (ATA, 2015); ETA Guidelines (2023).",
    "relatedNutrients": [
      "iodine",
      "selenium"
    ],
    "relatedTips": [
      "periodic-screening"
    ],
    "relatedDrugs": ["drug-levothyroxine"],
    "homeMonitoring": "Siêu âm tuyến giáp đánh giá lại kích thước và phân độ TIRADS định kỳ mỗi 6–12–24 tháng theo lịch bác sĩ nội tiết.",
    "doDont": {
      "do": [
        "Lưu giữ đầy đủ phiếu siêu âm cũ và kết quả chọc hút tế bào (FNA) để bác sĩ so sánh chính xác tốc độ phát triển của nhân",
        "Đi khám ngay nếu thấy khối cổ to nhanh, khàn tiếng kéo dài hoặc nuốt vướng"
      ],
      "dont": [
        "Không tự ý uống i-ốt liều cao hay đắp lá/thuốc nam lên vùng cổ để 'tiêu bướu'",
        "Không hoảng loạn đòi mổ khi nhân lành tính (TIRADS thấp/FNA Bethesda II) chỉ cần theo dõi định kỳ"
      ]
    }
  },
  {
    "id": "kidney-stones",
    "name": "Sỏi thận (Sỏi tiết niệu)",
    "enName": "Nephrolithiasis (Kidney Stones)",
    "icd": "ICD-11: GB70",
    "system": "Thận – Tiết niệu",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Tỷ lệ mắc tích lũy trong đời khoảng 8–12% ở nam và 5–7% ở nữ toàn cầu, với tỷ lệ tái phát tới 35–50% trong vòng 5–10 năm nếu không dự phòng (AUA / EAU).",
      "vietnam": "Việt Nam nằm trong 'vành đai sỏi' vùng khí hậu nhiệt đới nóng ẩm; sỏi tiết niệu chiếm tới 40–50% các bệnh lý ngoại tiết niệu tại bệnh viện, đặc biệt phổ biến ở nam giới 30–55 tuổi.",
      "riskGroups": "Người uống ít nước, làm việc môi trường nóng mất mồ hôi nhiều, ăn mặn, người bị gout, đái tháo đường, béo phì hoặc có tiền sử gia đình bị sỏi thận."
    },
    "pathogenesis": "Khi nước tiểu cô đặc vượt ngưỡng bão hòa, các tinh thể khoáng chất (chủ yếu Canxi Oxalat ~80%, tiếp đến Acid Uric ~10%, Canxi Photphat) kết tụ và lớn dần thành sỏi tại đài bể thận.",
    "nonModifiable": [
      "Di truyền và bất thường giải phẫu đường tiết niệu.",
      "Giới tính nam và tiền sử từng có cơn đau quặn thận."
    ],
    "modifiable": [
      "Uống không đủ nước (lượng nước tiểu <2 lít/ngày là yếu tố nguy cơ mạnh nhất).",
      "Ăn quá mặn (natri cao làm thận tăng thải canxi vào nước tiểu) và ăn nhiều đạm động vật.",
      "Uống viên Canxi hoặc Vitamin C liều cao kéo dài không cần thiết; uống nhiều nước ngọt có đường/fructose."
    ],
    "symptoms": [
      "Sỏi nhỏ trong thận thường không gây triệu chứng, phát hiện tình cờ qua siêu âm.",
      "Khi sỏi rơi xuống niệu quản gây cơn đau quặn thận: đau dữ dội vùng hông lưng lan xuống bụng dưới và bẹn, kèm buồn nôn, tiểu buốt hoặc tiểu máu."
    ],
    "redFlags": [
      "Đau quặn thận kèm sốt cao, rét run (sỏi tắc nghẽn gây nhiễm khuẩn huyết đường niệu — cấp cứu 115 / ngoại tiết niệu khẩn cấp).",
      "Vô niệu (không đi tiểu được) hoặc đau dữ dội không đáp ứng thuốc giảm đau thông thường, nôn ói liên tục không uống được nước."
    ],
    "management": [
      "Uống đủ nước để tạo ≥2,0–2,5 lít nước tiểu trong/vàng nhạt mỗi ngày giúp giảm tới 50–60% nguy cơ tái phát sỏi (Mức A — AUA/EAU).",
      "Giảm muối xuống <5g/ngày và giảm đạm động vật dư thừa; tăng nước chanh/cam tự nhiên giàu Citrate (chất ức chế kết tinh sỏi) (Mức A).",
      "KHÔNG kiêng canxi từ thực phẩm: duy trì 1.000–1.200 mg Canxi/ngày từ bữa ăn giúp gắn oxalat ngay tại ruột và giảm sỏi thận (Mức A)."
    ],
    "diagnostics": [
      "Siêu âm hệ tiết niệu: An toàn, không nhiễm xạ, là bước đầu phát hiện sỏi thận và mức độ ứ nước thận.",
      "Chụp CT hệ tiết niệu không cản quang liều thấp: Chuẩn vàng xác định chính xác kích thước, vị trí và độ cứng (Hounsfield) của sỏi.",
      "Tổng phân tích nước tiểu (tìm hồng cầu, bạch cầu, pH, tinh thể) và phân tích thành phần viên sỏi (nếu tiểu ra được) để phòng tái phát trúng đích."
    ],
    "myths": [
      {
        "myth": "Bị sỏi thận canxi thì phải kiêng tuyệt đối sữa, đậu phụ và thực phẩm giàu canxi.",
        "fact": "Kiêng canxi từ thực phẩm lại làm TĂNG nguy cơ sỏi thận vì oxalat tự do trong ruột không có canxi gắn giữ sẽ hấp thu ồ ạt vào máu rồi thải qua thận. Chỉ cần thận trọng với viên uống bổ sung canxi liều cao."
      },
      {
        "myth": "Uống bia nhiều giúp lợi tiểu đẩy sỏi ra ngoài.",
        "fact": "Bia chứa nhiều purin và gây mất nước bù trừ sau đó, làm tăng acid uric niệu và dễ hình thành sỏi nặng hơn."
      }
    ],
    "doctorQuestions": [
      "Kích thước và vị trí sỏi hiện tại có khả năng tự đào thải bằng thuốc tống sỏi không hay cần tán sỏi?",
      "Thận của tôi hiện có bị giãn ứ nước hay ảnh hưởng chức năng lọc (eGFR) không?",
      "Tôi cần điều chỉnh chế độ ăn cụ thể theo loại sỏi canxi oxalat hay sỏi acid uric?"
    ],
    "sources": "AUA Guideline on Medical Management of Kidney Stones (2019); EAU Urolithiasis Guidelines (2024); NIH NIDDK (2024).",
    "relatedNutrients": ["water-electrolytes","calcium","vitamin-c","potassium","cranberry","potassium-citrate","sodium"],
    "relatedTips": ["hydration-habit","dash-sodium","pelvic-floor-urinary-hygiene","kidney-stone-prevention-diet","diet-gout-purine-vn"],
    "relatedDrugs": ["drug-gout-meds","drug-diuretics"],
    "homeMonitoring": "Theo dõi màu nước tiểu hằng ngày (mục tiêu luôn vàng rơm nhạt, lượng nước tiểu ≥2–2,5 lít/ngày); siêu âm thận định kỳ 6–12 tháng theo hẹn bác sĩ tiết niệu.",
    "doDont": {
      "do": [
        "Uống đủ nước rải đều cả ngày, thêm nước chanh tươi pha loãng không đường và giảm muối xuống <5 g/ngày",
        "Giữ đủ Canxi từ thực phẩm tự nhiên trong bữa ăn để gắn kết Oxalat tại ruột"
      ],
      "dont": [
        "Không kiêng hoàn toàn thực phẩm giàu Canxi (làm tăng hấp thu Oxalat khiến sỏi tái phát nhanh hơn)",
        "Không uống Vitamin C bổ sung liều cao (>1.000 mg/ngày) ở người hay bị sỏi Canxi Oxalat"
      ]
    }
  },
  {
    "id": "uti",
    "name": "Nhiễm khuẩn đường tiết niệu (UTI)",
    "enName": "Urinary Tract Infection",
    "icd": "ICD-11: GC08",
    "system": "Thận – Tiết niệu",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Ước tính 50–60% phụ nữ sẽ trải qua ít nhất một đợt nhiễm khuẩn tiết niệu trong đời, trong đó khoảng 25–30% bị tái phát trong vòng 6 tháng (NIH NIDDK / EAU).",
      "vietnam": "Là nhiễm khuẩn cộng đồng rất thường gặp ở phụ nữ độ tuổi sinh sản, phụ nữ mang thai, phụ nữ sau mãn kinh và người lớn tuổi có bệnh nền đái tháo đường hoặc phì đại tiền liệt tuyến.",
      "riskGroups": "Nữ giới (niệu đạo ngắn), phụ nữ mang thai, phụ nữ sau mãn kinh (giảm estrogen niêm mạc), người đái tháo đường, người bị sỏi tiết niệu hoặc nhịn tiểu thường xuyên."
    },
    "pathogenesis": "Khoảng 75–85% ca viêm bàng quang cấp do vi khuẩn đường ruột Escherichia coli (E. coli) di chuyển ngược dòng từ vùng tầng sinh môn lên niệu đạo và bám dính vào niêm mạc bàng quang gây viêm.",
    "nonModifiable": [
      "Cấu trúc giải phẫu niệu đạo nữ ngắn và gần hậu môn.",
      "Thay đổi hệ vi sinh âm đạo sau mãn kinh."
    ],
    "modifiable": [
      "Uống ít nước, thói quen nhịn tiểu kéo dài.",
      "Vệ sinh vùng kín sai chiều (từ sau ra trước) hoặc thụt rửa âm đạo sâu làm mất lợi khuẩn.",
      "Kiểm soát đường huyết kém ở người đái tháo đường."
    ],
    "symptoms": [
      "Tiểu buốt, tiểu rát nóng, tiểu lắt nhắt nhiều lần nhưng mỗi lần ít.",
      "Cảm giác mót tiểu gấp, đau tức vùng bụng dưới (trên xương mu), nước tiểu đục hoặc có mùi nồng, đôi khi hồng nhẹ."
    ],
    "redFlags": [
      "Sốt cao (>38,5°C), ớn lạnh, đau tức vùng hông lưng một bên, buồn nôn/nôn (dấu hiệu nhiễm trùng đã lan lên thận — viêm bể thận cấp, cần đi khám cấp cứu ngay).",
      "Triệu chứng tiểu buốt ở phụ nữ đang mang thai hoặc nam giới (luôn được xếp nhóm cần khám bác sĩ sớm, không tự mua thuốc)."
    ],
    "management": [
      "Điều trị bằng kháng sinh ngắn ngày phù hợp (như Nitrofurantoin, Fosfomycin) đúng liều và đủ ngày theo kê đơn của bác sĩ; không tự ý uống kháng sinh thừa từ đợt trước vì tỷ lệ E. coli kháng thuốc tại Việt Nam cao (Mức A — IDSA/EAU).",
      "Uống thêm 1,5 lít nước mỗi ngày được chứng minh qua RCT giúp giảm gần 50% tỷ lệ tái phát UTI ở phụ nữ hay uống ít nước (Mức A).",
      "Vệ sinh từ trước ra sau, không nhịn tiểu, đi tiểu sớm sau quan hệ tình dục; phụ nữ sau mãn kinh bị tái phát nhiều lần có thể tham khảo estrogen bôi tại chỗ từ bác sĩ phụ khoa (Mức A)."
    ],
    "diagnostics": [
      "Tổng phân tích nước tiểu (Dipstick / soi cặn): Phát hiện bạch cầu niệu (Leukocyte esterase), Nitrite dương tính và hồng cầu niệu.",
      "Cấy nước tiểu giữa dòng làm kháng sinh đồ: Bắt buộc ở phụ nữ mang thai, nam giới, UTI tái phát hoặc nghi ngờ viêm bể thận."
    ],
    "myths": [
      {
        "myth": "Uống nước rau mã đề, râu ngô thật nhiều là tự khỏi nhiễm khuẩn tiết niệu mà không cần khám.",
        "fact": "Nước thảo mộc chỉ có tác dụng lợi tiểu hỗ trợ, KHÔNG diệt được vi khuẩn E. coli; trì hoãn kháng sinh khi có viêm bàng quang rõ có thể khiến vi khuẩn lan ngược lên gây viêm thận cấp."
      },
      {
        "myth": "Uống kháng sinh 1–2 ngày thấy hết tiểu buốt là có thể dừng ngay cho đỡ hại người.",
        "fact": "Ngưng kháng sinh dở dang khiến vi khuẩn sống sót phát triển cơ chế kháng thuốc và làm bệnh tái phát nhanh hơn."
      }
    ],
    "doctorQuestions": [
      "Trường hợp của tôi có cần cấy nước tiểu làm kháng sinh đồ trước khi dùng kháng sinh không?",
      "Nếu tôi bị tái phát ≥3 lần/năm, những biện pháp dự phòng không kháng sinh nào phù hợp với tôi?",
      "Sau khi uống hết đơn thuốc, tôi có cần xét nghiệm lại nước tiểu không?"
    ],
    "sources": "EAU Guidelines on Urological Infections (2024); NIH NIDDK; NHS; Cochrane Reviews.",
    "relatedNutrients": ["water-electrolytes","vitamin-c","probiotics","cranberry","d-mannose"],
    "relatedTips": [
      "hydration-habit",
      "hand-hygiene-vaccine",
      "pelvic-floor-urinary-hygiene"
    ],
    "relatedDrugs": [
      "drug-quinolone-tetra",
      "drug-sulfonylurea-sglt2i"
    ],
    "homeMonitoring": "Theo dõi triệu chứng tiểu buốt, tiểu rắt và thân nhiệt trong 48 giờ sau khởi trị kháng sinh; tái khám ngay nếu không giảm hoặc xuất hiện sốt/đau hông lưng.",
    "doDont": {
      "do": [
        "Uống đủ nước, không nhịn tiểu, vệ sinh từ trước ra sau và đi tiểu sau quan hệ tình dục",
        "Hoàn thành đủ ngày đơn kháng sinh bác sĩ kê cho đợt viêm bàng quang cấp"
      ],
      "dont": [
        "Không tự mua kháng sinh cũ uống lại nhiều lần khi tái phát mà không cấy nước tiểu",
        "Không dùng D-Mannose hay nước nam việt quất để thay thế kháng sinh khi đang nhiễm trùng cấp"
      ]
    }
  },
  {
    "id": "ckd",
    "name": "Bệnh thận mạn giai đoạn sớm (CKD)",
    "enName": "Chronic Kidney Disease (Early Stages)",
    "icd": "ICD-11: GB61",
    "system": "Thận – Tiết niệu",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Ước tính gần 850 triệu người trên toàn cầu mắc bệnh thận mạn (>10% dân số thế giới; KDIGO / ISN, 2024–2025).",
      "vietnam": "Ước tính khoảng 8,7 triệu người trưởng thành tại Việt Nam sống chung với bệnh thận mạn (khoảng 12,8% dân số trưởng thành), trong đó trên 90% người ở giai đoạn sớm (G1–G3) chưa biết mình mắc bệnh.",
      "riskGroups": "Người mắc đái tháo đường, tăng huyết áp, bệnh tim mạch, người trên 60 tuổi, người lạm dụng thuốc giảm đau NSAIDs hoặc thảo dược không rõ nguồn gốc, người béo phì."
    },
    "pathogenesis": "Tổn thương cấu trúc hoặc suy giảm dần mức lọc cầu thận (eGFR <60 mL/phút/1,73m²) hoặc có đạm niệu (Albumin/Creatinine ≥30 mg/g) kéo dài ≥3 tháng; tăng huyết áp và đường huyết cao làm xơ hóa dần các đơn vị lọc nephron không hồi phục.",
    "nonModifiable": [
      "Tuổi cao (chức năng lọc giảm sinh lý sau 40 tuổi).",
      "Tiền sử gia đình có bệnh thận đa nang hoặc suy thận mạn."
    ],
    "modifiable": [
      "Tăng huyết áp và đái tháo đường không được kiểm soát chặt.",
      "Lạm dụng thuốc giảm đau kháng viêm NSAIDs (ibuprofen, diclofenac, meloxicam) và thuốc nam/thực phẩm chức năng không rõ thành phần chứa kim loại nặng hoặc acid aristolochic.",
      "Ăn quá mặn, hút thuốc lá và béo phì."
    ],
    "symptoms": [
      "Giai đoạn sớm (G1–G3a) gần như KHÔNG có bất kỳ triệu chứng nào.",
      "Dấu hiệu gợi ý muộn hơn: nước tiểu có nhiều bọt lâu tan (đạm niệu), phù nhẹ mi mắt buổi sáng hoặc cổ chân buổi chiều, tiểu đêm nhiều lần, mệt mỏi, tăng huyết áp khó kiểm soát."
    ],
    "redFlags": [
      "Lượng nước tiểu giảm đột ngột (<400 mL/ngày), phù tăng nhanh, khó thở khi nằm phẳng.",
      "Buồn nôn kéo dài, lơ mơ, co giật hoặc đau ngực (nguy cơ tăng kali máu nặng hoặc hội chứng ure huyết cao — cấp cứu 115 ngay)."
    ],
    "management": [
      "Kiểm soát chặt huyết áp (thường mục tiêu <120–130/80 mmHg theo KDIGO 2024) và đường huyết (HbA1c <7%); các nhóm thuốc bảo vệ thận chuẩn (ACEi/ARB, thuốc ức chế SGLT2) làm chậm tiến triển suy thận cực mạnh (Mức A — KDIGO 2024).",
      "Giảm muối <5g/ngày, ngừng hút thuốc, tránh tuyệt đối tự ý dùng thuốc giảm đau NSAIDs và thuốc nam không rõ nguồn gốc (Mức A).",
      "Không tự ý uống thực phẩm bổ sung Kali, Magie, Phốt pho hay bột đạm liều cao khi eGFR <60 mà chưa hỏi bác sĩ chuyên khoa thận."
    ],
    "diagnostics": [
      "Xét nghiệm Creatinine máu tính độ lọc cầu thận ước tính (eGFR theo CKD-EPI 2021, khuyến cáo kết hợp Cystatin C [eGFRcr-cys] theo KDIGO 2024 khi Creatinine đơn thuần dễ sai lệch): Bình thường ≥90; bệnh thận mạn khi <60 mL/phút/1,73m² kéo dài ≥3 tháng. Các trụ cột bảo vệ thận gồm RASi, thuốc ức chế SGLT2 (mở rộng đến eGFR ≥20 theo KDIGO 2024) và Finerenone ở nhóm có chỉ định.",
      "Tỷ số Albumin/Creatinine nước tiểu một mẫu (uACR): Phát hiện tổn thương thận sớm ngay cả khi eGFR vẫn bình thường (<30 mg/g bình thường; 30–300 mg/g tăng vừa; >300 mg/g tăng nặng).",
      "Siêu âm thận và tổng phân tích nước tiểu."
    ],
    "myths": [
      {
        "myth": "Không bị đau lưng vùng thắt lưng nghĩa là thận vẫn hoàn toàn khỏe mạnh.",
        "fact": "Đa số cơn đau thắt lưng là do cơ xương khớp; ngược lại, bệnh thận mạn tiến triển âm thầm cho tới khi mất >70–80% chức năng mà không hề gây đau lưng."
      },
      {
        "myth": "Uống các bài thuốc nam 'bổ thận, lọc thận' giúp phục hồi thận suy về bình thường.",
        "fact": "Nhiều trường hợp nhập viện chạy thận cấp tại Việt Nam xuất phát từ ngộ độc thảo dược không kiểm soát chứa acid aristolochic hoặc kim loại nặng. Bảo vệ thận hiệu quả nhất là kiểm soát huyết áp, đường huyết và thuốc chuẩn KDIGO."
      }
    ],
    "doctorQuestions": [
      "Chỉ số eGFR và đạm niệu uACR hiện tại của tôi tương ứng giai đoạn CKD nào?",
      "Trong các thuốc và thực phẩm bổ sung tôi đang uống hằng ngày, loại nào cần ngưng hoặc giảm liều để bảo vệ thận?",
      "Tôi có cần điều chỉnh lượng đạm và kali trong khẩu phần ăn ở giai đoạn này chưa?"
    ],
    "sources": "KDIGO Clinical Practice Guideline for CKD (2024); Hướng dẫn chẩn đoán và điều trị Bệnh thận mạn – Bộ Y tế Việt Nam (2024); NIH NIDDK (2024).",
    "relatedNutrients": ["water-electrolytes","potassium","protein","magnesium","vitamin-d3","phosphorus","whey-soy-protein","potassium-citrate","cordyceps","molybdenum","sodium"],
    "relatedTips": ["dash-sodium","periodic-screening","screening-40-49","screening-65-plus","home-bp-protocol","nutrition-label-sodium-sugar","supplement-safety-audit","polypharmacy-brown-bag-review","smart-lab-prep-fasting","diet-ckd-stages"],
    "relatedDrugs": [
      "drug-acei-arb",
      "drug-nsaids",
      "drug-diuretics",
      "drug-doacs",
      "drug-gout-meds",
      "drug-sulfonylurea-sglt2i",
      "drug-herbal-tcm",
      "drug-hbv-antivirals"
    ],
    "homeMonitoring": "Theo dõi huyết áp tại nhà hằng tuần, xét nghiệm eGFR (CKD-EPI 2021), đạm niệu uACR và điện giải đồ (Kali) định kỳ mỗi 3–6 tháng theo phân tầng KDIGO.",
    "doDont": {
      "do": [
        "Kiểm soát chặt huyết áp, đường huyết và tuân thủ thuốc bảo vệ thận (ACEi/ARB, SGLT2i) theo bác sĩ",
        "Giảm muối ăn <5 g/ngày và báo tình trạng suy thận trước khi chụp CT có thuốc cản quang"
      ],
      "dont": [
        "Tuyệt đối không tự mua thuốc giảm đau NSAIDs (Ibuprofen, Diclofenac, Meloxicam) hoặc thuốc nam/thực phẩm chức năng không rõ thành phần",
        "Không tự uống viên bổ sung Kali hay muối thay thế KCl khi chưa kiểm tra Kali máu"
      ]
    }
  },
  {
    "id": "bph",
    "name": "Tăng sản lành tính tuyến tiền liệt (BPH)",
    "enName": "Benign Prostatic Hyperplasia",
    "icd": "ICD-11: GA90",
    "system": "Thận – Tiết niệu",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Tỷ lệ mô học tăng rõ theo tuổi: khoảng 50% nam giới ở độ tuổi 51–60 và tới 70–80% nam giới trên 70 tuổi có tăng sản lành tính tuyến tiền liệt (NIH NIDDK / GBD 2021).",
      "vietnam": "Là nguyên nhân hàng đầu gây rối loạn tiểu tiện đường dưới (LUTS) ở nam giới trên 50 tuổi tại Việt Nam, ảnh hưởng nặng đến chất lượng giấc ngủ do tiểu đêm.",
      "riskGroups": "Nam giới ≥50 tuổi, tiền sử gia đình có BPH, người thừa cân/hội chứng chuyển hóa, đái tháo đường type 2 và ít vận động."
    },
    "pathogenesis": "Sự tăng sinh lành tính tế bào mô đệm và biểu mô vùng chuyển tiếp tuyến tiền liệt dưới ảnh hưởng của hormone dihydrotestosterone (DHT) theo tuổi, làm chèn ép niệu đạo và cản trở dòng chảy nước tiểu từ bàng quang.",
    "nonModifiable": [
      "Tuổi cao (yếu tố nguy cơ lớn nhất).",
      "Di truyền và hoạt động bình thường của nội tiết tố nam."
    ],
    "modifiable": [
      "Béo phì bụng, hội chứng chuyển hóa và ít vận động.",
      "Uống nhiều nước, trà, cà phê hoặc rượu bia vào buổi tối gây nặng thêm triệu chứng tiểu đêm.",
      "Thuốc cảm cúm chứa chất thông mũi (pseudoephedrine) hoặc kháng histamin thế hệ 1 có thể kích hoạt bí tiểu cấp."
    ],
    "symptoms": [
      "Nhóm tắc nghẽn: tiểu khó, phải rặn, tia nước tiểu yếu/ngắt quãng, nhỏ giọt cuối bãi, cảm giác tiểu chưa hết.",
      "Nhóm kích thích: tiểu nhiều lần ban ngày, tiểu đêm ≥2 lần/đêm, mót tiểu gấp khó nhịn."
    ],
    "redFlags": [
      "Bí tiểu cấp hoàn toàn kèm căng tức dữ dội vùng bụng dưới (cần thông tiểu cấp cứu ngay).",
      "Tiểu ra máu đỏ tươi, sốt rét run (nhiễm khuẩn tiết niệu), hoặc xét nghiệm chức năng thận giảm do nước tiểu ứ ngược lên thận."
    ],
    "management": [
      "Theo dõi chủ động + điều chỉnh hành vi cho mức độ nhẹ: hạn chế uống nước/cà phê/rượu 2–3 giờ trước khi ngủ, áp dụng kỹ thuật đi tiểu hai lần (double voiding) và tránh táo bón (Mức A — AUA/EAU).",
      "Điều trị nội khoa chuẩn (thuốc chẹn alpha giãn cổ bàng quang hoặc thuốc ức chế 5-alpha-reductase thu nhỏ tuyến) rất hiệu quả cho mức độ trung bình–nặng (Mức A).",
      "Thận trọng khi mua thuốc cảm cúm không kê đơn (tránh thành phần co mạch gây bí tiểu)."
    ],
    "diagnostics": [
      "Bảng điểm triệu chứng tuyến tiền liệt quốc tế IPSS (0–35 điểm): 0–7 nhẹ, 8–19 trung bình, 20–35 nặng.",
      "Siêu âm hệ tiết niệu đo thể tích tuyến tiền liệt và lượng nước tiểu tồn dư sau khi đi tiểu (PVR).",
      "Xét nghiệm PSA máu (tầm soát phân biệt ung thư tuyến tiền liệt sau khi thảo luận với bác sĩ) và tổng phân tích nước tiểu."
    ],
    "myths": [
      {
        "myth": "Phì đại tuyến tiền liệt lành tính để lâu sẽ biến thành ung thư tuyến tiền liệt.",
        "fact": "BPH và ung thư tuyến tiền liệt là hai bệnh lý khác nhau xuất phát ở hai vùng giải phẫu khác nhau; BPH KHÔNG biến thành ung thư, dù cả hai có thể cùng xuất hiện ở người lớn tuổi."
      },
      {
        "myth": "Uống thực phẩm chức năng chiết xuất cây cọ lùn (Saw Palmetto) có thể thay thế thuốc kê đơn.",
        "fact": "Tổng quan Cochrane chất lượng cao cho thấy Saw Palmetto không hiệu quả hơn giả dược trong việc cải thiện triệu chứng tiểu tiện hay thu nhỏ tuyến tiền liệt."
      }
    ],
    "doctorQuestions": [
      "Điểm IPSS và lượng nước tiểu tồn dư sau tiểu của tôi đã cần dùng thuốc chưa hay chỉ cần điều chỉnh lối sống?",
      "Tôi có nên xét nghiệm PSA định kỳ để tầm soát ung thư tuyến tiền liệt không?",
      "Thuốc điều trị hiện tại có gây hạ huyết áp tư thế (chóng mặt khi đứng dậy) hay ảnh hưởng sinh lý không?"
    ],
    "sources": "AUA Guideline on Management of BPH (2023); EAU Guidelines; Cochrane Review on Saw Palmetto; NIH NIDDK.",
    "relatedNutrients": [
      "water-electrolytes",
      "caffeine",
      "zinc",
      "fiber"
    ],
    "relatedTips": [
      "caffeine-cutoff",
      "periodic-screening",
      "screening-50-64",
      "pelvic-floor-urinary-hygiene"
    ],
    "relatedDrugs": ["drug-diuretics"],
    "homeMonitoring": "Tự chấm điểm triệu chứng tuyến tiền liệt quốc tế (IPSS) mỗi 6–12 tháng và ghi nhận số lần tiểu đêm để đánh giá hiệu quả điều trị.",
    "doDont": {
      "do": [
        "Hạn chế uống nước, trà, cà phê và rượu bia trong vòng 2–3 giờ trước khi đi ngủ",
        "Áp dụng kỹ thuật tiểu hai thì (đi tiểu xong chờ vài giây rồi đi tiếp cho hết bàng quang)"
      ],
      "dont": [
        "Không tự ý mua thuốc cảm cúm chứa chất kháng histamine thế hệ 1 hoặc chất co mạch (dễ gây bí tiểu cấp)",
        "Không nhịn tiểu quá lâu hoặc tự ngưng thuốc chẹn alpha mà không hỏi bác sĩ"
      ]
    }
  },
  {
    "id": "dengue",
    "name": "Sốt xuất huyết Dengue",
    "enName": "Dengue Fever",
    "icd": "ICD-11: 1D2Z",
    "system": "Truyền nhiễm phổ biến",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "WHO ước tính 100–400 triệu ca nhiễm virus Dengue mỗi năm trên toàn cầu, tập trung chủ yếu ở vùng nhiệt đới và cận nhiệt đới châu Á – Mỹ Latinh.",
      "vietnam": "Lưu hành quanh năm và bùng phát mạnh từ tháng 6 đến tháng 11 (đạt 100.000–180.000+ ca/năm trong các năm dịch lớn theo WHO/Bộ Y tế Việt Nam); tỷ lệ tử vong được kiểm soát thấp (<1/1.000 ca) nhờ phát hiện sớm dấu hiệu cảnh báo.",
      "riskGroups": "Trẻ em, người trẻ sống ở vùng có muỗi vằn Aedes aegypti, đặc biệt người từng mắc sốt xuất huyết lần 1 (nhiễm lần 2 với type huyết thanh khác có nguy cơ diễn tiến nặng cao hơn)."
    },
    "pathogenesis": "Virus Dengue (4 type DEN-1 đến DEN-4) truyền qua vết đốt của muỗi vằn Aedes aegypti. Nguy hiểm nhất xảy ra vào giai đoạn nguy hiểm (ngày thứ 3–7) khi người bệnh bắt đầu hạ sốt: hiện tượng tăng tính thấm thành mạch gây thoát huyết tương, cô đặc máu, hạ tiểu cầu và nguy cơ sốc Dengue.",
    "nonModifiable": [
      "Tiền sử từng nhiễm một chủng Dengue trước đó.",
      "Trẻ nhỏ, phụ nữ mang thai, người béo phì hoặc có bệnh nền mạn tính."
    ],
    "modifiable": [
      "Vật dụng chứa nước đọng quanh nhà tạo ổ lăng quăng/bọ gậy cho muỗi vằn sinh sản.",
      "Ngủ không mắc màn ban ngày, không dùng sản phẩm chống muỗi chứa DEET/Picaridin.",
      "Tự ý uống thuốc giảm đau nhóm NSAIDs (Ibuprofen, Aspirin) gây xuất huyết nặng."
    ],
    "symptoms": [
      "Giai đoạn sốt (ngày 1–3): sốt cao đột ngột 39–40°C liên tục khó hạ, đau đầu dữ dội vùng trán/sau hốc mắt, đau nhức cơ khớp, buồn nôn, da sung huyết.",
      "Giai đoạn nguy hiểm (ngày 3–7): sốt bắt đầu giảm nhưng dễ xuất hiện chấm xuất huyết dưới da, chảy máu chân răng/mũi, mệt lả."
    ],
    "redFlags": [
      "Đau bụng nhiều và liên tục vùng hạ sườn phải hoặc thượng vị, nôn ói liên tục (≥3 lần/giờ).",
      "Vật vã, lừ đừ, li bì, tay chân lạnh ẩm, vã mồ hôi, mạch nhanh nhỏ (dấu hiệu tiền sốc/sốc — nhập viện cấp cứu 115 ngay).",
      "Chảy máu niêm mạc bất thường (chảy máu cam, chân răng kéo dài, nôn ra máu, đi ngoài phân đen, rong kinh bất thường) hoặc tiểu ít hẳn."
    ],
    "management": [
      "Hạ sốt CHỈ DÙNG Paracetamol đơn chất đúng liều (10–15 mg/kg/lần, cách 4–6 giờ, tổng không quá 60 mg/kg/ngày); TUYỆT ĐỐI CẤM dùng Ibuprofen, Aspirin hay Diclofenac vì gây xuất huyết tiêu hóa và toan máu nguy hiểm (Mức A — WHO / Bộ Y tế VN).",
      "Uống bù nhiều dịch bằng Oresol pha đúng tỷ lệ, nước lọc, nước dừa, nước trái cây; tái khám làm công thức máu (Hematocrit & Tiểu cầu) hằng ngày từ ngày thứ 3 đến ngày thứ 7 (Mức A).",
      "Diệt lăng quăng/bọ gậy hàng tuần, ngủ màn cả ban ngày; vắc-xin phòng sốt xuất huyết Qdenga đã được Bộ Y tế Việt Nam cấp phép lưu hành từ tháng 5/2024 (tư vấn bác sĩ tiêm chủng theo độ tuổi chỉ định và tiền sử bệnh)."
    ],
    "diagnostics": [
      "Test nhanh kháng nguyên NS1: Độ nhạy cao nhất trong 1–3 ngày đầu khởi phát sốt.",
      "Xét nghiệm kháng thể IgM/IgG Dengue: Thường dương tính từ ngày thứ 5 trở đi.",
      "Công thức máu theo dõi sát hằng ngày (đặc biệt ngày 3–7): Theo dõi Hematocrit (tăng ≥20% báo hiệu cô đặc máu do thoát huyết tương) và số lượng tiểu cầu."
    ],
    "myths": [
      {
        "myth": "Hết sốt cao ở ngày thứ 4 nghĩa là đã khỏi bệnh sốt xuất huyết, không cần theo dõi nữa.",
        "fact": "Đây là hiểu lầm NGUY HIỂM NHẤT: ngày thứ 3–7 lúc vừa hết sốt mới chính là giai đoạn nguy hiểm dễ xảy ra thoát huyết tương, tụt huyết áp và sốc Dengue."
      },
      {
        "myth": "Tự gọi dịch vụ truyền nước biển (truyền dịch) tại nhà cho nhanh khỏe.",
        "fact": "Truyền dịch không đúng chỉ định và tốc độ ở giai đoạn hồi phục có thể gây quá tải dịch, phù phổi cấp đe dọa tính mạng; truyền dịch chỉ được thực hiện tại cơ sở y tế có theo dõi Hematocrit."
      }
    ],
    "doctorQuestions": [
      "Chỉ số Hematocrit và tiểu cầu hôm nay của tôi có xu hướng ổn định hay cần làm lại vào ngày mai?",
      "Tôi nên pha Oresol và bù dịch đường uống khoảng bao nhiêu lít mỗi ngày?",
      "Nếu xuất hiện dấu hiệu cảnh báo vào ban đêm, tôi cần đến ngay khoa cấp cứu nào?"
    ],
    "sources": "Quyết định 2760/QĐ-BYT (2023) Hướng dẫn chẩn đoán, điều trị Sốt xuất huyết Dengue – Bộ Y tế Việt Nam; Thông tin cấp phép vắc-xin Qdenga tại Việt Nam (5/2024); WHO Dengue Guidelines.",
    "relatedNutrients": [
      "water-electrolytes",
      "vitamin-c",
      "oresol"
    ],
    "relatedTips": [
      "hydration-habit",
      "hand-hygiene-vaccine",
      "first-aid-fever-dengue",
      "first-aid-ors-diarrhea"
    ],
    "relatedDrugs": [
      "drug-nsaids",
      "drug-paracetamol-otc"
    ],
    "homeMonitoring": "Đo nhiệt độ, theo dõi sát lượng nước uống/nước tiểu và các dấu hiệu cảnh báo (đau bụng vùng gan, nôn nhiều, chảy máu chân răng/mũi, lừ đừ) ĐẶC BIỆT từ ngày thứ 3 đến ngày thứ 7 khi sốt bắt đầu hạ; làm công thức máu (Hematocrit, Tiểu cầu) theo hẹn bác sĩ.",
    "doDont": {
      "do": [
        "Hạ sốt CHỈ bằng Paracetamol đơn chất đúng liều theo cân nặng (10–15 mg/kg/lần) và bù dịch tích cực bằng Oresol/nước lọc",
        "Đi bệnh viện ngay lập tức khi có bất kỳ dấu hiệu cảnh báo nào dù đã hết sốt"
      ],
      "dont": [
        "TUYỆT ĐỐI CẤM dùng Ibuprofen, Aspirin, Diclofenac hoặc Corticoid vì nguy cơ xuất huyết nặng đe dọa tính mạng",
        "Không tự ý truyền dịch tại nhà không có chỉ định và giám sát y tế"
      ]
    }
  },
  {
    "id": "hepatitis-b",
    "name": "Viêm gan B mạn tính",
    "enName": "Chronic Hepatitis B (HBV)",
    "icd": "ICD-11: 1E51.0",
    "system": "Truyền nhiễm phổ biến",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "WHO (2024/2026) ước tính 240–254 triệu người trên thế giới sống chung với viêm gan B mạn tính, gây khoảng 1,1 triệu ca tử vong mỗi năm (chủ yếu do xơ gan và ung thư gan nguyên phát).",
      "vietnam": "Việt Nam là quốc gia có tỷ lệ lưu hành HBV cao (ước tính ~8–10% người trưởng thành mang HBsAg; tỷ lệ ở trẻ dưới 5 tuổi đã giảm mạnh xuống dưới 1% nhờ tiêm vắc-xin sơ sinh trong 24 giờ đầu; Bộ Y tế / WHO).",
      "riskGroups": "Người sinh trước năm 2003 chưa được tiêm vắc-xin sơ sinh, người có mẹ mang virus HBV, người sống chung/quan hệ tình dục không an toàn với người nhiễm HBV, người dùng chung dụng cụ xăm/kim tiêm/dao cạo."
    },
    "pathogenesis": "Virus HBV lây qua đường máu, mẹ sang con lúc sinh và quan hệ tình dục (KHÔNG lây qua ăn uống chung hay giao tiếp thông thường). Nhiễm kéo dài >6 tháng gây viêm gan mạn tính thầm lặng, dẫn đến xơ gan và ung thư biểu mô tế bào gan (HCC) ngay cả khi chưa xơ gan.",
    "nonModifiable": [
      "Lây truyền từ mẹ sang con lúc sinh (90% trẻ nhiễm sơ sinh sẽ chuyển sang mạn tính nếu không tiêm huyết thanh HBIG + vắc-xin trong 24 giờ đầu)."
    ],
    "modifiable": [
      "Chưa tiêm vắc-xin phòng Viêm gan B (vắc-xin bảo vệ gần 100% ở người chưa nhiễm).",
      "Uống rượu bia (tăng gấp nhiều lần tốc độ tiến triển xơ gan và ung thư gan ở người mang HBV).",
      "Tự ý ngưng thuốc kháng virus (Tenofovir/Entecavir) gây bùng phát viêm gan cấp."
    ],
    "symptoms": [
      "Đa số người mang virus HBV mạn tính hoàn toàn khỏe mạnh, không có triệu chứng suốt hàng chục năm.",
      "Khi có đợt bùng phát hoặc xơ gan mới xuất hiện mệt mỏi, chán ăn, vàng da, vàng mắt, nước tiểu sẫm màu như nước trà đặc."
    ],
    "redFlags": [
      "Vàng da, vàng củng mạc mắt tăng nhanh, buồn nôn nặng, lơ mơ hoặc dễ bầm tím/chảy máu chân răng (dấu hiệu suy gan cấp — cấp cứu ngay).",
      "Bụng trướng nhanh, phù chân, nôn ra máu hoặc đi ngoài phân đen (biến chứng xơ gan mất bù)."
    ],
    "management": [
      "Người chưa nhiễm và chưa có kháng thể (HBsAg âm, Anti-HBs <10 mIU/mL): tiêm đủ 3 mũi vắc-xin Viêm gan B (Mức A — WHO).",
      "Người mang HBsAg dương tính: khám chuyên khoa gan mật định kỳ mỗi 6 tháng (men gan ALT, tải lượng HBV-DNA, siêu âm gan + AFP tầm soát ung thư gan sớm) dù không có triệu chứng (Mức A — WHO 2024 / Bộ Y tế VN).",
      "Tuân thủ tuyệt đối thuốc kháng virus (TDF/TAF/Entecavir) khi có chỉ định, KHÔNG tự ý bỏ thuốc và KIÊNG rượu bia hoàn toàn (Mức A)."
    ],
    "diagnostics": [
      "Bộ 3 sàng lọc cơ bản: HBsAg (xác định đang nhiễm), Anti-HBs (kiểm tra đã có miễn dịch bảo vệ ≥10 mIU/mL), Anti-HBc total.",
      "Đánh giá hoạt động virus & tổn thương gan ở người HBsAg (+): HBeAg, định lượng HBV-DNA (IU/mL), men gan ALT/AST, siêu âm gan, FibroScan và AFP mỗi 6 tháng."
    ],
    "myths": [
      {
        "myth": "Ăn chung mâm cơm, uống chung cốc nước hoặc bắt tay người nhiễm Viêm gan B sẽ bị lây bệnh.",
        "fact": "HBV KHÔNG lây qua đường tiêu hóa, hô hấp hay tiếp xúc thông thường; virus chỉ lây qua máu, dịch sinh dục và từ mẹ sang con lúc sinh."
      },
      {
        "myth": "Mang virus Viêm gan B thể 'người lành mang trùng' thì cả đời không cần đi khám lại.",
        "fact": "Virus có thể tái hoạt động bất cứ lúc nào (nhất là khi lớn tuổi hoặc dùng thuốc ức chế miễn dịch/corticoid); bắt buộc theo dõi men gan và siêu âm gan mỗi 6 tháng."
      }
    ],
    "doctorQuestions": [
      "Kết quả tải lượng HBV-DNA, men gan và độ xơ hóa gan của tôi hiện đã có chỉ định uống thuốc kháng virus chưa?",
      "Lịch siêu âm gan và xét nghiệm AFP tầm soát ung thư gan của tôi là mỗi 6 tháng đúng không?",
      "Vợ/chồng và con tôi cần làm xét nghiệm gì để kiểm tra miễn dịch và tiêm phòng?"
    ],
    "sources": "WHO Guidelines for Prevention, Diagnosis, Care and Treatment for Chronic Hepatitis B (2024); Bộ Y tế Việt Nam.",
    "relatedNutrients": ["protein","fiber","vitamin-d3","milk-thistle-silymarin","artichoke-solanum"],
    "relatedTips": ["hand-hygiene-vaccine","periodic-screening","first-aid-fever-dengue","screening-18-39","high-risk-vaccination-screening","supplement-safety-audit"],
    "relatedDrugs": ["drug-paracetamol-otc","drug-hbv-antivirals"],
    "homeMonitoring": "Siêu âm gan + xét nghiệm AFP mỗi 6 tháng để tầm soát sớm ung thư gan; kiểm tra men gan (ALT/AST) và tải lượng HBV-DNA định kỳ theo lịch bác sĩ chuyên khoa gan mật.",
    "doDont": {
      "do": [
        "Uống thuốc kháng virus (Tenofovir/Entecavir) đều đặn mỗi ngày không bỏ liều nếu đã có chỉ định điều trị",
        "Kiêng rượu bia, kiểm soát cân nặng và vận động người thân trong nhà đi xét nghiệm, tiêm phòng vắc-xin Viêm gan B"
      ],
      "dont": [
        "TUYỆT ĐỐI không tự ý ngưng thuốc kháng virus (nguy cơ bùng phát viêm gan tối cấp suy gan nặng)",
        "Không tự mua thuốc nam hay thực phẩm chức năng 'bổ gan' không rõ nguồn gốc"
      ]
    }
  },
  {
    "id": "conjunctivitis",
    "name": "Viêm kết mạc cấp (Đau mắt đỏ)",
    "enName": "Acute Conjunctivitis",
    "icd": "ICD-11: 9A60",
    "system": "Truyền nhiễm phổ biến",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Là bệnh lý nhãn khoa ngoại trú phổ biến nhất toàn cầu, chiếm khoảng 1–2% tổng số lượt khám chăm sóc ban đầu; nguyên nhân do virus (chủ yếu Adenovirus) chiếm ~65–80% ca ở người lớn (AAO / CDC).",
      "vietnam": "Thường bùng phát thành dịch lớn vào mùa mưa và cuối hè – đầu thu (tháng 8–10) tại trường học, công sở và gia đình do tốc độ lây lan rất nhanh qua tay và vật dụng chung.",
      "riskGroups": "Trẻ đi học, thành viên sống chung người đang đau mắt đỏ, người đeo kính áp tròng vệ sinh kém, người có cơ địa dị ứng."
    },
    "pathogenesis": "Viêm lớp màng trong suốt phủ bề mặt nhãn cầu và mặt trong mi mắt do virus (Adenovirus, Enterovirus — phổ biến nhất, thường tự giới hạn sau 7–14 ngày), vi khuẩn (gỉ vàng xanh đặc) hoặc dị ứng (ngứa nhiều hai mắt).",
    "nonModifiable": [
      "Cơ địa dị ứng (với viêm kết mạc dị ứng)."
    ],
    "modifiable": [
      "Thói quen dụi mắt khi tay chưa rửa sạch.",
      "Dùng chung khăn mặt, gối, thuốc nhỏ mắt hoặc mỹ phẩm mắt; đeo kính áp tròng khi bơi hoặc ngủ qua đêm."
    ],
    "symptoms": [
      "Đỏ mắt (sung huyết kết mạc), cộm rát như có cát trong mắt, chảy nước mắt sống.",
      "Thể virus: thường bắt đầu một bên rồi lan sang bên kia sau 1–2 ngày, gỉ mắt trong hoặc hơi dính buổi sáng, có thể kèm đau họng/nổi hạch trước tai.",
      "Thể vi khuẩn: nhiều ghèn/mủ vàng xanh làm dính chặt hai mí mắt khi ngủ dậy."
    ],
    "redFlags": [
      "Đau nhức mắt dữ dội, nhìn mờ giảm thị lực rõ rệt hoặc sợ ánh sáng chói (cảnh báo viêm giác mạc, viêm màng bồ đào hoặc tăng nhãn áp cấp — khám bác sĩ mắt ngay trong ngày).",
      "Đau mắt ở người đang đeo kính áp tròng (nguy cơ loét giác mạc do trực khuẩn mủ xanh — tháo kính ngay và đi khám mắt).",
      "Đỏ mắt kèm mụn nước quanh mí mắt/trán (nghi ngờ Zona mắt)."
    ],
    "management": [
      "Rửa mắt nhẹ nhàng bằng nước muối sinh lý 0,9% và dùng nước mắt nhân tạo không chất bảo quản giúp giảm cộm rát; chườm mát giúp dịu sưng (Mức A — AAO).",
      "Rửa tay bằng xà phòng thường xuyên, không dụi mắt, dùng khăn mặt và lọ nhỏ mắt riêng biệt; tạm ngưng đeo kính áp tròng cho tới khi khỏi hẳn (Mức A — CDC).",
      "TUYỆT ĐỐI KHÔNG tự mua thuốc nhỏ mắt chứa Corticoid (như Dexamethasone/Neodex) khi chưa có bác sĩ mắt soi khám vì có thể gây loét thủng giác mạc hoặc tăng nhãn áp (Mức A)."
    ],
    "diagnostics": [
      "Khám sinh hiển vi đèn khe (Slit-lamp) tại chuyên khoa mắt: Phân biệt viêm kết mạc đơn thuần với viêm giác mạc, loét giác mạc hoặc viêm màng bồ đào.",
      "Kiểm tra thị lực và nhuộm Fluorescein giác mạc khi có đau chói hoặc nhìn mờ."
    ],
    "myths": [
      {
        "myth": "Xông mắt bằng lá trầu không, đắp lá hoặc nhỏ sữa mẹ giúp nhanh khỏi đau mắt đỏ.",
        "fact": "Hơi nóng lá trầu không có thể gây bỏng giác mạc; sữa mẹ và lá cây không vô khuẩn là môi trường lý tưởng cho vi khuẩn/nấm phát triển gây loét giác mạc dẫn đến mù lòa."
      },
      {
        "myth": "Chỉ cần nhìn vào mắt người bị đau mắt đỏ là bị lây.",
        "fact": "Đau mắt đỏ KHÔNG lây qua ánh nhìn; bệnh lây trực tiếp qua dịch tiết mắt dính trên tay, khăn mặt, tay nắm cửa hoặc giọt bắn hô hấp."
      }
    ],
    "doctorQuestions": [
      "Mắt tôi là viêm kết mạc do virus, vi khuẩn hay dị ứng và có tổn thương giác mạc chưa?",
      "Trong đơn thuốc nhỏ mắt này có thành phần Corticoid nào cần theo dõi nhãn áp không?",
      "Tôi cần nghỉ làm/nghỉ học và tránh đeo kính áp tròng trong bao nhiêu ngày để không lây cho người khác?"
    ],
    "sources": "AAO Conjunctivitis Preferred Practice Pattern (2024); CDC (2024); Bệnh viện Mắt Trung ương (2023).",
    "relatedNutrients": [
      "vitamin-a",
      "omega3"
    ],
    "relatedTips": ["hand-hygiene-vaccine","first-aid-eye-chemical"],
    "relatedDrugs": ["drug-corticosteroids", "drug-eyedrops-steroid"],
    "homeMonitoring": "Theo dõi mức độ đỏ mắt, ghèn mắt và thị lực trong 5–7 ngày; khám mắt ngay nếu xuất hiện đau nhức sâu, sợ ánh sáng hoặc nhìn mờ.",
    "doDont": {
      "do": [
        "Rửa mắt nhẹ nhàng bằng nước muối sinh lý 0,9% dùng cho mắt, rửa tay xà phòng thường xuyên và dùng khăn mặt/gối riêng",
        "Chườm mát để giảm sưng cộm và ngưng đeo kính áp tròng hoàn toàn đến khi khỏi hẳn"
      ],
      "dont": [
        "Tuyệt đối không tự mua thuốc nhỏ mắt chứa Corticoid (như Dexamethasone) hoặc đắp lá trầu không/xông hơi vào mắt (gây loét giác mạc mù lòa)",
        "Không dụi mắt và không dùng chung lọ thuốc nhỏ mắt"
      ]
    }
  },
  {
    "id": "tuberculosis",
    "name": "Lao phổi",
    "enName": "Pulmonary Tuberculosis (TB)",
    "icd": "ICD-11: 1B10",
    "system": "Truyền nhiễm phổ biến",
    "prevalenceLevel": "Phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "WHO ước tính toàn cầu có khoảng 10,8 triệu ca mắc lao mới mỗi năm; lao vẫn là một trong những nguyên nhân tử vong hàng đầu do đơn tác nhân truyền nhiễm.",
      "vietnam": "Theo báo cáo của WHO (2024), Việt Nam ghi nhận ước tính khoảng 184.000 ca mắc lao mới trong năm 2024, nằm trong nhóm 30 quốc gia có gánh nặng bệnh lao cao trên thế giới.",
      "riskGroups": "Người tiếp xúc gần lâu dài với bệnh nhân lao phổi chưa điều trị, người mắc đái tháo đường, hút thuốc lá, suy dinh dưỡng, người dùng thuốc ức chế miễn dịch hoặc sống chung với HIV."
    },
    "pathogenesis": "Vi khuẩn Mycobacterium tuberculosis lây qua các hạt khí dung nhỏ li ti phát tán khi người bệnh lao phổi ho, khạc hoặc nói chuyện. Đa số người hít phải chuyển sang thể lao tiềm ẩn (không triệu chứng, không lây), khoảng 5–10% tiến triển thành lao phổi hoạt động khi miễn dịch suy giảm.",
    "nonModifiable": [
      "Tiếp xúc gần nguồn lây trong hộ gia đình chưa được phát hiện."
    ],
    "modifiable": [
      "Hút thuốc lá, lạm dụng rượu bia, suy dinh dưỡng và kiểm soát đường huyết kém ở người đái tháo đường.",
      "Không gian sinh hoạt ẩm thấp, kín gió thiếu ánh nắng tự nhiên."
    ],
    "symptoms": [
      "Ho kéo dài trên 2 tuần (ho khan, ho khạc đờm hoặc ho ra máu) — là dấu hiệu nghi ngờ quan trọng nhất.",
      "Sốt nhẹ kéo dài về chiều tối, đổ mồ hôi trộm ban đêm, chán ăn, sụt cân không rõ nguyên nhân, mệt mỏi và đau tức ngực."
    ],
    "redFlags": [
      "Ho ra máu lượng nhiều (>100 mL/ngày hoặc khạc máu đỏ tươi liên tục — cấp cứu 115 ngay).",
      "Khó thở đột ngột kèm đau ngực dữ dội (nguy cơ tràn khí màng phổi) hoặc đau đầu dữ dội, cứng cổ, lơ mơ (nghi ngờ lao màng não)."
    ],
    "management": [
      "Điều trị hoàn toàn khỏi bệnh bằng phác đồ kháng lao phối hợp chuẩn (thường 6 tháng cho lao nhạy cảm thuốc) tại cơ sở y tế/Chương trình Chống lao Quốc gia; tuân thủ uống thuốc ĐÚNG, ĐỦ, ĐỀU hằng ngày là yếu tố sống còn để tránh lao kháng thuốc (Mức A — WHO / Bộ Y tế VN).",
      "Đeo khẩu trang y tế, khạc đờm vào cốc có nắp chứa dung dịch sát khuẩn và mở cửa sổ thông thoáng phòng ở trong những tuần đầu điều trị (thường sau 2–4 tuần điều trị đúng phác đồ, khả năng lây giảm rất mạnh).",
      "Đảm bảo dinh dưỡng giàu đạm và năng lượng; người uống Isoniazid được bác sĩ kê bổ sung Vitamin B6 dự phòng viêm dây thần kinh ngoại biên."
    ],
    "diagnostics": [
      "Xét nghiệm đờm sinh học phân tử GeneXpert MTB/RIF: Chuẩn ưu tiên của WHO, phát hiện nhanh cả vi khuẩn lao và tình trạng kháng thuốc Rifampicin trong 2 giờ.",
      "Chụp X-quang phổi thẳng và soi/nuôi cấy đờm tìm trực khuẩn kháng cồn toan (AFB).",
      "Xét nghiệm IGRA hoặc Mantoux (TST): Dùng để sàng lọc lao tiềm ẩn ở người tiếp xúc gần."
    ],
    "myths": [
      {
        "myth": "Bệnh lao là bệnh di truyền trong gia đình và không thể chữa khỏi hoàn toàn.",
        "fact": "Lao là bệnh truyền nhiễm do vi khuẩn, KHÔNG di truyền; hơn 85–90% ca lao nhạy cảm thuốc được chữa khỏi hoàn toàn khi tuân thủ đủ phác đồ chuẩn."
      },
      {
        "myth": "Uống thuốc lao được 2 tháng thấy hết ho, tăng cân là đã khỏi, có thể tự dừng thuốc.",
        "fact": "Dừng thuốc sớm trước khi hết liệu trình 6 tháng sẽ khiến vi khuẩn lao bùng phát trở lại dưới dạng lao đa kháng thuốc (MDR-TB), khó chữa và tốn kém hơn rất nhiều."
      }
    ],
    "doctorQuestions": [
      "Kết quả xét nghiệm GeneXpert của tôi là lao nhạy cảm thuốc hay có dấu hiệu kháng thuốc?",
      "Tôi cần theo dõi các tác dụng phụ nào của thuốc lao (như vàng da, buồn nôn, mờ mắt, tê tay chân) và có cần uống kèm Vitamin B6 không?",
      "Những người sống cùng nhà với tôi nên đi chụp X-quang hoặc tầm soát lao tiềm ẩn khi nào?"
    ],
    "sources": "WHO Global Tuberculosis Report (2024); Chương trình Chống lao Quốc gia – Bộ Y tế Việt Nam; CDC.",
    "relatedNutrients": [
      "protein",
      "vitamin-b6",
      "vitamin-d3",
      "zinc"
    ],
    "relatedTips": [
      "hand-hygiene-vaccine",
      "periodic-screening"
    ],
    "relatedDrugs": ["drug-paracetamol-otc","drug-anti-tb"],
    "homeMonitoring": "Theo dõi cân nặng hằng tháng, tuân thủ xét nghiệm đờm kiểm tra theo mốc tháng thứ 2, 5, 6 của Chương trình Chống lao Quốc gia và quan sát dấu hiệu vàng da/mờ mắt khi dùng thuốc.",
    "doDont": {
      "do": [
        "Uống thuốc chống lao ĐÚNG – ĐỦ – ĐỀU đủ liệu trình (thường 6 tháng) và bổ sung Vitamin B6 nếu bác sĩ kê kèm Isoniazid",
        "Đeo khẩu trang, che miệng khi ho và giữ phòng ở thông thoáng ánh nắng trong giai đoạn đầu còn lây"
      ],
      "dont": [
        "Tuyệt đối không tự ý ngưng thuốc khi thấy hết ho/tăng cân sau 1–2 tháng (gây lao kháng đa thuốc cực kỳ nguy hiểm)",
        "Không uống rượu bia trong suốt thời gian điều trị thuốc lao (tăng mạnh độc tính gan)"
      ]
    }
  },
  {
    "id": "herpes-zoster",
    "name": "Zona thần kinh",
    "enName": "Herpes Zoster (Shingles)",
    "icd": "ICD-11: 1E91",
    "system": "Truyền nhiễm phổ biến",
    "prevalenceLevel": "Phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Khoảng 1 trong 3 người trưởng thành sẽ mắc Zona thần kinh ít nhất một lần trong đời; tỷ lệ mắc tăng vọt sau tuổi 50 và tới 50% người sống đến 85 tuổi từng bị Zona (CDC / WHO).",
      "vietnam": "Rất thường gặp ở người ≥50 tuổi, người căng thẳng/thiếu ngủ kéo dài hoặc có bệnh nền đái tháo đường, ung thư; biến chứng đau dây thần kinh sau Zona (PHN) gây suy giảm nặng chất lượng sống.",
      "riskGroups": "Người ≥50 tuổi, người từng mắc thủy đậu trước đây, người suy giảm miễn dịch (đang hóa trị, dùng corticoid kéo dài), người bệnh mạn tính và căng thẳng nặng."
    },
    "pathogenesis": "Sau khi khỏi bệnh thủy đậu, virus Varicella-Zoster (VZV) ngủ yên trong hạch rễ sau dây thần kinh cảm giác. Khi miễn dịch tế bào suy yếu theo tuổi hoặc stress, virus tái hoạt động, di chuyển dọc sợi thần kinh ra da gây đau rát và chùm mụn nước đúng một bên cơ thể.",
    "nonModifiable": [
      "Từng nhiễm virus thủy đậu trước đây.",
      "Tuổi ≥50 (miễn dịch tế bào suy giảm tự nhiên)."
    ],
    "modifiable": [
      "Chưa tiêm vắc-xin phòng Zona tái tổ hợp (RZV — hiệu quả bảo vệ >90% ở người ≥50 tuổi).",
      "Căng thẳng kéo dài, thiếu ngủ và suy kiệt sức khỏe."
    ],
    "symptoms": [
      "Giai đoạn tiền triệu (1–5 ngày trước khi nổi ban): đau rát, châm chích, tê buốt hoặc nhạy cảm da khu trú chỉ một bên cơ thể (ngực, lưng, mặt).",
      "Sau đó xuất hiện mảng đỏ và chùm mụn nước căng mọc thành dải theo đường đi của dây thần kinh, KHÔNG vượt qua đường giữa cơ thể."
    ],
    "redFlags": [
      "Mụn nước xuất hiện ở vùng trán, mí mắt hoặc chóp mũi (Zona mắt — nguy cơ tổn thương giác mạc và mất thị lực, cần khám cấp cứu nhãn khoa ngay).",
      "Yếu liệt cơ mặt một bên, đau tai kèm ù tai/chóng mặt (hội chứng Ramsay Hunt).",
      "Ban lan rộng toàn thân hoặc đau đầu dữ dội, cứng cổ, lơ mơ ở người suy giảm miễn dịch."
    ],
    "management": [
      "Khám bác sĩ để dùng thuốc kháng virus đặc hiệu (Acyclovir, Valacyclovir hoặc Famciclovir) trong vòng 72 giờ vàng kể từ khi nổi mụn nước giúp rút ngắn thời gian bệnh và giảm mạnh nguy cơ đau dây thần kinh sau Zona (Mức A — CDC/AAD).",
      "Giữ vùng da tổn thương sạch, khô thoáng, mặc quần áo cotton rộng; kiểm soát đau đúng cách theo đơn bác sĩ.",
      "Tiêm vắc-xin phòng Zona tái tổ hợp (2 mũi cách nhau 2–6 tháng) cho người trưởng thành từ 50 tuổi trở lên (kể cả người từng bị Zona để ngừa tái phát) (Mức A — CDC 2024)."
    ],
    "diagnostics": [
      "Chẩn đoán chủ yếu dựa trên lâm sàng rất điển hình (chùm mụn nước phân bố theo khoanh da một bên cơ thể không qua đường giữa).",
      "Xét nghiệm PCR dịch mụn nước: Chỉ cần khi tổn thương không điển hình hoặc cần phân biệt với Herpes simplex (HSV)."
    ],
    "myths": [
      {
        "myth": "Đắp đậu xanh nhai sống, gạo nếp hoặc bôi vôi/lấy kim chọc vỡ mụn nước để 'khoán' cho bệnh không chạy vòng quanh người.",
        "fact": "Zona không bao giờ chạy vòng quanh làm chết người như lời đồn; việc đắp lá/đậu nhai hay chọc mụn nước gây nhiễm trùng bội nhiễm nặng, hoại tử da và để lại sẹo sâu."
      },
      {
        "myth": "Zona là do kiến ba khoang đốt nên chỉ cần bôi thuốc mỡ corticoid.",
        "fact": "Bôi kem chứa Corticoid lên vùng Zona có thể làm virus lan rộng và loét da nặng hơn; cần phân biệt chính xác với viêm da tiếp xúc do kiến ba khoang."
      }
    ],
    "doctorQuestions": [
      "Tôi đang ở trong 72 giờ đầu nên dùng thuốc kháng virus đường uống nào và uống bao nhiêu ngày?",
      "Cách chăm sóc vùng mụn nước tại nhà thế nào để tránh nhiễm trùng và giảm đau rát ban đêm?",
      "Sau khi khỏi bệnh bao lâu thì tôi nên tiêm vắc-xin phòng Zona để ngừa tái phát?"
    ],
    "sources": "CDC Shingles (Herpes Zoster) Clinical Overview (2024); American Academy of Dermatology; NHS.",
    "relatedNutrients": [
      "vitamin-b12",
      "vitamin-d3",
      "zinc"
    ],
    "relatedTips": ["hand-hygiene-vaccine","sleep-hygiene","first-aid-burns-bleeding","screening-50-64","first-aid-stings-paederus"],
    "relatedDrugs": ["drug-paracetamol-otc", "drug-nsaids", "drug-antiepileptics"],
    "homeMonitoring": "Theo dõi vùng da phát ban mỗi ngày xem có lan lên vùng mắt/mũi hoặc sưng mủ không, và đánh giá mức độ đau rát dây thần kinh sau khi ban đã đóng vảy.",
    "doDont": {
      "do": [
        "Đi khám sớm trong vòng 72 giờ vàng đầu tiên để dùng thuốc kháng virus (Acyclovir/Valacyclovir) giúp giảm biến chứng đau dây thần kinh sau Zona",
        "Giữ vùng mụn nước sạch khô, mặc đồ rộng và tiêm vắc-xin Zona tái tổ hợp từ tuổi 50 để phòng tái phát"
      ],
      "dont": [
        "Tuyệt đối không đắp đậu xanh nhai sống, thuốc nam, mực tàu hay làm vỡ mụn nước (gây bội nhiễm nặng và sẹo sâu)",
        "Không tiếp xúc gần trẻ sơ sinh, thai phụ hoặc người suy giảm miễn dịch chưa từng bị thủy đậu cho đến khi ban đóng vảy khô hoàn toàn"
      ]
    }
  },
  {
    "id": "menopause",
    "name": "Tiền mãn kinh & Mãn kinh",
    "enName": "Perimenopause & Menopause",
    "icd": "ICD-11: GA30",
    "system": "Sinh sản – Lão khoa",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "100% phụ nữ sẽ trải qua giai đoạn mãn kinh tự nhiên, độ tuổi trung bình toàn cầu là 45–55 tuổi (trung vị ~51 tuổi; WHO, 2024); khoảng 75–80% gặp triệu chứng vận mạch (bốc hỏa, đổ mồ hôi đêm).",
      "vietnam": "Độ tuổi mãn kinh trung bình của phụ nữ Việt Nam khoảng 48–50 tuổi; nhiều phụ nữ chịu đựng âm thầm tình trạng mất ngủ, bốc hỏa và mất xương nhanh trong 5–7 năm đầu sau mãn kinh mà không được tư vấn chuẩn.",
      "riskGroups": "Phụ nữ 42–55 tuổi, phụ nữ hút thuốc lá (mãn kinh sớm hơn trung bình 1–2 năm), phụ nữ từng phẫu thuật cắt hai buồng trứng hoặc hóa trị."
    },
    "pathogenesis": "Sự suy giảm dần dự trữ nang noãn buồng trứng dẫn đến dao động mạnh rồi giảm sâu nồng độ Estrogen và Progesterone. Thiếu hụt Estrogen ảnh hưởng trung tâm điều nhiệt vùng hạ đồi (gây bốc hỏa), niêm mạc niệu–sinh dục, chuyển hóa mỡ máu và tăng tốc độ hủy xương.",
    "nonModifiable": [
      "Quá trình sinh lý tự nhiên theo tuổi tác và yếu tố di truyền (tuổi mãn kinh của mẹ)."
    ],
    "modifiable": [
      "Hút thuốc lá, uống rượu bia, tiêu thụ đồ cay nóng và caffeine kích phát cơn bốc hỏa.",
      "Thiếu tập kháng lực và thiếu Canxi/Vitamin D làm tăng nhanh nguy cơ loãng xương và tăng mỡ nội tạng."
    ],
    "symptoms": [
      "Chu kỳ kinh nguyệt rối loạn kéo dài (tiền mãn kinh), tiến tới mất kinh hoàn toàn 12 tháng liên tục (mãn kinh).",
      "Cơn bốc hỏa vùng mặt/cổ/ngực, đổ mồ hôi đêm gây thức giấc, mất ngủ, dễ cáu gắt hoặc giảm tập trung.",
      "Khô rát âm đạo, đau khi quan hệ, tăng tần suất tiểu đêm hoặc nhiễm khuẩn tiết niệu."
    ],
    "redFlags": [
      "Ra máu âm đạo trở lại SAU KHI đã mãn kinh hoàn toàn ≥12 tháng (dù chỉ một ít — bắt buộc khám phụ khoa sớm để loại trừ ung thư nội mạc tử cung).",
      "Ra kinh ồ ạt bất thường, kéo dài gây thiếu máu nặng trong giai đoạn tiền mãn kinh."
    ],
    "management": [
      "Tập kháng lực 2–3 buổi/tuần + cardio 150 phút/tuần kết hợp đủ Protein (1,0–1,2 g/kg), Canxi (1.200 mg/ngày) và Vitamin D3 để bảo vệ khối cơ, xương và tim mạch (Mức A — IMS/NAMS).",
      "Với cơn bốc hỏa nặng ảnh hưởng sống: Liệu pháp hormone mãn kinh (MHT) dưới sự đánh giá của bác sĩ sản phụ khoa là phương pháp hiệu quả nhất ở phụ nữ dưới 60 tuổi hoặc trong vòng 10 năm đầu sau mãn kinh không có chống chỉ định (Mức A — NAMS 2022).",
      "Khô rát âm đạo: dùng chất bôi trơn/dưỡng ẩm âm đạo không hormone hoặc Estrogen đặt tại chỗ liều cực thấp (an toàn cao, Mức A)."
    ],
    "diagnostics": [
      "Chẩn đoán mãn kinh tự nhiên ở phụ nữ ≥45 tuổi dựa trên lâm sàng (mất kinh 12 tháng liên tục), KHÔNG bắt buộc xét nghiệm hormone FSH/Estradiol thường quy.",
      "Tầm soát đi kèm thiết yếu: Bộ mỡ máu, đường huyết, huyết áp, đo mật độ xương DEXA (nếu có yếu tố nguy cơ) và chụp nhũ ảnh tầm soát ung thư vú."
    ],
    "myths": [
      {
        "myth": "Liệu pháp hormone mãn kinh (MHT) lúc nào cũng gây ung thư vú nên tuyệt đối không được dùng.",
        "fact": "Dữ liệu cập nhật từ NAMS/IMS khẳng định: ở phụ nữ khỏe mạnh dưới 60 tuổi khởi trị trong 10 năm đầu mãn kinh, lợi ích giảm triệu chứng và bảo vệ xương thường vượt trội nguy cơ nhỏ; cần cá nhân hóa cùng bác sĩ."
      },
      {
        "myth": "Tự mua viên uống 'tăng nội tiết tố nữ' chứa mầm đậu nành liều cao không cần kiểm tra sẽ trẻ hóa hoàn toàn.",
        "fact": "Isoflavone đậu nành chỉ giảm nhẹ rất khiêm tốn cơn bốc hỏa ở một số người (Mức C) và không thay thế được phác đồ bảo vệ xương hay điều trị triệu chứng nặng."
      }
    ],
    "doctorQuestions": [
      "Với tiền sử sức khỏe và gia đình của tôi, tôi có phù hợp cân nhắc liệu pháp hormone mãn kinh (MHT) hay lựa chọn không hormone không?",
      "Tôi đã cần làm xét nghiệm bộ mỡ máu, đường huyết và đo mật độ xương DEXA chưa?",
      "Nếu bị khô rát vùng kín, tôi có thể dùng gel dưỡng ẩm hay estrogen đặt tại chỗ liều thấp không?"
    ],
    "sources": "WHO Fact Sheet: Menopause (2024); The Menopause Society (NAMS) Position Statement; NHS.",
    "relatedNutrients": ["calcium","vitamin-d3","protein","omega3","magnesium","soy-isoflavones"],
    "relatedTips": [
      "strength-training",
      "sleep-hygiene",
      "periodic-screening",
      "screening-40-49",
      "pelvic-floor-urinary-hygiene"
    ],
    "relatedDrugs": ["drug-bisphosphonate","drug-cocs"],
    "homeMonitoring": "Ghi nhật ký cơn bốc hỏa, chất lượng giấc ngủ và khám phụ khoa/nhũ ảnh/đo mật độ xương DEXA theo đúng mốc tuổi khuyến cáo.",
    "doDont": {
      "do": [
        "Tập kháng lực tối thiểu 2 buổi/tuần, đảm bảo đủ đạm, Canxi và Vitamin D3 để bảo vệ khối xương và tim mạch",
        "Trao đổi bác sĩ sản phụ khoa về liệu pháp hormone mãn kinh (MHT) cá nhân hóa nếu triệu chứng ảnh hưởng nặng chất lượng sống"
      ],
      "dont": [
        "Không bỏ qua tình trạng ra máu âm đạo bất thường sau khi đã mãn kinh ≥12 tháng (cần đi khám phụ khoa ngay)",
        "Không tự ý mua nội tiết tố trôi nổi không kê đơn"
      ]
    }
  },
  {
    "id": "dementia",
    "name": "Sa sút trí tuệ giai đoạn sớm (Alzheimer)",
    "enName": "Early Dementia & Alzheimer's Disease",
    "icd": "ICD-11: 8A20",
    "system": "Sinh sản – Lão khoa",
    "prevalenceLevel": "Phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "WHO (2026) ghi nhận 57 triệu người sống chung với sa sút trí tuệ toàn cầu năm 2021 (hơn 60% ở các nước thu nhập thấp và trung bình) với gần 10 triệu ca mắc mới mỗi năm; bệnh Alzheimer chiếm 60–70%.",
      "vietnam": "Với tốc độ già hóa dân số nhanh tại Việt Nam, ước tính có hơn 500.000 người trên 60 tuổi bị sa sút trí tuệ, phần lớn được chăm sóc tại gia đình và thường phát hiện muộn khi tưởng là 'lẫn tuổi già bình thường'.",
      "riskGroups": "Người ≥65 tuổi, người có tăng huyết áp/đái tháo đường tuổi trung niên, nghe kém không đeo máy trợ thính, trầm cảm, cô lập xã hội, hút thuốc lá và chấn thương sọ não."
    },
    "pathogenesis": "Quá trình thoái hóa thần kinh tiến triển (tích tụ mảng beta-amyloid và đám rối sợi thần kinh tau trong Alzheimer) hoặc tổn thương mạch máu não nhỏ lặp đi lặp lại (sa sút trí tuệ mạch máu), làm mất dần các kết nối synap vùng hồi hải mã và vỏ não.",
    "nonModifiable": [
      "Tuổi cao (nguy cơ tăng gấp đôi sau mỗi 5 năm từ tuổi 65).",
      "Di truyền (như mang alen APOE ε4)."
    ],
    "modifiable": [
      "Báo cáo Lancet Commission 2024 chỉ ra ~45% nguy cơ sa sút trí tuệ liên quan 14 yếu tố có thể phòng ngừa: tăng huyết áp, LDL-C cao, đái tháo đường, hút thuốc, béo phì, nghe kém không điều chỉnh, suy giảm thị lực, cô lập xã hội, ít vận động, trầm cảm và ô nhiễm không khí."
    ],
    "symptoms": [
      "Quên nhanh các sự kiện vừa mới xảy ra, hỏi đi hỏi lại cùng một câu hỏi trong thời gian ngắn (khác với quên bình thường theo tuổi là sau đó tự nhớ lại được).",
      "Khó quản lý tài chính/hóa đơn quen thuộc, nhầm đường tại nơi rất quen, khó tìm từ ngữ khi trò chuyện.",
      "Thay đổi tính khí, thu mình tránh giao tiếp xã hội hoặc nghi ngờ vô cớ."
    ],
    "redFlags": [
      "Lú lẫn, mất định hướng khởi phát ĐỘT NGỘT trong vài giờ đến vài ngày (đây thường là sảng cấp do nhiễm trùng, đột quỵ, hạ natri máu hoặc tác dụng phụ thuốc — cấp cứu ngay).",
      "Người bệnh đi lạc khỏi nhà, quên tắt bếp gas hoặc xuất hiện ảo giác/kích động nguy hiểm."
    ],
    "management": [
      "Phòng ngừa từ tuổi trung niên theo Lancet 2024 & WHO: kiểm soát chặt huyết áp (<130 mmHg), LDL-C, đường huyết, duy trì vận động ≥150 phút/tuần, đeo máy trợ thính sớm khi nghe kém, mổ đục thủy tinh thể và duy trì kết nối xã hội (Mức A).",
      "Khám chuyên khoa Thần kinh/Lão khoa sớm để loại trừ các nguyên nhân giảm trí nhớ CÓ THỂ CHỮA KHỎI (thiếu Vitamin B12, suy giáp, trầm cảm, tác dụng phụ thuốc ngủ/kháng cholinergic) (Mức A).",
      "Thiết lập lịch sinh hoạt cố định, môi trường nhà an toàn chống té ngã và hỗ trợ sức khỏe tinh thần cho người chăm sóc."
    ],
    "diagnostics": [
      "Đánh giá nhận thức chuẩn hóa tại phòng khám: Thang điểm MMSE hoặc MoCA (Montreal Cognitive Assessment).",
      "Xét nghiệm máu bắt buộc loại trừ nguyên nhân hồi phục được: Vitamin B12, Folate, TSH tuyến giáp, công thức máu, điện giải, chức năng gan thận.",
      "Chụp MRI sọ não: Đánh giá teo vùng hồi hải mã, tổn thương mạch máu nhỏ và loại trừ u não hoặc tràn dịch não áp lực bình thường."
    ],
    "myths": [
      {
        "myth": "Già rồi ai cũng bị lú lẫn, sa sút trí tuệ là quy luật tự nhiên không thể làm gì được.",
        "fact": "WHO khẳng định sa sút trí tuệ KHÔNG phải là một phần tất yếu của lão hóa; kiểm soát tốt 14 yếu tố nguy cơ mạch máu – lối sống giúp giảm gần một nửa nguy cơ mắc bệnh."
      },
      {
        "myth": "Uống Ginkgo Biloba (bạch quả) hoặc thực phẩm chức năng 'bổ não' giúp phòng ngừa bệnh Alzheimer.",
        "fact": "Thử nghiệm lâm sàng quy mô lớn (GEM study) và tổng quan Cochrane khẳng định Ginkgo Biloba không ngăn ngừa được sa sút trí tuệ hay suy giảm nhận thức."
      }
    ],
    "doctorQuestions": [
      "Bố/mẹ tôi đã được xét nghiệm Vitamin B12 và tuyến giáp để loại trừ nguyên nhân quên có thể hồi phục chưa?",
      "Kết quả thang điểm MoCA/MMSE hiện tại ở mức suy giảm nhận thức nhẹ (MCI) hay đã sang sa sút trí tuệ?",
      "Trong các thuốc bệnh nền đang uống hằng ngày, có loại nào ảnh hưởng trí nhớ cần thay thế không?"
    ],
    "sources": "WHO Fact Sheet: Dementia (2026); Lancet Commission on Dementia Prevention (2024); NIH NIA.",
    "relatedNutrients": ["vitamin-b12","vitamin-b9","omega3","vitamin-d3","choline","ginkgo-biloba"],
    "relatedTips": ["social-connection","zone2-cardio","sleep-hygiene","periodic-screening","screening-65-plus","polypharmacy-brown-bag-review","fall-prevention-elderly","first-aid-head-injury"],
    "relatedDrugs": ["drug-statin", "drug-ccb-betablocker", "drug-sedatives-hypnotics"],
    "homeMonitoring": "Theo dõi khả năng sinh hoạt hằng ngày (uống thuốc đúng giờ, quản lý tài chính, định hướng đường đi), an toàn chống lạc/té ngã và tái khám thần kinh – lão khoa mỗi 3–6 tháng.",
    "doDont": {
      "do": [
        "Duy trì lịch sinh hoạt cố định, giao tiếp nhẹ nhàng, kiểm soát tốt huyết áp/thính lực/thị lực và dùng hộp chia thuốc theo ngày",
        "Khuyến khích vận động nhẹ, tương tác xã hội và chuẩn bị thẻ liên hệ khẩn cấp cho người bệnh"
      ],
      "dont": [
        "Không tranh cãi gay gắt hoặc quát mắng khi người bệnh nhầm lẫn/quên lặp lại",
        "Không để người bệnh tự quản lý nhiều loại thuốc hoặc tự lái xe khi đã suy giảm định hướng"
      ]
    }
  },
  {
    "id": "varicose-veins",
    "name": "Suy giãn tĩnh mạch chi dưới",
    "enName": "Chronic Venous Insufficiency / Varicose Veins",
    "icd": "ICD-11: BD74",
    "system": "Sinh sản – Lão khoa",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Ảnh hưởng khoảng 20–30% người trưởng thành toàn cầu (tỷ lệ nữ cao gấp 1,5–2 lần nam giới; NICE / SVS).",
      "vietnam": "Rất phổ biến ở giáo viên, nhân viên bán hàng, nhân viên văn phòng ngồi lâu, phụ nữ sau nhiều lần sinh nở và người lớn tuổi; đa số chỉ đi khám khi chân đã phù nặng hoặc đổi màu da.",
      "riskGroups": "Người làm nghề đứng lâu hoặc ngồi bất động nhiều giờ, phụ nữ mang thai, người thừa cân, tiền sử gia đình giãn tĩnh mạch, người trên 50 tuổi."
    },
    "pathogenesis": "Các van một chiều trong tĩnh mạch nông chân bị suy yếu, không đóng kín khiến máu chảy ngược xuống dưới theo trọng lực và ứ trệ, làm tăng áp lực tĩnh mạch, giãn ngoằn ngoèo thành mạch và thoát dịch gây phù chân.",
    "nonModifiable": [
      "Di truyền (yếu thành mạch và van tĩnh mạch bẩm sinh).",
      "Tuổi cao, giới tính nữ và thay đổi áp lực ổ bụng trong thai kỳ."
    ],
    "modifiable": [
      "Đứng im hoặc ngồi bắt chéo chân liên tục nhiều giờ không vận động cổ chân.",
      "Thừa cân/béo phì, táo bón mạn tính và đi giày cao gót liên tục làm giảm hiệu quả 'bơm cơ bắp chân'."
    ],
    "symptoms": [
      "Cảm giác nặng chân, mỏi chân, tức bắp chân và phù nhẹ mắt cá chân tăng rõ về cuối ngày, giảm khi gác chân cao.",
      "Chuột rút bắp chân về đêm, ngứa da vùng cẳng chân; thấy các tia mạch mạng nhện hoặc búi tĩnh mạch nổi xanh ngoằn ngoèo dưới da."
    ],
    "redFlags": [
      "Một bên bắp chân đột ngột sưng to nhanh, nóng, đỏ, đau căng tức (nghi ngờ huyết khối tĩnh mạch sâu DVT — khám cấp cứu ngay, tuyệt đối không xoa bóp mạnh vùng chân sưng).",
      "Chảy máu nhiều từ búi tĩnh mạch vỡ (ép chặt trực tiếp lên vị trí chảy máu, gác chân cao hơn tim và đến cơ sở y tế ngay).",
      "Vùng da cổ chân sẫm màu nâu đen, cứng dày hoặc xuất hiện vết loét lâu lành."
    ],
    "management": [
      "Vận động 'bơm cơ bắp chân' hằng ngày: đi bộ, đạp xe, bơi lội, nhón gót và xoay cổ chân mỗi 45–60 phút khi ngồi/đứng lâu; gác chân cao hơn tim 15–20 phút buổi tối (Mức A — NICE/SVS).",
      "Mang vớ áp lực y khoa (compression stockings, thường áp lực 15–20 hoặc 20–30 mmHg đo đúng cỡ chân) là biện pháp bảo tồn hiệu quả nhất để giảm phù và đau nặng chân (Mức A).",
      "Giảm cân nếu thừa cân; trường hợp nặng/biến chứng da có thể can thiệp ít xâm lấn (laser nội mạch, sóng cao tần RFA hoặc chích xơ) theo bác sĩ mạch máu."
    ],
    "diagnostics": [
      "Siêu âm Doppler màu mạch máu chi dưới tư thế đứng: Chuẩn vàng xác định chính xác dòng trào ngược van tĩnh mạch (>0,5 giây ở tĩnh mạch nông) và loại trừ huyết khối tĩnh mạch sâu.",
      "Phân độ lâm sàng CEAP (C0 đến C6) để lựa chọn mức điều trị phù hợp."
    ],
    "myths": [
      {
        "myth": "Ngâm chân nước thật nóng hoặc xoa bóp dầu nóng mạnh vào búi tĩnh mạch giúp tan máu ứ.",
        "fact": "Nhiệt độ cao làm giãn tĩnh mạch nặng hơn khiến máu ứ nhiều hơn; xoa bóp mạnh lên búi tĩnh mạch viêm hoặc có cục máu đông có thể làm bong huyết khối rất nguy hiểm."
      },
      {
        "myth": "Uống thuốc tăng bền thành mạch hoặc bôi kem là làm biến mất hoàn toàn búi tĩnh mạch đã giãn to.",
        "fact": "Thuốc trợ tĩnh mạch chỉ giúp giảm triệu chứng nặng mỏi chân; van tĩnh mạch đã hỏng thực thể không thể tự hồi phục bằng thuốc bôi/uống."
      }
    ],
    "doctorQuestions": [
      "Kết quả siêu âm Doppler mạch máu chân của tôi đang ở phân độ CEAP mấy?",
      "Tôi nên chọn vớ áp lực y khoa loại dài tới gối hay đùi và mức áp lực (mmHg) bao nhiêu?",
      "Tình trạng của tôi chỉ cần điều trị bảo tồn hay đã có chỉ định can thiệp laser/sóng cao tần?"
    ],
    "sources": "NICE Guideline CG168 (Varicose Veins, 2013–2023); Society for Vascular Surgery (SVS, 2023); NHS (2024).",
    "relatedNutrients": [
      "fiber",
      "water-electrolytes",
      "magnesium"
    ],
    "relatedTips": [
      "desk-ergonomics",
      "zone2-cardio",
      "venous-calf-pump-elevation"
    ],
    "relatedDrugs": ["drug-doacs","drug-cocs"],
    "homeMonitoring": "Quan sát mức độ phù mắt cá chân cuối ngày, sự đổi màu da sạm nâu vùng cổ chân và cảm giác đau căng bắp chân.",
    "doDont": {
      "do": [
        "Tập bài bơm cơ bắp chân (nhón gót), đi bộ đều đặn, kê cao chân hơn mức tim 15–20 phút buổi tối và mang vớ áp lực y khoa đúng cỡ nếu bác sĩ chỉ định",
        "Duy trì cân nặng hợp lý và tránh đứng/ngồi bất động quá 45–60 phút"
      ],
      "dont": [
        "Không ngâm chân nước quá nóng kéo dài hoặc ngồi bắt chéo chân nhiều giờ",
        "Không bỏ qua dấu hiệu sưng đau nóng đỏ đột ngột một bên bắp chân (cấp cứu loại trừ huyết khối tĩnh mạch sâu DVT)"
      ]
    }
  },
  {
    "id": "cataract",
    "name": "Đục thủy tinh thể",
    "enName": "Age-Related Cataract",
    "icd": "ICD-11: 9B10",
    "system": "Sinh sản – Lão khoa",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "WHO xác định đục thủy tinh thể là nguyên nhân hàng đầu gây mù lòa có thể phòng chữa được trên toàn cầu (chiếm ~50% các ca mù lòa ở người lớn tuổi, ảnh hưởng >94 triệu người bị suy giảm thị lực nặng).",
      "vietnam": "Rất phổ biến ở người trên 60 tuổi tại Việt Nam (tỷ lệ tăng nhanh sau 65 tuổi), đặc biệt ở người lao động ngoài trời tiếp xúc tia UV lâu năm hoặc mắc đái tháo đường.",
      "riskGroups": "Người ≥60 tuổi, người đái tháo đường, người tiếp xúc nắng gắt không đeo kính chống UV, người hút thuốc lá, người dùng thuốc nhỏ mắt hoặc thuốc uống chứa corticoid kéo dài."
    },
    "pathogenesis": "Protein trong thấu kính tự nhiên của mắt (thủy tinh thể) bị biến tính và kết tụ dần theo tuổi tác và stress oxy hóa (tia UV, đường huyết cao), làm thấu kính mất độ trong suốt và cản trở ánh sáng hội tụ lên võng mạc.",
    "nonModifiable": [
      "Lão hóa tự nhiên của thủy tinh thể theo tuổi.",
      "Tiền sử chấn thương mắt hoặc di truyền."
    ],
    "modifiable": [
      "Tiếp xúc tia cực tím (UV) ánh nắng mặt trời kéo dài không đeo kính râm chuẩn UV400.",
      "Hút thuốc lá, kiểm soát đường huyết kém ở người đái tháo đường và lạm dụng thuốc nhỏ mắt chứa corticoid."
    ],
    "symptoms": [
      "Nhìn mờ dần không đau như có màn sương phủ trước mắt, màu sắc nhạt/ngả vàng hơn trước.",
      "Chói lóa nặng khi gặp đèn pha xe buổi tối hoặc ánh nắng gắt, nhìn thấy quầng sáng quanh bóng đèn, phải đổi độ kính liên tục."
    ],
    "redFlags": [
      "Mất thị lực đột ngột, đau nhức mắt dữ dội kèm nhức đầu và buồn nôn (nguy cơ tăng nhãn áp cấp hoặc bong võng mạc — cấp cứu mắt ngay).",
      "Thấy chớp sáng liên tục hoặc màn đen che khuất một phần tầm nhìn."
    ],
    "management": [
      "Phẫu thuật Phaco thay thủy tinh thể nhân tạo là phương pháp duy nhất, an toàn và hiệu quả cao (Mức A — WHO/AAO) để khôi phục thị lực khi nhìn mờ bắt đầu ảnh hưởng sinh hoạt/lái xe — hiện không có thuốc nhỏ mắt nào làm tan đục thủy tinh thể.",
      "Phòng ngừa làm chậm tiến triển: đeo kính râm chống tia UV 100% (UV400) khi ra nắng, đội mũ rộng vành, bỏ thuốc lá và kiểm soát tốt đường huyết (Mức A).",
      "Khám mắt định kỳ mỗi 1–2 năm sau tuổi 60 để phát hiện đồng thời glôcôm và thoái hóa hoàng điểm."
    ],
    "diagnostics": [
      "Đo thị lực, đo nhãn áp và khám sinh hiển vi đèn khe sau khi nhỏ giãn đồng tử tại chuyên khoa mắt.",
      "Siêu âm mắt B-scan và chụp OCT đáy mắt trước mổ để đảm bảo võng mạc vẫn khỏe mạnh."
    ],
    "myths": [
      {
        "myth": "Phải đợi thủy tinh thể 'chín già' nhìn không thấy gì nữa mới được đi mổ.",
        "fact": "Với công nghệ phẫu thuật Phaco hiện đại, để quá chín khiến nhân cứng làm cuộc mổ khó hơn và dễ biến chứng tăng nhãn áp; nên mổ ngay khi thị lực giảm gây bất tiện sinh hoạt."
      },
      {
        "myth": "Nhỏ thuốc mắt 'làm tan cườm khô' hoặc uống thực phẩm bổ sung giúp chữa khỏi đục thủy tinh thể không cần mổ.",
        "fact": "Chưa có bất kỳ loại thuốc nhỏ mắt hay viên uống nào được FDA/WHO chứng minh làm trong lại thủy tinh thể đã đục."
      }
    ],
    "doctorQuestions": [
      "Mức độ đục thủy tinh thể của tôi đã phù hợp để phẫu thuật Phaco chưa hay nên theo dõi thêm?",
      "Đáy mắt và võng mạc của tôi có khỏe mạnh không để tiên lượng thị lực sau mổ?",
      "Giữa thủy tinh thể nhân tạo đơn tiêu và đa tiêu, loại nào phù hợp nhất với thói quen sinh hoạt của tôi?"
    ],
    "sources": "WHO World Report on Vision (2019–2023); AAO Cataract Preferred Practice Pattern (2021); NHS (2024).",
    "relatedNutrients": ["vitamin-c","vitamin-e","vitamin-a","lutein-zeaxanthin"],
    "relatedTips": ["sun-protection","periodic-screening","screening-65-plus","fall-prevention-elderly","first-aid-eye-chemical"],
    "relatedDrugs": ["drug-corticosteroids", "drug-eyedrops-steroid"],
    "homeMonitoring": "Khám mắt định kỳ mỗi 6–12 tháng để đánh giá thị lực và mức độ ảnh hưởng đến lái xe/đọc sách nhằm chọn thời điểm phẫu thuật Phaco phù hợp.",
    "doDont": {
      "do": [
        "Đeo kính râm chống tia UV400 khi ra nắng, kiểm soát tốt đường huyết và không hút thuốc lá",
        "Tuân thủ nhỏ thuốc kháng sinh/kháng viêm đúng lịch và đeo kính bảo vệ sau phẫu thuật thay thủy tinh thể"
      ],
      "dont": [
        "Không tin các loại thuốc nhỏ mắt quảng cáo 'làm tan đục thủy tinh thể không cần mổ' (chưa có thuốc nào được chứng minh)",
        "Không trì hoãn mổ quá muộn khi đục chín gây biến chứng tăng nhãn áp hoặc té ngã"
      ]
    }
  },
  {
    "id": "atrial-fibrillation",
    "name": "Rung nhĩ",
    "enName": "Atrial Fibrillation (AFib)",
    "icd": "ICD-11: BC81.3",
    "system": "Tim mạch – Chuyển hóa",
    "prevalenceLevel": "Phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Ảnh hưởng khoảng 50–60 triệu người toàn cầu (~1–2% dân số chung và tăng lên >8–10% ở người ≥80 tuổi), làm tăng nguy cơ đột quỵ thiếu máu não gấp 5 lần (AHA/ACC 2023; ESC 2024).",
      "vietnam": "Là rối loạn nhịp tim kéo dài phổ biến nhất tại các viện tim mạch Việt Nam ở người trên 60 tuổi có tăng huyết áp, bệnh van tim hoặc cường giáp.",
      "riskGroups": "Người ≥65 tuổi, người tăng huyết áp lâu năm, suy tim, bệnh mạch vành, cường giáp, ngưng thở khi ngủ tắc nghẽn (OSA), người uống nhiều rượu bia."
    },
    "pathogenesis": "Hoạt động điện học hỗn loạn tại hai tâm nhĩ khiến tâm nhĩ rung nhanh bất thường thay vì co bóp hiệu quả. Máu ứ đọng tại tiểu nhĩ trái dễ hình thành cục máu đông, có thể trôi lên làm tắc động mạch não gây đột quỵ nặng.",
    "nonModifiable": [
      "Tuổi cao và bệnh lý cấu trúc/van tim nền.",
      "Yếu tố di truyền."
    ],
    "modifiable": [
      "Tăng huyết áp chưa kiểm soát, béo phì và ngưng thở khi ngủ.",
      "Uống rượu bia (kể cả uống lượng vừa thường xuyên hoặc uống say đột ngột — 'holiday heart syndrome').",
      "Cường giáp chưa điều trị và hút thuốc lá."
    ],
    "symptoms": [
      "Hồi hộp, tim đập nhanh loạn nhịp (lúc nhanh lúc chậm, cảm giác 'hụt nhịp' hoặc 'đánh trống ngực').",
      "Mệt mỏi, giảm sức bền, khó thở nhẹ khi gắng sức, choáng váng; khoảng 20–30% hoàn toàn không triệu chứng."
    ],
    "redFlags": [
      "Méo miệng, yếu liệt tay chân một bên, nói ngọng đột ngột (dấu hiệu đột quỵ do cục máu đông — gọi cấp cứu 115 ngay lập tức).",
      "Đau thắt ngực dữ dội, khó thở nhiều hoặc ngất xỉu."
    ],
    "management": [
      "Đánh giá nguy cơ đột quỵ bằng thang điểm CHA2DS2-VA (ESC 2024, đã bỏ tiêu chí giới tính nữ; tương đương CHA2DS2-VASc ở ACC/AHA 2023) để dùng thuốc chống đông đường uống chuẩn (DOAC hoặc Warfarin) khi có chỉ định — giúp giảm ~65% nguy cơ đột quỵ (Mức A).",
      "Kiểm soát chặt huyết áp, giảm ≥10% cân nặng nếu thừa cân, cắt giảm tối đa rượu bia và điều trị ngưng thở khi ngủ giúp giảm mạnh gánh nặng cơn rung nhĩ (Mức A).",
      "Tập thói quen tự bắt mạch cổ tay hoặc kiểm tra cảnh báo nhịp không đều nếu dùng đồng hồ thông minh."
    ],
    "diagnostics": [
      "Điện tâm đồ 12 chuyển đạo (ECG): Chuẩn vàng xác định rung nhĩ (mất sóng P, khoảng RR hoàn toàn không đều).",
      "Holter ECG 24–72 giờ (hoặc miếng dán theo dõi nhịp): Phát hiện rung nhĩ kịch phát thoáng qua.",
      "Siêu âm tim, TSH tuyến giáp và xét nghiệm chức năng thận (eGFR) để chọn liều thuốc chống đông an toàn."
    ],
    "myths": [
      {
        "myth": "Chỉ cần uống Aspirin hằng ngày là đủ phòng ngừa đột quỵ cho người bị rung nhĩ.",
        "fact": "Hướng dẫn AHA/ESC khẳng định Aspirin đơn độc KHÔNG đủ hiệu quả phòng đột quỵ do rung nhĩ trong khi vẫn gây nguy cơ chảy máu; cần thuốc chống đông thực thụ khi có chỉ định."
      },
      {
        "myth": "Người bị rung nhĩ phải tuyệt đối kiêng cà phê suốt đời.",
        "fact": "Các nghiên cứu lâm sàng lớn gần đây cho thấy tiêu thụ cà phê vừa phải (1–2 tách/ngày) không làm tăng nguy cơ cơn rung nhĩ ở đa số người bệnh (trừ người cá nhân thấy rõ kích phát), trong khi rượu bia mới là tác nhân kích phát mạnh."
      }
    ],
    "doctorQuestions": [
      "Điểm nguy cơ đột quỵ CHA2DS2-VA của tôi là bao nhiêu và tôi có cần uống thuốc chống đông không?",
      "Nếu dùng thuốc chống đông, tôi cần lưu ý tương tác với thực phẩm (như rau xanh với Warfarin) hay thuốc giảm đau nào?",
      "Chiến lược điều trị của tôi là kiểm soát tần số tim hay kiểm soát nhịp (chuyển nhịp/triệt đốt)?"
    ],
    "sources": "ESC Guidelines for Management of Atrial Fibrillation (2024); ACC/AHA AFib Guideline (2023).",
    "relatedNutrients": ["potassium","magnesium","vitamin-k2","omega3","caffeine","nattokinase"],
    "relatedTips": ["dash-sodium","periodic-screening","first-aid-stroke-befast","first-aid-chest-pain-acs","screening-65-plus","home-bp-protocol","post-stroke-rehab-basics","first-aid-electric-shock","first-aid-syncope"],
    "relatedDrugs": [
      "drug-warfarin",
      "drug-doacs",
      "drug-antiplatelets",
      "drug-ccb-betablocker",
      "drug-herbal-tcm"
    ],
    "homeMonitoring": "Tự bắt mạch hoặc dùng máy đo huyết áp có cảnh báo nhịp không đều; kiểm tra INR định kỳ (nếu uống Warfarin) hoặc chức năng thận eGFR mỗi 6–12 tháng (nếu uống DOACs).",
    "doDont": {
      "do": [
        "Uống thuốc chống đông đều đặn đúng giờ để phòng đột quỵ và kiểm soát tốt huyết áp, cân nặng, ngưng thở khi ngủ",
        "Hạn chế tối đa rượu bia (rượu là yếu tố kích phát cơn rung nhĩ rất mạnh)"
      ],
      "dont": [
        "Tuyệt đối không tự ý ngưng thuốc chống đông khi thấy tim đập đều trở lại",
        "Không tự mua thuốc giảm đau NSAIDs hay thảo dược làm tăng nguy cơ chảy máu"
      ]
    }
  },
  {
    "id": "hemorrhoids",
    "name": "Bệnh trĩ",
    "enName": "Hemorrhoids",
    "icd": "ICD-11: DB60",
    "system": "Tiêu hóa",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Ước tính ảnh hưởng 4–15% dân số có triệu chứng và tới ~50% người trưởng thành trên 50 tuổi từng gặp triệu chứng trĩ ít nhất một lần (ASCRS / NIH NIDDK).",
      "vietnam": "Rất phổ biến ở dân văn phòng ngồi nhiều, tài xế, phụ nữ mang thai/sau sinh và người ăn ít chất xơ; nhiều trường hợp ngại đi khám sớm nên để tiến triển độ 3–4.",
      "riskGroups": "Người táo bón mạn tính, thói quen ngồi bồn cầu lâu dùng điện thoại, phụ nữ mang thai, người béo phì, người lao động khuân vác nặng."
    },
    "pathogenesis": "Sự giãn phồng và sa xuống của đám rối tĩnh mạch vùng ống hậu môn – trực tràng (trĩ nội trên đường lược, trĩ ngoại dưới đường lược) do tăng áp lực kéo dài trong ổ bụng và tĩnh mạch trực tràng.",
    "nonModifiable": [
      "Lão hóa làm lỏng lẻo mô nâng đỡ vùng hậu môn.",
      "Áp lực cơ học trong thai kỳ."
    ],
    "modifiable": [
      "Táo bón, rặn mạnh khi đại tiện và ngồi bồn cầu lâu (>5–10 phút, đặc biệt vừa đi vệ sinh vừa xem điện thoại).",
      "Khẩu phần thiếu chất xơ (<25g/ngày), uống ít nước và ngồi làm việc liên tục nhiều giờ."
    ],
    "symptoms": [
      "Đi ngoài ra máu đỏ tươi (dính giấy vệ sinh hoặc nhỏ giọt cuối bãi), thường KHÔNG đau ở trĩ nội.",
      "Sa búi trĩ khi rặn (tự co lên ở độ 2, phải đẩy tay ở độ 3, sa thường trực ở độ 4), ngứa rát ẩm ướt vùng hậu môn.",
      "Đau dữ dội đột ngột kèm khối cứng tím sẫm ở rìa hậu môn (trĩ ngoại tắc mạch)."
    ],
    "redFlags": [
      "Đi ngoài ra máu ở người ≥45 tuổi hoặc kèm thay đổi thói quen đại tiện, phân dẹt, sụt cân, thiếu máu (BẮT BUỘC nội soi đại tràng để loại trừ ung thư đại trực tràng — không tự quy hết cho bệnh trĩ).",
      "Chảy máu ồ ạt gây chóng mặt, vã mồ hôi hoặc búi trĩ sa nghẹt sưng tím đau dữ dội."
    ],
    "management": [
      "Nền tảng số 1 cho trĩ độ 1–2: tăng chất xơ lên 25–30g/ngày (kết hợp vỏ hạt mã đề psyllium nếu cần), uống đủ nước và giới hạn thời gian ngồi bồn cầu <5 phút, không rặn mạnh (Mức A — ASCRS/ACG).",
      "Ngâm hậu môn nước ấm sạch (sitz bath) 10–15 phút × 2 lần/ngày giúp dịu đau và giảm co thắt cơ vòng; kê ghế nhỏ dưới chân khi đi vệ sinh giúp thẳng góc trực tràng (Mức B).",
      "Thủ thuật ngoại trú (thắt vòng cao su) hoặc phẫu thuật khi trĩ độ 3–4 không đáp ứng điều trị bảo tồn."
    ],
    "diagnostics": [
      "Khám hậu môn – trực tràng và soi ống hậu môn: Đánh giá trực tiếp trĩ nội/ngoại và phân độ 1–4.",
      "Nội soi đại trực tràng toàn bộ: Chỉ định cho người ≥45 tuổi hoặc có yếu tố nguy cơ/dấu hiệu báo động để loại trừ polyp hay ung thư đại trực tràng."
    ],
    "myths": [
      {
        "myth": "Cứ đi ngoài ra máu đỏ tươi là chắc chắn do bệnh trĩ, chỉ cần mua thuốc đặt hậu môn.",
        "fact": "Ung thư trực tràng giai đoạn sớm cũng gây đi ngoài ra máu đỏ tươi giống hệt bệnh trĩ; người trên 45 tuổi hoặc chảy máu kéo dài bắt buộc phải khám và nội soi loại trừ."
      },
      {
        "myth": "Đắp thuốc nam bí truyền 'làm rụng búi trĩ' tại nhà sẽ khỏi tận gốc không cần phẫu thuật.",
        "fact": "Nhiều bài thuốc đắp không kiểm soát chứa hóa chất ăn mòn gây hoại tử nặng vùng hậu môn, nhiễm trùng tầng sinh môn và hẹp hậu môn vĩnh viễn."
      }
    ],
    "doctorQuestions": [
      "Tình trạng của tôi là trĩ nội hay trĩ ngoại, đang ở độ mấy?",
      "Với độ tuổi và triệu chứng của tôi, tôi có cần nội soi đại trực tràng để loại trừ nguyên nhân khác không?",
      "Tôi có thể kiểm soát bằng chất xơ và thuốc hay cần thủ thuật thắt vòng cao su?"
    ],
    "sources": "ASCRS Clinical Practice Guidelines for Hemorrhoids (2024); NIH NIDDK; NHS.",
    "relatedNutrients": ["fiber","water-electrolytes","psyllium","prebiotics-inulin"],
    "relatedTips": [
      "fiber-first",
      "hydration-habit",
      "desk-ergonomics",
      "venous-calf-pump-elevation"
    ],
    "relatedDrugs": ["drug-nsaids","drug-antiplatelets"],
    "homeMonitoring": "Theo dõi màu sắc phân, tình trạng chảy máu khi đại tiện và độ sa búi trĩ; nội soi đại tràng tầm soát nếu ≥45 tuổi hoặc có thay đổi thói quen đại tiện.",
    "doDont": {
      "do": [
        "Ăn đủ 25–30 g chất xơ/ngày, uống đủ nước, ngâm hậu môn nước ấm 10–15 phút khi sưng đau và giữ thời gian đi vệ sinh dưới 5 phút",
        "Đi khám chuyên khoa nếu chảy máu tái diễn gây thiếu máu hoặc búi trĩ sa không tự co lên"
      ],
      "dont": [
        "Không ngồi rặn lâu hoặc mang điện thoại vào nhà vệ sinh",
        "Không tự đắp thuốc nam/thuốc ăn mòn gây hoại tử và hẹp hậu môn"
      ]
    }
  },
  {
    "id": "copd",
    "name": "Bệnh phổi tắc nghẽn mạn tính (COPD)",
    "enName": "Chronic Obstructive Pulmonary Disease",
    "icd": "ICD-11: CA22",
    "system": "Hô hấp – Miễn dịch",
    "prevalenceLevel": "Phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "WHO ghi nhận COPD là nguyên nhân gây tử vong đứng thứ 3 toàn cầu với khoảng 3,2 triệu ca tử vong mỗi năm.",
      "vietnam": "Theo WHO và Hội Hô hấp Việt Nam, tỷ lệ mắc COPD ở người ≥40 tuổi tại Việt Nam là 4,2% (nam 7,1%, nữ 1,9%), gắn liền với tỷ lệ hút thuốc lá cao và tiếp xúc khói bếp/bụi nghề nghiệp.",
      "riskGroups": "Người ≥40 tuổi có tiền sử hút thuốc lá/thuốc lào (kể cả hút thụ động), người tiếp xúc lâu dài khói bếp than/củi trong không gian kín, bụi nghề nghiệp và ô nhiễm không khí."
    },
    "pathogenesis": "Phản ứng viêm mạn tính đường thở nhỏ và phá hủy vách phế nang (khí phế thũng) do phơi nhiễm hạt bụi/khí độc kéo dài, dẫn đến tắc nghẽn luồng khí tiến triển và không hồi phục hoàn toàn.",
    "nonModifiable": [
      "Tuổi cao, tiền sử phát triển phổi kém thời thơ ấu hoặc thiếu men Alpha-1 antitrypsin di truyền (hiếm)."
    ],
    "modifiable": [
      "Hút thuốc lá, thuốc lào (nguyên nhân hàng đầu chiếm ~80–90% ca bệnh).",
      "Phơi nhiễm khói bếp sinh khối (than, củi), bụi nghề nghiệp và ô nhiễm bụi mịn PM2.5."
    ],
    "symptoms": [
      "Ho mạn tính kéo dài nhiều tháng/năm, khạc đờm đặc biệt vào buổi sáng (thường bị chủ quan gọi là 'ho do hút thuốc').",
      "Khó thở tiến triển tăng dần: ban đầu khi leo cầu thang/đi nhanh, về sau khó thở ngay cả khi sinh hoạt nhẹ."
    ],
    "redFlags": [
      "Khó thở tăng vọt, thở nhanh nông, co kéo cơ hô hấp phụ, nói ngắt quãng.",
      "Đờm tăng nhiều và đổi màu vàng/xanh đặc kèm sốt (đợt cấp COPD bội nhiễm).",
      "Môi/đầu ngón tay tím tái, lơ mơ hoặc SpO2 tụt thấp (<88–90%) — gọi cấp cứu 115 ngay."
    ],
    "management": [
      "Cai thuốc lá/thuốc lào hoàn toàn là can thiệp DUY NHẤT làm chậm rõ rệt tốc độ suy giảm chức năng phổi và giảm tử vong (Mức A — GOLD 2024).",
      "Sử dụng đúng kỹ thuật thuốc hít giãn phế quản tác dụng kéo dài (LABA/LAMA ± ICS) hằng ngày theo phác đồ GOLD kết hợp phục hồi chức năng hô hấp (tập thở chúm môi, đi bộ đều) (Mức A).",
      "Tiêm đầy đủ vắc-xin cúm hằng năm, vắc-xin phế cầu, RSV và ho gà (Tdap) để phòng đợt cấp nhập viện (Mức A — GOLD 2024)."
    ],
    "diagnostics": [
      "Đo hô hấp ký (Spirometry) sau test giãn phế quản: Chuẩn vàng bắt buộc để chẩn đoán xác định khi tỷ số FEV1/FVC <0,70.",
      "Thang điểm đánh giá triệu chứng mMRC và CAT kết hợp tiền sử đợt cấp để phân nhóm điều trị (GOLD A, B, E).",
      "Chụp X-quang ngực hoặc CT ngực liều thấp (loại trừ ung thư phổi/lao phổi đi kèm ở người hút thuốc lâu năm)."
    ],
    "myths": [
      {
        "myth": "Ho khạc đờm buổi sáng ở người hút thuốc lâu năm là bình thường, không phải bệnh.",
        "fact": "Đây là dấu hiệu kinh điển của viêm phế quản mạn/COPD giai đoạn sớm; đo hô hấp ký sớm giúp điều trị bảo tồn chức năng phổi trước khi quá muộn."
      },
      {
        "myth": "Bị COPD khó thở thì chỉ nên ngồi yên một chỗ, tránh tập thể dục.",
        "fact": "Phục hồi chức năng hô hấp và vận động đều đặn giúp tăng sức bền cơ hô hấp, giảm cảm giác khó thở và giảm tỷ lệ tái nhập viện rất rõ rệt."
      }
    ],
    "doctorQuestions": [
      "Chỉ số FEV1 sau test giãn phế quản của tôi hiện đạt bao nhiêu phần trăm và thuộc nhóm GOLD nào?",
      "Tôi có thể được hỗ trợ chương trình cai thuốc lá chuẩn và hướng dẫn bài tập thở chúm môi không?",
      "Những loại vắc-xin hô hấp nào tôi cần tiêm trong năm nay để phòng đợt cấp?"
    ],
    "sources": "GOLD Global Strategy for COPD (2025–2026); WHO Vietnam COPD Profile (2024); Bộ Y tế Việt Nam – Hướng dẫn chẩn đoán và điều trị COPD (2023).",
    "relatedNutrients": [
      "protein",
      "vitamin-d3",
      "vitamin-c",
      "nac"
    ],
    "relatedTips": ["hand-hygiene-vaccine","breathing-stress","zone2-cardio","screening-50-64","high-risk-vaccination-screening"],
    "relatedDrugs": ["drug-corticosteroids", "drug-inhalers"],
    "homeMonitoring": "Theo dõi mức độ khó thở (thang mMRC), màu sắc đờm hằng ngày và số đợt cấp trong năm; tái khám hô hấp định kỳ kiểm tra kỹ thuật hít thuốc và đo hô hấp ký.",
    "doDont": {
      "do": [
        "Cai thuốc lá hoàn toàn (biện pháp duy nhất làm chậm tốc độ suy giảm chức năng phổi), dùng đúng ống hít giãn phế quản hằng ngày",
        "Tiêm phòng đầy đủ vắc-xin Cúm hằng năm, Phế cầu và RSV (nếu ≥60 tuổi theo tư vấn bác sĩ) và tập phục hồi chức năng hô hấp"
      ],
      "dont": [
        "Không tự ý dùng thuốc an thần/thuốc ngủ làm ức chế trung tâm hô hấp",
        "Không bỏ qua dấu hiệu đờm tăng nhiều, chuyển màu vàng/xanh kèm khó thở tăng (cần xử trí đợt cấp sớm)"
      ]
    }
  },
  {
    "id": "depression",
    "name": "Rối loạn trầm cảm chủ yếu",
    "enName": "Major Depressive Disorder (MDD)",
    "icd": "ICD-11: 6A70",
    "system": "Thần kinh – Giấc ngủ",
    "prevalenceLevel": "Phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "WHO ước tính khoảng 3,8% dân số toàn cầu (~280 triệu người) sống chung với trầm cảm, trong đó khoảng 5% người trưởng thành và 5,7% người trên 60 tuổi.",
      "vietnam": "Theo Bộ Y tế Việt Nam, trầm cảm là một trong những rối loạn tâm thần phổ biến nhất (khoảng 2,4–3,5% dân số), đang gia tăng ở thanh thiếu niên, phụ nữ sau sinh và người cao tuổi nhưng tỷ lệ tiếp cận điều trị còn thấp do e ngại kỳ thị.",
      "riskGroups": "Người có tiền sử gia đình trầm cảm, phụ nữ giai đoạn sau sinh, người trải qua mất mát/sang chấn lớn, người mắc bệnh mạn tính/đau mạn tính và người bị mất ngủ kéo dài."
    },
    "pathogenesis": "Sự tương tác phức tạp giữa yếu tố di truyền, căng thẳng kéo dài (rối loạn trục HPA – cortisol), giảm tính dẻo thần kinh (BDNF) và mất cân bằng dẫn truyền thần kinh (serotonin, norepinephrine, dopamine) tại vỏ não trước trán và hệ viền.",
    "nonModifiable": [
      "Tiền sử gia đình có rối loạn trầm cảm hoặc rối loạn lưỡng cực.",
      "Tiền sử từng có một đợt trầm cảm trước đây."
    ],
    "modifiable": [
      "Thiếu ngủ mạn tính, cô lập xã hội và lạm dụng rượu bia/chất kích thích.",
      "Lối sống tĩnh tại hoàn toàn không vận động thể lực và căng thẳng không được chia sẻ."
    ],
    "symptoms": [
      "Khí sắc trầm buồn kéo dài gần như cả ngày hoặc mất hẳn hứng thú/niềm vui với mọi hoạt động từng yêu thích (kéo dài ≥2 tuần).",
      "Rối loạn giấc ngủ (mất ngủ hoặc ngủ li bì), thay đổi khẩu vị/cân nặng rõ rệt, kiệt sức mất năng lượng.",
      "Cảm giác vô dụng/tội lỗi quá mức, giảm tập trung/khó đưa ra quyết định, đôi khi biểu hiện bằng đau nhức cơ thể mơ hồ."
    ],
    "redFlags": [
      "Có ý nghĩ chán sống, muốn tự làm hại bản thân hoặc có kế hoạch tự sát (cần tìm hỗ trợ khẩn cấp ngay từ người thân, bác sĩ tâm thần, bệnh viện gần nhất hoặc gọi cấp cứu 115).",
      "Trầm cảm kèm ảo giác, hoang tưởng hoặc giai đoạn hưng phấn bất thường không cần ngủ nhiều ngày (cần đánh giá rối loạn lưỡng cực)."
    ],
    "management": [
      "Trầm cảm là bệnh lý y khoa CÓ THỂ ĐIỀU TRỊ HIỆU QUẢ: trị liệu tâm lý chuẩn (CBT, kích hoạt hành vi) cho mức nhẹ–trung bình, và phối hợp thuốc chống trầm cảm thế hệ mới (SSRI/SNRI) cho mức trung bình–nặng (Mức A — WHO/NICE/APA).",
      "Vận động thể lực đều đặn (đi bộ nhanh, chạy bộ, yoga, tập kháng lực) được phân tích gộp BMJ 2024 xác nhận có hiệu quả hỗ trợ giảm triệu chứng trầm cảm rất rõ rệt (Mức A).",
      "Duy trì giờ ngủ–thức cố định, phơi sáng buổi sáng và kết nối ít nhất một người tin cậy."
    ],
    "diagnostics": [
      "Thang sàng lọc PHQ-9 (0–27 điểm): 5–9 nhẹ, 10–14 trung bình, 15–19 khá nặng, ≥20 nặng — dùng để hỗ trợ đánh giá và theo dõi đáp ứng.",
      "Khám chuyên khoa Tâm thần theo tiêu chuẩn ICD-11 / DSM-5 (triệu chứng ≥2 tuần) kèm loại trừ suy giáp (TSH), thiếu máu và thiếu Vitamin B12/D3."
    ],
    "myths": [
      {
        "myth": "Trầm cảm chỉ là 'buồn vu vơ' hoặc thiếu ý chí, đi du lịch hay cố gắng vui lên là hết.",
        "fact": "Trầm cảm là rối loạn sinh học – tâm lý thực thụ ảnh hưởng cấu trúc và chức năng não bộ; lời khuyên 'hãy vui lên đi' không chữa được bệnh mà đôi khi làm người bệnh thêm cảm giác tội lỗi."
      },
      {
        "myth": "Khám bác sĩ tâm thần đồng nghĩa với 'bị điên' và uống thuốc sẽ làm đờ đẫn suốt đời.",
        "fact": "Khám sức khỏe tâm thần cũng bình thường như khám tim mạch hay nội tiết; thuốc chống trầm cảm thế hệ mới được thiết kế để khôi phục sự minh mẫn và cảm xúc bình thường, không gây nghiện."
      }
    ],
    "doctorQuestions": [
      "Mức độ trầm cảm hiện tại của tôi phù hợp bắt đầu bằng trị liệu tâm lý, thuốc hay kết hợp cả hai?",
      "Tôi có cần làm xét nghiệm tuyến giáp, Vitamin B12 hoặc Vitamin D để loại trừ yếu tố làm nặng mệt mỏi không?",
      "Nếu dùng thuốc, tôi cần theo dõi những gì trong 2–4 tuần đầu và tuyệt đối không được ngưng thuốc đột ngột như thế nào?"
    ],
    "sources": "WHO Fact Sheet: Depressive Disorder (2023); NICE Guideline NG222; BMJ Exercise for Depression Meta-analysis (2024).",
    "relatedNutrients": [
      "omega3",
      "vitamin-d3",
      "vitamin-b12",
      "vitamin-b9",
      "magnesium"
    ],
    "relatedTips": ["zone2-cardio","morning-sunlight","social-connection","sleep-hygiene","post-stroke-rehab-basics"],
    "relatedDrugs": ["drug-ssri-snri"],
    "homeMonitoring": "Tự chấm thang điểm PHQ-9 mỗi 2–4 tuần để theo dõi tiến triển, duy trì lịch tái khám tâm thần/tâm lý đều đặn và giữ kết nối với ít nhất một người thân tin cậy.",
    "doDont": {
      "do": [
        "Kiên trì dùng thuốc chống trầm cảm đủ 2–6 tuần để đánh giá hiệu quả kết hợp tâm lý trị liệu, vận động thể chất và phơi sáng buổi sáng",
        "Gọi ngay người thân, bác sĩ hoặc đường dây hỗ trợ khủng hoảng nếu xuất hiện ý nghĩ tự làm hại bản thân"
      ],
      "dont": [
        "Không tự ý ngưng thuốc chống trầm cảm đột ngột khi mới thấy khá hơn (dễ tái phát và gặp hội chứng cai thuốc)",
        "Không dùng rượu bia hay chất kích thích để tự giảm buồn chán"
      ]
    }
  },
  {
    "id": "hand-foot-mouth",
    "name": "Bệnh Tay chân miệng (Trẻ em)",
    "enName": "Hand, Foot and Mouth Disease (HFMD)",
    "icd": "ICD-11: 1F05.0",
    "system": "Nhi khoa",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Lưu hành rộng rãi tại khu vực Tây Thái Bình Dương và Đông Nam Á, chủ yếu ở trẻ dưới 5 tuổi do Coxsackievirus A16 và Enterovirus 71 (EV71).",
      "vietnam": "Tại Việt Nam, bệnh lưu hành quanh năm với 2 đỉnh dịch thường rơi vào tháng 3–5 và tháng 9–12; chủng EV71 là nguyên nhân chính gây biến chứng thần kinh và tim mạch nặng (Bộ Y tế VN — QĐ 292/QĐ-BYT ngày 06/02/2024).",
      "riskGroups": "Trẻ dưới 5 tuổi (đặc biệt dưới 3 tuổi), trẻ đi nhà trẻ/mẫu giáo và trẻ tiếp xúc trực tiếp với dịch tiết mũi họng hoặc phân của trẻ bệnh."
    },
    "pathogenesis": "Virus đường ruột (Enterovirus, hay gặp nhất là Coxsackie A16 và EV71) xâm nhập qua đường tiêu hóa, nhân lên ở niêm mạc hầu họng và ruột, sau đó lan theo đường máu gây phát ban dạng phỏng nước ở miệng, lòng bàn tay, bàn chân, mông. Chủng EV71 có thể xâm nhập thân não gây rối loạn thần kinh thực vật và phù phổi cấp.",
    "nonModifiable": [
      "Độ tuổi dưới 5 tuổi (miễn dịch đặc hiệu với các týp Enterovirus chưa đầy đủ)",
      "Mùa dịch và chủng virus lưu hành trong cộng đồng (nhất là đợt bùng phát EV71)"
    ],
    "modifiable": [
      "Rửa tay bằng xà phòng cho cả trẻ và người chăm sóc trước khi ăn, sau khi đi vệ sinh và thay tã",
      "Khử khuẩn đồ chơi, sàn nhà, tay nắm cửa bằng dung dịch Chloramin B hoặc Javel pha đúng nồng độ",
      "Cách ly trẻ bệnh tại nhà tối thiểu 10 ngày kể từ khi khởi phát để chặn lây lan tại lớp học"
    ],
    "symptoms": [
      "Sốt nhẹ đến sốt cao, mệt mỏi, biếng ăn, chảy nước miếng nhiều do đau loét miệng",
      "Nốt phỏng nước nhỏ (2–10 mm) không đau hoặc ít ngứa ở lòng bàn tay, lòng bàn chân, gối, khuỷu tay và mông",
      "Loét đỏ ở niêm mạc má, lợi, lưỡi khiến trẻ quấy khóc khi ăn thức ăn nóng hoặc chua"
    ],
    "redFlags": [
      "Giật mình chới với (đặc biệt lúc mới thiu thiu ngủ — chỉ cần xuất hiện <2 lần/30 phút đã thuộc Độ 2a cần đi khám/nhập viện ngay; ≥2 lần/30 phút là Độ 2b nặng hơn) — dấu hiệu sớm tổn thương thân não",
      "Sốt cao liên tục >39°C kéo dài trên 48 giờ hoặc không đáp ứng với Paracetamol",
      "Run chi, đi loạng choạng, yếu tay chân, rung giật nhãn cầu hoặc lừ đừ, ngủ gà",
      "Thở nhanh, thở rút lõm ngực, mạch nhanh (>150 lần/phút khi trẻ nằm yên không sốt), da nổi vân tím, vã mồ hôi lạnh"
    ],
    "management": [
      "Phân độ theo Quyết định 292/QĐ-BYT ngày 06/02/2024 (thay QĐ 1003/QĐ-BYT năm 2012): Độ 1 (chỉ loét miệng/phỏng nước da) theo dõi và chăm sóc tại nhà, tái khám mỗi 1–2 ngày trong 8 ngày đầu.",
      "Cho trẻ ăn thức ăn lỏng, nguội, dễ nuốt; hạ sốt bằng Paracetamol đúng liều theo cân nặng; bù nước điện giải bằng Oresol.",
      "Tuyệt đối không tự ý dùng kháng sinh (bệnh do virus); với phỏng nước còn nguyên giữ sạch khô tự nhiên, chỉ chấm sát khuẩn (Povidone-iodine hoặc xanh methylen) lên nốt phỏng đã vỡ để phòng bội nhiễm theo hướng dẫn Bộ Y tế.",
      "Từ Độ 2a trở lên (có giật mình <2 lần/30 phút, sốt trên 2 ngày hoặc >39°C, nôn nhiều, lừ đừ) bắt buộc nhập viện theo dõi sát."
    ],
    "diagnostics": [
      "Chẩn đoán chủ yếu dựa trên lâm sàng (phỏng nước đặc trưng vị trí tay–chân–miệng–mông) và yếu tố dịch tễ",
      "Phân độ lâm sàng Độ 1, 2a, 2b, 3, 4 theo Hướng dẫn chẩn đoán và điều trị của Bộ Y tế VN (Quyết định 292/QĐ-BYT ngày 06/02/2024)",
      "Xét nghiệm RT-PCR (phết họng/hậu môn) xác định EV71 chỉ định cho các ca nhập viện độ 2b–4"
    ],
    "myths": [
      {
        "myth": "Bôi dày xanh methylen lên toàn bộ nốt phỏng còn nguyên hoặc đắp lá dân gian giúp bệnh nhanh khỏi.",
        "fact": "Nốt phỏng nước còn nguyên tự khô và lành sau 7–10 ngày mà không để lại sẹo; tuyệt đối không đắp lá hay bôi dày che lấp dấu hiệu tổn thương. Theo QĐ 292/QĐ-BYT (06/02/2024), chỉ chấm dung dịch sát khuẩn (Povidone-iodine hoặc xanh methylen) vào các nốt phỏng đã vỡ để tránh bội nhiễm."
      },
      {
        "myth": "Trẻ bị tay chân miệng phải kiêng tắm và kiêng gió hoàn toàn.",
        "fact": "Kiêng tắm làm tăng nguy cơ bội nhiễm vi khuẩn ngoài da. Nên tắm nhẹ nhàng hàng ngày cho trẻ bằng nước ấm trong phòng kín gió, tránh chà xát làm vỡ phỏng nước."
      }
    ],
    "doctorQuestions": [
      "Con tôi hiện đang ở Độ mấy và lịch tái khám cụ thể trong 7 ngày tới là khi nào?",
      "Nếu trẻ xuất hiện cơn giật mình ban đêm, tôi cần ghi video lại và đưa đi cấp cứu ngay không?"
    ],
    "homeMonitoring": "Đo nhiệt độ mỗi 4–6 giờ, đếm nhịp thở khi trẻ nằm yên, quan sát sát dấu hiệu giật mình chới với lúc bắt đầu ngủ và lượng nước tiểu/lượng sữa uống hàng ngày trong 8 ngày đầu.",
    "doDont": {
      "do": [
        "Cho trẻ uống nước mát, sữa mát, cháo nguội chia nhiều bữa nhỏ",
        "Rửa tay bằng xà phòng sau mỗi lần chăm sóc trẻ và lau sạch đồ chơi"
      ],
      "dont": [
        "Không tự ý dùng kháng sinh, thuốc kháng viêm corticoid hoặc chọc vỡ phỏng nước",
        "Không cho trẻ đến trường/nhà trẻ trong ít nhất 10 ngày kể từ khi phát bệnh"
      ]
    },
    "sources": "Bộ Y tế Việt Nam — Hướng dẫn chẩn đoán và điều trị bệnh Tay chân miệng (Quyết định 292/QĐ-BYT, 06/02/2024); WHO Western Pacific HFMD Guide.",
    "relatedNutrients": [
      "oresol",
      "water-electrolytes",
      "zinc",
      "vitamin-c"
    ],
    "relatedTips": ["first-aid-fever-dengue","first-aid-ors-diarrhea","hand-hygiene-vaccine","first-aid-febrile-seizure"],
    "relatedDrugs": [
      "drug-paracetamol-otc"
    ]
  },
  {
    "id": "bronchiolitis-rsv",
    "name": "Viêm tiểu phế quản cấp (RSV ở trẻ nhỏ)",
    "enName": "Acute Bronchiolitis (RSV)",
    "icd": "ICD-11: CA41",
    "system": "Nhi khoa",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Nguyên nhân nhập viện hàng đầu ở trẻ dưới 1 tuổi trên toàn cầu; Virus hợp bào hô hấp (RSV) chiếm 60–80% các trường hợp (AAP / NICE NG9).",
      "vietnam": "Tại Việt Nam, dịch RSV thường tăng cao vào mùa mưa ở miền Nam và giai đoạn giao mùa thu–đông, đông–xuân ở miền Bắc, gây quá tải khoa nhi mỗi năm.",
      "riskGroups": "Trẻ dưới 2 tuổi (nguy cơ nặng cao nhất ở trẻ dưới 3–6 tháng), trẻ sinh non (<35 tuần), bệnh tim bẩm sinh, loạn sản phế quản phổi hoặc sống trong nhà có khói thuốc lá."
    },
    "pathogenesis": "Virus RSV (hoặc Rhinovirus, hMPV) gây viêm, phù nề niêm mạc và tăng tiết chất nhầy đặc ở các tiểu phế quản đường kính rất nhỏ của trẻ nhũ nhi, dẫn đến tắc nghẽn đường thở nhỏ, khò khè và giảm trao đổi oxy.",
    "nonModifiable": [
      "Độ tuổi nhũ nhi (đường thở nhỏ tự nhiên rất dễ bít tắc khi phù nề)",
      "Tiền sử sinh non, bệnh tim bẩm sinh hoặc suy giảm miễn dịch"
    ],
    "modifiable": [
      "Nuôi con bằng sữa mẹ hoàn toàn trong 6 tháng đầu giúp tăng kháng thể bảo vệ hô hấp",
      "Tránh tuyệt đối khói thuốc lá thụ động trong gia đình",
      "Rửa tay sạch và đeo khẩu trang khi người lớn bị cảm cúm tiếp xúc với trẻ sơ sinh"
    ],
    "symptoms": [
      "Khởi đầu 1–3 ngày giống cảm lạnh thông thường: chảy mũi trong, nghẹt mũi, ho nhẹ, sốt nhẹ",
      "Sau đó ho tăng dần, thở nhanh, khò khè rõ (đỉnh điểm nặng nhất thường rơi vào ngày thứ 3–5)",
      "Bú kém hoặc bỏ bú do nghẹt mũi và mệt khi phải gắng sức thở"
    ],
    "redFlags": [
      "Rút lõm lồng ngực rõ, phập phồng cánh mũi, thở rên hoặc có cơn ngưng thở (đặc biệt ở trẻ <3 tháng)",
      "Nhịp thở nhanh vượt ngưỡng tuổi (≥60 lần/phút ở trẻ <2 tháng; ≥50 lần/phút ở trẻ 2–12 tháng)",
      "Tím tái môi/đầu chi, SpO2 <92%, li bì khó đánh thức",
      "Bú giảm trên 50% lượng thường ngày hoặc không có nước tiểu trong >6 giờ (dấu hiệu mất nước)"
    ],
    "management": ["Điều trị cốt lõi theo AAP và NICE NG9 (2024) là chăm sóc hỗ trợ: nhỏ nước muối sinh lý 0,9% làm thông thoáng mũi trước khi bú và ngủ, chia nhỏ cữ bú để tránh mất nước, giữ môi trường thoáng sạch.","Không khuyến cáo thường quy thuốc giãn phế quản (Salbutamol), Corticoid uống/khí dung hay kháng sinh vì bằng chứng mức A cho thấy không rút ngắn thời gian bệnh.","Nhập viện thở oxy khi SpO2 <92% hoặc có dấu hiệu suy hô hấp (rút lõm lồng ngực, ngưng thở, bỏ bú).","Dự phòng đặc hiệu RSV theo **AAP 2026**: khuyến cáo kháng thể đơn dòng (**Nirsevimab** hoặc **Clesrovimab**) cho trẻ nhũ nhi bước vào mùa RSV đầu tiên (nếu mẹ chưa tiêm vắc-xin **RSVpreF** khi mang thai tuần 32–36). Ghi chú thực hành VN: các chế phẩm dự phòng RSV hiện chưa thuộc chương trình TCMR bắt buộc tại VN, tiếp cận theo tư vấn bác sĩ nhi khoa/dịch vụ."],
    "diagnostics": [
      "Chẩn đoán lâm sàng dựa trên tuổi (<2 tuổi), tiền triệu viêm long hô hấp trên kèm khò khè và ran nổ/ran rít",
      "Đo độ bão hòa oxy qua da (SpO2) là thông số quan trọng nhất để quyết định nhập viện",
      "Không khuyến cáo chụp X-quang phổi hay xét nghiệm máu thường quy ở ca nhẹ điển hình (NICE NG9)"
    ],
    "myths": [
      {
        "myth": "Trẻ khò khè viêm tiểu phế quản cần khí dung thuốc giãn phế quản và uống kháng sinh mới nhanh khỏi.",
        "fact": "Hướng dẫn AAP và NICE NG9 khẳng định thuốc giãn phế quản, corticoid và kháng sinh không có hiệu quả trong viêm tiểu phế quản do virus điển hình và có thể gây nhịp tim nhanh, run tay."
      }
    ],
    "doctorQuestions": [
      "Nhịp thở hiện tại và SpO2 của bé có an toàn để theo dõi tại nhà không?",
      "Nếu ho và khò khè kéo dài sang tuần thứ 2 thì có bình thường không và khi nào cần tái khám?"
    ],
    "homeMonitoring": "Đếm nhịp thở đủ 60 giây khi trẻ ngủ yên không sốt, theo dõi số tã ướt mỗi ngày (tối thiểu 4–6 tã/24h) và quan sát hõm ức/bờ sườn khi trẻ hít vào.",
    "doDont": {
      "do": [
        "Làm sạch mũi bằng nước muối sinh lý 0,9% trước cữ bú",
        "Chia nhỏ cữ bú/bữa ăn và giữ trẻ nằm ngửa an toàn trên mặt phẳng"
      ],
      "dont": [
        "Không tự ý mua thuốc ho, thuốc kháng histamine, kháng sinh hoặc khí dung tại nhà khi chưa có chỉ định",
        "Không hút thuốc lá trong nhà hoặc xông tinh dầu nồng độ cao gần trẻ nhũ nhi"
      ]
    },
    "sources": "AAP RSV Policy Statement & Technical Report (2026); NICE Guideline NG9 (Bronchiolitis in children, cập nhật 2021–2024); Bộ Y tế VN.",
    "relatedNutrients": [
      "water-electrolytes",
      "vitamin-d3",
      "zinc"
    ],
    "relatedTips": [
      "hand-hygiene-vaccine",
      "first-aid-fever-dengue"
    ],
    "relatedDrugs": [
      "drug-paracetamol-otc",
      "drug-corticosteroids"
    ]
  },
  {
    "id": "pediatric-diarrhea",
    "name": "Tiêu chảy cấp ở trẻ em (Rotavirus / Nhiễm khuẩn)",
    "enName": "Acute Pediatric Gastroenteritis",
    "icd": "ICD-11: 1A40",
    "system": "Nhi khoa",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Theo WHO, tiêu chảy cấp vẫn là một trong những nguyên nhân hàng đầu gây mất nước nặng và nhập viện ở trẻ dưới 5 tuổi trên toàn cầu.",
      "vietnam": "Rotavirus là tác nhân phổ biến nhất gây tiêu chảy cấp nhập viện ở trẻ nhỏ tại Việt Nam; chương trình tiêm chủng mở rộng đã đưa vắc-xin Rotavirus uống vào lộ trình phòng bệnh cho trẻ dưới 6 tháng tuổi.",
      "riskGroups": "Trẻ 6–24 tháng tuổi, trẻ chưa uống vắc-xin Rotavirus, trẻ suy dinh dưỡng hoặc sử dụng nguồn nước/vệ sinh tay chưa đảm bảo."
    },
    "pathogenesis": "Virus (Rotavirus, Norovirus) hoặc vi khuẩn (E. coli, Shigella, Campylobacter) làm tổn thương tế bào nhung mao ruột non, giảm hấp thu nước–điện giải và gây bài tiết dịch ồ ạt vào lòng ruột, dẫn đến mất nước và rối loạn điện giải cấp.",
    "nonModifiable": [
      "Tuổi nhỏ (tỷ lệ nước cơ thể cao nên rất nhanh rơi vào mất nước nặng so với người lớn)"
    ],
    "modifiable": [
      "Uống đủ liều vắc-xin Rotavirus sớm trước 6 tháng tuổi",
      "Nuôi con bằng sữa mẹ và rửa tay xà phòng trước khi pha sữa, chế biến thức ăn",
      "Bù nước sớm bằng Oresol độ thẩm thấu thấp ngay từ những lần đi phân lỏng đầu tiên"
    ],
    "symptoms": [
      "Đi ngoài phân lỏng hoặc toàn nước ≥3 lần trong 24 giờ, có thể kèm nôn ói (đặc biệt trong 24–48 giờ đầu do Rotavirus)",
      "Sốt nhẹ đến vừa, đau bụng từng cơn, chán ăn",
      "Dấu hiệu mất nước sớm: khát nước uống háo hức, môi khô, tiểu ít hơn bình thường"
    ],
    "redFlags": [
      "Li bì, khó đánh thức, mắt trũng sâu, khóc không có nước mắt, nếp véo da mất rất chậm (>2 giây)",
      "Nôn ói liên tục không thể uống được Oresol hoặc nôn ra dịch xanh vàng",
      "Đi ngoài phân có máu tươi hoặc chất nhầy máu kèm sốt cao (nghi lỵ trực khuẩn)",
      "Không tiểu trong >6 giờ (trẻ nhỏ) hoặc >8 giờ (trẻ lớn), chân tay lạnh, mạch nhanh yếu"
    ],
    "management": [
      "Tuân thủ 4 nguyên tắc vàng của WHO/UNICEF và Bộ Y tế VN: (1) Bù nước sớm bằng Oresol độ thẩm thấu thấp (245 mOsm/L), pha đúng thể tích nước in trên gói, cho uống từng thìa nhỏ liên tục sau mỗi lần đi lỏng; (2) Bổ sung Kẽm 10–14 ngày (10 mg/ngày cho trẻ <6 tháng;",
      "20 mg/ngày cho trẻ ≥6 tháng) giúp rút ngắn thời gian tiêu chảy và giảm tái phát; (3) Tiếp tục bú mẹ và ăn đủ dinh dưỡng, không bắt trẻ nhịn ăn; (4) Không dùng thuốc cầm tiêu chảy (Loperamide) và chỉ dùng kháng sinh khi có chỉ định bác sĩ (phân máu, tả)."
    ],
    "diagnostics": [
      "Đánh giá mức độ mất nước theo phân độ A (chưa mất nước), B (có mất nước), C (mất nước nặng) của WHO",
      "Soi phân/cấy phân chỉ định khi phân có máu, sốt cao kéo dài, tiêu chảy >7 ngày hoặc trẻ suy giảm miễn dịch"
    ],
    "myths": [
      {
        "myth": "Trẻ bị tiêu chảy cần pha Oresol đặc hơn hoặc chia nửa gói cho dễ uống.",
        "fact": "Pha sai tỷ lệ nước làm tăng áp suất thẩm thấu, kéo thêm nước vào lòng ruột khiến tiêu chảy nặng hơn và có nguy cơ tăng natri máu gây co giật. Luôn pha trọn 1 gói với đúng lượng nước ghi trên bao bì."
      },
      {
        "myth": "Cho trẻ uống thuốc cầm tiêu chảy (như Loperamide) để ngưng đi ngoài ngay.",
        "fact": "Chống chỉ định tuyệt đối ở trẻ nhỏ vì thuốc làm liệt nhu động ruột, giữ độc tố/vi khuẩn trong ruột và có thể gây tắc ruột hoặc ức chế thần kinh trung ương."
      }
    ],
    "doctorQuestions": [
      "Con tôi đang ở mức độ mất nước nào và cần uống bao nhiêu ml Oresol sau mỗi lần đi ngoài?",
      "Bé có cần bổ sung Kẽm đủ 10–14 ngày và men vi sinh chủng đặc hiệu (LGG hoặc S. boulardii) không?"
    ],
    "homeMonitoring": "Ghi lại số lần đi ngoài, tính chất phân (có máu hay không), số lần nôn, số tã ướt và tổng lượng Oresol trẻ uống được mỗi 4–6 giờ.",
    "doDont": {
      "do": [
        "Pha nguyên gói Oresol chuẩn WHO (245 mOsm/L) đúng lượng nước lọc đun sôi để nguội",
        "Cho ăn cháo thịt/cá nấu nhừ, sữa mẹ bình thường; bổ sung Kẽm theo cân nặng/tuổi"
      ],
      "dont": [
        "Không tự ý dùng thuốc cầm tiêu chảy, kháng sinh hoặc nước ngọt có ga/nước ép đóng hộp để bù nước",
        "Không bắt trẻ kiêng ăn kéo dài gây suy dinh dưỡng sau tiêu chảy"
      ]
    },
    "sources": "WHO/UNICEF Clinical Management of Acute Diarrhoea (2024); Bộ Y tế VN – Hướng dẫn xử trí tiêu chảy trẻ em (2020); Cochrane Probiotics Review (2020).",
    "relatedNutrients": ["oresol","zinc","probiotics","water-electrolytes","colostrum"],
    "relatedTips": ["first-aid-ors-diarrhea","hand-hygiene-vaccine","first-aid-methanol-food-poisoning"],
    "relatedDrugs": [
      "drug-paracetamol-otc"
    ]
  },
  {
    "id": "acute-otitis-media",
    "name": "Viêm tai giữa cấp (Trẻ em & Người lớn)",
    "enName": "Acute Otitis Media (AOM)",
    "icd": "ICD-11: AB00",
    "system": "Nhi khoa",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Khoảng 80% trẻ em từng mắc ít nhất 1 đợt viêm tai giữa cấp trước 3 tuổi; đây là lý do kê đơn kháng sinh nhi khoa phổ biến nhất toàn cầu (AAP / NICE NG91).",
      "vietnam": "Thường xuất hiện sau đợt viêm mũi họng cấp hoặc cúm mùa ở trẻ đi nhà trẻ; tình trạng lạm dụng kháng sinh phổ rộng và nhỏ thuốc không rõ nguồn gốc vào tai vẫn còn phổ biến.",
      "riskGroups": "Trẻ 6–24 tháng tuổi (vòi nhĩ ngắn và nằm ngang), trẻ bú bình ở tư thế nằm ngửa, trẻ tiếp xúc khói thuốc lá thụ động hoặc có tiền sử viêm mũi dị ứng/VA quá phát."
    },
    "pathogenesis": "Viêm mũi họng do virus làm phù nề và tắc vòi nhĩ (Eustachian tube), gây ứ dịch trong hòm nhĩ và tạo điều kiện cho vi khuẩn (Streptococcus pneumoniae, Haemophilus influenzae, Moraxella catarrhalis) phát triển gây phồng màng nhĩ và đau tai dữ dội.",
    "nonModifiable": [
      "Cấu trúc giải phẫu vòi nhĩ ngắn, rộng và nằm ngang ở trẻ dưới 3 tuổi"
    ],
    "modifiable": [
      "Tiêm đầy đủ vắc-xin Phế cầu (PCV) và Cúm mùa hằng năm",
      "Không cho trẻ bú bình ở tư thế nằm ngửa; tránh hoàn toàn khói thuốc lá thụ động",
      "Nuôi con bằng sữa mẹ trong 6 tháng đầu"
    ],
    "symptoms": [
      "Đau tai đột ngột (tăng lên khi nằm ban đêm), trẻ nhỏ hay kéo tai, dụi tai, quấy khóc dữ dội",
      "Sốt, nghe kém tạm thời hoặc cảm giác đầy/ù tai sau vài ngày bị cảm lạnh nghẹt mũi",
      "Trường hợp thủng màng nhĩ tự nhiên: chảy dịch mủ/vàng ra ống tai ngoài kèm giảm đau tai đột ngột"
    ],
    "redFlags": [
      "Sưng đỏ, ấn đau vùng xương sau tai hoặc vành tai bị đẩy vểnh ra trước (nghi viêm xương chũm cấp)",
      "Sốt cao liên tục >39°C, cứng gáy, nôn vọt, lừ đừ hoặc liệt cơ mặt một bên",
      "Trẻ dưới 6 tháng tuổi nghi viêm tai giữa cấp hoặc chảy mủ tai kéo dài"
    ],
    "management": [
      "Ưu tiên số 1 theo AAP và NICE NG91 là giảm đau đầy đủ bằng Paracetamol hoặc Ibuprofen (nếu trẻ ≥6 tháng, không nghi Dengue).",
      "Về kháng sinh: chỉ định dùng ngay cho trẻ <6 tháng, trẻ bệnh nặng (sốt ≥39°C hoặc đau tai dữ dội >48 giờ), viêm tai giữa 2 bên ở trẻ <2 tuổi hoặc chảy mủ tai.",
      "Với trẻ ≥2 tuổi triệu chứng nhẹ–vừa 1 bên, bác sĩ có thể áp dụng chiến lược theo dõi sát 48–72 giờ (watchful waiting) vì đa số ca nhẹ tự hồi phục mà không cần kháng sinh."
    ],
    "diagnostics": [
      "Soi tai bằng đèn soi tai (Otoscopy) hoặc nội soi tai mũi họng thấy màng nhĩ phồng rõ, đỏ rực và giảm di động",
      "Không chẩn đoán viêm tai giữa cấp chỉ dựa vào việc trẻ sờ/kéo tai mà không soi màng nhĩ"
    ],
    "myths": [
      {
        "myth": "Nhỏ nước ép tỏi, dầu ô-liu ấm hoặc oxy già vào tai trẻ để chữa đau tai.",
        "fact": "Tuyệt đối không nhỏ bất kỳ dung dịch tự chế nào vào ống tai vì có thể gây bỏng niêm mạc, nhiễm trùng nặng hơn và cực kỳ nguy hiểm nếu màng nhĩ đã bị thủng."
      }
    ],
    "doctorQuestions": [
      "Màng nhĩ của bé có phồng mủ hay chỉ ứ dịch nhẹ, và bé có thể theo dõi 48 giờ hay cần dùng kháng sinh ngay?",
      "Nếu dùng kháng sinh thì đủ liệu trình bao nhiêu ngày và khi nào cần soi tai kiểm tra lại?"
    ],
    "homeMonitoring": "Đánh giá mức độ đau tai và thân nhiệt mỗi 6–8 giờ trong 48 giờ đầu; quan sát xem có dịch chảy ra cửa tai hoặc sưng đỏ sau tai không.",
    "doDont": {
      "do": [
        "Giảm đau kịp thời bằng Paracetamol hoặc Ibuprofen đúng liều cân nặng",
        "Tuân thủ đủ ngày kháng sinh nếu bác sĩ đã kê đơn, không tự ngưng khi mới hết đau"
      ],
      "dont": [
        "Không tự nhỏ thuốc nhỏ tai, nước tỏi, dầu gió hay ngoáy sâu vào ống tai",
        "Không dùng tăm bông đẩy ráy tai vào sát màng nhĩ"
      ]
    },
    "sources": "NICE Guideline NG91 (2022); AAP Clinical Practice Guideline on Acute Otitis Media (2013–2023); CDC (2024).",
    "relatedNutrients": [
      "vitamin-d3",
      "zinc",
      "probiotics"
    ],
    "relatedTips": [
      "first-aid-fever-dengue",
      "hand-hygiene-vaccine"
    ],
    "relatedDrugs": [
      "drug-paracetamol-otc",
      "drug-nsaids",
      "drug-macrolide-betalactam"
    ]
  },
  {
    "id": "febrile-seizure",
    "name": "Sốt co giật lành tính ở trẻ em",
    "enName": "Simple Febrile Seizures",
    "icd": "ICD-11: 8A63.00",
    "system": "Nhi khoa",
    "prevalenceLevel": "Phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Xảy ra ở khoảng 2–5% trẻ em từ 6 tháng đến 5 tuổi trên toàn thế giới (đỉnh điểm 12–18 tháng tuổi), là dạng co giật thường gặp nhất ở trẻ nhỏ (AAP / NICE).",
      "vietnam": "Rất hay gặp tại các khoa cấp cứu nhi Việt Nam trong mùa sốt virus; phần lớn rủi ro nghiêm trọng thực tế lại đến từ sơ cứu sai cách (nhét vật vào miệng, vắt chanh gây sặc).",
      "riskGroups": "Trẻ 6 tháng đến 5 tuổi, đặc biệt khi thân nhiệt tăng nhanh trong 24 giờ đầu của đợt sốt virus và có tiền sử bố mẹ hoặc anh chị em từng bị sốt co giật."
    },
    "pathogenesis": "Não bộ đang phát triển ở trẻ dưới 5 tuổi có ngưỡng kích thích nhạy cảm với sự tăng nhanh của thân nhiệt và các cytokine viêm khi nhiễm virus (như Roseola/HHV-6, Cúm, Adenovirus), gây phóng điện đồng bộ thoáng qua ở vỏ não mà không gây tổn thương cấu trúc não.",
    "nonModifiable": [
      "Tuổi từ 6 tháng đến 5 tuổi",
      "Yếu tố di truyền gia đình (nguy cơ cao hơn 2–3 lần nếu cha mẹ từng bị)"
    ],
    "modifiable": [
      "Trang bị kỹ năng sơ cứu đúng (đặt nằm nghiêng an toàn, tính thời gian) cho cha mẹ và người trông trẻ để tránh tai biến hít sặc",
      "Tiêm phòng đầy đủ các bệnh sốt do virus (Cúm, Sởi, Thủy đậu)"
    ],
    "symptoms": [
      "Sốt (thường ≥38°C) kèm cơn co cứng – giật toàn thân đối xứng hai bên tay chân, mắt trợn ngược, mất ý thức tạm thời",
      "Đặc điểm sốt co giật ĐƠN GIẢN (lành tính): cơn kéo dài dưới 15 phút (đa số chỉ 1–3 phút), tự ngưng và không tái phát trong vòng 24 giờ",
      "Sau cơn trẻ thường buồn ngủ, mệt lả trong 15–30 phút rồi tỉnh táo hoàn toàn"
    ],
    "redFlags": [
      "Cơn co giật kéo dài từ 5 phút trở lên (gọi 115 / đi cấp cứu ngay lập tức)",
      "Co giật khu trú một bên tay/chân hoặc tái phát lần thứ 2 trong vòng 24 giờ (sốt co giật phức tạp)",
      "Trẻ không tỉnh lại sau cơn, khó thở, tím tái kéo dài, cứng gáy, thóp phồng hoặc phát ban xuất huyết (nghi viêm màng não)",
      "Xảy ra ở trẻ dưới 6 tháng tuổi hoặc trên 5 tuổi"
    ],
    "management": [
      "Trong cơn: giữ bình tĩnh, đặt trẻ nằm nghiêng sang một bên trên mặt phẳng an toàn, nới lỏng cổ áo, nhìn đồng hồ đếm thời gian cơn giật.",
      "Sau khi trẻ hết giật và tỉnh lại, đưa đi khám bác sĩ để tìm nguyên nhân gây sốt và loại trừ viêm màng não.",
      "Theo AAP, thuốc hạ sốt giúp trẻ dễ chịu hơn nhưng KHÔNG ngăn chặn được hoàn toàn cơn sốt co giật tái phát; không chỉ định dùng thuốc chống động kinh dài ngày cho sốt co giật đơn giản."
    ],
    "diagnostics": [
      "Chẩn đoán lâm sàng dựa trên mô tả cơn giật (toàn thân, <15 phút, 1 lần/24h ở trẻ 6 tháng–5 tuổi đang sốt) và khám loại trừ nhiễm trùng thần kinh trung ương",
      "Điện não đồ (EEG) và chụp MRI/CT não KHÔNG được khuyến cáo thường quy cho sốt co giật đơn giản (AAP)"
    ],
    "myths": [
      {
        "myth": "Phải nhét thìa, khăn hoặc ngón tay vào miệng trẻ và vắt chanh để trẻ không cắn đứt lưỡi và nhanh tỉnh.",
        "fact": "Cực kỳ nguy hiểm: nhét vật vào miệng có thể làm gãy răng, rách vòm họng, tắc đường thở; vắt chanh vào miệng khi trẻ đang mất ý thức gây sặc phổi và ngạt thở tử vong."
      },
      {
        "myth": "Sốt co giật đơn giản làm tổn thương não và gây chậm phát triển trí tuệ hoặc động kinh.",
        "fact": "Các nghiên cứu dài hạn (AAP/NHS) xác nhận sốt co giật đơn giản KHÔNG gây tổn thương não, không ảnh hưởng trí tuệ; nguy cơ động kinh về sau rất thấp (~1–2%, gần tương đương trẻ bình thường)."
      }
    ],
    "doctorQuestions": [
      "Cơn giật của con tôi có đúng là sốt co giật đơn giản không và nguyên nhân gây sốt đợt này là gì?",
      "Nguy cơ tái phát trong các đợt sốt tới là bao nhiêu và tôi cần chuẩn bị những gì ở nhà?"
    ],
    "homeMonitoring": "Bấm giờ ngay khi thấy cơn giật (nếu có người thứ hai thì quay clip ngắn gửi bác sĩ), theo dõi ý thức và thân nhiệt sau cơn.",
    "doDont": {
      "do": [
        "Đặt trẻ nằm nghiêng an toàn, nới rộng quần áo, giữ thoáng đường thở",
        "Đưa trẻ đi khám sau lần co giật đầu tiên để loại trừ nguyên nhân nhiễm trùng nặng"
      ],
      "dont": [
        "Tuyệt đối không nhét bất cứ vật gì vào miệng, không vắt chanh, không đổ nước hay nhét thuốc uống khi trẻ đang giật",
        "Không đè giữ ghì chặt tay chân trẻ hoặc lau người bằng nước đá/cồn"
      ]
    },
    "sources": "AAP Clinical Practice Guideline on Febrile Seizures (2011–2023); NHS (2024); Bộ Y tế VN (2020).",
    "relatedNutrients": [
      "water-electrolytes"
    ],
    "relatedTips": ["first-aid-febrile-seizure","first-aid-fever-dengue","first-aid-seizure-adult"],
    "relatedDrugs": [
      "drug-paracetamol-otc"
    ]
  },
  {
    "id": "rabies-pep",
    "name": "Bệnh Dại & Dự phòng sau phơi nhiễm (PEP)",
    "enName": "Rabies & Post-Exposure Prophylaxis (PEP)",
    "icd": "ICD-11: 1C82",
    "system": "Truyền nhiễm phổ biến",
    "prevalenceLevel": "Phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "WHO ước tính bệnh dại gây khoảng 59.000 ca tử vong mỗi năm trên toàn cầu, chủ yếu tại châu Á và châu Phi; khi đã khởi phát triệu chứng lâm sàng, tỷ lệ tử vong gần như 100%.",
      "vietnam": "Theo WHO Việt Nam và Bộ Y tế (2025), Việt Nam ghi nhận 82 ca tử vong năm 2023, 89 ca năm 2024 (gần một nửa là trẻ em) và 58 ca trong 9 tháng đầu năm 2025 — đa số do không tiêm phòng sau khi bị chó cắn.",
      "riskGroups": "Trẻ em, người sống ở khu vực nuôi chó thả rông chưa tiêm phòng dại đầy đủ, người bị chó/mèo/dơi cắn, cào xước da hoặc liếm lên vết thương hở."
    },
    "pathogenesis": "Virus dại (Lyssavirus) có trong nước bọt động vật mắc bệnh xâm nhập qua vết cắn/cào, di chuyển ngược dòng dọc theo dây thần kinh ngoại biên lên tủy sống và não bộ gây viêm não tủy cấp tính không thể hồi phục. Thời gian ủ bệnh thường 1–3 tháng (có thể ngắn dưới 1 tuần nếu vết cắn ở đầu mặt cổ hoặc kéo dài trên 1 năm).",
    "nonModifiable": [
      "Vị trí vết cắn gần thần kinh trung ương (đầu, mặt, cổ, đầu ngón tay) làm rút ngắn thời gian ủ bệnh"
    ],
    "modifiable": [
      "Tiêm phòng dại định kỳ hàng năm cho chó, mèo nuôi và không thả rông",
      "Rửa vết thương ngay lập tức dưới vòi nước chảy với xà phòng tối thiểu 15 phút",
      "Tiêm vắc-xin dại (và huyết thanh kháng dại nếu phơi nhiễm độ III) càng sớm càng tốt theo phác đồ Bộ Y tế"
    ],
    "symptoms": [
      "Giai đoạn phơi nhiễm ban đầu: hoàn toàn không có triệu chứng toàn thân — đây là CỬA SỔ DUY NHẤT để cứu sống bằng vắc-xin",
      "Khi đã phát bệnh (muộn): ngứa/tê rát tại vết cắn cũ, sốt, bồn chồn, sợ nước (co thắt hầu họng khi uống), sợ gió, sợ ánh sáng, kích động hoặc liệt tiến triển"
    ],
    "redFlags": [
      "Mọi vết cắn chảy máu, vết cào sâu, nhiều vết cắn, vết cắn ở đầu–mặt–cổ–đầu chi–bộ phận sinh dục hoặc nước bọt dính vào niêm mạc/vết thương hở (Phơi nhiễm Độ III — cần cả Vắc-xin VÀ Huyết thanh kháng dại RIG ngay)",
      "Con vật cắn bị ốm, hung dữ bất thường, bỏ chạy mất tích, bị giết thịt hoặc chết trong vòng 10 ngày theo dõi",
      "Xuất hiện sốt, tê rát vết cắn cũ, khó nuốt, sợ nước/sợ gió — cấp cứu ngay lập tức"
    ],
    "management": [
      "Phòng ngừa hiệu quả gần 100% nếu xử trí đúng theo WHO và Bộ Y tế VN: (1) Sơ cứu tại chỗ ngay lập tức: rửa kỹ vết thương dưới vòi nước sạch chảy liên tục cùng xà phòng tối thiểu 15 phút, sau đó sát khuẩn bằng Povidone-Iodine hoặc cồn 70%; không khâu kín vết thương ngay; (2) Đến ngay trung tâm tiêm chủng/y tế dự phòng để đánh giá độ phơi nhiễm (Độ II: tiêm vắc-xin dại;",
      "Độ III: tiêm cả vắc-xin dại và huyết thanh kháng dại RIG thấm quanh vết thương); (3) Theo dõi con vật trong 10 ngày (nếu còn sống khỏe sau 10 ngày, bác sĩ có thể cân nhắc dừng mũi cuối theo phác đồ)."
    ],
    "diagnostics": [
      "Phân loại phơi nhiễm Độ I, II, III theo WHO để chỉ định Vắc-xin và Huyết thanh kháng dại (RIG)",
      "Không có xét nghiệm máu nào để kiểm tra xem người vừa bị cắn có nhiễm virus dại hay chưa trước khi phát bệnh — bắt buộc xử trí dự phòng ngay"
    ],
    "myths": [
      {
        "myth": "Thử bằng cách đắp lá, rạch vết cắn lấy nọc hoặc uống thuốc nam gia truyền để chữa bệnh dại.",
        "fact": "Hoàn toàn vô tác dụng và gây chết người. Không có bất kỳ bài thuốc nam hay mẹo dân gian nào chữa được bệnh dại; tiêm vắc-xin (và huyết thanh khi cần) là biện pháp duy nhất được chứng minh cứu sống."
      },
      {
        "myth": "Chó nhà nuôi còn nhỏ hoặc trông khỏe mạnh cắn thì không cần đi tiêm phòng.",
        "fact": "Virus dại có thể bài tiết trong nước bọt của chó từ 3–7 ngày trước khi con vật có biểu hiện ốm rõ rệt. Chó con chưa tiêm phòng vẫn có thể lây bệnh dại gây tử vong."
      }
    ],
    "doctorQuestions": [
      "Vết thương của tôi thuộc phơi nhiễm Độ II hay Độ III và có cần tiêm thêm Huyết thanh kháng dại (RIG) không?",
      "Lịch tiêm các mũi vắc-xin tiếp theo là những ngày nào và tôi cần theo dõi con vật như thế nào trong 10 ngày tới?"
    ],
    "homeMonitoring": "Giữ vết thương sạch, theo dõi dấu hiệu nhiễm trùng (sưng nóng đỏ đau, mủ), ghi nhớ lịch tiêm đủ các mũi vắc-xin và nhốt theo dõi con vật (nếu là chó/mèo nhà) trong 10 ngày.",
    "doDont": {
      "do": [
        "Rửa vết thương dưới vòi nước chảy với xà phòng tối thiểu 15 phút ngay lập tức",
        "Đi tiêm phòng dại ngay trong ngày tại cơ sở y tế dự phòng/tiêm chủng"
      ],
      "dont": [
        "Tuyệt đối không đắp lá, bôi thuốc nam, ớt, tỏi hay nhờ thầy lang rạch vết thương",
        "Không tự ý bỏ dở phác đồ tiêm vắc-xin khi chưa có đánh giá của bác sĩ"
      ]
    },
    "sources": "WHO Viet Nam Rabies Fact Sheet & 2025 Update; Bộ Y tế Việt Nam — Hướng dẫn giám sát và phòng chống bệnh Dại trên người.",
    "relatedNutrients": [
      "vitamin-c",
      "protein"
    ],
    "relatedTips": [
      "first-aid-animal-bite-rabies",
      "hand-hygiene-vaccine"
    ],
    "relatedDrugs": ["drug-paracetamol-otc"]
  },
  {
    "id": "gestational-diabetes",
    "name": "Đái tháo đường thai kỳ (GDM)",
    "enName": "Gestational Diabetes Mellitus (GDM)",
    "icd": "ICD-11: JA63",
    "system": "Sinh sản – Lão khoa",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Ảnh hưởng khoảng 14% thai kỳ trên toàn cầu theo tiêu chuẩn IADPSG/WHO, đặc biệt cao ở nhóm phụ nữ châu Á.",
      "vietnam": "Các nghiên cứu tại bệnh viện sản khoa lớn ở Việt Nam (Từ Dũ, Phụ sản Trung ương) ghi nhận tỷ lệ đái tháo đường thai kỳ dao động khoảng 15–20% thai phụ được tầm soát bằng nghiệm pháp 75g glucose.",
      "riskGroups": "Thai phụ thừa cân/béo phì trước mang thai (BMI ≥23 chuẩn châu Á), tuổi ≥35, tiền sử gia đình đái tháo đường, tiền sử PCOS, từng sinh con nặng ≥4 kg hoặc từng bị GDM ở thai kỳ trước."
    },
    "pathogenesis": "Từ tuần thai 20–24 trở đi, bánh nhau tiết nhiều hormone (hPL, progesterone, cortisol) làm tăng đề kháng insulin sinh lý. Ở thai phụ có tế bào beta tụy không đủ khả năng bù trừ, đường huyết tăng cao qua nhau thai gây tăng tiết insulin ở thai nhi (dẫn đến thai to, hạ đường huyết sơ sinh và tăng nguy cơ tiền sản giật).",
    "nonModifiable": [
      "Tiền sử gia đình bậc 1 mắc đái tháo đường típ 2",
      "Tiền sử đái tháo đường thai kỳ ở lần mang thai trước hoặc hội chứng buồng trứng đa nang (PCOS)",
      "Chủng tộc châu Á (nguy cơ đề kháng insulin cao hơn ở cùng mức BMI)"
    ],
    "modifiable": [
      "Kiểm soát tăng cân thai kỳ hợp lý theo khuyến cáo Viện Y học Hoa Kỳ (IOM) dựa trên BMI trước mang thai",
      "Chế độ ăn chia nhỏ bữa, chọn tinh bột nguyên cám GI thấp, tăng rau xanh và đạm nạc",
      "Đi bộ nhẹ 10–15 phút sau mỗi bữa ăn chính (nếu không có chống chỉ định sản khoa)"
    ],
    "symptoms": [
      "Đa số hoàn toàn KHÔNG có triệu chứng lâm sàng rõ rệt — chỉ phát hiện qua xét nghiệm tầm soát tuần 24–28",
      "Một số trường hợp tăng đường huyết nặng có thể khát nhiều, tiểu nhiều hoặc thai tăng cân quá nhanh, đa ối trên siêu âm"
    ],
    "redFlags": [
      "Đường huyết đói tự đo liên tục ≥5,3 mmol/L hoặc sau ăn 1 giờ ≥7,8 mmol/L dù đã tiết chế ăn uống",
      "Thai máy giảm rõ rệt, đau đầu dữ dội, nhìn mờ, phù đột ngột hoặc huyết áp ≥140/90 mmHg (nghi tiền sản giật đi kèm)",
      "Dấu hiệu hạ đường huyết (run tay, vã mồ hôi lạnh, chóng mặt, đường huyết <3,9 mmol/L) ở thai phụ đang tiêm Insulin"
    ],
    "management": [
      "Theo ADA 2025 và Bộ Y tế VN: 70–85% thai phụ kiểm soát tốt đường huyết chỉ bằng tiết chế dinh dưỡng y khoa (không kiêng hoàn toàn tinh bột để tránh toan ceton đói) kết hợp vận động nhẹ 30 phút/ngày.",
      "Mục tiêu đường huyết mao mạch tại nhà (ADA): Lúc đói <5,3 mmol/L (95 mg/dL);",
      "Sau ăn 1 giờ <7,8 mmol/L (140 mg/dL) hoặc Sau ăn 2 giờ <6,7 mmol/L (120 mg/dL).",
      "Nếu không đạt mục tiêu sau 1–2 tuần, Insulin là thuốc lựa chọn hàng đầu an toàn cho thai nhi.",
      "Sau sinh 4–12 tuần bắt buộc làm lại nghiệm pháp 75g OGTT vì nguy cơ tiến triển đái tháo đường típ 2 lâu dài cao gấp 7–10 lần."
    ],
    "diagnostics": [
      "Nghiệm pháp dung nạp 75g glucose đường uống (75g OGTT) thực hiện thường quy cho MỌI thai phụ ở tuần thai 24–28 (làm sớm hơn nếu có yếu tố nguy cơ cao)",
      "Tiêu chuẩn IADPSG / WHO / ADA (chẩn đoán GDM khi đạt hoặc vượt BẤT KỲ 1 ngưỡng nào): Lúc đói ≥5,1 mmol/L (92 mg/dL); Sau 1 giờ ≥10,0 mmol/L (180 mg/dL); Sau 2 giờ ≥8,5 mmol/L (153 mg/dL)"
    ],
    "myths": [
      {
        "myth": "Bị tiểu đường thai kỳ phải cắt bỏ hoàn toàn cơm và tinh bột để đường huyết không tăng.",
        "fact": "Cắt tinh bột quá mức gây đói năng lượng, sinh thể ceton có hại cho sự phát triển não thai nhi. Thai phụ vẫn cần đủ tinh bột phức hợp (gạo lứt, yến mạch, khoai) chia thành 3 bữa chính + 2–3 bữa phụ, ăn rau và đạm trước tinh bột."
      },
      {
        "myth": "Sinh xong là hết hẳn tiểu đường thai kỳ nên không cần kiểm tra lại.",
        "fact": "Phụ nữ từng bị GDM có nguy cơ mắc đái tháo đường típ 2 lên tới 35–50% trong vòng 10 năm sau sinh. Cần làm lại OGTT sau sinh 4–12 tuần và tầm soát đường huyết mỗi 1–3 năm."
      }
    ],
    "doctorQuestions": [
      "Mục tiêu đường huyết trước ăn và sau ăn 1 giờ/2 giờ cụ thể của tôi là bao nhiêu?",
      "Tôi cần theo dõi đường huyết mao mạch mấy lần mỗi ngày và khi nào cần cân nhắc dùng Insulin?"
    ],
    "homeMonitoring": "Đo đường huyết mao mạch tại nhà (lúc đói và sau ăn 1 giờ hoặc 2 giờ theo lịch bác sĩ), ghi nhật ký bữa ăn và theo dõi cử động thai mỗi ngày từ tuần 28.",
    "doDont": {
      "do": [
        "Áp dụng thứ tự ăn Rau xanh → Đạm → Tinh bột phức hợp và đi bộ nhẹ 10–15 phút sau bữa ăn",
        "Làm lại xét nghiệm dung nạp glucose 4–12 tuần sau sinh"
      ],
      "dont": [
        "Không tự ý bỏ bữa, nhịn ăn sáng hoặc uống các loại nước lá/thảo dược hạ đường huyết không rõ nguồn gốc",
        "Không uống nước ép trái cây, trà sữa, nước mía hoặc ăn nhiều trái cây ngọt lúc đói"
      ]
    },
    "sources": "ADA Standards of Care in Diabetes (2026 — Management of Diabetes in Pregnancy); WHO / IADPSG; Bộ Y tế Việt Nam – Hướng dẫn quốc gia dự phòng và kiểm soát ĐTĐ thai kỳ (2024).",
    "relatedNutrients": ["complex-carbs","fiber","protein","vitamin-b9","iron","vitamin-d3","inositol","edible-bird-nest"],
    "relatedTips": ["fiber-first","post-meal-walk","first-aid-hypoglycemia","high-risk-vaccination-screening","diet-diabetes-vn-plate"],
    "relatedDrugs": [
      "drug-metformin",
      "drug-insulin"
    ]
  },
  {
    "id": "preeclampsia",
    "name": "Tăng huyết áp thai kỳ & Tiền sản giật",
    "enName": "Gestational Hypertension & Preeclampsia",
    "icd": "ICD-11: JA24",
    "system": "Sinh sản – Lão khoa",
    "prevalenceLevel": "Phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Tiền sản giật ảnh hưởng khoảng 2–8% tổng số thai kỳ trên toàn thế giới và là một trong những nguyên nhân hàng đầu gây biến chứng nặng cho mẹ và thai nhi (ACOG / WHO).",
      "vietnam": "Tại Việt Nam, tầm soát nguy cơ tiền sản giật quý 1 (tuần 11–13+6) và dự phòng bằng Aspirin liều thấp đã được triển khai rộng rãi tại các bệnh viện sản khoa tuyến tỉnh và trung ương.",
      "riskGroups": "Thai phụ có tiền sử tiền sản giật ở thai kỳ trước, mang đa thai, tăng huyết áp mạn tính, đái tháo đường, bệnh thận mạn, bệnh tự miễn (Lupus), sinh con so, tuổi ≥35 hoặc BMI ≥30."
    },
    "pathogenesis": "Bất thường trong quá trình làm tổ và tái cấu trúc động mạch xoắn bánh nhau ở giai đoạn sớm dẫn đến thiếu máu bánh nhau, giải phóng các yếu tố gây tổn thương nội mô mạch máu toàn thân, co mạch gây tăng huyết áp và tổn thương đa cơ quan (thận, gan, tiểu cầu, não).",
    "nonModifiable": [
      "Tiền sử tiền sản giật ở lần mang thai trước, mang đa thai hoặc mang thai lần đầu",
      "Bệnh nền tăng huyết áp mạn, bệnh thận mạn, đái tháo đường hoặc bệnh tự miễn"
    ],
    "modifiable": [
      "Khám thai đúng lịch và đo huyết áp chuẩn ở mọi lần khám thai",
      "Uống Aspirin liều thấp (81–150 mg/ngày tùy phác đồ bác sĩ, khởi trị từ tuần 12–16) ở thai phụ nhóm nguy cơ cao (USPSTF Mức B / ACOG)",
      "Bổ sung đủ Canxi (1.000–1.500 mg/ngày theo WHO) ở quần thể có khẩu phần ăn thiếu canxi"
    ],
    "symptoms": [
      "Thường âm thầm ở giai đoạn đầu — chỉ phát hiện qua đo huyết áp ≥140/90 mmHg sau tuần thai thứ 20",
      "Có thể kèm phù đột ngột vùng mặt và bàn tay, tăng cân rất nhanh (>1–2 kg/tuần)",
      "Giai đoạn có dấu hiệu nặng: đau đầu dữ dội không đáp ứng thuốc giảm đau, rối loạn thị giác, đau vùng thượng vị/hạ sườn phải"
    ],
    "redFlags": [
      "Huyết áp ≥160/110 mmHg (cấp cứu sản khoa ngay lập tức để phòng đột quỵ và sản giật)",
      "Đau đầu dữ dội kéo dài, hoa mắt, nhìn mờ, thấy đốm sáng/chớp sáng trước mắt",
      "Đau tức dữ dội vùng thượng vị hoặc hạ sườn phải (dấu hiệu căng bao gan / hội chứng HELLP), buồn nôn/nôn",
      "Khó thở đột ngột (nghi phù phổi cấp), tiểu rất ít hoặc thai máy yếu/mất cử động thai"
    ],
    "management": ["Tiền sản giật cần quản lý sát bởi bác sĩ sản khoa; cách điều trị triệt để duy nhất là chấm dứt thai kỳ ở thời điểm an toàn tối ưu cho cả mẹ và bé.","Dự phòng bằng **Aspirin liều thấp** cho thai phụ nguy cơ cao (bắt đầu từ tuần 12–28, **tối ưu trước tuần 16** và duy trì hằng ngày đến khi sinh): **81 mg/ngày** theo ACOG Practice Advisory & USPSTF (Grade B), trong khi FIGO/ASPRE và nhiều phác đồ sản khoa tại Việt Nam dùng **81–150 mg/tối** tùy đánh giá bác sĩ.","Bổ sung Canxi đường uống (1,5–2 g/ngày theo WHO) ở nhóm thai phụ có khẩu phần ăn thấp Canxi.","Thuốc hạ áp an toàn trong thai kỳ (Labetalol, Nifedipine phóng thích chậm, Methyldopa) chỉ dùng theo kê đơn; tuyệt đối tránh nhóm ACEi/ARB trong thai kỳ vì gây dị tật thai."],
    "diagnostics": [
      "Huyết áp tâm thu ≥140 mmHg và/hoặc tâm trương ≥90 mmHg đo 2 lần cách nhau tối thiểu 4 giờ sau tuần thai thứ 20",
      "Kèm đạm niệu (tỷ số Protein/Creatinine niệu ≥0,3 mg/mg hoặc đạm niệu 24h ≥300 mg) HOẶC dấu hiệu tổn thương cơ quan đích (tiểu cầu <100.000/µL, men gan tăng ≥2 lần, Creatinine >1,1 mg/dL)",
      "Sàng lọc quý 1 (tuần 11–13+6): kết hợp yếu tố mẹ, huyết áp động mạch trung bình, Doppler động mạch tử cung và PlGF"
    ],
    "myths": [
      {
        "myth": "Bà bầu bị phù chân là chắc chắn bị tiền sản giật, còn không phù thì yên tâm không mắc.",
        "fact": "Phù nhẹ bàn chân cuối thai kỳ là sinh lý rất bình thường; ngược lại, nhiều ca tiền sản giật nặng KHÔNG có phù rõ rệt. Đo huyết áp và xét nghiệm đạm niệu mới là tiêu chuẩn chính xác."
      },
      {
        "myth": "Mẹ bầu có thể tự ăn nhạt tuyệt đối hoặc uống thuốc hạ áp cũ trước khi có thai để tự trị.",
        "fact": "Ăn nhạt cực đoan không ngăn được tiền sản giật; đặc biệt các thuốc hạ áp nhóm ACEi/ARB chống chỉ định tuyệt đối trong thai kỳ vì gây tổn thương thận và dị tật thai nhi."
      }
    ],
    "doctorQuestions": [
      "Tôi có thuộc nhóm nguy cơ cao cần uống Aspirin liều thấp dự phòng từ tuần 12–16 không?",
      "Ngưỡng huyết áp tại nhà nào thì tôi phải gọi bác sĩ hoặc vào thẳng khoa cấp cứu sản?"
    ],
    "homeMonitoring": "Đo huyết áp tại nhà 2 lần/ngày (sáng–tối) bằng máy đo bắp tay chuẩn nếu thuộc nhóm nguy cơ, theo dõi triệu chứng đau đầu/nhìn mờ/đau thượng vị và đếm cử động thai hàng ngày.",
    "doDont": {
      "do": [
        "Khám thai định kỳ đầy đủ, không bỏ lỡ mốc tầm soát quý 1 và kiểm tra huyết áp–nước tiểu mỗi lần khám",
        "Đảm bảo đủ Canxi trong khẩu phần ăn hoặc bổ sung theo chỉ định bác sĩ sản khoa"
      ],
      "dont": [
        "Không tự ý dùng thuốc hạ áp không được kê cho thai kỳ (nhất là nhóm ACEi/ARB)",
        "Không chần chừ chờ đến lịch khám hẹn nếu xuất hiện đau đầu dữ dội, nhìn mờ hoặc huyết áp ≥160/110 mmHg"
      ]
    },
    "sources": "ACOG Practice Bulletin No. 222 (2020) & Practice Advisory (2021); USPSTF Low-Dose Aspirin for Preeclampsia (2021, Grade B); WHO/FIGO (2023); Bộ Y tế Việt Nam (2024).",
    "relatedNutrients": [
      "calcium",
      "vitamin-d3",
      "magnesium",
      "omega3"
    ],
    "relatedTips": ["home-bp-protocol","dash-sodium","high-risk-vaccination-screening","diet-hypertension-dash-vn"],
    "relatedDrugs": [
      "drug-antiplatelets",
      "drug-acei-arb"
    ]
  },
  {
    "id": "atopic-dermatitis",
    "name": "Viêm da cơ địa (Chàm thể tạng)",
    "enName": "Atopic Dermatitis (Atopic Eczema)",
    "icd": "ICD-11: EA80",
    "system": "Da liễu & Huyết học",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Ảnh hưởng khoảng 15–20% trẻ em và 2–10% người lớn trên toàn cầu (WHO / AAD 2024).",
      "vietnam": "Rất thường gặp tại phòng khám da liễu Việt Nam, đặc biệt bùng phát mạnh vào mùa hanh khô miền Bắc hoặc khi trẻ tiếp xúc môi trường điều hòa lạnh kéo dài.",
      "riskGroups": "Người có tiền sử bản thân hoặc gia đình mắc bộ ba dị ứng (viêm da cơ địa, hen phế quản, viêm mũi dị ứng), trẻ nhỏ có đột biến gen Filaggrin làm suy yếu hàng rào da."
    },
    "pathogenesis": "Rối loạn hàng rào bảo vệ lớp thượng bì (thiếu hụt ceramide và filaggrin) làm da mất nước nhanh, kết hợp phản ứng miễn dịch quá mức (Th2) khiến da viêm mạn tính, ngứa dữ dội và dễ nhiễm tụ cầu vàng (S. aureus) khi gãi trầy xước.",
    "nonModifiable": [
      "Yếu tố di truyền gia đình về cơ địa dị ứng (hen, viêm mũi dị ứng, chàm)",
      "Cấu trúc hàng rào biểu bì suy yếu bẩm sinh"
    ],
    "modifiable": [
      "Dưỡng ẩm dày đặc không hương liệu hằng ngày (đặc biệt trong vòng 3 phút sau khi tắm nước ấm)",
      "Tránh xà phòng tẩy mạnh, nước tắm quá nóng, quần áo len/vải thô ráp và khói thuốc lá",
      "Kiểm soát căng thẳng, cắt ngắn móng tay để hạn chế vòng xoắn ngứa – gãi – nhiễm trùng"
    ],
    "symptoms": [
      "Da khô ráp, bong vảy, mảng hồng ban ngứa dữ dội (thường tăng nặng về ban đêm gây mất ngủ)",
      "Vị trí đặc trưng theo tuổi: má và mặt duỗi ở nhũ nhi; nếp gấp khuỷu tay, khoeo chân, cổ, cổ tay ở trẻ lớn và người lớn",
      "Giai đoạn mạn tính: da dày lên rõ rệt (lichen hóa) kèm vết cào xước"
    ],
    "redFlags": [
      "Vùng da chàm đột ngột chảy dịch vàng, đóng vảy tiết màu mật ong, sưng nóng đau hoặc kèm sốt (nhiễm trùng vi khuẩn thứ phát)",
      "Xuất hiện nhanh chùm mụn nước đồng đều, đau rát lan rộng kèm sốt (nghi Eczema Herpeticum — cấp cứu da liễu)",
      "Đỏ da toàn thân (>90% diện tích cơ thể) hoặc ảnh hưởng nặng giấc ngủ và sinh hoạt"
    ],
    "management": [
      "Nền tảng số 1 theo AAD 2024 và NICE là phục hồi hàng rào da bằng kem/thuốc mỡ dưỡng ẩm (chứa ceramide, petrolatum, glycerin) bôi ít nhất 2 lần/ngày ngay cả khi da đã lành.",
      "Trong đợt bùng phát: bôi Corticoid tại chỗ đúng bậc mạnh–nhẹ theo vùng da (vùng mặt/nếp gấp dùng bậc nhẹ hoặc thuốc ức chế Calcineurin như Tacrolimus) theo chỉ định bác sĩ.",
      "Không khuyến cáo kiêng ăn tràn lan nhiều nhóm thực phẩm nếu không có dị ứng thức ăn được xác nhận bằng xét nghiệm/thử thách lâm sàng."
    ],
    "diagnostics": [
      "Chẩn đoán chủ yếu dựa trên lâm sàng (tiêu chuẩn Hanifin & Rajka / UK Working Party: ngứa mạn tính kèm tổn thương điển hình theo tuổi và tiền sử dị ứng)",
      "Không làm xét nghiệm dị ứng thực phẩm hàng loạt (IgE đặc hiệu/lẩy da) ở trường hợp nhẹ đáp ứng tốt với dưỡng ẩm và thuốc bôi"
    ],
    "myths": [
      {
        "myth": "Viêm da cơ địa là do nóng gan, cần uống thuốc nam mát gan giải độc và kiêng toàn bộ thịt bò, hải sản, trứng.",
        "fact": "Đây là bệnh lý hàng rào da và miễn dịch, không liên quan đến chức năng gan. Kiêng ăn quá mức không có chỉ định gây suy dinh dưỡng ở trẻ mà không chữa khỏi chàm."
      }
    ],
    "doctorQuestions": [
      "Vùng da này tôi nên dùng thuốc bôi kháng viêm bậc nào, bôi tối đa mấy ngày và chuyển sang duy trì ra sao?",
      "Loại kem dưỡng ẩm không hương liệu nào phù hợp nhất với mức độ khô da hiện tại?"
    ],
    "homeMonitoring": "Theo dõi tần suất ngứa về đêm, vị trí mảng đỏ mới và lượng kem dưỡng ẩm sử dụng mỗi tuần (người lớn thường cần 250–500 g/tuần khi da khô nhiều).",
    "doDont": {
      "do": [
        "Tắm nhanh 5–10 phút bằng nước ấm vừa và thoa kem dưỡng ẩm dày ngay trong vòng 3 phút sau khi thấm khô da",
        "Mặc quần áo cotton mềm thoáng khí và dùng nước giặt dịu nhẹ không hương liệu"
      ],
      "dont": [
        "Không tự mua kem trộn corticoid mạnh không nhãn mác bôi lên mặt hoặc bôi kéo dài (gây teo da, giãn mạch)",
        "Không tắm lá chát/lá đắng đậm đặc hoặc chà xát muối lên vùng da đang rỉ dịch"
      ]
    },
    "sources": "AAD 2024 Atopic Dermatitis Guidelines; NICE CG57; WHO Common Skin Diseases PHC Guide (2026).",
    "relatedNutrients": [
      "vitamin-d3",
      "omega3",
      "zinc"
    ],
    "relatedTips": ["atopic-skin-barrier-care","sun-protection","first-aid-stings-paederus"],
    "relatedDrugs": [
      "drug-corticosteroids"
    ]
  },
  {
    "id": "urticaria",
    "name": "Mề đay cấp & Mạn tính (Nổi mẩn ngứa)",
    "enName": "Acute & Chronic Urticaria (Hives)",
    "icd": "ICD-11: EB00–EB01",
    "system": "Da liễu & Huyết học",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Khoảng 15–20% dân số trải qua ít nhất một đợt mề đay cấp trong đời; mề đay mạn tính (>6 tuần) ảnh hưởng khoảng 1% dân số (EAACI/GA2LEN/EuroGuiDerm).",
      "vietnam": "Rất phổ biến trong chăm sóc sức khỏe ban đầu; nguyên nhân thường gặp ở mề đay cấp là nhiễm virus, thức ăn, thuốc (NSAIDs, kháng sinh) hoặc tự phát không rõ căn nguyên.",
      "riskGroups": "Người có cơ địa dị ứng, người đang nhiễm virus cấp, người dùng NSAIDs/kháng sinh hoặc chịu căng thẳng kéo dài, tiếp xúc lạnh/nóng/áp lực cơ học."
    },
    "pathogenesis": "Tế bào Mast (dưỡng bào) tại trung bì da bị kích hoạt giải phóng ồ ạt Histamine và các chất trung gian gây giãn mạch, thoát huyết tương tạo nên các sẩn phù nổi gờ đỏ và ngứa dữ dội. Đặc trưng của mề đay là từng nốt sẩn riêng lẻ tự biến mất trong vòng 24 giờ không để lại vết bầm hay sẹo.",
    "nonModifiable": [
      "Cơ địa nhạy cảm tế bào Mast hoặc yếu tố tự miễn (ở mề đay tự phát mạn tính)"
    ],
    "modifiable": [
      "Ghi nhật ký triệu chứng để nhận diện yếu tố khởi phát rõ ràng (thuốc NSAIDs, thực phẩm dị ứng, nhiệt độ, cọ xát)",
      "Tránh gãi mạnh, tránh tắm nước quá nóng và tránh rượu bia trong đợt đang nổi mề đay"
    ],
    "symptoms": [
      "Sẩn phù nổi gờ màu hồng/đỏ hoặc trắng bệch ở trung tâm, kích thước thay đổi từ vài mm đến mảng lớn, ngứa rát dữ dội",
      "Từng mảng sẩn di chuyển vị trí và tự lặn hoàn toàn trong vòng dưới 24 giờ không để lại vết thâm",
      "Có thể kèm phù mạch (sưng nề môi, mí mắt, bàn tay/chân kéo dài đến 72 giờ)"
    ],
    "redFlags": [
      "Sưng nhanh môi, lưỡi, họng kèm khàn tiếng, khó nuốt, khò khè, khó thở (nghi sốc phản vệ — gọi 115 NGAY)",
      "Chóng mặt, tụt huyết áp, mạch nhanh, đau bụng quặn hoặc nôn ói xuất hiện cùng lúc nổi mề đay",
      "Nốt mề đay cố định tại 1 vị trí kéo dài >24 giờ, đau rát hơn là ngứa hoặc để lại vết bầm tím sau khi lặn (nghi viêm mạch mề đay)"
    ],
    "management": [
      "Điều trị đầu tay theo hướng dẫn quốc tế EAACI/GA2LEN là thuốc kháng Histamine H1 thế hệ 2 không gây buồn ngủ (Cetirizine, Loratadine, Fexofenadine, Bilastine) uống đều đặn hằng ngày trong đợt bùng phát thay vì chỉ uống khi ngứa.",
      "Nếu sau 2–4 tuần chưa kiểm soát ở mề đay mạn, bác sĩ chuyên khoa có thể cân nhắc tăng liều kháng Histamine thế hệ 2 lên tối đa 4 lần trước khi dùng thuốc sinh học (Omalizumab).",
      "Hạn chế dùng Corticoid uống kéo dài; chỉ dùng ngắn ngày cho đợt cấp nặng theo chỉ định bác sĩ."
    ],
    "diagnostics": [
      "Chẩn đoán chủ yếu dựa trên lâm sàng (sẩn phù ngứa biến mất trong <24 giờ)",
      "Mề đay cấp không cần xét nghiệm đại trà; mề đay mạn (>6 tuần) làm xét nghiệm cơ bản (công thức máu, CRP/VS, TSH) để loại trừ bệnh lý đi kèm"
    ],
    "myths": [
      {
        "myth": "Bị nổi mề đay là do nhiễm giun sán hoặc suy gan, bắt buộc phải tẩy giun và uống thuốc bổ gan.",
        "fact": "Đa số mề đay mạn tính là tự phát (tự miễn) và mề đay cấp thường do nhiễm virus/dị ứng thuốc; chỉ xét nghiệm ký sinh trùng khi có yếu tố dịch tễ hoặc tăng bạch cầu ái toan rõ."
      }
    ],
    "doctorQuestions": [
      "Thuốc kháng Histamine thế hệ 2 nào phù hợp nhất để tôi uống dự phòng hằng ngày mà không gây buồn ngủ?",
      "Nếu nổi mề đay kèm sưng môi/mí mắt, tôi cần chuẩn bị phương án xử trí khẩn cấp gì?"
    ],
    "homeMonitoring": "Chụp ảnh tổn thương da khi đang nổi rõ để mang đi khám (vì lúc tới phòng khám sẩn có thể đã lặn) và ghi nhận thời gian tồn tại của từng nốt.",
    "doDont": {
      "do": [
        "Chườm khăn mát dịu và mặc đồ rộng thoáng để giảm ngứa",
        "Rà soát lại mọi thuốc giảm đau NSAIDs, kháng sinh hoặc thực phẩm chức năng mới uống trong 48 giờ qua"
      ],
      "dont": [
        "Không chần chừ đi cấp cứu 115 nếu xuất hiện khó thở, khàn tiếng hoặc choáng váng",
        "Không tự ý tiêm hoặc uống Corticoid kéo dài vì gây lệ thuộc thuốc và tác dụng phụ nặng"
      ]
    },
    "sources": "EAACI/GA2LEN/EuroGuiDerm/APAAACI Guideline for Urticaria (2022–2024); NHS; Bộ Y tế VN.",
    "relatedNutrients": ["vitamin-d3","vitamin-c","edible-bird-nest"],
    "relatedTips": ["first-aid-anaphylaxis","atopic-skin-barrier-care","first-aid-stings-paederus"],
    "relatedDrugs": ["drug-nsaids",
      "drug-corticosteroids", "drug-antihistamine"]
  },
  {
    "id": "dermatophytosis-tinea",
    "name": "Nấm da (Hắc lào, Nấm bẹn, Nấm chân) & Lang ben",
    "enName": "Dermatophytosis (Tinea) & Pityriasis Versicolor",
    "icd": "ICD-11: 1F28",
    "system": "Da liễu & Huyết học",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Nhiễm nấm nông ngoài da ảnh hưởng khoảng 20–25% dân số thế giới, phổ biến đặc biệt ở vùng khí hậu nhiệt đới nóng ẩm (WHO 2026).",
      "vietnam": "Rất thường gặp tại Việt Nam do thời tiết nóng ẩm, đổ mồ hôi nhiều; tình trạng nấm da kháng thuốc hoặc biến dạng (Tinea incognito) do tự bôi kem chứa Corticoid đang gia tăng đáng báo động.",
      "riskGroups": "Người lao động ngoài trời đổ mồ hôi nhiều, người mặc đồ bó ẩm ướt, người mắc đái tháo đường, béo phì hoặc dùng Corticoid bôi/uống kéo dài."
    },
    "pathogenesis": "Vi nấm sợi tơ (Trichophyton, Microsporum, Epidermophyton) gây nấm da hình vòng có bờ nổi gờ; nấm men Malassezia phát triển quá mức trên da dầu ẩm gây bệnh lang ben (mảng giảm hoặc tăng sắc tố có vảy mịn).",
    "nonModifiable": [
      "Khí hậu nhiệt đới nóng ẩm và tuyến mồ hôi hoạt động mạnh"
    ],
    "modifiable": [
      "Giữ vùng nếp gấp (bẹn, kẽ ngón chân, nách) luôn khô thoáng, lau khô kỹ sau tắm",
      "Không dùng chung khăn tắm, quần áo, giày dép và giặt phơi đồ dưới nắng",
      "Tránh tuyệt đối các loại kem bôi hỗn hợp chứa Corticoid khi nghi ngờ nấm da"
    ],
    "symptoms": [
      "Nấm da (hắc lào/nấm bẹn): mảng đỏ hình tròn hoặc bầu dục, bờ viền nổi gờ có mụn nước/vảy nhỏ lan rộng ra ngoài, trung tâm có xu hướng lành dần, ngứa nhiều khi đổ mồ hôi",
      "Nấm kẽ chân: bong tróc da trắng bở, nứt kẽ giữa các ngón chân, ngứa rát",
      "Lang ben: mảng da nhạt màu hoặc nâu nhạt có vảy mịn cạo nhẹ bong ra ở lưng, ngực, cổ, vai"
    ],
    "redFlags": [
      "Tổn thương nấm lan rộng toàn thân, kháng thuốc sau 2–4 tuần bôi thuốc chống nấm chuẩn hoặc có mủ sưng nóng (bội nhiễm vi khuẩn)",
      "Nấm da đầu gây rụng tóc thành mảng có mủ (Kerion) hoặc nấm móng dày mủn (bắt buộc cần thuốc kháng nấm đường uống theo kê đơn)",
      "Nấm kẽ chân ở người đái tháo đường có vết nứt loét, sưng đỏ bàn chân (nguy cơ viêm mô tế bào nặng)"
    ],
    "management": [
      "Với nấm da khu trú nhẹ–vừa: dùng thuốc bôi kháng nấm ĐƠN CHẤT (Terbinafine, Clotrimazole, Ketoconazole, Miconazole) bôi lan rộng ra ngoài viền tổn thương 1–2 cm, duy trì đủ 2–4 tuần (tiếp tục bôi thêm 1–2 tuần sau khi da nhìn đã sạch để diệt hết bào tử nấm).",
      "Với lang ben: dùng sữa tắm/dầu gội Ketoconazole 2% hoặc Selenium Sulfide 2,5% lưu trên da 5–10 phút rồi xả sạch.",
      "Nấm lan rộng, nấm da đầu, nấm móng cần khám da liễu để dùng thuốc uống và theo dõi men gan."
    ],
    "diagnostics": [
      "Khám lâm sàng điển hình và soi tươi tìm sợi nấm (xét nghiệm KOH 10–20%) tại phòng khám da liễu để khẳng định chính xác trước khi điều trị kéo dài"
    ],
    "myths": [
      {
        "myth": "Bôi các tuýp kem 3 trong 1 (phối hợp kháng sinh + kháng nấm + corticoid mạnh) giúp hết ngứa và khỏi nấm nhanh hơn.",
        "fact": "Corticoid trong kem bôi làm giảm ngứa giả tạo vài ngày đầu nhưng ức chế miễn dịch tại chỗ khiến nấm ăn sâu, lan rộng, mất hình dạng điển hình (Tinea incognito) và cực kỳ khó chữa dứt điểm."
      }
    ],
    "doctorQuestions": [
      "Tổn thương của tôi có cần làm xét nghiệm soi tươi KOH để phân biệt với chàm/vảy nến không?",
      "Tôi cần bôi thuốc kháng nấm đơn chất kéo dài bao nhiêu tuần sau khi hết ngứa để tránh tái phát?"
    ],
    "homeMonitoring": "Theo dõi sự thu gọn của bờ viền tổn thương sau 2 tuần bôi thuốc và giữ khô ráo hoàn toàn vùng kẽ da.",
    "doDont": {
      "do": [
        "Dùng thuốc bôi kháng nấm đơn chất đủ thời gian khuyến cáo (thường 2–4 tuần)",
        "Thay tất/đồ lót cotton hằng ngày và lau khô kỹ kẽ ngón chân sau khi tắm"
      ],
      "dont": [
        "Tuyệt đối không tự bôi kem chứa Corticoid (như Betamethasone, Clobetasol) lên vùng nghi nấm da",
        "Không cào gãi làm lây lan bào tử nấm sang vùng da lành hoặc sang người khác"
      ]
    },
    "sources": "WHO Common Skin Diseases at Primary Health Care Level (2026); AAD; Bộ Y tế VN.",
    "relatedNutrients": [
      "zinc"
    ],
    "relatedTips": [
      "hand-hygiene-vaccine"
    ],
    "relatedDrugs": [
      "drug-corticosteroids"
    ]
  },
  {
    "id": "psoriasis",
    "name": "Bệnh Vảy nến (Bệnh viêm hệ thống mạn tính)",
    "enName": "Psoriasis",
    "icd": "ICD-11: EA90",
    "system": "Da liễu & Huyết học",
    "prevalenceLevel": "Phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Ảnh hưởng khoảng 2–3% dân số toàn cầu (khoảng 125 triệu người), có thể khởi phát ở mọi lứa tuổi nhưng phổ biến nhất ở 20–30 tuổi và 50–60 tuổi (WHO / AAD-NPF).",
      "vietnam": "Tại Việt Nam, người bệnh vảy nến thường gặp nhiều gánh nặng tâm lý và dễ bị biến chứng đỏ da toàn thân/suy thượng thận do tự ý tiêm hoặc uống Corticoid không kiểm soát.",
      "riskGroups": "Người có tiền sử gia đình mắc vảy nến, người hút thuốc lá, uống nhiều rượu bia, béo phì, stress kéo dài hoặc nhiễm liên cầu họng."
    },
    "pathogenesis": "Bệnh viêm qua trung gian miễn dịch (trục IL-23 / Th17 / TNF-alpha) khiến chu kỳ thay mới tế bào biểu bì tăng tốc bất thường từ ~28 ngày rút ngắn xuống chỉ 3–5 ngày, tạo thành các mảng đỏ dày phủ vảy trắng bạc. Vảy nến KHÔNG phải bệnh truyền nhiễm và có thể kèm viêm khớp vảy nến (20–30%) cùng tăng nguy cơ tim mạch–chuyển hóa.",
    "nonModifiable": [
      "Yếu tố di truyền đa gen (như HLA-Cw6)"
    ],
    "modifiable": [
      "Ngưng hút thuốc lá, hạn chế rượu bia và kiểm soát cân nặng (giảm cân ở người thừa cân giúp cải thiện rõ độ nặng PASI)",
      "Tránh chấn thương/cào gãi da (hiện tượng Koebner gây mọc mảng vảy nến mới tại vị trí trầy xước)",
      "Quản lý stress và tầm soát sớm bệnh nền tim mạch, mỡ máu, đường huyết"
    ],
    "symptoms": [
      "Mảng da đỏ ranh giới rõ phủ nhiều lớp vảy trắng bạc dễ bong ở khuỷu tay, đầu gối, da đầu, vùng thắt lưng",
      "Tổn thương móng: rỗ móng hình đê khâu, dày sừng dưới móng hoặc tách móng",
      "Đau cứng khớp buổi sáng, sưng ngón tay/chân hình xúc xích hoặc đau gót chân (dấu hiệu viêm khớp vảy nến)"
    ],
    "redFlags": [
      "Đỏ da bong vảy lan rộng gần như toàn thân (>90% diện tích da) kèm ớn lạnh, sốt (vảy nến đỏ da toàn thân — cấp cứu da liễu)",
      "Xuất hiện đột ngột nhiều mụn mủ nông lan rộng trên nền da đỏ kèm sốt cao, mệt lả (vảy nến mủ toàn thân)",
      "Đau sưng khớp kéo dài hoặc cứng khớp buổi sáng >30 phút (cần khám khớp sớm tránh biến dạng khớp)"
    ],
    "management": [
      "Điều trị theo mức độ nặng (AAD-NPF / NICE CG153): Thể nhẹ khu trú dùng thuốc bôi phối hợp dẫn xuất Vitamin D3 (Calcipotriol) + Corticoid tại chỗ ngắn hạn, dưỡng ẩm thường xuyên và dầu gội chuyên biệt cho da đầu.",
      "Thể trung bình – nặng dùng quang trị liệu (NB-UVB), thuốc toàn thân kinh điển (Methotrexate, Cyclosporine, Acitretin) hoặc thuốc sinh học nhắm đích (kháng IL-17, IL-23, TNF-alpha) mang lại hiệu quả làm sạch da rất cao.",
      "Tuyệt đối tránh tự uống/tiêm Corticoid toàn thân vì gây bùng phát vảy nến mủ nặng khi ngưng thuốc."
    ],
    "diagnostics": [
      "Chẩn đoán lâm sàng bởi bác sĩ da liễu (đánh giá diện tích BSA và chỉ số PASI)",
      "Tầm soát định kỳ viêm khớp vảy nến (bảng câu hỏi PEST) và yếu tố nguy cơ tim mạch (huyết áp, lipid, HbA1c)"
    ],
    "myths": [
      {
        "myth": "Bệnh vảy nến lây qua tiếp xúc trực tiếp và có thể chữa khỏi vĩnh viễn bằng thuốc nam gia truyền.",
        "fact": "Vảy nến hoàn toàn KHÔNG lây nhiễm. Đây là bệnh miễn dịch mạn tính chưa có thuốc chữa khỏi vĩnh viễn 100%, nhưng y học hiện đại giúp kiểm soát sạch thương tổn lâu dài và an toàn."
      }
    ],
    "doctorQuestions": [
      "Mức độ vảy nến của tôi hiện ở thể nhẹ hay trung bình–nặng và lựa chọn điều trị an toàn lâu dài là gì?",
      "Tôi có cần tầm soát thêm viêm khớp vảy nến và nguy cơ tim mạch–chuyển hóa hằng năm không?"
    ],
    "homeMonitoring": "Theo dõi diện tích mảng da tổn thương, dấu hiệu đau cứng khớp buổi sáng và ghi nhận tác dụng phụ nếu đang dùng thuốc toàn thân.",
    "doDont": {
      "do": [
        "Dưỡng ẩm đều đặn, phơi nắng nhẹ hợp lý và duy trì cân nặng khỏe mạnh",
        "Tuân thủ tái khám chuyên khoa da liễu và tầm soát mỡ máu, đường huyết định kỳ"
      ],
      "dont": [
        "Tuyệt đối không tự ý tiêm hoặc uống Corticoid (như Dexamethasone, Medrol) không rõ phác đồ để làm lặn vảy nến nhanh",
        "Không tự bóc cậy vảy khô gây chảy máu và kích hoạt mọc thêm mảng tổn thương mới"
      ]
    },
    "sources": "AAD-NPF Guidelines of Care for Psoriasis (2020–2021); NICE CG153 (2017–2024); WHO (2023).",
    "relatedNutrients": [
      "vitamin-d3",
      "omega3",
      "vitamin-b9"
    ],
    "relatedTips": [
      "atopic-skin-barrier-care",
      "breathing-stress"
    ],
    "relatedDrugs": [
      "drug-corticosteroids"
    ]
  },
  {
    "id": "rhinosinusitis",
    "name": "Viêm mũi xoang cấp & Mạn tính",
    "enName": "Acute & Chronic Rhinosinusitis",
    "icd": "ICD-11: CA01",
    "system": "TMH – Mắt – Răng miệng",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Viêm mũi xoang cấp do virus xảy ra 2–5 lần/năm ở người lớn; chỉ khoảng 0,5–2% trường hợp tiến triển thành viêm xoang do vi khuẩn thực sự cần kháng sinh (EPOS 2020 / IDSA).",
      "vietnam": "Rất phổ biến tại các đô thị Việt Nam do ô nhiễm bụi mịn PM2.5, thời tiết thay đổi độ ẩm lớn và tỷ lệ viêm mũi dị ứng cao.",
      "riskGroups": "Người mắc viêm mũi dị ứng, lệch vách ngăn mũi, polyp mũi, hút thuốc lá, tiếp xúc bụi mịn hoặc nhiễm trùng răng hàm trên."
    },
    "pathogenesis": "Phù nề niêm mạc mũi do virus, dị ứng hoặc kích ứng làm bít tắc lỗ thông xoang, gây ứ đọng dịch nhầy, giảm thông khí xoang và đau tức vùng mặt. Khi dịch ứ kéo dài hoặc bội nhiễm vi khuẩn (S. pneumoniae, H. influenzae), tình trạng viêm nặng lên rõ rệt.",
    "nonModifiable": [
      "Bất thường cấu trúc giải phẫu mũi xoang (lệch vách ngăn, phì đại cuốn mũi, khe thông xoang hẹp)"
    ],
    "modifiable": [
      "Rửa mũi đúng kỹ thuật bằng nước muối sinh lý 0,9% pha từ nước vô trùng/đun sôi để nguội",
      "Kiểm soát tốt viêm mũi dị ứng bằng xịt mũi Corticoid tại chỗ theo chỉ định",
      "Tránh khói thuốc lá, đeo khẩu trang lọc bụi mịn và điều trị triệt để sâu răng hàm trên"
    ],
    "symptoms": [
      "Nghẹt mũi, chảy dịch mũi trước hoặc chảy dịch xuống thành sau họng gây ho khạc đờm",
      "Đau tức nặng vùng trán, hai bên gò má hoặc giữa hai mắt (tăng lên khi cúi đầu về phía trước)",
      "Giảm hoặc mất khứu giác tạm thời, mệt mỏi, hôi miệng"
    ],
    "redFlags": [
      "Sưng nề, đỏ, đau quanh hốc mắt, lồi mắt, nhìn đôi hoặc giảm thị lực đột ngột (biến chứng ổ mắt — cấp cứu ngay)",
      "Đau đầu dữ dội khác thường, sốt cao, cứng gáy, lú lẫn hoặc sưng phồng vùng trán (nghi biến chứng nội sọ)",
      "Triệu chứng kéo dài >10 ngày không giảm HOẶC diễn biến 'nặng lên 2 pha' (đỡ vài ngày rồi đột ngột sốt cao, đau mặt tăng vọt trở lại — dấu hiệu nghi bội nhiễm vi khuẩn)"
    ],
    "management": [
      "Theo EPOS 2020 và NICE NG79: hơn 90% viêm mũi xoang cấp là do virus và tự khỏi trong 7–10 ngày — điều trị chủ yếu là rửa mũi nước muối sinh lý, giảm đau hạ sốt (Paracetamol/Ibuprofen), nghỉ ngơi và xịt mũi Corticoid nếu nghẹt nhiều.",
      "Chỉ cân nhắc kháng sinh (thường Amoxicillin-Clavulanate theo bác sĩ) khi triệu chứng kéo dài >10 ngày không cải thiện, diễn biến nặng lên 2 pha hoặc khởi phát nặng (sốt ≥39°C kèm dịch mủ đặc và đau mặt liên tục ≥3–4 ngày).",
      "Thuốc xịt co mạch (Oxymetazoline/Xylometazoline) KHÔNG dùng quá 3–5 ngày liên tục để tránh viêm mũi do thuốc (nghẹt mũi dội ngược)."
    ],
    "diagnostics": [
      "Chẩn đoán viêm xoang cấp dựa trên lâm sàng; KHÔNG khuyến cáo chụp X-quang Blondeau thường quy ở ca cấp không biến chứng (EPOS 2020)",
      "Nội soi tai mũi họng và CT scan xoang chỉ định cho viêm xoang mạn (>12 tuần), nghi polyp mũi hoặc có dấu hiệu biến chứng"
    ],
    "myths": [
      {
        "myth": "Nước mũi chuyển màu vàng hoặc xanh là chắc chắn nhiễm vi khuẩn và phải uống kháng sinh ngay.",
        "fact": "Nước mũi vàng/xanh trong 5–7 ngày đầu cảm lạnh chỉ là dấu hiệu bạch cầu trung tính đang dọn dẹp virus, hoàn toàn không đủ tiêu chuẩn để kê kháng sinh."
      }
    ],
    "doctorQuestions": [
      "Tình trạng xoang của tôi hiện nghi do virus/dị ứng hay đã có dấu hiệu bội nhiễm vi khuẩn cần kháng sinh?",
      "Tôi nên dùng bình rửa mũi và xịt mũi Corticoid duy trì trong bao lâu nếu là viêm xoang mạn?"
    ],
    "homeMonitoring": "Theo dõi diễn biến triệu chứng theo mốc ngày (ngày 5–7 và ngày 10) để phát hiện kiểu 'nặng lên 2 pha' hoặc sưng đau quanh mắt.",
    "doDont": {
      "do": [
        "Rửa mũi bằng nước muối sinh lý pha từ nước cất hoặc nước đun sôi để nguội ấm",
        "Uống đủ nước, giữ ẩm không khí phòng ngủ và kê cao đầu nhẹ khi nằm"
      ],
      "dont": [
        "Tuyệt đối không dùng nước máy chưa đun sôi để rửa mũi xoang (nguy cơ nhiễm amip ăn não Naegleria fowleri cực hiếm nhưng tử vong cao)",
        "Không lạm dụng thuốc xịt co mạch mũi quá 3–5 ngày liên tiếp"
      ]
    },
    "sources": "EPOS 2020 (European Position Paper on Rhinosinusitis and Nasal Polyps); NICE NG79 (cập nhật 2024); IDSA & CDC (2024).",
    "relatedNutrients": [
      "water-electrolytes",
      "vitamin-c",
      "vitamin-d3"
    ],
    "relatedTips": ["saline-nasal-irrigation","hand-hygiene-vaccine","first-aid-nosebleed"],
    "relatedDrugs": [
      "drug-macrolide-betalactam",
      "drug-paracetamol-otc"
    ]
  },
  {
    "id": "strep-pharyngitis",
    "name": "Viêm họng liên cầu & Viêm amidan cấp",
    "enName": "Streptococcal Pharyngitis & Acute Tonsillitis",
    "icd": "ICD-11: CA02–CA03",
    "system": "TMH – Mắt – Răng miệng",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "70–85% viêm họng cấp ở trẻ em và 85–95% ở người lớn là do VIRUS; liên cầu khuẩn tan huyết beta nhóm A (GAS) chỉ chiếm khoảng 20–30% ở trẻ 5–15 tuổi và 5–15% ở người lớn (IDSA / CDC).",
      "vietnam": "Viêm họng là một trong những lý do bị lạm dụng kháng sinh nhiều nhất tại nhà thuốc Việt Nam dù phần lớn là do virus tự khỏi.",
      "riskGroups": "Trẻ 5–15 tuổi đi học, người tiếp xúc gần trong môi trường tập thể vào mùa lạnh/giao mùa."
    },
    "pathogenesis": "Liên cầu khuẩn nhóm A (Streptococcus pyogenes) bám vào niêm mạc hầu họng và amidan gây viêm mủ cấp tính; nếu không điều trị kháng sinh đúng ở ca xác định nhiễm liên cầu, một tỷ lệ nhỏ có thể gặp biến chứng muộn như thấp tim cấp hoặc viêm cầu thận sau nhiễm liên cầu.",
    "nonModifiable": [
      "Độ tuổi học đường (5–15 tuổi) có tỷ lệ lưu hành liên cầu nhóm A cao nhất"
    ],
    "modifiable": [
      "Rửa tay thường xuyên, không dùng chung ly nước/bàn chải và che miệng khi ho hắt hơi",
      "Thay bàn chải đánh răng sau 24–48 giờ dùng kháng sinh điều trị viêm họng liên cầu"
    ],
    "symptoms": [
      "Gợi ý nhiễm liên cầu nhóm A (thang điểm Centor/McIsaac): sốt ≥38°C, đau họng khởi phát đột ngột, amidan sưng đỏ có chấm/mảng xuất tiết trắng, sưng đau hạch cổ trước và KHÔNG có ho",
      "Ngược lại: đau họng kèm ho nhiều, chảy mũi, khàn tiếng, viêm kết mạc gần như chắc chắn là do VIRUS"
    ],
    "redFlags": [
      "Khó thở, thở rít thanh quản, chảy nước dãi liên tục không nuốt được (nghi viêm nắp thanh môn — cấp cứu ngay)",
      "Đau họng dữ dội lệch hẳn một bên, khít hàm khó há miệng, giọng nói nghẹt như ngậm hạt thị (nghi áp-xe quanh amidan)",
      "Cổ sưng cứng, sốt cao kéo dài hoặc phát ban đỏ mịn toàn thân kèm lưỡi đỏ như quả dâu tây (tinh hồng nhiệt)"
    ],
    "management": [
      "Điều trị triệu chứng bằng Paracetamol hoặc Ibuprofen giảm đau hạ sốt, súc họng nước muối ấm và uống đủ nước.",
      "Về kháng sinh (IDSA / NICE NG84): KHÔNG dùng kháng sinh cho viêm họng do virus.",
      "Chỉ kê kháng sinh (lựa chọn đầu tay là Penicillin V hoặc Amoxicillin đủ 10 ngày; nhóm dị ứng Penicillin dùng Cephalexin hoặc Macrolide theo bác sĩ) khi có điểm Centor/FeverPAIN cao VÀ/HOẶC test nhanh kháng nguyên liên cầu (RADT) dương tính."
    ],
    "diagnostics": [
      "Đánh giá lâm sàng theo thang điểm Centor cải tiến (McIsaac) hoặc FeverPAIN (NICE)",
      "Test nhanh kháng nguyên liên cầu (RADT) từ dịch phết họng hoặc cấy họng giúp xác định chính xác và tránh dùng kháng sinh oan"
    ],
    "myths": [
      {
        "myth": "Hễ đau rát họng hay ho vài ngày là phải uống ngay một liều kháng sinh 3–5 ngày cho dứt điểm.",
        "fact": "Trên 80% đau họng ở người lớn là do virus — kháng sinh hoàn toàn không tiêu diệt virus, lại gây tiêu chảy, loạn khuẩn ruột và kháng thuốc. Ngược lại, nếu đúng viêm họng liên cầu thì bắt buộc uống đủ 10 ngày (với nhóm Beta-lactam) mới ngừa được biến chứng thấp tim."
      }
    ],
    "doctorQuestions": [
      "Dựa trên triệu chứng hiện tại, tôi có cần làm test nhanh liên cầu họng trước khi quyết định uống kháng sinh không?",
      "Nếu phải dùng kháng sinh thì cần uống đủ mấy ngày để đảm bảo sạch vi khuẩn?"
    ],
    "homeMonitoring": "Theo dõi khả năng nuốt nước, nhiệt độ cơ thể và kiểm tra xem triệu chứng đau họng có giảm rõ sau 48–72 giờ không.",
    "doDont": {
      "do": [
        "Súc họng nước muối sinh lý ấm, uống nước ấm/mật ong (cho trẻ >1 tuổi) và giảm đau đúng liều",
        "Hoàn thành trọn vẹn đơn kháng sinh nếu đã được chẩn đoán viêm họng liên cầu"
      ],
      "dont": [
        "Không tự mua kháng sinh uống 2–3 ngày rồi ngưng khi thấy đỡ đau họng",
        "Không cho trẻ dưới 1 tuổi dùng mật ong vì nguy cơ ngộ độc Botulinum"
      ]
    },
    "sources": "IDSA Clinical Practice Guideline for GAS Pharyngitis (2012–2024); NICE NG84 (2018); CDC (2024).",
    "relatedNutrients": [
      "water-electrolytes",
      "zinc",
      "probiotics"
    ],
    "relatedTips": [
      "hand-hygiene-vaccine",
      "first-aid-fever-dengue"
    ],
    "relatedDrugs": [
      "drug-macrolide-betalactam",
      "drug-paracetamol-otc"
    ]
  },
  {
    "id": "dry-eye-disease",
    "name": "Hội chứng Khô mắt mạn tính",
    "enName": "Dry Eye Disease (Keratoconjunctivitis Sicca)",
    "icd": "ICD-11: 9A79",
    "system": "TMH – Mắt – Răng miệng",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Ảnh hưởng 5–50% dân số tùy độ tuổi và tiêu chuẩn chẩn đoán (TFOS DEWS II); tăng mạnh ở nhóm nhân viên văn phòng dùng màn hình >6 giờ/ngày và phụ nữ sau mãn kinh.",
      "vietnam": "Cực kỳ phổ biến tại các thành phố lớn do mật độ sử dụng điện thoại/máy tính cao, làm việc phòng điều hòa lạnh, bụi mịn và thói quen tự nhỏ thuốc mắt có chứa chất bảo quản hoặc Corticoid.",
      "riskGroups": "Người làm việc màn hình máy tính nhiều, người đeo kính áp tròng, phụ nữ tiền mãn kinh/mãn kinh, người sau phẫu thuật khúc xạ (LASIK), người dùng thuốc kháng histamine/chống trầm cảm."
    },
    "pathogenesis": "Mất cân bằng phim nước mắt do thiếu hụt lớp nước (suy tuyến lệ) hoặc phổ biến nhất (~80%) là tăng bay hơi nước mắt do rối loạn chức năng tuyến Meibomius ở bờ mi (tắc lớp dầu bảo vệ bề mặt giác mạc), dẫn đến viêm bề mặt nhãn cầu và tổn thương biểu mô giác mạc.",
    "nonModifiable": [
      "Tuổi cao (giảm tiết nước mắt sinh lý sau tuổi 50) và thay đổi nội tiết nữ sau mãn kinh",
      "Bệnh tự miễn hệ thống (như hội chứng Sjögren, viêm khớp dạng thấp)"
    ],
    "modifiable": [
      "Áp dụng quy tắc 20-20-20 và chủ động chớp mắt đầy đủ khi nhìn màn hình",
      "Chườm ấm bờ mi 5–10 phút mỗi tối để làm lỏng dầu tuyến Meibomius",
      "Dùng nước mắt nhân tạo KHÔNG chất bảo quản (dạng tép dùng 1 lần hoặc chai van 1 chiều) khi phải nhỏ >4 lần/ngày"
    ],
    "symptoms": [
      "Cảm giác cộm xốn như có cát trong mắt, khô rát, mỏi mắt nặng hơn về cuối ngày hoặc khi ngồi điều hòa",
      "Nhạy cảm với ánh sáng, nhìn mờ thoáng qua (nhìn rõ lại sau khi chớp mắt)",
      "Chảy nước mắt sống phản xạ (nghịch lý: mắt càng khô kích thích càng chảy nước mắt loãng không có lớp dầu)"
    ],
    "redFlags": [
      "Đau nhức mắt dữ dội, đỏ mắt đậm quanh rìa giác mạc, sợ ánh sáng mạnh hoặc giảm thị lực rõ (nghi viêm loét giác mạc/viêm màng bồ đào — khám mắt khẩn)",
      "Có chấm trắng đục trên lòng đen hoặc ghèn mủ đặc dính chặt mi mắt (đặc biệt ở người đeo kính áp tròng)"
    ],
    "management": [
      "Điều trị theo bậc của TFOS DEWS II và AAO: (1) Điều chỉnh môi trường (hạ màn hình thấp hơn tầm mắt 10–15°, tránh gió quạt/điều hòa thổi thẳng vào mặt, dùng máy tạo ẩm); (2) Bổ sung nước mắt nhân tạo (ưu tiên loại không chất bảo quản chứa Natri Hyaluronate, CMC hoặc lipid); (3) Vệ sinh bờ mi và chườm ấm hằng ngày cho nhóm rối loạn tuyến Meibomius; (4) Các ca trung bình–nặng cần bác sĩ nhãn khoa kê thuốc nhỏ kháng viêm chuyên biệt (Cyclosporine, Lifitegrast) hoặc nút điểm lệ."
    ],
    "diagnostics": [
      "Đánh giá tại phòng khám mắt: thời gian vỡ phim nước mắt (TBUT <10 giây), nhuộm Fluorescein bề mặt giác mạc, test Schirmer và soi tuyến Meibomius"
    ],
    "myths": [
      {
        "myth": "Mắt khô mỏi chỉ cần ra hiệu thuốc mua thuốc nhỏ mắt làm trắng mắt (giảm đỏ) hoặc thuốc nhỏ chứa Corticoid nhỏ lâu dài cho dịu ngay.",
        "fact": "Thuốc nhỏ làm trắng mắt chứa chất co mạch gây đỏ mắt dội ngược; đặc biệt tự ý nhỏ thuốc chứa Corticoid (như Dexamethasone, Polydexa) kéo dài có thể gây Tăng nhãn áp (Glaucoma) mù lòa vĩnh viễn và đục thủy tinh thể sớm."
      }
    ],
    "doctorQuestions": [
      "Tình trạng khô mắt của tôi thuộc nhóm thiếu nước hay do tắc tuyến dầu bờ mi (MGD)?",
      "Loại nước mắt nhân tạo không chất bảo quản nào phù hợp để tôi dùng an toàn hằng ngày?"
    ],
    "homeMonitoring": "Theo dõi mức độ cộm rát cuối ngày làm việc và tần suất cần nhỏ nước mắt nhân tạo.",
    "doDont": {
      "do": [
        "Thực hiện quy tắc 20-20-20, đặt màn hình thấp hơn tầm mắt và chườm ấm mi mắt mỗi tối",
        "Chọn nước mắt nhân tạo không chất bảo quản (preservative-free) nếu nhỏ ≥4 lần/ngày"
      ],
      "dont": [
        "Tuyệt đối không tự ý mua thuốc nhỏ mắt chứa Corticoid hoặc kháng sinh nhỏ kéo dài khi chưa khám bác sĩ mắt",
        "Không đeo kính áp tròng khi ngủ hoặc khi mắt đang đỏ cộm"
      ]
    },
    "sources": "TFOS DEWS II Dry Eye Report; AAO Dry Eye Syndrome Preferred Practice Pattern (2024).",
    "relatedNutrients": ["omega3","vitamin-a","water-electrolytes","lutein-zeaxanthin"],
    "relatedTips": ["desk-ergonomics","hydration-habit","first-aid-eye-chemical"],
    "relatedDrugs": [
      "drug-corticosteroids",
      "drug-ssri-snri"
    ]
  },
  {
    "id": "glaucoma",
    "name": "Bệnh Tăng nhãn áp (Glaucoma / Thiên đầu thống)",
    "enName": "Glaucoma",
    "icd": "ICD-11: 9C61",
    "system": "TMH – Mắt – Răng miệng",
    "prevalenceLevel": "Phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Nguyên nhân hàng đầu gây mù lòa KHÔNG THỂ HỒI PHỤC trên toàn thế giới (ảnh hưởng hơn 76 triệu người, ước tính vượt 110 triệu người vào năm 2040 — WHO / AAO).",
      "vietnam": "Tại Việt Nam, tỷ lệ người bị Glaucoma góc đóng (dễ khởi phát cơn cấp tính) và Glaucoma do lạm dụng thuốc nhỏ mắt chứa Corticoid cao hơn rõ rệt so với các nước phương Tây.",
      "riskGroups": "Người trên 40 tuổi (đặc biệt ≥60 tuổi), người có bố mẹ/anh chị em ruột bị Glaucoma, người tự nhỏ thuốc mắt chứa Corticoid kéo dài, người cận thị nặng, viễn thị, đái tháo đường hoặc tăng huyết áp."
    },
    "pathogenesis": "Tắc nghẽn đường thoát thủy dịch (góc mở tiến triển âm thầm hoặc góc đóng cấp tính) làm tăng áp lực nội nhãn (thường >21 mmHg, nhưng vẫn có thể Glaucoma nhãn áp bình thường), chèn ép và gây chết dần các sợi thần kinh thị giác từ ngoại vi vào trung tâm.",
    "nonModifiable": [
      "Tuổi trên 40–60 và tiền sử gia đình bậc 1 mắc Glaucoma (tăng nguy cơ 4–9 lần)",
      "Cấu trúc góc tiền phòng hẹp (phổ biến ở người châu Á)"
    ],
    "modifiable": [
      "Khám mắt toàn diện định kỳ (đo nhãn áp + soi đáy mắt/đĩa thị) mỗi 1–2 năm từ sau tuổi 40",
      "Tuyệt đối không tự ý dùng thuốc nhỏ mắt chứa Corticoid không kê đơn",
      "Tuân thủ nhỏ thuốc hạ nhãn áp đúng giờ hằng ngày suốt đời nếu đã được chẩn đoán"
    ],
    "symptoms": [
      "Glaucoma góc mở (phổ biến nhất): 'kẻ đánh cắp thị lực thầm lặng' — KHÔNG đau, KHÔNG đỏ mắt ở giai đoạn sớm; thị trường thu hẹp dần từ rìa ngoài (nhìn hình ống) mãi đến giai đoạn muộn mới nhận ra",
      "Glaucoma góc đóng cấp tính: đau nhức mắt và nửa đầu dữ dội đột ngột, mắt đỏ rực, nhìn mờ như qua màn sương, thấy quầng xanh đỏ quanh bóng đèn, buồn nôn và nôn"
    ],
    "redFlags": [
      "Đau nhức mắt đột ngột dữ dội kèm nhức nửa đầu, mắt đỏ, nhìn thấy quầng sáng cầu vồng quanh đèn và buồn nôn/nôn (Cơn Glaucoma góc đóng cấp — CẤP CỨU NHÃN KHOA NGAY để cứu thị lực trong vài giờ)"
    ],
    "management": [
      "Thị lực đã mất do tổn thương dây thần kinh thị giác KHÔNG thể phục hồi, nhưng phát hiện sớm và hạ nhãn áp đạt mục tiêu giúp ngăn chặn mù lòa hiệu quả.",
      "Điều trị theo AAO/NICE NG81 gồm: thuốc nhỏ mắt hạ nhãn áp (Prostaglandin như Latanoprost, chẹn Beta như Timolol...), laser tạo hình vùng bè (SLT) hoặc laser cắt mống mắt chu biên (phòng cơn góc đóng), và phẫu thuật dẫn lưu thủy dịch khi cần.",
      "Việc tuân thủ nhỏ thuốc đúng giờ mỗi ngày quyết định bảo tồn thị lực."
    ],
    "diagnostics": [
      "Đo nhãn áp (Tonometry — Goldmann) kết hợp soi đáy mắt đánh giá tỷ số lõm/đĩa thị (C/D ratio)",
      "Chụp cắt lớp võng mạc (OCT lớp sợi thần kinh thị giác) và đo thị trường tự động (Visual Field) để chẩn đoán xác định và theo dõi tiến triển"
    ],
    "myths": [
      {
        "myth": "Mắt không đau, không mờ và đo nhãn áp một lần bình thường là chắc chắn không bị Glaucoma.",
        "fact": "Glaucoma góc mở tiến triển âm thầm nhiều năm không đau; hơn nữa có thể Glaucoma nhãn áp bình thường — bắt buộc phải soi đĩa thị/chụp OCT mới loại trừ được."
      }
    ],
    "doctorQuestions": [
      "Nhãn áp mục tiêu của tôi là bao nhiêu mmHg và chỉ số OCT/thị trường lần này có ổn định không?",
      "Kỹ thuật nhỏ thuốc mắt hạ nhãn áp và ấn lệ đạo góc trong mắt trong 1–2 phút thực hiện thế nào để giảm hấp thu toàn thân?"
    ],
    "homeMonitoring": "Đặt báo thức nhỏ thuốc hạ nhãn áp đúng giờ mỗi ngày và ghi lịch đo nhãn áp/thị trường định kỳ mỗi 3–6 tháng.",
    "doDont": {
      "do": [
        "Khám mắt định kỳ từ tuổi 40 (hoặc sớm hơn nếu gia đình có người bị Glaucoma)",
        "Ấn nhẹ góc trong mắt 1–2 phút sau khi nhỏ thuốc hạ nhãn áp để tăng hiệu quả tại mắt và giảm tác dụng phụ toàn thân"
      ],
      "dont": [
        "Tuyệt đối không tự ý ngưng thuốc nhỏ hạ nhãn áp khi thấy mắt không đau nhức",
        "Không tự ý nhỏ thuốc mắt chứa Corticoid hoặc thuốc giãn đồng tử khi chưa có chỉ định bác sĩ mắt"
      ]
    },
    "sources": "AAO Primary Open-Angle & Angle-Closure Glaucoma PPP (2024); NICE NG81; Bệnh viện Mắt Trung ương.",
    "relatedNutrients": ["vitamin-a","omega3","lutein-zeaxanthin"],
    "relatedTips": ["periodic-screening","desk-ergonomics","fall-prevention-elderly"],
    "relatedDrugs": ["drug-corticosteroids", "drug-eyedrops-steroid"]
  },
  {
    "id": "periodontitis",
    "name": "Viêm nha chu (Bệnh lý mô nâng đỡ răng)",
    "enName": "Periodontitis",
    "icd": "ICD-11: DA0C",
    "system": "TMH – Mắt – Răng miệng",
    "prevalenceLevel": "Rất phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "WHO (2022–2024) ước tính viêm nha chu nặng ảnh hưởng khoảng 19% người trưởng thành toàn cầu (>1 tỷ ca), là nguyên nhân hàng đầu gây mất răng ở người lớn.",
      "vietnam": "Tỷ lệ viêm lợi và viêm nha chu ở người trưởng thành Việt Nam rất cao do thói quen ít lấy cao răng định kỳ và ít sử dụng chỉ nha khoa/bàn chải kẽ.",
      "riskGroups": "Người hút thuốc lá (tăng nguy cơ gấp 2–6 lần), người mắc đái tháo đường kiểm soát kém, phụ nữ mang thai, người cao tuổi và người ít vệ sinh kẽ răng."
    },
    "pathogenesis": "Mảng bám vi khuẩn tích tụ lâu ngày ở viền nướu khoáng hóa thành cao răng, kích hoạt phản ứng viêm mạn tính phá hủy dây chằng nha chu và tiêu xương ổ răng. Viêm nha chu có mối liên hệ 2 chiều rõ rệt với Đái tháo đường (viêm mạn làm tăng đề kháng insulin) và liên quan tăng nguy cơ bệnh tim mạch xơ vữa.",
    "nonModifiable": [
      "Tuổi cao và yếu tố nhạy cảm miễn dịch di truyền"
    ],
    "modifiable": [
      "Đánh răng đúng kỹ thuật 2 lần/ngày bằng kem đánh răng có Fluoride và làm sạch kẽ răng hằng ngày bằng chỉ nha khoa/bàn chải kẽ",
      "Lấy cao răng và khám nha khoa định kỳ mỗi 6 tháng",
      "Ngưng hút thuốc lá và kiểm soát tốt đường huyết (HbA1c)"
    ],
    "symptoms": [
      "Chảy máu chân răng khi đánh răng hoặc ăn đồ cứng, nướu sưng đỏ dễ chảy máu",
      "Hơi thở có mùi hôi dai dẳng dù đã đánh răng, tụt nướu làm răng trông dài hơn và ê buốt cổ răng",
      "Giai đoạn tiến triển: túi nha chu chảy mủ, răng lung lay, thưa dần hoặc đau khi nhai"
    ],
    "redFlags": [
      "Sưng lớn vùng má/hàm, đau nhức dữ dội, sốt cao, khó há miệng hoặc khó nuốt (nghi áp-xe nha chu/viêm mô tế bào vùng mặt cổ — cấp cứu nha khoa ngay)",
      "Răng lung lay nhiều kèm chảy mủ quanh nướu"
    ],
    "management": [
      "Điều trị nền tảng theo EFP (Liên đoàn Nha chu châu Âu) và ADA: lấy cao răng và xử lý mặt gốc răng (nạo túi nha chu) bởi bác sĩ răng hàm mặt để loại bỏ mảng bám dưới nướu, kết hợp hướng dẫn vệ sinh kẽ răng tại nhà chuẩn xác.",
      "Không tự uống kháng sinh bừa bãi để chữa chảy máu chân răng vì kháng sinh không loại bỏ được cao răng cơ học.",
      "Kiểm soát viêm nha chu ở bệnh nhân đái tháo đường giúp cải thiện đáng kể chỉ số HbA1c (~0,3–0,4% theo Cochrane)."
    ],
    "diagnostics": [
      "Đo độ sâu túi nha chu bằng cây đo nha chu (Probing Depth ≥4 mm kèm chảy máu), đánh giá mức mất bám dính và chụp X-quang kiểm tra mức tiêu xương ổ răng"
    ],
    "myths": [
      {
        "myth": "Chảy máu chân răng khi đánh răng thì nên đánh thật nhẹ hoặc tránh chải vào vùng nướu đang chảy máu.",
        "fact": "Chảy máu là dấu hiệu nướu đang viêm do mảng bám tích tụ; càng né chải mảng bám càng dày và viêm nặng hơn. Cần chải sạch nhẹ nhàng bằng bàn chải lông mềm, dùng chỉ nha khoa và đi lấy cao răng."
      }
    ],
    "doctorQuestions": [
      "Độ sâu túi nha chu và mức tiêu xương ổ răng của tôi hiện ở giai đoạn nào?",
      "Kích cỡ bàn chải kẽ hoặc chỉ nha khoa nào phù hợp nhất với khoảng kẽ răng của tôi?"
    ],
    "homeMonitoring": "Quan sát xem tình trạng chảy máu khi chải răng và dùng chỉ nha khoa có giảm dần sau 2 tuần vệ sinh đúng cách và lấy cao răng không.",
    "doDont": {
      "do": [
        "Chải răng 2 lần/ngày (mỗi lần 2 phút) bằng bàn chải lông mềm + kem đánh răng chứa Fluoride và dùng chỉ nha khoa mỗi tối",
        "Lấy cao răng định kỳ mỗi 6 tháng (3–4 tháng/lần nếu đã bị viêm nha chu)"
      ],
      "dont": [
        "Không dùng tăm tre nhọn xỉa mạnh làm tụt nướu và tổn thương gai lợi",
        "Không tự mua kháng sinh (như Rodogyl/Metronidazole) uống kéo dài thay cho việc lấy cao răng"
      ]
    },
    "sources": "WHO Global Oral Health Status Report (2022); EFP S3 Clinical Practice Guideline (2020–2022); Cochrane Review (2022).",
    "relatedNutrients": [
      "vitamin-c",
      "calcium",
      "vitamin-d3"
    ],
    "relatedTips": [
      "oral-hygiene-periodontitis"
    ],
    "relatedDrugs": [
      "drug-bisphosphonate",
      "drug-nitroimidazole"
    ]
  },
  {
    "id": "osa",
    "name": "Ngưng thở khi ngủ do tắc nghẽn (OSA)",
    "enName": "Obstructive Sleep Apnea (OSA)",
    "icd": "ICD-11: 7A41",
    "system": "Hô hấp – Miễn dịch",
    "prevalenceLevel": "Phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Ảnh hưởng khoảng 9–38% người trưởng thành ở mức độ nhẹ trở lên; hơn 80% ca trung bình–nặng chưa được chẩn đoán (AASM / Lancet Respiratory Medicine).",
      "vietnam": "Rất hay bị bỏ sót với suy nghĩ đơn thuần là 'ngáy to ngủ ngon'; là nguyên nhân thứ phát hàng đầu gây tăng huyết áp kháng trị và tai nạn giao thông do buồn ngủ ban ngày.",
      "riskGroups": "Người thừa cân/béo phì, vòng cổ lớn (nam >40 cm, nữ >35 cm), nam giới trung niên, phụ nữ sau mãn kinh, người có hàm dưới nhỏ/lệch hoặc amidan quá phát."
    },
    "pathogenesis": "Trong khi ngủ, cơ vùng hầu họng giãn ra làm xẹp lặp đi lặp lại đường thở trên, gây các cơn ngưng thở hoặc giảm thở ≥10 giây, tụt oxy máu từng đợt và vi thức giấc liên tục. Tình trạng thiếu oxy ngắt quãng kích hoạt mạnh hệ thần kinh giao cảm gây tăng huyết áp, rung nhĩ, suy tim và đề kháng insulin.",
    "nonModifiable": [
      "Cấu trúc giải phẫu hàm nhỏ, lưỡi to, vòm họng hẹp và yếu tố tuổi tác/giới tính nam"
    ],
    "modifiable": [
      "Giảm cân bền vững (giảm 10% cân nặng có thể giảm 25–30% chỉ số ngưng thở AHI)",
      "Tránh rượu bia và thuốc ngủ an thần (Benzodiazepine) trong vòng 3–4 giờ trước khi ngủ vì làm nhão cơ hầu họng nặng hơn",
      "Tập tư thế ngủ nghiêng (giảm xẹp đường thở so với nằm ngửa)"
    ],
    "symptoms": [
      "Ngáy to kéo dài, ngắt quãng với những khoảng lặng im rồi bật dậy thở hổn hển/khịt mũi (người ngủ cùng chứng kiến)",
      "Buồn ngủ quá mức ban ngày, dễ ngủ gật khi ngồi họp hoặc lái xe dù ngủ đủ 7–8 tiếng",
      "Thức dậy sáng bị khô miệng, đau đầu âm ỉ buổi sáng, tiểu đêm nhiều lần, giảm tập trung và hay cáu gắt"
    ],
    "redFlags": [
      "Buồn ngủ gật khi đang lái xe hoặc vận hành máy móc (nguy cơ tai nạn nghiêm trọng)",
      "Tăng huyết áp khó kiểm soát dù uống ≥3 loại thuốc, rung nhĩ tái phát hoặc đau tức ngực về đêm"
    ],
    "management": [
      "Liệu pháp tiêu chuẩn vàng (Mức A, AASM) cho OSA trung bình–nặng (AHI ≥15) hoặc OSA nhẹ có triệu chứng là máy thở áp lực dương liên tục (CPAP) giúp giữ đường thở mở suốt đêm, cải thiện ngay sự tỉnh táo ban ngày và hỗ trợ hạ huyết áp.",
      "Kết hợp giảm cân, tập thể dục, tránh rượu/thuốc an thần buổi tối và điều trị nghẹt mũi đi kèm.",
      "Với OSA nhẹ–trung bình không dung nạp CPAP, có thể dùng máng đẩy hàm dưới (MAD) do bác sĩ nha khoa giấc ngủ thiết kế."
    ],
    "diagnostics": [
      "Sàng lọc nhanh bằng bảng câu hỏi STOP-BANG (≥3/8 điểm gợi ý nguy cơ trung bình–cao)",
      "Chẩn đoán xác định bằng Đo đa ký giấc ngủ (Polysomnography — PSG) hoặc đa ký hô hấp tại nhà (HSAT) tính chỉ số ngưng–giảm thở AHI (Nhẹ: 5–14; Trung bình: 15–29; Nặng: ≥30 lần/giờ)"
    ],
    "myths": [
      {
        "myth": "Ngáy càng to chứng tỏ ngủ càng sâu và khỏe.",
        "fact": "Ngáy to ngắt quãng kèm thở hổn hển là dấu hiệu tắc nghẽn đường thở và thiếu oxy não hàng chục đến hàng trăm lần mỗi đêm, làm tăng mạnh nguy cơ đột quỵ và tăng huyết áp."
      }
    ],
    "doctorQuestions": [
      "Với điểm STOP-BANG và triệu chứng hiện tại, tôi nên đo đa ký giấc ngủ (PSG) tại viện hay tại nhà?",
      "Nếu chỉ số AHI ở mức trung bình–nặng, quy trình thử máy CPAP và chọn mặt nạ phù hợp như thế nào?"
    ],
    "homeMonitoring": "Nhờ người thân ghi nhận tiếng ngáy/cơn ngừng thở, chấm điểm buồn ngủ Epworth (ESS) và đo huyết áp sáng ngay sau khi thức dậy.",
    "doDont": {
      "do": [
        "Giảm cân nếu BMI ≥23 hoặc vòng eo lớn, ưu tiên nằm nghiêng khi ngủ",
        "Sử dụng máy CPAP đều đặn mỗi đêm (tối thiểu ≥4 giờ/đêm) nếu đã được chỉ định"
      ],
      "dont": [
        "Không tự ý uống thuốc ngủ an thần (nhóm Benzodiazepine) để cố ngủ sâu hơn vì thuốc làm nặng thêm cơn ngưng thở",
        "Không uống rượu bia vào buổi tối trước giờ đi ngủ"
      ]
    },
    "sources": "AASM Clinical Practice Guideline for Adult OSA (2019–2024); AHA Scientific Statement on OSA and CVD (2021).",
    "relatedNutrients": [
      "magnesium"
    ],
    "relatedTips": [
      "sleep-hygiene",
      "home-bp-protocol"
    ],
    "relatedDrugs": [
      "drug-ccb-betablocker",
      "drug-sedatives-hypnotics"
    ]
  },
  {
    "id": "heart-failure",
    "name": "Suy tim mạn tính",
    "enName": "Chronic Heart Failure",
    "icd": "ICD-11: BD10",
    "system": "Tim mạch – Chuyển hóa",
    "prevalenceLevel": "Phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "Ảnh hưởng hơn 64 triệu người trên toàn cầu; tỷ lệ mắc tăng mạnh sau tuổi 65 và là một trong những nguyên nhân nhập viện hàng đầu ở người lớn tuổi (ESC 2023 / AHA-ACC).",
      "vietnam": "Gánh nặng suy tim tại Việt Nam đang tăng nhanh do tuổi thọ tăng kết hợp biến chứng của tăng huyết áp, bệnh mạch vành (nhồi máu cơ tim) và đái tháo đường chưa kiểm soát tốt.",
      "riskGroups": "Người có tiền sử nhồi máu cơ tim/bệnh mạch vành, tăng huyết áp lâu năm, bệnh van tim, rung nhĩ, đái tháo đường típ 2 hoặc bệnh cơ tim do rượu."
    },
    "pathogenesis": "Tim bị suy yếu khả năng co bóp (suy tim phân suất tống máu giảm — HFrEF, LVEF ≤40%) hoặc bị cứng giảm khả năng giãn đổ đầy máu (HFpEF, LVEF ≥50%), dẫn đến giảm cung lượng tim nuôi cơ quan và ứ trệ dịch ngược dòng tại phổi (gây khó thở) cùng ngoại biên (gây phù chân).",
    "nonModifiable": [
      "Tuổi cao và sẹo cơ tim sau nhồi máu cơ tim cũ hoặc bệnh cơ tim di truyền"
    ],
    "modifiable": [
      "Tuân thủ tuyệt đối phác đồ thuốc nền tảng 4 trụ cột (GDMT) giúp kéo dài tuổi thọ và giảm nhập viện",
      "Cân trọng lượng cơ thể MỖI SÁNG sau khi đi tiểu để phát hiện sớm ứ dịch",
      "Hạn chế muối (<5 g muối/ngày), ngưng thuốc lá/rượu bia và tiêm phòng Cúm + Phế cầu đầy đủ"
    ],
    "symptoms": [
      "Khó thở khi gắng sức (đi bộ, leo cầu thang), tiến triển thành khó thở khi nằm phẳng (phải kê 2–3 gối cao để ngủ)",
      "Phù mềm ấn lõm hai cổ chân/cẳng chân (rõ hơn về chiều tối), tăng cân nhanh bất thường do ứ nước",
      "Mệt mỏi kéo dài, giảm khả năng gắng sức, ho khan về đêm"
    ],
    "redFlags": [
      "Khó thở dữ dội lúc nghỉ ngơi, thở dốc không nói tròn câu, ho khạc bọt hồng (nghi phù phổi cấp — gọi 115 NGAY)",
      "Tăng cân nhanh ≥2 kg trong 2–3 ngày hoặc ≥2,5 kg trong 1 tuần (dấu hiệu ứ dịch cấp cần báo bác sĩ chỉnh lợi tiểu sớm)",
      "Đau thắt ngực, ngất xỉu, mạch quá nhanh/loạn nhịp hoặc tiểu rất ít"
    ],
    "management": [
      "Y học hiện đại (ESC 2023 & AHA/ACC 2022) đã có bước tiến lớn với phác đồ 4 trụ cột cho HFrEF: ARNI (hoặc ACEi/ARB) + Chẹn Beta chuyên biệt + Kháng Aldosterone (MRA) + Ức chế SGLT2 (Empagliflozin/Dapagliflozin — có bằng chứng Mức A giảm nhập viện và tử vong ở cả HFrEF lẫn HFpEF).",
      "Thuốc lợi tiểu quai (Furosemide) giúp giảm triệu chứng phù và khó thở.",
      "Tuyệt đối tránh tự ý mua thuốc giảm đau NSAIDs vì gây giữ nước và thúc đẩy đợt suy tim mất bù cấp."
    ],
    "diagnostics": [
      "Siêu âm tim qua thành ngực đánh giá phân suất tống máu thất trái (LVEF) và cấu trúc van tim",
      "Xét nghiệm peptide lợi niệu (NT-proBNP hoặc BNP) giúp chẩn đoán xác định và tiên lượng",
      "Điện tâm đồ (ECG), X-quang ngực, chức năng thận (eGFR) và điện giải đồ (Kali, Natri)"
    ],
    "myths": [
      {
        "myth": "Người bị suy tim phải nằm nghỉ tuyệt đối, không được tập thể dục.",
        "fact": "Nghỉ ngơi tuyệt đối làm teo cơ và yếu tim nhanh hơn. Khi suy tim đã ổn định, chương trình phục hồi chức năng tim mạch (đi bộ nhẹ, tập thở, vận động vừa sức theo hướng dẫn bác sĩ) được chứng minh mức A giúp cải thiện chất lượng sống và giảm tái nhập viện."
      }
    ],
    "doctorQuestions": [
      "Phân suất tống máu (LVEF) hiện tại của tôi là bao nhiêu phần trăm và tôi đã đủ các nhóm thuốc nền tảng bảo vệ tim chưa?",
      "Giới hạn lượng nước uống hằng ngày và ngưỡng tăng cân nào thì tôi cần gọi bác sĩ điều chỉnh liều lợi tiểu?"
    ],
    "homeMonitoring": "Cân nặng mỗi sáng cùng một thời điểm (sau khi đi tiểu, trước ăn sáng), đo huyết áp–nhịp tim hàng ngày và theo dõi mức độ phù cổ chân.",
    "doDont": {
      "do": [
        "Uống thuốc tim mạch đều đặn mỗi ngày, cân sáng hằng ngày và ăn nhạt theo nguyên tắc DASH (<5g muối/ngày)",
        "Tiêm phòng vắc-xin Cúm hằng năm và Phế cầu để tránh nhiễm trùng hô hấp kích hoạt đợt mất bù"
      ],
      "dont": [
        "Tuyệt đối không tự mua thuốc giảm đau NSAIDs (Ibuprofen, Diclofenac, Meloxicam, Celecoxib) hoặc thuốc sủi bọt giàu Natri",
        "Không tự ý ngưng thuốc tim mạch khi thấy đỡ khó thở"
      ]
    },
    "sources": "ESC 2023 Focused Update of Heart Failure Guidelines; AHA/ACC/HFSA Heart Failure Guideline; Hội Tim mạch học VN.",
    "relatedNutrients": ["potassium","magnesium","iron","coq10","taurine","sports-electrolytes","sodium"],
    "relatedTips": ["dash-sodium","home-bp-protocol","hand-hygiene-vaccine","oral-hygiene-periodontitis","high-risk-vaccination-screening","polypharmacy-brown-bag-review","first-aid-electric-shock","diet-hypertension-dash-vn"],
    "relatedDrugs": [
      "drug-acei-arb",
      "drug-diuretics",
      "drug-ccb-betablocker",
      "drug-sulfonylurea-sglt2i",
      "drug-nsaids"
    ]
  },
  {
    "id": "hepatitis-c",
    "name": "Viêm gan C mạn tính (Có thể chữa khỏi hoàn toàn)",
    "enName": "Chronic Hepatitis C (HCV)",
    "icd": "ICD-11: 1E51.1",
    "system": "Truyền nhiễm phổ biến",
    "prevalenceLevel": "Phổ biến",
    "evidenceGrade": "A",
    "epidemiology": {
      "global": "WHO (2024) ước tính khoảng 50 triệu người đang sống chung với nhiễm virus viêm gan C mạn tính toàn cầu; hiện chưa có vắc-xin phòng ngừa nhưng đã có thuốc uống DAA chữa khỏi >95% trường hợp.",
      "vietnam": "Việt Nam nằm trong nhóm quốc gia có gánh nặng viêm gan virus cao; phần lớn người nhiễm HCV không có triệu chứng trong 10–20 năm đầu cho đến khi biến chứng xơ gan hoặc ung thư gan.",
      "riskGroups": "Người từng truyền máu hoặc chế phẩm máu trước năm 1995, chạy thận nhân tạo, thực hiện thủ thuật xâm lấn/xăm mình/làm móng/nha khoa bằng dụng cụ tiệt trùng kém hoặc dùng chung kim tiêm."
    },
    "pathogenesis": "Virus HCV lây qua đường máu gây viêm gan âm thầm kéo dài; khoảng 55–85% người nhiễm cấp chuyển sang mạn tính, dần hình thành mô sẹo (xơ hóa gan F1–F4) và tăng cao nguy cơ xơ gan mất bù cũng như ung thư biểu mô tế bào gan (HCC).",
    "nonModifiable": [
      "Tiền sử phơi nhiễm qua đường máu trong quá khứ"
    ],
    "modifiable": [
      "Xét nghiệm sàng lọc Anti-HCV ít nhất 1 lần ở mọi người trưởng thành (USPSTF Mức B / CDC)",
      "Điều trị triệt căn sớm bằng thuốc kháng virus tác động trực tiếp (DAA) trong 8–12 tuần",
      "Kiêng tuyệt đối rượu bia và tiêm phòng Viêm gan A, B nếu chưa có miễn dịch"
    ],
    "symptoms": [
      "Đa số hoàn toàn KHÔNG có triệu chứng rõ ràng suốt nhiều năm (bệnh thầm lặng)",
      "Một số người có thể mệt mỏi mạn tính, chán ăn, đau âm ỉ hạ sườn phải",
      "Giai đoạn muộn (xơ gan): vàng da, vàng mắt, báng bụng, phù chân, dễ bầm tím, nôn ra máu do giãn tĩnh mạch thực quản"
    ],
    "redFlags": [
      "Nôn ra máu đỏ tươi hoặc đi ngoài phân đen (vỡ giãn tĩnh mạch thực quản — cấp cứu 115 ngay)",
      "Vàng da/vàng mắt tăng nhanh, bụng chướng to nhanh, lơ mơ/lú lẫn (bệnh não gan) hoặc sốt đau bụng dữ dội"
    ],
    "management": [
      "Bước ngoặt lớn của y học thực chứng (WHO 2024 / AASLD-IDSA / Bộ Y tế VN): phác đồ thuốc uống kháng virus tác động trực tiếp toàn kiểu gen (như Sofosbuvir/Velpatasvir hoặc Glecaprevir/Pibrentasvir) uống 1 lần/ngày trong 8–12 tuần giúp chữa khỏi hoàn toàn (đạt SVR12 — không còn phát hiện virus sau ngưng thuốc 12 tuần) ở >95% người bệnh với rất ít tác dụng phụ.",
      "Lưu ý quan trọng: người đã có xơ gan tiến triển (F3–F4) dù đã chữa sạch virus HCV vẫn phải siêu âm gan + AFP mỗi 6 tháng suốt đời để tầm soát ung thư gan."
    ],
    "diagnostics": [
      "Bước 1 (Sàng lọc): Xét nghiệm kháng thể Anti-HCV trong máu",
      "Bước 2 (Khẳng định): Nếu Anti-HCV dương tính, BẮT BUỘC làm HCV-RNA định lượng (tải lượng virus) để xác nhận đang nhiễm hoạt động (vì 15–45% tự đào thải virus nhưng vẫn còn kháng thể)",
      "Đánh giá độ xơ hóa gan (chỉ số FIB-4 hoặc đo độ đàn hồi gan FibroScan) trước khi điều trị"
    ],
    "myths": [
      {
        "myth": "Viêm gan C là bệnh mãn tính không chữa khỏi được, phải uống thuốc suốt đời như Viêm gan B.",
        "fact": "Khác với Viêm gan B, Viêm gan C hiện ĐÃ CHỮA KHỎI HOÀN TOÀN (>95%) chỉ sau 8–12 tuần uống thuốc DAA. Tuy nhiên, khỏi bệnh không tạo miễn dịch vĩnh viễn nên vẫn có thể tái nhiễm nếu phơi nhiễm máu trở lại."
      }
    ],
    "doctorQuestions": [
      "Kết quả HCV-RNA và mức độ xơ hóa gan (FIB-4/FibroScan) của tôi cho thấy cần phác đồ DAA trong 8 hay 12 tuần?",
      "Thuốc DAA tôi sắp uống có tương tác với thuốc dạ dày PPI, Statin hay thuốc tim mạch tôi đang dùng không?"
    ],
    "homeMonitoring": "Uống thuốc DAA đúng giờ không bỏ liều suốt 8–12 tuần và làm xét nghiệm HCV-RNA kiểm tra sau khi kết thúc điều trị 12 tuần (SVR12).",
    "doDont": {
      "do": [
        "Làm xét nghiệm sàng lọc Anti-HCV ít nhất 1 lần trong đời cùng với sàng lọc Viêm gan B",
        "Kiêng tuyệt đối rượu bia và không dùng chung dao cạo râu, bàn chải đánh răng, bấm móng tay"
      ],
      "dont": [
        "Không tự ý uống thuốc dạ dày PPI hoặc thảo dược/thực phẩm chức năng không rõ nguồn gốc trong lúc đang uống thuốc DAA",
        "Không trì hoãn điều trị vì chờ có triệu chứng — điều trị trước khi xơ gan giúp tiên lượng tốt nhất"
      ]
    },
    "sources": "WHO Global Hepatitis Report (2024); AASLD-IDSA HCV Guidance; USPSTF Hepatitis C Screening (Grade B); Bộ Y tế VN.",
    "relatedNutrients": ["vitamin-d3","protein","milk-thistle-silymarin","artichoke-solanum"],
    "relatedTips": ["periodic-screening","hand-hygiene-vaccine","high-risk-vaccination-screening"],
    "relatedDrugs": [
      "drug-ppi",
      "drug-statin",
      "drug-paracetamol-otc"
    ]
  }
];
