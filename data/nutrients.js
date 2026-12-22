// 60 dưỡng chất & hoạt chất 4 tầng (Đa lượng, Vi lượng, Bổ trợ thực chứng, Bổ trợ bằng chứng yếu)
const NUTRIENT_TIERS = [
  "Tất cả",
  "Cần thiết (Đa lượng)",
  "Thiết yếu (Vi lượng)",
  "Bổ trợ (Thực chứng)",
  "Bổ trợ (Bằng chứng yếu)"
];

const NUTRIENT_GOALS = [
  "Tất cả mục tiêu",
  "Tim mạch",
  "Miễn dịch",
  "Giấc ngủ",
  "Xương khớp",
  "Tiêu hóa",
  "Năng lượng"
];

const NUTRIENTS = [
  {
    "id": "protein",
    "name": "Protein (Chất đạm)",
    "enName": "Dietary Protein",
    "tier": "Cần thiết (Đa lượng)",
    "goals": [
      "Xương khớp",
      "Năng lượng",
      "Miễn dịch"
    ],
    "evidenceGrade": "A",
    "role": "Cấu trúc nền tảng của cơ bắp, xương, da, enzyme, hormone và kháng thể miễn dịch; giúp duy trì khối cơ nạc và tăng cảm giác no lâu.",
    "rda": "Tối thiểu 0,8 g/kg cân nặng/ngày cho người ít vận động; 1,0–1,2 g/kg cho người trên 65 tuổi; 1,2–1,6 g/kg cho người tập luyện đều đặn (NIH / ISSN / Viện Dinh dưỡng).",
    "ul": "Chưa thiết lập UL cứng cho người thận khỏe mạnh; Nhu cầu dinh dưỡng khuyến nghị VN 2026 khuyến cáo KHÔNG duy trì khẩu phần >2,0 g/kg cân nặng/ngày kéo dài (giá trị tham chiếu ghi nhãn NRV: 50 g/ngày; người bệnh thận mạn giới hạn theo chỉ định bác sĩ).",
    "deficiency": "Teo cơ (sarcopenia), chậm lành vết thương, rụng tóc, phù nhẹ, suy giảm miễn dịch và mệt mỏi kéo dài.",
    "excessRisk": "Ăn quá nhiều đạm thịt đỏ chế biến sẵn làm tăng nguy cơ tim mạch và sỏi thận; đẩy nhanh suy giảm chức năng thận ở người đã có bệnh thận mạn (CKD).",
    "foods": [
      {
        "name": "Ức gà bỏ da (chín)",
        "amount": "~31 g / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Cá thu / cá hồi",
        "amount": "20–24 g / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Thịt bò nạc",
        "amount": "~26 g / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Trứng gà (1 quả ~50g)",
        "amount": "12,6 g / 100g",
        "state": "đã nấu chín",
        "serving": "1–2 quả trứng vừa (~50–100g)"
      },
      {
        "name": "Đậu phụ cứng",
        "amount": "10–12 g / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      }
    ],
    "absorption": "Phân bổ đều 20–35g đạm mỗi bữa ăn chính giúp tối ưu hóa tổng hợp đạm cơ (MPS) tốt hơn dồn toàn bộ vào bữa tối. Kết hợp ngũ cốc + các loại đậu tạo đủ acid amin thiết yếu cho người ăn chay.",
    "interactions": "Người suy thận mạn (eGFR <60) không tự ý tăng liều đạm hoặc dùng whey protein mà cần bác sĩ dinh dưỡng tính toán. Người dùng thuốc Levodopa (Parkinson) cần uống cách bữa ăn giàu đạm.",
    "whoNeeds": "Mọi người trưởng thành đều cần đủ đạm từ thực phẩm tự nhiên; bột đạm (whey/đạm thực vật) chỉ là giải pháp tiện lợi khi khẩu phần không đạt mục tiêu.",
    "source": "National Academies DRI (2005–2023); Viện Dinh dưỡng Quốc gia VN (2026); ISSN Position Stand (2017).",
    "relatedDiseases": ["osteoporosis","osteoarthritis","t2dm","low-back-pain","gerd","gout","ckd","hepatitis-b","tuberculosis","menopause","copd","rabies-pep","gestational-diabetes","hepatitis-c","community-pneumonia","cirrhosis-ald","frailty-sarcopenia-falls"],
    "relatedDrugs": []
  },
  {
    "id": "complex-carbs",
    "name": "Carbohydrate phức hợp",
    "enName": "Complex Carbohydrates",
    "tier": "Cần thiết (Đa lượng)",
    "goals": [
      "Năng lượng",
      "Tiêu hóa",
      "Tim mạch"
    ],
    "evidenceGrade": "A",
    "role": "Nguồn năng lượng chính và ổn định cho não bộ, hồng cầu và cơ bắp; giải phóng glucose từ từ giúp hạn chế đỉnh đường huyết đột ngột sau ăn.",
    "rda": "45–60% tổng năng lượng khẩu phần (tối thiểu 130 g/ngày cho chức năng não bộ; ưu tiên ≥50% từ ngũ cốc nguyên hạt, khoai củ và đậu đỗ).",
    "ul": "Đường tự do (đường thêm vào, nước ngọt) nên dưới 10% tổng năng lượng, lý tưởng dưới 5% (~25 g/ngày theo WHO).",
    "deficiency": "Hạ đường huyết nhẹ khi vận động cường độ cao, mệt mỏi, giảm hiệu suất tập luyện, táo bón nếu cắt bỏ hoàn toàn ngũ cốc nguyên hạt.",
    "excessRisk": "Thừa carbohydrate tinh chế (cơm trắng quá nhiều, bánh ngọt, trà sữa) làm tăng đề kháng insulin, tăng triglyceride, gan nhiễm mỡ và thừa cân.",
    "foods": [
      {
        "name": "Yến mạch cán dẹt (khô)",
        "amount": "~66 g / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Gạo lứt (nấu chín)",
        "amount": "~23 g / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 bát cơm / 1 củ vừa (~100–150g chín)"
      },
      {
        "name": "Khoai lang luộc",
        "amount": "~20 g / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 bát cơm / 1 củ vừa (~100–150g chín)"
      },
      {
        "name": "Đậu xanh / đậu đỏ chín",
        "amount": "19–25 g / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 bát cơm / 1 củ vừa (~100–150g chín)"
      }
    ],
    "absorption": "Ăn rau xanh và đạm trước tinh bột giúp làm chậm tốc độ làm rỗng dạ dày và giảm đỉnh đường huyết sau ăn 20–30%. Cơm nguội để mát rồi hâm nhẹ tăng hàm lượng tinh bột kháng.",
    "interactions": "Người đái tháo đường đang dùng insulin hoặc sulfonylurea cần giữ lượng tinh bột ổn định giữa các bữa để tránh hạ đường huyết.",
    "whoNeeds": "Mọi người trưởng thành, đặc biệt người vận động thể chất, cần thay thế một phần gạo trắng/đường tinh luyện bằng tinh bột nguyên cám.",
    "source": "WHO Guideline: Carbohydrate Intake (2023); Viện Dinh dưỡng Quốc gia VN (2026 — đường tự do <10% năng lượng, tối ưu <5%).",
    "relatedDiseases": ["t2dm","masld","acne","pcos","gestational-diabetes"],
    "relatedDrugs": []
  },
  {
    "id": "fiber",
    "name": "Chất xơ (Hòa tan & Không hòa tan)",
    "enName": "Soluble & Insoluble Fiber",
    "tier": "Cần thiết (Đa lượng)",
    "goals": [
      "Tiêu hóa",
      "Tim mạch",
      "Năng lượng"
    ],
    "evidenceGrade": "A",
    "role": "Chất xơ hòa tan tạo gel làm chậm hấp thu đường và gắn kết cholesterol thải ra ngoài; chất xơ không hòa tan tăng thể tích phân, thúc đẩy nhu động ruột và nuôi lợi khuẩn đại tràng tạo acid béo chuỗi ngắn (SCFA).",
    "rda": "Nam: 30–38 g/ngày; Nữ: 25 g/ngày (WHO khuyến nghị tối thiểu 25 g/ngày cho người lớn).",
    "ul": "Chưa có UL chính thức, nhưng tăng đột ngột >45–50 g/ngày mà uống ít nước dễ gây chướng bụng, đầy hơi hoặc giảm nhẹ hấp thu một số khoáng chất.",
    "deficiency": "Táo bón mạn tính, tăng nguy cơ bệnh trĩ, tăng LDL-cholesterol, đường huyết dao động mạnh và tăng nguy cơ ung thư đại trực tràng.",
    "excessRisk": "Đầy hơi, co thắt bụng, thậm chí tắc nghẽn phân nếu uống thực phẩm bổ sung chất xơ (như psyllium) mà không uống kèm đủ nước.",
    "foods": [
      {
        "name": "Hạt chia (khô)",
        "amount": "~34 g / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 nắm nhỏ (~25–30g)"
      },
      {
        "name": "Đậu đen / đậu đỏ (chín)",
        "amount": "7–8,5 g / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 bát cơm / 1 củ vừa (~100–150g chín)"
      },
      {
        "name": "Quả bơ",
        "amount": "~6,7 g / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 quả vừa (~100–150g)"
      },
      {
        "name": "Ổi tươi",
        "amount": "~5,4 g / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 quả vừa (~100–150g)"
      },
      {
        "name": "Rau mồng tơi / bông cải xanh",
        "amount": "2,6–3,3 g / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 bát con rau chín (~100g)"
      }
    ],
    "absorption": "Tăng lượng chất xơ từ từ trong 2–3 tuần và luôn uống đủ nước. Chất xơ hòa tan (yến mạch, hạt chia, psyllium, đậu) thân thiện hơn với người IBS so với cám lúa mì thô.",
    "interactions": "Viên/bột chất xơ hòa tan (psyllium) có thể làm giảm hấp thu một số thuốc uống cùng lúc (như levothyroxine, digoxin, thuốc hạ đường huyết) — nên uống cách thuốc ít nhất 2 giờ.",
    "whoNeeds": "Hầu hết người trưởng thành tại Việt Nam đang ăn thiếu chất xơ so với chuẩn 25g/ngày; ưu tiên tăng rau xanh, đậu đỗ và trái cây nguyên quả.",
    "source": "WHO Carbohydrate & Fiber Guideline (2023); AHA; NIH MedlinePlus.",
    "relatedDiseases": ["dyslipidemia","t2dm","hypertension","masld","ibs","gerd","pcos","bph","hepatitis-b","varicose-veins","hemorrhoids","gestational-diabetes","colorectal-cancer","gallstones","gastric-cancer","chronic-constipation","coronary-artery-disease","stroke-tia","parkinsons-disease"],
    "relatedDrugs": []
  },
  {
    "id": "unsaturated-fat",
    "name": "Chất béo không bão hòa (MUFA/PUFA)",
    "enName": "Unsaturated Fatty Acids",
    "tier": "Cần thiết (Đa lượng)",
    "goals": [
      "Tim mạch",
      "Năng lượng"
    ],
    "evidenceGrade": "A",
    "role": "Cấu tạo màng tế bào, tổng hợp hormone steroid, giúp hấp thu vitamin tan trong dầu (A, D, E, K) và cải thiện chỉ số lipid máu khi thay thế chất béo bão hòa.",
    "rda": "Tổng chất béo 20–30% năng lượng khẩu phần; chất béo bão hòa <10% năng lượng, chất béo chuyển hóa công nghiệp <1% (WHO).",
    "ul": "Không vượt quá tổng nhu cầu năng lượng ngày để tránh dư thừa calo và tăng cân.",
    "deficiency": "Khô da, rụng tóc, rối loạn kinh nguyệt, kém hấp thu vitamin tan trong dầu (A, D, E, K).",
    "excessRisk": "Dư thừa năng lượng gây tăng cân (mỗi 1 g chất béo cung cấp 9 kcal); đun dầu không bão hòa đa quá điểm khói nhiều lần tạo hợp chất oxy hóa có hại.",
    "foods": [
      {
        "name": "Dầu ô-liu nguyên chất",
        "amount": "~73 g MUFA / 100g",
        "state": "dạng uống / chế biến sẵn",
        "serving": "1 thìa canh (~15 mL)"
      },
      {
        "name": "Hạt lạc (đậu phộng) / mè",
        "amount": "38–40 g / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 nắm nhỏ (~25–30g)"
      },
      {
        "name": "Quả bơ",
        "amount": "~12 g / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 quả vừa (~100–150g)"
      },
      {
        "name": "Cá thu / cá basa",
        "amount": "8–14 g / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      }
    ],
    "absorption": "Dùng dầu ô-liu, dầu mè cho món trộn hoặc xào lửa vừa; kết hợp một lượng nhỏ chất béo lành mạnh trong bữa ăn có rau củ giúp tăng hấp thu beta-carotene và Vitamin D, K.",
    "interactions": "Người đang dùng thuốc ức chế hấp thu mỡ (orlistat) có thể giảm hấp thu vitamin tan trong dầu và cần tư vấn bác sĩ.",
    "whoNeeds": "Tất cả mọi người, đặc biệt người rối loạn mỡ máu hoặc gan nhiễm mỡ cần chuyển từ mỡ động vật/đồ chiên công nghiệp sang dầu thực vật lành mạnh, hạt và cá.",
    "source": "WHO Fat Intake Guidelines (2023); Viện Dinh dưỡng Quốc gia VN (2026 — cholesterol <300 mg/ngày hoặc <200 mg/ngày nếu nguy cơ tim mạch, trans fat 0–1%); AHA (2023).",
    "relatedDiseases": ["dyslipidemia","masld","hypertension","gallstones","coronary-artery-disease"],
    "relatedDrugs": []
  },
  {
    "id": "water-electrolytes",
    "name": "Nước & Điện giải (Na, K, Cl)",
    "enName": "Water & Electrolytes",
    "tier": "Cần thiết (Đa lượng)",
    "goals": [
      "Năng lượng",
      "Tiêu hóa",
      "Tim mạch"
    ],
    "evidenceGrade": "A",
    "role": "Duy trì thể tích tuần hoàn, điều hòa thân nhiệt, dẫn truyền xung thần kinh, co cơ, vận chuyển dưỡng chất và đào thải chất chuyển hóa qua thận.",
    "rda": "Ước tính 30–35 mL/kg cân nặng/ngày từ nước uống và canh/trái cây (AI tổng nước NAM: ~3,7 L/ngày; NỮ: ~2,7 L/ngày bao gồm ~20% từ thực phẩm; NASEM).",
    "ul": "Natri: <2.000 mg/ngày (<5 g muối ăn; WHO). Không uống quá 1–1,2 lít nước lọc/giờ liên tục để tránh hạ natri máu pha loãng.",
    "deficiency": "Khô miệng, nước tiểu vàng đậm, đau đầu, giảm tập trung, táo bón, tăng nguy cơ sỏi thận và cơn gout cấp.",
    "excessRisk": "Hạ natri máu cấp (ngộ độc nước) nếu uống quá nhiều nước lọc khi đổ mồ hôi nặng mà không bù điện giải; phù ở người suy tim/suy thận.",
    "foods": [
      {
        "name": "Nước lọc / trà nhạt",
        "amount": "100 g nước / 100 mL",
        "state": "dạng uống / chế biến sẵn",
        "serving": "1 nắm nhỏ (~25–30g)"
      },
      {
        "name": "Nước dừa tươi tự nhiên",
        "amount": "~250 mg Kali / 100 mL",
        "state": "dạng uống / chế biến sẵn",
        "serving": "Khẩu phần tham chiếu ~100g"
      },
      {
        "name": "Dưa hấu / dưa chuột",
        "amount": "92–95 g nước / 100g",
        "state": "dạng uống / chế biến sẵn",
        "serving": "Khẩu phần tham chiếu ~100g"
      },
      {
        "name": "Canh rau nấu nhạt",
        "amount": "85–92 g nước / 100 mL",
        "state": "dạng uống / chế biến sẵn",
        "serving": "1 nắm nhỏ (~25–30g)"
      }
    ],
    "absorption": "Uống rải đều trong ngày theo màu nước tiểu (vàng nhạt như màu rơm là đủ nước). Khi tiêu chảy, sốt cao hoặc tập cường độ cao >60 phút trời nóng, bù dung dịch Oresol pha đúng tỷ lệ chuẩn.",
    "interactions": "Người suy tim sung huyết, suy thận mạn giai đoạn nặng hoặc xơ gan cổ trướng phải tuân thủ giới hạn dịch do bác sĩ chỉ định.",
    "whoNeeds": "Mọi người đều cần duy trì đủ nước; chỉ cần bù gói điện giải khi mất mồ hôi nhiều, sốt hoặc tiêu chảy — không cần uống nước điện giải nhiều đường hằng ngày khi ngồi điều hòa.",
    "source": "National Academies DRI for Water (2005–2023); WHO Sodium Guideline (2023); CDC (2024).",
    "relatedDiseases": ["gout","migraine","influenza","ibs","kidney-stones","uti","ckd","bph","dengue","varicose-veins","hemorrhoids","hand-foot-mouth","bronchiolitis-rsv","pediatric-diarrhea","febrile-seizure","rhinosinusitis","strep-pharyngitis","dry-eye-disease","community-pneumonia","chronic-constipation","acute-bronchitis","acute-gastroenteritis","croup-laryngotracheitis","hyperemesis-gravidarum","lactation-mastitis","parkinsons-disease"],
    "relatedDrugs": [
      "drug-acei-arb",
      "drug-diuretics"
    ]
  },
  {
    "id": "vitamin-a",
    "name": "Vitamin A",
    "enName": "Vitamin A (Retinol & Beta-carotene)",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Miễn dịch"
    ],
    "evidenceGrade": "A",
    "role": "Thiết yếu cho thị lực trong điều kiện thiếu sáng (tổng hợp rhodopsin), duy trì toàn vẹn biểu mô da – niêm mạc hô hấp/tiêu hóa và điều hòa miễn dịch.",
    "rda": "Nam: 900 mcg RAE/ngày; Nữ: 700 mcg RAE/ngày (NIH ODS).",
    "ul": "3.000 mcg RAE/ngày (chỉ áp dụng cho Vitamin A dạng tạo sẵn/retinol từ động vật hoặc viên uống; beta-carotene thực vật không gây ngộ độc gan).",
    "deficiency": "Quáng gà (nhìn kém lúc chạng vạng), khô giác mạc, da khô sần và tăng nguy cơ nhiễm khuẩn đường hô hấp.",
    "excessRisk": "Thừa retinol kéo dài gây tổn thương gan, đau đầu, rụng tóc, loãng xương và dị tật thai nhi nếu dùng liều cao khi mang thai.",
    "foods": [
      {
        "name": "Gan gà / gan lợn (nấu chín)",
        "amount": "3.000–6.000 mcg RAE / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Khoai lang ruột cam",
        "amount": "~960 mcg RAE / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 quả vừa (~100–150g)"
      },
      {
        "name": "Cà rốt tươi",
        "amount": "~835 mcg RAE / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "Khẩu phần tham chiếu ~100g"
      },
      {
        "name": "Rau ngót / rau muống",
        "amount": "330–450 mcg RAE / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 bát con rau chín (~100g)"
      }
    ],
    "absorption": "Tan trong chất béo: nấu cà rốt, bí đỏ, gấc, rau ngót với một chút dầu thực vật giúp tăng hấp thu beta-carotene rõ rệt.",
    "interactions": "Không tự ý uống bổ sung Vitamin A liều cao khi đang dùng thuốc trị mụn nhóm retinoid đường uống (isotretinoin) hoặc đang mang thai.",
    "whoNeeds": "Người trưởng thành khỏe mạnh dễ đạt đủ từ thực phẩm; không nên uống viên retinol liều cao không có chỉ định. Phụ nữ mang thai cần tránh ăn gan động vật thường xuyên.",
    "source": "NIH Office of Dietary Supplements (Vitamin A Fact Sheet, 2024); Viện Dinh dưỡng Quốc gia VN (2026).",
    "relatedDiseases": ["acne","conjunctivitis","cataract","dry-eye-disease","glaucoma","measles","pediatric-myopia"],
    "relatedDrugs": []
  },
  {
    "id": "vitamin-b1",
    "name": "Vitamin B1 (Thiamin)",
    "enName": "Thiamin (Vitamin B1)",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Năng lượng"
    ],
    "evidenceGrade": "A",
    "role": "Coenzyme cốt lõi trong chu trình chuyển hóa glucose thành năng lượng ATP và hỗ trợ dẫn truyền xung động thần kinh ngoại biên.",
    "rda": "Nam: 1,2 mg/ngày; Nữ: 1,1 mg/ngày (NIH ODS).",
    "ul": "Chưa thiết lập UL (lượng dư thừa được thải trừ nhanh qua nước tiểu ở người thận bình thường).",
    "deficiency": "Mệt mỏi, tê bì đầu chi (viêm dây thần kinh ngoại biên), yếu cơ; thiếu nặng gây bệnh tê phù (Beriberi) hoặc bệnh não Wernicke ở người nghiện rượu.",
    "excessRisk": "Rất hiếm gặp độc tính qua đường uống.",
    "foods": [
      {
        "name": "Thịt lợn nạc (chín)",
        "amount": "0,7–0,9 mg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Hạt hướng dương / đậu phộng",
        "amount": "0,6–1,4 mg / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 nắm nhỏ (~25–30g)"
      },
      {
        "name": "Đậu đen / đậu xanh (khô)",
        "amount": "0,5–0,6 mg / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 bát cơm / 1 củ vừa (~100–150g chín)"
      },
      {
        "name": "Gạo lứt nấu chín",
        "amount": "~0,18 mg / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 bát cơm / 1 củ vừa (~100–150g chín)"
      }
    ],
    "absorption": "Vitamin B1 nhạy cảm với nhiệt và dễ mất khi vo gạo quá kỹ hoặc nấu quá nhừ; ưu tiên gạo xát dối/gạo lứt và giữ nước luộc rau/thịt khi phù hợp.",
    "interactions": "Uống nhiều rượu bia cản trở mạnh hấp thu B1 ở ruột; thuốc lợi tiểu quai (furosemide) dùng kéo dài làm tăng thải B1 qua nước tiểu.",
    "whoNeeds": "Người uống rượu bia thường xuyên, người dùng lợi tiểu liều cao, người lớn tuổi ăn uống kém hoặc người ăn chủ yếu gạo xát trắng tinh cần chú ý.",
    "source": "NIH Office of Dietary Supplements (Thiamin Fact Sheet, 2023); Viện Dinh dưỡng Quốc gia VN (2026).",
    "relatedDiseases": ["t2dm","cirrhosis-ald","hyperemesis-gravidarum"],
    "relatedDrugs": [
      "drug-diuretics"
    ]
  },
  {
    "id": "vitamin-b6",
    "name": "Vitamin B6 (Pyridoxine)",
    "enName": "Vitamin B6",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Năng lượng",
      "Giấc ngủ",
      "Miễn dịch"
    ],
    "evidenceGrade": "A",
    "role": "Tham gia hơn 100 phản ứng enzyme chuyển hóa acid amin, tổng hợp chất dẫn truyền thần kinh (serotonin, dopamine, GABA) và tạo hemoglobin.",
    "rda": "19–50 tuổi: 1,3 mg/ngày; Từ 51 tuổi: Nam 1,7 mg/ngày, Nữ 1,5 mg/ngày (NIH ODS).",
    "ul": "100 mg/ngày ở người lớn (NIH ODS; cơ quan an toàn thực phẩm châu Âu EFSA thậm chí khuyến cáo thấp hơn ở mức 12 mg/ngày cho bổ sung dài ngày).",
    "deficiency": "Viêm khóe miệng, nứt môi, thiếu máu hồng cầu nhỏ, dễ cáu gắt, trầm uất và tê bì tay chân.",
    "excessRisk": "Uống bổ sung liều cao kéo dài (thường ≥100 mg/ngày, thậm chí thấp hơn ở một số người nhạy cảm) có thể gây tổn thương thần kinh cảm giác ngoại biên (tê bì, mất thăng bằng).",
    "foods": [
      {
        "name": "Cá ngừ / cá hồi",
        "amount": "0,6–0,9 mg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Ức gà chín",
        "amount": "~0,6 mg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Chuối chín",
        "amount": "~0,37 mg / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 quả vừa (~100–150g)"
      },
      {
        "name": "Khoai tây / đậu gà chín",
        "amount": "0,3–0,5 mg / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      }
    ],
    "absorption": "Hấp thu tốt từ nguồn động vật và thực vật; tránh cộng dồn nhiều loại viên uống tăng lực/B-complex cùng chứa liều B6 cao.",
    "interactions": "Thuốc chống lao isoniazid làm tăng nguy cơ thiếu B6 (bác sĩ thường kê kèm B6 dự phòng); B6 liều cao làm giảm tác dụng Levodopa đơn độc.",
    "whoNeeds": "Đa số đạt đủ qua thực phẩm; kiểm tra kỹ nhãn viên uống tổng hợp để không vô tình nạp quá liều B6.",
    "source": "NIH Office of Dietary Supplements (Vitamin B6 Fact Sheet, 2023); Viện Dinh dưỡng Quốc gia VN (2026).",
    "relatedDiseases": ["gad","iron-deficiency-anemia","tuberculosis","hyperemesis-gravidarum"],
    "relatedDrugs": []
  },
  {
    "id": "vitamin-b9",
    "name": "Vitamin B9 (Folate / Acid Folic)",
    "enName": "Folate (Vitamin B9)",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Năng lượng",
      "Tim mạch"
    ],
    "evidenceGrade": "A",
    "role": "Thiết yếu cho tổng hợp DNA/RNA, phân chia tế bào, tạo hồng cầu bình thường và ngăn ngừa dị tật ống thần kinh ở thai nhi trong những tuần đầu thai kỳ.",
    "rda": "Người lớn: 400 mcg DFE/ngày; Phụ nữ mang thai: 600 mcg DFE/ngày (NIH ODS).",
    "ul": "1.000 mcg/ngày (chỉ tính acid folic tổng hợp từ viên uống/thực phẩm tăng cường; folate tự nhiên trong rau xanh không bị giới hạn UL).",
    "deficiency": "Thiếu máu hồng cầu khổng lồ (mệt mỏi, nhợt nhạt), viêm lưỡi, tăng homocysteine máu và nguy cơ dị tật ống thần kinh ở thai nhi.",
    "excessRisk": "Bổ sung acid folic tổng hợp >1.000 mcg/ngày có thể che lấp triệu chứng huyết học của thiếu Vitamin B12 trong khi tổn thương thần kinh vẫn âm thầm tiến triển.",
    "foods": [
      {
        "name": "Gan bò / gan gà chín",
        "amount": "250–560 mcg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Đậu lăng / đậu đen chín",
        "amount": "150–180 mcg / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 bát cơm / 1 củ vừa (~100–150g chín)"
      },
      {
        "name": "Rau bina (cải bó xôi) / măng tây",
        "amount": "140–190 mcg / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 bát con rau chín (~100g)"
      },
      {
        "name": "Bông cải xanh / rau muống",
        "amount": "60–108 mcg / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 bát con rau chín (~100g)"
      }
    ],
    "absorption": "Folate tự nhiên dễ bị phân hủy khi luộc quá kỹ; nên hấp hoặc xào nhanh rau xanh. Phụ nữ dự định mang thai nên uống 400 mcg acid folic mỗi ngày ít nhất 1 tháng trước thụ thai.",
    "interactions": "Methotrexate (thuốc điều trị viêm khớp dạng thấp/ung thư) đối kháng folate; thuốc chống động kinh (phenytoin, valproate) làm giảm nồng độ folate máu.",
    "whoNeeds": "Bắt buộc đặc biệt với phụ nữ độ tuổi sinh sản có kế hoạch mang thai (Mức A — WHO/CDC) và người ăn ít rau xanh.",
    "source": "NIH Office of Dietary Supplements (Folate Fact Sheet, 2024); WHO (2023); Viện Dinh dưỡng Quốc gia VN (2026).",
    "relatedDiseases": ["iron-deficiency-anemia","dementia","depression","gestational-diabetes","psoriasis","cervical-cancer","thalassemia","rheumatoid-arthritis","stroke-tia","cirrhosis-ald","hyperemesis-gravidarum","pregnancy-thyroid-disorders"],
    "relatedDrugs": [
      "drug-metformin"
    ]
  },
  {
    "id": "vitamin-b12",
    "name": "Vitamin B12 (Cobalamin)",
    "enName": "Vitamin B12",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Năng lượng"
    ],
    "evidenceGrade": "A",
    "role": "Duy trì bao myelin bảo vệ dây thần kinh, hỗ trợ chức năng nhận thức, tổng hợp DNA và sản xuất hồng cầu.",
    "rda": "Người lớn: 2,4 mcg/ngày; Phụ nữ mang thai: 2,6 mcg/ngày; Cho con bú: 2,8 mcg/ngày (NIH ODS).",
    "ul": "Chưa thiết lập UL vì khả năng dung nạp cao và chưa ghi nhận độc tính rõ ràng ở người khỏe mạnh.",
    "deficiency": "Mệt mỏi, thiếu máu hồng cầu to, tê bì như kim châm ở bàn tay/bàn chân, giảm trí nhớ, mất thăng bằng — nếu kéo dài có thể gây tổn thương thần kinh không hồi phục.",
    "excessRisk": "Liều tiêm/uống cực cao hiếm khi gây bùng phát mụn trứng cá nhẹ ở một số người nhạy cảm.",
    "foods": [
      {
        "name": "Ngao / sò / hàu (chín)",
        "amount": "16–80 mcg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Gan bò / gan gà",
        "amount": "16–70 mcg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Cá thu / cá hồi",
        "amount": "4–12 mcg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Trứng gà / sữa tươi",
        "amount": "0,5–1,1 mcg / 100g",
        "state": "dạng uống / chế biến sẵn",
        "serving": "1–2 quả trứng vừa (~50–100g)"
      }
    ],
    "absorption": "Cần acid dạ dày và yếu tố nội tại (intrinsic factor) để hấp thu. Người trên 50 tuổi giảm acid dạ dày hấp thu B12 dạng tự do trong viên uống tốt hơn B12 gắn đạm trong thịt.",
    "interactions": "Thuốc điều trị đái tháo đường Metformin và thuốc giảm acid dạ dày nhóm PPI (omeprazole, esomeprazole) dùng kéo dài trên 1–2 năm làm tăng nguy cơ thiếu B12.",
    "whoNeeds": "Người ăn chay trường (bắt buộc bổ sung), người trên 50 tuổi, người dùng Metformin hoặc PPI kéo dài và người từng phẫu thuật cắt dạ dày.",
    "source": "NIH Office of Dietary Supplements (Vitamin B12 Fact Sheet, 2024); ADA Standards of Care in Diabetes (2026).",
    "relatedDiseases": ["t2dm","gerd","hpylori","iron-deficiency-anemia","herpes-zoster","dementia","depression","stroke-tia","lumbar-disc-herniation","geriatric-polypharmacy","parkinsons-disease"],
    "relatedDrugs": [
      "drug-metformin",
      "drug-ppi"
    ]
  },
  {
    "id": "vitamin-c",
    "name": "Vitamin C (Acid Ascorbic)",
    "enName": "Vitamin C",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Miễn dịch",
      "Xương khớp"
    ],
    "evidenceGrade": "A",
    "role": "Chất chống oxy hóa tan trong nước, đồng yếu tố bắt buộc để tổng hợp collagen (da, mạch máu, sụn khớp), hỗ trợ bạch cầu miễn dịch và tăng hấp thu sắt từ thực vật.",
    "rda": "Nam: 90 mg/ngày; Nữ: 75 mg/ngày (người hút thuốc lá cần cộng thêm 35 mg/ngày; NIH ODS).",
    "ul": "2.000 mg/ngày ở người lớn (NIH ODS).",
    "deficiency": "Chảy máu chân răng, dễ bầm tím, chậm lành vết thương, mệt mỏi; thiếu nặng gây bệnh Scorbut (Scurvy).",
    "excessRisk": "Uống >2.000 mg/ngày thường gây đau quặn bụng, tiêu chảy thẩm thấu, buồn nôn và có thể tăng nhẹ nguy cơ sỏi thận canxi oxalat ở nam giới có tiền sử sỏi.",
    "foods": [
      {
        "name": "Ổi tươi (đặc sản VN)",
        "amount": "~228 mg / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 quả vừa (~100–150g)"
      },
      {
        "name": "Ớt chuông đỏ",
        "amount": "~128 mg / 100g",
        "state": "thực phẩm thông dụng",
        "serving": "Khẩu phần tham chiếu ~100g"
      },
      {
        "name": "Bông cải xanh / rau ngót",
        "amount": "89–185 mg / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 bát con rau chín (~100g)"
      },
      {
        "name": "Cam / bưởi / đu đủ chín",
        "amount": "50–61 mg / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 quả vừa (~100–150g)"
      }
    ],
    "absorption": "Ăn tươi hoặc hấp nhanh vì Vitamin C bị phá hủy bởi nhiệt độ cao. Uống viên C liều lớn (>500 mg/lần) giảm tỷ lệ hấp thu xuống dưới 50% và thải qua nước tiểu.",
    "interactions": "Tăng mạnh hấp thu sắt (tốt cho thiếu máu thiếu sắt, nhưng cần tránh liều cao ở người bệnh thừa sắt hemochromatosis).",
    "whoNeeds": "Rất dễ đạt 100% nhu cầu chỉ với 1 quả ổi hoặc 1 quả cam mỗi ngày; không cần uống viên sủi 1.000 mg mỗi ngày thường xuyên. Lưu ý: uống C dự phòng không ngăn được cảm lạnh thông thường ở dân số chung nhưng rút ngắn nhẹ ~8% thời gian bệnh (Cochrane).",
    "source": "NIH ODS (Vitamin C Fact Sheet, 2024); Cochrane Review on Vitamin C for Common Cold (2013); Viện Dinh dưỡng Quốc gia VN (2026).",
    "relatedDiseases": ["iron-deficiency-anemia","gout","influenza","hpylori","allergic-rhinitis","asthma","kidney-stones","uti","dengue","cataract","copd","hand-foot-mouth","rabies-pep","urticaria","rhinosinusitis","periodontitis","chickenpox","gallstones","gastric-cancer","uterine-fibroids","acute-bronchitis","amd-macular","lactation-mastitis"],
    "relatedDrugs": []
  },
  {
    "id": "vitamin-d3",
    "name": "Vitamin D3 (Cholecalciferol)",
    "enName": "Vitamin D3",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Xương khớp",
      "Miễn dịch",
      "Giấc ngủ"
    ],
    "evidenceGrade": "A",
    "role": "Điều hòa hấp thu Canxi và Photpho tại ruột để khoáng hóa xương, hỗ trợ chức năng cơ bắp và điều biến đáp ứng miễn dịch bẩm sinh lẫn thích nghi.",
    "rda": "NIH ODS (2024): 19–70 tuổi 15 mcg (600 IU)/ngày; ≥71 tuổi 20 mcg (800 IU)/ngày. Viện Dinh dưỡng VN / BYT (2016): <50 tuổi 600 IU/ngày; từ ≥50 tuổi và thai phụ 800 IU/ngày (nâng mốc sớm hơn NIH).",
    "ul": "100 mcg (4.000 IU)/ngày cho người lớn nếu không có theo dõi xét nghiệm máu của bác sĩ (NIH ODS).",
    "deficiency": "Nhuyễn xương, loãng xương, đau nhức xương khớp mơ hồ, yếu cơ gần gốc chi và tăng nguy cơ té ngã ở người lớn tuổi.",
    "excessRisk": "Ngộ độc Vitamin D (hầu như chỉ do uống thực phẩm bổ sung liều rất cao kéo dài) gây tăng canxi máu, buồn nôn, vôi hóa mạch máu và tổn thương thận.",
    "foods": [
      {
        "name": "Cá hồi / cá thu tự nhiên",
        "amount": "10–15 mcg (400–600 IU) / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Cá trích / cá mòi đóng hộp",
        "amount": "4–5 mcg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Lòng đỏ trứng gà (1 quả)",
        "amount": "~1 mcg (40 IU)",
        "state": "đã nấu chín",
        "serving": "1–2 quả trứng vừa (~50–100g)"
      },
      {
        "name": "Nấm phơi nắng UV / sữa tăng cường",
        "amount": "2–10 mcg / 100g",
        "state": "dạng uống / chế biến sẵn",
        "serving": "1 ly (~200–250 mL)"
      }
    ],
    "absorption": "Tan trong chất béo — uống D3 ngay sau bữa ăn có dầu mỡ lành mạnh tăng hấp thu ~30–50%. Da tự tổng hợp D3 khi tiếp xúc tia UVB ánh nắng mặt trời, song kem chống nắng và làm việc văn phòng khiến tỷ lệ thiếu hụt rất cao ngay cả ở Việt Nam.",
    "interactions": "Thuốc corticoid đường uống, orlistat và thuốc chống động kinh có thể làm giảm nồng độ 25(OH)D trong máu.",
    "whoNeeds": "Người làm việc trong nhà ít tiếp xúc nắng, người lớn tuổi, phụ nữ mang thai, người loãng xương. Nên xét nghiệm 25(OH)D huyết thanh trước khi uống liều cao >2.000 IU/ngày.",
    "source": "NIH Office of Dietary Supplements (Vitamin D Fact Sheet); Endocrine Society 2024.",
    "relatedDiseases": ["osteoporosis","osteoarthritis","asthma","allergic-rhinitis","influenza","low-back-pain","insomnia","hypothyroidism","hyperthyroidism","pcos","ckd","hepatitis-b","tuberculosis","herpes-zoster","menopause","dementia","copd","depression","bronchiolitis-rsv","acute-otitis-media","gestational-diabetes","preeclampsia","atopic-dermatitis","urticaria","psoriasis","rhinosinusitis","periodontitis","hepatitis-c","liver-cancer","lung-cancer","breast-cancer","colorectal-cancer","postpartum-depression","neonatal-jaundice","bppv-vertigo","cervical-spondylosis","rheumatoid-arthritis","uterine-fibroids","community-pneumonia","lumbar-disc-herniation","endometriosis","pediatric-myopia","pediatric-rickets-vitd","autism-spectrum-disorder","frailty-sarcopenia-falls","geriatric-polypharmacy","parkinsons-disease"],
    "relatedDrugs": [
      "drug-bisphosphonate"
    ]
  },
  {
    "id": "vitamin-e",
    "name": "Vitamin E (Alpha-tocopherol)",
    "enName": "Vitamin E",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Miễn dịch",
      "Tim mạch"
    ],
    "evidenceGrade": "A",
    "role": "Chất chống oxy hóa tan trong lipid chủ lực giúp bảo vệ màng tế bào và acid béo không bão hòa khỏi quá trình peroxy hóa gốc tự do.",
    "rda": "Người lớn (nam & nữ): 15 mg (22,4 IU dạng tự nhiên)/ngày (NIH ODS).",
    "ul": "1.000 mg/ngày (chỉ áp dụng cho dạng viên bổ sung; NIH ODS).",
    "deficiency": "Hiếm gặp ở người khỏe mạnh; chỉ xảy ra ở bệnh lý kém hấp thu mỡ mạn tính, gây yếu cơ, mất phối hợp vận động và tổn thương thần kinh.",
    "excessRisk": "Bổ sung liều cao (≥400 IU/ngày kéo dài) có thể làm tăng nguy cơ xuất huyết (đột quỵ xuất huyết) và không giúp phòng bệnh tim mạch hay ung thư như lầm tưởng cũ.",
    "foods": [
      {
        "name": "Hạt hướng dương rang",
        "amount": "~35 mg / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 nắm nhỏ (~25–30g)"
      },
      {
        "name": "Hạnh nhân",
        "amount": "~25 mg / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 nắm nhỏ (~25–30g)"
      },
      {
        "name": "Dầu lạc / dầu hướng dương",
        "amount": "15–41 mg / 100g",
        "state": "dạng uống / chế biến sẵn",
        "serving": "1 thìa canh (~15 mL)"
      },
      {
        "name": "Quả bơ / rau bina",
        "amount": "2,0–2,1 mg / 100g",
        "state": "bơ ăn tươi; rau bina luộc/xào nhẹ",
        "serving": "1/2 quả bơ (~100g) hoặc 1 đĩa rau chín (~100g)"
      }
    ],
    "absorption": "Tan trong chất béo, hấp thu tốt nhất khi ăn kèm bữa chính có dầu thực vật hoặc trực tiếp từ các loại hạt nguyên vị.",
    "interactions": "Tăng nguy cơ chảy máu khi dùng chung thuốc chống đông (Warfarin, DOAC) hoặc thuốc kháng kết tập tiểu cầu (Aspirin, Clopidogrel).",
    "whoNeeds": "Dễ đạt đủ từ dầu thực vật và hạt tự nhiên; không khuyến nghị uống viên Vitamin E 400 IU hằng ngày cho người khỏe mạnh (USPSTF khuyến cáo chống lại).",
    "source": "NIH Office of Dietary Supplements (Vitamin E Fact Sheet, 2024); USPSTF (2022).",
    "relatedDiseases": ["masld","cataract","amd-macular"],
    "relatedDrugs": [
      "drug-warfarin",
      "drug-nsaids"
    ]
  },
  {
    "id": "vitamin-k2",
    "name": "Vitamin K (K1 & K2)",
    "enName": "Vitamin K (Phylloquinone & Menaquinone)",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Xương khớp",
      "Tim mạch"
    ],
    "evidenceGrade": "B",
    "role": "Bắt buộc để gan tổng hợp các yếu tố đông máu (K1) và hoạt hóa protein osteocalcin gắn canxi vào mô xương, đồng thời ức chế lắng đọng canxi tại thành mạch (K2).",
    "rda": "Lượng ăn vào đầy đủ (AI): Nam 120 mcg/ngày; Nữ 90 mcg/ngày (NIH ODS).",
    "ul": "Chưa thiết lập UL (độc tính từ thực phẩm và dạng K1/K2 tự nhiên cực hiếm).",
    "deficiency": "Dễ bầm tím, chảy máu chân răng, thời gian đông máu kéo dài và giảm mật độ khoáng xương theo thời gian.",
    "excessRisk": "Gần như không có độc tính ở người bình thường, nhưng biến động đột ngột lượng Vitamin K gây nguy hiểm cho người dùng thuốc chống đông kháng Vitamin K.",
    "foods": [
      {
        "name": "Rau cải xoăn / cải bó xôi / rau ngót",
        "amount": "300–500 mcg K1 / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 bát con rau chín (~100g)"
      },
      {
        "name": "Đậu nành lên men (Natto)",
        "amount": "~900 mcg K2 (MK-7) / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 bát cơm / 1 củ vừa (~100–150g chín)"
      },
      {
        "name": "Lòng đỏ trứng gà / phô mai cứng",
        "amount": "30–75 mcg K2 / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1–2 quả trứng vừa (~50–100g)"
      },
      {
        "name": "Bông cải xanh / cải thìa",
        "amount": "100–140 mcg K1 / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 bát con rau chín (~100g)"
      }
    ],
    "absorption": "Tan trong chất béo — ăn rau lá xanh đậm xào/trộn dầu thực vật giúp tăng khả năng hấp thu K1.",
    "interactions": "Tương tác trực tiếp với thuốc chống đông Warfarin (Sintrom/Coumadin): người đang dùng thuốc này phải giữ lượng rau xanh ổn định mỗi ngày và tuyệt đối không tự ý uống viên K2.",
    "whoNeeds": "Đa số nhận đủ K1 từ rau lá xanh; bằng chứng về viên bổ sung K2 (MK-7) hỗ trợ giảm gãy xương còn ở mức B và cần thêm thử nghiệm lâm sàng quy mô lớn.",
    "source": "NIH Office of Dietary Supplements (Vitamin K Fact Sheet, 2024); Viện Dinh dưỡng Quốc gia VN (2026).",
    "relatedDiseases": [
      "osteoporosis",
      "atrial-fibrillation"
    ],
    "relatedDrugs": [
      "drug-warfarin"
    ]
  },
  {
    "id": "iron",
    "name": "Sắt (Iron)",
    "enName": "Iron",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Năng lượng",
      "Miễn dịch"
    ],
    "evidenceGrade": "A",
    "role": "Thành phần trung tâm của hemoglobin vận chuyển oxy trong máu, myoglobin dự trữ oxy trong cơ và nhiều enzyme chuyển hóa năng lượng tế bào.",
    "rda": "NIH ODS (2024): Nam & Nữ ≥51t: 8 mg/ngày; Nữ 19–50t: 18 mg/ngày; Thai phụ: 27 mg/ngày. Viện Dinh dưỡng VN / BYT (2016, khẩu phần hấp thu trung bình 10%): Nam trưởng thành ~11,9 mg; Nữ 19–49t ~26,1–39,2 mg/ngày tùy sinh khả dụng (10–15%); thai phụ cần bổ sung viên sắt theo hướng dẫn sản khoa.",
    "ul": "45 mg/ngày sắt nguyên tố ở người lớn (NIH ODS).",
    "deficiency": "Thiếu máu thiếu sắt: mệt mỏi, chóng mặt, da niêm nhợt, rụng tóc, khó tập trung và giảm sức bền vận động.",
    "excessRisk": "Uống thừa sắt khi không thiếu gây táo bón, đau dạ dày, buồn nôn; tích tụ sắt mạn tính gây tổn thương gan, tim và tụy. Quá liều cấp rất nguy hiểm ở trẻ nhỏ.",
    "foods": [
      {
        "name": "Ngao / sò huyết / hàu",
        "amount": "7–14 mg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Gan lợn / gan gà",
        "amount": "9–12 mg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Thịt bò nạc",
        "amount": "~2,6 mg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Đậu phụ / rau dền đỏ / mè đen",
        "amount": "2,5–5,0 mg (sắt non-heme) / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      }
    ],
    "absorption": "Sắt heme (thịt, cá, hải sản) hấp thu 15–35%; sắt non-heme (rau, đậu) chỉ hấp thu 2–10%. Ăn kèm nguồn Vitamin C (ổi, cam, chanh) tăng hấp thu sắt non-heme gấp 2–3 lần.",
    "interactions": "Trà xanh, cà phê (polyphenol/tannin), sữa/viên Canxi và thuốc giảm acid dạ dày (PPI) cản trở hấp thu sắt — cần uống cách nhau tối thiểu 1–2 giờ. Sắt cũng cản trở hấp thu thuốc tuyến giáp Levothyroxine và kháng sinh nhóm quinolone/tetracycline.",
    "whoNeeds": "Chỉ uống viên sắt liều cao khi có xét nghiệm Ferritin/công thức máu xác nhận thiếu hoặc theo chỉ định thai kỳ — không tự uống dự phòng ở nam giới trưởng thành.",
    "source": "NIH Office of Dietary Supplements (Iron Fact Sheet, 2024); Viện Dinh dưỡng Quốc gia / Bộ Y tế VN (2026); WHO (2023).",
    "relatedDiseases": ["iron-deficiency-anemia","hpylori","hypothyroidism","gestational-diabetes","heart-failure","thalassemia","postpartum-depression","helminthiasis","child-adhd","gastric-cancer","uterine-fibroids","endometriosis","autism-spectrum-disorder","pregnancy-thyroid-disorders","parkinsons-disease"],
    "relatedDrugs": [
      "drug-ppi",
      "drug-levothyroxine",
      "drug-quinolone-tetra",
      "drug-nsaids",
      "drug-bisphosphonate"
    ]
  },
  {
    "id": "calcium",
    "name": "Canxi (Calcium)",
    "enName": "Calcium",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Xương khớp",
      "Tim mạch"
    ],
    "evidenceGrade": "A",
    "role": "Khoáng chất chính tạo độ cứng cho xương và răng (99% dự trữ tại xương); 1% còn lại thiết yếu cho co cơ, dẫn truyền thần kinh, nhịp tim và đông máu.",
    "rda": "NIH ODS (2024): 19–50t & Nam 51–70t: 1.000 mg/ngày; Nữ ≥51t & ≥71t: 1.200 mg/ngày. Viện Dinh dưỡng VN / BYT (2016): Người lớn 20–49t: 800 mg/ngày; từ ≥50t: 1.000 mg/ngày; thai phụ: 1.200 mg/ngày.",
    "ul": "2.500 mg/ngày (19–50 tuổi); 2.000 mg/ngày (≥51 tuổi; NIH ODS).",
    "deficiency": "Cơ thể rút canxi từ xương để duy trì nồng độ máu, dẫn đến giảm mật độ xương và loãng xương âm thầm; hạ canxi máu cấp gây tê quanh miệng và chuột rút.",
    "excessRisk": "Uống viên Canxi liều cao kéo dài làm tăng nguy cơ sỏi thận canxi oxalat (trong khi Canxi từ thực phẩm lại giúp giảm nguy cơ sỏi thận nhờ gắn oxalat tại ruột), táo bón và cản trở hấp thu sắt/kẽm.",
    "foods": [
      {
        "name": "Tép khô / cá cơm ăn cả xương",
        "amount": "800–1.000 mg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Đậu phụ đông kết bằng muối canxi",
        "amount": "200–350 mg / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Hạt mè (vừng) nguyên vỏ",
        "amount": "~975 mg / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 nắm nhỏ (~25–30g)"
      },
      {
        "name": "Sữa tươi / sữa chua không đường",
        "amount": "~120 mg / 100 mL",
        "state": "dạng uống / chế biến sẵn",
        "serving": "1 hộp (~100g)"
      },
      {
        "name": "Cải thìa / cải ngọt / rau dền",
        "amount": "105–180 mg / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 bát con rau chín (~100g)"
      }
    ],
    "absorption": "Ruột chỉ hấp thu hiệu quả tối đa ~500 mg Canxi mỗi lần uống; cần chia nhỏ liều và đảm bảo đủ Vitamin D3. Canxi Carbonate cần uống ngay sau ăn; Canxi Citrate uống lúc đói hay no đều được.",
    "interactions": "Uống cách sắt, kẽm, thuốc tuyến giáp Levothyroxine và kháng sinh tetracycline/fluoroquinolone ít nhất 2–4 giờ.",
    "whoNeeds": "Ưu tiên tối đa từ thực phẩm (cá nhỏ ăn xương, đậu phụ, sữa chua, rau cải ít oxalat); chỉ bổ sung viên lượng thiếu hụt (thường 300–500 mg/ngày) nếu khẩu phần không đạt.",
    "source": "NIH Office of Dietary Supplements (Calcium Fact Sheet, 2024); Viện Dinh dưỡng Quốc gia / Bộ Y tế VN (2026); IOF (2024).",
    "relatedDiseases": ["osteoporosis","osteoarthritis","low-back-pain","hypothyroidism","hyperthyroidism","kidney-stones","menopause","preeclampsia","periodontitis","colorectal-cancer","bppv-vertigo","cervical-spondylosis","rheumatoid-arthritis","lumbar-disc-herniation","pediatric-rickets-vitd","pregnancy-thyroid-disorders","frailty-sarcopenia-falls"],
    "relatedDrugs": [
      "drug-ppi",
      "drug-levothyroxine",
      "drug-quinolone-tetra",
      "drug-bisphosphonate",
      "drug-diuretics"
    ]
  },
  {
    "id": "magnesium",
    "name": "Magie (Magnesium)",
    "enName": "Magnesium",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Giấc ngủ",
      "Tim mạch",
      "Xương khớp",
      "Năng lượng"
    ],
    "evidenceGrade": "A",
    "role": "Đồng yếu tố của hơn 300 hệ thống enzyme điều hòa tổng hợp năng lượng ATP, co giãn cơ – mạch máu, nhịp tim, độ nhạy insulin và kích hoạt Vitamin D.",
    "rda": "Nam: 400 mg (19–30t), 420 mg (≥31t); Nữ: 310 mg (19–30t), 320 mg (≥31t) (NIH ODS).",
    "ul": "350 mg/ngày (CHỈ áp dụng cho Magie từ thực phẩm bổ sung/thuốc; Magie tự nhiên trong thực phẩm không giới hạn UL ở người thận khỏe).",
    "deficiency": "Chuột rút cơ, co giật mí mắt, mệt mỏi, tăng nhẹ huyết áp, giảm độ nhạy insulin và khó thư giãn khi ngủ.",
    "excessRisk": "Uống vượt UL dạng bổ sung (đặc biệt Magnesium Oxide/Citrate) gây tiêu chảy, đau bụng; người suy thận nặng có nguy cơ ngộ độc tăng magie máu gây tụt huyết áp và rối loạn nhịp tim.",
    "foods": [
      {
        "name": "Hạt bí ngô rang",
        "amount": "~535 mg / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 nắm nhỏ (~25–30g)"
      },
      {
        "name": "Hạt điều / hạnh nhân",
        "amount": "270–290 mg / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 nắm nhỏ (~25–30g)"
      },
      {
        "name": "Đậu đen / đậu phụ",
        "amount": "60–70 mg / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Rau bina (cải bó xôi) / gạo lứt",
        "amount": "43–79 mg / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 bát con rau chín (~100g)"
      }
    ],
    "absorption": "Các dạng hữu cơ như Magnesium Glycinate (dịu bụng, hỗ trợ thư giãn) và Magnesium Citrate hấp thu sinh học cao hơn hẳn Magnesium Oxide.",
    "interactions": "Thuốc PPI (giảm acid dạ dày) và lợi tiểu dùng lâu dài gây thất thoát Magie. Uống Magie cách thuốc chống loãng xương bisphosphonate và một số kháng sinh ít nhất 2 giờ.",
    "whoNeeds": "Rất nhiều người lớn nạp thiếu Magie từ khẩu phần hiện đại; hữu ích đặc biệt cho người đau nửa đầu (migraine), chuột rút, căng thẳng hoặc người dùng PPI dài ngày (tránh tự dùng nếu suy thận).",
    "source": "NIH Office of Dietary Supplements (Magnesium Fact Sheet, 2024); Viện Dinh dưỡng Quốc gia VN (2026).",
    "relatedDiseases": ["hypertension","t2dm","migraine","insomnia","gad","asthma","osteoporosis","gerd","ibs","low-back-pain","pcos","ckd","menopause","varicose-veins","atrial-fibrillation","depression","preeclampsia","osa","heart-failure","panic-disorder","cervical-spondylosis","chronic-constipation","lumbar-disc-herniation","endometriosis","pediatric-rickets-vitd","geriatric-polypharmacy"],
    "relatedDrugs": [
      "drug-ppi",
      "drug-levothyroxine",
      "drug-quinolone-tetra",
      "drug-bisphosphonate",
      "drug-diuretics"
    ]
  },
  {
    "id": "zinc",
    "name": "Kẽm (Zinc)",
    "enName": "Zinc",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Miễn dịch"
    ],
    "evidenceGrade": "A",
    "role": "Cốt lõi cho phát triển và hoạt động của tế bào miễn dịch (lympho T, bạch cầu trung tính), tổng hợp DNA/protein, làm lành vết thương và duy trì vị giác/khứu giác.",
    "rda": "NIH ODS (2024): Nam 11 mg/ngày; Nữ 8 mg/ngày. Viện Dinh dưỡng VN / BYT (2016, hấp thu trung bình 30%): Nam 10 mg/ngày; Nữ 8 mg/ngày (cao hơn nếu khẩu phần ít đạm động vật, hấp thu 15%).",
    "ul": "40 mg/ngày kẽm nguyên tố ở người lớn (NIH ODS).",
    "deficiency": "Dễ nhiễm trùng tái phát, chậm lành vết thương, rụng tóc, viêm da quanh miệng, giảm vị giác và giảm chất lượng tinh trùng.",
    "excessRisk": "Uống >40 mg/ngày kéo dài gây ức chế hấp thu Đồng (dẫn đến thiếu máu, giảm bạch cầu trung tính), giảm HDL-cholesterol và buồn nôn.",
    "foods": [
      {
        "name": "Hàu tươi (nguồn giàu nhất)",
        "amount": "16–40 mg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Thịt bò nạc",
        "amount": "4,5–6,0 mg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Hạt bí ngô / hạt điều",
        "amount": "5,5–7,5 mg / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 nắm nhỏ (~25–30g)"
      },
      {
        "name": "Cua biển / tôm / đậu lăng",
        "amount": "1,5–3,8 mg / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      }
    ],
    "absorption": "Kẽm từ hải sản và thịt hấp thu cao hơn từ ngũ cốc/đậu (chứa phytate); ngâm đậu và lên men giúp tăng sinh khả dụng kẽm. Uống viên kẽm sau bữa ăn để tránh cồn cào buồn nôn.",
    "interactions": "Uống cách sắt liều cao, canxi và kháng sinh nhóm quinolone/tetracycline tối thiểu 2 giờ.",
    "whoNeeds": "Người ăn chay, người lớn tuổi ăn ít thịt/hải sản, người tiêu chảy cấp hoặc mụn trứng cá viêm nhẹ (Mức B). Viên ngậm kẽm trong 24 giờ đầu khởi phát cảm lạnh có thể rút ngắn nhẹ triệu chứng nhưng dễ gây buồn nôn.",
    "source": "NIH Office of Dietary Supplements (Zinc Fact Sheet, 2024); Viện Dinh dưỡng Quốc gia / Bộ Y tế VN (2026).",
    "relatedDiseases": ["influenza","acne","bph","tuberculosis","herpes-zoster","hand-foot-mouth","bronchiolitis-rsv","pediatric-diarrhea","acute-otitis-media","atopic-dermatitis","dermatophytosis-tinea","strep-pharyngitis","measles","chickenpox","child-adhd","community-pneumonia","acute-bronchitis","cirrhosis-ald","acute-gastroenteritis","amd-macular","autism-spectrum-disorder","croup-laryngotracheitis"],
    "relatedDrugs": [
      "drug-quinolone-tetra"
    ]
  },
  {
    "id": "iodine",
    "name": "I-ốt (Iodine)",
    "enName": "Iodine",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Năng lượng"
    ],
    "evidenceGrade": "A",
    "role": "Nguyên liệu không thể thay thế để tuyến giáp tổng hợp hormone T3 và T4, điều hòa tốc độ trao đổi chất cơ bản, thân nhiệt và phát triển não bộ thai nhi.",
    "rda": "Người lớn: 150 mcg/ngày; Phụ nữ mang thai: 220 mcg/ngày; Cho con bú: 290 mcg/ngày (NIH ODS / WHO).",
    "ul": "1.100 mcg/ngày ở người lớn (NIH ODS).",
    "deficiency": "Bướu cổ đơn thuần, suy giáp (mệt mỏi, sợ lạnh, tăng cân, táo bón), sảy thai hoặc chậm phát triển trí tuệ ở trẻ nhỏ nếu mẹ thiếu trong thai kỳ.",
    "excessRisk": "Nạp quá nhiều I-ốt (từ rong biển ăn lượng lớn hằng ngày hoặc thực phẩm bổ sung liều cao) có thể kích hoạt cường giáp hoặc viêm tuyến giáp tự miễn (Hashimoto).",
    "foods": [
      {
        "name": "Muối i-ốt (1/2 thìa cà phê ~2,5g)",
        "amount": "75–100 mcg",
        "state": "dạng uống / chế biến sẵn",
        "serving": "Khẩu phần tham chiếu ~100g"
      },
      {
        "name": "Cá biển (cá thu, cá nục, tôm)",
        "amount": "35–90 mcg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Trứng gà (1 quả lớn)",
        "amount": "~24 mcg",
        "state": "đã nấu chín",
        "serving": "1–2 quả trứng vừa (~50–100g)"
      },
      {
        "name": "Rong biển khô (lượng vừa phải)",
        "amount": "Rất cao, dễ vượt UL nếu ăn nhiều",
        "state": "thực phẩm thông dụng",
        "serving": "Khẩu phần tham chiếu ~100g"
      }
    ],
    "absorption": "Sử dụng muối i-ốt chuẩn thay cho muối tinh thường hoặc muối hồng Himalaya (muối hồng gần như không chứa i-ốt), nhưng vẫn giữ tổng lượng muối <5 g/ngày theo chuẩn WHO.",
    "interactions": "Người đang điều trị cường giáp (Basedow) hoặc dùng thuốc chống loạn nhịp Amiodarone cần hỏi bác sĩ trước khi dùng thêm sản phẩm chứa i-ốt.",
    "whoNeeds": "Toàn dân nên dùng muối i-ốt trong nấu ăn hằng ngày; phụ nữ mang thai cần đảm bảo viên bổ bầu có chứa ~150 mcg i-ốt (Mức A — WHO/ATA).",
    "source": "NIH Office of Dietary Supplements (Iodine Fact Sheet, 2024); WHO (2023); Viện Dinh dưỡng Quốc gia / Bộ Y tế VN (2026).",
    "relatedDiseases": ["hypothyroidism","hyperthyroidism","thyroid-nodule","pregnancy-thyroid-disorders"],
    "relatedDrugs": [
      "drug-levothyroxine"
    ]
  },
  {
    "id": "potassium",
    "name": "Kali (Potassium)",
    "enName": "Potassium",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Tim mạch",
      "Năng lượng"
    ],
    "evidenceGrade": "A",
    "role": "Chất điện giải nội bào chủ yếu giúp đối kháng tác dụng gây tăng huyết áp của Natri, giãn thành mạch, ổn định nhịp tim và đảm bảo chức năng co cơ bình thường.",
    "rda": "Lượng ăn vào đầy đủ (AI): Nam 3.400 mg/ngày; Nữ 2.600 mg/ngày (WHO khuyến nghị ≥3.510 mg/ngày từ thực phẩm cho người lớn thận khỏe).",
    "ul": "Chưa thiết lập UL từ thực phẩm ở người có chức năng thận bình thường; KHÔNG tự ý uống viên Kali liều cao vì nguy cơ tăng kali máu gây loạn nhịp tim.",
    "deficiency": "Tăng huyết áp nhạy cảm muối, yếu cơ, chuột rút, mệt mỏi, táo bón và rối loạn nhịp tim nếu hạ kali nặng.",
    "excessRisk": "Tăng kali máu nguy hiểm đến tính mạng (ngừng tim) ở người suy thận mạn hoặc đang dùng thuốc giữ kali nếu ăn quá nhiều thực phẩm giàu kali/muối thay thế chứa KCl.",
    "foods": [
      {
        "name": "Khoai lang / khoai tây nướng cả vỏ",
        "amount": "450–540 mg / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 bát cơm / 1 củ vừa (~100–150g chín)"
      },
      {
        "name": "Quả bơ",
        "amount": "~485 mg / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 quả vừa (~100–150g)"
      },
      {
        "name": "Đậu đen / đậu trắng chín",
        "amount": "355–560 mg / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 bát cơm / 1 củ vừa (~100–150g chín)"
      },
      {
        "name": "Chuối chín / rau bina / cá hồi",
        "amount": "358–460 mg / 100g",
        "state": "chuối ăn tươi; rau bina/cá hồi nấu chín",
        "serving": "1 quả chuối (~120g) hoặc 100g rau/cá chín"
      }
    ],
    "absorption": "Tăng tỷ lệ Kali/Natri tự nhiên bằng cách ăn nhiều rau củ, đậu và trái cây tươi kết hợp giảm muối mặn khi nấu.",
    "interactions": "Người suy thận mạn (CKD) hoặc đang dùng thuốc huyết áp nhóm ức chế men chuyển (ACEi), chẹn thụ thể (ARB), spironolactone cần hỏi bác sĩ trước khi tăng mạnh kali hoặc dùng muối thay thế KCl.",
    "whoNeeds": "Người tăng huyết áp có chức năng thận bình thường được hưởng lợi rõ rệt (Mức A — WHO/AHA) khi tăng Kali từ rau củ quả tự nhiên.",
    "source": "WHO Guideline: Potassium Intake for Adults (2012–2023); NIH ODS (Potassium Fact Sheet, 2024).",
    "relatedDiseases": ["hypertension","kidney-stones","ckd","atrial-fibrillation","heart-failure","coronary-artery-disease","stroke-tia","hyperemesis-gravidarum","geriatric-polypharmacy"],
    "relatedDrugs": [
      "drug-acei-arb",
      "drug-diuretics"
    ]
  },
  {
    "id": "selenium",
    "name": "Selen (Selenium)",
    "enName": "Selenium",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Miễn dịch"
    ],
    "evidenceGrade": "A",
    "role": "Thành phần của hơn 24 selenoprotein bảo vệ tế bào khỏi stress oxy hóa (glutathione peroxidase), chuyển hóa hormone tuyến giáp (T4 thành T3 hoạt tính) và hỗ trợ miễn dịch.",
    "rda": "Người lớn (nam & nữ): 55 mcg/ngày (NIH ODS).",
    "ul": "400 mcg/ngày ở người lớn (NIH ODS).",
    "deficiency": "Suy giảm chức năng tuyến giáp, giảm miễn dịch, yếu cơ; thiếu rất nặng gây bệnh cơ tim Keshan (hiếm gặp hiện nay).",
    "excessRisk": "Ngộ độc Selen (selenosis) khi dùng >400 mcg/ngày kéo dài gây mùi tỏi trong hơi thở, rụng tóc, gãy móng, nổi ban da và tổn thương thần kinh.",
    "foods": [
      {
        "name": "Cá ngừ / cá mòi / tôm biển",
        "amount": "45–90 mcg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Thịt lợn / thịt bò / ức gà",
        "amount": "25–38 mcg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Trứng gà (1 quả ~50g)",
        "amount": "~15 mcg",
        "state": "đã nấu chín",
        "serving": "1–2 quả trứng vừa (~50–100g)"
      },
      {
        "name": "Hạt điều / gạo lứt",
        "amount": "10–20 mcg / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 nắm nhỏ (~25–30g)"
      }
    ],
    "absorption": "Dễ dàng đạt đủ nhu cầu 55 mcg/ngày từ cá biển, trứng và thịt trong bữa ăn Việt Nam; chỉ 1–2 hạt Brazil nut đã vượt 100% nhu cầu nên không ăn nhiều.",
    "interactions": "Có thể tương tác với một số thuốc hóa trị (cisplatin) làm giảm nồng độ selen.",
    "whoNeeds": "Người lớn khỏe mạnh ăn đủ cá/trứng/thịt hiếm khi cần bổ sung viên riêng; đôi khi bác sĩ nội tiết cân nhắc ở bệnh lý mắt tuyến giáp nhẹ.",
    "source": "NIH Office of Dietary Supplements (Selenium Fact Sheet, 2024); Viện Dinh dưỡng Quốc gia VN (2026).",
    "relatedDiseases": ["hypothyroidism","hyperthyroidism","thyroid-nodule","pregnancy-thyroid-disorders"],
    "relatedDrugs": []
  },
  {
    "id": "omega3",
    "name": "Omega-3 (EPA & DHA)",
    "enName": "Omega-3 Fatty Acids (EPA/DHA)",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Tim mạch",
      "Xương khớp",
      "Miễn dịch"
    ],
    "evidenceGrade": "A",
    "role": "Acid béo thiết yếu chuỗi dài cấu tạo màng tế bào não và võng mạc (DHA), điều hòa phản ứng viêm (resolvin) và giúp hạ nồng độ Triglyceride máu (EPA/DHA).",
    "rda": "AI cho ALA (thực vật): Nam 1,6 g/ngày, Nữ 1,1 g/ngày. AHA khuyến nghị ăn 2 bữa cá béo/tuần (tương đương ~250–500 mg EPA+DHA/ngày) để bảo vệ tim mạch.",
    "ul": "EFSA/FDA khuyến cáo tổng liều bổ sung EPA+DHA không vượt quá 3.000 mg (3 g)/ngày nếu không có giám sát bác sĩ (liều 2–4 g/ngày chỉ dùng điều trị tăng Triglyceride nặng theo đơn).",
    "deficiency": "Khô da, khô mắt, tăng phản ứng viêm nền và bất lợi cho sức khỏe tim mạch dài hạn.",
    "excessRisk": "Liều cao >3–4 g/ngày dạng bổ sung có thể gây ợ tanh, rối loạn tiêu hóa, tăng nhẹ nguy cơ chảy máu và tăng nhẹ nguy cơ rung nhĩ (AFib) ở người có bệnh tim mạch nền (theo các RCT lớn gần đây).",
    "foods": [
      {
        "name": "Cá thu / cá hồi / cá trích",
        "amount": "1.500–2.500 mg EPA+DHA / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Cá nục / cá trích biển",
        "amount": "400–800 mg EPA+DHA / 100g (cá basa nước ngọt thấp hơn nhiều, ~90 mg)",
        "state": "dạng uống / chế biến sẵn",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Hạt chia / hạt lanh / óc chó",
        "amount": "Nguồn ALA thực vật (chuyển hóa sang EPA/DHA <10%)",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 nắm nhỏ (~25–30g)"
      }
    ],
    "absorption": "Uống dầu cá ngay trong bữa ăn chính có chất béo giúp tăng hấp thu và hạn chế ợ mùi tanh. Bảo quản lọ dầu cá nơi mát tránh oxy hóa.",
    "interactions": "Thận trọng khi dùng liều cao chung với thuốc chống đông (Warfarin, DOAC) hoặc thuốc kháng tiểu cầu.",
    "whoNeeds": "Tất cả mọi người nên ăn 2 bữa cá béo mỗi tuần; viên dầu cá (500–1.000 mg EPA+DHA/ngày) hữu ích cho người không ăn cá hoặc người có Triglyceride cao theo tư vấn bác sĩ.",
    "source": "NIH ODS (Omega-3 Fact Sheet, 2024); Viện Dinh dưỡng Quốc gia VN (2026 — khuyến nghị EPA+DHA người lớn 250 mg/ngày); AHA (2023); ESC/EAS (2025).",
    "relatedDiseases": ["dyslipidemia","hypertension","masld","osteoarthritis","gad","asthma","allergic-rhinitis","acne","pcos","conjunctivitis","menopause","dementia","atrial-fibrillation","depression","preeclampsia","atopic-dermatitis","psoriasis","dry-eye-disease","glaucoma","postpartum-depression","child-adhd","cervical-spondylosis","rheumatoid-arthritis","coronary-artery-disease","stroke-tia","lumbar-disc-herniation","endometriosis","amd-macular","pediatric-myopia","autism-spectrum-disorder","frailty-sarcopenia-falls"],
    "relatedDrugs": [
      "drug-warfarin",
      "drug-statin",
      "drug-nsaids"
    ]
  },
  {
    "id": "creatine",
    "name": "Creatine Monohydrate",
    "enName": "Creatine Monohydrate",
    "tier": "Bổ trợ (Thực chứng)",
    "goals": [
      "Năng lượng",
      "Xương khớp"
    ],
    "evidenceGrade": "A",
    "role": "Tăng dự trữ phosphocreatine trong cơ bắp (và não bộ) giúp tái tổng hợp nhanh ATP trong các nỗ lực sức mạnh ngắn, hỗ trợ tăng khối cơ nạc, sức mạnh và phục hồi; nghiên cứu mới cũng ghi nhận lợi ích nhận thức khi thiếu ngủ.",
    "rda": "Liều duy trì chuẩn thực chứng: 3–5 g/ngày (không bắt buộc phải nạp liều cao 'loading').",
    "ul": "Liều 3–5 g/ngày được chứng minh an toàn lâu dài (nhiều năm) ở người có chức năng thận bình thường (ISSN).",
    "deficiency": "Cơ thể tự tổng hợp ~1 g/ngày từ gan/thận và nạp ~1 g/ngày từ thịt cá; người ăn chay thường có dự trữ creatine trong cơ thấp hơn.",
    "excessRisk": "Tăng cân nhẹ 0,5–1,5 kg trong 1–2 tuần đầu do giữ nước nội bào trong cơ (không phải tích mỡ); có thể gây đầy bụng nếu uống liều lớn (>10 g) một lúc. Lưu ý: làm tăng nhẹ chỉ số creatinine máu trên xét nghiệm dù thận hoàn toàn bình thường (nên báo bác sĩ khi xét nghiệm thận).",
    "foods": [
      {
        "name": "Thịt bò / thịt lợn nạc",
        "amount": "0,4–0,5 g / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Cá hồi / cá trích",
        "amount": "0,45–0,9 g / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Bột Creatine Monohydrate tinh khiết",
        "amount": "3–5 g / khẩu phần",
        "state": "dạng uống / chế biến sẵn",
        "serving": "Khẩu phần tham chiếu ~100g"
      }
    ],
    "absorption": "Dạng Creatine Monohydrate là dạng có bằng chứng mạnh nhất, ổn định và kinh tế nhất; uống bất kỳ thời điểm nào trong ngày cùng nước lọc hoặc sau bữa ăn đều hiệu quả.",
    "interactions": "Người có bệnh thận mạn tính cần tham khảo bác sĩ chuyên khoa thận trước khi sử dụng.",
    "whoNeeds": "Thực sự hữu ích (Mức A) cho người tập kháng lực/thể thao sức mạnh, người lớn tuổi kết hợp tập tạ để chống mất cơ (sarcopenia) và người ăn chay muốn cải thiện sức bền cơ bắp.",
    "source": "International Society of Sports Nutrition (ISSN) Position Stand (2017–2021); NIH ODS (2024).",
    "relatedDiseases": ["osteoporosis","osteoarthritis","frailty-sarcopenia-falls"],
    "relatedDrugs": []
  },
  {
    "id": "probiotics",
    "name": "Probiotics (Chủng đặc hiệu)",
    "enName": "Evidence-Based Probiotics (LGG & S. boulardii)",
    "tier": "Bổ trợ (Thực chứng)",
    "goals": [
      "Tiêu hóa",
      "Miễn dịch"
    ],
    "evidenceGrade": "B",
    "role": "Hiệu quả của men vi sinh phụ thuộc CHÍNH XÁC vào từng chủng (strain-specific): Lactobacillus rhamnosus GG (LGG) và Saccharomyces boulardii có bằng chứng mức A giúp giảm nguy cơ tiêu chảy do kháng sinh và rút ngắn thời gian tiêu chảy nhiễm khuẩn cấp.",
    "rda": "Liều phổ biến trong các RCT: 1–10 tỷ CFU/ngày (tùy chủng cụ thể ghi trên nhãn, dùng trong suốt đợt kháng sinh và kéo dài thêm 1 tuần sau đó).",
    "ul": "Chưa có UL cố định; an toàn cao ở người có hệ miễn dịch bình thường.",
    "deficiency": "Không phải chất thiếu hụt dinh dưỡng bắt buộc — hệ vi sinh khỏe mạnh ưu tiên nuôi dưỡng bằng chất xơ đa dạng và thực phẩm lên men.",
    "excessRisk": "Đầy hơi nhẹ vài ngày đầu. Nguy cơ nhiễm khuẩn huyết/nhiễm nấm máu hiếm gặp nhưng nghiêm trọng ở người suy giảm miễn dịch nặng, đang hóa trị, đặt catheter tĩnh mạch trung tâm hoặc bệnh nhân hồi sức tích cực.",
    "foods": [
      {
        "name": "Sữa chua men sống ít đường",
        "amount": "Chứa L. bulgaricus, S. thermophilus",
        "state": "dạng uống / chế biến sẵn",
        "serving": "1 hộp (~100g)"
      },
      {
        "name": "Kim chi / dưa cải muối tự nhiên (chưa tiệt trùng)",
        "amount": "Vi khuẩn lactic đa dạng (chú ý lượng muối)",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 bát con rau chín (~100g)"
      },
      {
        "name": "Chế phẩm chuẩn hóa LGG / S. boulardii",
        "amount": "Ghi rõ tên chủng + số CFU đến hạn dùng",
        "state": "thực phẩm thông dụng",
        "serving": "Khẩu phần tham chiếu ~100g"
      }
    ],
    "absorption": "Nếu đang uống kháng sinh, uống men vi sinh dạng vi khuẩn (như LGG) cách kháng sinh ít nhất 2 giờ; dạng nấm men S. boulardii không bị kháng sinh tiêu diệt.",
    "interactions": "S. boulardii tương tác với thuốc kháng nấm toàn thân. Không dùng bừa bãi cho người suy giảm miễn dịch nặng.",
    "whoNeeds": "Nên dùng có mục tiêu: khi đang uống kháng sinh (ngừa tiêu chảy), tiêu chảy cấp hoặc hỗ trợ IBS theo hướng dẫn (không cần uống viên men vi sinh đắt tiền hằng ngày nếu tiêu hóa hoàn toàn khỏe mạnh).",
    "source": "AGA Clinical Practice Guidelines on Probiotics (2020); WGO Global Guidelines (2023); Cochrane Reviews (2020).",
    "relatedDiseases": ["hpylori","ibs","allergic-rhinitis","uti","pediatric-diarrhea","acute-otitis-media","strep-pharyngitis","vaginitis","chronic-constipation","acute-gastroenteritis"],
    "relatedDrugs": [
      "drug-quinolone-tetra"
    ]
  },
  {
    "id": "coq10",
    "name": "Coenzyme Q10 (CoQ10)",
    "enName": "Coenzyme Q10 (Ubiquinone / Ubiquinol)",
    "tier": "Bổ trợ (Thực chứng)",
    "goals": [
      "Tim mạch",
      "Năng lượng"
    ],
    "evidenceGrade": "B",
    "role": "Chất vận chuyển điện tử thiết yếu trong ty thể để tạo năng lượng ATP và chất chống oxy hóa bảo vệ màng tế bào tim, cơ và thần kinh.",
    "rda": "Không có RDA (cơ thể tự tổng hợp). Liều dùng trong nghiên cứu lâm sàng: 100–300 mg/ngày (hỗ trợ dự phòng migraine hoặc suy tim mạn theo tư vấn bác sĩ).",
    "ul": "Dung nạp tốt đến 1.200 mg/ngày trong các thử nghiệm ngắn hạn, nhưng liều thực tế hiếm khi cần vượt 300 mg/ngày.",
    "deficiency": "Nồng độ nội sinh giảm dần theo tuổi và giảm rõ ở người dùng thuốc hạ mỡ máu nhóm Statin.",
    "excessRisk": "Tác dụng phụ nhẹ gồm khó chịu dạ dày, buồn nôn nhẹ hoặc khó ngủ nếu uống sát giờ đi ngủ.",
    "foods": [
      {
        "name": "Tim lợn / gan bò",
        "amount": "4–11 mg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Cá thu / cá mòi / cá hồi",
        "amount": "2–6 mg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Đậu phộng / bông cải xanh",
        "amount": "0,6–2,6 mg / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 nắm nhỏ (~25–30g)"
      }
    ],
    "absorption": "Tan trong dầu — bắt buộc uống kèm bữa ăn có chất béo (nên uống buổi sáng hoặc trưa) để đạt hấp thu tốt.",
    "interactions": "Cấu trúc tương tự Vitamin K nên có thể làm giảm nhẹ hiệu quả thuốc chống đông Warfarin; có thể hạ nhẹ huyết áp khi phối hợp thuốc hạ áp.",
    "whoNeeds": "Bằng chứng Mức B cho dự phòng đau nửa đầu (migraine) và hỗ trợ triệu chứng suy tim (bổ sung cùng phác đồ chuẩn). Với đau cơ do Statin, kết quả nghiên cứu còn trái chiều (có thể thử có kiểm soát nếu bác sĩ đồng ý); người trẻ khỏe mạnh không cần uống.",
    "source": "NIH NCCIH (2024); Mayo Clinic (2024); AAN Migraine Prevention Guideline (2012–2021).",
    "relatedDiseases": ["migraine","dyslipidemia","heart-failure"],
    "relatedDrugs": [
      "drug-warfarin",
      "drug-statin"
    ]
  },
  {
    "id": "curcumin",
    "name": "Curcumin (Tinh chất nghệ)",
    "enName": "Curcuminoids",
    "tier": "Bổ trợ (Thực chứng)",
    "goals": [
      "Xương khớp"
    ],
    "evidenceGrade": "B",
    "role": "Hoạt chất sinh học chính trong củ nghệ có tác dụng ức chế các con đường tín hiệu gây viêm (NF-κB, COX-2), giúp giảm nhẹ đau khớp trong thoái hóa khớp gối ở một số thử nghiệm lâm sàng.",
    "rda": "Không có RDA. Liều chuẩn hóa trong nghiên cứu thoái hóa khớp: 500–1.000 mg curcuminoid/ngày (chia 1–2 lần).",
    "ul": "EFSA khuyến cáo ADI ~3 mg/kg cân nặng/ngày (~180–210 mg với người 60–70 kg dùng dài ngày); không tự ý dùng liều rất cao kéo dài.",
    "deficiency": "Không phải chất thiết yếu.",
    "excessRisk": "Rối loạn tiêu hóa, tiêu chảy, trào ngược; gần đây ghi nhận một số ca tổn thương gan hiếm gặp liên quan chế phẩm curcumin tăng sinh khả dụng liều cao (đặc biệt phối hợp piperine liều lớn). Có thể tăng nhẹ oxalat niệu ở người dễ tạo sỏi thận.",
    "foods": [
      {
        "name": "Củ nghệ tươi (gia vị)",
        "amount": "Chứa ~2–5% curcuminoid",
        "state": "thực phẩm thông dụng",
        "serving": "Khẩu phần tham chiếu ~100g"
      },
      {
        "name": "Chiết xuất chuẩn hóa (phytosome / nano)",
        "amount": "Tăng hấp thu gấp nhiều lần nghệ thường",
        "state": "thực phẩm thông dụng",
        "serving": "Khẩu phần tham chiếu ~100g"
      }
    ],
    "absorption": "Curcumin tự nhiên hấp thu cực kém qua ruột; kết hợp với chất béo trong bữa ăn hoặc công nghệ phytosome/piperine giúp tăng hấp thu.",
    "interactions": "Tăng nguy cơ chảy máu với thuốc chống đông/kháng tiểu cầu; thận trọng ở người bệnh túi mật/sỏi mật hoặc men gan tăng.",
    "whoNeeds": "Có thể cân nhắc làm lựa chọn hỗ trợ bổ sung (Mức B) cho người thoái hóa khớp gối mức độ nhẹ–vừa để giảm phụ thuộc thuốc giảm đau NSAIDs; không thay thế tập luyện và giảm cân.",
    "source": "NIH NCCIH (Turmeric, 2024); OARSI / BMJ Open Sport & Exercise Medicine Meta-analysis (2021).",
    "relatedDiseases": ["osteoarthritis","endometriosis"],
    "relatedDrugs": [
      "drug-warfarin",
      "drug-nsaids"
    ]
  },
  {
    "id": "melatonin",
    "name": "Melatonin",
    "enName": "Melatonin",
    "tier": "Bổ trợ (Thực chứng)",
    "goals": [
      "Giấc ngủ"
    ],
    "evidenceGrade": "B",
    "role": "Hormone do tuyến tùng tiết ra vào buổi tối khi trời tối nhằm phát tín hiệu đồng bộ nhịp sinh học (circadian rhythm) cho cơ thể chuẩn bị đi ngủ — KHÔNG phải thuốc ngủ gây mê trực tiếp.",
    "rda": "Không có RDA. Liều sinh lý hiệu quả nhất thường thấp: 0,5–3 mg uống trước giờ ngủ mong muốn 30–60 phút (nhiều nghiên cứu cho thấy liều 0,5–1 mg hiệu quả tương đương 5–10 mg mà ít mệt sáng hôm sau).",
    "ul": "Không khuyến cáo dùng liều cao (>5–10 mg) hoặc lạm dụng kéo dài không rõ nguyên nhân mất ngủ.",
    "deficiency": "Ánh sáng xanh mạnh buổi tối ức chế tiết melatonin nội sinh; lượng tiết tự nhiên giảm nhẹ theo tuổi.",
    "excessRisk": "Buồn ngủ/uể oải sáng hôm sau, đau đầu, chóng mặt, ác mộng sống động. Lưu ý chất lượng: nhiều kiểm nghiệm độc lập cho thấy hàm lượng thực tế trong kẹo dẻo melatonin sai lệch lớn so với nhãn.",
    "foods": [
      {
        "name": "Hạt dẻ cười (pistachio) / quả anh đào chua",
        "amount": "Hàm lượng tự nhiên rất nhỏ (nanogram–microgram)",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 nắm nhỏ (~25–30g)"
      },
      {
        "name": "Viên uống đạt chuẩn kiểm nghiệm USP",
        "amount": "0,5–3 mg / viên",
        "state": "dạng uống / chế biến sẵn",
        "serving": "Theo liều chuẩn trên nhãn sản phẩm"
      }
    ],
    "absorption": "Uống trong không gian ánh sáng dịu; kết hợp tắt màn hình để không triệt tiêu tác dụng đồng bộ nhịp sinh học.",
    "interactions": "Tương tác với thuốc chống đông (Warfarin), thuốc chống trầm cảm (fluvoxamine), thuốc huyết áp và thuốc ức chế miễn dịch. Không tự dùng cho phụ nữ mang thai/cho con bú.",
    "whoNeeds": "Hiệu quả rõ nhất (Mức A–B) cho lệch múi giờ (jet lag), làm việc ca đêm hoặc hội chứng trễ pha giấc ngủ; hiệu quả chỉ ở mức khiêm tốn với mất ngủ mạn tính thông thường (ưu tiên CBT-I).",
    "source": "AASM Clinical Practice Guideline (2015–2021); NIH NCCIH (Melatonin, 2024); Mayo Clinic (2024).",
    "relatedDiseases": [
      "insomnia"
    ],
    "relatedDrugs": [
      "drug-warfarin"
    ]
  },
  {
    "id": "l-theanine",
    "name": "L-Theanine",
    "enName": "L-Theanine",
    "tier": "Bổ trợ (Bằng chứng yếu)",
    "goals": [
      "Giấc ngủ",
      "Năng lượng"
    ],
    "evidenceGrade": "C",
    "role": "Acid amin không tạo đạm có tự nhiên trong lá trà xanh, vượt qua hàng rào máu não để thúc đẩy sóng não alpha (trạng thái tỉnh táo nhưng thư giãn) và điều hòa nhẹ GABA/glutamate.",
    "rda": "Không có RDA. Liều thường dùng trong các thử nghiệm nhỏ: 100–200 mg/lần (tối đa 400 mg/ngày).",
    "ul": "Chưa thiết lập UL chính thức; an toàn cao trong các nghiên cứu ngắn hạn.",
    "deficiency": "Không phải chất thiết yếu.",
    "excessRisk": "Tác dụng phụ hiếm gặp; đôi khi gây đau đầu nhẹ hoặc giảm nhẹ huyết áp.",
    "foods": [
      {
        "name": "Trà xanh pha tươi (1 tách 200 mL)",
        "amount": "15–30 mg L-Theanine",
        "state": "dạng uống / chế biến sẵn",
        "serving": "Theo liều chuẩn trên nhãn sản phẩm"
      },
      {
        "name": "Trà Matcha (1 thìa cà phê ~2g)",
        "amount": "20–40 mg L-Theanine",
        "state": "dạng uống / chế biến sẵn",
        "serving": "Khẩu phần tham chiếu ~100g"
      }
    ],
    "absorption": "Hấp thu nhanh trong 30–60 phút. Phối hợp 100–200 mg L-Theanine cùng 50–100 mg Caffeine (như trong trà xanh) có bằng chứng hỗ trợ tập trung mượt mà hơn và giảm cảm giác bồn chồn do caffeine.",
    "interactions": "Có thể cộng hưởng hạ nhẹ huyết áp ở người đang dùng thuốc điều trị tăng huyết áp.",
    "whoNeeds": "Bằng chứng còn ở mức C (các RCT quy mô nhỏ) cho giảm căng thẳng cấp và cải thiện chất lượng giấc ngủ; có thể uống trà xanh buổi sáng hoặc thử ngắn hạn nếu nhạy cảm với cà phê — không thay thế điều trị lo âu/mất ngủ chuẩn.",
    "source": "NIH PubMed Systematic Reviews on L-Theanine (2020–2023); Mayo Clinic (2024).",
    "relatedDiseases": [
      "gad",
      "insomnia"
    ],
    "relatedDrugs": []
  },
  {
    "id": "collagen",
    "name": "Collagen Peptides (Thủy phân)",
    "enName": "Hydrolyzed Collagen Peptides",
    "tier": "Bổ trợ (Thực chứng)",
    "goals": [
      "Xương khớp"
    ],
    "evidenceGrade": "B",
    "role": "Cung cấp các đoạn peptide ngắn giàu glycine, proline và hydroxyproline làm tín hiệu và nguyên liệu hỗ trợ tổng hợp sợi collagen tại trung bì da và sụn khớp.",
    "rda": "Không có RDA. Liều phổ biến trong các thử nghiệm: 2,5–10 g/ngày cho độ đàn hồi da; 5–15 g/ngày (hoặc 40 mg UC-II không biến tính) cho hỗ trợ khớp.",
    "ul": "Chưa thiết lập UL; dung nạp tốt tới 15 g/ngày nhưng đây là đạm không hoàn chỉnh (thiếu tryptophan) nên không thay thế đạm chính trong bữa ăn.",
    "deficiency": "Tốc độ tổng hợp collagen nội sinh giảm ~1% mỗi năm sau tuổi 25, tăng nhanh hơn do tia UV, hút thuốc và đường huyết cao.",
    "excessRisk": "Đôi khi gây cảm giác đầy bụng nhẹ hoặc dư vị khó chịu; thận trọng nguy cơ dị ứng nếu chiết xuất từ cá/hải sản.",
    "foods": [
      {
        "name": "Da cá, gân thịt, nước hầm xương",
        "amount": "Chứa collagen tự nhiên (kèm chất béo bão hòa nếu không lọc)",
        "state": "dạng uống / chế biến sẵn",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Bột Collagen Peptides thủy phân",
        "amount": "5–10 g / khẩu phần",
        "state": "dạng uống / chế biến sẵn",
        "serving": "Khẩu phần tham chiếu ~100g"
      }
    ],
    "absorption": "Tổng hợp collagen nội sinh bắt buộc cần đủ Vitamin C (75–90 mg/ngày) và tổng lượng Protein nền đủ mỗi ngày — uống collagen khi thiếu đạm tổng thể hoặc không chống nắng sẽ không hiệu quả.",
    "interactions": "Hầu như không có tương tác thuốc đáng kể; kiểm tra nguồn gốc dị ứng (cá, bò).",
    "whoNeeds": "Bằng chứng Mức B–C (nhiều nghiên cứu có tài trợ ngành nhưng phân tích gộp vẫn ghi nhận cải thiện khiêm tốn độ ẩm/đàn hồi da sau 8–12 tuần và giảm nhẹ đau khớp). Nền tảng ưu tiên vẫn là kem chống nắng, đủ đạm tổng thể và Vitamin C.",
    "source": "International Journal of Dermatology Meta-analysis (2021); Nutrients Systematic Review (2023).",
    "relatedDiseases": [
      "osteoarthritis"
    ],
    "relatedDrugs": []
  },
  {
    "id": "caffeine",
    "name": "Caffeine",
    "enName": "Caffeine",
    "tier": "Bổ trợ (Thực chứng)",
    "goals": [
      "Năng lượng"
    ],
    "evidenceGrade": "A",
    "role": "Đối kháng thụ thể adenosine tại não giúp tăng tỉnh táo, phản xạ, hiệu suất vận động sức bền/sức mạnh; tiêu thụ cà phê đen vừa phải liên quan đến giảm nguy cơ đái tháo đường type 2, gan nhiễm mỡ và bệnh gout trong nhiều nghiên cứu quan sát lớn.",
    "rda": "Không có nhu cầu bắt buộc. Liều tăng hiệu suất thể thao: 3–6 mg/kg trước tập 45–60 phút; liều tỉnh táo hằng ngày: 100–300 mg/ngày.",
    "ul": "≤400 mg/ngày ở người trưởng thành khỏe mạnh (~3–4 tách cà phê lọc hoặc 2 ly cà phê phin đậm Việt Nam); phụ nữ mang thai ≤200 mg/ngày (FDA / EFSA).",
    "deficiency": "Không có thiếu hụt sinh lý; ngưng đột ngột ở người uống nhiều gây đau đầu, mệt mỏi tạm thời trong 2–5 ngày.",
    "excessRisk": "Vượt ngưỡng gây bồn chồn, tim đập nhanh, tăng huyết áp thoáng qua, trào ngược dạ dày và phá vỡ cấu trúc giấc ngủ sâu (do thời gian bán thải kéo dài 5–7 giờ).",
    "foods": [
      {
        "name": "Cà phê phin Việt Nam (Robusta, 1 ly ~150 mL)",
        "amount": "120–200 mg (cao hơn Arabica)",
        "state": "dạng uống / chế biến sẵn",
        "serving": "Khẩu phần tham chiếu ~100g"
      },
      {
        "name": "Espresso (1 shot 30 mL)",
        "amount": "60–75 mg",
        "state": "thực phẩm thông dụng",
        "serving": "Khẩu phần tham chiếu ~100g"
      },
      {
        "name": "Trà xanh (1 tách 200 mL)",
        "amount": "25–45 mg",
        "state": "dạng uống / chế biến sẵn",
        "serving": "Theo liều chuẩn trên nhãn sản phẩm"
      }
    ],
    "absorption": "Đạt đỉnh trong máu sau 30–60 phút. Nên kết thúc nạp caffeine ít nhất 8–10 giờ trước giờ ngủ (trước 14 giờ chiều) và hạn chế thêm nhiều đường/sữa đặc.",
    "interactions": "Làm nặng thêm triệu chứng ở người rối loạn lo âu, mất ngủ, trào ngược dạ dày hoặc rối loạn nhịp tim nhanh; giảm hấp thu sắt nếu uống sát bữa ăn.",
    "whoNeeds": "Công cụ thực chứng Mức A cho sự tỉnh táo và hiệu suất thể thao nếu dùng đúng liều và đúng giờ; tránh hoàn toàn hoặc giới hạn thấp ở người mất ngủ mạn, lo âu nặng hoặc nhạy cảm nhịp tim.",
    "source": "FDA Caffeine Safety Guidance (2023); EFSA Scientific Opinion on Caffeine (2015); ISSN Position Stand (2021).",
    "relatedDiseases": [
      "masld",
      "gout",
      "insomnia",
      "gad",
      "migraine",
      "hyperthyroidism",
      "bph",
      "atrial-fibrillation"
    ],
    "relatedDrugs": [
      "drug-quinolone-tetra"
    ]
  },
  {
    "id": "vitamin-b2",
    "name": "Vitamin B2 (Riboflavin)",
    "enName": "Riboflavin (Vitamin B2)",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Năng lượng",
      "Giấc ngủ"
    ],
    "evidenceGrade": "A",
    "role": "Thành phần cốt lõi của coenzyme FAD và FMN trong chuỗi hô hấp ty thể tạo năng lượng tế bào, hỗ trợ chuyển hóa sắt/vitamin B6 và duy trì sức khỏe da, niêm mạc, thị lực.",
    "rda": "Nam: 1,3 mg/ngày; Nữ: 1,1 mg/ngày; Phụ nữ mang thai: 1,4 mg/ngày (NIH ODS). Liều dự phòng đau nửa đầu Migraine trong các thử nghiệm: 400 mg/ngày (Mức B — AAN).",
    "ul": "Chưa thiết lập UL (lượng dư thừa thải nhanh qua nước tiểu làm nước tiểu có màu vàng chanh tươi vô hại).",
    "deficiency": "Viêm nứt khóe miệng, khô nẻ môi, viêm lưỡi đỏ bóng, viêm da tiết bã vùng mũi–má và mỏi mắt nhạy sáng.",
    "excessRisk": "Gần như không có độc tính đường uống; liều cao 400 mg/ngày có thể gây nước tiểu vàng sáng và hiếm khi tiêu chảy nhẹ.",
    "foods": [
      {
        "name": "Gan bò / gan gà chín",
        "amount": "2,0–3,4 mg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Trứng gà (1 quả ~50g)",
        "amount": "~0,23 mg",
        "state": "đã nấu chín",
        "serving": "1–2 quả trứng vừa (~50–100g)"
      },
      {
        "name": "Sữa tươi / sữa chua không đường",
        "amount": "~0,18 mg / 100 mL",
        "state": "dạng uống / chế biến sẵn",
        "serving": "1 hộp (~100g)"
      },
      {
        "name": "Nấm hương / hạnh nhân / rau bina",
        "amount": "0,2–1,1 mg / 100g",
        "state": "nấm & rau nấu chín; hạnh nhân rang chín",
        "serving": "100g nấm/rau chín hoặc 1 nắm hạt (~30g)"
      }
    ],
    "absorption": "Ruột hấp thu tối đa ~27 mg mỗi lần uống; nếu dùng liều dự phòng Migraine 400 mg/ngày nên uống kèm bữa ăn. Vitamin B2 nhạy cảm với ánh sáng mạnh (nên bảo quản sữa/viên uống tránh nắng trực tiếp).",
    "interactions": "Ít tương tác thuốc nghiêm trọng; thuốc lợi tiểu hoặc thuốc chống trầm cảm ba vòng dùng kéo dài có thể giảm nhẹ nồng độ B2.",
    "whoNeeds": "Mọi người dễ đạt đủ RDA từ trứng, sữa, thịt và nấm; liều cao 400 mg/ngày được Hội Thần kinh học Hoa Kỳ (AAN) đánh giá có thể hữu ích dự phòng giảm tần suất cơn Migraine (Mức B) sau 2–3 tháng.",
    "source": "NIH Office of Dietary Supplements (Riboflavin Fact Sheet, 2024); AAN Migraine Guideline (2021).",
    "relatedDiseases": [
      "migraine",
      "iron-deficiency-anemia"
    ],
    "relatedDrugs": []
  },
  {
    "id": "vitamin-b3",
    "name": "Vitamin B3 (Niacin)",
    "enName": "Niacin (Vitamin B3)",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Năng lượng",
      "Tim mạch"
    ],
    "evidenceGrade": "A",
    "role": "Tiền chất trực tiếp tổng hợp NAD và NADP — hơn 400 phản ứng enzyme chuyển hóa năng lượng tế bào, sửa chữa DNA và duy trì sức khỏe da, thần kinh và tiêu hóa.",
    "rda": "Nam: 16 mg NE/ngày; Nữ: 14 mg NE/ngày; Phụ nữ mang thai: 18 mg NE/ngày (NIH ODS).",
    "ul": "35 mg/ngày (CHỈ tính Niacin dạng bổ sung/tăng cường để tránh phản ứng đỏ bừng mặt; Niacin tự nhiên trong thực phẩm không giới hạn UL).",
    "deficiency": "Hiếm gặp ở chế độ ăn đủ đạm (cơ thể cũng tự chuyển đổi tryptophan thành B3); thiếu nặng gây bệnh Pellagra (viêm da đối xứng vùng phơi nắng, tiêu chảy, sa sút trí tuệ).",
    "excessRisk": "Liều bổ sung cao dạng Nicotinic acid (>30–50 mg) gây đỏ bừng mặt, nóng rát ngứa da (niacin flush); liều dược lý >1.000–2.000 mg/ngày có thể gây độc gan, tăng đường huyết và tăng acid uric kích phát cơn gout.",
    "foods": [
      {
        "name": "Ức gà / thịt nạc thăn chín",
        "amount": "10–13 mg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Cá ngừ / cá hồi / cá thu",
        "amount": "8–18 mg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Đậu phộng (lạc) rang",
        "amount": "~12 mg / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 nắm nhỏ (~25–30g)"
      },
      {
        "name": "Gạo lứt / nấm",
        "amount": "2,5–4,5 mg / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 bát con rau chín (~100g)"
      }
    ],
    "absorption": "Dạng Nicotinamide (Niacinamide) trong viên uống không gây đỏ bừng mặt như Nicotinic acid. Lưu ý lâm sàng: các RCT lớn hiện nay KHÔNG còn khuyến cáo dùng Niacin liều cao để hạ mỡ máu vì không giảm biến cố tim mạch thêm trên nền Statin mà tăng tác dụng phụ.",
    "interactions": "Niacin liều cao tương tác tăng nguy cơ tổn thương cơ khi dùng chung Statin và có thể làm tăng đường huyết ở người đái tháo đường.",
    "whoNeeds": "Dễ dàng đạt 100% nhu cầu từ thịt, cá, gà và lạc trong bữa ăn Việt Nam; không tự uống viên Niacin liều cao.",
    "source": "NIH Office of Dietary Supplements (Niacin Fact Sheet, 2024); AHA (2023).",
    "relatedDiseases": [
      "dyslipidemia",
      "gout"
    ],
    "relatedDrugs": [
      "drug-statin"
    ]
  },
  {
    "id": "vitamin-b5",
    "name": "Vitamin B5 (Acid Pantothenic)",
    "enName": "Pantothenic Acid (Vitamin B5)",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Năng lượng"
    ],
    "evidenceGrade": "A",
    "role": "Thành phần cấu tạo Coenzyme A (CoA) thiết yếu cho quá trình tổng hợp và oxy hóa acid béo, tạo năng lượng chu trình Krebs và tổng hợp hormone steroid/chất dẫn truyền thần kinh.",
    "rda": "Lượng ăn vào đầy đủ (AI): Người lớn 5 mg/ngày; Phụ nữ mang thai 6 mg/ngày; Cho con bú 7 mg/ngày (NIH ODS).",
    "ul": "Chưa thiết lập UL vì độc tính đường uống cực thấp.",
    "deficiency": "Cực kỳ hiếm gặp ở người (vì có mặt trong hầu hết thực phẩm tự nhiên); chỉ xảy ra khi suy dinh dưỡng cực nặng, gây mệt mỏi, tê bỏng rát bàn chân.",
    "excessRisk": "Liều cực cao (10 g/ngày) có thể gây tiêu chảy nhẹ và khó chịu dạ dày.",
    "foods": [
      {
        "name": "Gan bò / gan gà",
        "amount": "6–7 mg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Nấm hương / nấm đông cô tươi",
        "amount": "1,5–3,5 mg / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 bát con rau chín (~100g)"
      },
      {
        "name": "Quả bơ / trứng gà / ức gà",
        "amount": "1,3–1,5 mg / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1–2 quả trứng vừa (~50–100g)"
      },
      {
        "name": "Khoai lang / bông cải xanh",
        "amount": "0,6–0,9 mg / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 bát con rau chín (~100g)"
      }
    ],
    "absorption": "Có rộng rãi trong thực phẩm chưa tinh chế; quá trình xay xát gạo quá trắng và đóng hộp làm mất 30–50% hàm lượng B5.",
    "interactions": "Chưa ghi nhận tương tác thuốc quan trọng về mặt lâm sàng.",
    "whoNeeds": "Đa số mọi người nhận đủ từ chế độ ăn đa dạng, hiếm khi cần uống viên B5 đơn lẻ.",
    "source": "NIH Office of Dietary Supplements (Pantothenic Acid Fact Sheet, 2024).",
    "relatedDiseases": [
      "acne"
    ],
    "relatedDrugs": []
  },
  {
    "id": "vitamin-b7",
    "name": "Vitamin B7 (Biotin)",
    "enName": "Biotin (Vitamin B7)",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Năng lượng"
    ],
    "evidenceGrade": "B",
    "role": "Coenzyme của các men carboxylase tham gia chuyển hóa đường, acid béo và acid amin nhánh; hỗ trợ tổng hợp keratin cho tóc và móng.",
    "rda": "Lượng ăn vào đầy đủ (AI): Người lớn & phụ nữ mang thai 30 mcg/ngày; Cho con bú 35 mcg/ngày (NIH ODS).",
    "ul": "Chưa thiết lập UL về độc tính mô, NHƯNG liều cao (5.000–10.000 mcg) gây NHIỄU XÉT NGHIỆM Y KHOA NGHIÊM TRỌNG (cảnh báo FDA).",
    "deficiency": "Hiếm gặp; chỉ xảy ra ở người ăn lòng trắng trứng sống thường xuyên (chứa avidin gắn chặt biotin), người nghiện rượu hoặc rối loạn chuyển hóa bẩm sinh — gây rụng tóc, phát ban quanh miệng và móng giòn.",
    "excessRisk": "Cảnh báo an toàn FDA: Uống viên Biotin liều cao (nhiều viên mọc tóc chứa 5.000–10.000 mcg) làm sai lệch nghiêm trọng kết quả xét nghiệm máu dùng công nghệ streptavidin–biotin: gây âm tính giả Troponin (bỏ sót nhồi máu cơ tim!) và sai lệch TSH/FT4 (chẩn đoán nhầm cường giáp).",
    "foods": [
      {
        "name": "Trứng gà nấu chín (1 quả ~50g)",
        "amount": "~10 mcg",
        "state": "đã nấu chín",
        "serving": "1–2 quả trứng vừa (~50–100g)"
      },
      {
        "name": "Gan bò / gan lợn chín",
        "amount": "30–40 mcg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Cá hồi / thịt lợn nạc",
        "amount": "4–5 mcg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Khoai lang / hạt hướng dương / đậu phộng",
        "amount": "2,4–17 mcg / 100g",
        "state": "khoai lang hấp/luộc chín; hạt rang chín",
        "serving": "1 củ khoai vừa (~120g) hoặc 1 nắm hạt (~30g)"
      }
    ],
    "absorption": "Luôn nấu chín lòng trắng trứng để vô hiệu hóa protein avidin. Nếu đang uống viên mọc tóc chứa Biotin, BẮT BUỘC ngưng ít nhất 48–72 giờ trước khi đi xét nghiệm máu (đặc biệt xét nghiệm tuyến giáp và tim mạch).",
    "interactions": "Không gây tương tác dược lý nguy hiểm nhưng làm sai lệch kết quả xét nghiệm sinh hóa/miễn dịch; thuốc chống động kinh (carbamazepine, phenytoin) dùng kéo dài làm giảm biotin.",
    "whoNeeds": "Bằng chứng Biotin mọc tóc ở người KHÔNG thiếu hụt rất yếu (Mức C); nếu rụng tóc nhiều nên xét nghiệm Ferritin (sắt), TSH tuyến giáp và Kẽm trước khi uống Biotin liều cao.",
    "source": "NIH ODS (Biotin Fact Sheet, 2024); FDA Safety Communication on Biotin Lab Interference (2019).",
    "relatedDiseases": [
      "hypothyroidism",
      "hyperthyroidism"
    ],
    "relatedDrugs": [
      "drug-levothyroxine"
    ]
  },
  {
    "id": "choline",
    "name": "Choline",
    "enName": "Choline",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Tim mạch",
      "Năng lượng"
    ],
    "evidenceGrade": "A",
    "role": "Dưỡng chất thiết yếu (gan chỉ tự tổng hợp được lượng rất nhỏ) cần cho cấu tạo màng tế bào (phosphatidylcholine), tổng hợp chất dẫn truyền thần kinh Acetylcholine (trí nhớ, co cơ), xuất mỡ khỏi gan (VLDL) và phát triển ống thần kinh – não bộ thai nhi.",
    "rda": "Lượng ăn vào đầy đủ (AI): Nam 550 mg/ngày; Nữ 425 mg/ngày; Phụ nữ mang thai 450 mg/ngày; Cho con bú 550 mg/ngày (NIH ODS).",
    "ul": "3.500 mg/ngày ở người lớn (NIH ODS).",
    "deficiency": "Tích tụ mỡ trong gan (gan nhiễm mỡ không do rượu) và tổn thương cơ; ở phụ nữ mang thai làm tăng nguy cơ dị tật ống thần kinh.",
    "excessRisk": "Uống vượt ngưỡng 3.500 mg/ngày gây mùi cơ thể tanh như cá (do trimethylamine), tụt huyết áp, đổ mồ hôi và buồn nôn.",
    "foods": [
      {
        "name": "Trứng gà (1 quả lớn, chủ yếu ở lòng đỏ)",
        "amount": "~147 mg / quả",
        "state": "đã nấu chín",
        "serving": "1–2 quả trứng vừa (~50–100g)"
      },
      {
        "name": "Gan bò / gan gà chín",
        "amount": "290–355 mg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Thịt bò / ức gà / cá thu",
        "amount": "75–110 mg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Đậu nành / đậu phụ / bông cải xanh",
        "amount": "40–115 mg / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      }
    ],
    "absorption": "2 quả trứng gà mỗi ngày đã cung cấp hơn 50–65% nhu cầu Choline hằng ngày — rất tiện lợi và kinh tế trong bữa ăn Việt Nam.",
    "interactions": "Người dùng Methotrexate có thể tăng nhu cầu chuyển hóa nhóm methyl liên quan Choline và Folate.",
    "whoNeeds": "Đa số người ăn ít trứng/thịt và đặc biệt phụ nữ mang thai, cho con bú (nhiều viên bổ bầu hiện nay chứa rất ít Choline) và người gan nhiễm mỡ MASLD nên chú ý đạt đủ qua thực phẩm.",
    "source": "NIH Office of Dietary Supplements (Choline Fact Sheet, 2024); Viện Dinh dưỡng Quốc gia VN (2026 — bổ sung mục khuyến nghị riêng cho Choline); AMA / ACOG (2022).",
    "relatedDiseases": ["masld","dementia","lactation-mastitis"],
    "relatedDrugs": []
  },
  {
    "id": "copper",
    "name": "Đồng (Copper)",
    "enName": "Copper",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Miễn dịch",
      "Năng lượng"
    ],
    "evidenceGrade": "A",
    "role": "Đồng yếu tố bắt buộc của nhiều enzyme chuyển hóa sắt (ceruloplasmin giúp giải phóng sắt tạo hồng cầu), tạo năng lượng ty thể, tổng hợp mô liên kết (collagen/elastin) và bảo vệ bao myelin thần kinh.",
    "rda": "Người lớn (nam & nữ): 900 mcg (0,9 mg)/ngày (NIH ODS).",
    "ul": "10.000 mcg (10 mg)/ngày ở người lớn (NIH ODS).",
    "deficiency": "Hiếm gặp từ ăn uống, nhưng RẤT DỄ XẢY RA nếu lạm dụng viên Kẽm liều cao (>40–50 mg/ngày kéo dài) — gây thiếu máu không đáp ứng với sắt, giảm bạch cầu trung tính và tổn thương tủy sống (tê bì, mất thăng bằng).",
    "excessRisk": "Ngộ độc đồng gây buồn nôn, nôn mửa, tổn thương gan (đặc biệt nguy hiểm ở người mắc bệnh Wilson di truyền ứ đồng).",
    "foods": [
      {
        "name": "Hàu / cua biển / tôm",
        "amount": "0,7–2,8 mg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Gan bò / gan lợn",
        "amount": "4–12 mg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Hạt điều / hạt mè (vừng) / hạnh nhân",
        "amount": "1,0–2,2 mg / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 nắm nhỏ (~25–30g)"
      },
      {
        "name": "Đậu phụ / nấm hương / sô-cô-la đen",
        "amount": "0,4–1,8 mg / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      }
    ],
    "absorption": "Kẽm và Đồng cạnh tranh hấp thu qua protein metallothionein tại ruột; giữ tỷ lệ cân bằng và tránh uống kẽm liều cao kéo dài không kiểm soát.",
    "interactions": "Bổ sung Kẽm >40 mg/ngày dài ngày làm tụt Đồng máu; thuốc trị bệnh Wilson (penicillamine) thải đồng mạnh.",
    "whoNeeds": "Hầu hết đạt đủ từ thực phẩm; chỉ cần chú ý kiểm tra ở người từng uống Kẽm liều cao kéo dài hoặc sau phẫu thuật cắt nối dạ dày.",
    "source": "NIH Office of Dietary Supplements (Copper Fact Sheet, 2024); Viện Dinh dưỡng Quốc gia VN (2026).",
    "relatedDiseases": ["iron-deficiency-anemia","amd-macular"],
    "relatedDrugs": []
  },
  {
    "id": "phosphorus",
    "name": "Phốt pho (Phosphorus)",
    "enName": "Phosphorus",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Xương khớp",
      "Năng lượng"
    ],
    "evidenceGrade": "A",
    "role": "Khoáng chất phong phú thứ hai trong cơ thể sau Canxi (~85% nằm trong xương và răng dưới dạng hydroxyapatite); thành phần cấu tạo ATP (năng lượng), DNA/RNA và màng phospholipid.",
    "rda": "Người lớn (nam & nữ): 700 mg/ngày (NIH ODS).",
    "ul": "4.000 mg/ngày (19–70 tuổi); 3.000 mg/ngày (≥71 tuổi) ở người thận khỏe mạnh (NIH ODS).",
    "deficiency": "Hiếm gặp ở người khỏe mạnh ăn bình thường; có thể gặp ở người suy dinh dưỡng nặng, nghiện rượu hoặc đái tháo đường nhiễm toan ceton — gây yếu cơ, đau xương.",
    "excessRisk": "Ở người bệnh thận mạn (CKD), thận mất khả năng thải phốt pho dư thừa gây tăng phốt pho máu, kéo canxi khỏi xương (loạn dưỡng xương do thận) và vôi hóa mạch máu tim cực kỳ nguy hiểm.",
    "foods": [
      {
        "name": "Cá thu / cá hồi / thịt nạc / ức gà",
        "amount": "200–280 mg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Hạt bí ngô / hạt mè / đậu phộng",
        "amount": "370–900 mg / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 nắm nhỏ (~25–30g)"
      },
      {
        "name": "Trứng gà / sữa chua / đậu phụ",
        "amount": "120–190 mg / 100g",
        "state": "dạng uống / chế biến sẵn",
        "serving": "1–2 quả trứng vừa (~50–100g)"
      },
      {
        "name": "Phụ gia phốt phát vô cơ (nước ngọt cola, xúc xích, giò chả công nghiệp)",
        "amount": "Hấp thu tới 90–100% — cần hạn chế ở người CKD",
        "state": "dạng uống / chế biến sẵn",
        "serving": "Khẩu phần tham chiếu ~100g"
      }
    ],
    "absorption": "Phốt pho hữu cơ trong hạt/đậu chỉ hấp thu 40–60%, trong khi phụ gia phốt phát vô cơ trong thực phẩm chế biến sẵn và nước ngọt có gas hấp thu gần như 100%.",
    "interactions": "Thuốc kháng acid chứa nhôm/canxi gắn kết phốt pho tại ruột làm giảm hấp thu.",
    "whoNeeds": "Người khỏe mạnh hầu như KHÔNG bao giờ thiếu và không cần uống bổ sung; ngược lại, người bệnh thận mạn (CKD) cần chủ động cắt bỏ phụ gia phốt phát từ nước ngọt cola và thịt chế biến sẵn.",
    "source": "NIH Office of Dietary Supplements (Phosphorus Fact Sheet); KDIGO 2024.",
    "relatedDiseases": ["ckd","osteoporosis","pediatric-rickets-vitd"],
    "relatedDrugs": []
  },
  {
    "id": "manganese",
    "name": "Mangan (Manganese)",
    "enName": "Manganese",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Xương khớp",
      "Năng lượng"
    ],
    "evidenceGrade": "A",
    "role": "Đồng yếu tố của enzyme chống oxy hóa ty thể (MnSOD), tham gia hình thành mô sụn–xương, chuyển hóa carbohydrate và acid amin.",
    "rda": "Lượng ăn vào đầy đủ (AI): Nam 2,3 mg/ngày; Nữ 1,8 mg/ngày (NIH ODS).",
    "ul": "11 mg/ngày ở người lớn (NIH ODS).",
    "deficiency": "Cực hiếm ở người ăn chế độ thông thường.",
    "excessRisk": "Tích tụ Mangan quá mức (từ nguồn nước giếng khoan ô nhiễm, phơi nhiễm nghề nghiệp hàn/luyện kim hoặc bệnh gan xơ làm giảm thải mật) gây nhiễm độc thần kinh với triệu chứng giống bệnh Parkinson (run, cứng cơ).",
    "foods": [
      {
        "name": "Trai / ngao / vẹm biển",
        "amount": "1,0–3,4 mg / 100g",
        "state": "thực phẩm thông dụng",
        "serving": "Khẩu phần tham chiếu ~100g"
      },
      {
        "name": "Gạo lứt / yến mạch chín",
        "amount": "0,6–1,1 mg / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1 bát cơm / 1 củ vừa (~100–150g chín)"
      },
      {
        "name": "Hạt điều / đậu phộng / đậu phụ",
        "amount": "0,8–1,9 mg / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 nắm nhỏ (~25–30g)"
      },
      {
        "name": "Rau bina / trà xanh",
        "amount": "0,5–0,9 mg / 100g",
        "state": "dạng uống / chế biến sẵn",
        "serving": "1 bát con rau chín (~100g)"
      }
    ],
    "absorption": "Thiếu sắt làm tăng hấp thu Mangan ở ruột do dùng chung kênh vận chuyển DMT1.",
    "interactions": "Có thể giảm hấp thu kháng sinh nhóm Quinolone và Tetracycline nếu uống cùng lúc trong viên đa vi chất.",
    "whoNeeds": "Đạt rất dễ dàng qua gạo, đậu, hạt và trà xanh hằng ngày; không cần bổ sung đơn lẻ.",
    "source": "NIH Office of Dietary Supplements (Manganese Fact Sheet, 2024).",
    "relatedDiseases": [
      "osteoporosis"
    ],
    "relatedDrugs": [
      "drug-quinolone-tetra"
    ]
  },
  {
    "id": "ashwagandha",
    "name": "Ashwagandha (Nhân sâm Ấn Độ)",
    "enName": "Ashwagandha (Withania somnifera)",
    "tier": "Bổ trợ (Thực chứng)",
    "goals": [
      "Giấc ngủ"
    ],
    "evidenceGrade": "B",
    "role": "Thảo dược thích nghi (adaptogen) chứa withanolides; các thử nghiệm lâm sàng ngắn hạn (8–12 tuần) cho thấy khả năng giảm nhẹ cảm giác căng thẳng, giảm nồng độ cortisol buổi sáng và hỗ trợ nhẹ chất lượng giấc ngủ (Mức B–C).",
    "rda": "Không có RDA. Liều phổ biến trong các RCT ngắn hạn: 300–600 mg/ngày chiết xuất rễ chuẩn hóa (thường 5% withanolides), không khuyến cáo dùng kéo dài liên tục trên 3 tháng do thiếu dữ liệu an toàn dài hạn.",
    "ul": "Chưa có UL chuẩn; ngưng ngay nếu có dấu hiệu bất thường gan hoặc tim đập nhanh.",
    "deficiency": "Không phải chất dinh dưỡng thiết yếu.",
    "excessRisk": "Cảnh báo an toàn quan trọng: Ghi nhận các ca tổn thương gan do thảo dược (DILI) hiếm gặp nhưng có thể nặng (vàng da, ngứa, men gan tăng vọt). Ngoài ra, Ashwagandha có thể làm tăng hormone tuyến giáp (kích phát cường giáp) và kích thích miễn dịch.",
    "foods": [
      {
        "name": "Chiết xuất rễ chuẩn hóa (KSM-66 / Sensoril)",
        "amount": "300–600 mg / ngày (ngắn hạn)",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      }
    ],
    "absorption": "Nên uống cùng bữa ăn (buổi tối nếu dùng hỗ trợ thư giãn giấc ngủ); tránh dùng sản phẩm không rõ hàm lượng withanolides hoặc chứa phần lá lẫn tạp chất.",
    "interactions": "Chống chỉ định / Tránh dùng: Phụ nữ mang thai (nguy cơ co bóp tử cung), người bị cường giáp/Basedow, người có bệnh gan nền, người bệnh tự miễn (lupus, viêm khớp dạng thấp) và người đang dùng thuốc tuyến giáp hoặc thuốc an thần.",
    "whoNeeds": "Chỉ cân nhắc thử nghiệm ngắn hạn (≤8–12 tuần) cho người trưởng thành khỏe mạnh đang căng thẳng cấp nhẹ sau khi đã tối ưu giấc ngủ và vận động — tuyệt đối không thay thế điều trị lo âu/trầm cảm chuẩn.",
    "source": "NIH Office of Dietary Supplements (Ashwagandha Fact Sheet, 2024); NIH LiverTox Database (2024).",
    "relatedDiseases": [
      "gad",
      "insomnia",
      "hyperthyroidism"
    ],
    "relatedDrugs": [
      "drug-levothyroxine"
    ]
  },
  {
    "id": "berberine",
    "name": "Berberine",
    "enName": "Berberine Alkaloid",
    "tier": "Bổ trợ (Thực chứng)",
    "goals": [
      "Tim mạch",
      "Tiêu hóa"
    ],
    "evidenceGrade": "B",
    "role": "Alkaloid thực vật (chiết xuất từ hoàng liên, hoàng bá) kích hoạt enzyme AMPK giúp tăng độ nhạy insulin, hỗ trợ giảm nhẹ đường huyết đói/HbA1c (~0,5–0,7%) và giảm nhẹ LDL-Cholesterol/Triglyceride trong nhiều phân tích gộp nhỏ–trung bình.",
    "rda": "Không có RDA. Liều phổ biến trong nghiên cứu: 500 mg × 2–3 lần/ngày (tổng 1.000–1.500 mg/ngày) ngay trước hoặc trong bữa ăn.",
    "ul": "Chưa thiết lập UL chuẩn; không khuyến cáo vượt quá 1.500 mg/ngày.",
    "deficiency": "Không phải chất thiết yếu.",
    "excessRisk": "Thường gây tác dụng phụ tiêu hóa (táo bón, đầy hơi, đau bụng, tiêu chảy). So sánh trung thực với Metformin: Dù có cơ chế gần tương đồng (AMPK), Berberine KHÔNG có dữ liệu giảm tử vong tim mạch dài hạn, không được kiểm soát chất lượng nghiêm ngặt như thuốc kê đơn và KHÔNG thể thay thế Metformin ở người đái tháo đường.",
    "foods": [
      {
        "name": "Viên chiết xuất Berberine HCl chuẩn hóa",
        "amount": "500 mg / viên (theo tư vấn bác sĩ)",
        "state": "dạng uống / chế biến sẵn",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      }
    ],
    "absorption": "Thời gian bán thải ngắn nên thường chia 2–3 lần/ngày kèm bữa ăn chính.",
    "interactions": "Tương tác thuốc mạnh: Berberine ức chế mạnh các men chuyển hóa thuốc tại gan (CYP3A4, CYP2D6, CYP2C9) và P-gp — có thể làm tăng nồng độ độc tính của Statin, Cyclosporine, thuốc chống đông và gây hạ đường huyết quá mức khi uống chung Metformin/Sulfonylurea/Insulin. Cấm dùng cho phụ nữ mang thai & cho con bú (nguy cơ vàng da nhân não ở trẻ sơ sinh).",
    "whoNeeds": "Chỉ nên cân nhắc sau khi trao đổi với bác sĩ ở người tiền đái tháo đường hoặc rối loạn mỡ máu nhẹ không dung nạp thuốc chuẩn — tuyệt đối không tự ý bỏ Metformin hay Statin để chuyển sang Berberine.",
    "source": "NIH NCCIH (2024); Clinical Nutrition / Frontiers Meta-analyses (2022–2023); ADA (2026).",
    "relatedDiseases": [
      "t2dm",
      "dyslipidemia",
      "pcos",
      "masld"
    ],
    "relatedDrugs": [
      "drug-statin",
      "drug-metformin"
    ]
  },
  {
    "id": "psyllium",
    "name": "Vỏ hạt mã đề (Psyllium Husk)",
    "enName": "Psyllium Husk (Soluble Viscous Fiber)",
    "tier": "Bổ trợ (Thực chứng)",
    "goals": [
      "Tiêu hóa",
      "Tim mạch"
    ],
    "evidenceGrade": "A",
    "role": "Chất xơ hòa tan tạo gel nhớt chuẩn vàng (từ hạt Plantago ovata): gắn kết acid mật làm giảm LDL-Cholesterol (~6–10%), làm mềm và tạo khuôn phân giúp trị cả táo bón lẫn tiêu chảy nhẹ (IBS, bệnh trĩ), và làm phẳng đỉnh đường huyết sau ăn.",
    "rda": "Liều thực chứng: 5–10 g/ngày (bắt đầu từ 3–5 g/ngày trong tuần đầu rồi tăng dần để ruột thích nghi).",
    "ul": "An toàn cao nếu uống kèm đủ nước; mỗi 5 g bột BẮT BUỘC pha và uống kèm ít nhất 250 mL nước lọc.",
    "deficiency": "Là nguồn bổ trợ giúp bù khoảng thiếu hụt chất xơ hòa tan trong khẩu phần.",
    "excessRisk": "Cảnh báo an toàn: Uống bột Psyllium khô hoặc ít nước có thể nở nhanh gây nghẹn thực quản hoặc tắc ruột; luôn khuấy nhanh uống ngay và uống thêm 1 ly nước lọc. Có thể gây đầy hơi nhẹ vài ngày đầu.",
    "foods": [
      {
        "name": "Bột/vỏ hạt mã đề nguyên chất không đường",
        "amount": "5 g (~1 thìa cà phê đầy) cung cấp ~4g chất xơ hòa tan",
        "state": "dạng uống / chế biến sẵn",
        "serving": "1 nắm nhỏ (~25–30g)"
      }
    ],
    "absorption": "Hòa tan ngay trong 250 mL nước nguội/ấm, uống lập tức trước khi đặc sệt thành thạch.",
    "interactions": "Lớp gel nhớt làm giảm hấp thu hầu hết các thuốc uống cùng lúc (Levothyroxine, Metformin, Statin, Digoxin, Carbamazepine) — uống Psyllium cách mọi loại thuốc ít nhất 2 giờ.",
    "whoNeeds": "Bằng chứng Mức A cực mạnh (được FDA, AHA và ACG công nhận) cho người tăng LDL-Cholesterol, táo bón mạn tính, hội chứng ruột kích thích (IBS), bệnh trĩ và đái tháo đường type 2.",
    "source": "FDA Health Claim (2020); ACG IBS & Chronic Constipation Guidelines (2021–2023); AJCN Meta-analysis (2018).",
    "relatedDiseases": ["dyslipidemia","ibs","hemorrhoids","t2dm","masld","chronic-constipation"],
    "relatedDrugs": [
      "drug-statin",
      "drug-metformin",
      "drug-levothyroxine"
    ]
  },
  {
    "id": "oresol",
    "name": "Oresol / Điện giải chuẩn WHO",
    "enName": "WHO Low-Osmolarity Oral Rehydration Salts (ORS)",
    "tier": "Bổ trợ (Thực chứng)",
    "goals": [
      "Tiêu hóa",
      "Năng lượng"
    ],
    "evidenceGrade": "A",
    "role": "Công thức bù nước – điện giải độ thẩm thấu thấp chuẩn WHO (245 mOsm/L: Natri 75 mmol/L, Glucose 75 mmol/L, Kali 20 mmol/L) tận dụng kênh đồng vận chuyển Na+/Glucose tại ruột non giúp hấp thu nước cực nhanh ngay cả khi đang tiêu chảy cấp hoặc sốt cao.",
    "rda": "Uống từng ngụm nhỏ liên tục theo mức độ mất dịch khi tiêu chảy, nôn ói, sốt xuất huyết hoặc tập thể thao cường độ cao >60–90 phút ngoài trời nóng.",
    "ul": "Không pha đặc hơn hướng dẫn trên bao bì (pha quá đặc gây tăng natri máu nguy hiểm, đặc biệt ở trẻ em).",
    "deficiency": "Dùng để xử trí mất nước và rối loạn điện giải cấp tính.",
    "excessRisk": "Pha sai tỷ lệ (chia nửa gói pha ước lượng) là sai lầm nguy hiểm thường gặp tại Việt Nam gây ưu trương, co giật hoặc phù ở trẻ nhỏ. Người suy tim/suy thận mạn cần hỏi bác sĩ trước khi bù điện giải chứa Natri và Kali.",
    "foods": [
      {
        "name": "Gói Oresol 245 chuẩn WHO (pha đủ 200 mL hoặc 1.000 mL theo đúng nhãn)",
        "amount": "245 mOsm/L chuẩn sinh lý",
        "state": "dạng uống / chế biến sẵn",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      }
    ],
    "absorption": "Luôn pha CẢ GÓI vào đúng thể tích nước đun sôi để nguội ghi trên bao bì, khuấy tan hoàn toàn, dùng trong vòng 24 giờ (không đun sôi lại sau khi pha).",
    "interactions": "Thận trọng ở người suy thận mạn hoặc đang dùng thuốc giữ kali (ACEi/ARB/Spironolactone) nếu uống lượng lớn kéo dài.",
    "whoNeeds": "Bắt buộc có sẵn trong tủ thuốc gia đình (Mức A — WHO/UNICEF) cho tiêu chảy cấp, sốt xuất huyết Dengue, cúm sốt cao và say nắng mất mồ hôi; người ngồi văn phòng bình thường KHÔNG cần uống hằng ngày.",
    "source": "WHO / UNICEF Reduced Osmolarity ORS Guidelines (2006–2024); Bộ Y tế Việt Nam (2020).",
    "relatedDiseases": ["dengue","influenza","ibs","hand-foot-mouth","pediatric-diarrhea","acute-gastroenteritis"],
    "relatedDrugs": [
      "drug-acei-arb"
    ]
  },
  {
    "id": "inositol",
    "name": "Inositol (Myo & D-Chiro Inositol)",
    "enName": "Myo-Inositol & D-Chiro-Inositol",
    "tier": "Bổ trợ (Thực chứng)",
    "goals": [
      "Năng lượng"
    ],
    "evidenceGrade": "B",
    "role": "Phân tử đường rượu đóng vai trò chất truyền tin thứ hai nội bào cho tín hiệu Insulin và hormone FSH; các phân tích gộp cho thấy Myo-inositol giúp cải thiện độ nhạy insulin, giảm nhẹ androgen và hỗ trợ điều hòa rụng trứng ở phụ nữ mắc PCOS.",
    "rda": "Không có RDA. Liều phổ biến trong các thử nghiệm PCOS: 2.000 mg × 2 lần/ngày (tổng 4 g/ngày Myo-inositol, hoặc tỷ lệ sinh lý 40:1 Myo:D-chiro-inositol).",
    "ul": "Dung nạp tốt ở liều 4 g/ngày; liều rất cao ≥12 g/ngày dễ gây buồn nôn, đầy hơi và tiêu chảy.",
    "deficiency": "Cơ thể tự tổng hợp một phần từ glucose; rối loạn chuyển hóa insulin có thể làm tăng thải inositol qua nước tiểu.",
    "excessRisk": "Tác dụng phụ nhẹ gồm đầy hơi, buồn nôn nhẹ hoặc đau đầu thoáng qua ở liều cao.",
    "foods": [
      {
        "name": "Trái cây họ cam quýt (bưởi, cam), dưa lưới",
        "amount": "100–350 mg / 100g",
        "state": "ăn tươi / sống hoặc rang chín",
        "serving": "1 quả vừa (~100–150g)"
      },
      {
        "name": "Các loại đậu, ngũ cốc nguyên hạt, hạnh nhân",
        "amount": "150–400 mg / 100g",
        "state": "đậu & ngũ cốc nấu chín; hạnh nhân rang chín",
        "serving": "1 bát đậu/ngũ cốc chín (~120g) hoặc 1 nắm hạt (~30g)"
      }
    ],
    "absorption": "Thường uống chia 2 lần sáng – tối trước bữa ăn 30 phút. Hướng dẫn Quốc tế về PCOS (2023) xếp Inositol là lựa chọn bổ trợ có thể cân nhắc nhờ tính an toàn cao, nhưng nhấn mạnh bằng chứng hiệu quả vẫn thấp hơn Metformin ở các tiêu chí chuyển hóa nặng.",
    "interactions": "Có thể cộng hưởng hạ nhẹ đường huyết nếu dùng đồng thời thuốc điều trị đái tháo đường.",
    "whoNeeds": "Có thể cân nhắc làm lựa chọn hỗ trợ (Mức B) cho phụ nữ mắc PCOS có đề kháng insulin hoặc không dung nạp Metformin, dưới sự theo dõi của bác sĩ sản phụ khoa/nội tiết.",
    "source": "International Evidence-Based Guideline for PCOS (2023); Cochrane Reviews.",
    "relatedDiseases": ["pcos","t2dm","gestational-diabetes"],
    "relatedDrugs": [
      "drug-metformin"
    ]
  },
  {
    "id": "glucosamine",
    "name": "Glucosamine & Chondroitin",
    "enName": "Glucosamine Sulfate & Chondroitin",
    "tier": "Bổ trợ (Bằng chứng yếu)",
    "goals": [
      "Xương khớp"
    ],
    "evidenceGrade": "C",
    "role": "Thành phần cấu trúc tự nhiên của sụn khớp; được quảng bá rộng rãi cho thoái hóa khớp gối, nhưng bằng chứng lâm sàng độc lập rất trái chiều và khiêm tốn (Cochrane / OARSI / ACR).",
    "rda": "Không có RDA. Liều từng dùng trong các thử nghiệm: 1.500 mg Glucosamine Sulfate + 800–1.200 mg Chondroitin/ngày.",
    "ul": "Chưa có UL chuẩn; nếu dùng thử sau 2–3 tháng không giảm đau rõ rệt thì nên ngưng để tránh tốn kém vô ích.",
    "deficiency": "Không phải chất dinh dưỡng thiết yếu.",
    "excessRisk": "Rối loạn tiêu hóa nhẹ (ợ nóng, tiêu chảy); nguy cơ phản ứng dị ứng ở người dị ứng hải sản vỏ giáp xác (tôm, cua) vì nguồn chiết xuất phổ biến từ vỏ giáp xác.",
    "foods": [
      {
        "name": "Viên bổ sung Glucosamine Sulfate (không phải thực phẩm tự nhiên)",
        "amount": "1.500 mg / ngày",
        "state": "dạng uống / chế biến sẵn",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      }
    ],
    "absorption": "Đánh giá trung thực: Hiệp hội Thấp khớp Hoa Kỳ (ACR 2019) và OARSI KHÔNG khuyến cáo dùng thường quy Glucosamine cho thoái hóa khớp gối/háng vì các thử nghiệm độc lập chất lượng cao cho thấy hiệu quả gần tương đương giả dược; dạng Glucosamine Sulfate tinh thể có vài nghiên cứu nhỏ cho lợi ích nhẹ hơn dạng HCl.",
    "interactions": "Cảnh báo quan trọng: Glucosamine/Chondroitin có thể làm tăng chỉ số INR và nguy cơ chảy máu ở người đang dùng thuốc chống đông Warfarin. Cần theo dõi nhẹ đường huyết ở người đái tháo đường.",
    "whoNeeds": "Đa số người thoái hóa khớp nên ưu tiên tập cơ tứ đầu đùi và giảm cân (Mức A) thay vì đặt kỳ vọng vào Glucosamine; người dùng Warfarin hoặc dị ứng tôm cua cần tránh.",
    "source": "Cochrane Review on Glucosamine for Osteoarthritis (2018–2023); ACR/AF OA Guideline (2019); NIH NCCIH (2024).",
    "relatedDiseases": [
      "osteoarthritis"
    ],
    "relatedDrugs": [
      "drug-warfarin"
    ]
  },
  {
    "id": "cranberry",
    "name": "Chiết xuất Nam việt quất (Cranberry PACs)",
    "enName": "Cranberry Proanthocyanidins (PACs)",
    "tier": "Bổ trợ (Thực chứng)",
    "goals": [
      "Tiêu hóa",
      "Miễn dịch"
    ],
    "evidenceGrade": "B",
    "role": "Chứa hợp chất Proanthocyanidins loại A (PACs) giúp ức chế lông bám (P-fimbriae) của vi khuẩn E. coli lên niêm mạc bàng quang, hỗ trợ dự phòng tái phát nhiễm khuẩn đường tiết niệu (UTI).",
    "rda": "Không có RDA. Liều chuẩn hóa thường dùng trong nghiên cứu dự phòng UTI: 36 mg PACs hòa tan/ngày (dạng viên chiết xuất chuẩn hóa tốt hơn nước ép nhiều đường).",
    "ul": "An toàn cao; liều rất lớn kéo dài có thể tăng nhẹ oxalat niệu ở người có tiền sử sỏi thận canxi oxalat.",
    "deficiency": "Không phải chất thiết yếu.",
    "excessRisk": "Đau bụng nhẹ hoặc tiêu chảy nếu uống nước ép đậm đặc lượng lớn; nước ép nam việt quất đóng hộp thương mại thường chứa rất nhiều đường thêm vào (bất lợi cho người đái tháo đường).",
    "foods": [
      {
        "name": "Viên chiết xuất Cranberry chuẩn hóa PACs",
        "amount": "36 mg PACs / ngày",
        "state": "dạng uống / chế biến sẵn",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Nước ép Cranberry nguyên chất không đường",
        "amount": "240 mL / ngày (chua gắt)",
        "state": "dạng uống / chế biến sẵn",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      }
    ],
    "absorption": "Tổng quan Cochrane cập nhật 2023 (50 RCT, 8.857 người) xác nhận mức độ chắc chắn trung bình (Mức B) giúp giảm ~26–30% nguy cơ UTI tái phát ở phụ nữ bị UTI tái diễn và trẻ em — nhưng KHÔNG hiệu quả ở người lớn tuổi nằm viện, phụ nữ mang thai hay người bàng quang thần kinh, và KHÔNG dùng để điều trị đợt UTI đang cấp.",
    "interactions": "Bằng chứng về tương tác với Warfarin còn mâu thuẫn; người dùng Warfarin hoặc có tiền sử sỏi thận oxalat nên hỏi bác sĩ trước khi uống liều đậm đặc.",
    "whoNeeds": "Phụ nữ khỏe mạnh bị viêm bàng quang tái phát nhiều lần muốn thêm giải pháp dự phòng không kháng sinh song song với uống đủ nước.",
    "source": "Cochrane Database of Systematic Reviews (Williams et al., CD001321, 2023); NIH NCCIH; EAU 2024.",
    "relatedDiseases": [
      "uti",
      "kidney-stones"
    ],
    "relatedDrugs": [
      "drug-warfarin"
    ]
  },
  {
    "id": "ginger",
    "name": "Gừng chuẩn hóa (Ginger)",
    "enName": "Ginger (Zingiber officinale)",
    "tier": "Bổ trợ (Thực chứng)",
    "goals": [
      "Tiêu hóa"
    ],
    "evidenceGrade": "B",
    "role": "Chứa gingerol và shogaol tác động lên thụ thể serotonin (5-HT3) tại đường tiêu hóa giúp đẩy nhanh làm rỗng dạ dày và giảm buồn nôn (bằng chứng mạnh tập trung ở ốm nghén thai kỳ và buồn nôn sau hóa trị), đồng thời hỗ trợ ở mức trung bình cho say tàu xe và đau bụng kinh nguyên phát.",
    "rda": "Không có RDA. Liều hiệu quả trong các RCT: 1.000 mg/ngày chia 2–4 lần (tối đa 1.000 mg/ngày ở phụ nữ mang thai; 1.000–2.000 mg/ngày cho đau bụng kinh).",
    "ul": "Không vượt quá 4 g gừng khô/ngày ở người lớn khỏe mạnh (≤1 g/ngày trong thai kỳ).",
    "deficiency": "Không phải chất thiết yếu.",
    "excessRisk": "Liều cao gây ợ nóng, nóng rát dạ dày hoặc tiêu chảy nhẹ (có thể làm nặng triệu chứng ở người trào ngược GERD nặng).",
    "foods": [
      {
        "name": "Gừng tươi thái lát pha trà ấm (1–2 lát ~2–4g)",
        "amount": "An toàn, dễ dùng hằng ngày",
        "state": "dạng uống / chế biến sẵn",
        "serving": "1 khẩu phần ~100g chín (bằng lòng bàn tay)"
      },
      {
        "name": "Viên chiết xuất gừng chuẩn hóa",
        "amount": "250–500 mg / lần",
        "state": "dạng uống / chế biến sẵn",
        "serving": "Theo liều chuẩn trên nhãn sản phẩm"
      }
    ],
    "absorption": "Dùng trà gừng ấm nhạt hoặc viên gừng chia nhỏ liều trong ngày để tránh kích ứng dạ dày.",
    "interactions": "Liều bổ sung cao có thể cộng hưởng nhẹ nguy cơ chảy máu với thuốc chống đông (Warfarin) và thuốc kháng tiểu cầu; thận trọng ở người có sỏi mật đang đau.",
    "whoNeeds": "Giải pháp thực chứng Mức A an toàn cho phụ nữ ốm nghén nhẹ (≤1 g/ngày theo ACOG), người hay say tàu xe và người khó tiêu chậm tiêu không kèm loét dạ dày.",
    "source": "ACOG Practice Bulletin No. 189 (2018); Cochrane Reviews (2015–2021); NIH NCCIH (2024).",
    "relatedDiseases": [
      "gerd"
    ],
    "relatedDrugs": [
      "drug-warfarin",
      "drug-nsaids"
    ]
  },
  {
    "id": "glycine",
    "name": "Glycine",
    "enName": "Glycine Amino Acid",
    "tier": "Bổ trợ (Bằng chứng yếu)",
    "goals": [
      "Giấc ngủ"
    ],
    "evidenceGrade": "C",
    "role": "Acid amin không thiết yếu tham gia tổng hợp collagen, glutathione (chống oxy hóa nội sinh) và tác động lên thụ thể NMDA vùng hạ đồi giúp hạ nhẹ thân nhiệt lõi ngoại vi, hỗ trợ đi vào giấc ngủ nhanh hơn ở vài nghiên cứu nhỏ.",
    "rda": "Không có RDA (cơ thể tự tổng hợp và nhận ~2–3 g/ngày từ thực phẩm giàu đạm). Liều dùng trong các thử nghiệm giấc ngủ nhỏ: 3 g uống trước ngủ 30–60 phút.",
    "ul": "Dung nạp tốt trong các thử nghiệm ngắn hạn (tới 9 g/ngày), nhưng bằng chứng lâm sàng quy mô lớn còn hạn chế.",
    "deficiency": "Hiếm gặp ở người ăn đủ đạm.",
    "excessRisk": "Thường an toàn, đôi khi gây khó chịu dạ dày nhẹ.",
    "foods": [
      {
        "name": "Thịt gà, thịt lợn, cá, trứng, đậu nành",
        "amount": "1,0–2,0 g / 100g",
        "state": "nấu chín (hấp/luộc/xào nhẹ)",
        "serving": "1–2 quả trứng vừa (~50–100g)"
      },
      {
        "name": "Bột Collagen Peptides / Gelatin",
        "amount": "Chứa ~20–25% Glycine",
        "state": "dạng uống / chế biến sẵn",
        "serving": "Khẩu phần tham chiếu ~100g"
      }
    ],
    "absorption": "Tan tốt trong nước, vị ngọt nhẹ tự nhiên; có thể kết hợp qua Magnesium Glycinate.",
    "interactions": "Có thể làm giảm hiệu quả thuốc chống loạn thần Clozapine (cần tránh dùng chung).",
    "whoNeeds": "Bằng chứng còn ở Mức C (cỡ mẫu nhỏ tại Nhật Bản); có thể cân nhắc thử ngắn hạn nếu khó ngủ nhẹ nhưng không thay thế vệ sinh giấc ngủ và CBT-I.",
    "source": "NIH PubMed Clinical Trials on Glycine & Sleep (2012–2023); Examine Evidence Review (2024).",
    "relatedDiseases": [
      "insomnia"
    ],
    "relatedDrugs": []
  },
  {
    "id": "nac",
    "name": "N-Acetylcysteine (NAC)",
    "enName": "N-Acetylcysteine",
    "tier": "Bổ trợ (Thực chứng)",
    "goals": [
      "Miễn dịch"
    ],
    "evidenceGrade": "B",
    "role": "Tiền chất trực tiếp tái tạo Glutathione nội sinh và cắt đứt cầu nối disulfide trong chất nhầy đờm: là thuốc giải độc chuẩn vàng Mức A khi ngộ độc Paracetamol tại bệnh viện, và có bằng chứng Mức B giúp làm loãng đờm, giảm nhẹ tần suất đợt cấp ở người COPD có nhiều đờm.",
    "rda": "Không có RDA. Liều long đờm/hỗ trợ COPD trong nghiên cứu: 600 mg × 1–2 lần/ngày theo tư vấn bác sĩ.",
    "ul": "Liều uống 600–1.200 mg/ngày thường dung nạp tốt; liều cao hơn cần theo dõi y khoa.",
    "deficiency": "Không phải chất dinh dưỡng thiết yếu.",
    "excessRisk": "Buồn nôn, đau bụng, mùi lưu huỳnh nhẹ; có thể gây co thắt phế quản hiếm gặp ở người hen phế quản nhạy cảm (đặc biệt dạng khí dung).",
    "foods": [
      {
        "name": "Thuốc / viên bổ sung N-Acetylcysteine",
        "amount": "200–600 mg / gói hoặc viên",
        "state": "dạng uống / chế biến sẵn",
        "serving": "Theo liều chuẩn trên nhãn sản phẩm"
      }
    ],
    "absorption": "Uống sau bữa ăn với nhiều nước lọc để tăng hiệu quả làm loãng dịch tiết đường thở.",
    "interactions": "Không uống đồng thời với thuốc giảm ho ức chế phản xạ ho (như Codeine, Dextromethorphan) vì làm ứ đọng đờm loãng trong phổi; có thể tăng tác dụng giãn mạch/đau đầu khi dùng chung Nitroglycerin.",
    "whoNeeds": "Hữu ích có mục tiêu cho người ho đờm đặc hoặc người COPD có đợt cấp thường xuyên (theo chỉ định bác sĩ hô hấp); người khỏe mạnh không cần uống hằng ngày để 'giải độc'.",
    "source": "GOLD COPD Guidelines (2025–2026); Cochrane Review on Mucolytics (2019); NIH MedlinePlus (2024).",
    "relatedDiseases": ["copd","asthma","acute-bronchitis"],
    "relatedDrugs": []
  },
  {
    "id": "prebiotics-inulin",
    "name": "Prebiotic (Inulin / FOS / GOS)",
    "enName": "Prebiotic Fibers (Inulin, FOS, GOS)",
    "tier": "Bổ trợ (Thực chứng)",
    "goals": [
      "Tiêu hóa",
      "Miễn dịch"
    ],
    "evidenceGrade": "B",
    "role": "Chất xơ hòa tan không bị tiêu hóa ở ruột non, làm nguồn thức ăn chọn lọc nuôi lợi khuẩn đường ruột (Bifidobacterium, Lactobacillus) tạo acid béo chuỗi ngắn (SCFA như butyrate) giúp nuôi niêm mạc đại tràng, hỗ trợ đều đặn tiêu hóa và tăng hấp thu khoáng chất.",
    "rda": "Không có RDA riêng; liều phổ biến trong các nghiên cứu lâm sàng là 3–8 g/ngày (nên ưu tiên từ thực phẩm tự nhiên giàu chất xơ trước khi dùng bột bổ sung).",
    "ul": "Không có UL độc tính, nhưng dùng >10–15 g/ngày dạng bột tinh chế rất dễ gây chướng bụng, đầy hơi và tiêu chảy thẩm thấu.",
    "deficiency": "Khẩu phần thiếu rau củ, hành tỏi, ngũ cốc nguyên cám và đậu đỗ làm giảm đa dạng hệ vi sinh đường ruột.",
    "excessRisk": "Gây đầy hơi, đau quặn bụng, sôi ruột — đặc biệt nặng ở người mắc Hội chứng ruột kích thích (IBS) nhạy cảm nhóm FODMAP.",
    "foods": [
      {
        "name": "Tỏi, hành tây, hành lá",
        "amount": "9–16 g chất xơ prebiotic / 100g",
        "state": "sống / chín nhẹ",
        "serving": "2–3 tép tỏi hoặc 1/2 củ hành tây"
      },
      {
        "name": "Chuối xanh / chuối vừa chín tới",
        "amount": "Giàu tinh bột kháng & FOS",
        "state": "sống",
        "serving": "1 quả vừa (~100g)"
      },
      {
        "name": "Yến mạch nguyên cám & Đậu nành/đậu đen",
        "amount": "Beta-glucan & GOS dồi dào",
        "state": "chín",
        "serving": "1 bát cháo yến mạch hoặc 1/2 bát đậu nấu chín"
      }
    ],
    "absorption": "Bắt đầu từ liều nhỏ (2–3 g/ngày) rồi tăng chậm trong 1–2 tuần kèm uống đủ nước để hệ vi sinh thích nghi và giảm sinh hơi.",
    "interactions": "Người bị IBS đang ăn chế độ Low-FODMAP cần tránh bột Inulin/FOS tinh chế trong giai đoạn loại trừ; uống cách thuốc hấp thu nhạy cảm 1–2 giờ nếu dùng dạng bột xơ.",
    "whoNeeds": "Người ăn ít rau củ, táo bón chức năng nhẹ hoặc đang phục hồi hệ vi sinh sau đợt kháng sinh (không dùng tùy tiện ở người IBS dễ đầy hơi).",
    "source": "ISAPP Consensus Statement on Prebiotics; World Gastroenterology Organisation (WGO) 2023; Monash University FODMAP.",
    "relatedDiseases": [
      "ibs",
      "hemorrhoids",
      "t2dm"
    ],
    "relatedDrugs": [
      "drug-macrolide-betalactam"
    ]
  },
  {
    "id": "whey-soy-protein",
    "name": "Đạm Whey & Đạm thực vật chuẩn hóa (Đậu nành / Đậu Hà Lan)",
    "enName": "Whey & Plant Protein Isolates (Soy / Pea)",
    "tier": "Bổ trợ (Thực chứng)",
    "goals": [
      "Xương khớp",
      "Năng lượng"
    ],
    "evidenceGrade": "A",
    "role": "Nguồn đạm hoàn chỉnh giàu acid amin thiết yếu (đặc biệt Leucine ≥2–3 g/lần dùng) giúp đạt đủ tổng nhu cầu protein hằng ngày, hỗ trợ tăng/duy trì khối cơ khi tập kháng lực và phòng chống mất cơ tuổi già (Sarcopenia).",
    "rda": "Chỉ là thực phẩm bổ sung tiện lợi để lấp khoảng thiếu so với tổng mục tiêu Protein (0,8–1,6 g/kg/ngày tùy tuổi và mức vận động); mỗi khẩu phần thường cung cấp 20–25 g đạm.",
    "ul": "Người khỏe mạnh có chức năng thận bình thường dung nạp an toàn tổng đạm đến 2,0 g/kg/ngày; không nên lạm dụng thay thế hoàn toàn thực phẩm tự nhiên giàu vi chất.",
    "deficiency": "Thiếu đạm kéo dài (đặc biệt ở người trên 60 tuổi ăn kém) gây teo cơ, yếu sức, tăng nguy cơ té ngã và chậm lành vết thương.",
    "excessRisk": "Người mắc bệnh thận mạn (CKD giai đoạn 3–5 chưa lọc máu) tự ý nạp đạm bột liều cao có thể làm tăng gánh nặng lọc cầu thận; Whey Concentrate dễ gây đầy bụng ở người bất dung nạp Lactose.",
    "foods": [
      {
        "name": "Whey Protein Isolate (đã lọc gần hết Lactose)",
        "amount": "24–27 g đạm / 1 muỗng (30g)",
        "state": "pha uống",
        "serving": "1 muỗng pha 250–300 mL nước"
      },
      {
        "name": "Đạm đậu nành / Đậu Hà Lan phân lập (Soy/Pea Isolate)",
        "amount": "20–24 g đạm / 1 muỗng (30g)",
        "state": "pha uống",
        "serving": "1 muỗng pha nước hoặc sữa hạt"
      },
      {
        "name": "Ức gà nạc / Đậu phụ chắc (thực phẩm thay thế tự nhiên)",
        "amount": "22–31 g đạm (gà) / 10–12 g đạm (đậu phụ) / 100g",
        "state": "chín",
        "serving": "1 miếng ức gà 100g chín hoặc 1 bìa đậu phụ vừa"
      }
    ],
    "absorption": "Ưu tiên Whey Isolate hoặc đạm thực vật nếu hay đau bụng/tiêu chảy khi uống sữa bò (bất dung nạp Lactose rất phổ biến ở người Việt). Chọn sản phẩm có kiểm nghiệm độc lập (NSF, Informed Choice, USP).",
    "interactions": "Bổ sung đạm bột không gây hại thận ở người có thận khỏe mạnh, nhưng người bệnh thận mạn (CKD) bắt buộc hỏi bác sĩ dinh dưỡng trước khi dùng.",
    "whoNeeds": "Người tập kháng lực khó ăn đủ đạm từ bữa chính, người cao tuổi ăn ít thịt cá có nguy cơ mất cơ, người ăn chay trường (dùng đạm đậu nành/đậu Hà Lan).",
    "source": "ISSN Position Stand on Protein and Exercise (2017); ESPEN Geriatrics Nutrition Guideline (2022); NIH ODS (2024).",
    "relatedDiseases": ["osteoporosis","t2dm","ckd","frailty-sarcopenia-falls"],
    "relatedDrugs": []
  },
  {
    "id": "d-mannose",
    "name": "D-Mannose (Cập nhật thử nghiệm lâm sàng lớn 2024)",
    "enName": "D-Mannose",
    "tier": "Bổ trợ (Bằng chứng yếu)",
    "goals": [
      "Tiêu hóa"
    ],
    "evidenceGrade": "C",
    "role": "Đường đơn tự nhiên từng được giả thuyết gắn vào lông bám FimH của vi khuẩn E. coli để ngăn bám vào niêm mạc bàng quang. Tuy nhiên, thử nghiệm lâm sàng ngẫu nhiên đối chứng lớn nhất từ trước đến nay (Hayward G et al., JAMA Internal Medicine 2024, 598 phụ nữ tại Anh) chứng minh D-Mannose hằng ngày KHÔNG làm giảm tỷ lệ tái phát nhiễm khuẩn đường tiết niệu (UTI) so với giả dược (51,0% so với 55,7%, P = 0,26), do đó không khuyến cáo dùng thường quy.",
    "rda": "Không có RDA và hiện không còn được khuyến cáo là biện pháp dự phòng UTI hiệu quả ở mức chứng cứ mạnh.",
    "ul": "Liều 2 g/ngày thường dung nạp được nhưng liều cao dễ gây tiêu chảy, đầy hơi.",
    "deficiency": "Không phải chất thiết yếu; cơ thể không bị thiếu hụt D-Mannose.",
    "excessRisk": "Gây tiêu chảy lỏng, chướng bụng; người đái tháo đường cần theo dõi đường huyết nếu dùng kéo dài. Rủi ro lớn nhất là người bệnh tự uống D-Mannose thay vì đi khám kháng sinh khi đang nhiễm trùng tiết niệu cấp gây viêm đài bể thận.",
    "foods": [
      {
        "name": "Nam việt quất (Cranberry), táo, cam, đào",
        "amount": "Hàm lượng tự nhiên rất nhỏ",
        "state": "tươi / sống",
        "serving": "1 khẩu phần trái cây tươi (~100g)"
      },
      {
        "name": "Bột D-Mannose bổ sung (cân nhắc kỹ hiệu quả)",
        "amount": "2 g / ngày trong thử nghiệm RCT 2024",
        "state": "pha uống",
        "serving": "Theo tư vấn bác sĩ — không thay thế điều trị chuẩn"
      }
    ],
    "absorption": "Hấp thu nhanh và bài tiết nguyên dạng qua nước tiểu; không có lợi ích điều trị đợt UTI đang cấp tính.",
    "interactions": "Không dùng thay thế kháng sinh khi đã có tiểu buốt, tiểu rắt, sốt hoặc đau hông lưng.",
    "whoNeeds": "Hiện không khuyến cáo dùng thường quy để ngừa UTI tái phát dựa trên bằng chứng RCT 2024; ưu tiên uống đủ nước, vệ sinh tiết niệu chuẩn, Estrogen đặt tại chỗ (ở phụ nữ sau mãn kinh) hoặc trao đổi bác sĩ tiết niệu.",
    "source": "Hayward G et al., JAMA Internal Medicine (2024 — D-Mannose for Prevention of Recurrent UTI); NICE; AUA.",
    "relatedDiseases": [
      "uti"
    ],
    "relatedDrugs": []
  },
  {
    "id": "potassium-citrate",
    "name": "Kali Citrate (Dự phòng sỏi thận tái phát)",
    "enName": "Potassium Citrate",
    "tier": "Bổ trợ (Thực chứng)",
    "goals": [
      "Tim mạch"
    ],
    "evidenceGrade": "A",
    "role": "Muối kiềm có bằng chứng Mức A (AUA / EAU) giúp tăng nồng độ Citrate trong nước tiểu (chất ức chế kết tinh canxi tự nhiên mạnh nhất) và nâng pH nước tiểu, ngăn ngừa hiệu quả tái phát sỏi Canxi Oxalat ở người hạ citrate niệu và hòa tan/ngừa sỏi Acid Uric.",
    "rda": "Dạng thuốc/bổ sung điều trị dự phòng sỏi thường 20–60 mEq/ngày chia 2–3 lần theo chỉ định bác sĩ tiết niệu và kết quả xét nghiệm nước tiểu 24 giờ; nguồn tự nhiên hỗ trợ là nước chanh tươi pha loãng không đường.",
    "ul": "Viên bổ sung Kali không kê đơn tại nhiều nước giới hạn ≤99 mg/viên vì nguy cơ tăng Kali máu nếu tự uống liều cao.",
    "deficiency": "Hạ Citrate niệu là một trong những bất thường chuyển hóa hay gặp nhất ở người bị sỏi thận tái phát nhiều lần.",
    "excessRisk": "NGUY HIỂM tăng Kali máu gây loạn nhịp tim ở người suy thận mạn (eGFR giảm) hoặc người đang uống thuốc giữ Kali (ACEi, ARB, Spironolactone); dạng viên phóng thích chậm có thể gây kích ứng dạ dày nếu uống lúc đói.",
    "foods": [
      {
        "name": "Nước cốt chanh tươi / chanh vàng pha loãng không đường",
        "amount": "Giàu acid citric tự nhiên (~4–5g citrate/100 mL cốt chanh)",
        "state": "tươi pha uống",
        "serving": "1–2 quả chanh pha 1 lít nước lọc uống trong ngày"
      },
      {
        "name": "Cam, quýt, bưởi tươi nguyên múi",
        "amount": "Cung cấp Citrate & Kali tự nhiên",
        "state": "sống",
        "serving": "1 quả cam vừa (~150g)"
      }
    ],
    "absorption": "Uống viên Kali Citrate ngay TRONG HOẶC SAU BỮA ĂN với nhiều nước để giảm kích ứng dạ dày; không nhai/nghiền viên giải phóng kéo dài.",
    "interactions": "CHỐNG CHỈ ĐỊNH tự ý phối hợp với thuốc hạ áp ACEi/ARB, lợi tiểu giữ Kali (Spironolactone) hoặc khi suy thận mạn do nguy cơ tăng Kali máu nặng.",
    "whoNeeds": "Người có tiền sử sỏi thận Canxi Oxalat hoặc sỏi Acid Uric tái phát (đặc biệt khi xét nghiệm thấy citrate niệu thấp hoặc pH nước tiểu quá acid) — cần dùng theo chỉ định bác sĩ.",
    "source": "AUA Medical Management of Kidney Stones Guideline; EAU Urolithiasis Guidelines (2024); Cochrane Review.",
    "relatedDiseases": [
      "kidney-stones",
      "gout",
      "ckd"
    ],
    "relatedDrugs": [
      "drug-acei-arb",
      "drug-diuretics"
    ]
  },
  {
    "id": "taurine",
    "name": "Taurine (Acid amin chứa lưu huỳnh)",
    "enName": "Taurine",
    "tier": "Bổ trợ (Bằng chứng yếu)",
    "goals": [
      "Tim mạch",
      "Năng lượng"
    ],
    "evidenceGrade": "C",
    "role": "Acid amin bán thiết yếu có nhiều ở cơ tim, võng mạc và cơ xương, tham gia điều hòa canxi tế bào và muối mật. Các phân tích gộp quy mô nhỏ gợi ý bổ sung Taurine có thể giảm nhẹ huyết áp tâm thu và hỗ trợ dung nạp vận động, nhưng bằng chứng RCT quy mô lớn dài hạn trên người còn sơ bộ — chưa có bằng chứng kéo dài tuổi thọ ở người như một số tin đồn từ nghiên cứu trên chuột.",
    "rda": "Không có RDA (cơ thể người lớn khỏe mạnh tự tổng hợp được từ Cysteine/Methionine và nhận từ thịt, cá, hải sản). Liều nghiên cứu thường 1–3 g/ngày.",
    "ul": "EFSA đánh giá mức bổ sung đến 3–6 g/ngày ở người lớn khỏe mạnh có độ an toàn tốt; tuy nhiên KHÔNG nên nạp Taurine qua nước tăng lực.",
    "deficiency": "Rất hiếm ở người ăn đa dạng; người ăn chay trường kéo dài có nồng độ Taurine huyết tương thấp hơn nhưng chưa rõ hậu quả lâm sàng.",
    "excessRisk": "Taurine tinh khiết ít độc tính, nhưng nước tăng lực chứa Taurine lại chứa rất nhiều đường tinh luyện và Caffeine liều cao gây hồi hộp, tăng huyết áp, rối loạn nhịp tim và béo phì.",
    "foods": [
      {
        "name": "Sò điệp, hàu, nghêu, mực, tôm",
        "amount": "150–800 mg / 100g",
        "state": "chín",
        "serving": "100g hải sản hấp/luộc chín"
      },
      {
        "name": "Thịt đùi gà, thịt bò, cá biển",
        "amount": "40–170 mg / 100g",
        "state": "chín",
        "serving": "100g thịt/cá chín"
      }
    ],
    "absorption": "Hấp thu tốt qua đường tiêu hóa; ưu tiên nguồn thực phẩm tự nhiên từ hải sản và cá biển thay vì nước tăng lực đóng lon.",
    "interactions": "Thận trọng nếu đang dùng thuốc hạ áp hoặc Lithium (hỏi bác sĩ trước khi tự bổ sung liều cao).",
    "whoNeeds": "Người lớn khỏe mạnh ăn đủ đạm động vật/hải sản không cần bổ sung; không nên dùng nước tăng lực để lấy Taurine.",
    "source": "EFSA Safety Assessment of Taurine (2009–2015); Mayo Clinic (2024); Hypertension Systematic Reviews (2023).",
    "relatedDiseases": [
      "hypertension",
      "heart-failure"
    ],
    "relatedDrugs": [
      "drug-ccb-betablocker"
    ]
  },
  {
    "id": "sports-electrolytes",
    "name": "Điện giải vận động (Natri – Kali – Magie khi tập cường độ cao)",
    "enName": "Sports Electrolytes (Sodium / Potassium)",
    "tier": "Bổ trợ (Thực chứng)",
    "goals": [
      "Năng lượng",
      "Tim mạch"
    ],
    "evidenceGrade": "A",
    "role": "Bù lượng Natri và nước mất qua mồ hôi trong các buổi vận động kéo dài >60–90 phút hoặc tập ngoài trời nắng nóng ẩm tại Việt Nam, giúp duy trì thể tích huyết tương, phòng chuột rút do mất muối và tránh hạ Natri máu do uống quá nhiều nước lọc thuần khi chạy marathon.",
    "rda": "Chỉ cần bổ sung khi vận động mạnh >60 phút hoặc ra mồ hôi rất nhiều: khoảng 300–700 mg Natri/giờ tập (tùy tốc độ đổ mồ hôi và thời tiết).",
    "ul": "Người ít vận động KHÔNG cần uống nước điện giải hằng ngày vì làm dư thừa Natri (trần WHO <2.000 mg Natri = <5 g muối/ngày) và tăng huyết áp.",
    "deficiency": "Chạy bộ đường dài/đạp xe trời nóng chỉ uống nước lọc không bù muối có thể gây hạ Natri máu vận động (EAH) nguy hiểm.",
    "excessRisk": "Uống nước thể thao nhiều đường/muối khi không tập nặng gây tăng cân, tăng đường huyết và làm nặng thêm tăng huyết áp hoặc suy tim.",
    "foods": [
      {
        "name": "Viên sủi / gói điện giải thể thao ít đường",
        "amount": "250–500 mg Natri + 100–200 mg Kali / gói",
        "state": "pha uống",
        "serving": "1 gói pha 500 mL nước lọc khi tập >60 phút"
      },
      {
        "name": "Nước dừa tươi thêm 1 nhúm nhỏ muối ăn",
        "amount": "~500 mg Kali + ~200 mg Natri / cốc",
        "state": "tươi uống",
        "serving": "1 cốc 300 mL sau tập trời nóng"
      }
    ],
    "absorption": "Uống từng ngụm nhỏ rải đều mỗi 15–20 phút trong buổi tập kéo dài thay vì đợi khát mới uống ồ ạt.",
    "interactions": "Người tăng huyết áp, suy tim hoặc bệnh thận mạn KHÔNG tự dùng gói điện giải giàu Natri/Kali khi không tập nặng hoặc chưa hỏi bác sĩ.",
    "whoNeeds": "Người chạy bộ, đạp xe, chơi thể thao ngoài trời >60 phút ra mồ hôi nhiều hoặc người lao động ngoài trời nắng nóng; người tập gym nhẹ <60 phút trong phòng mát chỉ cần nước lọc.",
    "source": "ACSM Position Stand on Exercise and Fluid Replacement (2007–2021); WHO Sodium Guidelines (2023).",
    "relatedDiseases": [
      "hypertension",
      "heart-failure"
    ],
    "relatedDrugs": [
      "drug-diuretics",
      "drug-acei-arb"
    ]
  },
  {
    "id": "milk-thistle-silymarin",
    "name": "Cây kế sữa / Silymarin (Nhóm 'Giải độc gan' — Cần tỉnh táo)",
    "enName": "Milk Thistle (Silymarin)",
    "tier": "Bổ trợ (Bằng chứng yếu)",
    "goals": [
      "Tiêu hóa"
    ],
    "evidenceGrade": "C",
    "role": "Thảo dược chứa Silymarin được quảng cáo rầm rộ tại Việt Nam là 'bổ gan, giải độc gan, uống rượu không hại gan'. Tuy nhiên, đánh giá hệ thống của Cochrane và NCCIH (NIH) khẳng định: KHÔNG có bằng chứng thuyết phục cho thấy Silymarin chữa khỏi viêm gan B/C, làm giảm tỷ lệ tử vong ở bệnh gan do rượu hay thay thế được việc bỏ rượu và điều trị y khoa chuẩn.",
    "rda": "Không có RDA và không nằm trong phác đồ điều trị chuẩn của AASLD/WHO cho viêm gan virus hay gan nhiễm mỡ MASLD.",
    "ul": "Liều 140–420 mg/ngày thường dung nạp nhẹ nhưng không nên coi là 'lá chắn' để tiếp tục uống rượu bia.",
    "deficiency": "Không phải dưỡng chất thiết yếu.",
    "excessRisk": "Có thể gây tiêu chảy nhẹ, buồn nôn, dị ứng (ở người dị ứng họ Cúc); rủi ro lớn nhất là tạo cảm giác an toàn giả tạo khiến người bệnh viêm gan B/C bỏ thuốc kháng virus hoặc tiếp tục uống rượu.",
    "foods": [
      {
        "name": "Thực phẩm bảo vệ gan thực chứng thực sự: Cà phê đen không đường, rau họ cải, cá béo",
        "amount": "Cà phê 2–3 tách/ngày có bằng chứng giảm nguy cơ xơ hóa gan",
        "state": "pha uống / chín",
        "serving": "Thay thế tốt hơn viên 'giải độc gan' quảng cáo"
      }
    ],
    "absorption": "Sinh khả dụng đường uống của Silymarin tự nhiên rất thấp.",
    "interactions": "Có thể tương tác với một số thuốc chuyển hóa qua men gan CYP2C9 (như Warfarin, Losartan) và thuốc hạ đường huyết (cần báo bác sĩ nếu đang điều trị bệnh nền).",
    "whoNeeds": "Không khuyến cáo dùng để 'giải độc rượu' hay thay thuốc trị viêm gan. Cách bảo vệ gan duy nhất có bằng chứng Mức A là ngưng rượu bia, giảm 7–10% cân nặng nếu gan nhiễm mỡ (MASLD), tiêm phòng Viêm gan B và điều trị thuốc kháng virus đúng chỉ định.",
    "source": "NCCIH (NIH) Milk Thistle Fact Sheet (2024); Cochrane Review on Milk Thistle for Alcoholic and/or Hepatitis B or C Liver Diseases; AASLD.",
    "relatedDiseases": ["masld","hepatitis-b","hepatitis-c","cirrhosis-ald"],
    "relatedDrugs": [
      "drug-warfarin"
    ]
  },
  {
    "id": "cordyceps",
    "name": "Đông trùng hạ thảo (Cordyceps — Bằng chứng lâm sàng còn yếu)",
    "enName": "Cordyceps (C. sinensis / C. militaris)",
    "tier": "Bổ trợ (Bằng chứng yếu)",
    "goals": [
      "Miễn dịch",
      "Năng lượng"
    ],
    "evidenceGrade": "C",
    "role": "Loại nấm ký sinh được bán với giá rất cao tại Việt Nam kèm nhiều lời quảng cáo 'tăng miễn dịch, bổ thận, hỗ trợ trị ung thư'. Thực tế theo Memorial Sloan Kettering Cancer Center (MSKCC) và NCCIH: phần lớn dữ liệu tích cực mới dừng ở thí nghiệm ống nghiệm/động vật; các thử nghiệm trên người rất nhỏ, chất lượng thấp và KHÔNG có bằng chứng chứng minh chữa ung thư, phục hồi suy thận hay kéo dài tuổi thọ.",
    "rda": "Không có RDA hay liều lâm sàng chuẩn hóa được công nhận quốc tế.",
    "ul": "Chưa xác lập ngưỡng an toàn dài hạn; sản phẩm trôi nổi có nguy cơ nhiễm kim loại nặng (chì, asen) hoặc bị làm giả.",
    "deficiency": "Không phải chất thiết yếu.",
    "excessRisk": "Tốn kém tài chính lớn; nguy cơ ngộ độc chì/asen ở hàng không kiểm định; có thể kích thích miễn dịch bất lợi ở người bệnh tự miễn hoặc gây hạ đường huyết/chảy máu khi phối hợp thuốc.",
    "foods": [
      {
        "name": "Nấm ăn thông thường (nấm hương, nấm đông cô, nấm rơm) & chế độ ăn cân bằng",
        "amount": "Giàu chất xơ, vitamin nhóm B và beta-glucan tự nhiên an toàn, chi phí thấp",
        "state": "chín",
        "serving": "100g nấm nấu chín trong bữa ăn hằng ngày"
      }
    ],
    "absorption": "Hàm lượng hoạt chất (cordycepin, adenosine) biến thiên cực lớn giữa các sản phẩm thương mại do thiếu tiêu chuẩn kiểm soát đồng nhất.",
    "interactions": "Thận trọng khi đang dùng thuốc chống đông/kháng tiểu cầu (Warfarin, DOACs, Aspirin), thuốc hạ đường huyết hoặc thuốc ức chế miễn dịch (ghép tạng, bệnh tự miễn).",
    "whoNeeds": "Không khuyến cáo mua dùng cho mục đích chữa bệnh mạn tính, suy thận hay ung thư. Nếu người khỏe mạnh muốn dùng như thực phẩm/trà thì chỉ chọn nguồn kiểm định kim loại nặng rõ ràng và không kỳ vọng tác dụng chữa bệnh.",
    "source": "MSKCC About Herbs: Cordyceps (2024); Cochrane Review on Cordyceps for Chronic Kidney Disease (chất lượng bằng chứng rất thấp).",
    "relatedDiseases": [
      "ckd"
    ],
    "relatedDrugs": [
      "drug-warfarin",
      "drug-doacs",
      "drug-corticosteroids"
    ]
  },
  {
    "id": "ginseng-reishi",
    "name": "Nhân sâm & Nấm Linh chi (Cần lưu ý tương tác thuốc)",
    "enName": "Panax Ginseng & Reishi Mushroom (Ganoderma)",
    "tier": "Bổ trợ (Bằng chứng yếu)",
    "goals": [
      "Năng lượng",
      "Miễn dịch"
    ],
    "evidenceGrade": "C",
    "role": "Hai thảo dược quà biếu phổ biến nhất tại Việt Nam cho người cao tuổi. Theo NCCIH và MSKCC: Nhân sâm có bằng chứng yếu–khiêm tốn giúp giảm nhẹ cảm giác mệt mỏi ngắn hạn, nhưng KHÔNG chữa khỏi bệnh tim mạch, tiểu đường hay ung thư; Nấm Linh chi thiếu dữ liệu thử nghiệm lâm sàng mạnh trên người và đã có báo cáo ca tổn thương gan (DILI) liên quan đến dạng bột bào tử/chiết xuất linh chi.",
    "rda": "Không có RDA; không dùng thường quy thay thế thuốc điều trị bệnh nền.",
    "ul": "Nhân sâm dùng kéo dài >3 tháng dễ gây mất ngủ, bồn chồn, tăng huyết áp nhẹ hoặc đau đầu.",
    "deficiency": "Không phải dưỡng chất thiết yếu.",
    "excessRisk": "Nguy cơ tương tác thuốc rất cao ở người cao tuổi đang uống nhiều thuốc tim mạch/tiểu đường; một số báo cáo y văn ghi nhận tổn thương gan cấp với chế phẩm bột nấm Linh chi.",
    "foods": [
      {
        "name": "Trà xanh / Nước lọc & Ngủ đủ giấc + Vận động Zone 2",
        "amount": "Bằng chứng Mức A cải thiện năng lượng và miễn dịch bền vững",
        "state": "sinh hoạt",
        "serving": "150 phút vận động/tuần + ngủ 7–9 giờ/đêm"
      }
    ],
    "absorption": "Thành phần hoạt chất (ginsenoside) khác biệt rất lớn giữa sâm tươi, hồng sâm và viên chiết xuất.",
    "interactions": "TƯƠNG TÁC MẠNH: Nhân sâm có thể làm GIẢM tác dụng Warfarin (tăng nguy cơ cục máu đông), gây hạ đường huyết khi uống cùng Insulin/Sulfonylurea và làm tăng huyết áp nhẹ; Nấm Linh chi có thể tăng nguy cơ chảy máu khi dùng cùng Warfarin/DOACs/Aspirin.",
    "whoNeeds": "Người đang uống thuốc chống đông, thuốc tiểu đường, thuốc hạ áp, chuẩn bị phẫu thuật (cần ngưng trước mổ ít nhất 1–2 tuần) hoặc phụ nữ mang thai KHÔNG nên tự ý uống nhân sâm/linh chi làm quà biếu.",
    "source": "NCCIH (NIH) Asian Ginseng Fact Sheet; MSKCC About Herbs: Reishi Mushroom (2024); LiverTox (NIH).",
    "relatedDiseases": [
      "hypertension",
      "t2dm",
      "insomnia"
    ],
    "relatedDrugs": [
      "drug-warfarin",
      "drug-doacs",
      "drug-antiplatelets",
      "drug-sulfonylurea-sglt2i"
    ]
  },
  {
    "id": "shark-cartilage",
    "name": "Sụn vi cá mập (Không khuyến cáo theo thực chứng)",
    "enName": "Shark Cartilage",
    "tier": "Bổ trợ (Bằng chứng yếu)",
    "goals": [
      "Xương khớp"
    ],
    "evidenceGrade": "C",
    "role": "Thường được tiếp thị hỗ trợ 'tái tạo sụn khớp' hoặc 'ức chế mạch máu nuôi khối u'. Viện Ung thư Quốc gia Hoa Kỳ (NCI) và các thử nghiệm pha III quy mô lớn đã chứng minh sụn vi cá mập HOÀN TOÀN KHÔNG có hiệu quả điều trị ung thư; đối với thoái hóa khớp, bằng chứng lâm sàng cũng rất yếu và không vượt trội phương pháp chuẩn (giảm cân, tập mạnh cơ quanh khớp).",
    "rda": "KHÔNG khuyến cáo sử dụng.",
    "ul": "Dùng liều cao có thể gây tăng Canxi máu, rối loạn tiêu hóa và phơi nhiễm độc tố sinh học biển.",
    "deficiency": "Không phải dưỡng chất thiết yếu.",
    "excessRisk": "Cá mập đứng đầu chuỗi thức ăn biển nên sụn dễ tích tụ thủy ngân và độc tố thần kinh BMAA; ngoài ra còn góp phần đe dọa tuyệt chủng loài cá mập.",
    "foods": [
      {
        "name": "Cá biển nhỏ giàu Omega-3 (cá trích, cá nục, cá hồi) & Tập kháng lực cơ tứ đầu đùi",
        "amount": "An toàn, ít thủy ngân và có bằng chứng Mức A bảo vệ khớp",
        "state": "chín / vận động",
        "serving": "2–3 bữa cá biển/tuần + tập cơ khớp 2–3 buổi/tuần"
      }
    ],
    "absorption": "Các protein kích thước lớn trong sụn vi cá mập bị phân giải ở dạ dày trước khi đến được khớp hay khối u.",
    "interactions": "Tránh dùng cho người có nồng độ Canxi máu cao, bệnh thận mạn hoặc đang điều trị ung thư.",
    "whoNeeds": "Không có nhóm đối tượng nào được khuyến cáo dùng sụn vi cá mập; người thoái hóa khớp nên ưu tiên kiểm soát cân nặng, vật lý trị liệu và phác đồ của bác sĩ cơ xương khớp.",
    "source": "National Cancer Institute (NCI) PDQ Cartilage Summary (2023); NIH NCCIH (2024); OARSI (2019).",
    "relatedDiseases": [
      "osteoarthritis"
    ],
    "relatedDrugs": []
  },
  {
    "id": "apple-cider-vinegar",
    "name": "Giấm táo (Apple Cider Vinegar — Tránh lạm dụng uống trực tiếp)",
    "enName": "Apple Cider Vinegar (ACV)",
    "tier": "Bổ trợ (Bằng chứng yếu)",
    "goals": [
      "Tiêu hóa",
      "Tim mạch"
    ],
    "evidenceGrade": "C",
    "role": "Chứa acid axetic (~5%). Một số nghiên cứu quy mô nhỏ gợi ý uống 1–2 thìa cà phê giấm táo pha loãng ngay trước bữa ăn giàu tinh bột có thể làm chậm nhẹ tốc độ rỗng dạ dày và giảm nhẹ đỉnh đường huyết sau ăn; tuy nhiên KHÔNG có bằng chứng mạnh giúp giảm cân bền vững hay thay thế thuốc điều trị đái tháo đường và mỡ máu.",
    "rda": "Không có RDA; nếu dùng như gia vị trộn salad hoặc pha loãng thì chỉ nên ≤15 mL (1 thìa canh)/ngày pha trong ít nhất 250 mL nước.",
    "ul": "Uống kéo dài lượng lớn hoặc uống đặc nguyên chất gây tổn thương thực quản và hạ Kali máu.",
    "deficiency": "Không phải dưỡng chất thiết yếu.",
    "excessRisk": "Mòn men răng vĩnh viễn, bỏng rát thực quản, làm nặng thêm trào ngược dạ dày (GERD) và viêm loét dạ dày; dùng nhiều kéo dài có thể gây hạ Kali máu.",
    "foods": [
      {
        "name": "Giấm táo pha làm nước sốt trộn rau sống / salad",
        "amount": "1–2 thìa cà phê (5–10 mL) pha dầu ô-liu/nước",
        "state": "pha loãng",
        "serving": "Dùng kèm đĩa rau xanh đầu bữa ăn"
      }
    ],
    "absorption": "Nếu uống pha loãng, nên uống bằng ống hút và súc miệng bằng nước lọc ngay sau đó (chờ 30 phút mới đánh răng để bảo vệ men răng).",
    "interactions": "Thận trọng khi đang dùng Insulin, Sulfonylurea (tăng nhẹ nguy cơ hạ đường huyết) hoặc thuốc lợi tiểu thải Kali (Furosemide, Thiazide — tăng nguy cơ hạ Kali máu). Tránh dùng ở người GERD, loét dạ dày hoặc liệt dạ dày do tiểu đường.",
    "whoNeeds": "Không cần uống như thuốc giảm cân; cách kiểm soát đường sau ăn an toàn và hiệu quả hơn nhiều là ăn rau trước tinh bột và đi bộ nhẹ 10–15 phút sau bữa ăn.",
    "source": "Harvard Health Publishing (2024); ADA (2025–2026); Mayo Clinic (2024).",
    "relatedDiseases": [
      "t2dm",
      "gerd",
      "hpylori"
    ],
    "relatedDrugs": [
      "drug-diuretics",
      "drug-sulfonylurea-sglt2i"
    ]
  },
  {
    "id": "spirulina",
    "name": "Tảo xoắn Spirulina (Lưu ý bẫy 'Vitamin B12 giả' & Nguồn nuôi)",
    "enName": "Spirulina (Arthrospira platensis)",
    "tier": "Bổ trợ (Bằng chứng yếu)",
    "goals": [
      "Miễn dịch",
      "Tim mạch"
    ],
    "evidenceGrade": "C",
    "role": "Vi khuẩn lam giàu protein thực vật và sắc tố phycocyanin chống oxy hóa; một số phân tích gộp nhỏ gợi ý hỗ trợ giảm nhẹ LDL-C/Triglyceride và triệu chứng viêm mũi dị ứng nhưng bằng chứng lâm sàng chất lượng cao còn hạn chế. Lưu ý cực kỳ quan trọng cho người ăn chay trường: Vitamin B12 trong Spirulina chủ yếu là dạng tương tự bất hoạt (pseudovitamin B12) KHÔNG có tác dụng sinh học ở người và có thể làm sai lệch xét nghiệm máu che giấu tình trạng thiếu B12 thực sự.",
    "rda": "Không có RDA; liều thường dùng trong nghiên cứu 1–3 g/ngày.",
    "ul": "Chưa có UL cố định; rủi ro chính đến từ chất lượng nguồn nước nuôi trồng.",
    "deficiency": "Không phải chất thiết yếu.",
    "excessRisk": "Tảo nuôi trong ao hồ tự nhiên không kiểm soát có nguy cơ nhiễm độc tố gan Microcystin, kim loại nặng (chì, thủy ngân, asen) và vi khuẩn. Chống chỉ định ở người mắc bệnh di truyền Phenylketonuria (PKU).",
    "foods": [
      {
        "name": "Bột/viên Spirulina có chứng nhận kiểm nghiệm độc lập (USP/NSF — không nhiễm Microcystin)",
        "amount": "2–3 g/ngày (~1,5–2 g đạm)",
        "state": "dạng uống",
        "serving": "Không dùng để thay thế viên Vitamin B12 ở người ăn chay trường"
      }
    ],
    "absorption": "Chỉ chọn sản phẩm công bố rõ kiểm nghiệm không chứa độc tố Microcystin và kim loại nặng.",
    "interactions": "Thận trọng ở người mắc bệnh tự miễn (Lupus, viêm khớp dạng thấp, đa xơ cứng) hoặc đang dùng thuốc ức chế miễn dịch; người ăn chay trường bắt buộc bổ sung Vitamin B12 chuẩn (Cyanocobalamin/Methylcobalamin) riêng.",
    "whoNeeds": "Không thiết yếu cho người ăn uống đa dạng; tuyệt đối không dùng Spirulina làm nguồn cung cấp Vitamin B12 cho người ăn chay trường.",
    "source": "NIH MedlinePlus Spirulina Monograph (2024); Academy of Nutrition and Dietetics (Vegetarian Diets, 2016–2024).",
    "relatedDiseases": [
      "dyslipidemia",
      "allergic-rhinitis"
    ],
    "relatedDrugs": [
      "drug-corticosteroids"
    ]
  },
  {
    "id": "lutein-zeaxanthin",
    "name": "Lutein & Zeaxanthin (Sắc tố điểm vàng mắt)",
    "enName": "Lutein & Zeaxanthin",
    "tier": "Bổ trợ (Thực chứng)",
    "goals": [
      "Tim mạch",
      "Năng lượng"
    ],
    "evidenceGrade": "A",
    "role": "Hai carotenoid tập trung đặc hiệu tại hoàng điểm võng mạc, đóng vai trò 'kính lọc ánh sáng xanh sinh học' và chống oxy hóa bảo vệ tế bào thị giác. Thử nghiệm lâm sàng lớn AREDS2 (NEI/NIH) chứng minh công thức chứa 10 mg Lutein + 2 mg Zeaxanthin giúp giảm ~25% nguy cơ tiến triển sang thoái hóa điểm vàng (AMD) giai đoạn muộn ở người đã có AMD trung bình/nặng.",
    "rda": "Chưa thiết lập RDA bắt buộc; liều thực chứng trong nghiên cứu AREDS2 là 10 mg Lutein + 2 mg Zeaxanthin/ngày (NEI/NIH 2013–2022).",
    "ul": "Chưa thiết lập UL chính thức; EFSA (2011) ước tính mức ăn vào chấp nhận được (ADI) 1 mg/kg cân nặng/ngày (~60 mg/ngày ở người 60 kg).",
    "deficiency": "Không gây bệnh thiếu hụt cấp tính, nhưng mật độ sắc tố hoàng điểm thấp liên quan tăng nguy cơ thoái hóa điểm vàng tuổi già và nhạy cảm chói sáng.",
    "excessRisk": "Liều cao kéo dài (>20–30 mg/ngày) có thể gây vàng da nhẹ lòng bàn tay/chân lành tính (carotenodermia), hết khi giảm liều.",
    "foods": [
      {
        "name": "Cải bó xôi (rau chân vịt) hoặc cải xoăn nấu chín",
        "amount": "10–15 mg Lutein + Zeaxanthin",
        "state": "chín",
        "serving": "1 bát con (~100g) xào nhẹ với dầu"
      },
      {
        "name": "Rau ngót, rau muống, cải ngọt, bông cải xanh",
        "amount": "2–5 mg",
        "state": "chín",
        "serving": "1 đĩa rau vừa (~150g)"
      },
      {
        "name": "Lòng đỏ trứng gà",
        "amount": "0,2–0,3 mg nhưng sinh khả dụng hấp thu rất cao nhờ chất béo tự nhiên",
        "state": "chín",
        "serving": "1 quả trứng"
      }
    ],
    "absorption": "Tan trong chất béo — hấp thu tăng gấp 2–3 lần khi ăn rau xanh kèm một ít dầu thực vật, bơ hoặc trứng.",
    "interactions": "An toàn cao; ít tương tác thuốc. Thuốc giảm hấp thu chất béo (Orlistat) hoặc Phytosterol liều cao có thể làm giảm nhẹ hấp thu carotenoid.",
    "whoNeeds": "Người lớn tuổi có dấu hiệu thoái hóa điểm vàng (AMD) theo công thức AREDS2, người làm việc màn hình nhiều hoặc khẩu phần ít rau lá xanh đậm.",
    "source": "NEI / NIH AREDS2 10-Year Follow-up Study (JAMA Ophthalmology, 2022); EFSA Panel on Lutein (2011); NIH ODS (2024).",
    "relatedDiseases": ["cataract","dry-eye-disease","glaucoma","amd-macular","pediatric-myopia"],
    "relatedDrugs": [
      "drug-eyedrops-steroid"
    ]
  },
  {
    "id": "plant-sterols",
    "name": "Phytosterols (Sterol & Stanol thực vật)",
    "enName": "Plant Sterols & Stanols (Phytosterols)",
    "tier": "Bổ trợ (Thực chứng)",
    "goals": [
      "Tim mạch"
    ],
    "evidenceGrade": "A",
    "role": "Hợp chất tự nhiên có cấu trúc tương tự cholesterol giúp cạnh tranh ức chế hấp thu cholesterol tại ruột non. Theo ESC/EAS (2019–2025) và EFSA, tiêu thụ đều đặn 2 g Phytosterol/ngày giúp hạ LDL-Cholesterol trung bình 7–10% (có thể cộng hưởng cùng Statin).",
    "rda": "Không phải vi chất thiết yếu; liều mục tiêu hạ mỡ máu theo ESC/EAS (2025) và AHA là 2 g/ngày (từ thực phẩm tăng cường hoặc viên uống).",
    "ul": "Khuyến cáo không vượt quá 3 g/ngày (EFSA / ESC/EAS 2025) vì không tăng thêm hiệu quả hạ LDL-C mà có thể giảm nhẹ hấp thu carotenoid.",
    "deficiency": "Không có tình trạng thiếu hụt.",
    "excessRisk": "Chống chỉ định tuyệt đối ở người mắc bệnh di truyền hiếm gặp Sitosterolemia (tăng hấp thu sterol thực vật gây xơ vữa mạch sớm).",
    "foods": [
      {
        "name": "Dầu thực vật (dầu mè, dầu cám gạo, dầu hướng dương), các loại hạt & đậu",
        "amount": "150–400 mg/ngày trong khẩu phần tự nhiên",
        "state": "tự nhiên",
        "serving": "30g hạt + 1–2 thìa dầu ăn"
      },
      {
        "name": "Sữa/sữa chua/bơ thực vật có tăng cường Phytosterol",
        "amount": "1–2 g/khẩu phần theo nhãn",
        "state": "chế biến",
        "serving": "1–2 khẩu phần cùng bữa ăn"
      }
    ],
    "absorption": "Bắt buộc dùng CÙNG bữa ăn chính có chất béo để cạnh tranh trực tiếp với cholesterol mật và thức ăn trong lòng ruột.",
    "interactions": "Có thể làm giảm nhẹ hấp thu Beta-carotene và Vitamin tan trong dầu (nên ăn kèm đủ rau củ quả màu cam/xanh đậm). An toàn khi dùng cùng Statin.",
    "whoNeeds": "Người rối loạn mỡ máu mức độ nhẹ–trung bình chưa cần dùng thuốc, người không dung nạp Statin hoặc cần giảm thêm 7–10% LDL-C bên cạnh Statin.",
    "source": "ESC/EAS Dyslipidaemias Guidelines (2019) & Focused Update (2025); EFSA Health Claim (2012); AHA (2023).",
    "relatedDiseases": ["dyslipidemia","hypertension","masld","coronary-artery-disease"],
    "relatedDrugs": [
      "drug-statin"
    ]
  },
  {
    "id": "ginkgo-biloba",
    "name": "Cao Bạch quả (Ginkgo biloba — Thận trọng tương tác xuất huyết)",
    "enName": "Ginkgo Biloba Extract (EGb 761)",
    "tier": "Bổ trợ (Bằng chứng yếu)",
    "goals": [
      "Năng lượng",
      "Tim mạch"
    ],
    "evidenceGrade": "C",
    "role": "Thảo dược cực phổ biến tại Việt Nam trong các viên 'hoạt huyết dưỡng não, trị rối loạn tiền đình'. Theo NCCIH (NIH 2024) và thử nghiệm lâm sàng lớn GEM (>3.000 người cao tuổi), Ginkgo biloba KHÔNG chứng minh được khả năng phòng ngừa sa sút trí tuệ Alzheimer hay cải thiện trí nhớ ở người khỏe mạnh; lợi ích với ù tai/chóng mặt không vượt trội giả dược rõ rệt.",
    "rda": "Không có RDA; các thử nghiệm lâm sàng thường dùng dịch chiết lá chuẩn hóa (EGb 761) 120–240 mg/ngày chia 2 lần.",
    "ul": "Chưa thiết lập UL; tuyệt đối KHÔNG ăn hạt bạch quả sống hoặc rang nhiều (chứa độc tố ginkgotoxin gây co giật).",
    "deficiency": "Không phải chất thiết yếu.",
    "excessRisk": "Gây đau đầu, rối loạn tiêu hóa, đánh trống ngực; nguy cơ quan trọng nhất là **kéo dài thời gian chảy máu** và xuất huyết nội sọ/tiêu hóa khi dùng cùng thuốc chống đông, thuốc kháng tiểu cầu hoặc trước phẫu thuật.",
    "foods": [
      {
        "name": "Dịch chiết lá chuẩn hóa (không dùng hạt tươi/chưa chế biến)",
        "amount": "120–240 mg/ngày (nếu bác sĩ cho phép)",
        "state": "chiết xuất",
        "serving": "Theo nhãn chuẩn hóa"
      }
    ],
    "absorption": "Nên uống cùng bữa ăn để giảm kích ứng dạ dày; phải ngưng ít nhất 7–14 ngày trước mọi ca phẫu thuật hoặc nhổ răng lớn.",
    "interactions": "TƯƠNG TÁC NGHIÊM TRỌNG với Warfarin, DOACs (Rivaroxaban, Apixaban, Dabigatran), Aspirin, Clopidogrel và NSAIDs (tăng nguy cơ chảy máu); có thể làm giảm ngưỡng co giật ở người động kinh.",
    "whoNeeds": "Không khuyến cáo dùng để 'phòng đột quỵ' hay 'phòng Alzheimer'. Tuyệt đối tránh tự mua dùng nếu đang uống thuốc chống đông, thuốc tim mạch hoặc sắp phẫu thuật.",
    "source": "NIH NCCIH: Ginkgo Fact Sheet (2024); GEM Randomized Controlled Trial (JAMA); Cochrane Review on Ginkgo for Dementia/Tinnitus (2022).",
    "relatedDiseases": [
      "dementia",
      "bppv-vertigo",
      "migraine"
    ],
    "relatedDrugs": [
      "drug-warfarin",
      "drug-doacs",
      "drug-antiplatelets",
      "drug-herbal-tcm"
    ]
  },
  {
    "id": "red-yeast-rice",
    "name": "Men gạo đỏ (Red Yeast Rice / Monacolin K — Cảnh báo giống Statin)",
    "enName": "Red Yeast Rice (Monacolin K)",
    "tier": "Bổ trợ (Bằng chứng yếu)",
    "goals": [
      "Tim mạch"
    ],
    "evidenceGrade": "B",
    "role": "Sản phẩm lên men gạo bằng nấm Monascus purpureus thường được quảng cáo là 'thảo dược hạ mỡ máu tự nhiên'. Thực chất hoạt chất hạ LDL-C chính là **Monacolin K — có cấu trúc hóa học giống hệt thuốc Lovastatin**. Do đó, men gạo đỏ mang ĐẦY ĐỦ tác dụng phụ của Statin (đau cơ, tiêu cơ vân, tăng men gan) trong khi hàm lượng giữa các sản phẩm thực phẩm chức năng lại không đồng nhất.",
    "rda": "Không có RDA. Cơ quan An toàn Thực phẩm Châu Âu (EFSA 2018; Quy định EU 2022) cấm các sản phẩm bổ sung chứa ≥3 mg monacolin/ngày.",
    "ul": "<3 mg tổng monacolin/ngày theo quy định an toàn EU (2022); cảnh báo nguy cơ nhiễm độc tố thận **Citrinin** nếu quy trình lên men kém chất lượng.",
    "deficiency": "Không phải chất thiết yếu.",
    "excessRisk": "Đau cơ, tiêu cơ vân, tăng men gan AST/ALT, tổn thương thận (do tạp chất Citrinin); chống chỉ định tuyệt đối cho phụ nữ có thai/cho con bú và người bệnh gan hoạt động.",
    "foods": [
      {
        "name": "Chế độ ăn giàu chất xơ hòa tan (yến mạch, đậu) & Phytosterol",
        "amount": "An toàn, chuẩn hóa, không nguy cơ Citrinin",
        "state": "chín",
        "serving": "Hằng ngày thay thế viên men gạo đỏ trôi nổi"
      }
    ],
    "absorption": "Uống cùng bữa tối tương tự Lovastatin; tương tác mạnh với nước ép bưởi và các thuốc ức chế CYP3A4.",
    "interactions": "TUYỆT ĐỐI KHÔNG uống chung với thuốc Statin kê đơn (gây quá liều trùng lặp độc cơ/gan); tránh dùng cùng bưởi, kháng sinh Macrolide (Clarithromycin/Erythromycin) và kháng nấm Azole.",
    "whoNeeds": "Không khuyến cáo tự mua thay thế Statin kê đơn vì thiếu kiểm soát liều lượng và tạp chất. Nếu cần hạ LDL-C, dùng Statin chuẩn hóa có theo dõi bác sĩ an toàn và rẻ hơn.",
    "source": "EFSA Scientific Opinion on Monacolins in Red Yeast Rice (2018) & EU Commission Regulation 2022/860; NIH NCCIH (2024); ESC/EAS (2025).",
    "relatedDiseases": [
      "dyslipidemia",
      "masld"
    ],
    "relatedDrugs": [
      "drug-statin",
      "drug-grapefruit-pomelo",
      "drug-antifungals",
      "drug-herbal-tcm"
    ]
  },
  {
    "id": "green-tea-egcg",
    "name": "Trà xanh & Chiết xuất EGCG (Lưu ý liều cao gây độc gan & cản hấp thu Sắt)",
    "enName": "Green Tea & EGCG Extracts",
    "tier": "Bổ trợ (Bằng chứng yếu)",
    "goals": [
      "Tim mạch",
      "Năng lượng"
    ],
    "evidenceGrade": "B",
    "role": "Uống trà xanh pha tự nhiên (2–4 tách/ngày) giàu polyphenol catechin mang lại lợi ích nhẹ cho tim mạch và tỉnh táo. Tuy nhiên, các viên **chiết xuất trà xanh cô đặc (EGCG)** bán dưới dạng 'viên giảm cân/đốt mỡ' có hiệu quả giảm cân rất khiêm tốn (<1 kg) nhưng lại tiềm ẩn nguy cơ tổn thương gan cấp ở liều cao.",
    "rda": "Không có RDA; uống 2–4 tách trà xanh pha loãng/ngày (cung cấp ~150–300 mg catechin) là an toàn với đa số người trưởng thành.",
    "ul": "Theo EFSA (2018) và NIH LiverTox (2024): viên chiết xuất chứa **≥800 mg EGCG/ngày** làm tăng rõ rệt nguy cơ tổn thương tế bào gan (tăng men gan/viêm gan cấp), đặc biệt khi uống lúc đói.",
    "deficiency": "Không phải chất thiết yếu.",
    "excessRisk": "Mất ngủ, hồi hộp, cồn cào dạ dày (do caffeine); viên chiết xuất liều cao gây độc gan; uống trà đặc ngay sau ăn làm giảm hấp thu Sắt thực vật tới 50–60%.",
    "foods": [
      {
        "name": "Trà xanh pha ấm truyền thống (không đường)",
        "amount": "50–100 mg EGCG + 25–40 mg Caffeine/tách 240 mL",
        "state": "pha ấm",
        "serving": "1–3 tách/ngày, cách bữa ăn giàu sắt ≥1–2 giờ"
      }
    ],
    "absorption": "Uống trà xanh tự nhiên sau ăn 1–2 giờ giúp tránh kích ứng dạ dày và không cản trở hấp thu Sắt.",
    "interactions": "Giảm hấp thu **Sắt, Kẽm, Levothyroxine, Bisphosphonate** và thuốc chẹn beta **Nadolol**; trà xanh lượng lớn có thể ảnh hưởng chỉ số INR ở người uống Warfarin.",
    "whoNeeds": "Người trưởng thành khỏe mạnh có thể uống trà xanh pha tự nhiên hằng ngày; KHÔNG khuyến cáo mua viên chiết xuất EGCG liều cao để giảm cân.",
    "source": "EFSA Scientific Opinion on Safety of Green Tea Catechins (2018); NIH LiverTox: Green Tea (2024); NIH NCCIH (2024).",
    "relatedDiseases": [
      "iron-deficiency-anemia",
      "insomnia",
      "dyslipidemia"
    ],
    "relatedDrugs": [
      "drug-tea-coffee-tannin",
      "drug-warfarin",
      "drug-ccb-betablocker"
    ]
  },
  {
    "id": "edible-bird-nest",
    "name": "Yến sào / Tổ yến (Đánh giá thực chứng trung thực)",
    "enName": "Edible Bird's Nest (EBN)",
    "tier": "Bổ trợ (Bằng chứng yếu)",
    "goals": [
      "Miễn dịch",
      "Năng lượng"
    ],
    "evidenceGrade": "C",
    "role": "Thực phẩm bồi bổ giá cao rất phổ biến tại Việt Nam cho trẻ em, thai phụ và người mới ốm dậy. Về dinh dưỡng, tổ yến khô chứa ~50–60% protein và ~25–30% carbohydrate (gồm acid sialic), nhưng mỗi chén yến chưng chỉ dùng ~3–5g yến khô (cung cấp ~2–3g đạm — ít hơn nửa quả trứng gà). Các công dụng 'tăng miễn dịch, chữa hen, bổ phổi, chống lão hóa' hiện chủ yếu dừng ở nghiên cứu tế bào/động vật và **chưa có thử nghiệm lâm sàng lớn chứng minh trên người**.",
    "rda": "Không có RDA hay liều y khoa chuẩn hóa.",
    "ul": "Chưa có UL; cần lưu ý hàm lượng đường phèn cao trong các hũ yến chưng sẵn (dễ tăng đường huyết) và nguy cơ dị ứng protein.",
    "deficiency": "Không phải chất thiết yếu.",
    "excessRisk": "Tổ yến là một trong những tác nhân gây **dị ứng thực phẩm và sốc phản vệ** đã được ghi nhận tại Đông Nam Á (đặc biệt ở trẻ nhỏ có cơ địa dị ứng); yến chưng sẵn nhiều đường bất lợi cho người đái tháo đường/GDM; hàng kém chất lượng có thể bị tẩy trắng bằng hóa chất hoặc độn nitrit cao.",
    "foods": [
      {
        "name": "Trứng, thịt nạc, cá, sữa, đậu phụ",
        "amount": "Cung cấp 6–20g đạm hoàn chỉnh/khẩu phần với chi phí thấp và bằng chứng dinh dưỡng vững chắc",
        "state": "chín",
        "serving": "Đa dạng trong 3 bữa chính hằng ngày"
      }
    ],
    "absorption": "Nếu dùng như thực phẩm giải khát/bồi bổ, chọn yến có nguồn gốc kiểm định, chưng ít hoặc không đường.",
    "interactions": "Chưa ghi nhận tương tác thuốc đặc hiệu, nhưng người đái tháo đường cần tính lượng đường phèn đi kèm; thận trọng ở trẻ <1 tuổi và người có tiền sử dị ứng đạm/hen phế quản.",
    "whoNeeds": "Hoàn toàn KHÔNG bắt buộc về mặt y khoa. Không nên cắt giảm ngân sách thực phẩm thiết yếu hoặc điều trị y khoa để mua yến sào.",
    "source": "Journal of Allergy and Clinical Immunology / Asian Pacific Journal of Allergy (Báo cáo dị ứng yến sào tại Đông Nam Á, 2019–2023); Food Research International Review on EBN (2021); Viện Dinh dưỡng Quốc gia VN (2023).",
    "relatedDiseases": [
      "t2dm",
      "gestational-diabetes",
      "urticaria"
    ],
    "relatedDrugs": [
      "drug-herbal-tcm"
    ]
  },
  {
    "id": "molybdenum",
    "name": "Molypden (Molybdenum)",
    "enName": "Molybdenum",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Năng lượng",
      "Tiêu hóa"
    ],
    "evidenceGrade": "A",
    "role": "Đồng yếu tố (cofactor) bắt buộc cho 4 hệ enzyme thiết yếu của cơ thể (sulfite oxidase, xanthine oxidase, aldehyde oxidase, mARC), giúp phân giải acid amin chứa lưu huỳnh, chuyển hóa purin thành acid uric và thải trừ một số thuốc/độc chất tại gan.",
    "rda": "Người lớn (nam & nữ ≥19 tuổi): 45 mcg/ngày; Phụ nữ mang thai & cho con bú: 50 mcg/ngày (NIH ODS, 2024). Nhu cầu dinh dưỡng khuyến nghị cho người Việt Nam phiên bản 2026 lần đầu bổ sung đầy đủ bảng AI/EAR/RDA/UL theo tuổi và giới (Viện Dinh dưỡng Quốc gia VN, 2026).",
    "ul": "2.000 mcg/ngày (2 mg/ngày) cho người trưởng thành ≥19 tuổi (NIH ODS, 2024; Viện Dinh dưỡng Quốc gia VN, 2026).",
    "deficiency": "Cực kỳ hiếm ở người ăn uống bình thường; chủ yếu gặp ở bệnh di truyền thiếu cofactor molypden bẩm sinh hoặc nuôi ăn tĩnh mạch toàn phần kéo dài không bổ sung vi lượng, gây tích tụ sulfite và tổn thương thần kinh.",
    "excessRisk": "Thừa liều cao kéo dài (>2.000 mcg/ngày) có thể làm tăng acid uric máu (triệu chứng giống Gout), đau khớp và cạnh tranh làm giảm hấp thu Đồng (Copper).",
    "foods": [
      {
        "name": "Đậu xanh / đậu đen / đậu lăng / đậu nành",
        "amount": "70–150 mcg / 100g",
        "state": "đã nấu chín",
        "serving": "1 bát con đậu chín (~100g)"
      },
      {
        "name": "Gạo lứt / yến mạch / ngũ cốc nguyên hạt",
        "amount": "25–50 mcg / 100g",
        "state": "đã nấu chín",
        "serving": "1 bát cơm gạo lứt (~150g)"
      },
      {
        "name": "Gan bò / gan lợn",
        "amount": "75–120 mcg / 100g",
        "state": "đã nấu chín",
        "serving": "1 khẩu phần nhỏ (~50–75g, không ăn quá thường xuyên)"
      },
      {
        "name": "Lạc (đậu phộng) / hạt điều / sữa chua",
        "amount": "15–40 mcg / khẩu phần",
        "state": "rang chín / ăn trực tiếp",
        "serving": "1 nắm nhỏ hạt (~30g) hoặc 1 hộp sữa chua"
      }
    ],
    "absorption": "Hấp thu rất hiệu quả qua đường tiêu hóa (~88–93% từ thực phẩm thông thường) và được thận điều hòa bài tiết ổn định.",
    "interactions": "Liều bổ sung cao Molypden có thể đối kháng làm giảm hấp thu Đồng (Copper); người mắc bệnh Gout hoặc tăng acid uric máu nên tránh tự ý dùng viên uống Molypden liều cao.",
    "whoNeeds": "Đa số người Việt Nam đã đạt đủ nhu cầu từ bữa ăn hằng ngày (cơm, đậu đỗ, rau củ, sữa); KHÔNG cần mua viên uống Molypden đơn lẻ nếu không có chỉ định dinh dưỡng lâm sàng đặc biệt.",
    "source": "NIH Office of Dietary Supplements (Molybdenum Fact Sheet, 2024); Viện Dinh dưỡng Quốc gia VN — Nhu cầu dinh dưỡng khuyến nghị cho người Việt Nam (2026).",
    "relatedDiseases": [
      "gout",
      "ckd"
    ],
    "relatedDrugs": []
  },
  {
    "id": "nattokinase",
    "name": "Nattokinase (Chiết xuất đậu nành lên men — Cảnh báo xuất huyết)",
    "enName": "Nattokinase",
    "tier": "Bổ trợ (Bằng chứng yếu)",
    "goals": [
      "Tim mạch"
    ],
    "evidenceGrade": "C",
    "role": "Enzyme tiêu sợi huyết chiết xuất từ món đậu nành lên men Natto của Nhật Bản; thường được quảng cáo hỗ trợ tuần hoàn máu và hạ nhẹ huyết áp, nhưng CHƯA có thử nghiệm lâm sàng quy mô lớn chứng minh khả năng phòng ngừa nhồi máu cơ tim hay đột quỵ thay thế thuốc chuẩn.",
    "rda": "Chưa có RDA chính thức (không phải chất dinh dưỡng thiết yếu). Các nghiên cứu nhỏ thường dùng 2.000 FU/ngày (NIH PubMed / Examine, 2024).",
    "ul": "Chưa thiết lập UL chuẩn; liều cao kéo dài hoặc dùng cùng thuốc chống đông làm tăng rõ rệt nguy cơ chảy máu.",
    "deficiency": "Không có tình trạng thiếu hụt sinh lý.",
    "excessRisk": "Tăng nguy cơ xuất huyết dưới da, chảy máu cam, xuất huyết tiêu hóa hoặc xuất huyết não khi phối hợp thuốc chống đông/kháng tiểu cầu hoặc trước phẫu thuật; có thể gây tụt huyết áp nhẹ.",
    "foods": [
      {
        "name": "Đậu nành lên men Natto (thực phẩm truyền thống)",
        "amount": "~1.000–2.000 FU / hộp 45–50g (kèm nhiều Vitamin K2 tự nhiên)",
        "state": "ăn trực tiếp",
        "serving": "1 hộp nhỏ ~45g (lưu ý hàm lượng Vitamin K2 cao nếu đang uống Warfarin)"
      }
    ],
    "absorption": "Viên nang bao tan ở ruột giúp bảo vệ enzyme khỏi acid dạ dày tốt hơn, nhưng bằng chứng lâm sàng trên biến cố tim mạch cứng (đột quỵ/nhồi máu cơ tim) hiện vẫn còn yếu.",
    "interactions": "TƯƠNG TÁC NGUY HIỂM với Warfarin, DOACs (Rivaroxaban, Apixaban, Dabigatran), Aspirin, Clopidogrel và NSAIDs (tăng nguy cơ xuất huyết nặng); phải ngưng ít nhất 1–2 tuần trước phẫu thuật hoặc nhổ răng.",
    "whoNeeds": "KHÔNG thay thế được Statin, thuốc hạ áp hay thuốc chống đông/kháng tiểu cầu chuẩn. Người đang dùng thuốc tim mạch hoặc có tiền sử đột quỵ tuyệt đối không tự mua uống thêm mà chưa hỏi bác sĩ Tim mạch.",
    "source": "NIH PubMed Systematic Reviews on Nattokinase & Cardiovascular Risk (2023–2024); MSKCC About Herbs; AHA/ASA Stroke Prevention Guideline (2024).",
    "relatedDiseases": [
      "coronary-artery-disease",
      "stroke-tia",
      "hypertension",
      "atrial-fibrillation"
    ],
    "relatedDrugs": [
      "drug-warfarin",
      "drug-doacs",
      "drug-antiplatelets",
      "drug-nsaids"
    ]
  },
  {
    "id": "artichoke-solanum",
    "name": "Atisô & Cà gai leo (Thảo dược 'Mát gan' phổ biến tại VN)",
    "enName": "Artichoke Leaf Extract & Solanum procumbens",
    "tier": "Bổ trợ (Bằng chứng yếu)",
    "goals": [
      "Tiêu hóa"
    ],
    "evidenceGrade": "C",
    "role": "Hai thảo dược rất phổ biến tại Việt Nam dùng làm trà hoặc viên uống hỗ trợ tiêu hóa/mật (Atisô chứa cynarin giúp lợi mật nhẹ, giảm đầy bụng) và hỗ trợ chống oxy hóa tế bào gan (Cà gai leo), nhưng bằng chứng lâm sàng chất lượng cao trên người còn rất hạn chế.",
    "rda": "Chưa có RDA chính thức. Trong nghiên cứu nhỏ về khó tiêu chức năng, chiết xuất lá Atisô chuẩn hóa dùng khoảng 320–640 mg/ngày (NIH NCCIH / Cochrane).",
    "ul": "Chưa thiết lập UL chuẩn; tránh uống trà đặc hoặc cao chiết kéo dài thay nước lọc hằng ngày.",
    "deficiency": "Không có tình trạng thiếu hụt sinh lý.",
    "excessRisk": "Atisô có tính lợi mật nên có thể gây cơn đau quặn mật ở người có sỏi túi mật hoặc tắc đường mật; người dị ứng họ Cúc (Asteraceae) có thể bị dị ứng; sản phẩm trôi nổi không kiểm định dễ nhiễm nấm mốc, kim loại nặng hoặc pha trộn tân dược.",
    "foods": [
      {
        "name": "Bông Atisô tươi nấu canh / trà túi lọc kiểm định",
        "amount": "Dùng như thực phẩm / thức uống giải khát vừa phải",
        "state": "nấu chín / hãm trà nhạt",
        "serving": "1–2 tách trà nhạt/ngày (không thay nước lọc hoàn toàn)"
      }
    ],
    "absorption": "Dùng dạng thực phẩm hoặc trà nhạt tương đối lành tính ở người khỏe mạnh, nhưng KHÔNG có tác dụng tiêu diệt virus Viêm gan B/C hay đảo ngược xơ gan.",
    "interactions": "Tránh dùng chiết xuất Atisô liều cao khi đang bị tắc mật hoặc sỏi mật có triệu chứng; thông báo bác sĩ Gan mật nếu đang dùng thuốc kháng virus HBV/HCV hoặc thuốc chuyển hóa qua gan.",
    "whoNeeds": "Hoàn toàn KHÔNG thay thế được việc cai rượu bia, giảm cân (với MASLD) hay thuốc kháng virus Tenofovir/Entecavir (với Viêm gan B). Không tự ý bỏ đơn bác sĩ để chuyển sang uống nước sắc cà gai leo.",
    "source": "NIH LiverTox Database (2024); Cochrane Review on Herbal Medicines for Liver Disease; WHO Chronic Hepatitis B Guideline (2024); Bộ Y tế VN.",
    "relatedDiseases": [
      "masld",
      "hepatitis-b",
      "hepatitis-c",
      "cirrhosis-ald",
      "gallstones"
    ],
    "relatedDrugs": [
      "drug-herbal-tcm",
      "drug-hbv-antivirals"
    ]
  },
  {
    "id": "colostrum",
    "name": "Sữa non bò (Bovine Colostrum — Đánh giá thực chứng trung thực)",
    "enName": "Bovine Colostrum",
    "tier": "Bổ trợ (Bằng chứng yếu)",
    "goals": [
      "Miễn dịch",
      "Tiêu hóa"
    ],
    "evidenceGrade": "C",
    "role": "Sữa tiết ra trong 24–72 giờ đầu sau sinh của bò, giàu đạm, IgG bò và lactoferrin; một số nghiên cứu nhỏ gợi ý giảm nhẹ triệu chứng hô hấp trên ở vận động viên hoặc hỗ trợ niêm mạc ruột, nhưng kháng thể bò (IgG) bị phân hủy phần lớn ở đường tiêu hóa người và KHÔNG tạo miễn dịch đặc hiệu thay thế vắc-xin hay sữa mẹ.",
    "rda": "Chưa có RDA chính thức (không phải chất dinh dưỡng thiết yếu). Không được EFSA công nhận tuyên bố 'tăng cường miễn dịch' cho người tiêu dùng phổ thông.",
    "ul": "Chưa thiết lập UL chuẩn; cần tính tổng lượng đạm, đường và năng lượng khi dùng dạng sữa bột pha.",
    "deficiency": "Không có tình trạng thiếu hụt sinh lý.",
    "excessRisk": "Gây dị ứng nặng ở trẻ/người dị ứng đạm sữa bò; đầy bụng tiêu chảy ở người bất dung nạp lactose; nhiều sản phẩm sữa non tại Việt Nam chứa hàm lượng sữa non thật rất thấp nhưng pha nhiều đường và bán giá cao gây lãng phí ngân sách dinh dưỡng.",
    "foods": [
      {
        "name": "Sữa mẹ (cho trẻ <2 tuổi) & Sữa tươi/sữa chua thông thường + Đạm tự nhiên",
        "amount": "Sữa mẹ cung cấp kháng thể đặc hiệu người (sIgA) vượt trội hoàn toàn sữa non bò",
        "state": "tự nhiên / thanh trùng",
        "serving": "Nuôi con bằng sữa mẹ hoàn toàn 6 tháng đầu theo WHO/USPSTF 2025"
      }
    ],
    "absorption": "Kháng thể IgG bò có tác dụng tại chỗ hạn chế trong lòng ruột chứ gần như không hấp thu nguyên vẹn vào máu người lớn/trẻ lớn.",
    "interactions": "Chống chỉ định ở người dị ứng đạm sữa bò; thận trọng nếu uống cùng lúc với kháng sinh Quinolone/Tetracycline hoặc viên Sắt (Canxi trong sữa cản hấp thu — uống cách ≥2 giờ).",
    "whoNeeds": "KHÔNG bắt buộc cho trẻ em hay người lớn khỏe mạnh. Hiệu quả phòng bệnh vượt trội và tiết kiệm nhất vẫn là tiêm chủng đầy đủ theo Thông tư 13/2026/TT-BYT, dinh dưỡng cân bằng và ngủ đủ giấc.",
    "source": "EFSA NDA Panel Scientific Opinions on Bovine Colostrum; Nutrients Systematic Reviews on Bovine Colostrum (2022–2024); WHO Infant and Young Child Feeding (2023).",
    "relatedDiseases": [
      "influenza",
      "acute-gastroenteritis",
      "pediatric-diarrhea"
    ],
    "relatedDrugs": [
      "drug-quinolone-tetra",
      "drug-levothyroxine"
    ]
  },
  {
    "id": "soy-isoflavones",
    "name": "Isoflavone đậu nành (Mầm đậu nành — Tiền mãn kinh)",
    "enName": "Soy Isoflavones (Phytoestrogens)",
    "tier": "Bổ trợ (Thực chứng)",
    "goals": [
      "Xương khớp",
      "Tim mạch"
    ],
    "evidenceGrade": "B",
    "role": "Phytoestrogen thực vật (genistein, daidzein) gắn yếu lên thụ thể estrogen beta; nhiều phân tích gộp cho thấy có thể giúp giảm mức độ và tần suất cơn bốc hỏa nhẹ–trung bình ở phụ nữ tiền mãn kinh/mãn kinh (hiệu quả nhẹ hơn rõ rệt so với liệu pháp nội tiết mãn kinh MHT chuẩn).",
    "rda": "Chưa có RDA chính thức. Liều nghiên cứu cho triệu chứng bốc hỏa thường 40–80 mg isoflavone chuẩn hóa/ngày trong 8–12 tuần (The Menopause Society / NIH NCCIH, 2024).",
    "ul": "Chưa thiết lập UL cứng, nhưng EFSA (2015) đánh giá mức ≤150 mg/ngày trong thời gian ngắn tương đối an toàn ở phụ nữ sau mãn kinh khỏe mạnh; tránh tự uống viên chiết xuất cô đặc liều cao kéo dài nhiều năm.",
    "deficiency": "Không có tình trạng thiếu hụt sinh lý.",
    "excessRisk": "Đầy bụng, rối loạn tiêu hóa nhẹ; thận trọng với viên chiết xuất cô đặc liều cao ở người có tiền sử ung thư vú/nội mạc tử cung phụ thuộc thụ thể estrogen hoặc lạc nội mạc tử cung/u xơ tử cung (trái lại, ăn thực phẩm đậu nành tự nhiên như đậu phụ, sữa đậu nành ở mức 1–2 khẩu phần/ngày được AICR/ACS đánh giá là AN TOÀN kể cả với người từng bị ung thư vú).",
    "foods": [
      {
        "name": "Đậu phụ (đậu hũ) / Sữa đậu nành không đường",
        "amount": "20–35 mg isoflavone / 100g đậu phụ hoặc 250 mL sữa",
        "state": "đã nấu chín",
        "serving": "1–2 khẩu phần/ngày (~100g đậu phụ hoặc 1 ly sữa đậu nành)"
      },
      {
        "name": "Đậu nành luộc (Edamame) / Tempeh",
        "amount": "25–50 mg isoflavone / 100g",
        "state": "đã nấu chín",
        "serving": "1 bát nhỏ (~100g)"
      }
    ],
    "absorption": "Hiệu quả giảm bốc hỏa khác nhau giữa từng người tùy hệ vi sinh ruột có khả năng chuyển hóa daidzein thành equol hay không (tỷ lệ tạo equol ở người châu Á cao hơn phương Tây ~50–60%).",
    "interactions": "Thực phẩm/viên đậu nành dùng cùng lúc với Levothyroxine làm giảm hấp thu hormone tuyến giáp (uống cách nhau ít nhất 4 giờ); có thể ảnh hưởng nhẹ thuốc kháng estrogen (Tamoxifen) nếu dùng viên chiết xuất liều rất cao — hỏi bác sĩ Ung bướu.",
    "whoNeeds": "Phụ nữ tiền mãn kinh/mãn kinh có cơn bốc hỏa mức độ nhẹ muốn ưu tiên thực phẩm đậu nành tự nhiên; nếu bốc hỏa nặng ảnh hưởng giấc ngủ, nên khám Sản Phụ khoa tư vấn liệu pháp điều trị chuẩn (MHT hoặc thuốc không nội tiết được phê duyệt).",
    "source": "The Menopause Society (NAMS) Nonhormone Therapy Position Statement (2023); NIH NCCIH Soy Fact Sheet (2024); AICR / ACS Soy and Breast Cancer Guidance (2024).",
    "relatedDiseases": [
      "menopause",
      "osteoporosis",
      "dyslipidemia"
    ],
    "relatedDrugs": [
      "drug-levothyroxine",
      "drug-cocs"
    ]
  },
  {
    "id": "sodium",
    "name": "Natri & Quy đổi Muối / Gia vị Việt Nam",
    "enName": "Sodium (Salt & Vietnamese Condiments)",
    "tier": "Thiết yếu (Vi lượng)",
    "goals": [
      "Tim mạch",
      "Năng lượng"
    ],
    "evidenceGrade": "A",
    "role": "Chất điện giải ngoại bào chính giúp duy trì thể tích tuần hoàn, dẫn truyền thần kinh và co cơ; tuy nhiên người Việt Nam hiện nạp trung bình gấp ~1,8–2 lần ngưỡng an toàn chủ yếu từ muối, nước mắm, bột canh, hạt nêm và đồ chế biến sẵn.",
    "rda": "Lượng cần tối thiểu sinh lý ~500 mg/ngày; ngưỡng giới hạn tối đa để phòng bệnh tim mạch và thận: **<2.000 mg Natri/ngày (<5 g muối ≈ 1 thìa cà phê gạt)** theo WHO (2023), ESC (2024), KDIGO (2024) và Viện Dinh dưỡng Quốc gia VN (2026). **AHA/ACC (2025):** <2.300 mg/ngày, mức lý tưởng <1.500 mg/ngày cho người tăng huyết áp.",
    "ul": "2.000 mg Natri/ngày (tương đương 5 g muối NaCl; công thức quy đổi: Muối [g] = Natri [mg] × 2,5 / 1.000).",
    "deficiency": "Hiếm gặp do ăn uống thông thường; hạ natri máu chủ yếu xảy ra khi nôn tiêu chảy nặng, dùng thuốc lợi tiểu Thiazide, hội chứng SIADH hoặc uống quá nhiều nước lọc khi chạy marathon đường dài mà không bù điện giải.",
    "excessRisk": "Tăng huyết áp, đột quỵ, suy tim, đẩy nhanh tiến triển bệnh thận mạn (CKD), tăng thải Canxi niệu gây sỏi thận tái phát và tổn thương niêm mạc dạ dày (tăng nguy cơ ung thư dạ dày).",
    "foods": [
      {
        "name": "Muối tinh (NaCl)",
        "amount": "~2.000 mg Na / 5 g muối",
        "state": "gia vị nấu ăn",
        "serving": "1 thìa cà phê gạt (5 g) = 100% trần cả ngày"
      },
      {
        "name": "Nước mắm truyền thống (Bảng TP thực phẩm VN)",
        "amount": "~7.720 mg Na / 100 g",
        "state": "nước chấm / gia vị",
        "serving": "1 thìa canh (15 mL) ≈ 1.150 mg Na (~2,9 g muối)"
      },
      {
        "name": "Bột canh / Hạt nêm",
        "amount": "~17.000–30.000 mg Na / 100 g",
        "state": "gia vị nấu ăn",
        "serving": "1 thìa cà phê (5 g) ≈ 850–1.500 mg Na"
      },
      {
        "name": "Nước tương (Xì dầu) / Mì ăn liền",
        "amount": "~5.600 mg Na / 100 g xì dầu; 1.400–2.200 mg / gói mì",
        "state": "chấm / thực phẩm chế biến sẵn",
        "serving": "1 thìa canh xì dầu ≈ 840–1.000 mg Na"
      }
    ],
    "absorption": "Hấp thu gần như hoàn toàn (>95%) tại ruột non và bài tiết chủ yếu qua thận; giảm Natri đi kèm tăng Kali tự nhiên từ rau quả giúp hạ huyết áp cộng hợp rõ rệt.",
    "interactions": "Ăn mặn làm giảm mạnh hiệu quả hạ áp và bảo vệ thận của thuốc ACEi/ARB, thuốc lợi tiểu và tăng giữ nước khi đang dùng Corticoid hoặc NSAIDs. Lưu ý: muối ít Natri chứa Kali (KCl) chống chỉ định tự dùng ở CKD G3b–G5 hoặc đang uống ACEi/ARB/Spironolactone.",
    "whoNeeds": "Mọi người trưởng thành đều cần kiểm soát Natri <2.000 mg/ngày; đặc biệt bắt buộc ở người tăng huyết áp, suy tim, bệnh thận mạn, sỏi thận và xơ gan cổ trướng.",
    "source": "WHO Sodium Intake Guideline (2023); AHA/ACC BP Guideline (2025); ESC (2024); KDIGO (2024); Bảng thành phần thực phẩm VN & Nhu cầu dinh dưỡng khuyến nghị VN (Viện Dinh dưỡng Quốc gia, 2026).",
    "relatedDiseases": [
      "hypertension",
      "ckd",
      "heart-failure",
      "kidney-stones",
      "gastric-cancer",
      "stroke-tia",
      "cirrhosis-ald"
    ],
    "relatedDrugs": [
      "drug-acei-arb",
      "drug-diuretics",
      "drug-corticosteroids",
      "drug-nsaids"
    ]
  }
];
