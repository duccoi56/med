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
    "source": "FDA Warfarin Medication Guide; NIH ODS (Vitamin K); AHA.",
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
    "relatedDiseases": [
      "atrial-fibrillation"
    ],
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
      "Nước ép bưởi chùm (Grapefruit) với Simvastatin và Atorvastatin: ức chế men CYP3A4 ở ruột làm tăng vọt nồng độ thuốc trong máu, tăng nguy cơ tiêu cơ vân và tổn thương gan (bưởi ta Việt Nam ít furocoumarin hơn bưởi chùm đỏ nhưng vẫn nên tránh ăn/uống lượng lớn sát giờ thuốc).",
      "Berberine và men gạo đỏ (Red Yeast Rice — chứa monacolin K thực chất là lovastatin): gây cộng hưởng liều và tăng nguy cơ độc cơ/gan.",
      "Niacin (Vitamin B3) liều cao dược lý: tăng nguy cơ tổn thương cơ."
    ],
    "spacingRule": "Uống cách bột chất xơ hòa tan Psyllium Husk ít nhất 2 giờ để không giảm hấp thu thuốc. Simvastatin hiệu quả nhất khi uống buổi tối; Atorvastatin và Rosuvastatin uống bất kỳ lúc nào cố định trong ngày.",
    "depletionRisk": "Statin làm giảm nhẹ tổng hợp CoQ10 nội sinh; nếu có đau mỏi cơ cần báo bác sĩ đánh giá men cơ (CK) trước khi tự mua CoQ10.",
    "clinicalAdvice": "Không tự ý ngưng Statin khi mỡ máu về đẹp; báo bác sĩ ngay nếu đau cơ lan tỏa hai bên kèm nước tiểu sẫm màu.",
    "source": "FDA Statin Safety Guidance; AHA/ACC Cholesterol Guideline; NIH MedlinePlus.",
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
      "t2dm"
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
      "Uống nhiều rượu bia (tăng nguy cơ nhiễm toan lactic hiếm gặp nhưng nguy hiểm).",
      "Thận trọng khi tự phối hợp Berberine hoặc Inositol liều cao vì có thể cộng hưởng gây hạ đường huyết hoặc nặng thêm tiêu chảy."
    ],
    "spacingRule": "Uống Metformin NGAY TRONG HOẶC SAU BỮA ĂN để giảm đau bụng/tiêu chảy; uống cách bột Psyllium Husk ít nhất 2 giờ.",
    "depletionRisk": "Vitamin B12: Dùng Metformin kéo dài trên 1–2 năm làm tăng rõ rệt nguy cơ thiếu Vitamin B12 (gây thiếu máu và tê bì bàn chân dễ nhầm với biến chứng thần kinh đái tháo đường). ADA 2024 khuyến cáo xét nghiệm Vitamin B12 định kỳ mỗi năm.",
    "clinicalAdvice": "Báo bác sĩ nếu cần chụp CT/MRI có tiêm thuốc cản quang đường tĩnh mạch (có thể cần tạm ngưng Metformin 48 giờ nếu chức năng thận giảm).",
    "source": "ADA Standards of Care in Diabetes (2024); NIH ODS (Vitamin B12).",
    "relatedNutrients": [
      "vitamin-b12",
      "berberine",
      "inositol",
      "psyllium",
      "vitamin-b9"
    ],
    "relatedDiseases": [
      "t2dm",
      "pcos"
    ],
    "relatedTips": [],
    "timingWindow": "Uống NGAY TRONG HOẶC NGAY SAU BỮA ĂN (dạng giải phóng kéo dài XR thường uống sau bữa tối)",
    "minGapHours": "Uống cách bột chất xơ Psyllium Husk ít nhất 2 giờ",
    "toxicitySigns": "Hiếm gặp nhưng nguy hiểm (nhiễm toan lactic, nhất là khi suy thận/mất nước nặng): thở nhanh sâu, mệt lả dữ dội, đau cơ, đau bụng buồn nôn, lạnh tay chân."
  },
  {
    "id": "drug-ppi",
    "name": "Thuốc giảm axit dạ dày nhóm PPI",
    "examples": "Omeprazole, Esomeprazole, Pantoprazole, Rabeprazole, Lansoprazole",
    "category": "Tiêu hóa – Dạ dày",
    "severity": "Cần theo dõi dài hạn",
    "evidenceGrade": "A",
    "summary": "Ức chế mạnh tiết axit dạ dày giúp lành loét và kiểm soát GERD; dùng kéo dài nhiều năm làm giảm hấp thu một số khoáng chất và vitamin cần môi trường axit.",
    "avoidList": [
      "Không dùng PPI kéo dài nhiều năm không có chỉ định tái đánh giá từ bác sĩ tiêu hóa."
    ],
    "spacingRule": "Uống PPI trước bữa ăn sáng 30–60 phút để đạt hiệu quả khóa bơm proton tối ưu. Nếu cần uống viên Sắt hoặc Canxi, ưu tiên dạng Canxi Citrate (không cần axit dạ dày để hấp thu) và uống cách PPI tối thiểu 2 giờ.",
    "depletionRisk": "Dùng liên tục >1–2 năm làm tăng nguy cơ thiếu Magie (FDA cảnh báo hạ magie máu), Vitamin B12, Sắt và giảm hấp thu Canxi Carbonate (tăng nhẹ nguy cơ loãng xương/gãy xương ở người lớn tuổi).",
    "clinicalAdvice": "Không tự ý dừng đột ngột sau khi dùng dài ngày (dễ gây tăng tiết axit dội ngược); hỏi bác sĩ lộ trình giảm liều cách ngày.",
    "source": "FDA Drug Safety Communication (PPI & Magnesium); ACG GERD Guideline; NIH ODS.",
    "relatedNutrients": [
      "magnesium",
      "vitamin-b12",
      "iron",
      "calcium"
    ],
    "relatedDiseases": [
      "gerd",
      "hpylori",
      "osteoporosis"
    ],
    "relatedTips": [],
    "timingWindow": "Uống trước bữa ăn sáng 30–60 phút (lúc bụng đói để khóa tối đa các bơm axit sắp hoạt động)",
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
    "spacingRule": "Uống Levothyroxine với nước lọc tinh khiết lúc bụng đói buổi sáng, cách bữa ăn sáng 30–60 phút và cách viên Sắt, Canxi, Magie, Kẽm, thuốc kháng axit và Psyllium tối thiểu 4 giờ.",
    "depletionRisk": "Không gây hao hụt vi chất nếu liều chuẩn; dư liều kéo dài làm tăng mất xương (cần đủ Canxi & Vitamin D3).",
    "clinicalAdvice": "Giữ cố định một hãng thuốc và một khung giờ uống mỗi ngày; báo bác sĩ ngay khi biết có thai vì nhu cầu Levothyroxine thường cần tăng ~25–30% sớm.",
    "source": "ATA Hypothyroidism Guidelines; FDA Biotin Interference Warning; NIH MedlinePlus.",
    "relatedNutrients": [
      "iron",
      "calcium",
      "magnesium",
      "psyllium",
      "vitamin-b7",
      "iodine",
      "ashwagandha"
    ],
    "relatedDiseases": [
      "hypothyroidism"
    ],
    "relatedTips": [],
    "timingWindow": "Uống lúc bụng đói buổi sáng với nước lọc tinh khiết, trước bữa ăn sáng 30–60 phút",
    "minGapHours": "Cách viên Sắt, Canxi, Magie, Kẽm, thuốc kháng axit và Psyllium tối thiểu 4 giờ",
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
    "clinicalAdvice": "Rau củ quả tự nhiên giàu Kali vẫn tốt cho người có chức năng thận bình thường và Kali máu ổn định, nhưng tuyệt đối không uống viên Kali bổ sung.",
    "source": "AHA/ACC Hypertension Guideline; KDIGO 2024; NIH ODS (Potassium).",
    "relatedNutrients": [
      "potassium",
      "water-electrolytes",
      "oresol"
    ],
    "relatedDiseases": [
      "hypertension",
      "ckd"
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
    "spacingRule": "Uống kháng sinh trước ít nhất 2 giờ HOẶC sau ít nhất 4–6 giờ so với Canxi, Sắt, Magie, Kẽm, Mangan, sữa/sữa chua và thuốc kháng axit dạ dày. Uống men vi sinh (như LGG) cách kháng sinh tối thiểu 2 giờ.",
    "depletionRisk": "Làm xáo trộn tạm thời hệ vi sinh đường ruột; cân nhắc chủng probiotic thực chứng (LGG hoặc S. boulardii) để giảm tiêu chảy do kháng sinh.",
    "clinicalAdvice": "Uống Doxycycline với một ly nước đầy ở tư thế đứng/ngồi thẳng và không nằm trong 30 phút để tránh loét thực quản.",
    "source": "FDA Antibiotic Prescribing Information; NHS; Cochrane Probiotics Review.",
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
      "hpylori"
    ],
    "relatedTips": [],
    "timingWindow": "Uống với 1 ly đầy nước lọc; Doxycycline uống sau ăn và không nằm ngay trong 30 phút để tránh loét thực quản",
    "minGapHours": "Uống trước ít nhất 2 giờ HOẶC sau 4–6 giờ so với Canxi, Sắt, Magie, Kẽm, sữa/sữa chua và thuốc kháng axit; cách men vi sinh 2 giờ",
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
    "relatedDiseases": [
      "dengue",
      "hpylori",
      "ckd",
      "osteoarthritis",
      "low-back-pain"
    ],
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
      "KHÔNG uống đồng thời viên Canxi, Magie, Sắt hoặc thuốc kháng axit."
    ],
    "spacingRule": "Uống lúc bụng đói buổi sáng với 1 ly đầy nước lọc thường (200–250 ml), giữ tư thế đứng hoặc ngồi thẳng và không ăn/uống thuốc khác (đặc biệt Canxi/Magie) trong ít nhất 30–60 phút.",
    "depletionRisk": "Bắt buộc đảm bảo đủ Canxi (vào bữa trưa/tối) và Vitamin D3 nền thì thuốc mới xây dựng được mật độ xương hiệu quả và tránh hạ canxi máu.",
    "clinicalAdvice": "Khám răng định kỳ và báo nha sĩ nếu cần nhổ răng/cấy ghép implant trong thời gian dùng thuốc kéo dài.",
    "source": "IOF / Endocrine Society Osteoporosis Guideline; NIH MedlinePlus.",
    "relatedNutrients": [
      "calcium",
      "vitamin-d3",
      "magnesium",
      "iron"
    ],
    "relatedDiseases": [
      "osteoporosis"
    ],
    "relatedTips": [],
    "timingWindow": "Uống lúc bụng đói hoàn toàn ngay khi thức dậy buổi sáng với 1 ly đầy nước lọc thường (200–250 ml)",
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
      "Với Thiazide (lợi tiểu giữ canxi): tránh uống viên Canxi liều cao kéo dài không kiểm tra canxi máu; thận trọng ở người bệnh Gout vì Thiazide làm tăng axit uric máu."
    ],
    "spacingRule": "Thường uống vào buổi sáng (hoặc đầu giờ chiều nếu dùng 2 lần) để tránh tiểu đêm làm mất ngủ.",
    "depletionRisk": "Lợi tiểu quai (Furosemide) và Thiazide dùng kéo dài dễ gây hạ Kali, hạ Magie và tăng thải Vitamin B1 (Thiamin) (đặc biệt với Furosemide liều cao).",
    "clinicalAdvice": "Xét nghiệm điện giải đồ (Na, K, Mg) định kỳ theo lịch hẹn của bác sĩ tim mạch; báo ngay nếu chuột rút nhiều, yếu cơ hoặc chóng mặt khi đứng dậy.",
    "source": "AHA/ACC Guidelines; NIH ODS (Magnesium, Potassium, Thiamin).",
    "relatedNutrients": [
      "potassium",
      "magnesium",
      "vitamin-b1",
      "calcium",
      "water-electrolytes"
    ],
    "relatedDiseases": [
      "hypertension",
      "gout",
      "ckd"
    ],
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
    "source": "FDA Acetaminophen Safety Guidance; WHO Paediatric Guidelines; NHS; Bộ Y tế VN.",
    "relatedNutrients": [
      "nac"
    ],
    "relatedDiseases": [
      "dengue",
      "influenza",
      "hand-foot-mouth",
      "febrile-seizure",
      "acute-otitis-media"
    ],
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
    "clinicalAdvice": "Người phải điều trị Corticoid dài ngày cần trao đổi bác sĩ về bổ sung Canxi (1.000–1.200 mg/ngày) + Vitamin D3 (800–1.000 IU/ngày), đo mật độ xương DEXA, kiểm soát muối/đường và giảm liều từ từ theo phác đồ.",
    "timingWindow": "Buổi sáng (7–8 giờ) ngay sau ăn sáng",
    "minGapHours": "Uống cùng bữa ăn; tách khỏi thuốc kháng axit dạng nhôm/magie 2 giờ nếu dùng liều cao",
    "toxicitySigns": "Mặt tròn đỏ (kiểu Cushing), tăng cân vùng bụng, bầm tím da dễ dàng, yếu cơ đùi, khát nhiều/tăng đường huyết, đau thượng vị hoặc mệt lả tụt huyết áp khi ngưng thuốc.",
    "source": "ACR 2022 Guideline for Glucocorticoid-Induced Osteoporosis; NHS; MedlinePlus.",
    "relatedNutrients": [
      "calcium",
      "vitamin-d3",
      "potassium",
      "protein"
    ],
    "relatedDiseases": [
      "asthma",
      "copd",
      "osteoporosis",
      "t2dm",
      "gout"
    ],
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
    "relatedDiseases": [
      "atrial-fibrillation",
      "ckd",
      "varicose-veins"
    ],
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
    "source": "AHA/ACC Guidelines; FDA Drug Safety Communication on Clopidogrel–Omeprazole & Aspirin–Ibuprofen; USPSTF.",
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
      "hpylori"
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
    "summary": "Nhóm thuốc hạ axit uric nền (Allopurinol/Febuxostat) và cắt cơn gút cấp (Colchicine); đặc biệt Colchicine có khoảng điều trị rất hẹp và tương tác cực nguy hiểm với nước ép bưởi chùm cùng một số kháng sinh.",
    "avoidList": [
      "Với Colchicine: TUYỆT ĐỐI TRÁNH nước ép bưởi chùm (grapefruit) và không phối hợp với kháng sinh Clarithromycin hoặc thuốc kháng nấm Ketoconazole/Itraconazole vì ức chế mạnh CYP3A4/P-gp gây ngộ độc Colchicine đe dọa tính mạng.",
      "Hạn chế rượu bia (đặc biệt bia và rượu mạnh) và nước ngọt giàu Fructose vì làm tăng axit uric và kích phát cơn gút cấp.",
      "Không tự ý tăng liều Colchicine vượt chỉ định khi đau khớp nhiều (dễ gây tiêu chảy ồ ạt, suy tủy)."
    ],
    "spacingRule": "Allopurinol nên uống SAU BỮA ĂN với nhiều nước lọc (2–2,5 lít nước/ngày nếu không suy tim/suy thận nặng) để giảm kích ứng dạ dày và ngừa sỏi thận. Không ngưng Allopurinol/Febuxostat giữa chừng khi đang lên cơn gút cấp nếu đã uống ổn định trước đó.",
    "depletionRisk": "Colchicine dùng kéo dài liều cao hiếm khi làm giảm nhẹ hấp thu Vitamin B12; Allopurinol và Febuxostat không gây hao hụt vi chất đáng kể.",
    "clinicalAdvice": "Người gốc Việt/Đông Nam Á mang gen HLA-B*5801 có nguy cơ cao phản ứng dị ứng da nặng (hội chứng Stevens-Johnson/TEN) khi khởi trị Allopurinol — trao đổi bác sĩ về xét nghiệm gen HLA-B*5801 trước khi bắt đầu và ngưng thuốc đi khám NGAY nếu nổi ban đỏ da, loét miệng.",
    "timingWindow": "Allopurinol/Febuxostat uống sau ăn kèm nhiều nước; Colchicine uống đúng liều thấp theo đơn",
    "minGapHours": "Tránh hoàn toàn nước ép bưởi chùm trong suốt thời gian dùng Colchicine",
    "toxicitySigns": "Với Allopurinol: phát ban da, sốt, loét miệng/mắt (cấp cứu dị ứng nặng). Với Colchicine: tiêu chảy nước dữ dội, buồn nôn, đau bụng quặn, yếu cơ, tê bì chi.",
    "source": "ACR 2020 Guideline for the Management of Gout; FDA Colchicine Drug Safety Communication; Bộ Y tế VN.",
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
    "source": "NICE NG222 (Depression in adults); FDA SSRI Safety Guidance; APA Practice Guidelines.",
    "relatedNutrients": [
      "omega3",
      "vitamin-d3",
      "vitamin-b9",
      "magnesium",
      "l-theanine"
    ],
    "relatedDiseases": [
      "depression",
      "gad",
      "insomnia"
    ],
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
    "source": "FDA Drug Safety Communications; NHS; IDSA; Bộ Y tế VN.",
    "relatedNutrients": [
      "probiotics",
      "vitamin-k2"
    ],
    "relatedDiseases": [
      "strep-pharyngitis",
      "rhinosinusitis",
      "hpylori",
      "acute-otitis-media"
    ],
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
    "source": "AHA/ACC Hypertension & Heart Failure Guidelines; ESC; FDA Grapefruit Interaction Guide.",
    "relatedNutrients": [
      "potassium",
      "magnesium",
      "melatonin"
    ],
    "relatedDiseases": [
      "hypertension",
      "heart-failure",
      "atrial-fibrillation",
      "osa"
    ],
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
    "depletionRisk": "Các nghiên cứu dinh dưỡng ghi nhận dùng thuốc tránh thai nội tiết kéo dài có liên quan đến giảm nhẹ nồng độ Folate (Vitamin B9), Vitamin B6, Vitamin B12, Vitamin C và Magie trong máu — đặc biệt quan trọng cần bổ sung Axit Folic 400 mcg/ngày ngay khi ngưng thuốc để chuẩn bị mang thai.",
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
      "hypertension"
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
    "source": "ADA Standards of Care in Diabetes (2025); ESC; KDIGO 2024; FDA SGLT2i Safety Guidance.",
    "relatedNutrients": [
      "water-electrolytes",
      "complex-carbs",
      "berberine"
    ],
    "relatedDiseases": [
      "t2dm",
      "heart-failure",
      "ckd",
      "uti"
    ],
    "relatedTips": [
      "first-aid-hypoglycemia",
      "hydration-habit",
      "pelvic-floor-urinary-hygiene"
    ]
  }
];
