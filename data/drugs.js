// 10 nhóm thuốc phổ biến tại Việt Nam & ma trận tương tác vi chất / thực phẩm
const DRUG_INTERACTIONS = [
  {
    "id": "drug-warfarin",
    "name": "Thuốc chống đông kháng Vitamin K (Warfarin / Sintrom)",
    "examples": "Warfarin, Acenocoumarol (Sintrom)",
    "category": "Tim mạch – Chống đông",
    "severity": "Nghiêm trọng",
    "evidenceGrade": "A",
    "summary": "Thuốc có khoảng điều trị hẹp (theo dõi qua chỉ số INR); biến động Vitamin K hoặc thảo dược chống kết tập tiểu cầu dễ gây cục máu đông hoặc xuất huyết nặng.",
    "avoidList": [
      "Vitamin K2 (viên uống) hoặc thay đổi đột ngột lượng rau lá xanh đậm (cải bó xôi, rau ngót, bông cải xanh) — KHÔNG cần kiêng rau xanh hoàn toàn, nhưng phải ăn lượng ĐỀU ĐẶN ổn định mỗi ngày.",
      "Tránh tự ý uống liều cao: Vitamin E (≥400 IU), Dầu cá Omega-3 liều cao (>2–3 g/ngày), Curcumin, Gừng liều cao, Glucosamine/Chondroitin, CoQ10 (cấu trúc giống Vitamin K), Melatonin và nước ép Nam việt quất đậm đặc."
    ],
    "spacingRule": "Tương tác mang tính dược lực/dược động học toàn thân nên việc uống cách giờ KHÔNG loại bỏ được tương tác — bắt buộc hỏi bác sĩ và xét nghiệm INR lại nếu thay đổi chế độ ăn hoặc thêm bất kỳ viên uống nào.",
    "depletionRisk": "Không gây hao hụt vi chất trực tiếp nhưng dễ thiếu rau xanh/folate nếu bệnh nhân hiểu nhầm phải kiêng sạch rau lá xanh.",
    "clinicalAdvice": "Giữ lượng rau lá xanh ổn định mỗi ngày trong tuần, hạn chế rượu bia và thông báo mọi thực phẩm bổ sung cho bác sĩ quản lý INR.",
    "source": "FDA Warfarin Medication Guide (2023); NIH ODS (Vitamin K, 2024); AHA/ACC (2023).",
    "relatedNutrients": [
      "vitamin-k2",
      "vitamin-e",
      "omega3",
      "coq10",
      "curcumin",
      "glucosamine",
      "cranberry",
      "ginger",
      "melatonin"
    ],
    "relatedDiseases": ["atrial-fibrillation","stroke-tia","geriatric-polypharmacy"],
    "relatedTips": [
      "first-aid-stroke-befast",
      "first-aid-chest-pain-acs",
      "first-aid-burns-bleeding"
    ],
    "timingWindow": "Cố định 1 khung giờ mỗi ngày (thường buổi tối để dễ điều chỉnh liều ngay trong ngày khi có kết quả INR)",
    "minGapHours": "Giữ lượng rau xanh giàu Vitamin K ổn định hằng ngày; tránh hoàn toàn thảo dược/NSAIDs tự ý",
    "toxicitySigns": "Chảy máu cam hoặc chân răng lâu cầm (>15 phút), tiểu đỏ/hồng, phân đen như bã cà phê, nôn ra máu, bầm tím lan rộng tự nhiên hoặc đau đầu đột ngột dữ dội."
  },
  {
    "id": "drug-statin",
    "name": "Thuốc hạ mỡ máu nhóm Statin",
    "examples": "Atorvastatin, Rosuvastatin, Simvastatin, Pravastatin",
    "category": "Tim mạch – Mỡ máu",
    "severity": "Nghiêm trọng",
    "evidenceGrade": "A",
    "summary": "Nhóm thuốc nền tảng giảm LDL-C và ngăn ngừa nhồi máu cơ tim/đột quỵ; một số loại chuyển hóa qua men gan CYP3A4 tương tác mạnh với bưởi chùm và thảo dược.",
    "avoidList": [
      "Nước ép bưởi chùm (Grapefruit) và bưởi ta Việt Nam (Citrus maxima) với Simvastatin và Atorvastatin liều cao: chứa furanocoumarin ức chế không hồi phục men CYP3A4 tại ruột (kéo dài 24–72 giờ) làm tăng vọt nồng độ thuốc trong máu, tăng nguy cơ tiêu cơ vân và tổn thương gan — cần tránh ăn/uống thường xuyên hoặc lượng lớn, việc uống cách giờ không khử hết tương tác.",
      "Berberine và men gạo đỏ (Red Yeast Rice — chứa monacolin K thực chất là lovastatin): gây cộng hưởng liều và tăng nguy cơ độc cơ/gan.",
      "Niacin (Vitamin B3) liều cao dược lý: tăng nguy cơ tổn thương cơ."
    ],
    "spacingRule": "Uống cách bột chất xơ hòa tan Psyllium Husk ít nhất 2 giờ để không giảm hấp thu thuốc. Simvastatin hiệu quả nhất khi uống buổi tối; Atorvastatin và Rosuvastatin uống bất kỳ lúc nào cố định trong ngày.",
    "depletionRisk": "Statin làm giảm nhẹ tổng hợp CoQ10 nội sinh; nếu có đau mỏi cơ cần báo bác sĩ đánh giá men cơ (CK) trước khi tự mua CoQ10.",
    "clinicalAdvice": "Không tự ý ngưng Statin khi mỡ máu về đẹp; báo bác sĩ ngay nếu đau cơ lan tỏa hai bên kèm nước tiểu sẫm màu.",
    "source": "FDA Statin Safety Guidance (2023); ESC/EAS Dyslipidaemias Update (2025); AHA/ACC (2018).",
    "relatedNutrients": [
      "coq10",
      "berberine",
      "psyllium",
      "vitamin-b3",
      "omega3"
    ],
    "relatedDiseases": [
      "dyslipidemia",
      "hypertension",
      "t2dm",
      "masld",
      "dementia",
      "hepatitis-c",
      "gallstones",
      "coronary-artery-disease",
      "stroke-tia",
      "amd-macular"
    ],
    "relatedTips": [
      "first-aid-chest-pain-acs"
    ],
    "timingWindow": "Simvastatin/Lovastatin uống buổi tối; Atorvastatin và Rosuvastatin có thể uống bất kỳ lúc nào cố định trong ngày",
    "minGapHours": "Tránh nước ép bưởi chùm hoàn toàn với Simvastatin/Lovastatin (và hạn chế với Atorvastatin)",
    "toxicitySigns": "Đau mỏi cơ lan tỏa bất thường, yếu cơ nặng, nước tiểu sẫm màu như nước trà/xá xị (nghi tiêu cơ vân — ngưng thuốc và đi khám ngay) hoặc vàng da."
  },
  {
    "id": "drug-metformin",
    "name": "Thuốc hạ đường huyết Metformin",
    "examples": "Metformin (Glucophage, Panfor)",
    "category": "Nội tiết – Đái tháo đường",
    "severity": "Cần theo dõi dài hạn",
    "evidenceGrade": "A",
    "summary": "Thuốc đầu tay điều trị đái tháo đường type 2 và hỗ trợ PCOS; sử dụng kéo dài gây giảm hấp thu Vitamin B12 tại hồi tràng.",
    "avoidList": [
      "Chống chỉ định tuyệt đối khi suy thận nặng (eGFR <30 mL/phút/1,73m²); không khởi trị mới và cần giảm liều khi eGFR 30–44 mL/phút/1,73m² (KDIGO 2024 / FDA).",
      "Uống nhiều rượu bia (tăng nguy cơ nhiễm toan lactic hiếm gặp nhưng nguy hiểm).",
      "Thận trọng khi tự phối hợp Berberine hoặc Inositol liều cao vì có thể cộng hưởng gây hạ đường huyết hoặc nặng thêm tiêu chảy."
    ],
    "spacingRule": "Uống Metformin NGAY TRONG HOẶC SAU BỮA ĂN để giảm đau bụng/tiêu chảy; uống cách bột Psyllium Husk ít nhất 2 giờ.",
    "depletionRisk": "Vitamin B12: Dùng Metformin kéo dài trên 1–2 năm làm tăng rõ rệt nguy cơ thiếu Vitamin B12 (gây thiếu máu và tê bì bàn chân dễ nhầm với biến chứng thần kinh đái tháo đường). ADA 2024 khuyến cáo xét nghiệm Vitamin B12 định kỳ mỗi năm.",
    "clinicalAdvice": "Báo bác sĩ nếu cần chụp CT hoặc chụp mạch có tiêm thuốc cản quang chứa I-ốt đường tĩnh mạch (có thể cần tạm ngưng Metformin 48 giờ nếu eGFR giảm hoặc có tổn thương thận cấp; không cần ngưng khi tiêm thuốc đối quang từ MRI).",
    "source": "ADA Standards of Care in Diabetes (2026); NIH ODS (Vitamin B12, 2024).",
    "relatedNutrients": [
      "vitamin-b12",
      "berberine",
      "inositol",
      "psyllium",
      "vitamin-b9"
    ],
    "relatedDiseases": [
      "t2dm",
      "pcos",
      "masld",
      "gestational-diabetes"
    ],
    "relatedTips": ["fiber-first","post-meal-walk","smart-lab-prep-fasting"],
    "timingWindow": "Uống NGAY TRONG HOẶC NGAY SAU BỮA ĂN (dạng giải phóng kéo dài XR thường uống sau bữa tối)",
    "minGapHours": "Uống cách bột chất xơ Psyllium Husk ít nhất 2 giờ",
    "toxicitySigns": "Hiếm gặp nhưng nguy hiểm (nhiễm toan lactic, nhất là khi suy thận/mất nước nặng): thở nhanh sâu, mệt lả dữ dội, đau cơ, đau bụng buồn nôn, lạnh tay chân."
  },
  {
    "id": "drug-ppi",
    "name": "Thuốc giảm acid dạ dày nhóm PPI",
    "examples": "Omeprazole, Esomeprazole, Pantoprazole, Rabeprazole, Lansoprazole",
    "category": "Tiêu hóa – Dạ dày",
    "severity": "Cần theo dõi dài hạn",
    "evidenceGrade": "A",
    "summary": "Ức chế mạnh tiết acid dạ dày giúp lành loét và kiểm soát GERD; dùng kéo dài nhiều năm làm giảm hấp thu một số khoáng chất và vitamin cần môi trường acid.",
    "avoidList": [
      "Không dùng PPI kéo dài nhiều năm không có chỉ định tái đánh giá từ bác sĩ tiêu hóa."
    ],
    "spacingRule": "Uống PPI trước bữa ăn sáng 30–60 phút để đạt hiệu quả khóa bơm proton tối ưu. Nếu cần uống viên Sắt hoặc Canxi, ưu tiên dạng Canxi Citrate (không cần acid dạ dày để hấp thu) và uống cách PPI tối thiểu 2 giờ.",
    "depletionRisk": "Dùng liên tục >1–2 năm làm tăng nguy cơ thiếu Magie (FDA cảnh báo hạ magie máu), Vitamin B12, Sắt và giảm hấp thu Canxi Carbonate (tăng nhẹ nguy cơ loãng xương/gãy xương ở người lớn tuổi).",
    "clinicalAdvice": "Không tự ý dừng đột ngột sau khi dùng dài ngày (dễ gây tăng tiết acid dội ngược); hỏi bác sĩ lộ trình giảm liều cách ngày.",
    "source": "FDA Drug Safety Communication (PPI & Magnesium, 2011–2023); ACG GERD Guideline (2022); NIH ODS (2024).",
    "relatedNutrients": [
      "magnesium",
      "vitamin-b12",
      "iron",
      "calcium"
    ],
    "relatedDiseases": ["gerd","hpylori","osteoporosis","iron-deficiency-anemia","hepatitis-c","gastric-cancer","geriatric-polypharmacy"],
    "relatedTips": ["meal-timing-sleep","polypharmacy-brown-bag-review"],
    "timingWindow": "Uống trước bữa ăn sáng 30–60 phút (lúc bụng đói để khóa tối đa các bơm acid sắp hoạt động)",
    "minGapHours": "Cách viên Sắt, Canxi Carbonate, Ketoconazole tối thiểu 2 giờ; tránh dùng Omeprazole/Esomeprazole cùng Clopidogrel",
    "toxicitySigns": "Dùng kéo dài nhiều năm có thể gây chuột rút/co giật do hạ Magie máu, thiếu máu/tê bì chân do thiếu B12, tiêu chảy kéo dài (C. difficile) hoặc gãy xương."
  },
  {
    "id": "drug-levothyroxine",
    "name": "Hormone tuyến giáp Levothyroxine",
    "examples": "Levothyroxine (Levothyrox, Berlthyrox, Euthyrox)",
    "category": "Nội tiết – Tuyến giáp",
    "severity": "Cần cách giờ nghiêm ngặt",
    "evidenceGrade": "A",
    "summary": "Thuốc rất nhạy cảm với thức ăn và các ion kim loại hóa trị 2/3 trong ruột; uống sai thời điểm khiến TSH dao động khó kiểm soát.",
    "avoidList": [
      "KHÔNG uống cùng cà phê, sữa, nước ép trái cây, đậu nành lượng lớn ngay lúc uống thuốc.",
      "Ngưng viên mọc tóc chứa Biotin (Vitamin B7) liều cao ít nhất 48–72 giờ trước ngày xét nghiệm TSH/FT4 vì Biotin làm sai lệch kết quả máy xét nghiệm.",
      "Tránh tự ý uống Ashwagandha hoặc tảo biển giàu I-ốt."
    ],
    "spacingRule": "Uống Levothyroxine với nước lọc tinh khiết lúc bụng đói buổi sáng, cách bữa ăn sáng 30–60 phút và cách viên Sắt, Canxi, Magie, Kẽm, thuốc kháng acid và Psyllium tối thiểu 4 giờ.",
    "depletionRisk": "Không gây hao hụt vi chất nếu liều chuẩn; dư liều kéo dài làm tăng mất xương (cần đủ Canxi & Vitamin D3).",
    "clinicalAdvice": "Giữ cố định một hãng thuốc và một khung giờ uống mỗi ngày; báo bác sĩ ngay khi biết có thai vì nhu cầu Levothyroxine thường cần tăng ~25–30% sớm.",
    "source": "ATA Hypothyroidism Guidelines (2014–2024); FDA Biotin Warning (2019); NIH MedlinePlus (2024).",
    "relatedNutrients": [
      "iron",
      "calcium",
      "magnesium",
      "psyllium",
      "vitamin-b7",
      "iodine",
      "ashwagandha"
    ],
    "relatedDiseases": ["hypothyroidism","thyroid-nodule","pregnancy-thyroid-disorders"],
    "relatedTips": ["smart-lab-prep-fasting","caffeine-cutoff","polypharmacy-brown-bag-review"],
    "timingWindow": "Uống lúc bụng đói buổi sáng với nước lọc tinh khiết, trước bữa ăn sáng 30–60 phút",
    "minGapHours": "Cách viên Sắt, Canxi, Magie, Kẽm, thuốc kháng acid và Psyllium tối thiểu 4 giờ",
    "toxicitySigns": "Dấu hiệu quá liều: tim đập nhanh hồi hộp, run tay, vã mồ hôi, mất ngủ, sụt cân nhanh, tiêu chảy hoặc đau tức ngực ở người cao tuổi."
  },
  {
    "id": "drug-acei-arb",
    "name": "Thuốc hạ áp nhóm ACEi & ARB",
    "examples": "Perindopril, Enalapril, Lisinopril, Losartan, Telmisartan, Valsartan",
    "category": "Tim mạch – Huyết áp",
    "severity": "Nghiêm trọng",
    "evidenceGrade": "A",
    "summary": "Thuốc nền tảng kiểm soát huyết áp, bảo vệ tim và thận; tác động lên hệ RAAS làm giảm thải Kali qua thận nên có nguy cơ tăng Kali máu.",
    "avoidList": [
      "KHÔNG tự ý uống viên bổ sung Kali hoặc dùng muối thay thế chứa Kali Clorua (KCl) khi đang dùng ACEi/ARB (đặc biệt nếu có kèm bệnh thận mạn hoặc đang dùng Spironolactone) — nguy cơ tăng Kali máu gây loạn nhịp tim nguy hiểm.",
      "Tránh lạm dụng thuốc giảm đau NSAIDs (Ibuprofen, Diclofenac) vì kết hợp ACEi/ARB + NSAIDs dễ gây tổn thương thận cấp."
    ],
    "spacingRule": "Uống cố định một giờ trong ngày; kiểm tra chức năng thận (Creatinine/eGFR) và điện giải đồ (Kali máu) sau 1–2 tuần khởi trị hoặc tăng liều.",
    "depletionRisk": "Không gây thiếu Kali (ngược lại giữ Kali); dùng Captopril/Enalapril kéo dài hiếm khi giảm nhẹ Kẽm.",
    "clinicalAdvice": "Rau củ quả tự nhiên giàu Kali vẫn tốt cho người có chức năng thận bình thường và Kali máu ổn định, nhưng tuyệt đối không uống viên Kali bổ sung hoặc muối thay thế giàu Kali khi eGFR giảm; cần xét nghiệm lại Creatinine/eGFR và Kali máu sau 2–4 tuần kể từ khi khởi trị hoặc tăng liều (KDIGO 2024 / AHA/ACC 2025).",
    "source": "AHA/ACC High Blood Pressure Guideline (2025); ESC (2024); KDIGO (2024); NIH ODS (Potassium, 2024).",
    "relatedNutrients": [
      "potassium",
      "water-electrolytes",
      "oresol"
    ],
    "relatedDiseases": [
      "hypertension",
      "ckd",
      "preeclampsia",
      "heart-failure",
      "coronary-artery-disease",
      "stroke-tia"
    ],
    "relatedTips": [
      "first-aid-stroke-befast",
      "home-bp-protocol"
    ],
    "timingWindow": "Uống cố định 1 lần/ngày (sáng hoặc tối theo chỉ định bác sĩ)",
    "minGapHours": "Tránh hoàn toàn viên bổ sung Kali, muối thay thế KCl và hạn chế NSAIDs trong suốt quá trình điều trị",
    "toxicitySigns": "Sưng nhanh môi, lưỡi, mặt (phù mạch do ACEi — cấp cứu ngay), ho khan kéo dài (với ACEi), chóng mặt tụt huyết áp hoặc yếu cơ/loạn nhịp tim do tăng Kali máu."
  },
  {
    "id": "drug-quinolone-tetra",
    "name": "Kháng sinh nhóm Quinolone & Tetracycline",
    "examples": "Ciprofloxacin, Levofloxacin, Ofloxacin, Doxycycline, Tetracycline",
    "category": "Kháng sinh – Nhiễm khuẩn",
    "severity": "Cần cách giờ nghiêm ngặt",
    "evidenceGrade": "A",
    "summary": "Các khoáng chất hóa trị 2–3 gắn kết tạo phức (chelate) không tan ngay trong đường tiêu hóa, có thể làm mất tới 50–90% hiệu lực của kháng sinh.",
    "avoidList": [
      "KHÔNG uống thuốc chung với sữa, sữa chua, nước cam bổ sung canxi hoặc viên đa vitamin chứa khoáng chất.",
      "Ciprofloxacin làm chậm chuyển hóa Caffeine (có thể gây hồi hộp, mất ngủ mạnh hơn nếu uống cà phê đậm)."
    ],
    "spacingRule": "Uống kháng sinh trước ít nhất 2 giờ HOẶC sau ít nhất 4–6 giờ so với Canxi, Sắt, Magie, Kẽm, Mangan, sữa/sữa chua và thuốc kháng acid dạ dày. Uống men vi sinh (như LGG) cách kháng sinh tối thiểu 2 giờ.",
    "depletionRisk": "Làm xáo trộn tạm thời hệ vi sinh đường ruột; cân nhắc chủng probiotic thực chứng (LGG hoặc S. boulardii) để giảm tiêu chảy do kháng sinh.",
    "clinicalAdvice": "Uống Doxycycline với một ly nước đầy ở tư thế đứng/ngồi thẳng và không nằm trong 30 phút để tránh loét thực quản.",
    "source": "FDA Antibiotic Prescribing Information (2024); NHS (2024); Cochrane Probiotics Review (2019).",
    "relatedNutrients": [
      "calcium",
      "iron",
      "magnesium",
      "zinc",
      "manganese",
      "probiotics",
      "caffeine"
    ],
    "relatedDiseases": [
      "uti",
      "acne",
      "hpylori",
      "community-pneumonia",
      "acute-gastroenteritis"
    ],
    "relatedTips": ["hydration-habit","sun-protection","polypharmacy-brown-bag-review"],
    "timingWindow": "Uống với 1 ly đầy nước lọc; Doxycycline uống sau ăn và không nằm ngay trong 30 phút để tránh loét thực quản",
    "minGapHours": "Uống trước ít nhất 2 giờ HOẶC sau 4–6 giờ so với Canxi, Sắt, Magie, Kẽm, sữa/sữa chua và thuốc kháng acid; cách men vi sinh 2 giờ",
    "toxicitySigns": "Đau sưng gân gót chân (nguy cơ đứt gân Achilles do Quinolone — ngưng thuốc báo bác sĩ ngay), tê bì thần kinh, nhạy cảm ánh nắng cháy da nặng hoặc tiêu chảy nước kéo dài."
  },
  {
    "id": "drug-nsaids",
    "name": "Thuốc giảm đau kháng viêm NSAIDs",
    "examples": "Ibuprofen, Diclofenac, Meloxicam, Naproxen, Celecoxib, Aspirin",
    "category": "Giảm đau – Cơ xương khớp",
    "severity": "Nghiêm trọng",
    "evidenceGrade": "A",
    "summary": "Giảm đau kháng viêm hiệu quả nhưng ức chế prostaglandin bảo vệ niêm mạc dạ dày và giảm tưới máu thận; tương tác với nhiều nhóm chất chống đông và bệnh lý cấp.",
    "avoidList": [
      "CẤM TUYỆT ĐỐI khi nghi ngờ hoặc đang mắc Sốt xuất huyết Dengue (gây xuất huyết tiêu hóa nặng và toan máu).",
      "Tránh uống chung rượu bia (tăng mạnh nguy cơ xuất huyết dạ dày).",
      "Thận trọng khi phối hợp liều cao Omega-3, Vitamin E, Curcumin hoặc Gừng bổ sung (tăng nhẹ nguy cơ chảy máu niêm mạc)."
    ],
    "spacingRule": "Luôn uống NSAIDs NGAY SAU BỮA ĂN NO với nước lọc (trừ viên bao tan trong ruột theo hướng dẫn riêng), dùng liều thấp nhất có hiệu quả trong thời gian ngắn nhất.",
    "depletionRisk": "Dùng kéo dài gây mất máu vi thể đường tiêu hóa dẫn đến thiếu Sắt (thiếu máu thiếu sắt).",
    "clinicalAdvice": "Người có tiền sử loét dạ dày, H. pylori, bệnh thận mạn (CKD), tăng huyết áp hoặc trên 65 tuổi bắt buộc hỏi bác sĩ trước khi dùng NSAIDs.",
    "source": "WHO Dengue Guidelines; ACG NSAID Ulcer Prevention; KDIGO 2024.",
    "relatedNutrients": [
      "iron",
      "omega3",
      "vitamin-e",
      "curcumin",
      "ginger"
    ],
    "relatedDiseases": ["dengue","hpylori","ckd","osteoarthritis","low-back-pain","migraine","iron-deficiency-anemia","herpes-zoster","hemorrhoids","acute-otitis-media","urticaria","heart-failure","colorectal-cancer","chickenpox","cervical-spondylosis","rheumatoid-arthritis","uterine-fibroids","lumbar-disc-herniation","cirrhosis-ald","endometriosis","lactation-mastitis","geriatric-polypharmacy"],
    "relatedTips": [
      "first-aid-fever-dengue",
      "first-aid-anaphylaxis"
    ],
    "timingWindow": "Uống NGAY SAU BỮA ĂN với nhiều nước, dùng liều thấp nhất có hiệu quả trong thời gian ngắn nhất",
    "minGapHours": "Nếu dùng cùng Aspirin liều thấp: uống Ibuprofen sau Aspirin ít nhất 30–60 phút; tuyệt đối cấm khi nghi Sốt xuất huyết Dengue",
    "toxicitySigns": "Đau rát thượng vị dữ dội, phân đen, nôn ra máu, phù chân/tiểu ít đột ngột (tổn thương thận cấp) hoặc lên cơn khó thở ở người hen nhạy cảm NSAID."
  },
  {
    "id": "drug-bisphosphonate",
    "name": "Thuốc chống loãng xương nhóm Bisphosphonate",
    "examples": "Alendronate (Fosamax), Risedronate, Ibandronate",
    "category": "Cơ xương khớp – Loãng xương",
    "severity": "Cần cách giờ nghiêm ngặt",
    "evidenceGrade": "A",
    "summary": "Sinh khả dụng đường uống vốn rất thấp (<1%) và dễ gây kích ứng loét thực quản nếu không tuân thủ đúng quy tắc uống.",
    "avoidList": [
      "KHÔNG uống cùng nước khoáng giàu canxi, sữa, cà phê, trà hay nước trái cây.",
      "KHÔNG uống đồng thời viên Canxi, Magie, Sắt hoặc thuốc kháng acid."
    ],
    "spacingRule": "Uống lúc bụng đói buổi sáng với 1 ly đầy nước lọc thường (200–250 mL), giữ tư thế đứng hoặc ngồi thẳng và không ăn/uống thuốc khác (đặc biệt Canxi/Magie) trong ít nhất 30–60 phút.",
    "depletionRisk": "Bắt buộc đảm bảo đủ Canxi (vào bữa trưa/tối) và Vitamin D3 nền thì thuốc mới xây dựng được mật độ xương hiệu quả và tránh hạ canxi máu.",
    "clinicalAdvice": "Khám răng định kỳ và báo nha sĩ nếu cần nhổ răng/cấy ghép implant trong thời gian dùng thuốc kéo dài.",
    "source": "IOF / Endocrine Society Osteoporosis Guideline (2020–2024); NIH MedlinePlus (2024).",
    "relatedNutrients": [
      "calcium",
      "vitamin-d3",
      "magnesium",
      "iron"
    ],
    "relatedDiseases": [
      "osteoporosis",
      "menopause",
      "periodontitis"
    ],
    "relatedTips": ["strength-training","fall-prevention-elderly"],
    "timingWindow": "Uống lúc bụng đói hoàn toàn ngay khi thức dậy buổi sáng với 1 ly đầy nước lọc thường (200–250 mL)",
    "minGapHours": "Không ăn, không uống đồ uống khác và không uống Canxi/Magie/thuốc khác trong ít nhất 30–60 phút (và giữ tư thế đứng/ngồi thẳng suốt thời gian này)",
    "toxicitySigns": "Đau rát xương ức/nuốt đau (viêm loét thực quản), đau âm ỉ vùng đùi/háng kéo dài không rõ nguyên nhân hoặc vết thương hàm không lành sau nhổ răng."
  },
  {
    "id": "drug-diuretics",
    "name": "Thuốc lợi tiểu hạ áp & suy tim",
    "examples": "Hydrochlorothiazide, Indapamide (Thiazide); Furosemide (Quai); Spironolactone (Giữ kali)",
    "category": "Tim mạch – Huyết áp",
    "severity": "Cần theo dõi điện giải",
    "evidenceGrade": "A",
    "summary": "Mỗi phân nhóm lợi tiểu tác động ngược nhau lên điện giải (Thiazide/Quai làm mất Kali và Magie; Spironolactone lại giữ Kali).",
    "avoidList": [
      "Với Spironolactone (lợi tiểu giữ kali): TRÁNH viên bổ sung Kali và muối thay thế KCl.",
      "Với Thiazide (lợi tiểu giữ canxi): tránh uống viên Canxi liều cao kéo dài không kiểm tra canxi máu; thận trọng ở người bệnh Gout vì Thiazide làm tăng acid uric máu."
    ],
    "spacingRule": "Thường uống vào buổi sáng (hoặc đầu giờ chiều nếu dùng 2 lần) để tránh tiểu đêm làm mất ngủ.",
    "depletionRisk": "Lợi tiểu quai (Furosemide) và Thiazide dùng kéo dài dễ gây hạ Kali, hạ Magie và tăng thải Vitamin B1 (Thiamin) (đặc biệt với Furosemide liều cao).",
    "clinicalAdvice": "Xét nghiệm điện giải đồ (Na, K, Mg) định kỳ theo lịch hẹn của bác sĩ tim mạch; báo ngay nếu chuột rút nhiều, yếu cơ hoặc chóng mặt khi đứng dậy.",
    "source": "AHA/ACC High Blood Pressure Guideline (2025); ESC (2024); NIH ODS (2024).",
    "relatedNutrients": [
      "potassium",
      "magnesium",
      "vitamin-b1",
      "calcium",
      "water-electrolytes"
    ],
    "relatedDiseases": ["hypertension","gout","ckd","kidney-stones","bph","heart-failure","cirrhosis-ald","frailty-sarcopenia-falls"],
    "relatedTips": [
      "first-aid-ors-diarrhea",
      "home-bp-protocol"
    ],
    "timingWindow": "Uống vào buổi sáng (nếu dùng 2 lần/ngày, liều thứ 2 nên uống trước 15–16 giờ để tránh tiểu đêm)",
    "minGapHours": "Tránh phối hợp NSAIDs làm mất tác dụng lợi tiểu và hại thận; không tự uống thêm Kali nếu dùng Spironolactone",
    "toxicitySigns": "Chuột rút nhiều, yếu cơ, tim đập bất thường (rối loạn Kali/Magie máu), chóng mặt tụt huyết áp khi đứng dậy, khô miệng khát nhiều hoặc khởi phát cơn đau Gout cấp (với Thiazide)."
  },
  {
    "id": "drug-paracetamol-otc",
    "name": "Paracetamol (Acetaminophen) & Thuốc cảm cúm OTC phối hợp",
    "examples": "Efferalgan, Hapacol, Panadol, Tiffy, Decolgen, Cảm xuyên hương phối hợp",
    "category": "Giảm đau – Hạ sốt (OTC)",
    "severity": "Nghiêm trọng",
    "evidenceGrade": "A",
    "summary": "Paracetamol rất an toàn ở liều chuẩn nhưng có cửa sổ an toàn hẹp nếu cộng dồn từ nhiều loại thuốc cảm cúm/đau đầu OTC khác nhau hoặc uống chung rượu bia, có thể gây hoại tử tế bào gan cấp tính đe dọa tính mạng.",
    "avoidList": [
      "TUYỆT ĐỐI KHÔNG uống cùng lúc nhiều thuốc cảm cúm, thuốc giảm đau, thuốc ho tổng hợp mà không cộng tổng hàm lượng Paracetamol (nhiều thuốc cảm OTC chứa sẵn 325–500 mg Paracetamol/viên).",
      "Tránh uống rượu bia (đặc biệt uống rượu thường xuyên ≥3 ly/ngày) khi đang dùng Paracetamol vì rượu cảm ứng men CYP2E1 làm tăng mạnh chất chuyển hóa độc gan NAPQI.",
      "Thận trọng khi dùng cùng Warfarin kéo dài liều cao (>2 g/ngày liên tục nhiều ngày có thể làm tăng nhẹ INR)."
    ],
    "spacingRule": "Người lớn khỏe mạnh: 500–1.000 mg/lần, cách nhau tối thiểu 4–6 giờ, KHÔNG vượt quá 4.000 mg/24 giờ (người nhẹ cân <50 kg, người cao tuổi hoặc có bệnh gan mạn nên giữ trần thấp hơn ≤2.000–3.000 mg/ngày theo bác sĩ). Trẻ em: 10–15 mg/kg/lần, cách 4–6 giờ, tối đa 4–5 lần/ngày và không quá 60–75 mg/kg/24 giờ.",
    "depletionRisk": "Quá liều làm cạn kiệt nhanh Glutathione dự trữ tại gan (đây là lý do N-Acetylcysteine — NAC — được dùng làm thuốc giải độc đặc hiệu tại bệnh viện).",
    "clinicalAdvice": "Luôn đọc bảng thành phần hoạt chất (tìm chữ Paracetamol hoặc Acetaminophen) trên vỏ mọi gói thuốc cảm. Nếu nghi ngờ uống quá liều, đi cấp cứu ngay trong vòng 8 giờ đầu dù chưa thấy triệu chứng để truyền NAC giải độc kịp thời.",
    "timingWindow": "Có thể uống trước hoặc sau ăn; khoảng cách tối thiểu giữa 2 liều là 4–6 giờ",
    "minGapHours": "4–6 giờ giữa các liều",
    "toxicitySigns": "Buồn nôn, nôn, đau tức vùng hạ sườn phải, chán ăn trong 24 giờ đầu; vàng da, vàng mắt, nước tiểu sẫm màu, lơ mơ sau 24–72 giờ (suy gan cấp).",
    "source": "FDA Acetaminophen Safety Guidance (2024); WHO Paediatric Guidelines (2024); Bộ Y tế VN (2023).",
    "relatedNutrients": [
      "nac"
    ],
    "relatedDiseases": ["dengue","influenza","hand-foot-mouth","febrile-seizure","acute-otitis-media","migraine","hepatitis-b","tuberculosis","herpes-zoster","bronchiolitis-rsv","pediatric-diarrhea","rabies-pep","rhinosinusitis","strep-pharyngitis","hepatitis-c","liver-cancer","thalassemia","measles","chickenpox","cervical-spondylosis","community-pneumonia","acute-bronchitis","lumbar-disc-herniation","cirrhosis-ald","endometriosis","croup-laryngotracheitis","lactation-mastitis"],
    "relatedTips": [
      "first-aid-fever-dengue"
    ]
  },
  {
    "id": "drug-corticosteroids",
    "name": "Corticoid đường uống (Kháng viêm Steroid)",
    "examples": "Prednisolone, Methylprednisolone (Medrol), Dexamethasone, Betamethasone",
    "category": "Kháng viêm – Ức chế miễn dịch",
    "severity": "Nghiêm trọng",
    "evidenceGrade": "A",
    "summary": "Thuốc kháng viêm mạnh rất hữu ích khi có chỉ định đúng (hen cấp, bệnh tự miễn, dị ứng nặng), nhưng dùng kéo dài hoặc tự ý mua trộn trong thuốc đau khớp/thuốc nam gây loãng xương, tăng đường huyết, loét dạ dày và suy tuyến thượng thận.",
    "avoidList": [
      "TRÁNH phối hợp cùng lúc với NSAIDs (Ibuprofen, Meloxicam, Diclofenac) và rượu bia vì làm tăng gấp nhiều lần nguy cơ loét và xuất huyết tiêu hóa.",
      "KHÔNG tự ý ngưng thuốc đột ngột sau khi đã dùng liều trung bình–cao kéo dài trên 2 tuần (nguy cơ suy thượng thận cấp tụt huyết áp nguy hiểm).",
      "Tránh uống thuốc nam/đông y không rõ nguồn gốc quảng cáo giảm đau khớp thần tốc (thường bị trộn lén Dexamethasone)."
    ],
    "spacingRule": "Thường uống 1 lần duy nhất vào buổi sáng (khoảng 7–8 giờ) NGAY SAU BỮA ĂN SÁNG để mô phỏng nhịp tiết cortisol tự nhiên của cơ thể, giảm mất ngủ và giảm kích ứng dạ dày.",
    "depletionRisk": "Dùng kéo dài (>3 tháng, liều ≥2,5–5 mg Prednisolone/ngày) làm giảm hấp thu Canxi, giảm hoạt hóa Vitamin D3 (gây loãng xương nhanh), tăng thải Kali và làm tăng giữ Natri/nước.",
    "clinicalAdvice": "Người phải điều trị Corticoid dài ngày hoặc lặp lại nhiều đợt cần trao đổi bác sĩ về bổ sung Canxi (1.000–1.200 mg/ngày) + Vitamin D3 (800–1.000 IU/ngày), đo mật độ xương DEXA, theo dõi đường huyết sau ăn/ngẫu nhiên (ADA 2026, Rec 2.18), kiểm soát muối và giảm liều từ từ theo phác đồ.",
    "timingWindow": "Buổi sáng (7–8 giờ) ngay sau ăn sáng",
    "minGapHours": "Uống cùng bữa ăn; tách khỏi thuốc kháng acid dạng nhôm/magie 2 giờ nếu dùng liều cao",
    "toxicitySigns": "Mặt tròn đỏ (kiểu Cushing), tăng cân vùng bụng, bầm tím da dễ dàng, yếu cơ đùi, khát nhiều/tăng đường huyết, đau thượng vị hoặc mệt lả tụt huyết áp khi ngưng thuốc.",
    "source": "ACR Guideline for Glucocorticoid-Induced Osteoporosis (2022); ADA Standards of Care in Diabetes (2026); NHS (2024).",
    "relatedNutrients": [
      "calcium",
      "vitamin-d3",
      "potassium",
      "protein"
    ],
    "relatedDiseases": ["asthma","copd","osteoporosis","t2dm","gout","allergic-rhinitis","conjunctivitis","cataract","bronchiolitis-rsv","atopic-dermatitis","urticaria","dermatophytosis-tinea","psoriasis","dry-eye-disease","glaucoma","lung-cancer","rheumatoid-arthritis","lumbar-disc-herniation","pediatric-rickets-vitd","croup-laryngotracheitis","hyperemesis-gravidarum"],
    "relatedTips": [
      "dash-sodium",
      "strength-training"
    ]
  },
  {
    "id": "drug-doacs",
    "name": "Thuốc chống đông thế hệ mới (DOACs)",
    "examples": "Rivaroxaban (Xarelto), Apixaban (Eliquis), Dabigatran (Pradaxa), Edoxaban",
    "category": "Tim mạch – Chống đông máu",
    "severity": "Nghiêm trọng",
    "evidenceGrade": "A",
    "summary": "Thuốc chống đông đường uống trực tiếp ngừa đột quỵ do rung nhĩ và huyết khối tĩnh mạch; ít tương tác thực phẩm hơn Warfarin nhưng vẫn có nguy cơ chảy máu nặng khi phối hợp sai thuốc hoặc thảo dược.",
    "avoidList": [
      "TRÁNH tự ý dùng thêm NSAIDs (Ibuprofen, Naproxen, Diclofenac, Aspirin không kê đơn) vì tăng mạnh nguy cơ xuất huyết tiêu hóa và xuất huyết nội sọ.",
      "TRÁNH thảo dược St. John's Wort (làm giảm mạnh nồng độ thuốc gây mất tác dụng chống đông) và thận trọng với liều cao Gừng, Nghệ Curcumin, Tỏi cô đặc, Bạch quả (Ginkgo), Vitamin E liều cao.",
      "Không cần kiêng rau xanh giàu Vitamin K như Warfarin (đây là ưu điểm lớn của DOACs)."
    ],
    "spacingRule": "Rivaroxaban liều 15 mg và 20 mg BẮT BUỘC uống CÙNG BỮA ĂN để hấp thu đủ sinh khả dụng; Apixaban và Dabigatran có thể uống cùng hoặc xa bữa ăn (riêng viên nang Dabigatran phải nuốt nguyên viên, không mở vỏ nang).",
    "depletionRisk": "Không gây hao hụt trực tiếp vitamin; tuy nhiên cần theo dõi công thức máu/Ferritin nếu có xuất huyết rỉ rả đường tiêu hóa và kiểm tra chức năng thận (eGFR) định kỳ 6–12 tháng để chỉnh liều.",
    "clinicalAdvice": "Không tự ý bỏ liều dù chỉ 1–2 ngày vì tác dụng chống đông hết rất nhanh (tăng nguy cơ đột quỵ). Luôn báo nha sĩ/bác sĩ phẫu thuật trước mọi thủ thuật có chảy máu.",
    "timingWindow": "Cố định khung giờ hằng ngày (Rivaroxaban 15–20 mg bắt buộc uống cùng bữa ăn)",
    "minGapHours": "Uống đúng lịch 12 giờ hoặc 24 giờ tùy thuốc; không uống gấp đôi nếu quên liều sát giờ kế tiếp",
    "toxicitySigns": "Chảy máu cam hoặc chảy máu chân răng kéo dài >15 phút, phân đen như bã cà phê, tiểu ra máu đỏ/hồng, nôn ra máu, bầm tím lan rộng tự nhiên hoặc đau đầu đột ngột dữ dội.",
    "source": "ESC 2024 Atrial Fibrillation Guidelines; EHRA Practical Guide on NOACs/DOACs; FDA.",
    "relatedNutrients": [
      "omega3",
      "vitamin-e",
      "curcumin",
      "ginger"
    ],
    "relatedDiseases": ["atrial-fibrillation","ckd","varicose-veins","stroke-tia","geriatric-polypharmacy"],
    "relatedTips": [
      "first-aid-stroke-befast",
      "first-aid-burns-bleeding"
    ]
  },
  {
    "id": "drug-antiplatelets",
    "name": "Thuốc kháng kết tập tiểu cầu (Aspirin liều thấp / Clopidogrel)",
    "examples": "Aspirin 81 mg / 100 mg, Clopidogrel (Plavix), Ticagrelor (Brilinta)",
    "category": "Tim mạch – Chống huyết khối",
    "severity": "Nghiêm trọng",
    "evidenceGrade": "A",
    "summary": "Nền tảng dự phòng thứ phát nhồi máu cơ tim, đột quỵ thiếu máu não và bảo vệ stent mạch vành; tương tác đáng chú ý với NSAIDs, thuốc dạ dày PPI và rượu bia.",
    "avoidList": [
      "TRÁNH uống Ibuprofen hoặc Naproxen ngay trước/cùng lúc với Aspirin liều thấp vì Ibuprofen cạnh tranh điểm gắn COX-1 làm mất tác dụng bảo vệ tim của Aspirin và tăng loét dạ dày.",
      "Với Clopidogrel: TRÁNH Omeprazole và Esomeprazole vì ức chế men CYP2C19 làm giảm hoạt hóa Clopidogrel (nếu cần bảo vệ dạ dày, bác sĩ thường ưu tiên Pantoprazole).",
      "Hạn chế tối đa rượu bia và thận trọng với liều cao Omega-3, Vitamin E, Curcumin hoặc Gừng cô đặc."
    ],
    "spacingRule": "Aspirin liều thấp thường uống sau bữa ăn để giảm kích ứng dạ dày. Nếu bắt buộc phải dùng Ibuprofen liều đơn lẻ theo chỉ định bác sĩ, uống Ibuprofen SAU Aspirin dạng giải phóng nhanh ít nhất 30–60 phút (hoặc trước Aspirin ít nhất 8 giờ).",
    "depletionRisk": "Dùng Aspirin kéo dài có thể gây vi xuất huyết đường tiêu hóa làm giảm dự trữ Sắt (Ferritin) theo thời gian.",
    "clinicalAdvice": "KHÔNG tự ý ngưng thuốc kháng kết tập tiểu cầu (đặc biệt khi đang đặt stent mạch vành) vì nguy cơ tắc stent cấp gây nhồi máu cơ tim tử vong. Không tự ý uống Aspirin hàng ngày để phòng đột quỵ khi chưa từng bị bệnh tim mạch (USPSTF khuyến cáo chống khởi trị dự phòng tiên phát ở người ≥60 tuổi).",
    "timingWindow": "Cố định 1 lần/ngày (thường sau bữa sáng hoặc bữa tối)",
    "minGapHours": "Cách Ibuprofen tối thiểu 30–60 phút sau uống Aspirin; tách Clopidogrel khỏi Omeprazole/Esomeprazole",
    "toxicitySigns": "Đau thượng vị kéo dài, phân đen mùi khắm, nôn ra máu, bầm tím bất thường hoặc chảy máu lâu cầm.",
    "source": "AHA/ACC Guidelines (2023–2025); FDA Safety Communication (Clopidogrel/Aspirin, 2023); USPSTF (2022).",
    "relatedNutrients": [
      "iron",
      "omega3",
      "vitamin-e",
      "ginger"
    ],
    "relatedDiseases": [
      "atrial-fibrillation",
      "hypertension",
      "preeclampsia",
      "hpylori",
      "hemorrhoids",
      "coronary-artery-disease",
      "stroke-tia",
      "amd-macular"
    ],
    "relatedTips": [
      "first-aid-chest-pain-acs",
      "first-aid-stroke-befast"
    ]
  },
  {
    "id": "drug-gout-meds",
    "name": "Thuốc điều trị Gout (Allopurinol, Febuxostat & Colchicine)",
    "examples": "Allopurinol, Febuxostat (Uloric), Colchicine",
    "category": "Cơ xương khớp – Chuyển hóa",
    "severity": "Nghiêm trọng",
    "evidenceGrade": "A",
    "summary": "Nhóm thuốc hạ acid uric nền (Allopurinol/Febuxostat) và cắt cơn gút cấp (Colchicine); đặc biệt Colchicine có khoảng điều trị rất hẹp và tương tác cực nguy hiểm với nước ép bưởi chùm cùng một số kháng sinh.",
    "avoidList": [
      "Với Colchicine: TUYỆT ĐỐI TRÁNH nước ép bưởi chùm (grapefruit) và không phối hợp với kháng sinh Clarithromycin hoặc thuốc kháng nấm Ketoconazole/Itraconazole vì ức chế mạnh CYP3A4/P-gp gây ngộ độc Colchicine đe dọa tính mạng.",
      "Hạn chế rượu bia (đặc biệt bia và rượu mạnh) và nước ngọt giàu Fructose vì làm tăng acid uric và kích phát cơn gút cấp.",
      "Không tự ý tăng liều Colchicine vượt chỉ định khi đau khớp nhiều (dễ gây tiêu chảy ồ ạt, suy tủy)."
    ],
    "spacingRule": "Allopurinol nên uống SAU BỮA ĂN với nhiều nước lọc (2–2,5 lít nước/ngày nếu không suy tim/suy thận nặng) để giảm kích ứng dạ dày và ngừa sỏi thận. Không ngưng Allopurinol/Febuxostat giữa chừng khi đang lên cơn gút cấp nếu đã uống ổn định trước đó.",
    "depletionRisk": "Colchicine dùng kéo dài liều cao hiếm khi làm giảm nhẹ hấp thu Vitamin B12; Allopurinol và Febuxostat không gây hao hụt vi chất đáng kể.",
    "clinicalAdvice": "Người gốc Việt/Đông Nam Á mang gen HLA-B*5801 có nguy cơ cao phản ứng dị ứng da nặng (hội chứng Stevens-Johnson/TEN) khi khởi trị Allopurinol — trao đổi bác sĩ về xét nghiệm gen HLA-B*5801 trước khi bắt đầu và ngưng thuốc đi khám NGAY nếu nổi ban đỏ da, loét miệng.",
    "timingWindow": "Allopurinol/Febuxostat uống sau ăn kèm nhiều nước; Colchicine uống đúng liều thấp theo đơn",
    "minGapHours": "Tránh hoàn toàn nước ép bưởi chùm trong suốt thời gian dùng Colchicine",
    "toxicitySigns": "Với Allopurinol: phát ban da, sốt, loét miệng/mắt (cấp cứu dị ứng nặng). Với Colchicine: tiêu chảy nước dữ dội, buồn nôn, đau bụng quặn, yếu cơ, tê bì chi.",
    "source": "ACR Guideline for the Management of Gout (2020); FDA Boxed Warning on Colchicine (2024); BNF (2025); Bộ Y tế VN (2023).",
    "relatedNutrients": [
      "vitamin-c",
      "water-electrolytes",
      "vitamin-b12"
    ],
    "relatedDiseases": [
      "gout",
      "kidney-stones",
      "ckd"
    ],
    "relatedTips": [
      "hydration-habit",
      "dash-sodium"
    ]
  },
  {
    "id": "drug-ssri-snri",
    "name": "Thuốc chống trầm cảm & Lo âu nhóm SSRI / SNRI",
    "examples": "Sertraline (Zoloft), Escitalopram (Lexapro), Fluoxetine (Prozac), Venlafaxine, Duloxetine",
    "category": "Thần kinh – Tâm thần",
    "severity": "Nghiêm trọng",
    "evidenceGrade": "A",
    "summary": "Nhóm thuốc điều trị đầu tay cho trầm cảm và rối loạn lo âu lan tỏa; cần tránh các thảo dược/thuốc làm tăng serotonin quá mức (Hội chứng Serotonin) và lưu ý nguy cơ xuất huyết khi phối hợp NSAIDs.",
    "avoidList": [
      "TUYỆT ĐỐI TRÁNH thảo dược St. John's Wort (Cỏ ban Âu), 5-HTP, L-Tryptophan liều cao hoặc thuốc giảm đau Tramadol khi chưa hỏi bác sĩ vì nguy cơ Hội chứng Serotonin nguy hiểm tính mạng.",
      "Thận trọng khi dùng cùng NSAIDs (Ibuprofen, Naproxen, Aspirin) vì SSRI làm giảm serotonin trong tiểu cầu, cộng hưởng làm tăng nguy cơ xuất huyết tiêu hóa.",
      "Tránh uống rượu bia (làm nặng thêm trầm cảm, buồn ngủ và giảm hiệu quả thuốc); tránh nước ép bưởi chùm với một số thuốc như Sertraline."
    ],
    "spacingRule": "Uống cố định 1 lần mỗi ngày (thường buổi sáng nếu thuốc gây tỉnh táo, hoặc buổi tối nếu gây buồn ngủ; Sertraline nên uống cùng bữa ăn để giảm buồn nôn).",
    "depletionRisk": "Không gây hao hụt trực tiếp vitamin đa số trường hợp; ở người cao tuổi (>65 tuổi) cần lưu ý nguy cơ hạ Natri máu (SIADH) trong những tuần đầu dùng thuốc.",
    "clinicalAdvice": "Thuốc thường cần 2–6 tuần mới phát huy hiệu quả rõ rệt. KHÔNG tự ý ngưng đột ngột vì dễ gây hội chứng cai thuốc (chóng mặt, cảm giác điện giật đầu, buồn nôn, lo âu dội ngược) — luôn giảm liều từ từ theo hướng dẫn bác sĩ chuyên khoa.",
    "timingWindow": "Cố định mỗi ngày (sáng hoặc tối tùy đáp ứng giấc ngủ)",
    "minGapHours": "Không phối hợp cùng St. John's Wort / 5-HTP trong suốt liệu trình và ít nhất 2 tuần sau ngưng thuốc",
    "toxicitySigns": "Hội chứng Serotonin (kích động, lú lẫn, sốt cao, vã mồ hôi, run giật cơ, nhịp tim nhanh) hoặc hạ Natri máu ở người cao tuổi (đau đầu, lơ mơ, buồn nôn, dễ té ngã).",
    "source": "NICE NG222 (Depression in adults, 2022); FDA SSRI Safety Guidance (2024); APA Guidelines (2023).",
    "relatedNutrients": [
      "omega3",
      "vitamin-d3",
      "vitamin-b9",
      "magnesium",
      "l-theanine"
    ],
    "relatedDiseases": ["depression","gad","insomnia","ibs","dry-eye-disease","postpartum-depression","panic-disorder","parkinsons-disease"],
    "relatedTips": [
      "breathing-stress",
      "mindfulness-journal",
      "sleep-hygiene"
    ]
  },
  {
    "id": "drug-macrolide-betalactam",
    "name": "Kháng sinh nhóm Macrolide & Beta-lactam",
    "examples": "Clarithromycin, Azithromycin, Erythromycin; Amoxicillin, Amoxicillin-Clavulanate (Augmentin), Cephalexin",
    "category": "Kháng sinh phổ biến",
    "severity": "Trung bình – Cao",
    "evidenceGrade": "A",
    "summary": "Hai nhóm kháng sinh kê đơn nhiều nhất cho nhiễm khuẩn hô hấp, TMH và H. pylori; trong đó Clarithromycin ức chế cực mạnh men gan CYP3A4 gây tương tác nguy hiểm với nhiều thuốc tim mạch và Gout.",
    "avoidList": [
      "Với Clarithromycin (và Erythromycin): TRÁNH phối hợp cùng Simvastatin/Atorvastatin liều cao (nguy cơ tiêu cơ vân nặng), Colchicine (nguy cơ ngộ độc tử vong) và thận trọng cao với Amlodipine/Warfarin/DOACs.",
      "Thận trọng kéo dài khoảng QT trên điện tâm đồ khi dùng Azithromycin/Clarithromycin ở người có bệnh tim mạch hoặc đang hạ Kali/Magie máu.",
      "Không tự ý dùng kháng sinh cho cảm lạnh, cúm mùa hay viêm họng do virus."
    ],
    "spacingRule": "Amoxicillin-Clavulanate (Augmentin) nên uống NGAY ĐẦU BỮA ĂN để giảm tối đa tiêu chảy và đau bụng. Men vi sinh chủng đặc hiệu (LGG hoặc S. boulardii) uống CÁCH KHÁNG SINH ít nhất 2 giờ để hỗ trợ ngừa tiêu chảy do kháng sinh.",
    "depletionRisk": "Gây xáo trộn tạm thời hệ vi sinh đường ruột (nguy cơ tiêu chảy liên quan kháng sinh); dùng kháng sinh phổ rộng dài ngày hiếm khi làm giảm nhẹ tổng hợp Vitamin K đường ruột.",
    "clinicalAdvice": "Báo rõ với bác sĩ mọi thuốc tim mạch (Statin, chống đông, chẹn kênh Canxi) và thuốc Gout đang dùng trước khi nhận đơn Clarithromycin. Uống đủ số ngày theo chỉ định, không tự ngưng giữa chừng.",
    "timingWindow": "Augmentin uống ngay đầu bữa ăn; Azithromycin 1 lần/ngày cố định giờ",
    "minGapHours": "Cách men vi sinh tối thiểu 2 giờ",
    "toxicitySigns": "Phát ban mề đay, sưng môi/khó thở (dị ứng kháng sinh), tiêu chảy nước nhiều kéo dài hoặc phân có máu (nghi viêm đại tràng C. difficile), đau cơ dữ dội/nước tiểu sẫm màu nếu phối hợp sai với Statin.",
    "source": "FDA Drug Safety Communications (2023); IDSA Guidelines (2024); Bộ Y tế VN (2023).",
    "relatedNutrients": [
      "probiotics",
      "vitamin-k2"
    ],
    "relatedDiseases": ["strep-pharyngitis","rhinosinusitis","hpylori","acute-otitis-media","vaginitis","gastric-cancer","community-pneumonia","acute-bronchitis","lactation-mastitis"],
    "relatedTips": [
      "first-aid-anaphylaxis"
    ]
  },
  {
    "id": "drug-ccb-betablocker",
    "name": "Thuốc tim mạch Chẹn kênh Canxi (CCB) & Chẹn Beta",
    "examples": "Amlodipine, Nifedipine, Felodipine; Bisoprolol, Metoprolol, Carvedilol, Nebivolol",
    "category": "Tim mạch – Huyết áp & Nhịp tim",
    "severity": "Trung bình – Cao",
    "evidenceGrade": "A",
    "summary": "Nhóm thuốc nền tảng kiểm soát huyết áp, nhịp tim, đau thắt ngực và suy tim; lưu ý tương tác với bưởi chùm (ở nhóm CCB), thuốc cảm cúm co mạch và nguyên tắc không ngưng đột ngột thuốc chẹn Beta.",
    "avoidList": [
      "Với Nifedipine, Felodipine (và thận trọng với Amlodipine): TRÁNH uống nước ép bưởi chùm (grapefruit) vì ức chế CYP3A4 tại ruột làm tăng vọt nồng độ thuốc gây tụt huyết áp mạnh và chóng mặt.",
      "TRÁNH thuốc cảm cúm/nghẹt mũi OTC chứa chất co mạch (Pseudoephedrine, Phenylephrine) và NSAIDs kéo dài vì làm tăng huyết áp ngược lại.",
      "Với nhóm Chẹn Beta (Bisoprolol, Metoprolol): KHÔNG tự ý ngưng thuốc đột ngột (nguy cơ nhịp tim nhanh dội ngược, cơn đau thắt ngực hoặc tăng huyết áp bùng phát)."
    ],
    "spacingRule": "Uống cố định 1 khung giờ mỗi ngày; Metoprolol và Carvedilol nên uống CÙNG HOẶC NGAY SAU BỮA ĂN để hấp thu ổn định và giảm choáng váng do tụt huyết áp tư thế.",
    "depletionRisk": "Nhóm Chẹn Beta có thể làm giảm nhẹ tiết Melatonin tự nhiên ban đêm ở một số người (gây khó ngủ hoặc mơ nhiều); không gây hao hụt trực tiếp vitamin chính.",
    "clinicalAdvice": "Ở bệnh nhân đái tháo đường đang dùng Chẹn Beta, thuốc có thể che lấp triệu chứng tim đập nhanh khi hạ đường huyết (chỉ còn vã mồ hôi lạnh là dấu hiệu còn rõ). Đứng dậy từ từ khi thay đổi tư thế.",
    "timingWindow": "Cố định 1 lần/ngày (sáng hoặc tối theo chỉ định bác sĩ)",
    "minGapHours": "Tránh nước ép bưởi chùm hoàn toàn với Felodipine/Nifedipine",
    "toxicitySigns": "Nhịp tim chậm <50 lần/phút kèm chóng mặt/xỉu (chẹn Beta), tụt huyết áp quá mức, khó thở khò khè mới khởi phát ở người có tiền sử hen, hoặc phù mắt cá chân nhiều (tác dụng phụ lành tính nhưng hay gặp của Amlodipine).",
    "source": "AHA/ACC High Blood Pressure Guideline (2025); ESC (2024); FDA Grapefruit Interaction Guide (2021–2025).",
    "relatedNutrients": [
      "potassium",
      "magnesium",
      "melatonin"
    ],
    "relatedDiseases": ["hypertension","heart-failure","atrial-fibrillation","osa","hyperthyroidism","dementia","chronic-constipation","coronary-artery-disease","cirrhosis-ald","pregnancy-thyroid-disorders","frailty-sarcopenia-falls"],
    "relatedTips": [
      "home-bp-protocol",
      "dash-sodium"
    ]
  },
  {
    "id": "drug-cocs",
    "name": "Thuốc tránh thai nội tiết phối hợp (COCs)",
    "examples": "Ethinylestradiol phối hợp Levonorgestrel / Drospirenone / Desogestrel (Marvelon, Diane-35, Yaz, Rigevidon)",
    "category": "Nội tiết – Sản phụ khoa",
    "severity": "Trung bình – Cao",
    "evidenceGrade": "A",
    "summary": "Thuốc tránh thai đường uống và điều trị rối loạn kinh nguyệt/PCOS hiệu quả cao; cần lưu ý các thuốc/thảo dược làm mất tác dụng tránh thai, nguy cơ huyết khối tĩnh mạch ở người hút thuốc và thay đổi một số vi chất.",
    "avoidList": [
      "TRÁNH thảo dược St. John's Wort (Cỏ ban Âu) và báo bác sĩ nếu đang dùng thuốc kháng lao (Rifampicin) hoặc thuốc chống động kinh (Carbamazepine, Phenytoin, Topiramate) vì cảm ứng men gan làm GIẢM MẠNH hiệu quả tránh thai.",
      "CHỐNG CHỈ ĐỊNH tương đối/tuyệt đối ở phụ nữ ≥35 tuổi hút thuốc lá (≥15 điếu/ngày), người có tiền sử huyết khối tĩnh mạch sâu/thuyên tắc phổi hoặc đau nửa đầu Migraine có tiền triệu (aura) do tăng nguy cơ đột quỵ.",
      "Chế phẩm chứa Drospirenone (như Yaz/Yasmin) có tính giữ Kali nhẹ — thận trọng nếu phối hợp ACEi/ARB hoặc viên uống bổ sung Kali."
    ],
    "spacingRule": "Uống cố định đúng 1 khung giờ mỗi ngày (nên uống sau bữa tối hoặc trước khi ngủ nếu hay buồn nôn nhẹ giai đoạn đầu). Nếu nôn trong vòng 2–3 giờ sau uống viên thuốc, cần xem hướng dẫn uống bù viên khác.",
    "depletionRisk": "Các nghiên cứu dinh dưỡng ghi nhận dùng thuốc tránh thai nội tiết kéo dài có liên quan đến giảm nhẹ nồng độ Folate (Vitamin B9), Vitamin B6, Vitamin B12, Vitamin C và Magie trong máu — đặc biệt quan trọng cần bổ sung Acid Folic 400 mcg/ngày ngay khi ngưng thuốc để chuẩn bị mang thai.",
    "clinicalAdvice": "Kiểm tra huyết áp trước khi bắt đầu và định kỳ mỗi năm. Kháng sinh thông thường như Amoxicillin hay Azithromycin KHÔNG làm mất tác dụng thuốc tránh thai (trừ Rifampicin/Rifabutin), nhưng nếu kháng sinh gây nôn/tiêu chảy nặng thì cần dùng thêm biện pháp dự phòng.",
    "timingWindow": "Cố định đúng một giờ mỗi ngày",
    "minGapHours": "Tránh St. John's Wort và kiểm tra tương tác khi dùng thuốc chống lao/động kinh",
    "toxicitySigns": "Quy tắc cảnh báo huyết khối ACHES: Đau bụng dữ dội, Đau ngực/khó thở đột ngột, Đau đầu dữ dội khác thường, Mờ mắt/nhìn đôi, Sưng đau nóng đỏ một bên bắp chân (cấp cứu ngay).",
    "source": "CDC U.S. Medical Eligibility Criteria for Contraceptive Use (US MEC 2024); WHO; NHS.",
    "relatedNutrients": [
      "vitamin-b9",
      "vitamin-b6",
      "vitamin-b12",
      "magnesium"
    ],
    "relatedDiseases": [
      "pcos",
      "migraine",
      "varicose-veins",
      "hypertension",
      "menopause",
      "breast-cancer",
      "cervical-cancer",
      "gallstones",
      "uterine-fibroids",
      "endometriosis"
    ],
    "relatedTips": [
      "periodic-screening"
    ]
  },
  {
    "id": "drug-sulfonylurea-sglt2i",
    "name": "Thuốc hạ đường huyết nhóm Sulfonylurea & Ức chế SGLT2",
    "examples": "Gliclazide (Diamicron), Glimepiride (Amaryl); Empagliflozin (Jardiance), Dapagliflozin (Forxiga)",
    "category": "Nội tiết – Đái tháo đường & Tim–Thận",
    "severity": "Nghiêm trọng",
    "evidenceGrade": "A",
    "summary": "Hai nhóm thuốc uống cực kỳ phổ biến cho đái tháo đường típ 2 (riêng SGLT2i còn là trụ cột bảo vệ tim và thận); cần nắm vững nguy cơ hạ đường huyết cấp của Sulfonylurea và quy tắc tạm ngưng SGLT2i khi ốm nặng/nhịn ăn.",
    "avoidList": [
      "Với Sulfonylurea (Gliclazide, Glimepiride): TRÁNH bỏ bữa, nhịn ăn đột ngột hoặc uống rượu bia lúc đói vì thuốc kích thích tiết insulin liên tục dễ gây HẠ ĐƯỜNG HUYẾT CẤP nguy hiểm.",
      "Với Ức chế SGLT2 (Empagliflozin, Dapagliflozin): TRÁNH chế độ ăn cực ít tinh bột (Keto khắc nghiệt) và tạm ngưng thuốc theo hướng dẫn bác sĩ ('Sick Day Rules') khi bị nôn ói/tiêu chảy mất nước, nhiễm trùng nặng hoặc 3–4 ngày trước phẫu thuật lớn để phòng Toan ceton đẳng đường huyết (euDKA).",
      "Thận trọng khi phối hợp thêm Berberine liều cao tự ý vì có thể cộng hưởng hạ đường huyết."
    ],
    "spacingRule": "Sulfonylurea uống ngay trước hoặc trong bữa ăn sáng (khoảng 15–30 phút trước ăn tùy dạng bào chế) để trùng đỉnh tăng đường sau ăn. SGLT2i uống 1 lần vào buổi sáng (cùng hoặc xa bữa ăn) kèm uống đủ nước lọc trong ngày để giảm tiểu đêm và giảm nhiễm nấm sinh dục.",
    "depletionRisk": "Không gây hao hụt trực tiếp vitamin B12 như Metformin; SGLT2i gây tăng thải đường qua nước tiểu làm tăng nhẹ nguy cơ mất nước nếu uống thiếu nước trong thời tiết nắng nóng.",
    "clinicalAdvice": "Người dùng Sulfonylurea luôn mang theo kẹo đường/nước ngọt phòng hạ đường huyết (Quy tắc 15–15). Người dùng SGLT2i giữ vệ sinh vùng kín sạch khô mỗi ngày để giảm nguy cơ viêm nấm tiết niệu – sinh dục.",
    "timingWindow": "Buổi sáng (Sulfonylurea ngay trước/trong bữa sáng; SGLT2i buổi sáng kèm đủ nước)",
    "minGapHours": "Không bỏ bữa sau khi đã uống Sulfonylurea; tạm ngưng SGLT2i 3–4 ngày trước phẫu thuật theo bác sĩ",
    "toxicitySigns": "Sulfonylurea: run tay, vã mồ hôi lạnh, đói cồn cào, lú lẫn (đường huyết <3,9 mmol/L). SGLT2i: buồn nôn, nôn, đau bụng, thở nhanh sâu, mệt lả bất thường ngay cả khi đường huyết đo chỉ bình thường hoặc hơi tăng (nghi toan ceton euDKA — cấp cứu ngay).",
    "source": "ADA Standards of Care in Diabetes (2026); ESC (2024); KDIGO (2024); FDA SGLT2i Safety Guidance (2024).",
    "relatedNutrients": [
      "water-electrolytes",
      "complex-carbs",
      "berberine"
    ],
    "relatedDiseases": [
      "t2dm",
      "heart-failure",
      "ckd",
      "uti",
      "acute-gastroenteritis"
    ],
    "relatedTips": [
      "first-aid-hypoglycemia",
      "hydration-habit",
      "pelvic-floor-urinary-hygiene"
    ]
  },
  {
    "id": "drug-herbal-tcm",
    "name": "Thuốc Đông y / Thuốc gia truyền & Thảo dược phổ biến tại VN",
    "examples": "Cam thảo, Nhân sâm, Bạch quả (Ginkgo), Tỏi liều cao, Hoàng liên (Berberine), Thuốc hoàn tán không rõ nguồn gốc",
    "category": "Thảo dược – Đông y",
    "severity": "Nghiêm trọng",
    "evidenceGrade": "A",
    "summary": "Nhiều thảo dược tác động mạnh lên men gan CYP450, đông máu hoặc điện giải; đặc biệt tại Việt Nam có tình trạng thuốc đông y/gia truyền trôi nổi trộn lén Corticoid, NSAIDs hoặc Sibutramine gây suy thượng thận và ngộ độc nặng.",
    "avoidList": [
      "Cam thảo (Glycyrrhizin): giữ muối nước, gây tăng huyết áp và HẠ KALI MÁU nặng — tránh dùng cùng thuốc lợi tiểu (Furosemide, Thiazide), Digoxin và thuốc hạ áp.",
      "Nhân sâm, Bạch quả (Ginkgo), Tỏi/Gừng/Nghệ liều cao: tăng nguy cơ chảy máu khi phối hợp Warfarin, DOACs, Aspirin, Clopidogrel.",
      "Thuốc đông y/hoàn tán 'chữa khớp, tăng cân, trị tiểu đường' không số đăng ký: nguy cơ rất cao trộn Dexamethasone, Phenylbutazone hoặc Glibenclamide."
    ],
    "spacingRule": "Tương tác dược lực và cảm ứng/ức chế men gan kéo dài nhiều ngày nên uống cách giờ KHÔNG loại bỏ được rủi ro. Bắt buộc báo bác sĩ mọi thang thuốc nam/bắc hoặc TPCN đang dùng.",
    "depletionRisk": "Cam thảo dùng kéo dài gây hao hụt Kali máu nặng (yếu cơ, loạn nhịp tim).",
    "clinicalAdvice": "Chỉ dùng sản phẩm thảo dược có số đăng ký lưu hành hợp pháp của Bộ Y tế; ngưng mọi thảo dược ảnh hưởng đông máu ít nhất 7–14 ngày trước phẫu thuật.",
    "source": "NIH NCCIH Herb–Drug Interactions Guide (2024); FDA Tainted Products Alerts (2024); Cục Quản lý Dược – Bộ Y tế VN (2024).",
    "relatedNutrients": [
      "ginkgo-biloba",
      "ginseng-reishi",
      "red-yeast-rice",
      "berberine",
      "potassium"
    ],
    "relatedDiseases": ["hypertension","rheumatoid-arthritis","ckd","atrial-fibrillation","liver-cancer","bppv-vertigo","cervical-spondylosis","gallstones","uterine-fibroids","stroke-tia","lumbar-disc-herniation","cirrhosis-ald","geriatric-polypharmacy"],
    "relatedTips": [
      "supplement-safety-audit",
      "polypharmacy-brown-bag-review"
    ],
    "timingWindow": "Không tự ý dùng song song với thuốc tim mạch, chống đông, tiểu đường hoặc thuốc ghép tạng",
    "minGapHours": "Uống cách giờ KHÔNG khử được tương tác toàn thân; cần bác sĩ duyệt trước khi phối hợp",
    "toxicitySigns": "Mặt tròn tích nước, tăng cân nhanh, yếu cơ chuột rút (hạ Kali), bầm tím chảy máu bất thường, vàng da hoặc hạ đường huyết đột ngột."
  },
  {
    "id": "drug-grapefruit-pomelo",
    "name": "Bưởi (Bưởi chùm & Bưởi Việt Nam) và nhóm Cam quýt",
    "examples": "Bưởi chùm (Grapefruit — Citrus paradisi), Bưởi ta (Pomelo — Citrus maxima), Cam đắng Seville",
    "category": "Tương tác Thực phẩm – Thuốc",
    "severity": "Nghiêm trọng",
    "evidenceGrade": "A",
    "summary": "Hợp chất Furanocoumarin trong bưởi ức chế KHÔNG HỒI PHỤC men chuyển hóa CYP3A4 tại ruột non làm nồng độ nhiều thuốc tim mạch/gout tăng vọt gây ngộ độc, đồng thời ức chế kênh OATP làm giảm hấp thu một số thuốc dị ứng.",
    "avoidList": [
      "Tránh ăn bưởi hoặc uống nước ép bưởi khi đang dùng: Simvastatin, Lovastatin, Atorvastatin (liều cao), Felodipine, Nifedipine, Amlodipine, Colchicine, Amiodarone, Tacrolimus/Cyclosporine và một số thuốc chống lo âu/nhịp tim.",
      "Cả bưởi Việt Nam (Citrus maxima — bưởi da xanh, bưởi Diễn, Năm Roi) đều chứa furanocoumarin tương tự bưởi chùm nên cần thận trọng tương đương.",
      "Nước ép bưởi/cam/táo ức chế kênh vận chuyển OATP làm giảm tác dụng thuốc kháng histamin Fexofenadine (Telfast)."
    ],
    "spacingRule": "Hiệu ứng ức chế CYP3A4 của bưởi kéo dài **24 đến 72 giờ**, do đó uống thuốc cách ăn bưởi vài tiếng KHÔNG an toàn — cần tránh hoàn toàn hoặc hỏi bác sĩ đổi sang thuốc không qua CYP3A4 (ví dụ Rosuvastatin, Pravastatin).",
    "depletionRisk": "Không gây hao hụt vi chất; nguy cơ chính là quá liều thuốc (tiêu cơ vân với Statin, tụt huyết áp nặng với CCB, ngộ độc Colchicine).",
    "clinicalAdvice": "Chuyển sang ăn cam ngọt thông thường (trừ khi uống Fexofenadine), táo, ổi hoặc chuối thay thế bưởi trong suốt thời gian dùng các thuốc nhạy cảm CYP3A4.",
    "source": "FDA Consumer Update: Grapefruit Juice and Some Drugs Don't Mix (2021–2025); Bailey et al. CMAJ Grapefruit–Medication Interactions; ESC/EAS (2025).",
    "relatedNutrients": [
      "red-yeast-rice",
      "vitamin-c"
    ],
    "relatedDiseases": [
      "dyslipidemia",
      "hypertension",
      "gout",
      "allergic-rhinitis"
    ],
    "relatedTips": [
      "polypharmacy-brown-bag-review"
    ],
    "timingWindow": "Tránh tuyệt đối trong suốt đợt dùng thuốc nhạy cảm CYP3A4 (hiệu lực ức chế kéo dài tới 3 ngày)",
    "minGapHours": "Cách giờ KHÔNG có tác dụng với CYP3A4 (riêng Fexofenadine cách nước ép cam/táo ≥4 giờ)",
    "toxicitySigns": "Đau nhức cơ lan tỏa, nước tiểu sẫm màu (tiêu cơ vân do Statin), choáng váng tụt huyết áp, phù chân nhiều hoặc tiêu chảy/suy tủy (ngộ độc Colchicine)."
  },
  {
    "id": "drug-tea-coffee-tannin",
    "name": "Trà xanh, Trà đặc & Cà phê (Tanin & Caffeine)",
    "examples": "Trà xanh, trà mạn, trà đen, cà phê phin/espresso, nước tăng lực chứa Caffeine",
    "category": "Tương tác Thực phẩm – Thuốc",
    "severity": "Trung bình",
    "evidenceGrade": "A",
    "summary": "Tanin và polyphenol trong trà/cà phê tạo phức khó tan làm giảm mạnh hấp thu Sắt, Levothyroxine và Bisphosphonate; đồng thời Caffeine tương tác chuyển hóa với kháng sinh Quinolone và thuốc chẹn beta.",
    "avoidList": [
      "Không uống trà/cà phê cùng lúc với viên Sắt, Kẽm (giảm hấp thu 50–60%), Levothyroxine (giảm hấp thu 25–35%) và Bisphosphonate (Alendronate — giảm hấp thu >60%).",
      "Trà xanh đậm đặc làm giảm mạnh nồng độ thuốc chẹn beta **Nadolol** trong máu (giảm hiệu quả kiểm soát huyết áp/nhịp tim).",
      "Kháng sinh **Ciprofloxacin / Enoxacin** ức chế men CYP1A2 làm chậm thải trừ Caffeine, dễ gây hồi hộp, run tay, mất ngủ và đánh trống ngực."
    ],
    "spacingRule": "Uống thuốc với nước lọc tinh khiết. Tách trà/cà phê ít nhất **60 phút** sau Levothyroxine/Bisphosphonate và **1–2 giờ** cách bữa ăn hoặc viên uống bổ sung Sắt/Kẽm.",
    "depletionRisk": "Uống trà đặc ngay sau bữa ăn hằng ngày làm tăng nguy cơ thiếu máu thiếu sắt ở phụ nữ và người ăn chay.",
    "clinicalAdvice": "Duy trì thói quen uống thuốc bằng nước lọc; giữ lượng trà/cà phê ổn định và cắt Caffeine trước giờ ngủ ít nhất 8–10 giờ.",
    "source": "NIH Office of Dietary Supplements (Iron, 2024); ATA Levothyroxine Guideline (2014–2024); FDA Drug Interactions (2024).",
    "relatedNutrients": [
      "iron",
      "zinc",
      "green-tea-egcg",
      "caffeine"
    ],
    "relatedDiseases": [
      "iron-deficiency-anemia",
      "hypothyroidism",
      "osteoporosis",
      "insomnia"
    ],
    "relatedTips": [
      "iron-absorption-pair",
      "caffeine-cutoff"
    ],
    "timingWindow": "Chỉ uống trà/cà phê sau khi đã uống thuốc hấp thu nhạy cảm từ 1–2 giờ",
    "minGapHours": "Cách ≥1 giờ với Levothyroxine/Bisphosphonate; cách ≥1–2 giờ với viên Sắt/Kẽm",
    "toxicitySigns": "TSH khó về đích dù uống đều Levothyroxine, thiếu máu thiếu sắt kéo dài, hoặc hồi hộp/tim đập nhanh/mất ngủ khi uống Ciprofloxacin kèm cà phê."
  },
  {
    "id": "drug-nitroimidazole",
    "name": "Kháng sinh nhóm Nitroimidazole (Metronidazole, Tinidazole)",
    "examples": "Metronidazole (Flagyl), Tinidazole, Ornidazole",
    "category": "Kháng sinh phổ biến",
    "severity": "Nghiêm trọng",
    "evidenceGrade": "A",
    "summary": "Nhóm kháng sinh diệt vi khuẩn kỵ khí và ký sinh trùng rất hay được kê tại Việt Nam (phác đồ diệt H. pylori, viêm âm đạo, nhiễm trùng răng hàm mặt); nổi tiếng với tương tác rượu bia và làm tăng mạnh tác dụng chống đông của Warfarin.",
    "avoidList": [
      "TUYỆT ĐỐI tránh rượu, bia, rượu thuốc và cả nước súc miệng/siro chứa cồn trong suốt thời gian uống thuốc và ít nhất **48–72 giờ sau liều cuối** (nguy cơ phản ứng giống Disulfiram: đỏ bừng mặt, đau đầu dữ dội, buồn nôn, nôn mửa, nhịp tim nhanh, tụt huyết áp).",
      "Thận trọng đặc biệt khi dùng cùng **Warfarin / Sintrom** (Metronidazole ức chế chuyển hóa Warfarin làm chỉ số INR tăng vọt gây xuất huyết nặng)."
    ],
    "spacingRule": "Tránh hoàn toàn đồ uống có cồn trong thời gian dùng thuốc + 72 giờ sau liều cuối; nếu đang dùng Warfarin bắt buộc báo bác sĩ để theo dõi sát INR và chỉnh liều.",
    "depletionRisk": "Có thể gây rối loạn hệ vi sinh đường ruột/âm đạo (tiêu chảy, nhiễm nấm Candida thứ phát).",
    "clinicalAdvice": "Uống thuốc trong hoặc ngay sau bữa ăn để giảm buồn nôn và vị kim loại ở miệng; không tự ý bỏ dở phác đồ diệt H. pylori hoặc viêm phụ khoa.",
    "source": "FDA Metronidazole Prescribing Information (2024); BNF (2025); CDC STI Treatment Guidelines (2021); Bộ Y tế VN (2023).",
    "relatedNutrients": [
      "probiotics"
    ],
    "relatedDiseases": [
      "hpylori",
      "vaginitis",
      "periodontitis",
      "gastric-cancer",
      "acute-gastroenteritis"
    ],
    "relatedTips": [
      "polypharmacy-brown-bag-review"
    ],
    "timingWindow": "Uống trong hoặc ngay sau bữa ăn để giảm kích ứng dạ dày",
    "minGapHours": "Kiêng tuyệt đối rượu bia trong đợt uống và ít nhất 48–72 giờ sau liều cuối",
    "toxicitySigns": "Đỏ bừng mặt, nôn ói dữ dội, tim đập nhanh sau khi lỡ uống rượu bia; tê bì đầu ngón tay chân (bệnh thần kinh ngoại biên nếu dùng kéo dài); chảy máu bất thường nếu đang dùng Warfarin."
  },
  {
    "id": "drug-anti-tb",
    "name": "Thuốc kháng Lao hàng 1 (Rifampicin, Isoniazid, Pyrazinamide, Ethambutol)",
    "examples": "Rifampicin (R), Isoniazid (H), Pyrazinamide (Z), Ethambutol (E), viên phối hợp RHZE",
    "category": "Truyền nhiễm – Lao",
    "severity": "Nghiêm trọng",
    "evidenceGrade": "A",
    "summary": "Phác đồ điều trị chuẩn 6 tháng tại Việt Nam có nhiều tương tác thuốc–vi chất cực mạnh: Rifampicin cảm ứng mạnh men gan làm mất tác dụng hàng loạt thuốc khác, còn Isoniazid gây hao hụt Vitamin B6 và độc gan.",
    "avoidList": [
      "**Rifampicin** làm giảm hoặc mất hoàn toàn hiệu quả của: thuốc tránh thai nội tiết (phải dùng thêm biện pháp màng chắn), Warfarin, DOACs, Statin, thuốc hạ áp CCB, Corticoid và thuốc kháng virus HIV/HCV.",
      "**Isoniazid + Rifampicin + Pyrazinamide**: tránh tuyệt đối RƯỢU BIA và hạn chế tự ý uống Paracetamol liều cao/thảo dược không rõ nguồn vì cộng hưởng độc tính gan nặng.",
      "Isoniazid có thể gây phản ứng đỏ bừng mặt, đau đầu khi ăn lượng lớn cá biển để lâu (cá ngừ/cá thu giàu Histamine) hoặc phô mai ủ lâu/thực phẩm lên men giàu Tyramine."
    ],
    "spacingRule": "Uống thuốc lao **lúc đói** (trước ăn sáng 30–60 phút hoặc sau ăn 2 giờ) vào một giờ cố định mỗi ngày để đạt nồng độ tối ưu; bổ sung **Vitamin B6 (Pyridoxine 25–50 mg/ngày)** theo đơn bác sĩ lao để phòng tê bì dây thần kinh.",
    "depletionRisk": "Isoniazid làm cạn kiệt **Vitamin B6** rất mạnh (gây viêm đa dây thần kinh ngoại biên ở người đái tháo đường, thai phụ, suy dinh dưỡng, người cao tuổi).",
    "clinicalAdvice": "Nước tiểu/mồ hôi/nước mắt chuyển màu đỏ cam là tác dụng phụ hoàn toàn bình thường của Rifampicin; tuyệt đối không tự ý ngưng thuốc gây lao kháng thuốc (MDR-TB).",
    "source": "WHO Consolidated Guidelines on Tuberculosis – Drug-Susceptible TB Treatment (2022–2024); Chương trình Chống Lao Quốc gia – Bộ Y tế VN (2024).",
    "relatedNutrients": [
      "vitamin-b6",
      "vitamin-d3"
    ],
    "relatedDiseases": [
      "tuberculosis",
      "gout"
    ],
    "relatedTips": [
      "polypharmacy-brown-bag-review"
    ],
    "timingWindow": "Uống lúc đói trước ăn sáng 30–60 phút, cố định giờ hằng ngày theo hướng dẫn trực tiếp (DOT)",
    "minGapHours": "Cách thuốc kháng acid chứa nhôm/magie tối thiểu 1–2 giờ",
    "toxicitySigns": "Vàng da, vàng mắt, buồn nôn/nôn kéo dài, đau hạ sườn phải (viêm gan do thuốc — ngưng tạm và báo bác sĩ lao ngay); nhìn mờ/giảm phân biệt màu xanh–đỏ (độc thần kinh thị giác do Ethambutol); tê bì châm chích bàn chân tay."
  },
  {
    "id": "drug-hbv-antivirals",
    "name": "Thuốc kháng virus Viêm gan B (Tenofovir TDF/TAF, Entecavir)",
    "examples": "Tenofovir Disoproxil Fumarate (TDF), Tenofovir Alafenamide (TAF), Entecavir (ETV)",
    "category": "Truyền nhiễm – Gan mật",
    "severity": "Nghiêm trọng",
    "evidenceGrade": "A",
    "summary": "Bệnh nhân Viêm gan B mạn tại Việt Nam thường uống thuốc kháng virus kéo dài nhiều năm; sai lầm phổ biến nhất là uống Entecavir ngay sau ăn (giảm gần 50% hấp thu), tự ý ngưng thuốc hoặc uống kèm thuốc độc thận/gan.",
    "avoidList": [
      "**Entecavir**: thức ăn làm giảm hấp thu thuốc tới 40–50% — KHÔNG uống cùng bữa ăn.",
      "**Tenofovir (TDF)**: tránh dùng chung NSAIDs liều cao/kéo dài (Ibuprofen, Diclofenac, Meloxicam) hoặc thảo dược độc thận vì làm tăng nguy cơ tổn thương ống thận và giảm mật độ xương.",
      "Tránh rượu bia và các loại 'thảo dược giải độc gan' không kiểm định trong quá trình điều trị kháng virus."
    ],
    "spacingRule": "**Entecavir** bắt buộc uống lúc đói (ít nhất 2 giờ sau ăn VÀ 2 giờ trước bữa ăn kế tiếp, thường trước khi đi ngủ). **Tenofovir (TDF/TAF)** nên uống cùng bữa ăn vào giờ cố định hằng ngày.",
    "depletionRisk": "Tenofovir (TDF) dùng dài hạn có thể làm giảm nhẹ mật độ khoáng xương (cần đảm bảo đủ Canxi & Vitamin D và theo dõi chức năng thận/phốt pho máu định kỳ).",
    "clinicalAdvice": "TUYỆT ĐỐI không tự ý ngưng thuốc kháng virus khi thấy men gan bình thường hoặc HBV-DNA về âm tính vì nguy cơ bùng phát viêm gan tối cấp đe dọa tính mạng.",
    "source": "WHO Guidelines for Chronic Hepatitis B (2024); AASLD Hepatitis B Guidance (2023); Bộ Y tế VN – Hướng dẫn chẩn đoán và điều trị Viêm gan virus B (2019–2024).",
    "relatedNutrients": [
      "vitamin-d3",
      "calcium",
      "phosphorus"
    ],
    "relatedDiseases": [
      "hepatitis-b",
      "liver-cancer",
      "ckd",
      "osteoporosis"
    ],
    "relatedTips": [
      "polypharmacy-brown-bag-review",
      "smart-lab-prep-fasting"
    ],
    "timingWindow": "Entecavir: lúc đói (cách ăn ≥2 giờ); Tenofovir (TDF/TAF): cùng bữa ăn cố định mỗi ngày",
    "minGapHours": "Entecavir cách bữa ăn tối thiểu 2 giờ trước và sau",
    "toxicitySigns": "Đau nhức xương bất thường, phù chân, tiểu ít hoặc men gan tăng vọt sau khi tự ý bỏ thuốc."
  }

];


// Ma trận An toàn Thuốc không kê đơn (OTC) theo 4 nhóm đối tượng nhạy cảm (v2.16.0)
// Nguồn: FDA / NHS / WHO / Bộ Y tế Việt Nam (QĐ 2760/QĐ-BYT)
const OTC_SAFETY_GROUPS = [
  { id: "children", label: "Trẻ em" },
  { id: "pregnancy", label: "Mang thai / Cho con bú" },
  { id: "htn_ckd", label: "Tăng HA / Bệnh thận" },
  { id: "dengue", label: "Nghi Sốt xuất huyết" }
];

const OTC_SAFETY_MATRIX = [
  {
    id: "otc-paracetamol",
    name: "Paracetamol (Acetaminophen) đơn chất",
    use: "Hạ sốt, giảm đau nhẹ–trung bình",
    relatedDrugId: "drug-paracetamol-otc",
    groups: {
      children: { level: "safe", text: "Ưu tiên số 1: đúng liều 10–15 mg/kg/lần, cách 4–6h, tối đa 60 mg/kg/ngày (trẻ <3 tháng KHÔNG tự dùng tại nhà — cần đi khám ngay nếu sốt ≥38°C theo AAP 2021 / WHO 2024)." },
      pregnancy: { level: "safe", text: "Lựa chọn ưu tiên hàng đầu khi cần hạ sốt/giảm đau; dùng liều thấp nhất có hiệu quả trong thời gian ngắn nhất." },
      htn_ckd: { level: "safe", text: "An toàn cho huyết áp và thận hơn NSAIDs (tránh dạng sủi nhiều natri nếu đang tăng huyết áp hoặc suy tim)." },
      dengue: { level: "safe", text: "THUỐC HẠ SỐT DUY NHẤT ĐƯỢC PHÉP DÙNG theo QĐ 2760/QĐ-BYT (2023) (không vượt quá 60 mg/kg/ngày để bảo vệ gan)." }
    }
  },
  {
    id: "otc-ibuprofen",
    name: "Ibuprofen & nhóm giảm đau NSAIDs (Diclofenac, Naproxen)",
    use: "Giảm đau cơ khớp, hạ sốt kháng viêm",
    relatedDrugId: "drug-nsaids",
    groups: {
      children: { level: "caution", text: "Chỉ dùng cho trẻ ≥6 tháng khi KHÔNG nghi sốt xuất huyết, thủy đậu hay mất nước; tuyệt đối không phối hợp tự ý." },
      pregnancy: { level: "avoid", text: "TRÁNH từ tuần 20 trở đi (FDA cảnh báo giảm nước ối, đóng sớm ống động mạch thai nhi); tránh suốt thai kỳ nếu không có chỉ định." },
      htn_ckd: { level: "avoid", text: "TRÁNH: gây giữ muối nước, tăng huyết áp và suy giảm chức năng thận cấp (đặc biệt khi đang dùng ACEi/ARB + lợi tiểu)." },
      dengue: { level: "avoid", text: "TUYỆT ĐỐI CẤM: tăng nặng nguy cơ xuất huyết tiêu hóa, rối loạn đông máu và tổn thương thận." }
    }
  },
  {
    id: "otc-aspirin",
    name: "Aspirin (liều giảm đau/hạ sốt OTC)",
    use: "Giảm đau, hạ sốt (khác với Aspirin liều thấp tim mạch kê đơn)",
    relatedDrugId: "drug-antiplatelets",
    groups: {
      children: { level: "avoid", text: "TUYỆT ĐỐI CẤM cho trẻ em & thanh thiếu niên <16–18 tuổi khi sốt/nhiễm virus vì nguy cơ Hội chứng Reye gây tổn thương não–gan." },
      pregnancy: { level: "avoid", text: "TRÁNH dùng liều giảm đau OTC (chỉ dùng Aspirin liều thấp 81 mg dự phòng tiền sản giật khi có đơn bác sĩ sản khoa)." },
      htn_ckd: { level: "caution", text: "Tăng nguy cơ xuất huyết dạ dày; không tự ý dùng nếu không có chỉ định tim mạch rõ ràng." },
      dengue: { level: "avoid", text: "TUYỆT ĐỐI CẤM: ức chế kết tập tiểu cầu không hồi phục, nguy cơ chảy máu nặng đe dọa tính mạng." }
    }
  },
  {
    id: "otc-cold-combo",
    name: "Thuốc cảm cúm phối hợp (chứa Phenylephrine / Pseudoephedrine)",
    use: "Nghẹt mũi, sổ mũi, sốt đau đầu (viên tổng hợp)",
    relatedDrugId: "drug-paracetamol-otc",
    groups: {
      children: { level: "avoid", text: "TRÁNH cho trẻ <6 tuổi (nguy cơ quá liều kép Paracetamol và tác dụng phụ tim mạch/thần kinh); ưu tiên rửa mũi nước muối sinh lý." },
      pregnancy: { level: "avoid", text: "TRÁNH thuốc co mạch mũi đường uống (đặc biệt 3 tháng đầu) vì giảm tưới máu nhau thai và tăng huyết áp." },
      htn_ckd: { level: "avoid", text: "TRÁNH: chất co mạch (Phenylephrine, Pseudoephedrine) làm tăng huyết áp và tăng nhịp tim, làm mất tác dụng thuốc hạ áp." },
      dengue: { level: "avoid", text: "TRÁNH dùng viên phối hợp nhiều hoạt chất (nhiều loại có kèm NSAID/Aspirin hoặc gây trùng liều Paracetamol)." }
    }
  },
  {
    id: "otc-antihistamine",
    name: "Kháng histamin H1 (Thế hệ 2: Cetirizine, Loratadine vs Thế hệ 1: Chlorpheniramine)",
    use: "Viêm mũi dị ứng, nổi mề đay, ngứa",
    relatedDrugId: "drug-antihistamine",
    groups: {
      children: { level: "caution", text: "Ưu tiên thế hệ 2 (Cetirizine/Loratadine dạng siro đúng tuổi ≥2 tuổi); tránh thế hệ 1 cho trẻ <2 tuổi vì gây buồn ngủ sâu/ức chế hô hấp." },
      pregnancy: { level: "caution", text: "Loratadine hoặc Cetirizine có dữ liệu an toàn tốt hơn khi thật sự cần thiết; hỏi bác sĩ sản khoa trước khi dùng." },
      htn_ckd: { level: "caution", text: "Thế hệ 2 ít ảnh hưởng huyết áp nhưng cần chỉnh liều Cetirizine nếu eGFR <50 mL/phút; tránh loại phối hợp thêm chất co mạch (-D)." },
      dengue: { level: "caution", text: "Có thể dùng giảm ngứa giai đoạn hồi phục (ngày 7–10) nếu bác sĩ đồng ý; tránh thuốc phối hợp có corticoid hoặc NSAID." }
    }
  },
  {
    id: "otc-oresol",
    name: "Oresol bù nước điện giải (Chuẩn WHO 245 mOsm/L)",
    use: "Bù dịch khi tiêu chảy, nôn ói, sốt cao",
    relatedDrugId: null,
    groups: {
      children: { level: "safe", text: "AN TOÀN & CẦN THIẾT: bắt buộc pha trọn 1 gói đúng thể tích nước ghi trên bao bì, tuyệt đối không chia nửa gói." },
      pregnancy: { level: "safe", text: "An toàn để bù nước và điện giải khi nôn nghén, tiêu chảy hoặc sốt." },
      htn_ckd: { level: "caution", text: "Chứa Natri và Kali: người suy thận mạn (eGFR <30) hoặc suy tim nặng cần hỏi bác sĩ lượng dịch và điện giải phù hợp." },
      dengue: { level: "safe", text: "KHUYẾN CÁO MẠNH: nền tảng bù dịch đường uống giúp giảm cô đặc máu trong Sốt xuất huyết." }
    }
  },
  {
    id: "otc-loperamide",
    name: "Thuốc cầm tiêu chảy (Loperamide)",
    use: "Làm chậm nhu động ruột khi tiêu chảy cấp không sốt",
    relatedDrugId: "drug-gi-otc",
    groups: {
      children: { level: "avoid", text: "CẤM tự ý dùng cho trẻ <2 tuổi và không khuyến cáo cho trẻ em tiêu chảy cấp (ưu tiên Oresol + Kẽm)." },
      pregnancy: { level: "caution", text: "Tránh tự ý dùng (đặc biệt 3 tháng đầu); chỉ dùng khi có chỉ định bác sĩ nếu tiêu chảy không sốt/không phân máu." },
      htn_ckd: { level: "caution", text: "Không dùng nếu tiêu chảy kèm sốt cao, phân có máu/nhầy vì làm giữ độc tố vi khuẩn trong ruột." },
      dengue: { level: "avoid", text: "TRÁNH tự ý cầm tiêu chảy bằng Loperamide khi đang sốt xuất huyết; cần bù Oresol và theo dõi dấu hiệu cảnh báo." }
    }
  },
  {
    id: "otc-eyedrops-steroid",
    name: "Thuốc nhỏ mắt chứa Corticoid (Dexamethasone, Polydexa...)",
    use: "Kháng viêm mắt (chỉ dùng theo đơn bác sĩ Nhãn khoa)",
    relatedDrugId: "drug-eyedrops-steroid",
    groups: {
      children: { level: "avoid", text: "TUYỆT ĐỐI KHÔNG TỰ MUA NHỎ MẮT: nguy cơ tăng nhãn áp (glôcôm), đục thủy tinh thể và loét thủng giác mạc nếu viêm do virus/nấm." },
      pregnancy: { level: "avoid", text: "Không tự ý dùng; chỉ nhỏ nước mắt nhân tạo hoặc nước muối sinh lý 0,9% trước khi khám mắt." },
      htn_ckd: { level: "avoid", text: "Không tự ý nhỏ khi đỏ mắt; đặc biệt nguy hiểm nếu có tiền sử tăng nhãn áp hoặc đái tháo đường." },
      dengue: { level: "avoid", text: "Không dùng; nếu đỏ mắt/xuất huyết kết mạc trong sốt xuất huyết cần khám bác sĩ để kiểm tra tiểu cầu." }
    }
  }
];


// Bổ sung 6 nhóm thuốc thiết yếu & Mảng tương tác Thuốc x Thuốc Mức A (v3.0.0)
(function () {
  const EXTRA_DRUGS_V3 = [
    {
      "id": "drug-inhalers",
      "name": "Thuốc hít Hen / COPD (ICS/LABA, SABA)",
      "examples": "Budesonide/Formoterol, Fluticasone/Salmeterol, Salbutamol xịt",
      "category": "Hô hấp",
      "severity": "Cần theo dõi",
      "evidenceGrade": "A",
      "summary": "Corticoid hít (ICS) tác dụng tại chỗ ở phế quản nhưng đọng ở hầu họng dễ gây nấm miệng và khàn tiếng; lạm dụng thuốc cắt cơn SABA đơn độc làm tăng nguy cơ cơn hen nặng và nhập viện.",
      "avoidList": [
        "Không lạm dụng xịt cắt cơn SABA (Salbutamol) đơn độc ≥3 bình/năm mà không có thuốc kiểm soát nền chứa ICS (GINA 2025–2026).",
        "Tránh bỏ qua bước súc miệng và nhổ bỏ nước sau mỗi lần hít ICS; tránh dùng thuốc chẹn Beta không chọn lọc (Propranolol) ở người hen phế quản vì có thể gây co thắt phế quản.",
        "Hít SABA liều cao lặp lại nhiều lần (hoặc phối hợp thuốc lợi tiểu mất kali) dễ làm hạ Kali máu nhẹ và run tay, đánh trống ngực."
      ],
      "spacingRule": "Dùng đều thuốc dự phòng ICS/LABA hằng ngày đúng bậc GINA/GOLD; súc miệng kỹ bằng nước lọc và nhổ bỏ ngay sau mỗi lần hít ICS (không nuốt).",
      "depletionRisk": "ICS liều cao kéo dài nhiều năm có thể làm giảm nhẹ mật độ xương (cần đảm bảo đủ Vitamin D3 và Canxi); SABA liều cao có thể gây hạ Kali máu thoáng qua.",
      "clinicalAdvice": "Kiểm tra lại kỹ thuật hít (và buồng đệm nếu cần) với bác sĩ/dược sĩ định kỳ; luôn mang theo kế hoạch hành động cơn hen và không tự ý ngưng thuốc dự phòng khi thấy đỡ khó thở.",
      "source": "GINA Global Strategy for Asthma (2025–2026); GOLD COPD Strategy (2025–2026); Bộ Y tế VN (2023).",
      "relatedNutrients": [
        "potassium",
        "vitamin-d3",
        "calcium"
      ],
      "relatedDiseases": [
        "asthma",
        "copd",
        "acute-bronchitis"
      ],
      "relatedTips": [
        "oral-hygiene-periodontitis",
        "hand-hygiene-vaccine"
      ],
      "timingWindow": "Thuốc dự phòng ICS/LABA hít cố định sáng/tối theo đơn; súc miệng nhổ bỏ nước ngay sau khi hít",
      "minGapHours": "Nếu cần dùng cả SABA và ICS riêng lẻ, hít giãn phế quản trước 5–10 phút rồi mới hít ICS; súc miệng ngay sau ICS",
      "toxicitySigns": "Mảng trắng trong miệng hoặc khàn tiếng kéo dài (nấm miệng), run tay mạnh, tim đập nhanh >110 lần/phút, chuột rút (hạ Kali), hoặc cần xịt cắt cơn ngày càng nhiều hơn."
    },
    {
      "id": "drug-eyedrops-steroid",
      "name": "Thuốc nhỏ mắt chứa Corticoid & Kháng sinh",
      "examples": "Dexamethasone, Fluorometholone, Polydexa, Tobradex",
      "category": "Nhãn khoa",
      "severity": "Nghiêm trọng",
      "evidenceGrade": "A",
      "summary": "Tự ý nhỏ mắt chứa Corticoid kéo dài gây tăng nhãn áp thầm lặng (glôcôm dẫn đến mù lòa không hồi phục), đục thủy tinh thể sớm và làm bùng phát loét giác mạc do virus Herpes hoặc nấm.",
      "avoidList": [
        "KHÔNG tự ý mua thuốc nhỏ mắt chứa Corticoid (Dexamethasone, Polydexa, Tobradex...) khi bị đỏ mắt, đau mắt đỏ mà chưa được bác sĩ Nhãn khoa soi đèn khe loại trừ loét giác mạc do Herpes/nấm.",
        "Tránh nhỏ nhiều loại thuốc nhỏ mắt dồn dập cùng lúc vì giọt sau sẽ rửa trôi giọt trước; không dùng lại lọ thuốc đã mở nắp quá 28–30 ngày."
      ],
      "spacingRule": "Nhỏ cách các loại thuốc nhỏ mắt hoặc nước mắt nhân tạo khác tối thiểu 5–10 phút (thuốc mỡ tra sau cùng); chỉ dùng đúng số ngày theo đơn bác sĩ Nhãn khoa.",
      "depletionRisk": "Không gây hao hụt vi chất toàn thân ở liều nhỏ mắt ngắn ngày; rủi ro chính là biến chứng tại mắt (tăng nhãn áp, đục thủy tinh thể, nhiễm trùng thứ phát).",
      "clinicalAdvice": "Bắt buộc tái khám đo nhãn áp định kỳ nếu bác sĩ chỉ định dùng thuốc nhỏ mắt Corticoid kéo dài >2 tuần; ấn nhẹ góc trong mắt 1–2 phút sau nhỏ để giảm hấp thu toàn thân.",
      "source": "AAO Preferred Practice Pattern (2024); Bệnh viện Mắt Trung ương (2023); FDA (2024).",
      "relatedNutrients": [
        "vitamin-a",
        "omega3"
      ],
      "relatedDiseases": ["conjunctivitis","cataract","glaucoma","pediatric-myopia"],
      "relatedTips": [
        "first-aid-eye-chemical",
        "desk-ergonomics"
      ],
      "timingWindow": "Nhỏ đúng số lần theo đơn bác sĩ; tháo kính áp tròng trước khi nhỏ và đợi ít nhất 15 phút mới đeo lại",
      "minGapHours": "Cách nhau tối thiểu 5–10 phút giữa hai loại thuốc nhỏ mắt khác nhau",
      "toxicitySigns": "Đau nhức mắt âm ỉ hoặc dữ dội, nhìn mờ, thấy quầng sáng quanh bóng đèn, đỏ mắt nặng hơn, chảy nước mắt hoặc sợ ánh sáng tăng dần — ngưng thuốc và khám Mắt cấp cứu ngay."
    },
    {
      "id": "drug-antihistamine",
      "name": "Kháng histamin H1 (Chống dị ứng thế hệ 1 & 2)",
      "examples": "Cetirizine, Loratadine, Fexofenadine (thế hệ 2); Chlorpheniramine (thế hệ 1)",
      "category": "Dị ứng – Miễn dịch",
      "severity": "Cần theo dõi",
      "evidenceGrade": "A",
      "summary": "Kháng histamin thế hệ 1 qua hàng rào máu não gây buồn ngủ mạnh, khô miệng, bí tiểu ở người phì đại tiền liệt tuyến và tăng nguy cơ té ngã ở người cao tuổi; nước ép trái cây làm giảm mạnh hấp thu Fexofenadine.",
      "avoidList": [
        "Fexofenadine: tránh uống cùng nước ép bưởi, cam, táo vì ức chế chất vận chuyển OATP1A2 làm giảm mạnh nồng độ thuốc trong máu.",
        "Tránh phối hợp rượu bia, thuốc ngủ hoặc thảo dược an thần với kháng histamin thế hệ 1 (Chlorpheniramine, Diphenhydramine) vì tăng ức chế thần kinh trung ương và nguy cơ tai nạn giao thông/té ngã.",
        "Người cao tuổi (≥65 tuổi), người bị tăng sản tuyến tiền liệt (BPH) hoặc glaucoma góc đóng tránh tự dùng thế hệ 1."
      ],
      "spacingRule": "Ưu tiên kháng histamin thế hệ 2 (ít gây buồn ngủ); nếu dùng Fexofenadine, uống với nước lọc và cách nước ép bưởi/cam/táo hoặc thuốc kháng acid chứa Nhôm/Magie ít nhất 2 giờ.",
      "depletionRisk": "Không gây hao hụt vi chất trực tiếp; tuy nhiên thế hệ 1 gây khô miệng và táo bón kéo dài nếu lạm dụng.",
      "clinicalAdvice": "Ưu tiên dùng thế hệ 2 (Cetirizine, Loratadine, Fexofenadine, Bilastine) cho viêm mũi dị ứng và mề đay; chỉ dùng trước khi lái xe hoặc vận hành máy móc sau khi biết rõ đáp ứng cá nhân.",
      "source": "WAO / EAACI Urticaria & Allergic Rhinitis Guidelines (2022–2024); FDA (2024).",
      "relatedNutrients": [
        "vitamin-c"
      ],
      "relatedDiseases": ["allergic-rhinitis","urticaria","bppv-vertigo","chronic-constipation","hyperemesis-gravidarum","frailty-sarcopenia-falls","geriatric-polypharmacy","parkinsons-disease"],
      "relatedTips": [
        "saline-nasal-irrigation",
        "first-aid-stings-paederus",
        "first-aid-anaphylaxis"
      ],
      "timingWindow": "Thế hệ 2 uống 1 lần/ngày với nước lọc (Fexofenadine/Bilastine tốt nhất xa bữa ăn và nước ép trái cây)",
      "minGapHours": "Cách nước ép cam/táo/bưởi và thuốc kháng acid (Al/Mg) tối thiểu 2 giờ với Fexofenadine",
      "toxicitySigns": "Buồn ngủ nặng, lú lẫn, nhìn mờ, bí tiểu cấp (nhất là nam lớn tuổi có BPH), tim đập nhanh hoặc nổi mẩn/khó thở bất thường."
    },
    {
      "id": "drug-antifungals",
      "name": "Thuốc kháng nấm nhóm Azole đường uống",
      "examples": "Fluconazole, Itraconazole, Ketoconazole",
      "category": "Kháng nấm",
      "severity": "Nghiêm trọng",
      "evidenceGrade": "A",
      "summary": "Nhóm Azole ức chế mạnh hệ men gan CYP3A4 / CYP2C9, làm tăng vọt nồng độ nhiều thuốc tim mạch, mỡ máu và chống đông dùng kèm, đồng thời tiềm ẩn nguy cơ độc tính gan và kéo dài khoảng QT.",
      "avoidList": [
        "Tránh phối hợp tùy tiện với Statin chuyển hóa qua CYP3A4 (Simvastatin, Atorvastatin), Warfarin, DOACs, thuốc chẹn kênh Canxi (Amlodipine/Nifedipine) và Colchicine do nguy cơ tiêu cơ vân, xuất huyết nặng hoặc hạ huyết áp tụt.",
        "Itraconazole dạng nang: tránh uống cùng thuốc giảm acid dạ dày (PPI, kháng H2, antacid) vì cần môi trường acid để hấp thu.",
        "Tránh rượu bia và thảo dược có nguy cơ độc gan trong suốt đợt điều trị kháng nấm đường uống."
      ],
      "spacingRule": "Tương tác ức chế men gan CYP kéo dài nhiều ngày nên uống cách giờ KHÔNG loại bỏ được nguy cơ — bắt buộc báo bác sĩ toàn bộ thuốc tim mạch/mỡ máu/chống đông trước khi dùng.",
      "depletionRisk": "Không gây hao hụt vi chất đặc hiệu, nhưng liệu trình kéo dài có thể ảnh hưởng hệ vi sinh tiêu hóa và men gan.",
      "clinicalAdvice": "Ưu tiên thuốc kháng nấm bôi/đặt tại chỗ nếu chỉ bị nấm da hoặc nấm âm đạo nhẹ không biến chứng; nếu phải uống Azole kéo dài (>2–4 tuần), cần xét nghiệm men gan (AST/ALT) theo chỉ định bác sĩ.",
      "source": "FDA Azole Antifungal Prescribing Information (2024); IDSA (2023); BNF (2025).",
      "relatedNutrients": [
        "probiotics"
      ],
      "relatedDiseases": [
        "vaginitis"
      ],
      "relatedTips": [
        "polypharmacy-brown-bag-review",
        "supplement-safety-audit"
      ],
      "timingWindow": "Itraconazole dạng nang uống ngay sau bữa ăn chính để tối ưu hấp thu; Fluconazole uống bất kể bữa ăn",
      "minGapHours": "Nếu bắt buộc dùng antacid với Itraconazole, uống cách tối thiểu 2 giờ; tương tác CYP3A4 cần bác sĩ điều chỉnh hoặc tạm ngưng thuốc dùng kèm",
      "toxicitySigns": "Vàng da/vàng mắt, nước tiểu sẫm màu, mệt mỏi buồn nôn nhiều (độc gan), đau cơ dữ dội (khi dùng chung Statin), bầm tím/chảy máu bất thường hoặc hồi hộp choáng váng."
    },
    {
      "id": "drug-glp1",
      "name": "Chủ vận thụ thể GLP-1 / GIP (ĐTĐ & Béo phì)",
      "examples": "Semaglutide, Liraglutide, Tirzepatide",
      "category": "Nội tiết – Chuyển hóa",
      "severity": "Cần theo dõi",
      "evidenceGrade": "A",
      "summary": "Thuốc giúp kiểm soát đường huyết mạnh, giảm cân rõ rệt và bảo vệ tim–thận–gan (ADA 2026), nhưng làm chậm rỗng dạ dày và giảm khẩu phần nhanh nên dễ gây thiếu đạm, mất khối cơ và thiếu vi chất.",
      "avoidList": [
        "Tránh ăn bữa lớn nhiều dầu mỡ, đồ chiên rán và rượu bia vì làm nặng thêm buồn nôn, trào ngược và tăng nguy cơ viêm tụy cấp.",
        "Tirzepatide làm giảm hiệu quả thuốc tránh thai đường uống trong 4 tuần đầu mới dùng và 4 tuần sau mỗi lần tăng liều (cần dùng thêm biện pháp tránh thai không uống).",
        "Thận trọng khi phối hợp với Sulfonylurea hoặc Insulin do tăng nguy cơ hạ đường huyết cấp (cần bác sĩ giảm liều thuốc phối hợp)."
      ],
      "spacingRule": "Chia bữa ăn nhỏ, ăn chậm, ưu tiên đạm trước và uống đủ nước; nếu dùng Semaglutide đường uống (Rybelsus), uống lúc bụng đói với ≤120 mL nước lọc và chờ ít nhất 30 phút trước khi ăn hoặc uống thuốc khác.",
      "depletionRisk": "Giảm khẩu phần nhanh dễ dẫn đến thiếu Protein (mất khối cơ nạc), chất xơ, Vitamin B12, Vitamin D3, Sắt và Canxi nếu không chủ động cân đối dinh dưỡng.",
      "clinicalAdvice": "Đảm bảo đủ Protein (1,2–1,5 g/kg cân nặng lý tưởng/ngày) kết hợp tập kháng lực ≥2 buổi/tuần để bảo toàn khối cơ theo khuyến cáo ADA 2026; thông báo bác sĩ gây mê trước phẫu thuật do làm chậm rỗng dạ dày.",
      "source": "ADA Standards of Care in Diabetes (2026); FDA GLP-1 Receptor Agonist Safety Guidance (2024–2025).",
      "relatedNutrients": [
        "protein",
        "fiber",
        "vitamin-b12",
        "vitamin-d3"
      ],
      "relatedDiseases": [
        "t2dm",
        "masld"
      ],
      "relatedTips": [
        "fiber-first"
      ],
      "timingWindow": "Thuốc tiêm (Semaglutide/Tirzepatide) tiêm cố định 1 ngày/tuần; Semaglutide uống dùng sáng sớm bụng đói trước ăn ≥30 phút",
      "minGapHours": "Với Semaglutide uống: cách ăn và thuốc khác ≥30 phút; với thuốc tiêm: theo dõi các thuốc uống khoảng điều trị hẹp (Levothyroxine, Warfarin)",
      "toxicitySigns": "Đau bụng thượng vị dữ dội lan ra sau lưng kèm nôn liên tục (nghi viêm tụy cấp), nôn ói mất nước nặng không ăn uống được, vàng da hoặc thay đổi thị lực đột ngột."
    },
    {
      "id": "drug-gi-otc",
      "name": "Thuốc tiêu hóa OTC (Smecta / Than hoạt / Loperamide)",
      "examples": "Diosmectite (Smecta), Than hoạt tính, Loperamide",
      "category": "Tiêu hóa",
      "severity": "Cần theo dõi",
      "evidenceGrade": "A",
      "summary": "Các chất hấp phụ (Smecta, than hoạt tính) bám dính và cuốn theo mọi thuốc uống kèm trong lòng ruột làm mất tác dụng điều trị; còn Loperamide có thể gây nguy hiểm nếu dùng sai trong tiêu chảy nhiễm khuẩn xâm lấn.",
      "avoidList": [
        "Smecta & Than hoạt tính: KHÔNG uống cùng lúc với kháng sinh, thuốc huyết áp, thuốc tuyến giáp, thuốc tránh thai hay viên vi chất vì sẽ hấp phụ và làm giảm mạnh hiệu lực thuốc.",
        "Loperamide: TUYỆT ĐỐI KHÔNG dùng khi tiêu chảy kèm sốt cao (>38,5°C), đi ngoài phân có máu/nhầy mũi hoặc nghi ngộ độc vi khuẩn xâm lấn vì giữ độc tố lại trong ruột.",
        "Không dùng Loperamide tự ý cho trẻ nhỏ (chống chỉ định trẻ <2 tuổi)."
      ],
      "spacingRule": "BẮT BUỘC uống Smecta hoặc Than hoạt tính cách tất cả thuốc kê đơn và thực phẩm bổ sung khác tối thiểu 2 giờ.",
      "depletionRisk": "Không gây hao hụt vi chất trực tiếp nhưng tiêu chảy cấp gây mất nước, Điện giải (Natri, Kali) và Kẽm — ưu tiên hàng đầu luôn là bù Oresol chuẩn WHO.",
      "clinicalAdvice": "Trong tiêu chảy cấp, nền tảng là bù nước điện giải bằng Oresol pha đúng tỷ lệ (và bổ sung Kẽm ở trẻ em); chỉ dùng chất hấp phụ hỗ trợ cách xa thuốc khác và đi khám ngay nếu sốt cao, phân máu hoặc mất nước nặng.",
      "source": "WHO/UNICEF Acute Diarrhoea Guidance (2024); ACG Diarrheal Infections Guideline (2016–2024); Cục Quản lý Dược VN (2024).",
      "relatedNutrients": [
        "zinc",
        "probiotics"
      ],
      "relatedDiseases": [
        "ibs",
        "chronic-constipation",
        "acute-gastroenteritis"
      ],
      "relatedTips": [
        "first-aid-ors-diarrhea"
      ],
      "timingWindow": "Smecta uống xa bữa ăn (sau ăn ở người viêm thực quản); uống tách riêng khỏi khung giờ thuốc kê đơn",
      "minGapHours": "Cách tất cả thuốc kê đơn và vi chất khác tối thiểu 2 giờ",
      "toxicitySigns": "Bụng chướng căng đau tăng dần, sốt cao không hạ, phân lẫn máu/nhầy, khát dữ dội, tiểu rất ít hoặc lơ mơ (dấu hiệu mất nước nặng / nhiễm khuẩn xâm lấn)."
    },
    {
      "id": "drug-alcohol-meds",
      "name": "Rượu bia & Các nhóm thuốc thiết yếu (Tương tác hay gây cấp cứu tại VN)",
      "examples": "Rượu, bia, rượu thuốc dùng chung với Paracetamol, Metronidazole, NSAIDs, Thuốc ngủ, Insulin/Sulfonylurea, Warfarin",
      "category": "Tương tác Thực phẩm – Thuốc",
      "severity": "Nghiêm trọng",
      "evidenceGrade": "A",
      "summary": "Cồn (ethanol) cạnh tranh chuyển hóa tại gan (CYP2E1/CYP2C9), cộng hưởng ức chế thần kinh trung ương và kích ứng niêm mạc dạ dày, gây nhiều ca cấp cứu ngộ độc gan, xuất huyết tiêu hóa và hạ đường huyết nặng tại Việt Nam.",
      "avoidList": [
        "Paracetamol + Rượu bia thường xuyên: tăng tạo chất chuyển hóa độc gan NAPQI, dễ gây suy gan cấp ngay cả ở liều Paracetamol gần ngưỡng điều trị (người uống rượu thường xuyên không vượt quá 2 g/ngày và hỏi bác sĩ).",
        "Metronidazole / Tinidazole + Rượu bia: có thể gây phản ứng giống Disulfiram (đỏ bừng mặt, buồn nôn, nôn dữ dội, tim đập nhanh, tụt huyết áp) — kiêng cồn trong suốt đợt uống và ít nhất 48–72 giờ sau liều cuối.",
        "Thuốc an thần / Thuốc ngủ (Benzodiazepines, Z-drugs) & Kháng histamin thế hệ 1 + Rượu bia: cộng hưởng ức chế hô hấp, lơ mơ, té ngã và tai nạn giao thông.",
        "NSAIDs / Aspirin / Warfarin + Rượu bia: tăng mạnh nguy cơ loét và xuất huyết tiêu hóa nặng; Insulin / Sulfonylurea + Rượu khi bụng đói gây hạ đường huyết muộn (có thể sau 12–24 giờ)."
      ],
      "spacingRule": "Tương tác chuyển hóa và tác động thần kinh của cồn kéo dài nhiều giờ đến nhiều ngày — KHÔNG giải quyết được bằng cách uống cách nhau 1–2 giờ; cần kiêng hoàn toàn rượu bia trong suốt đợt dùng thuốc có cảnh báo.",
      "depletionRisk": "Uống rượu bia kéo dài gây hao hụt nghiêm trọng Vitamin B1 (Thiamin — nguy cơ bệnh não Wernicke), Folate (B9), Vitamin B12, Magie và Kẽm.",
      "clinicalAdvice": "Tuyệt đối không uống rượu bia khi đang điều trị kháng sinh Nitroimidazole, thuốc chống nấm Azole, thuốc lao, thuốc ngủ/an thần hoặc khi đang bị bệnh gan; nếu mắc đái tháo đường và có uống lượng nhỏ rượu bia, bắt buộc ăn kèm tinh bột và kiểm tra đường huyết trước khi ngủ.",
      "source": "NIAAA / NIH Harmful Interactions: Mixing Alcohol with Medicines (2024); FDA Drug Safety Communications (2024); BNF (2025); Bộ Y tế VN.",
      "relatedNutrients": [
        "vitamin-b1",
        "vitamin-b9",
        "vitamin-b12",
        "magnesium",
        "zinc"
      ],
      "relatedDiseases": [
        "cirrhosis-ald",
        "t2dm",
        "hpylori",
        "gout",
        "insomnia",
        "hypertension"
      ],
      "relatedTips": [
        "first-aid-methanol-food-poisoning",
        "first-aid-hypoglycemia",
        "polypharmacy-brown-bag-review"
      ],
      "timingWindow": "Kiêng hoàn toàn rượu bia trong thời gian dùng thuốc kháng sinh/chống nấm/thuốc lao/thuốc ngủ và hạn chế tối đa khi dùng thuốc bệnh mạn tính",
      "minGapHours": "Với Metronidazole/Tinidazole: kiêng rượu bia trong suốt đợt điều trị và thêm ít nhất 48–72 giờ sau liều cuối",
      "toxicitySigns": "Vàng da, buồn nôn dữ dội, nôn ra máu/phân đen, đỏ bừng mặt kèm đánh trống ngực tụt huyết áp, lơ mơ khó thở hoặc vã mồ hôi run rẩy (hạ đường huyết muộn)."
    },
    {
      "id": "drug-insulin",
      "name": "Insulin tiêm (Đái tháo đường type 1, type 2 & Thai kỳ)",
      "examples": "Insulin Glargine (Lantus/Toujeo), Degludec, Aspart, Lispro, Insulin Mix (30/70)",
      "category": "Nội tiết – Đái tháo đường",
      "severity": "Nghiêm trọng",
      "evidenceGrade": "A",
      "summary": "Hormone kiểm soát đường huyết mạnh nhất nhưng có nguy cơ hạ đường huyết cấp đe dọa tính mạng nếu bỏ bữa, tiêm sai liều, uống rượu bia lúc đói hoặc tự ý phối hợp thảo dược hạ đường huyết.",
      "avoidList": [
        "Rượu bia (đặc biệt uống khi bụng đói): ức chế gan tân tạo glucose gây hạ đường huyết muộn nguy hiểm (thường xảy ra vào ban đêm) và dễ bị nhầm với say rượu.",
        "Thuốc chẹn Beta không chọn lọc (Propranolol...): có thể che lấp triệu chứng cảnh báo sớm của hạ đường huyết (run tay, tim đập nhanh), chỉ còn dấu hiệu vã mồ hôi.",
        "Thảo dược/TPCN hạ đường huyết tự mua (Berberine, mướp đắng, dây thìa canh, đông y gia truyền không rõ thành phần) dễ gây tụt đường huyết sâu bất ngờ."
      ],
      "spacingRule": "Tiêm Insulin nhanh đúng thời điểm trước ăn theo loại thuốc (thường 0–15 phút với Insulin analog nhanh; 30 phút với Insulin người thường) và KHÔNG bỏ bữa sau khi đã tiêm.",
      "depletionRisk": "Không gây hao hụt vi chất mạn tính đặc hiệu, nhưng Insulin liều cao có thể đẩy Kali vào trong tế bào làm hạ Kali máu trong các tình huống cấp cứu.",
      "clinicalAdvice": "Luôn mang theo 15g đường hấp thu nhanh (kẹo glucose, nước ngọt) bên người và ghi nhớ Quy tắc 15–15; luân chuyển vị trí tiêm (bụng, đùi, cánh tay) để tránh loạn dưỡng mỡ dưới da làm hấp thu Insulin thất thường.",
      "source": "ADA Standards of Care in Diabetes (2026); Bộ Y tế VN – QĐ 5481/QĐ-BYT (2020); FDA Insulin Safety Guidance (2024).",
      "relatedNutrients": [
        "complex-carbs",
        "fiber",
        "berberine",
        "potassium"
      ],
      "relatedDiseases": [
        "t2dm",
        "gestational-diabetes"
      ],
      "relatedTips": [
        "first-aid-hypoglycemia",
        "fiber-first",
        "post-meal-walk"
      ],
      "timingWindow": "Insulin nền tiêm cố định 1 giờ mỗi ngày; Insulin bữa ăn tiêm sát trước bữa ăn theo đúng loại bác sĩ kê",
      "minGapHours": "Không bỏ bữa hoặc trì hoãn bữa ăn quá khung giờ tác dụng của mũi Insulin nhanh; theo dõi đường huyết trước ngủ nếu có vận động mạnh hoặc uống rượu",
      "toxicitySigns": "Đường huyết <3,9 mmol/L kèm run tay, vã mồ hôi lạnh, đói cồn cào, tim đập nhanh, hoa mắt, lú lẫn, nói ngọng hoặc hôn mê/co giật (cấp cứu hạ đường huyết ngay)."
    },
    {
      "id": "drug-sedatives-hypnotics",
      "name": "Thuốc ngủ & An thần (Benzodiazepines / Z-drugs)",
      "examples": "Diazepam (Seduxen), Alprazolam, Clonazepam, Zolpidem, Zopiclone",
      "category": "Thần kinh – Giấc ngủ",
      "severity": "Nghiêm trọng",
      "evidenceGrade": "A",
      "summary": "Thuốc kê đơn kiểm soát chặt có nguy cơ lệ thuộc thuốc, suy giảm trí nhớ, té ngã gãy xương ở người cao tuổi và ức chế hô hấp tử vong khi phối hợp rượu bia hoặc thuốc giảm đau Opioid.",
      "avoidList": [
        "TUYỆT ĐỐI tránh phối hợp rượu bia, thuốc giảm đau Opioid (Tramadol, Codeine, Morphine) và kháng histamin thế hệ 1 vì cộng hưởng ức chế hô hấp và hôn mê.",
        "Nước ép bưởi: ức chế CYP3A4 làm tăng nồng độ và kéo dài tác dụng gây ngủ của Diazepam, Alprazolam, Midazolam, Triazolam.",
        "Thảo dược an thần (lạc tiên, vông nem, nữ lang, Melatonin liều cao) dùng chồng chéo dễ gây lơ mơ ban ngày và té ngã ban đêm."
      ],
      "spacingRule": "Chỉ uống ngay trước khi lên giường ngủ khi đảm bảo có ít nhất 7–8 giờ ngủ liên tục; KHÔNG dùng dài ngày và KHÔNG ngưng đột ngột sau khi đã dùng nhiều tuần (nguy cơ hội chứng cai và co giật).",
      "depletionRisk": "Không gây hao hụt vi chất trực tiếp nhưng tăng mạnh nguy cơ té ngã, gãy cổ xương đùi (cần đánh giá mật độ xương/Vitamin D ở người lớn tuổi) và trầm trọng hóa Ngưng thở khi ngủ (OSA).",
      "clinicalAdvice": "Liệu pháp nhận thức – hành vi cho mất ngủ (CBT-I) là điều trị bước 1 theo AASM; nếu bắt buộc dùng thuốc ngủ, chỉ dùng liều thấp nhất trong thời gian ngắn nhất dưới sự giám sát bác sĩ và tránh hoàn toàn ở người ≥65 tuổi theo Tiêu chuẩn Beers (AGS 2023).",
      "source": "AGS Beers Criteria for Potentially Inappropriate Medication Use in Older Adults (2023); FDA Boxed Warning on Benzodiazepines (2020–2024); AASM Chronic Insomnia Guideline (2021).",
      "relatedNutrients": [
        "melatonin",
        "magnesium",
        "l-theanine",
        "glycine"
      ],
      "relatedDiseases": ["insomnia","gad","panic-disorder","osa","dementia","frailty-sarcopenia-falls","geriatric-polypharmacy","parkinsons-disease"],
      "relatedTips": [
        "sleep-hygiene",
        "fall-prevention-elderly",
        "polypharmacy-brown-bag-review"
      ],
      "timingWindow": "Chỉ uống sát giờ đi ngủ theo đơn bác sĩ (tránh lái xe hoặc vận hành máy móc sáng hôm sau nếu còn buồn ngủ)",
      "minGapHours": "Tránh hoàn toàn rượu bia trong thời gian dùng thuốc; nếu dùng nhóm chuyển hóa qua CYP3A4 tránh uống cùng nước ép bưởi",
      "toxicitySigns": "Buồn ngủ quá mức ban ngày, đi đứng loạng choạng dễ té ngã, lú lẫn, nói ngọng, thở chậm nông bất thường hoặc biểu hiện hội chứng cai (bồn chồn, run, mất ngủ dội ngược) khi tự ngưng thuốc."
    },
    {
      "id": "drug-antithyroid",
      "name": "Thuốc kháng giáp tổng hợp (Methimazole / Carbimazole / PTU)",
      "examples": "Thiamazole (Methimazole, Thyrozol), Carbimazole, Propylthiouracil (PTU)",
      "category": "Nội tiết – Tuyến giáp",
      "severity": "Nghiêm trọng",
      "evidenceGrade": "A",
      "summary": "Thuốc nền tảng điều trị Cường giáp / Bệnh Basedow; cần theo dõi sát tác dụng phụ hiếm nhưng nguy hiểm là giảm bạch cầu hạt (gây nhiễm trùng nặng) và tổn thương gan, đồng thời tránh nạp thừa I-ốt.",
      "avoidList": [
        "Tránh tự ý ăn lượng lớn rong biển khô, tảo bẹ (kelp), tảo xoắn bổ sung I-ốt hoặc viên đa sinh tố/thuốc ho chứa I-ốt liều cao vì có thể làm bùng phát cường giáp và giảm hiệu quả thuốc.",
        "Tránh rượu bia và thảo dược không rõ nguồn gốc trong thời gian điều trị do cộng gộp nguy cơ độc gan (đặc biệt với PTU).",
        "Cần theo dõi INR sát hơn nếu dùng đồng thời với Warfarin (khi chức năng giáp ổn định lại, nhu cầu Warfarin có thể thay đổi)."
      ],
      "spacingRule": "Uống thuốc đều đặn đúng giờ mỗi ngày theo đơn (có thể uống cùng hoặc sau bữa ăn nhẹ nếu kích ứng dạ dày); không tự ý tăng/giảm liều hoặc ngưng thuốc khi thấy hết run tay.",
      "depletionRisk": "Bản thân cường giáp gây tăng chuyển hóa làm hao hụt nhanh mật độ xương (Canxi, Vitamin D3) và khối cơ; cần xét nghiệm lại FT4/TSH mỗi 4–6 tuần giai đoạn đầu.",
      "clinicalAdvice": "BẮT BUỘC ghi nhớ quy tắc an toàn: nếu xuất hiện **sốt, đau họng, loét miệng hoặc ớn lạnh** bất thường, NGƯNG thuốc tạm thời và đi làm Công thức máu (đếm bạch cầu trung tính) NGAY TRONG NGÀY để loại trừ giảm bạch cầu hạt.",
      "source": "ATA Guidelines for Diagnosis and Management of Hyperthyroidism (2016–2024); NICE NG145 Thyroid Disease (2023); FDA (2024).",
      "relatedNutrients": [
        "iodine",
        "selenium",
        "calcium",
        "vitamin-d3",
        "spirulina"
      ],
      "relatedDiseases": ["hyperthyroidism","pregnancy-thyroid-disorders"],
      "relatedTips": [
        "smart-lab-prep-fasting",
        "polypharmacy-brown-bag-review"
      ],
      "timingWindow": "Uống cố định 1–2 lần/ngày theo đơn bác sĩ Nội tiết (sau bữa ăn giúp giảm khó chịu dạ dày)",
      "minGapHours": "Không có yêu cầu cách giờ khắt khe với bữa ăn, nhưng cần tránh hoàn toàn viên bổ sung chứa I-ốt liều cao",
      "toxicitySigns": "Sốt, đau họng, loét miệng (nghi giảm bạch cầu hạt — CẤP CỨU XÉT NGHIỆM MÁU NGAY), vàng da/vàng mắt, nước tiểu sẫm màu, ngứa toàn thân hoặc phát ban nặng."
    },
    {
      "id": "drug-antiepileptics",
      "name": "Thuốc chống động kinh & Đau thần kinh (Carbamazepine, Valproate, Gabapentin/Pregabalin)",
      "examples": "Carbamazepine (Tegretol), Sodium Valproate (Depakine), Phenytoin, Gabapentin, Pregabalin (Lyrica)",
      "category": "Thần kinh",
      "severity": "Nghiêm trọng",
      "evidenceGrade": "A",
      "summary": "Nhóm thuốc dùng rộng rãi cho động kinh, đau thần kinh tọa và đau sau Zona; nhóm cảm ứng men gan (Carbamazepine, Phenytoin) gây hao hụt Vitamin D/Folate và làm mất tác dụng nhiều thuốc dùng kèm.",
      "avoidList": [
        "Carbamazepine & Phenytoin cảm ứng cực mạnh CYP450: làm giảm nặng hiệu quả thuốc tránh thai nội tiết (nguy cơ mang thai ngoài ý muốn), Warfarin, DOACs và nhiều thuốc tim mạch; nước ép bưởi lại làm tăng độc tính Carbamazepine.",
        "Gabapentin & Pregabalin: tránh phối hợp rượu bia, thuốc ngủ hoặc thuốc giảm đau Opioid vì tăng nguy cơ lơ mơ, té ngã và ức chế hô hấp; thuốc kháng acid chứa Nhôm/Magie làm giảm hấp thu Gabapentin.",
        "Valproate: chống chỉ định/tránh tối đa ở phụ nữ độ tuổi sinh sản chưa có kế hoạch tránh thai nghiêm ngặt do nguy cơ dị tật thai nhi cao."
      ],
      "spacingRule": "Uống thuốc đều đặn tuyệt đối không bỏ liều đột ngột (nguy cơ kích phát cơn động kinh liên tục); uống Gabapentin cách thuốc kháng acid chứa Nhôm/Magie tối thiểu 2 giờ.",
      "depletionRisk": "Carbamazepine, Phenytoin và Valproate dùng kéo dài làm tăng dị hóa Vitamin D3 (nguy cơ loãng xương), giảm Folate (B9) và có thể ảnh hưởng Canxi/Biotin.",
      "clinicalAdvice": "Người dùng Carbamazepine/Phenytoin/Valproate lâu dài nên xét nghiệm định kỳ 25(OH)D, công thức máu, men gan và bổ sung Vitamin D3/Canxi hoặc Folate theo tư vấn bác sĩ; người gốc Á trước khi khởi trị Carbamazepine nên trao đổi bác sĩ về xét nghiệm gen **HLA-B*1502** để phòng dị ứng da nặng SJS/TEN.",
      "source": "FDA Drug Safety Communication (Carbamazepine HLA-B*1502 & Gabapentinoids, 2024); AAN Guidelines; BNF (2025); Bộ Y tế VN.",
      "relatedNutrients": [
        "vitamin-d3",
        "calcium",
        "vitamin-b9",
        "vitamin-b7"
      ],
      "relatedDiseases": ["lumbar-disc-herniation","herpes-zoster","migraine","osteoporosis","pediatric-rickets-vitd"],
      "relatedTips": [
        "first-aid-seizure-adult",
        "fall-prevention-elderly",
        "polypharmacy-brown-bag-review"
      ],
      "timingWindow": "Uống chia liều đều đặn mỗi ngày theo đơn bác sĩ Thần kinh (Carbamazepine uống cùng bữa ăn giảm chóng mặt)",
      "minGapHours": "Gabapentin cách thuốc kháng acid (Al/Mg) ít nhất 2 giờ; Carbamazepine tránh hoàn toàn nước ép bưởi",
      "toxicitySigns": "Phát ban đỏ lan nhanh kèm sốt/loét miệng hoặc phồng rộp da (nghi hội chứng Stevens-Johnson — NGƯNG THUỐC VÀ CẤP CỨU NGAY), chóng mặt nhìn đôi, đi loạng choạng, vàng da hoặc bầm tím bất thường."
    }
  ];

  EXTRA_DRUGS_V3.forEach(item => {
    if (!DRUG_INTERACTIONS.some(d => d.id === item.id)) {
      DRUG_INTERACTIONS.push(item);
    }
  });
})();

const DRUG_DRUG_INTERACTIONS = [
  {
    drugs: ["drug-acei-arb", "drug-nsaids", "drug-diuretics"],
    severity: "avoid",
    title: "Bộ ba nguy hiểm 'Triple Whammy' (ACEi/ARB + Lợi tiểu + NSAIDs)",
    detail: "Phối hợp đồng thời 3 nhóm này làm co tiểu động mạch đến và giãn tiểu động mạch đi cầu thận, gây nguy cơ SUY THẬN CẤP rất cao, đặc biệt ở người lớn tuổi hoặc mất nước (BNF/KDIGO).",
    action: "Tránh tự mua NSAIDs (Ibuprofen, Diclofenac, Meloxicam); trao đổi bác sĩ chọn giảm đau an toàn hơn (như Paracetamol đúng liều)."
  },
  {
    drugs: ["drug-warfarin", "drug-nsaids"],
    severity: "avoid",
    title: "Warfarin + NSAIDs: Nguy cơ xuất huyết tiêu hóa nặng",
    detail: "NSAIDs vừa gây loét niêm mạc dạ dày vừa ức chế tiểu cầu, làm tăng gấp nhiều lần nguy cơ chảy máu tiêu hóa đe dọa tính mạng khi dùng cùng Warfarin (FDA / BNF 2025).",
    action: "Tránh phối hợp; nếu bắt buộc giảm đau, hỏi bác sĩ dùng Paracetamol liều thấp và theo dõi INR."
  },
  {
    drugs: ["drug-warfarin", "drug-antiplatelets"],
    severity: "monitor",
    title: "Warfarin + Kháng tiểu cầu (Aspirin/Clopidogrel)",
    detail: "Tăng mạnh nguy cơ xuất huyết; chỉ dùng đồng thời khi có chỉ định tim mạch bắt buộc (như mới đặt stent mạch vành) và thường cần kèm PPI bảo vệ dạ dày (ESC 2024 / BNF 2025).",
    action: "Theo dõi sát dấu hiệu bầm tím, chảy máu chân răng, phân đen và xét nghiệm INR đúng hẹn."
  },
  {
    drugs: ["drug-warfarin", "drug-macrolide-betalactam"],
    severity: "monitor",
    title: "Warfarin + Kháng sinh (đặc biệt Macrolide / Amoxicillin-Clavulanate)",
    detail: "Kháng sinh ức chế chuyển hóa Warfarin và làm giảm vi khuẩn ruột tổng hợp Vitamin K, khiến INR tăng vọt bất ngờ (FDA / BNF 2025).",
    action: "Kiểm tra lại INR sau 3–5 ngày kể từ khi bắt đầu đợt kháng sinh."
  },
  {
    drugs: ["drug-warfarin", "drug-antifungals"],
    severity: "avoid",
    title: "Warfarin + Kháng nấm Azole (Fluconazole/Itraconazole)",
    detail: "Ức chế mạnh men CYP2C9 làm nồng độ Warfarin và INR tăng đột biến, nguy cơ xuất huyết nặng (FDA / BNF 2025).",
    action: "Báo ngay bác sĩ điều trị chống đông để giảm liều Warfarin hoặc đổi thuốc kháng nấm tại chỗ."
  },
  {
    drugs: ["drug-doacs", "drug-nsaids"],
    severity: "avoid",
    title: "Chống đông thế hệ mới (DOACs) + NSAIDs",
    detail: "Tăng rõ rệt nguy cơ xuất huyết tiêu hóa và xuất huyết nội sọ (EHRA Practical Guide / ESC 2024).",
    action: "Không tự mua thuốc giảm đau NSAIDs khi đang dùng Rivaroxaban, Apixaban, Dabigatran."
  },
  {
    drugs: ["drug-doacs", "drug-antifungals"],
    severity: "avoid",
    title: "DOACs + Kháng nấm Azole đường uống",
    detail: "Itraconazole/Ketoconazole ức chế mạnh CYP3A4 và P-gp làm tích tụ DOACs gây xuất huyết (EHRA Practical Guide / FDA).",
    action: "Chống chỉ định phối hợp với nhiều thuốc DOACs; hỏi bác sĩ phương án thay thế."
  },
  {
    drugs: ["drug-statin", "drug-macrolide-betalactam"],
    severity: "avoid",
    title: "Statin (Simvastatin/Atorvastatin) + Macrolide (Clarithromycin/Erythromycin)",
    detail: "Clarithromycin ức chế mạnh CYP3A4 làm tăng nồng độ Statin, gây nguy cơ tiêu cơ vân cấp (đau cơ dữ dội, nước tiểu sẫm màu như nước xá xị) (FDA / BNF 2025).",
    action: "Hỏi bác sĩ tạm ngừng Statin trong đợt kháng sinh hoặc đổi sang Azithromycin."
  },
  {
    drugs: ["drug-statin", "drug-antifungals"],
    severity: "avoid",
    title: "Statin + Kháng nấm Azole đường uống",
    detail: "Tăng mạnh nguy cơ tổn thương cơ (tiêu cơ vân) và tăng men gan (FDA / ESC/EAS 2025).",
    action: "Tạm ngừng Statin nhạy CYP3A4 trong thời gian uống kháng nấm theo hướng dẫn bác sĩ."
  },
  {
    drugs: ["drug-ssri-snri", "drug-nsaids"],
    severity: "monitor",
    title: "SSRI/SNRI + NSAIDs: Tăng nguy cơ xuất huyết dạ dày",
    detail: "SSRI làm giảm serotonin trong tiểu cầu, khi ghép với NSAIDs làm tăng nguy cơ chảy máu đường tiêu hóa trên (FDA / BNF 2025).",
    action: "Ưu tiên Paracetamol nếu cần giảm đau; nếu bắt buộc dùng NSAID, hỏi bác sĩ bổ sung thuốc bảo vệ dạ dày."
  },
  {
    drugs: ["drug-corticosteroids", "drug-nsaids"],
    severity: "avoid",
    title: "Corticoid uống + NSAIDs: Nguy cơ loét & thủng dạ dày",
    detail: "Cả hai nhóm đều gây tổn thương hàng rào niêm mạc dạ dày, phối hợp làm tăng mạnh nguy cơ xuất huyết tiêu hóa (BNF 2025 / ACG).",
    action: "Tránh dùng đồng thời; nếu bắt buộc theo đơn chuyên khoa phải dùng kèm thuốc ức chế bơm proton (PPI)."
  },
  {
    drugs: ["drug-acei-arb", "drug-nsaids"],
    severity: "monitor",
    title: "ACEi/ARB + NSAIDs: Giảm hiệu quả hạ áp & hại thận",
    detail: "NSAIDs gây giữ natri/nước làm tăng huyết áp trở lại và giảm tưới máu thận (KDIGO 2024 / AHA/ACC 2025).",
    action: "Hạn chế tối đa NSAIDs; kiểm tra huyết áp và Creatinine nếu phải dùng >3 ngày."
  },
  {
    drugs: ["drug-gout-meds", "drug-diuretics"],
    severity: "monitor",
    title: "Thuốc Gout + Lợi tiểu (Thiazide/Quai)",
    detail: "Thuốc lợi tiểu làm tăng tái hấp thu acid uric ở thận, dễ kích phát cơn Gout cấp và giảm hiệu quả Allopurinol (ACR 2020 / EULAR 2024).",
    action: "Trao đổi bác sĩ tim mạch cân nhắc đổi nhóm hạ áp thân thiện hơn với Gout (như Losartan hoặc CCB)."
  },
  {
    drugs: ["drug-ppi", "drug-antiplatelets"],
    severity: "monitor",
    title: "PPI (Omeprazole/Esomeprazole) + Clopidogrel",
    detail: "Omeprazole ức chế men CYP2C19 làm giảm hoạt hóa Clopidogrel, có thể giảm hiệu quả chống huyết khối (FDA).",
    action: "Nếu cần bảo vệ dạ dày khi uống Clopidogrel, hỏi bác sĩ ưu tiên Pantoprazole hoặc Rabeprazole."
  },
  {
    drugs: ["drug-glp1", "drug-sulfonylurea-sglt2i"],
    severity: "monitor",
    title: "Chủ vận GLP-1 + Sulfonylurea: Nguy cơ hạ đường huyết",
    detail: "Phối hợp hai nhóm kích thích tiết insulin làm tăng nguy cơ hạ đường huyết (<3,9 mmol/L) (ADA 2026 / FDA).",
    action: "Bác sĩ thường cần giảm liều Sulfonylurea khi bắt đầu thêm GLP-1; theo dõi đường huyết sát."
  },
  {
    drugs: ["drug-gi-otc", "drug-levothyroxine"],
    severity: "spacing",
    title: "Chất hấp phụ tiêu hóa (Smecta/Than hoạt) + Thuốc uống khác",
    detail: "Smecta và than hoạt tính hấp phụ mạnh Levothyroxine, kháng sinh và thuốc tim mạch ngay tại ruột, làm mất tác dụng thuốc (BNF 2025 / Dược thư Quốc gia VN).",
    action: "Bắt buộc uống giãn cách tối thiểu 2–4 giờ."
  },
  {
    "drugs": [
      "drug-grapefruit-pomelo",
      "drug-statin"
    ],
    "severity": "avoid",
    "title": "Bưởi (Bưởi chùm / Bưởi ta) + Statin (Simvastatin / Atorvastatin)",
    "detail": "Furanocoumarin ức chế không hồi phục CYP3A4 ruột làm tăng mạnh nồng độ Statin, tăng nguy cơ đau cơ và tiêu cơ vân (FDA Drug Interactions 2024 / BNF 2025).",
    "action": "Tránh ăn/uống nước ép bưởi trong thời gian dùng Simvastatin/Atorvastatin liều cao (uống cách giờ không khử được tương tác)."
  },
  {
    "drugs": [
      "drug-herbal-tcm",
      "drug-warfarin"
    ],
    "severity": "avoid",
    "title": "Thảo dược (Bạch quả, Nhân sâm, Tỏi, Cam thảo) + Warfarin",
    "detail": "Gây biến động mạnh chỉ số INR và tăng nguy cơ xuất huyết nội tạng hoặc huyết khối (NCCIH / BNF 2025).",
    "action": "Không tự ý dùng thêm thảo dược/đông y; báo bác sĩ và xét nghiệm INR nếu có thay đổi."
  },
  {
    "drugs": [
      "drug-nitroimidazole",
      "drug-warfarin"
    ],
    "severity": "avoid",
    "title": "Metronidazole / Tinidazole + Warfarin",
    "detail": "Ức chế chuyển hóa Warfarin làm chỉ số INR tăng vọt, nguy cơ xuất huyết nặng (FDA / BNF 2025).",
    "action": "Bắt buộc báo bác sĩ kê đơn để giảm liều Warfarin tạm thời và theo dõi sát INR."
  },
  {
    "drugs": [
      "drug-anti-tb",
      "drug-cocs"
    ],
    "severity": "avoid",
    "title": "Rifampicin (Thuốc Lao) + Thuốc tránh thai nội tiết (COCs)",
    "detail": "Rifampicin cảm ứng cực mạnh CYP450 làm phá hủy nhanh hormone tránh thai, gây thất bại tránh thai ngoài ý muốn (WHO MEC / WHO TB 2024 / BNF 2025).",
    "action": "Bắt buộc dùng thêm biện pháp tránh thai không nội tiết (bao cao su / vòng đồng) trong suốt đợt điều trị và thêm 28 ngày sau khi ngừng Rifampicin."
  },
  {
    "drugs": [
      "drug-hbv-antivirals",
      "drug-nsaids"
    ],
    "severity": "monitor",
    "title": "Tenofovir (TDF) + Thuốc giảm đau NSAIDs kéo dài",
    "detail": "Phối hợp hai thuốc cùng gây áp lực lên ống thận làm tăng nguy cơ suy giảm chức năng thận cấp/mạn (WHO HBV 2024 / AASLD / BNF 2025).",
    "action": "Tránh tự mua NSAIDs uống kéo dài; ưu tiên Paracetamol liều phù hợp (khi men gan ổn) và hỏi bác sĩ Gan mật."
  },
  {
    "drugs": [
      "drug-alcohol-meds",
      "drug-paracetamol-otc"
    ],
    "severity": "avoid",
    "title": "Rượu bia + Paracetamol: Nguy cơ hoại tử gan cấp",
    "detail": "Uống rượu bia thường xuyên hoặc say rượu làm cảm ứng men CYP2E1 và cạn kiệt Glutathione tại gan, thúc đẩy tạo chất chuyển hóa độc NAPQI gây suy gan cấp ngay cả ở liều Paracetamol thông thường (FDA / Dược thư Quốc gia VN).",
    "action": "Tránh uống rượu bia khi đang dùng Paracetamol hoặc thuốc cảm cúm phối hợp; nếu uống rượu mạn tính, hỏi bác sĩ giảm tổng liều tối đa ≤2 g/ngày hoặc chọn biện pháp thay thế."
  },
  {
    "drugs": [
      "drug-alcohol-meds",
      "drug-sedatives-hypnotics"
    ],
    "severity": "avoid",
    "title": "Rượu bia + Thuốc ngủ/An thần (Benzodiazepines / Z-drugs)",
    "detail": "Phối hợp cộng hợp ức chế hệ thần kinh trung ương qua thụ thể GABA-A, gây buồn ngủ quá mức, mất ý thức, ức chế hô hấp nặng và nguy cơ tử vong (FDA Boxed Warning / BNF).",
    "action": "Tuyệt đối không uống rượu bia trong thời gian sử dụng thuốc ngủ, thuốc an thần hoặc thuốc giãn cơ."
  },
  {
    "drugs": [
      "drug-alcohol-meds",
      "drug-nitroimidazole"
    ],
    "severity": "avoid",
    "title": "Rượu bia + Kháng sinh Nitroimidazole (Metronidazole / Tinidazole)",
    "detail": "Gây phản ứng giống Disulfiram cấp tính: đỏ bừng mặt dữ dội, buồn nôn, nôn ói liên tục, đau đầu, tim đập nhanh và tụt huyết áp (FDA / Dược thư Quốc gia VN).",
    "action": "Kiêng hoàn toàn rượu bia và dung dịch chứa cồn trong suốt đợt thuốc và ít nhất 48–72 giờ sau liều cuối."
  },
  {
    "drugs": [
      "drug-alcohol-meds",
      "drug-metformin"
    ],
    "severity": "monitor",
    "title": "Rượu bia + Metformin: Nguy cơ nhiễm toan lactic",
    "detail": "Rượu làm tăng tác dụng của Metformin lên chuyển hóa lactate tại gan, đặc biệt nguy hiểm khi uống nhiều rượu (binge drinking), nhịn đói hoặc có suy thận/suy gan (ADA 2026 / FDA).",
    "action": "Tránh uống say hoặc uống rượu lúc bụng đói; nếu có đau bụng, nôn ói, thở nhanh sâu hoặc mệt lả bất thường cần đi cấp cứu ngay."
  },
  {
    "drugs": [
      "drug-alcohol-meds",
      "drug-insulin"
    ],
    "severity": "monitor",
    "title": "Rượu bia + Insulin: Nguy cơ hạ đường huyết muộn kéo dài",
    "detail": "Cồn ức chế quá trình tân tạo đường (gluconeogenesis) tại gan trong nhiều giờ, có thể gây hạ đường huyết nặng ban đêm (≤12–24 giờ sau uống) và dễ bị nhầm với say rượu (ADA 2026).",
    "action": "Không uống rượu lúc đói; luôn ăn kèm tinh bột, đo đường huyết trước khi ngủ và thông báo cho người thân dấu hiệu hạ đường huyết."
  },
  {
    "drugs": [
      "drug-alcohol-meds",
      "drug-warfarin"
    ],
    "severity": "monitor",
    "title": "Rượu bia + Warfarin: Biến động mạnh chỉ số INR",
    "detail": "Uống rượu cấp lượng lớn ức chế chuyển hóa Warfarin làm tăng vọt INR và nguy cơ xuất huyết; ngược lại nghiện rượu mạn làm cảm ứng men gan khiến INR giảm và tăng nguy cơ huyết khối (BNF / FDA).",
    "action": "Hạn chế tối đa rượu bia và giữ mức tiêu thụ ổn định (tốt nhất là kiêng hẳn); kiểm tra INR sớm nếu có đợt uống rượu bất thường."
  },
  {
    "drugs": [
      "drug-insulin",
      "drug-sulfonylurea-sglt2i"
    ],
    "severity": "monitor",
    "title": "Insulin + Sulfonylurea / Ức chế SGLT2: Nguy cơ hạ đường huyết hoặc DKA",
    "detail": "Phối hợp Insulin với Sulfonylurea tăng mạnh nguy cơ hạ đường huyết (<3,9 mmol/L); phối hợp với SGLT2i nếu tự ý cắt giảm liều Insulin quá nhanh có thể khởi phát nhiễm toan ceton đẳng đường (euDKA) (ADA 2026).",
    "action": "Theo dõi đường huyết mao mạch sát khi chỉnh đơn; không tự ý ngừng Insulin khi đang dùng SGLT2i, đặc biệt lúc ốm sốt hoặc nhịn ăn."
  },
  {
    "drugs": [
      "drug-insulin",
      "drug-ccb-betablocker"
    ],
    "severity": "monitor",
    "title": "Insulin + Chẹn Beta (Propranolol / Metoprolol / Bisoprolol)",
    "detail": "Thuốc chẹn beta (đặc biệt loại không chọn lọc) che lấp các dấu hiệu cảnh báo sớm của hạ đường huyết như run tay, hồi hộp, tim đập nhanh — chỉ còn triệu chứng vã mồ hôi (ADA 2026 / BNF).",
    "action": "Chú ý dấu hiệu vã mồ hôi lạnh, đói cồn cào, chóng mặt và đo đường huyết thường xuyên hơn; hỏi bác sĩ ưu tiên chẹn beta chọn lọc tim (như Bisoprolol) nếu cần."
  },
  {
    "drugs": [
      "drug-insulin",
      "drug-corticosteroids"
    ],
    "severity": "monitor",
    "title": "Insulin + Corticoid đường uống: Tăng đường huyết mạnh sau ăn",
    "detail": "Corticoid gây đề kháng insulin và tăng tân tạo đường, thường làm đường huyết tăng vọt vào buổi chiều – sau ăn (ADA 2026).",
    "action": "Đo đường huyết trước và sau ăn 2 giờ; báo bác sĩ nội tiết để chỉnh tăng liều Insulin tạm thời trong đợt dùng Corticoid và giảm lại khi ngừng thuốc."
  },
  {
    "drugs": [
      "drug-sedatives-hypnotics",
      "drug-antihistamine"
    ],
    "severity": "avoid",
    "title": "Thuốc ngủ/An thần + Kháng histamin thế hệ 1 (Chống dị ứng gây buồn ngủ)",
    "detail": "Phối hợp hai nhóm gây an thần và kháng cholinergic làm tăng mạnh nguy cơ ngủ gà ban ngày, lú lẫn, mê sảng và té ngã gãy xương ở người cao tuổi (AGS Beers Criteria 2023).",
    "action": "Tránh dùng thuốc dị ứng/cảm cúm chứa Chlorpheniramine, Diphenhydramine, Promethazine khi đang uống thuốc ngủ; đổi sang kháng histamin thế hệ 2 (Cetirizine, Loratadine, Fexofenadine)."
  },
  {
    "drugs": [
      "drug-sedatives-hypnotics",
      "drug-antiepileptics"
    ],
    "severity": "avoid",
    "title": "Thuốc ngủ (Benzodiazepines) + Gabapentin / Pregabalin / Chống động kinh",
    "detail": "Gây ức chế thần kinh trung ương cộng hợp, tăng nguy cơ buồn ngủ quá mức, chóng mặt, té ngã và suy hô hấp — đặc biệt ở người cao tuổi hoặc có bệnh phổi mạn COPD (FDA Drug Safety Communication / AGS Beers Criteria 2023).",
    "action": "Tránh phối hợp nếu không có chỉ định chuyên khoa bắt buộc; không tự ý tăng liều và tránh lái xe, vận hành máy móc."
  },
  {
    "drugs": [
      "drug-sedatives-hypnotics",
      "drug-antifungals"
    ],
    "severity": "avoid",
    "title": "Thuốc ngủ (Midazolam / Triazolam / Alprazolam) + Kháng nấm Azole uống",
    "detail": "Itraconazole, Ketoconazole, Fluconazole ức chế mạnh CYP3A4 làm tăng vọt nồng độ nhiều thuốc nhóm Benzodiazepine, gây ngủ sâu kéo dài và ức chế hô hấp (FDA / BNF).",
    "action": "Báo bác sĩ kê đơn để đổi thuốc kháng nấm tại chỗ hoặc chọn thuốc ngủ không chuyển hóa qua CYP3A4."
  },
  {
    "drugs": [
      "drug-antithyroid",
      "drug-warfarin"
    ],
    "severity": "monitor",
    "title": "Thuốc kháng giáp (Methimazole / PTU) + Warfarin",
    "detail": "Khi tình trạng cường giáp được kiểm soát dần về bình giáp, tốc độ phân hủy các yếu tố đông máu phụ thuộc Vitamin K chậm lại, làm giảm tác dụng của Warfarin và gây biến động chỉ số INR (ATA / BNF).",
    "action": "Xét nghiệm INR thường xuyên hơn mỗi khi bắt đầu hoặc chỉnh liều thuốc kháng giáp để bác sĩ điều chỉnh Warfarin kịp thời."
  },
  {
    "drugs": [
      "drug-antithyroid",
      "drug-ccb-betablocker"
    ],
    "severity": "monitor",
    "title": "Thuốc kháng giáp + Chẹn Beta (Propranolol / Atenolol / Metoprolol)",
    "detail": "Cường giáp làm tăng độ thanh thải thuốc chẹn beta; khi thuốc kháng giáp đưa bệnh nhân về bình giáp, nồng độ chẹn beta tăng lên dễ gây nhịp tim chậm hoặc tụt huyết áp (ATA / BNF).",
    "action": "Theo dõi mạch và huyết áp tại nhà; trao đổi bác sĩ giảm dần liều chẹn beta khi các triệu chứng cường giáp đã ổn định."
  },
  {
    "drugs": [
      "drug-antiepileptics",
      "drug-cocs"
    ],
    "severity": "avoid",
    "title": "Carbamazepine / Phenytoin + Thuốc tránh thai nội tiết phối hợp (COCs)",
    "detail": "Các thuốc chống động kinh cảm ứng mạnh men CYP3A4 làm giảm nhanh nồng độ Estrogen/Progestin, gây mất hiệu lực tránh thai và mang thai ngoài ý muốn (WHO MEC / BNF).",
    "action": "Không dựa vào thuốc tránh thai uống thông thường; tham khảo bác sĩ sản phụ khoa chuyển sang vòng tránh thai (IUD) hoặc biện pháp dự phòng bổ sung."
  },
  {
    "drugs": [
      "drug-antiepileptics",
      "drug-doacs"
    ],
    "severity": "avoid",
    "title": "Carbamazepine / Phenytoin + Chống đông thế hệ mới (DOACs)",
    "detail": "Cảm ứng mạnh P-gp và CYP3A4 làm giảm sâu nồng độ Rivaroxaban, Apixaban, Dabigatran, Edoxaban trong máu, làm tăng nghiêm trọng nguy cơ đột quỵ và huyết khối (EHRA Practical Guide / FDA).",
    "action": "Chống chỉ định hoặc tránh phối hợp với đa số DOACs; bác sĩ chuyên khoa cần đổi thuốc chống động kinh không cảm ứng men (như Levetiracetam) hoặc cân nhắc Warfarin có theo dõi INR."
  },
  {
    "drugs": [
      "drug-antiepileptics",
      "drug-macrolide-betalactam"
    ],
    "severity": "avoid",
    "title": "Carbamazepine + Kháng sinh Macrolide (Clarithromycin / Erythromycin)",
    "detail": "Clarithromycin và Erythromycin ức chế mạnh CYP3A4 làm tích tụ Carbamazepine gây ngộ độc cấp (chóng mặt dữ dội, nhìn đôi, đi loạng choạng, nôn ói, rối loạn nhịp tim) (FDA / BNF).",
    "action": "Tránh phối hợp; hỏi bác sĩ đổi sang Azithromycin hoặc kháng sinh nhóm khác không ức chế CYP3A4."
  },
  {
    "drugs": [
      "drug-herbal-tcm",
      "drug-doacs"
    ],
    "severity": "monitor",
    "title": "Thảo dược hoạt huyết (Bạch quả, Đương quy, Nhân sâm, Tỏi liều cao) + DOACs",
    "detail": "Nhiều thảo dược phổ biến tại VN có tác dụng ức chế tiểu cầu hoặc ảnh hưởng P-gp/CYP3A4, làm tăng nguy cơ bầm tím và xuất huyết khi dùng chung Rivaroxaban/Apixaban/Dabigatran (EHRA / NCCIH).",
    "action": "Không tự ý uống thêm thực phẩm chức năng hoạt huyết dưỡng não hoặc thuốc Đông y không rõ thành phần khi đang dùng thuốc chống đông."
  },
  {
    "drugs": [
      "drug-herbal-tcm",
      "drug-antiplatelets"
    ],
    "severity": "monitor",
    "title": "Thảo dược (Bạch quả, Tỏi liều cao, Nattokinase, Gừng cô đặc) + Aspirin / Clopidogrel",
    "detail": "Cộng hợp ức chế kết tập tiểu cầu, làm tăng nguy cơ chảy máu chân răng, bầm tím dưới da hoặc xuất huyết tiêu hóa (NCCIH / BNF).",
    "action": "Ngừng dùng các chế phẩm thảo dược hoạt huyết ít nhất 1–2 tuần trước phẫu thuật/nhổ răng và luôn liệt kê đầy đủ cho bác sĩ tim mạch."
  },
  {
    "drugs": [
      "drug-gout-meds",
      "drug-macrolide-betalactam"
    ],
    "severity": "avoid",
    "title": "Colchicine (Thuốc Gout) + Macrolide (Clarithromycin / Erythromycin): Ngộ độc tử vong",
    "detail": "Clarithromycin và Erythromycin ức chế cực mạnh CYP3A4 và P-gp làm tích tụ Colchicine gây suy tủy, tiêu cơ vân và suy đa tạng đe dọa tính mạng, đặc biệt ở người suy thận/gan (FDA Boxed Warning / ACR 2020 / BNF 2025).",
    "action": "CHỐNG CHỈ ĐỊNH phối hợp ở người suy thận/gan; báo bác sĩ ngừng Colchicine hoặc đổi sang kháng sinh không ức chế CYP3A4/P-gp (như Azithromycin hoặc Beta-lactam)."
  },
  {
    "drugs": [
      "drug-gout-meds",
      "drug-antifungals"
    ],
    "severity": "avoid",
    "title": "Colchicine (Thuốc Gout) + Kháng nấm Azole uống (Ketoconazole / Itraconazole / Fluconazole)",
    "detail": "Kháng nấm Azole ức chế mạnh CYP3A4/P-gp gây tích tụ Colchicine cấp tính, nguy cơ ngộ độc tiêu hóa nặng, giảm bạch cầu và tiêu cơ vân tử vong (FDA / ACR 2020 / BNF 2025).",
    "action": "Tránh phối hợp (chống chỉ định nếu có suy thận/suy gan); hỏi bác sĩ đổi thuốc kháng nấm tại chỗ hoặc chọn thuốc cắt cơn Gout thay thế."
  },
  {
    "drugs": [
      "drug-acei-arb",
      "drug-diuretics"
    ],
    "severity": "monitor",
    "title": "ACEi/ARB + Lợi tiểu giữ Kali (Spironolactone / Eplerenone): Nguy cơ tăng Kali máu nặng",
    "detail": "Phối hợp ACEi/ARB với thuốc lợi tiểu giữ Kali làm giảm mạnh thải trừ Kali qua thận, dễ gây tăng Kali máu (K⁺ ≥5,5–6,0 mmol/L) dẫn đến loạn nhịp tim nguy hiểm, đặc biệt khi eGFR <45 (KDIGO 2024 / ESC 2024 / AHA/ACC 2025).",
    "action": "Xét nghiệm Kali máu và Creatinine sau 1–2 tuần khi bắt đầu hoặc tăng liều; tuyệt đối tránh tự dùng muối thay thế chứa KCl hay viên bổ sung Kali."
  },
  {
    "drugs": [
      "drug-anti-tb",
      "drug-doacs"
    ],
    "severity": "avoid",
    "title": "Rifampicin (Thuốc Lao) + Chống đông thế hệ mới (DOACs): Mất tác dụng chống đông",
    "detail": "Rifampicin cảm ứng cực mạnh CYP3A4 và P-gp làm sụt giảm sâu nồng độ Rivaroxaban, Apixaban, Dabigatran, Edoxaban, gây nguy cơ đột quỵ và huyết khối đe dọa tính mạng (EHRA Practical Guide / WHO TB 2024 / BNF 2025).",
    "action": "CHỐNG CHỈ ĐỊNH hoặc tránh phối hợp với đa số DOACs; cần hội chẩn chuyên khoa Tim mạch – Lao để chuyển sang phác đồ chống đông thay thế (như LMWH hoặc Warfarin theo dõi INR sát)."
  },
  {
    "drugs": [
      "drug-anti-tb",
      "drug-warfarin"
    ],
    "severity": "avoid",
    "title": "Rifampicin (Thuốc Lao) + Warfarin: Giảm mạnh INR & Nguy cơ huyết khối",
    "detail": "Rifampicin cảm ứng mạnh CYP2C9/3A4 làm tăng chuyển hóa Warfarin gấp nhiều lần, khiến INR tụt sâu và có thể tăng vọt gây xuất huyết khi ngừng Rifampicin (WHO TB 2024 / BNF 2025).",
    "action": "Tránh phối hợp nếu có lựa chọn thay thế; nếu bắt buộc phải dùng chung, cần xét nghiệm INR dày đặc để tăng liều Warfarin khi bắt đầu và giảm liều kịp thời khi kết thúc thuốc Lao."
  },
  {
    "drugs": [
      "drug-quinolone-tetra",
      "drug-corticosteroids"
    ],
    "severity": "avoid",
    "title": "Kháng sinh Fluoroquinolone (Ciprofloxacin / Levofloxacin) + Corticoid: Nguy cơ đứt gân",
    "detail": "Phối hợp Fluoroquinolone với Corticoid làm tăng rõ rệt nguy cơ viêm gân và đứt gân Achilles (có thể xảy ra ngay trong vài ngày hoặc sau khi ngừng thuốc), đặc biệt ở người ≥60 tuổi hoặc suy thận (FDA Boxed Warning 2024 / BNF 2025).",
    "action": "Tránh phối hợp khi có kháng sinh khác phù hợp; nếu xuất hiện đau, sưng gót chân hoặc khớp khi đang dùng, ngừng tập gắng sức và báo bác sĩ ngay."
  },
  {
    "drugs": [
      "drug-quinolone-tetra",
      "drug-warfarin"
    ],
    "severity": "monitor",
    "title": "Kháng sinh Fluoroquinolone (Ciprofloxacin / Levofloxacin) + Warfarin: Tăng INR",
    "detail": "Fluoroquinolone ức chế chuyển hóa Warfarin và ảnh hưởng hệ vi khuẩn ruột tổng hợp Vitamin K, làm tăng vọt chỉ số INR và nguy cơ xuất huyết nặng (FDA 2024 / BNF 2025).",
    "action": "Kiểm tra lại INR sau 3–5 ngày kể từ khi bắt đầu đợt kháng sinh và theo dõi sát dấu hiệu chảy máu/bầm tím."
  },
  {
    "drugs": [
      "drug-nsaids",
      "drug-antiplatelets"
    ],
    "severity": "avoid",
    "title": "NSAIDs (Ibuprofen / Naproxen) + Aspirin liều thấp / Kháng tiểu cầu",
    "detail": "Ibuprofen và Naproxen cạnh tranh vị trí gắn COX-1 làm giảm hoặc mất tác dụng bảo vệ tim mạch của Aspirin liều thấp, đồng thời cộng hợp gây loét và xuất huyết tiêu hóa nặng (FDA / ESC 2024).",
    "action": "Tránh tự mua NSAIDs khi đang dùng Aspirin/Clopidogrel; ưu tiên Paracetamol đúng liều và hỏi bác sĩ nếu cần thuốc bảo vệ dạ dày (PPI)."
  },
  {
    "drugs": [
      "drug-doacs",
      "drug-antiplatelets"
    ],
    "severity": "monitor",
    "title": "Chống đông thế hệ mới (DOACs) + Kháng tiểu cầu (Aspirin / Clopidogrel)",
    "detail": "Phối hợp làm tăng mạnh nguy cơ xuất huyết tiêu hóa và xuất huyết nội sọ; chỉ dùng đồng thời trong thời gian ngắn khi có chỉ định tim mạch bắt buộc như mới đặt stent mạch vành (ESC AF/CCS 2024 / EHRA).",
    "action": "Tuân thủ đúng thời hạn bác sĩ tim mạch chỉ định ngừng bớt thuốc, thường cần dùng kèm PPI bảo vệ dạ dày và đi khám ngay nếu phân đen hoặc tiểu đỏ."
  }
];
