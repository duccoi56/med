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
    ]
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
    ]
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
    "depletionRisk": "**Vitamin B12:** Dùng Metformin kéo dài trên 1–2 năm làm tăng rõ rệt nguy cơ thiếu Vitamin B12 (gây thiếu máu và tê bì bàn chân dễ nhầm với biến chứng thần kinh đái tháo đường). ADA 2024 khuyến cáo xét nghiệm Vitamin B12 định kỳ mỗi năm.",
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
    "relatedTips": []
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
    "depletionRisk": "Dùng liên tục >1–2 năm làm tăng nguy cơ thiếu **Magie** (FDA cảnh báo hạ magie máu), **Vitamin B12**, **Sắt** và giảm hấp thu **Canxi Carbonate** (tăng nhẹ nguy cơ loãng xương/gãy xương ở người lớn tuổi).",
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
    "relatedTips": []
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
      "Ngưng viên mọc tóc chứa **Biotin (Vitamin B7)** liều cao ít nhất 48–72 giờ trước ngày xét nghiệm TSH/FT4 vì Biotin làm sai lệch kết quả máy xét nghiệm.",
      "Tránh tự ý uống Ashwagandha hoặc tảo biển giàu I-ốt."
    ],
    "spacingRule": "Uống Levothyroxine với nước lọc tinh khiết lúc bụng đói buổi sáng, **cách bữa ăn sáng 30–60 phút** và **cách viên Sắt, Canxi, Magie, Kẽm, thuốc kháng axit và Psyllium tối thiểu 4 giờ**.",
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
    "relatedTips": []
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
      "KHÔNG tự ý uống viên bổ sung **Kali** hoặc dùng muối thay thế chứa Kali Clorua (KCl) khi đang dùng ACEi/ARB (đặc biệt nếu có kèm bệnh thận mạn hoặc đang dùng Spironolactone) — nguy cơ tăng Kali máu gây loạn nhịp tim nguy hiểm.",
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
    ]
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
      "Ciprofloxacin làm chậm chuyển hóa **Caffeine** (có thể gây hồi hộp, mất ngủ mạnh hơn nếu uống cà phê đậm)."
    ],
    "spacingRule": "Uống kháng sinh **trước ít nhất 2 giờ HOẶC sau ít nhất 4–6 giờ** so với Canxi, Sắt, Magie, Kẽm, Mangan, sữa/sữa chua và thuốc kháng axit dạ dày. Uống men vi sinh (như LGG) cách kháng sinh tối thiểu 2 giờ.",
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
    "relatedTips": []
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
      "**CẤM TUYỆT ĐỐI** khi nghi ngờ hoặc đang mắc **Sốt xuất huyết Dengue** (gây xuất huyết tiêu hóa nặng và toan máu).",
      "Tránh uống chung rượu bia (tăng mạnh nguy cơ xuất huyết dạ dày).",
      "Thận trọng khi phối hợp liều cao Omega-3, Vitamin E, Curcumin hoặc Gừng bổ sung (tăng nhẹ nguy cơ chảy máu niêm mạc)."
    ],
    "spacingRule": "Luôn uống NSAIDs NGAY SAU BỮA ĂN NO với nước lọc (trừ viên bao tan trong ruột theo hướng dẫn riêng), dùng liều thấp nhất có hiệu quả trong thời gian ngắn nhất.",
    "depletionRisk": "Dùng kéo dài gây mất máu vi thể đường tiêu hóa dẫn đến thiếu **Sắt** (thiếu máu thiếu sắt).",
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
    ]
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
    "spacingRule": "Uống lúc bụng đói buổi sáng với 1 ly đầy nước lọc thường (200–250 ml), **giữ tư thế đứng hoặc ngồi thẳng và không ăn/uống thuốc khác (đặc biệt Canxi/Magie) trong ít nhất 30–60 phút**.",
    "depletionRisk": "Bắt buộc đảm bảo đủ **Canxi** (vào bữa trưa/tối) và **Vitamin D3** nền thì thuốc mới xây dựng được mật độ xương hiệu quả và tránh hạ canxi máu.",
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
    "relatedTips": []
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
      "Với **Spironolactone** (lợi tiểu giữ kali): TRÁNH viên bổ sung Kali và muối thay thế KCl.",
      "Với **Thiazide** (lợi tiểu giữ canxi): tránh uống viên Canxi liều cao kéo dài không kiểm tra canxi máu; thận trọng ở người bệnh **Gout** vì Thiazide làm tăng axit uric máu."
    ],
    "spacingRule": "Thường uống vào buổi sáng (hoặc đầu giờ chiều nếu dùng 2 lần) để tránh tiểu đêm làm mất ngủ.",
    "depletionRisk": "Lợi tiểu quai (Furosemide) và Thiazide dùng kéo dài dễ gây hạ **Kali**, hạ **Magie** và tăng thải **Vitamin B1 (Thiamin)** (đặc biệt với Furosemide liều cao).",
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
    ]
  }
];
