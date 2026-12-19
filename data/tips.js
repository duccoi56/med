// 50 giao thức sức khỏe hằng ngày, phục hồi & sổ tay sơ cứu thực chứng (6 trụ cột)
const TIP_PILLARS = [
  "Tất cả",
  "Sơ cứu & Nhận diện cấp cứu",
  "Phòng bệnh & Tầm soát",
  "Giấc ngủ & Nhịp sinh học",
  "Vận động & Tư thế",
  "Ăn uống & Trao đổi chất",
  "Stress & Tâm thần"
];

const TIPS = [
  {
    "id": "morning-sunlight",
    "title": "Phơi sáng tự nhiên 15–30 phút ngay sau khi thức dậy",
    "pillar": "Giấc ngủ & Nhịp sinh học",
    "evidenceGrade": "A",
    "action": "Ra ngoài trời (hoặc ban công không qua kính râm) 15–20 phút khi trời nắng hoặc 30 phút khi trời râm trong vòng 60 phút đầu sau thức dậy, không nhìn trực diện vào mặt trời.",
    "mechanism": "Ánh sáng tự nhiên cường độ cao (10.000+ lux so với ~300 lux đèn trong nhà) kích hoạt tế bào hạch võng mạc ipRGC gửi tín hiệu tới nhân trên giao thoa thị giác (SCN), giúp cắt melatonin ban ngày, tạo đỉnh cortisol tỉnh táo buổi sáng và hẹn giờ tiết melatonin trở lại sau khoảng 14–16 giờ.",
    "cautions": "Tránh phơi nắng gắt sau 9–10 giờ sáng mà không chống nắng; người mắc bệnh lý võng mạc nhạy sáng hoặc đang dùng thuốc tăng nhạy cảm ánh sáng cần tuân theo hướng dẫn bác sĩ mắt.",
    "source": "AASM Circadian Rhythm Guidelines; NIH National Institute of General Medical Sciences.",
    "relatedDiseases": [
      "insomnia",
      "osteoporosis",
      "depression"
    ],
    "relatedNutrients": [
      "vitamin-d3",
      "melatonin"
    ],
    "relatedDrugs": []
  },
  {
    "id": "sleep-hygiene",
    "title": "Cố định giờ thức dậy và quy tắc rời giường sau 20 phút",
    "pillar": "Giấc ngủ & Nhịp sinh học",
    "evidenceGrade": "A",
    "action": "Giữ giờ thức dậy cố định mỗi ngày (kể cả cuối tuần, lệch tối đa 30–60 phút). Buổi tối nếu nằm quá ~20 phút vẫn tỉnh táo, rời khỏi giường làm việc nhẹ nhàng dưới ánh sáng vàng dịu (đọc sách giấy) và chỉ quay lại giường khi thật sự buồn ngủ.",
    "mechanism": "Cố định giờ dậy giúp ổn định áp lực ngủ (adenosine) và nhịp sinh học; kỹ thuật kiểm soát kích thích (nền tảng của CBT-I) phá vỡ phản xạ có điều kiện gắn chiếc giường với sự lo âu và tỉnh táo.",
    "cautions": "Người lớn tuổi dễ té ngã vào ban đêm cần đảm bảo lối đi có đèn ngủ mờ an toàn khi rời giường.",
    "source": "American Academy of Sleep Medicine (AASM) CBT-I Guideline; ACP.",
    "relatedDiseases": [
      "insomnia",
      "gad",
      "migraine",
      "ibs",
      "acne",
      "allergic-rhinitis",
      "influenza",
      "hypothyroidism",
      "herpes-zoster",
      "menopause",
      "dementia",
      "depression"
    ],
    "relatedNutrients": [
      "magnesium",
      "melatonin"
    ],
    "relatedDrugs": []
  },
  {
    "id": "caffeine-cutoff",
    "title": "Ngưng nạp Caffeine ít nhất 8–10 giờ trước giờ ngủ",
    "pillar": "Giấc ngủ & Nhịp sinh học",
    "evidenceGrade": "A",
    "action": "Dừng uống cà phê (đặc biệt cà phê phin Robusta đậm), trà đặc và nước tăng lực trước 14 giờ chiều nếu bạn đi ngủ lúc 22–23 giờ.",
    "mechanism": "Caffeine có thời gian bán thải trung bình 5–7 giờ. Dù bạn vẫn có thể chợp mắt khi còn caffeine trong máu, hoạt chất này vẫn chặn thụ thể adenosine và làm giảm đáng kể tỷ lệ giấc ngủ sâu sóng chậm (N3), khiến sáng dậy mệt mỏi.",
    "cautions": "Người đang uống nhiều cà phê (>3 ly/ngày) nên giảm dần trong 5–7 ngày để tránh đau đầu do cai caffeine đột ngột.",
    "source": "Sleep Medicine Reviews Meta-analysis (2023); FDA; AASM.",
    "relatedDiseases": [
      "insomnia",
      "gad",
      "hyperthyroidism",
      "bph"
    ],
    "relatedNutrients": [
      "caffeine",
      "l-theanine"
    ],
    "relatedDrugs": []
  },
  {
    "id": "meal-timing-sleep",
    "title": "Kết thúc bữa tối ít nhất 3 giờ trước khi nằm ngủ",
    "pillar": "Giấc ngủ & Nhịp sinh học",
    "evidenceGrade": "A",
    "action": "Sắp xếp bữa tối hoàn tất trước giờ đi ngủ tối thiểu 3 giờ; ưu tiên khẩu phần vừa phải, hạn chế đồ chiên nhiều mỡ và rượu bia buổi tối.",
    "mechanism": "Giúp dạ dày có đủ thời gian làm rỗng trước khi cơ thể nằm ngang (giảm mạnh nguy cơ trào ngược axit thực quản) và tránh tăng thân nhiệt lõi do tiêu hóa, vốn cản trở khởi phát giấc ngủ sâu.",
    "cautions": "Người đái tháo đường đang tiêm insulin nền buổi tối cần theo dõi đường huyết trước ngủ để tránh hạ đường huyết ban đêm nếu ăn tối quá sớm.",
    "source": "ACG Clinical Guideline for GERD (2022); AASM.",
    "relatedDiseases": [
      "gerd",
      "insomnia"
    ],
    "relatedNutrients": [
      "fiber",
      "protein"
    ],
    "relatedDrugs": []
  },
  {
    "id": "zone2-cardio",
    "title": "150 phút/tuần vận động hiếu khí cường độ vừa (Zone 2)",
    "pillar": "Vận động & Tư thế",
    "evidenceGrade": "A",
    "action": "Đi bộ nhanh, đạp xe, bơi lội hoặc chạy chậm 30 phút/ngày × 5 ngày/tuần ở cường độ bạn vẫn có thể nói thành câu ngắn nhưng không thể hát trôi chảy (khoảng 60–70% nhịp tim tối đa).",
    "mechanism": "Cải thiện mật độ ty thể trong cơ, tăng độ nhạy insulin, giảm huyết áp tâm thu 5–8 mmHg, giảm mỡ nội tạng/mỡ gan và cải thiện lưu lượng máu não giúp giảm lo âu.",
    "cautions": "Người trên 45 tuổi có bệnh tim mạch nền, đau ngực khi gắng sức hoặc chưa từng tập luyện lâu năm nên bắt đầu từ 10–15 phút/ngày và trao đổi với bác sĩ trước khi tăng cường độ.",
    "source": "WHO Guidelines on Physical Activity and Sedentary Behaviour (2020); AHA.",
    "relatedDiseases": [
      "hypertension",
      "t2dm",
      "dyslipidemia",
      "masld",
      "gad",
      "osteoarthritis",
      "asthma",
      "low-back-pain",
      "dementia",
      "varicose-veins",
      "copd",
      "depression"
    ],
    "relatedNutrients": [
      "water-electrolytes",
      "complex-carbs"
    ],
    "relatedDrugs": []
  },
  {
    "id": "strength-training",
    "title": "Tập kháng lực toàn thân tối thiểu 2 buổi/tuần",
    "pillar": "Vận động & Tư thế",
    "evidenceGrade": "A",
    "action": "Thực hiện 2–3 buổi/tuần (mỗi buổi 25–45 phút) tác động đủ các nhóm cơ lớn (chân, mông, lưng, ngực, lõi) bằng trọng lượng cơ thể, dây kháng lực hoặc tạ với 2–3 hiệp × 8–12 lần lặp.",
    "mechanism": "Kích thích cơ học trực tiếp lên xương giúp duy trì/tăng mật độ xương (phòng loãng xương), bảo vệ khớp gối khỏi thoái hóa nhờ cơ tứ đầu đùi khỏe, và tăng khối cơ — 'bể chứa' tiêu thụ glucose lớn nhất cơ thể.",
    "cautions": "Ưu tiên đúng kỹ thuật trước khi tăng tạ; người tăng huyết áp không kiểm soát hoặc thoát vị đĩa đệm cấp cần tránh nín thở rặn quá mức (nghiệm pháp Valsalva) và nên có hướng dẫn viên vật lý trị liệu.",
    "source": "WHO Physical Activity Guidelines (2020); ACSM; IOF.",
    "relatedDiseases": [
      "osteoporosis",
      "osteoarthritis",
      "low-back-pain",
      "t2dm",
      "pcos",
      "menopause"
    ],
    "relatedNutrients": [
      "protein",
      "creatine",
      "calcium",
      "vitamin-d3"
    ],
    "relatedDrugs": []
  },
  {
    "id": "post-meal-walk",
    "title": "Đi bộ nhẹ 10–15 phút ngay sau bữa ăn chính",
    "pillar": "Vận động & Tư thế",
    "evidenceGrade": "A",
    "action": "Sau bữa trưa và bữa tối 5–15 phút, đi bộ thả lỏng quanh nhà hoặc ngoài trời trong 10–15 phút ở tốc độ thoải mái.",
    "mechanism": "Sự co cơ chân huy động kênh vận chuyển glucose GLUT-4 độc lập với insulin, giúp cơ bắp hấp thụ trực tiếp đường huyết sau ăn, làm phẳng đỉnh đường huyết 20–30% và hỗ trợ nhu động dạ dày giảm đầy hơi/trào ngược.",
    "cautions": "Đi bộ tốc độ nhẹ nhàng, không chạy mạnh ngay sau khi ăn no để tránh xóc hông hoặc trào ngược.",
    "source": "Sports Medicine Meta-analysis (2022); ADA Standards of Care.",
    "relatedDiseases": [
      "t2dm",
      "masld",
      "gerd",
      "pcos"
    ],
    "relatedNutrients": [
      "complex-carbs",
      "fiber"
    ],
    "relatedDrugs": []
  },
  {
    "id": "desk-ergonomics",
    "title": "Quy tắc đứng dậy sau mỗi 45–60 phút ngồi và chuẩn 20-20-20",
    "pillar": "Vận động & Tư thế",
    "evidenceGrade": "B",
    "action": "Đặt hẹn giờ đứng dậy đi lại hoặc giãn cơ hông/vai 2–3 phút sau mỗi 45–60 phút làm việc máy tính. Đặt mép trên màn hình ngang tầm mắt và áp dụng quy tắc 20-20-20 (mỗi 20 phút nhìn xa 6 mét trong 20 giây).",
    "mechanism": "Giảm tải áp lực tĩnh kéo dài lên đĩa đệm thắt lưng và nhóm cơ gấp hông, cải thiện tuần hoàn tĩnh mạch chi dưới và giảm mỏi điều tiết cơ thể mi mắt.",
    "cautions": "Không cần mua bàn đứng đắt tiền để đứng cả ngày (đứng bất động quá lâu cũng gây mỏi tĩnh mạch chân); chìa khóa là luân phiên tư thế đều đặn.",
    "source": "WHO Sedentary Behaviour Recommendations; American Academy of Ophthalmology; NICE.",
    "relatedDiseases": [
      "low-back-pain",
      "osteoarthritis",
      "varicose-veins",
      "hemorrhoids"
    ],
    "relatedNutrients": [
      "water-electrolytes"
    ],
    "relatedDrugs": []
  },
  {
    "id": "dash-sodium",
    "title": "Giảm muối xuống dưới 5g/ngày theo nguyên tắc DASH",
    "pillar": "Ăn uống & Trao đổi chất",
    "evidenceGrade": "A",
    "action": "Giới hạn tổng lượng muối <5g/ngày (khoảng 1 thìa cà phê gạt, bao gồm cả nước mắm, hạt nêm, xì dầu và đồ chế biến sẵn). Chấm nhẹ tay, không chan nước kho/nước mắm đậm lên cơm và thay một phần vị mặn bằng hành, tỏi, tiêu, chanh, gừng.",
    "mechanism": "Giảm nạp natri làm giảm giữ nước nội mạch và giảm sức cản mạch máu, giúp hạ huyết áp tâm thu trung bình 4–6 mmHg và giảm nguy cơ đột quỵ, sỏi thận cũng như ung thư dạ dày.",
    "cautions": "Vận động viên đổ mồ hôi cực nhiều ngoài trời nắng nóng kéo dài >2 giờ cần bù natri hợp lý theo lượng mồ hôi mất.",
    "source": "WHO Sodium Intake Guideline; AHA DASH Diet; Bộ Y tế Việt Nam.",
    "relatedDiseases": [
      "hypertension",
      "dyslipidemia",
      "gout",
      "kidney-stones",
      "ckd",
      "atrial-fibrillation"
    ],
    "relatedNutrients": [
      "potassium",
      "water-electrolytes"
    ],
    "relatedDrugs": []
  },
  {
    "id": "fiber-first",
    "title": "Áp dụng đĩa ăn 1/2 rau củ và thứ tự ăn Rau → Đạm → Tinh bột",
    "pillar": "Ăn uống & Trao đổi chất",
    "evidenceGrade": "A",
    "action": "Trong mỗi bữa chính, dành một nửa phần ăn cho rau củ không chứa tinh bột, 1/4 cho nguồn đạm nạc (cá, gà, trứng, đậu phụ) và 1/4 cho tinh bột nguyên cám. Ăn rau và đạm trước khi ăn cơm/bún.",
    "mechanism": "Chất xơ hòa tan và đạm đi vào ruột non trước tạo lớp gel làm chậm hấp thu glucose, kích thích hormone no GLP-1 nội sinh và giảm đỉnh đường huyết/insulin sau ăn mà không cần nhịn ăn cực đoan.",
    "cautions": "Người bị suy dinh dưỡng gầy yếu hoặc người lớn tuổi nhanh no cần đảm bảo ăn đủ phần đạm trước tiên để không bị thiếu năng lượng.",
    "source": "Harvard Healthy Eating Plate; ADA Nutrition Consensus; Viện Dinh dưỡng Quốc gia.",
    "relatedDiseases": [
      "t2dm",
      "masld",
      "ibs",
      "acne",
      "pcos",
      "hemorrhoids"
    ],
    "relatedNutrients": [
      "fiber",
      "complex-carbs",
      "protein"
    ],
    "relatedDrugs": []
  },
  {
    "id": "iron-absorption-pair",
    "title": "Tách trà/cà phê khỏi bữa ăn giàu sắt và ghép cặp Vitamin C",
    "pillar": "Ăn uống & Trao đổi chất",
    "evidenceGrade": "A",
    "action": "Uống trà xanh, trà sữa hoặc cà phê cách bữa ăn chính (hoặc giờ uống viên sắt) ít nhất 1–2 giờ. Khi ăn thực phẩm giàu sắt thực vật (rau dền, đậu phụ, đậu lăng), ăn kèm trái cây giàu Vitamin C (ổi, cam, bưởi) hoặc vắt thêm chanh.",
    "mechanism": "Polyphenol và tannin trong trà/cà phê tạo phức không tan với sắt, làm giảm tới 60–70% lượng sắt hấp thu. Ngược lại, Vitamin C khử sắt Fe3+ thành Fe2+ dễ hấp thu hơn gấp 2–3 lần.",
    "cautions": "Người mắc bệnh thừa sắt di truyền (hemochromatosis) cần làm ngược lại — tránh ghép Vitamin C liều cao với thực phẩm giàu sắt.",
    "source": "NIH Office of Dietary Supplements (Iron); WHO Anaemia Prevention.",
    "relatedDiseases": [
      "iron-deficiency-anemia"
    ],
    "relatedNutrients": [
      "iron",
      "vitamin-c"
    ],
    "relatedDrugs": []
  },
  {
    "id": "hydration-habit",
    "title": "Uống nước đều đặn theo chỉ dấu màu nước tiểu",
    "pillar": "Ăn uống & Trao đổi chất",
    "evidenceGrade": "A",
    "action": "Uống 1 cốc nước (250–300 ml) sau khi thức dậy và uống rải đều từng ngụm nhỏ trong ngày thay vì đợi thật khát mới uống dồn; kiểm tra nước tiểu giữ màu vàng nhạt như màu rơm.",
    "mechanism": "Duy trì độ thẩm thấu huyết tương ổn định giúp thận lọc và thải trừ axit uric, giảm nguy cơ kết tinh sỏi thận, cải thiện độ tỉnh táo và giảm tần suất cơn đau nửa đầu do mất nước nhẹ.",
    "cautions": "Giảm uống nhiều nước trong 1–2 giờ sát giờ ngủ để tránh tiểu đêm; người suy tim hoặc suy thận mạn cần tuân theo hạn mức dịch của bác sĩ.",
    "source": "National Academies DRI; Mayo Clinic; ACR Gout Guideline.",
    "relatedDiseases": [
      "gout",
      "migraine",
      "kidney-stones",
      "uti",
      "dengue",
      "hemorrhoids"
    ],
    "relatedNutrients": [
      "water-electrolytes"
    ],
    "relatedDrugs": []
  },
  {
    "id": "breathing-stress",
    "title": "Thở dài sinh lý (Physiological Sigh) giảm căng thẳng cấp trong 2–5 phút",
    "pillar": "Stress & Tâm thần",
    "evidenceGrade": "B",
    "action": "Hít vào bằng mũi 2 nhịp liên tiếp (nhịp 1 sâu, nhịp 2 ngắn hít thêm để làm căng hoàn toàn phế nang), sau đó thở ra chậm, dài bằng miệng (tỷ lệ thở ra dài gấp đôi hít vào). Lặp lại 5–10 chu kỳ khi căng thẳng.",
    "mechanism": "Nhịp hít kép giúp mở lại các phế nang xẹp tăng trao đổi CO2, còn thì thở ra kéo dài kích hoạt dây thần kinh phế vị (hệ phó giao cảm), làm chậm nhịp tim nhanh chóng và dịu đáp ứng stress cấp.",
    "cautions": "Thực hiện nhẹ nhàng không gắng sức quá mức; nếu thấy hơi choáng do tăng thông khí, hãy quay về nhịp thở tự nhiên.",
    "source": "Cell Reports Medicine RCT (Balban et al., Stanford, 2023); NHS Stress Breathing Guide.",
    "relatedDiseases": [
      "gad",
      "migraine",
      "ibs",
      "asthma",
      "gerd",
      "copd"
    ],
    "relatedNutrients": [
      "magnesium",
      "l-theanine"
    ],
    "relatedDrugs": []
  },
  {
    "id": "mindfulness-journal",
    "title": "Ghi chép giải tỏa lo âu (Worry Time) 10 phút buổi tối",
    "pillar": "Stress & Tâm thần",
    "evidenceGrade": "B",
    "action": "Khoảng 1–2 giờ trước khi ngủ, dành 10 phút viết ra giấy những việc đang lo lắng kèm 1 hành động nhỏ có thể làm vào ngày mai, rồi gấp sổ lại — không mang danh sách này lên giường.",
    "mechanism": "Giảm tải cho bộ nhớ làm việc (working memory) và chuyển hóa các suy nghĩ lặp vòng (rumination) thành hành động cụ thể, giúp rút ngắn thời gian trằn trọc khi vào giấc (nghiên cứu của ĐH Baylor).",
    "cautions": "Đây là công cụ tự chăm sóc bổ trợ, không thay thế trị liệu tâm lý CBT hoặc khám chuyên khoa khi rối loạn lo âu/trầm cảm kéo dài.",
    "source": "Journal of Experimental Psychology (Scullin et al.); NICE Anxiety Self-Help.",
    "relatedDiseases": [
      "gad",
      "insomnia"
    ],
    "relatedNutrients": [
      "magnesium"
    ],
    "relatedDrugs": []
  },
  {
    "id": "social-connection",
    "title": "Duy trì kết nối xã hội trực tiếp và tiếp xúc thiên nhiên hằng tuần",
    "pillar": "Stress & Tâm thần",
    "evidenceGrade": "A",
    "action": "Dành tối thiểu 120 phút/tuần ở không gian xanh (công viên, cây cối) và duy trì trò chuyện trực tiếp định kỳ với gia đình, bạn bè hoặc nhóm thể thao cộng đồng.",
    "mechanism": "Cô lập xã hội kéo dài là yếu tố nguy cơ độc lập làm tăng viêm nền mạn tính, cortisol và tỷ lệ tử vong tim mạch; tiếp xúc không gian xanh giúp hạ huyết áp và giảm căng thẳng thần kinh.",
    "cautions": "Không cần đi xa cuối tuần; cộng dồn các lần đi bộ 20 phút tại công viên gần nhà vẫn đạt lợi ích tương đương.",
    "source": "WHO Commission on Social Connection (2023); Scientific Reports (White et al., 120-min nature study).",
    "relatedDiseases": [
      "gad",
      "hypertension",
      "dementia",
      "depression"
    ],
    "relatedNutrients": [
      "vitamin-d3"
    ],
    "relatedDrugs": []
  },
  {
    "id": "periodic-screening",
    "title": "Lịch khám tổng quát & xét nghiệm tầm soát định kỳ theo độ tuổi",
    "pillar": "Phòng bệnh & Tầm soát",
    "evidenceGrade": "A",
    "action": "Người trưởng thành khỏe mạnh: đo huyết áp ít nhất 1 lần/năm; xét nghiệm đường huyết đói/HbA1c và bộ mỡ máu (LDL-C, HDL-C, Triglyceride) mỗi 1–3 năm (hằng năm nếu thừa cân hoặc ≥40 tuổi). Khám sàng lọc ung thư theo tuổi: cổ tử cung (nữ 21–65t), vú (nữ ≥40t), đại trực tràng (≥45t), viêm gan B/C (ít nhất 1 lần trong đời nếu chưa xét nghiệm).",
    "mechanism": "Đa số bệnh không lây nhiễm nguy hiểm (tăng huyết áp, đái tháo đường, rối loạn mỡ máu, gan nhiễm mỡ, ung thư giai đoạn sớm) diễn tiến âm thầm không triệu chứng; phát hiện sớm giúp điều trị đơn giản, ít tốn kém và ngăn biến chứng nặng.",
    "cautions": "Tránh lạm dụng các gói xét nghiệm 'marker ung thư toàn thân' đắt tiền không có chỉ định lâm sàng vì tỷ lệ dương tính giả cao gây lo âu không cần thiết.",
    "source": "USPSTF Preventive Services Recommendations (2024); Bộ Y tế Việt Nam; WHO.",
    "relatedDiseases": [
      "hypertension",
      "t2dm",
      "dyslipidemia",
      "masld",
      "hpylori",
      "osteoporosis",
      "iron-deficiency-anemia",
      "gout",
      "hypothyroidism",
      "hyperthyroidism",
      "thyroid-nodule",
      "ckd",
      "bph",
      "hepatitis-b",
      "tuberculosis",
      "menopause",
      "dementia",
      "cataract",
      "atrial-fibrillation"
    ],
    "relatedNutrients": [
      "vitamin-d3",
      "iron",
      "vitamin-b12"
    ],
    "relatedDrugs": []
  },
  {
    "id": "hand-hygiene-vaccine",
    "title": "Tiêm chủng người lớn định kỳ và vệ sinh tay chuẩn 20 giây",
    "pillar": "Phòng bệnh & Tầm soát",
    "evidenceGrade": "A",
    "action": "Tiêm nhắc vắc-xin cúm mùa hằng năm; kiểm tra miễn dịch và tiêm đủ vắc-xin Viêm gan B (đặc biệt quan trọng tại Việt Nam), uốn ván–bạch hầu–ho gà (Tdap nhắc mỗi 10 năm), phế cầu và zona (người ≥50 tuổi hoặc có bệnh nền). Rửa tay xà phòng ≥20 giây trước ăn và sau khi đi vệ sinh.",
    "mechanism": "Tạo trí nhớ miễn dịch đặc hiệu giúp giảm mạnh nguy cơ nhập viện và biến chứng nặng do nhiễm trùng; rửa tay đúng cách cắt đứt đường lây phân–miệng và hô hấp (cúm, H. pylori, tiêu chảy).",
    "cautions": "Thông báo tiền sử dị ứng nặng (phản vệ), thai kỳ hoặc thuốc ức chế miễn dịch cho bác sĩ khám sàng lọc trước tiêm chủng.",
    "source": "WHO Immunization Recommendations; CDC Adult Immunization Schedule (2024); Bộ Y tế Việt Nam.",
    "relatedDiseases": [
      "influenza",
      "asthma",
      "hpylori",
      "allergic-rhinitis",
      "uti",
      "dengue",
      "hepatitis-b",
      "conjunctivitis",
      "tuberculosis",
      "herpes-zoster",
      "copd"
    ],
    "relatedNutrients": [
      "vitamin-d3",
      "zinc",
      "probiotics"
    ],
    "relatedDrugs": []
  },
  {
    "id": "sun-protection",
    "title": "Bảo vệ da hàng ngày bằng kem chống nắng phổ rộng SPF ≥30",
    "pillar": "Phòng bệnh & Tầm soát",
    "evidenceGrade": "A",
    "action": "Thoa kem chống nắng phổ rộng (chống UVA & UVB, SPF ≥30, PA+++ trở lên) đủ lượng (~2 đốt ngón tay cho mặt và cổ) khi chỉ số UV ≥3; kết hợp mũ rộng vành, kính râm và hạn chế nắng gắt 10–15 giờ.",
    "mechanism": "Ngăn tổn thương DNA tế bào da do tia cực tím (nguyên nhân chính của lão hóa da sớm, tăng sắc tố sau mụn và ung thư da).",
    "cautions": "Nếu che chắn nắng kỹ hằng ngày, cần chú ý bổ sung đủ Vitamin D3 từ thực phẩm hoặc xét nghiệm 25(OH)D định kỳ.",
    "source": "American Academy of Dermatology (AAD); WHO UV Protection.",
    "relatedDiseases": [
      "acne",
      "cataract"
    ],
    "relatedNutrients": [
      "vitamin-d3",
      "collagen"
    ],
    "relatedDrugs": []
  },
  {
    "id": "first-aid-fever-dengue",
    "title": "Hạ sốt an toàn theo cân nặng & Nguyên tắc cấm NSAID khi nghi Sốt xuất huyết",
    "pillar": "Sơ cứu & Nhận diện cấp cứu",
    "evidenceGrade": "A",
    "isEmergency": true,
    "emergencyRule": "Đi cấp cứu ngay hoặc gọi 115 nếu sốt >39,5°C không đáp ứng thuốc, co giật, đau bụng dữ dội vùng hạ sườn phải, nôn liên tục, chảy máu chân răng/mũi, tiểu ít hoặc lừ đừ/vật vã (đặc biệt ngày thứ 3–6 khi nghi sốt xuất huyết).",
    "action": "Chỉ dùng Paracetamol đơn chất khi sốt ≥38,5°C kèm khó chịu: liều chuẩn 10–15 mg/kg/lần mỗi 4–6 giờ (trẻ em tối đa 60 mg/kg/ngày; người lớn tối đa 3.000–4.000 mg/ngày, giảm còn ≤2.000 mg/ngày nếu có bệnh gan hoặc uống rượu). Kết hợp mặc đồ thoáng, uống nhiều nước/Oresol và chườm khăn ấm (32–35°C) ở trán, nách, bẹn. Trong mùa dịch hoặc khi chưa loại trừ Sốt xuất huyết Dengue, TUYỆT ĐỐI KHÔNG dùng Ibuprofen, Aspirin, Naproxen hay Diclofenac.",
    "mechanism": "Paracetamol ức chế tổng hợp prostaglandin tại trung tâm điều nhiệt vùng dưới đồi mà không ảnh hưởng đến chức năng tiểu cầu hay niêm mạc dạ dày. Ngược lại, NSAID (Ibuprofen, Aspirin) ức chế kết tập tiểu cầu và làm tổn thương niêm mạc tiêu hóa, có thể kích hoạt xuất huyết nội tạng đe dọa tính mạng ở người mắc Sốt xuất huyết Dengue (vốn đã giảm tiểu cầu).",
    "cautions": "Kiểm tra kỹ nhãn thuốc cảm cúm phối hợp để tránh uống trùng Paracetamol gây ngộ độc gan cấp. Không chườm nước đá, không lau cồn/rượu (gây co mạch ngoại vi cản trở tỏa nhiệt và ngộ độc qua da ở trẻ em), không trùm kín chăn.",
    "source": "WHO Dengue Clinical Guidelines; Bộ Y tế Việt Nam (Hướng dẫn chẩn đoán & điều trị Sốt xuất huyết Dengue 2023); NHS.",
    "relatedDiseases": [
      "dengue",
      "influenza",
      "hepatitis-b"
    ],
    "relatedNutrients": [
      "oresol",
      "water-electrolytes"
    ],
    "relatedDrugs": [
      "drug-nsaids"
    ]
  },
  {
    "id": "first-aid-ors-diarrhea",
    "title": "Bù nước điện giải bằng Oresol chuẩn WHO khi tiêu chảy cấp",
    "pillar": "Sơ cứu & Nhận diện cấp cứu",
    "evidenceGrade": "A",
    "isEmergency": true,
    "emergencyRule": "Đưa đi cấp cứu ngay nếu có dấu hiệu mất nước nặng: khát dữ dội hoặc không uống được, mắt trũng sâu, môi lưỡi rất khô, không đi tiểu quá 6–8 giờ, nôn ói liên tục không giữ được nước, phân lẫn máu, sốt cao ≥39°C hoặc lơ mơ.",
    "action": "Sử dụng gói Oresol áp suất thẩm thấu thấp chuẩn WHO (245 mOsm/L). Pha CHÍNH XÁC toàn bộ 1 gói với đúng lượng nước đun sôi để nguội ghi trên bao bì (thường 200 ml hoặc 1.000 ml — tuyệt đối không chia nửa gói pha ước lượng). Uống từng ngụm nhỏ liên tục bằng thìa hoặc cốc sau mỗi lần đi ngoài; phần dung dịch đã pha không uống hết phải bỏ sau 24 giờ.",
    "mechanism": "Tỷ lệ chuẩn giữa Glucose và Natri trong Oresol chuẩn WHO kích hoạt kênh đồng vận chuyển SGLT-1 tại niêm mạc ruột non, kéo theo nước và điện giải hấp thu vào máu hiệu quả ngay cả khi ruột đang bị viêm tiết dịch do virus hoặc vi khuẩn.",
    "cautions": "Pha quá đặc (thiếu nước) có thể gây tăng Natri máu nguy hiểm dẫn tới co giật hoặc phù não; pha quá loãng làm giảm hiệu quả bù điện giải. Không dùng nước ngọt có ga, nước tăng lực hoặc nước trái cây quá ngọt để thay Oresol vì áp suất thẩm thấu cao làm tiêu chảy nặng thêm. Không tự ý uống Loperamide khi tiêu chảy kèm sốt cao hoặc đi ngoài ra máu.",
    "source": "WHO/UNICEF Oral Rehydration Salts (Low-Osmolarity 245 mOsm/L) Guideline; CDC; Bộ Y tế Việt Nam.",
    "relatedDiseases": [
      "ibs",
      "dengue"
    ],
    "relatedNutrients": [
      "oresol",
      "water-electrolytes",
      "zinc",
      "probiotics"
    ],
    "relatedDrugs": [
      "drug-diuretics"
    ]
  },
  {
    "id": "first-aid-stroke-befast",
    "title": "Nhận diện đột quỵ theo quy tắc BE-FAST & Xử trí giờ vàng gọi 115",
    "pillar": "Sơ cứu & Nhận diện cấp cứu",
    "evidenceGrade": "A",
    "isEmergency": true,
    "emergencyRule": "Gọi 115 ngay lập tức khi xuất hiện ĐỘT NGỘT dù chỉ 1 trong các dấu hiệu BE-FAST. Ghi chính xác thời điểm người bệnh còn bình thường lần cuối để bác sĩ đánh giá cửa sổ tiêu sợi huyết (<4,5 giờ) hoặc lấy huyết khối cơ học.",
    "action": "Kiểm tra nhanh 6 dấu hiệu BE-FAST: (B) Balance — đột ngột mất thăng bằng, loạng choạng; (E) Eyes — mờ mắt, nhìn đôi hoặc mất thị lực đột ngột một/hai bên; (F) Face — méo miệng, xệ một bên mặt khi cười; (A) Arm — tê yếu, rũ một tay khi giơ hai tay ngang vai; (S) Speech — nói ngọng, dính chữ, không hiểu lời nói; (T) Time — gọi 115 đưa thẳng đến bệnh viện có đơn vị đột quỵ (Stroke Unit). Trong lúc chờ xe: đặt người bệnh nằm nghiêng an toàn nếu buồn nôn, nới lỏng cổ áo, giữ ấm và theo dõi nhịp thở.",
    "mechanism": "Trong đột quỵ thiếu máu não cấp, trung bình mỗi phút trôi qua có gần 1,9 triệu tế bào thần kinh bị tổn thương không hồi phục. Can thiệp tái thông mạch máu sớm trong 'giờ vàng' quyết định trực tiếp khả năng sống sót và giảm di chứng liệt suốt đời.",
    "cautions": "TUYỆT ĐỐI KHÔNG chích máu đầu ngón tay/dái tai, không cạo gió, không tự ý cho uống nước, thuốc hạ huyết áp dưới lưỡi hay các viên hoàn truyền miệng (như An cung ngưu hoàng hoàn) vì dễ gây sặc phổi, tụt áp làm nặng vùng thiếu máu não hoặc chảy máu ồ ạt nếu là đột quỵ xuất huyết não.",
    "source": "AHA/ASA Guidelines for the Early Management of Acute Ischemic Stroke; Hội Đột quỵ Việt Nam; Bộ Y tế VN.",
    "relatedDiseases": [
      "hypertension",
      "atrial-fibrillation",
      "dyslipidemia",
      "t2dm"
    ],
    "relatedNutrients": [
      "potassium",
      "omega3"
    ],
    "relatedDrugs": [
      "drug-warfarin",
      "drug-acei-arb"
    ]
  },
  {
    "id": "first-aid-chest-pain-acs",
    "title": "Nhận diện cơn đau ngực mạch vành cấp (Nhồi máu cơ tim) & Chờ 115",
    "pillar": "Sơ cứu & Nhận diện cấp cứu",
    "evidenceGrade": "A",
    "isEmergency": true,
    "emergencyRule": "Gọi 115 ngay nếu cơn đau/tức ngực kéo dài quá 5–15 phút, không đỡ khi nghỉ ngơi, hoặc kèm vã mồ hôi lạnh, khó thở, chóng mặt, buồn nôn. Tuyệt đối không tự lái xe đến bệnh viện.",
    "action": "Nhận diện triệu chứng điển hình: cảm giác đè nặng, thắt chặt hoặc bóp nghẹt sau xương ức, có thể lan lên vai trái, cánh tay, cổ, hàm dưới hoặc sau lưng. Cho người bệnh ngừng mọi gắng sức, ngồi tựa lưng nửa nằm nửa ngồi ở nơi thoáng khí, nới lỏng quần áo và gọi 115 ngay. Nếu bác sĩ đã kê đơn Nitroglycerin ngậm dưới lưỡi cho bệnh mạch vành từ trước, dùng đúng theo hướng dẫn đã kê (không dùng nếu huyết áp thấp hoặc mới dùng thuốc cường dương nhóm PDE5 trong 24–48 giờ).",
    "mechanism": "Vỡ mảng xơ vữa động mạch vành tạo cục máu đông làm tắc nghẽn dòng máu nuôi cơ tim. Tái thông mạch vành sớm (can thiệp đặt stent PCI trong 90–120 phút từ khi tiếp xúc y tế) giúp bảo tồn tối đa khối cơ tim sống và ngăn ngừa rối loạn nhịp tim gây ngừng tim đột ngột.",
    "cautions": "Phụ nữ, người lớn tuổi và người mắc đái tháo đường thường có biểu hiện không điển hình (chỉ khó thở, mệt lả đột ngột, vã mồ hôi hoặc đau tức vùng thượng vị dễ nhầm với đau dạ dày/trào ngược). Không nhai Aspirin tự ý nếu người bệnh có dị ứng, đang xuất huyết tiêu hóa hoặc chưa loại trừ bóc tách động mạch chủ — hãy nghe hướng dẫn trực tiếp từ tổng đài cấp cứu 115.",
    "source": "AHA/ACC Chest Pain & Acute Coronary Syndromes Guidelines; NHS; Mayo Clinic.",
    "relatedDiseases": [
      "hypertension",
      "dyslipidemia",
      "t2dm",
      "atrial-fibrillation",
      "gerd"
    ],
    "relatedNutrients": [
      "omega3",
      "potassium",
      "fiber"
    ],
    "relatedDrugs": [
      "drug-statin",
      "drug-warfarin"
    ]
  },
  {
    "id": "first-aid-anaphylaxis",
    "title": "Nhận diện sốc phản vệ & Phản ứng khẩn cấp trong phút đầu",
    "pillar": "Sơ cứu & Nhận diện cấp cứu",
    "evidenceGrade": "A",
    "isEmergency": true,
    "emergencyRule": "Gọi 115 ngay lập tức khi sau ăn thực phẩm lạ, dùng thuốc hoặc bị ong đốt xuất hiện phát ban/sưng môi mắt KÈM khó thở, khò khè, khàn tiếng, đau bụng dữ dội hoặc choáng váng sắp ngất.",
    "action": "Ngừng ngay tiếp xúc với dị nguyên nghi ngờ (ngừng thuốc đang truyền/uống, gạt ngòi ong nhẹ bằng thẻ cứng thay vì dùng nhíp bóp túi nọc). Gọi 115 lập tức. Nếu người bệnh có tiền sử dị ứng nặng và mang theo bút tiêm Epinephrine (Adrenaline) theo đơn, tiêm bắp mặt trước ngoài đùi ngay (có thể tiêm xuyên qua lớp quần mỏng). Đặt người bệnh nằm ngửa kê cao chân để duy trì máu về tim (nếu khó thở nặng thì cho ngồi hơi ngả lưng; nếu nôn thì nằm nghiêng an toàn).",
    "mechanism": "Phản vệ là phản ứng quá mẫn toàn thân giải phóng ồ ạt histamine và các chất trung gian gây giãn mạch đột ngột (tụt huyết áp) và co thắt khí quản/phù nề thanh quản (nghẹt thở). Adrenaline là thuốc thiết yếu duy nhất đảo ngược nhanh cả hai cơ chế đe dọa tính mạng này.",
    "cautions": "Tuyệt đối KHÔNG để người đang tụt huyết áp do phản vệ đứng dậy hoặc đi lại đột ngột (hội chứng 'buồng tim rỗng' có thể gây ngừng tim đột ngột). Thuốc kháng histamine đường uống (như Cetirizine, Loratadine) tác dụng quá chậm và KHÔNG thay thế được cấp cứu Adrenaline.",
    "source": "Bộ Y tế Việt Nam (Thông tư 51/2017/TT-BYT hướng dẫn phòng, chẩn đoán và xử trí phản vệ); WAO; NHS.",
    "relatedDiseases": [
      "asthma",
      "allergic-rhinitis"
    ],
    "relatedNutrients": [
      "water-electrolytes"
    ],
    "relatedDrugs": [
      "drug-nsaids"
    ]
  },
  {
    "id": "first-aid-burns-bleeding",
    "title": "Sơ cứu bỏng nhiệt & Cầm máu vết thương hở theo chuẩn y khoa",
    "pillar": "Sơ cứu & Nhận diện cấp cứu",
    "evidenceGrade": "A",
    "isEmergency": true,
    "emergencyRule": "Đi cấp cứu ngay nếu bỏng sâu/trắng bệch, bỏng vùng mặt, cổ, bàn tay, bàn chân, khớp lớn, bộ phận sinh dục, bỏng điện/hóa chất hoặc diện tích lớn hơn lòng bàn tay người bệnh; hoặc vết thương chảy máu phun thành tia không cầm sau 15 phút ép chặt.",
    "action": "Với bỏng nhiệt (nước sôi, dầu, lửa): làm mát vùng bỏng ngay dưới vòi nước sạch chảy nhẹ ở nhiệt độ mát (không dùng nước đá) liên tục ít nhất 20 phút; nhẹ nhàng tháo nhẫn, đồng hồ, quần áo không dính da trước khi sưng nề; sau đó che phủ lỏng bằng gạc vô khuẩn hoặc màng bọc thực phẩm sạch. Với vết thương chảy máu: đặt gạc sạch/khăn sạch ép chặt và giữ liên tục trực tiếp lên vết thương trong 10–15 phút (nếu thấm máu thì đặt thêm lớp gạc lên trên, không gỡ lớp cũ ra).",
    "mechanism": "Làm mát sớm bằng nước mát trong 20 phút giúp rút nhiệt dư đang tiếp tục phá hủy lớp trung bì bên dưới, giảm đáng kể độ sâu vết bỏng, giảm phù nề và hạn chế sẹo co kéo. Ép trực tiếp liên tục tạo điều kiện hình thành nút tiểu cầu và cục máu đông bền vững.",
    "cautions": "TUYỆT ĐỐI KHÔNG bôi kem đánh răng, nước mắm, mỡ trăn, dầu gió, lòng trắng trứng hay đắp lá cây lên vết bỏng (giữ nhiệt và gây nhiễm trùng nặng). Không tự ý chọc vỡ nốt phồng nước (bọng nước là lớp băng sinh học bảo vệ vết bỏng).",
    "source": "International Federation of Red Cross (IFRC) First Aid Guidelines; NHS; Mayo Clinic.",
    "relatedDiseases": [
      "t2dm",
      "herpes-zoster"
    ],
    "relatedNutrients": [
      "protein",
      "vitamin-c",
      "zinc"
    ],
    "relatedDrugs": [
      "drug-warfarin"
    ]
  },
  {
    "id": "screening-18-39",
    "title": "Lộ trình tầm soát thực chứng tuổi 18–39 (Nam & Nữ)",
    "pillar": "Phòng bệnh & Tầm soát",
    "evidenceGrade": "A",
    "action": "Đo huyết áp ít nhất 1 lần/năm (hoặc thường xuyên hơn nếu huyết áp nền 120–129/80 mmHg). Mọi người trưởng thành tại Việt Nam nên xét nghiệm Viêm gan B (HBsAg, Anti-HBs, Anti-HBc) và Viêm gan C (Anti-HCV) ít nhất 1 lần để tiêm phòng nếu chưa có kháng thể hoặc theo dõi sớm nếu nhiễm. Xét nghiệm đường huyết đói/HbA1c từ tuổi 35 (hoặc sớm hơn nếu BMI ≥23, vòng eo lớn, tiền sử gia đình đái tháo đường/đái tháo đường thai kỳ). Riêng Nữ: tầm soát ung thư cổ tử cung định kỳ từ 21 tuổi (Pap mỗi 3 năm ở tuổi 21–29; từ 30 tuổi làm HPV mỗi 5 năm hoặc Pap mỗi 3 năm).",
    "mechanism": "Tăng huyết áp, viêm gan B mạn và tổn thương tiền ung thư cổ tử cung diễn tiến âm thầm hàng chục năm không triệu chứng. Phát hiện sớm ở giai đoạn trẻ giúp tiêm phòng hiệu quả, điều trị triệt để tổn thương tiền ung thư và ngăn chặn xơ gan/đột quỵ sớm.",
    "cautions": "Không cần làm các gói xét nghiệm 'tầm soát ung thư toàn thân bằng chỉ dấu khối u máu' (CEA, CA-125, CA 19-9, AFP...) đại trà khi không có triệu chứng hay yếu tố nguy cơ đặc hiệu vì tỷ lệ dương tính giả rất cao, gây lo âu và can thiệp không cần thiết.",
    "source": "USPSTF A & B Recommendations (2024); CDC Hepatitis Screening Guidelines; Bộ Y tế Việt Nam.",
    "relatedDiseases": [
      "hepatitis-b",
      "hypertension",
      "t2dm",
      "pcos",
      "iron-deficiency-anemia"
    ],
    "relatedNutrients": [
      "vitamin-b9",
      "iron",
      "vitamin-d3"
    ],
    "relatedDrugs": []
  },
  {
    "id": "screening-40-49",
    "title": "Lộ trình tầm soát tuổi 40–49: Mốc Nhũ ảnh (40) & Đại trực tràng (45)",
    "pillar": "Phòng bệnh & Tầm soát",
    "evidenceGrade": "A",
    "action": "Đo huyết áp, bộ mỡ máu (Cholesterol toàn phần, LDL-C, HDL-C, Triglyceride) và đường huyết đói/HbA1c định kỳ 1–3 năm/lần (hằng năm nếu có thừa cân hoặc tiền đái tháo đường); kiểm tra chức năng thận (eGFR, uACR) nếu mắc tăng huyết áp/đái tháo đường. Nữ từ 40 tuổi: chụp nhũ ảnh (Mammography) mỗi 2 năm (theo cập nhật USPSTF 2024) và duy trì sàng lọc cổ tử cung. Cả Nam và Nữ từ 45 tuổi: bắt đầu tầm soát ung thư đại trực tràng bằng xét nghiệm máu ẩn trong phân FIT hằng năm hoặc nội soi đại tràng mỗi 10 năm.",
    "mechanism": "Hạ mốc chụp nhũ ảnh xuống tuổi 40 và tầm soát đại trực tràng xuống tuổi 45 giúp phát hiện khối u ở giai đoạn khu trú hoặc cắt bỏ polyp tiền ung thư ngay khi nội soi, giảm đáng kể tỷ lệ tử vong do hai loại ung thư phổ biến hàng đầu này.",
    "cautions": "Người có người thân bậc 1 (cha, mẹ, anh chị em ruột) mắc ung thư vú hoặc ung thư đại trực tràng dưới 50 tuổi cần trao đổi bác sĩ để tầm soát sớm hơn mốc chuẩn 5–10 năm.",
    "source": "USPSTF Breast Cancer Screening Update (April 2024); USPSTF Colorectal Cancer Screening; ADA Standards of Care.",
    "relatedDiseases": [
      "hypertension",
      "dyslipidemia",
      "t2dm",
      "masld",
      "ckd",
      "menopause"
    ],
    "relatedNutrients": [
      "fiber",
      "calcium",
      "vitamin-d3",
      "omega3"
    ],
    "relatedDrugs": []
  },
  {
    "id": "screening-50-64",
    "title": "Lộ trình tầm soát tuổi 50–64: Tim mạch, Ung thư & Tiêm chủng trưởng thành",
    "pillar": "Phòng bệnh & Tầm soát",
    "evidenceGrade": "A",
    "action": "Duy trì tầm soát ung thư đại trực tràng (Mức A), kiểm soát huyết áp, HbA1c, bộ mỡ máu và tính điểm nguy cơ tim mạch 10 năm. Người 50–80 tuổi có tiền sử hút thuốc ≥20 bao-năm (đang hút hoặc bỏ chưa quá 15 năm): chụp CT ngực liều thấp (LDCT) hằng năm để tầm soát ung thư phổi. Nữ tiếp tục nhũ ảnh mỗi 2 năm, sàng lọc cổ tử cung đến 65 tuổi và cân nhắc đo mật độ xương DEXA nếu sau mãn kinh có yếu tố nguy cơ. Nam 55–69 tuổi: trao đổi cá nhân hóa với bác sĩ về lợi ích–rủi ro xét nghiệm PSA tuyến tiền liệt. Tiêm vắc-xin Zona thần kinh (từ 50 tuổi) và Cúm hằng năm.",
    "mechanism": "Tuổi 50–64 là giai đoạn tỷ lệ xơ vữa mạch máu, đái tháo đường, loãng xương sau mãn kinh và các ung thư đường tiêu hóa – phổi tăng rõ rệt. Sàng lọc đúng đối tượng nguy cơ (như LDCT cho người hút thuốc nặng) giúp giảm ~20% tử vong do ung thư phổi.",
    "cautions": "Không chụp CT ngực liều thấp tầm soát ung thư phổi cho người không hút thuốc lá (lợi ích chưa chứng minh trong khi tăng rủi ro phơi nhiễm tia X và sinh thiết phổi từ nốt lành tính).",
    "source": "USPSTF Lung & Colorectal Screening Recommendations; CDC Adult Immunization Schedule; Bộ Y tế VN.",
    "relatedDiseases": [
      "hypertension",
      "dyslipidemia",
      "t2dm",
      "copd",
      "bph",
      "herpes-zoster",
      "osteoporosis"
    ],
    "relatedNutrients": [
      "calcium",
      "vitamin-d3",
      "vitamin-b12",
      "protein"
    ],
    "relatedDrugs": []
  },
  {
    "id": "screening-65-plus",
    "title": "Lộ trình tầm soát lão khoa từ 65 tuổi: Xương DEXA, Mắt, Thính lực & Trí nhớ",
    "pillar": "Phòng bệnh & Tầm soát",
    "evidenceGrade": "A",
    "action": "Đo mật độ xương DEXA cho toàn bộ phụ nữ ≥65 tuổi (USPSTF 2025) và cân nhắc ở nam ≥70 tuổi để dự phòng gãy cổ xương đùi. Nam 65–75 tuổi từng hút thuốc lá: siêu âm ổ bụng 1 lần duy nhất tầm soát phình động mạch chủ bụng (AAA). Khám mắt hằng năm (phát hiện đục thủy tinh thể, tăng nhãn áp, thoái hóa hoàng điểm), kiểm tra thính lực, tầm soát rung nhĩ khi bắt mạch/đo điện tâm đồ, đánh giá nguy cơ té ngã và trí nhớ sớm. Tiêm đầy đủ vắc-xin Phế cầu, Cúm hằng năm và Zona thần kinh.",
    "mechanism": "Gãy xương do loãng xương, té ngã, suy giảm thính–thị lực và tương tác đa thuốc là những nguyên nhân hàng đầu gây mất độc lập sinh hoạt ở người cao tuổi. Can thiệp dự phòng giúp duy trì chất lượng sống và kéo dài số năm sống khỏe mạnh.",
    "cautions": "Mỗi lần đi khám cần mang theo toàn bộ đơn thuốc và thực phẩm chức năng đang dùng để bác sĩ rà soát lược bỏ thuốc trùng lặp hoặc không còn cần thiết (deprescribing). Tầm soát ung thư ở tuổi >75 cần cá nhân hóa theo sức khỏe nền và kỳ vọng sống.",
    "source": "USPSTF Osteoporosis Screening Update (January 2025); CDC Adult Vaccines; AGS Beers Criteria.",
    "relatedDiseases": [
      "osteoporosis",
      "cataract",
      "dementia",
      "atrial-fibrillation",
      "ckd",
      "osteoarthritis"
    ],
    "relatedNutrients": [
      "vitamin-b12",
      "vitamin-d3",
      "calcium",
      "protein"
    ],
    "relatedDrugs": []
  },
  {
    "id": "home-bp-protocol",
    "title": "Quy trình đo huyết áp tại nhà chuẩn AHA / Hội Tim mạch học VN",
    "pillar": "Phòng bệnh & Tầm soát",
    "evidenceGrade": "A",
    "action": "Dùng máy đo huyết áp điện tử bắp tay đã kiểm định. Trước đo 30 phút không uống cà phê, hút thuốc hay vận động mạnh; đi tiểu sạch bàng quang và ngồi nghỉ yên 5 phút. Ngồi tựa lưng vào ghế, hai bàn chân đặt phẳng trên sàn (không bắt chéo chân), đặt cánh tay lên bàn ngang mức tim, quấn vòng bít đúng cỡ trực tiếp lên da trần (không quấn qua tay áo dày). Đo 2 lần cách nhau 1 phút vào sáng (trước uống thuốc) và tối trong 7 ngày trước tái khám, ghi nhật ký mang cho bác sĩ.",
    "mechanism": "Chỉ một sai sót nhỏ về tư thế (ngồi không tựa lưng, bàng quang căng, bắt chéo chân hoặc tay buông thõng thấp hơn tim) có thể làm sai lệch kết quả tăng giả tạo thêm 5–15 mmHg, dẫn đến chỉnh liều thuốc quá mức gây tụt áp choáng váng.",
    "cautions": "Tránh dùng máy đo cổ tay trừ khi vòng bít bắp tay không vừa (vì độ sai lệch vị trí cổ tay rất cao). Người có rung nhĩ (mạch loạn nhịp) cần bác sĩ đối chiếu bằng máy đo thủ công vì máy điện tử có thể báo lỗi hoặc sai số.",
    "source": "AHA/ACC Blood Pressure Measurement Scientific Statement; Hội Tim mạch học Việt Nam (VNHA).",
    "relatedDiseases": [
      "hypertension",
      "ckd",
      "atrial-fibrillation"
    ],
    "relatedNutrients": [
      "potassium",
      "magnesium"
    ],
    "relatedDrugs": [
      "drug-acei-arb",
      "drug-diuretics"
    ]
  },
  {
    "id": "nutrition-label-sodium-sugar",
    "title": "Đọc nhãn dinh dưỡng trong 15 giây: Quy đổi Natri sang Muối & Phụ gia ẩn",
    "pillar": "Ăn uống & Trao đổi chất",
    "evidenceGrade": "A",
    "action": "Bước 1: Xem 'Khẩu phần' (Serving size) — một gói mì ăn liền hoặc chai trà đóng chai thường ghi thông số cho 1/2 gói hoặc 100 ml, cần nhân lên cả gói. Bước 2: Quy đổi Muối (g) = Natri (mg) × 2,5 / 1.000 để giữ tổng lượng muối <5 g/ngày (<2.000 mg Natri). Bước 3: Kiểm tra mục 'Đường bổ sung' (Added sugars, ưu tiên <25–36 g/ngày) và tìm từ khóa phụ gia phốt-phát (phosphate, E338–E452) trong thịt nguội, xúc xích, nước ngọt màu sẫm.",
    "mechanism": "Hơn 70% lượng Natri và phốt-phát vô cơ trong chế độ ăn hiện đại đến từ thực phẩm chế biến sẵn và nước chấm. Phốt-phát vô cơ trong phụ gia được ruột hấp thu tới 90–100% (so với 40–60% ở thực phẩm tự nhiên), đặc biệt nguy hại cho mạch máu người bệnh thận mạn.",
    "cautions": "Các sản phẩm gắn mác 'ít béo' (low-fat) thường bổ sung thêm nhiều đường để giữ vị ngon; các loại hạt nêm, nước mắm công nghiệp vẫn chứa lượng Natri rất cao dù không có vị mặn gắt như muối tinh.",
    "source": "WHO Sodium Reduction Guidelines; FDA Nutrition Facts Label Guide; KDIGO CKD Nutrition.",
    "relatedDiseases": [
      "hypertension",
      "t2dm",
      "dyslipidemia",
      "ckd",
      "masld",
      "gout"
    ],
    "relatedNutrients": [
      "potassium",
      "phosphorus",
      "fiber"
    ],
    "relatedDrugs": []
  },
  {
    "id": "pelvic-floor-urinary-hygiene",
    "title": "Tập cơ sàn chậu Kegel & Vệ sinh tiết niệu dự phòng UTI tái phát",
    "pillar": "Vận động & Tư thế",
    "evidenceGrade": "A",
    "action": "Uống đủ nước để đi tiểu đều mỗi 3–4 giờ (không nhịn tiểu kéo dài); vệ sinh vùng kín theo chiều từ trước ra sau; đi tiểu sớm sau quan hệ tình dục để rửa trôi vi khuẩn vùng niệu đạo. Với người són tiểu khi ho/hắt hơi hoặc phụ nữ sau sinh/tiền mãn kinh: tập Kegel khi bàng quang đã rỗng bằng cách siết nâng nhóm cơ sàn chậu giữ 5–8 giây (vẫn thở đều, không siết bụng hay mông), thả lỏng hoàn toàn 8–10 giây × 10 lần/hiệp, 3 hiệp/ngày duy trì tối thiểu 8–12 tuần.",
    "mechanism": "Dòng nước tiểu đều đặn giúp giảm thời gian bám dính của vi khuẩn E. coli trên niêm mạc bàng quang. Bài tập Kegel đúng kỹ thuật làm tăng sức bền và trương lực cơ nâng hậu môn, cải thiện rõ rệt tình trạng tiểu không tự chủ khi gắng sức (bằng chứng tổng quan Cochrane Mức A).",
    "cautions": "Không tập Kegel lúc đang đi tiểu thường xuyên (chỉ thử 1 lần duy nhất để nhận diện đúng nhóm cơ) vì ngắt dòng tiểu liên tục có thể gây ứ đọng nước tiểu và tăng nguy cơ nhiễm khuẩn tiết niệu. Nếu đau vùng chậu mạn tính (sàn chậu co cứng), cần chuyên gia vật lý trị liệu sàn chậu đánh giá trước khi tập siết.",
    "source": "Cochrane Review on Pelvic Floor Muscle Training; AUA/CUA/SUFU Recurrent UTI Guideline; NHS.",
    "relatedDiseases": [
      "uti",
      "bph",
      "menopause",
      "kidney-stones"
    ],
    "relatedNutrients": [
      "water-electrolytes",
      "cranberry"
    ],
    "relatedDrugs": []
  },
  {
    "id": "venous-calf-pump-elevation",
    "title": "Bơm cơ bắp chân & Kê cao chân giảm ứ trệ tĩnh mạch chi dưới",
    "pillar": "Vận động & Tư thế",
    "evidenceGrade": "B",
    "action": "Tránh đứng yên hoặc ngồi buông thõng chân quá 45–60 phút liên tục; mỗi giờ thực hiện 20–30 nhịp nhón gót – hạ gót hoặc xoay/gập duỗi cổ chân. Cuối ngày nằm kê cao hai cẳng chân cao hơn mức tim 15–20 phút. Nếu có suy giãn tĩnh mạch chi dưới kèm nặng mỏi/phù mắt cá, trao đổi bác sĩ để đo cỡ và mang vớ áp lực y khoa (thường 15–20 hoặc 20–30 mmHg) vào buổi sáng trước khi xuống giường.",
    "mechanism": "Cơ bắp chân hoạt động như một 'trái tim thứ hai': mỗi lần cơ co ép vào hệ tĩnh mạch sâu, van một chiều mở ra đẩy máu ngược trọng lực về tim, làm giảm áp lực ứ trệ tĩnh mạch và giảm phù mắt cá chân cuối ngày.",
    "cautions": "Tuyệt đối KHÔNG tự ý mang vớ áp lực y khoa độ nén cao nếu bạn mắc bệnh động mạch ngoại biên (tắc mạch chi dưới, bàn chân lạnh tím, đau cách hồi khi đi bộ) hoặc suy tim mất bù — cần bác sĩ kiểm tra chỉ số ABI trước.",
    "source": "ESVS Clinical Practice Guidelines on Chronic Venous Disease (2022); Mayo Clinic; NHS.",
    "relatedDiseases": [
      "varicose-veins",
      "hemorrhoids",
      "osteoarthritis"
    ],
    "relatedNutrients": [
      "fiber",
      "water-electrolytes"
    ],
    "relatedDrugs": []
  },
  {
    "id": "first-aid-choking",
    "title": "Sơ cứu Hóc dị vật đường thở (Heimlich người lớn & Vỗ lưng–Ấn ngực trẻ nhỏ)",
    "pillar": "Sơ cứu & Nhận diện cấp cứu",
    "evidenceGrade": "A",
    "isEmergency": true,
    "urgency": "emergency-115",
    "emergencyRule": "Nếu nạn nhân KHÔNG thể ho thành tiếng, KHÔNG nói được, ôm cổ, mặt tím tái hoặc bất tỉnh: gọi cấp cứu 115 NGAY lập tức và thực hiện nghiệm pháp tống dị vật tức thì (nếu bất tỉnh, chuyển sang ép tim CPR ngay).",
    "action": "Nếu nạn nhân còn ho mạnh được: khuyến khích tiếp tục ho, không vỗ lưng. Theo AHA 2025, nếu tắc hoàn toàn ở người lớn/trẻ >1 tuổi còn tỉnh: luân phiên 5 cái vỗ lưng dứt khoát giữa hai xương bả vai (bắt đầu bằng vỗ lưng) với 5 lần ép bụng Heimlich (đứng sau lưng, nắm đấm đặt trên rốn dưới mũi ức, giật mạnh vào trong – hướng lên trên) cho đến khi dị vật bật ra. Với trẻ nhũ nhi (<1 tuổi): đặt trẻ nằm sấp dọc cẳng tay đầu thấp hơn thân, vỗ dứt khoát 5 lần giữa hai xương bả vai; sau đó lật ngửa đầu thấp hơn thân và dùng GÓT MỘT BÀN TAY (bỏ kỹ thuật 2 ngón tay) ấn ngực 5 lần ở nửa dưới xương ức; lặp lại đến khi dị vật ra ngoài hoặc trẻ bất tỉnh thì bắt đầu CPR ngay.",
    "mechanism": "Ép bụng (ở người lớn/trẻ lớn) hoặc vỗ lưng – ấn ngực (ở trẻ <1 tuổi) làm tăng đột ngột áp lực lồng ngực giống như một cơn ho nhân tạo mạnh, đẩy luồng khí còn lại trong phổi bật dị vật ra khỏi thanh quản/khí quản.",
    "cautions": "Với phụ nữ mang thai lớn hoặc người quá béo phì không vòng tay qua bụng được: đặt tay lên giữa xương ức để ÉP NGỰC thay vì ép bụng. Sau khi dị vật đã bật ra thành công bằng nghiệm pháp Heimlich, vẫn nên đi khám bác sĩ để kiểm tra tổn thương nội tạng hoặc dị vật sót.",
    "neverDo": [
      "Tuyệt đối KHÔNG dùng ngón tay móc mù vào họng khi không nhìn thấy rõ dị vật (dễ đẩy dị vật tụt sâu hơn gây tắc kín đường thở).",
      "KHÔNG làm nghiệm pháp ép bụng (Heimlich) cho trẻ dưới 1 tuổi vì dễ gây vỡ gan/lách.",
      "KHÔNG cho nạn nhân uống nước hoặc nuốt cơm để trôi dị vật đường thở."
    ],
    "source": "AHA CPR & First Aid Guidelines (2025); ERC Resuscitation Guidelines; Hội Chữ thập đỏ.",
    "relatedDiseases": [],
    "relatedNutrients": [],
    "relatedDrugs": []
  },
  {
    "id": "first-aid-febrile-seizure",
    "title": "Xử trí Sốt co giật ở trẻ nhỏ đúng chuẩn nhi khoa",
    "pillar": "Sơ cứu & Nhận diện cấp cứu",
    "evidenceGrade": "A",
    "isEmergency": true,
    "urgency": "emergency-115",
    "emergencyRule": "Gọi 115 hoặc đưa đi cấp cứu ngay nếu cơn co giật kéo dài từ 5 phút trở lên, trẻ khó thở/tím tái kéo dài, co giật chỉ một bên cơ thể, tái phát trong 24 giờ, trẻ không tỉnh sau cơn hoặc trẻ dưới 6 tháng tuổi.",
    "action": "Bước 1: Giữ bình tĩnh và nhìn đồng hồ để đếm thời gian cơn giật. Bước 2: Đặt trẻ nằm nghiêng sang một bên (tư thế hồi sức) trên sàn phẳng hoặc giường rộng, dọn sạch vật cứng/sắc xung quanh. Bước 3: Nới lỏng cổ áo, cởi bớt lớp quần áo dày cho thoáng khí. Bước 4: Đợi cơn giật tự chấm dứt (đa số kéo dài 1–3 phút). Nếu trẻ đang sốt cao và cơn đã dừng, có thể đặt viên hạ sốt Paracetamol hậu môn đúng liều cân nặng nếu trẻ chưa tỉnh hẳn để uống. Bước 5: Đưa trẻ đi khám bác sĩ để xác định nguyên nhân gây sốt.",
    "mechanism": "Đặt nằm nghiêng giúp nước bọt và chất nôn chảy ra ngoài, giữ thông thoáng đường thở và ngăn tụt lưỡi hay hít sặc vào phổi trong khi cơn phóng điện não thoáng qua tự kết thúc.",
    "cautions": "Thuốc hạ sốt giúp trẻ thoải mái hơn sau cơn nhưng không đảm bảo ngăn được cơn co giật nếu thân nhiệt tiếp tục biến động. Không tự ý dùng thuốc an thần/chống co giật khi không có hướng dẫn của bác sĩ nhi khoa.",
    "neverDo": [
      "Tuyệt đối KHÔNG nhét thìa, đũa, khăn hay ngón tay vào miệng trẻ.",
      "Tuyệt đối KHÔNG vắt chanh, đổ nước hoặc ép uống thuốc khi trẻ đang co giật hoặc chưa tỉnh táo hoàn toàn (nguy cơ sặc phổi tử vong).",
      "KHÔNG đè giữ ghì chặt tay chân trẻ và KHÔNG chườm đá lạnh hoặc lau cồn lên da trẻ."
    ],
    "source": "AAP Clinical Practice Guideline on Febrile Seizures; NHS; Bệnh viện Nhi Trung ương.",
    "relatedDiseases": [
      "febrile-seizure",
      "hand-foot-mouth",
      "influenza"
    ],
    "relatedNutrients": [
      "water-electrolytes"
    ],
    "relatedDrugs": [
      "drug-paracetamol-otc"
    ]
  },
  {
    "id": "first-aid-hypoglycemia",
    "title": "Cấp cứu Hạ đường huyết cấp theo Quy tắc 15–15",
    "pillar": "Sơ cứu & Nhận diện cấp cứu",
    "evidenceGrade": "A",
    "isEmergency": true,
    "urgency": "emergency-115",
    "emergencyRule": "Nếu người bệnh lơ mơ, co giật hoặc bất tỉnh (hạ đường huyết nặng <3,0 mmol/L): KHÔNG ép ăn uống qua miệng — đặt nằm nghiêng an toàn, dùng bút tiêm/xịt mũi Glucagon (nếu có sẵn) và gọi cấp cứu 115 NGAY lập tức.",
    "action": "Khi đường huyết <3,9 mmol/L (70 mg/dL) hoặc có triệu chứng run tay, vã mồ hôi lạnh, đói cồn cào, tim đập nhanh ở người đái tháo đường CÒN TỈNH TÁO: áp dụng Quy tắc 15–15 của ADA. (1) Nạp ngay 15g đường hấp thu nhanh: 3–4 viên kẹo đường/glucose, HOẶC 120 ml (nửa cốc) nước ngọt có đường/nước ép trái cây, HOẶC 1 thìa canh đường/mật ong pha nước. (2) Chờ đúng 15 phút rồi đo lại đường huyết. (3) Nếu vẫn <3,9 mmol/L, lặp lại thêm 15g đường nhanh nữa. (4) Khi đường huyết đã ≥3,9 mmol/L, ăn thêm 1 bữa phụ nhẹ chứa tinh bột phức + đạm (như lát bánh mì + sữa/trứng) nếu bữa chính còn cách hơn 1 giờ.",
    "mechanism": "Glucose đơn hấp thu trực tiếp qua ruột non vào máu trong vòng 10–15 phút để khôi phục ngay nguồn năng lượng duy nhất cho tế bào não, tránh tổn thương thần kinh không hồi phục.",
    "cautions": "Người đang dùng thuốc ức chế alpha-glucosidase (Acarbose) phải dùng glucose tinh khiết (viên glucose/mật ong) vì thuốc làm chậm hấp thu đường mía (sucrose). Tìm nguyên nhân hạ đường huyết (bỏ bữa, quá liều Insulin/Sulfonylurea, tập nặng) để báo bác sĩ chỉnh liều.",
    "neverDo": [
      "KHÔNG đổ nước đường hoặc nhét kẹo vào miệng người đã lơ mơ hay bất tỉnh (gây sặc tắc đường thở).",
      "KHÔNG dùng sô-cô-la, bánh kem nhiều chất béo hoặc sữa nguyên kem để cấp cứu ban đầu vì chất béo làm chậm tốc độ hấp thu đường."
    ],
    "source": "ADA Standards of Care in Diabetes (2025 — Glycemic Goals & Hypoglycemia); NHS.",
    "relatedDiseases": [
      "t2dm",
      "gestational-diabetes"
    ],
    "relatedNutrients": [
      "complex-carbs"
    ],
    "relatedDrugs": [
      "drug-metformin"
    ]
  },
  {
    "id": "first-aid-animal-bite-rabies",
    "title": "Sơ cứu Chó/Mèo cắn & Quy trình phòng Bệnh Dại ngay trong giờ đầu",
    "pillar": "Sơ cứu & Nhận diện cấp cứu",
    "evidenceGrade": "A",
    "isEmergency": true,
    "urgency": "emergency-115",
    "emergencyRule": "Đến cơ sở y tế ngay trong ngày với mọi vết chó/mèo/dơi cắn, cào chảy máu hoặc liếm lên vết thương hở. Đi cấp cứu ngay nếu chảy máu nhiều, vết cắn ở đầu–mặt–cổ–bàn tay hoặc nghi phơi nhiễm Độ III (cần tiêm cả Huyết thanh kháng dại RIG lẫn vắc-xin).",
    "action": "Bước 1 (Quan trọng nhất): Đặt ngay vết thương dưới vòi nước sạch chảy liên tục, rửa thật kỹ với xà phòng trong tối thiểu 15 phút để rửa trôi cơ học virus dại trong nước bọt. Bước 2: Sát khuẩn nhẹ nhàng bằng dung dịch Povidone-Iodine (Betadine) hoặc cồn 70%. Bước 3: Băng hờ bằng gạc sạch (nếu chảy máu nhiều thì ép gạc cầm máu), không băng kín bít. Bước 4: Đến trung tâm tiêm chủng/y tế dự phòng càng sớm càng tốt để bác sĩ phân độ phơi nhiễm, tiêm vắc-xin dại, huyết thanh kháng dại (nếu độ III) và đánh giá tiêm phòng uốn ván.",
    "mechanism": "Virus dại có lớp vỏ lipid rất nhạy cảm với xà phòng và chất sát khuẩn; rửa dưới vòi nước chảy đủ 15 phút có thể loại bỏ phần lớn tải lượng virus trước khi virus kịp bám vào đầu mút dây thần kinh.",
    "cautions": "Luôn đánh giá thêm tình trạng tiêm phòng uốn ván và nguy cơ nhiễm trùng vi khuẩn (Pasteurella) nhất là với vết mèo cắn sâu ở bàn tay. Nhốt theo dõi con vật 10 ngày nếu là vật nuôi trong nhà, không đánh chết con vật để tiện theo dõi lâm sàng.",
    "neverDo": [
      "Tuyệt đối KHÔNG đắp lá, bôi thuốc nam, ớt, tỏi, nhựa cây hay rạch/hút máu vết thương.",
      "KHÔNG tự khâu kín vết thương ngay lập tức (trừ trường hợp chảy máu lớn cần xử trí chuyên khoa sau khi đã thấm huyết thanh kháng dại).",
      "KHÔNG trì hoãn tiêm phòng để chờ xem chó có ốm hay không nếu vết cắn nặng hoặc ở vùng đầu–mặt–cổ."
    ],
    "source": "WHO Rabies Post-Exposure Prophylaxis Guidelines; Bộ Y tế Việt Nam; CDC.",
    "relatedDiseases": [
      "rabies-pep"
    ],
    "relatedNutrients": [],
    "relatedDrugs": []
  },
  {
    "id": "first-aid-snakebite",
    "title": "Sơ cứu Rắn cắn đúng chuẩn WHO tại Việt Nam",
    "pillar": "Sơ cứu & Nhận diện cấp cứu",
    "evidenceGrade": "A",
    "isEmergency": true,
    "urgency": "emergency-115",
    "emergencyRule": "Mọi trường hợp nghi rắn độc cắn (hoặc không rõ loại rắn) đều là cấp cứu y khoa: gọi 115 hoặc đưa ngay đến bệnh viện có huyết thanh kháng nọc rắn. Cấp cứu tối khẩn nếu có sụp mi, khó nuốt, khó thở, sưng nề lan nhanh hoặc chảy máu không cầm.",
    "action": "Bước 1: Đưa nạn nhân ra khỏi tầm tấn công của rắn, trấn an nạn nhân nằm yên tuyệt đối để làm chậm nhịp tim và tốc độ lan nọc. Bước 2: Tháo ngay nhẫn, đồng hồ, vòng tay, giày dép chật trước khi chi bị sưng nề. Bước 3: Rửa nhẹ bề mặt vết cắn bằng nước sạch, che phủ bằng gạc sạch. Bước 4: Bất động chi bị cắn bằng nẹp (giống nẹp gãy xương) và giữ chi ở vị trí ngang hoặc thấp hơn mức tim; vận chuyển nạn nhân bằng cáng/xe đến bệnh viện gần nhất. Nếu chụp được ảnh con rắn từ khoảng cách an toàn thì đưa bác sĩ xem (không cố bắt hay đuổi đánh rắn).",
    "mechanism": "Nọc rắn lan truyền chủ yếu qua hệ bạch huyết nhờ sự co bóp cơ vân khi vận động; nằm yên và bất động chi giúp kéo dài thời gian vàng đưa nạn nhân tới bệnh viện truyền huyết thanh kháng nọc đặc hiệu.",
    "cautions": "Băng ép bất động toàn chi (pressure immobilization) chỉ áp dụng khi chắc chắn là nhóm rắn độc thần kinh (hổ mang chúa, cạp nia, cạp nong, rắn biển) và người thực hiện có kỹ năng; tránh băng ép chặt với rắn lục/hổ mang đất gây hoại tử mô tại chỗ. Khi không chắc loại rắn, ưu tiên bất động bằng nẹp và chuyển viện nhanh nhất.",
    "neverDo": [
      "Tuyệt đối KHÔNG garo chặt phía trên vết cắn (gây thiếu máu hoại tử cụt chi và sốc khi tháo garo).",
      "Tuyệt đối KHÔNG rạch vết cắn, dùng miệng hút nọc, chườm đá lạnh hay đắp lá/thuốc nam.",
      "KHÔNG cho nạn nhân tự chạy bộ, uống rượu bia hoặc uống Aspirin/NSAIDs (làm nặng thêm rối loạn đông máu)."
    ],
    "source": "WHO Guidelines for the Management of Snakebites (South-East Asia); Trung tâm Chống độc BV Bạch Mai.",
    "relatedDiseases": [],
    "relatedNutrients": [],
    "relatedDrugs": [
      "drug-nsaids"
    ]
  },
  {
    "id": "first-aid-drowning-cpr",
    "title": "Sơ cứu Đuối nước & Ép tim ngoài lồng ngực cơ bản (CPR)",
    "pillar": "Sơ cứu & Nhận diện cấp cứu",
    "evidenceGrade": "A",
    "isEmergency": true,
    "urgency": "emergency-115",
    "emergencyRule": "Bất kỳ nạn nhân đuối nước nào bất tỉnh, không thở hoặc chỉ thở ngáp đều đang ngừng tuần hoàn do thiếu oxy: gọi 115 ngay và bắt đầu hồi sức tim phổi (CPR) tức thì ngay trên bờ, không mất thời gian dốc nước.",
    "action": "Bước 1 (An toàn người cứu): Không nhảy xuống nước nếu không có kỹ năng cứu hộ — ưu tiên ném phao, dây, sào dài. Bước 2: Đưa nạn nhân lên mặt phẳng cứng, kiểm tra đáp ứng và hơi thở trong tối đa 10 giây. Bước 3 (Nếu không thở): Với đuối nước (ngừng tim do thiếu oxy), ưu tiên thổi ngạt cứu hộ 2–5 nhịp ban đầu nếu biết kỹ thuật, sau đó thực hiện chu kỳ 30 lần ép tim : 2 lần thổi ngạt (nếu không biết/ngại thổi ngạt, thực hiện ép tim liên tục Hands-Only CPR). Vị trí ép tim: giữa nửa dưới xương ức, tốc độ 100–120 lần/phút, độ sâu 5–6 cm (ở trẻ nhỏ khoảng 1/3 bề dày lồng ngực), để ngực nở hoàn toàn sau mỗi lần ép. Duy trì liên tục cho đến khi nạn nhân thở lại hoặc đội 115 tiếp quản.",
    "mechanism": "Ép tim đúng tốc độ và độ sâu tạo tuần hoàn nhân tạo duy trì tưới máu não và cơ tim trong thời gian vàng 4–6 phút đầu trước khi tế bào não tổn thương vĩnh viễn.",
    "cautions": "Mọi nạn nhân đuối nước dù đã tỉnh lại sau sơ cứu vẫn BẮT BUỘC đến bệnh viện theo dõi ít nhất 6–24 giờ vì nguy cơ phù phổi cấp thứ phát và hạ thân nhiệt. Giữ ấm cơ thể bằng cách cởi đồ ướt và đắp chăn khô.",
    "neverDo": [
      "Tuyệt đối KHÔNG dốc ngược nạn nhân vác chạy quanh sân (làm mất thời gian vàng cấp cứu não, không đẩy được nước khỏi phổi và dễ gây trào ngược dạ dày sặc phổi).",
      "KHÔNG dừng ép tim quá 10 giây khi nạn nhân chưa có dấu hiệu sống rõ rệt."
    ],
    "source": "AHA 2024 Focused Update on Drowning & CPR; ERC Guidelines; Hội Hồi sức Cấp cứu Việt Nam.",
    "relatedDiseases": [],
    "relatedNutrients": [],
    "relatedDrugs": []
  },
  {
    "id": "first-aid-methanol-food-poisoning",
    "title": "Nhận diện & Xử trí sớm Ngộ độc Rượu Methanol và Ngộ độc Thực phẩm",
    "pillar": "Sơ cứu & Nhận diện cấp cứu",
    "evidenceGrade": "A",
    "isEmergency": true,
    "urgency": "emergency-115",
    "emergencyRule": "Gọi 115 hoặc đưa đi cấp cứu NGAY nếu sau uống rượu (đặc biệt sau 12–24 giờ) xuất hiện nhìn mờ, nhìn đôi, thấy màn sương trắng, đau đầu dữ dội, thở nhanh sâu, nôn nhiều hoặc lơ mơ (nghi ngộ độc Methanol). Với ngộ độc thực phẩm: đi viện ngay nếu sụp mi, nói khó, yếu liệt cơ (nghi Botulinum), nôn không uống được nước hoặc đi ngoài phân máu.",
    "action": "Ngộ độc rượu Methanol: Khác với say rượu ethanol thông thường, triệu chứng độc nặng thường khởi phát muộn sau 12–24 giờ khi gan chuyển hóa methanol thành axit formic gây toan chuyển hóa nặng và phá hủy thần kinh thị giác. Cần đưa bệnh nhân tới bệnh viện có khả năng lọc máu và dùng thuốc giải độc (Fomepizole hoặc Ethanol y tế truyền tĩnh mạch theo phác đồ) càng sớm càng tốt, mang theo mẫu rượu nghi ngờ nếu có. Ngộ độc thực phẩm nhẹ (nôn, tiêu chảy không có dấu hiệu đỏ): bù nước sớm bằng Oresol 245 mOsm/L từng ngụm nhỏ, nghỉ ngơi, ăn thức ăn mềm nhạt khi hết nôn.",
    "mechanism": "Methanol bản thân ít gây say nhưng bị men ADH tại gan chuyển hóa thành formaldehyde và axit formic cực độc gây mù vĩnh viễn, tổn thương hạch nền não và tử vong do toan máu nặng nếu không được giải độc và lọc máu kịp thời.",
    "cautions": "Không uống rượu không rõ nguồn gốc, rượu pha cồn công nghiệp; không ăn đồ hộp bị phồng nắp, móp méo hoặc thực phẩm ủ kín có mùi vị lạ (nguy cơ độc tố Botulinum).",
    "neverDo": [
      "KHÔNG tự móc họng gây nôn ở người đang lơ mơ, say nặng hoặc nghi uống hóa chất ăn mòn (dễ sặc phổi tử vong).",
      "KHÔNG để người nghi ngộ độc Methanol ngủ qua đêm ở nhà với suy nghĩ chỉ là say rượu thông thường.",
      "KHÔNG tự ý uống thuốc cầm tiêu chảy (Loperamide) khi nghi ngộ độc thực phẩm do vi khuẩn/độc tố."
    ],
    "source": "Trung tâm Chống độc Bệnh viện Bạch Mai; WHO Methanol Poisoning Outbreaks Guide; CDC Food Safety.",
    "relatedDiseases": [
      "pediatric-diarrhea"
    ],
    "relatedNutrients": [
      "oresol",
      "water-electrolytes"
    ],
    "relatedDrugs": [
      "drug-paracetamol-otc"
    ]
  },
  {
    "id": "first-aid-heatstroke",
    "title": "Sơ cứu Say nắng & Sốc nhiệt (Heatstroke) mùa nắng nóng",
    "pillar": "Sơ cứu & Nhận diện cấp cứu",
    "evidenceGrade": "A",
    "isEmergency": true,
    "urgency": "emergency-115",
    "emergencyRule": "Sốc nhiệt là tình trạng đe dọa tính mạng khi thân nhiệt ≥40°C kèm rối loạn thần kinh trung ương (lú lẫn, nói nhảm, kích động, co giật hoặc ngất/hôn mê): gọi 115 NGAY và làm mát cơ thể tích cực TỨC THÌ trước khi chờ xe cấp cứu.",
    "action": "Bước 1: Di chuyển nạn nhân ngay vào nơi râm mát hoặc phòng điều hòa, cởi bỏ bớt quần áo dày/chật. Bước 2 (Làm mát nhanh — nguyên tắc 'Cool First, Transport Second'): dội/phun nước mát liên tục khắp cơ thể kết hợp quạt mạnh để bay hơi nhiệt, HOẶC đắp khăn ướt lạnh/túi chườm mát vào vùng nách, bẹn, cổ (nếu có bồn nước mát ở môi trường thể thao có thể ngâm mình trừ đầu cổ). Bước 3: Nếu nạn nhân còn hoàn toàn tỉnh táo và không nôn, cho uống từng ngụm nhỏ nước mát hoặc Oresol. Bước 4: Ngưng làm mát tích cực khi thân nhiệt hạ xuống khoảng 38,5°C và chuyển viện theo dõi biến chứng thận/cơ/đông máu.",
    "mechanism": "Khi thân nhiệt lõi vượt 40°C kéo dài, protein tế bào bị biến tính gây tổn thương nhanh não bộ, tiêu cơ vân, suy thận cấp và rối loạn đông máu rải rác; hạ thân nhiệt nhanh trong 30 phút đầu quyết định tỷ lệ sống còn.",
    "cautions": "Người cao tuổi, trẻ nhỏ, người lao động ngoài trời, người chạy bộ đường dài và người đang dùng thuốc lợi tiểu hoặc thuốc kháng cholinergic có nguy cơ sốc nhiệt cao nhất. Phân biệt kiệt sức do nhiệt (tỉnh táo, vã mồ hôi nhiều, chuột rút) với sốc nhiệt (có lú lẫn/ngất).",
    "neverDo": [
      "KHÔNG cho nạn nhân uống Paracetamol hoặc Ibuprofen để hạ sốt do sốc nhiệt (thuốc hạ sốt không có tác dụng với tăng thân nhiệt do môi trường và còn tăng gánh nặng gan/thận đang tổn thương).",
      "KHÔNG đổ nước vào miệng người đang lơ mơ, lú lẫn hoặc ngất.",
      "KHÔNG dùng cồn xoa lên da nạn nhân."
    ],
    "source": "CDC Extreme Heat & Heat-Related Illness Guidelines (2024); AHA First Aid Guidelines; Bộ Y tế VN.",
    "relatedDiseases": [],
    "relatedNutrients": [
      "oresol",
      "water-electrolytes"
    ],
    "relatedDrugs": [
      "drug-diuretics",
      "drug-paracetamol-otc"
    ]
  },
  {
    "id": "atopic-skin-barrier-care",
    "title": "Quy tắc 'Ngâm – Thoa trong 3 phút' phục hồi hàng rào da khô & Viêm da cơ địa",
    "pillar": "Phòng bệnh & Tầm soát",
    "evidenceGrade": "A",
    "action": "Tắm nhanh 5–10 phút bằng nước ấm vừa (khoảng 35–37°C, không dùng nước nóng rát) với sữa tắm dịu nhẹ không xà phòng/không hương liệu. Dùng khăn bông mềm thấm nhẹ (không chà xát mạnh) để da còn hơi ẩm, sau đó thoa ngay một lớp kem hoặc thuốc mỡ dưỡng ẩm dày (chứa ceramide, petrolatum, glycerin) trong vòng 3 phút đầu để khóa ẩm tối đa.",
    "mechanism": "Lớp biểu bì ngậm nước ngay sau khi tắm sẽ bốc hơi rất nhanh nếu để khô tự nhiên, kéo theo nước từ lớp sâu khiến da càng khô nứt. Thoa chất khóa ẩm trong 3 phút đầu giảm mạnh mất nước qua biểu bì (TEWL) và phục hồi cấu trúc lipid bảo vệ da.",
    "cautions": "Tránh các sản phẩm chứa hương liệu, tinh dầu nồng độ cao hoặc cồn khô dễ gây kích ứng da nhạy cảm. Nếu đang bôi thuốc kháng viêm theo toa bác sĩ, thoa thuốc điều trị lên vùng tổn thương trước rồi thoa dưỡng ẩm lên toàn thân.",
    "source": "AAD 2024 Atopic Dermatitis Guidelines; NICE CG57.",
    "relatedDiseases": [
      "atopic-dermatitis",
      "psoriasis",
      "urticaria"
    ],
    "relatedNutrients": [
      "vitamin-d3",
      "omega3"
    ],
    "relatedDrugs": [
      "drug-corticosteroids"
    ]
  },
  {
    "id": "saline-nasal-irrigation",
    "title": "Rửa mũi xoang bằng nước muối sinh lý đúng kỹ thuật & An toàn vô trùng",
    "pillar": "Phòng bệnh & Tầm soát",
    "evidenceGrade": "A",
    "action": "Sử dụng nước muối sinh lý 0,9% đẳng trương đóng chai vô trùng HOẶC pha gói muối rửa mũi chuyên dụng với NƯỚC CẤT / NƯỚC ĐUN SÔI ĐỂ NGUỘI ẤM (35–37°C). Nghiêng đầu khoảng 45° qua bồn rửa, há miệng thở đều bằng miệng (không nín thở, không nuốt), bơm nhẹ nhàng dung dịch vào lỗ mũi trên để chảy ra lỗ mũi dưới, sau đó xì mũi thật nhẹ từng bên một. Rửa sạch và phơi khô bình rửa sau mỗi lần dùng.",
    "mechanism": "Dòng nước muối đẳng trương rửa trôi cơ học dịch nhầy đặc, phấn hoa, bụi mịn PM2.5 và chất trung gian gây viêm, đồng thời cải thiện tần số đập của hệ thống lông chuyển niêm mạc mũi xoang (Cochrane Review).",
    "cautions": "Không bơm quá mạnh khi mũi đang tắc nghẹt hoàn toàn hai bên hoặc đang viêm tai giữa cấp vì áp lực cao có thể đẩy dịch lên vòi nhĩ gây đau tai.",
    "neverDo": [
      "Tuyệt đối KHÔNG dùng nước máy trực tiếp chưa đun sôi để rửa mũi xoang (nguy cơ nhiễm ký sinh trùng Naegleria fowleri cực hiếm nhưng gây viêm não tử vong).",
      "KHÔNG tự pha muối ăn bếp núc không đúng nồng độ 0,9% (muối quá mặn gây bỏng rát niêm mạc, nước lọc nhạt gây phù nề đau buốt)."
    ],
    "source": "CDC Safe Sinus Rinsing Guidance; EPOS 2020; Cochrane Review on Saline Nasal Irrigation.",
    "relatedDiseases": [
      "rhinosinusitis",
      "allergic-rhinitis"
    ],
    "relatedNutrients": [
      "water-electrolytes"
    ],
    "relatedDrugs": []
  },
  {
    "id": "oral-hygiene-periodontitis",
    "title": "Vệ sinh răng miệng chuẩn nha khoa 2 phút & Chỉ nha khoa phòng viêm nha chu",
    "pillar": "Phòng bệnh & Tầm soát",
    "evidenceGrade": "A",
    "action": "Đánh răng đủ 2 phút, 2 lần/ngày (sáng và tối trước khi ngủ) bằng bàn chải lông mềm nghiêng góc 45° hướng về viền nướu (kỹ thuật Bass cải tiến) cùng kem đánh răng chứa Fluoride (1.350–1.500 ppm cho người lớn). Nhổ bọt thừa nhưng không súc miệng lại bằng quá nhiều nước để giữ lớp Fluoride bảo vệ men răng. Làm sạch kẽ răng tối thiểu 1 lần mỗi tối bằng chỉ nha khoa hoặc bàn chải kẽ phù hợp, kết hợp lấy cao răng mỗi 6 tháng.",
    "mechanism": "Bàn chải thông thường chỉ làm sạch khoảng 60% bề mặt răng; 40% mảng bám kẽ răng nếu để quá 24–48 giờ sẽ bắt đầu khoáng hóa thành cao răng gây viêm nướu, tiêu xương ổ răng và tăng gánh nặng viêm hệ thống (liên quan kiểm soát đường huyết và tim mạch).",
    "cautions": "Chờ ít nhất 30 phút sau khi ăn uống đồ chua (chanh, nước cam, nước ngọt có ga) mới đánh răng để tránh mài mòn lớp men răng đang tạm mềm do axit.",
    "source": "ADA Oral Health Guidelines; EFP Periodontal Care Recommendations; NHS.",
    "relatedDiseases": [
      "periodontitis",
      "t2dm",
      "heart-failure"
    ],
    "relatedNutrients": [
      "calcium",
      "vitamin-d3",
      "vitamin-c"
    ],
    "relatedDrugs": [
      "drug-bisphosphonate"
    ]
  },
  {
    "id": "high-risk-vaccination-screening",
    "title": "Lịch Tiêm chủng & Tầm soát mở rộng cho nhóm nguy cơ đặc thù tại Việt Nam",
    "pillar": "Phòng bệnh & Tầm soát",
    "evidenceGrade": "A",
    "action": "Ngoài lịch tầm soát theo tuổi, rà soát 4 nhóm nguy cơ cao: (1) Phụ nữ mang thai: tiêm Tdap (ho gà–uốn ván–bạch hầu) mỗi thai kỳ ở tuần 27–36, tiêm Cúm bất hoạt bất kỳ quý nào và tầm soát GDM 75g OGTT tuần 24–28; (2) Người viêm gan B mạn: siêu âm gan + AFP mỗi 6 tháng và tiêm phòng Viêm gan A; (3) Người hút thuốc ≥20 bao-năm (50–80 tuổi): chụp CT ngực liều thấp (LDCT) hằng năm; (4) Người có bệnh tim/phổi/thận/tiểu đường mạn: tiêm Cúm hằng năm, Phế cầu (PCV20/PCV21), Viêm gan B và Zona (từ 50 tuổi).",
    "mechanism": "Phân tầng theo yếu tố nguy cơ giúp tập trung nguồn lực tầm soát đúng đối tượng có xác suất tiền kiểm cao nhất, tối đa hóa số ca phát hiện ở giai đoạn chữa khỏi và giảm tối thiểu dương tính giả ở nhóm nguy cơ thấp.",
    "cautions": "Phụ nữ mang thai KHÔNG tiêm vắc-xin sống giảm độc lực (như Sởi–Quai bị–Rubella MMR, Thủy đậu) trong thai kỳ — nên hoàn tất tối thiểu 1–3 tháng trước khi có kế hoạch mang thai.",
    "source": "CDC Adult Immunization Schedule (2025); USPSTF A & B Recommendations; Bộ Y tế VN.",
    "relatedDiseases": [
      "hepatitis-b",
      "hepatitis-c",
      "gestational-diabetes",
      "preeclampsia",
      "heart-failure",
      "copd"
    ],
    "relatedNutrients": [
      "vitamin-b9",
      "vitamin-d3",
      "calcium"
    ],
    "relatedDrugs": []
  },
  {
    "id": "supplement-safety-audit",
    "title": "Quy tắc 5 bước kiểm định Thực phẩm chức năng (TPCN) trước khi mua",
    "pillar": "Phòng bệnh & Tầm soát",
    "evidenceGrade": "A",
    "action": "Trước khi mua bất kỳ viên bổ sung hay thảo dược nào, tự kiểm tra 5 câu hỏi: (1) Mục đích rõ ràng hay đang bị thu hút bởi lời hứa 'giải độc, chữa bách bệnh, thay thuốc kê đơn'? (2) Hoạt chất có bằng chứng Mức A/B trên người từ nguồn độc lập (NIH ODS/Cochrane) hay mới chỉ là thí nghiệm chuột? (3) Có xác nhận thiếu hụt qua xét nghiệm/khẩu phần không và tổng liều có vượt ngưỡng UL an toàn không? (4) Có tương tác với thuốc kê đơn đang uống (Warfarin, DOACs, Statin, Levothyroxine, tiểu đường) không? (5) Sản phẩm có chứng nhận kiểm nghiệm độc lập về độ tinh khiết (USP, NSF, Informed Choice hoặc công bố rõ từ nhà sản xuất uy tín) thay vì hàng xách tay/thuốc nam không nhãn mác không?",
    "mechanism": "Khác với thuốc kê đơn phải chứng minh hiệu quả và độ an toàn qua 3 pha thử nghiệm lâm sàng trước khi lưu hành, thực phẩm chức năng đa số chỉ kiểm soát ở mức an toàn thực phẩm cơ bản — dễ xảy ra sai lệch hàm lượng, nhiễm kim loại nặng hoặc trộn lén thuốc tây (corticoid, sibutramine, sildenafil).",
    "cautions": "Mang toàn bộ lọ TPCN và thảo dược đang uống (hoặc chụp ảnh bảng thành phần) cho bác sĩ/dược sĩ xem mỗi lần đi khám bệnh nền hoặc trước khi phẫu thuật ít nhất 2 tuần.",
    "neverDo": [
      "Tuyệt đối KHÔNG tự ngưng thuốc huyết áp, tiểu đường, tim mạch hay viêm gan để chuyển sang uống TPCN/thảo dược.",
      "KHÔNG mua 'thuốc nam gia truyền', 'viên giải độc gan/giảm cân cấp tốc' không công bố đầy đủ bảng thành phần định lượng."
    ],
    "source": "NIH Office of Dietary Supplements (ODS) Consumer Guide; FDA Dietary Supplement Safety; Bộ Y tế VN.",
    "relatedDiseases": [
      "masld",
      "ckd",
      "hepatitis-b"
    ],
    "relatedNutrients": [
      "milk-thistle-silymarin",
      "cordyceps",
      "ginseng-reishi",
      "shark-cartilage",
      "spirulina"
    ],
    "relatedDrugs": [
      "drug-warfarin",
      "drug-doacs",
      "drug-corticosteroids"
    ]
  },
  {
    "id": "kidney-stone-prevention-diet",
    "title": "Chế độ ăn & Uống nước thực chứng phòng Sỏi thận tái phát (AUA / EAU)",
    "pillar": "Ăn uống & Trao đổi chất",
    "evidenceGrade": "A",
    "action": "Áp dụng 5 nguyên tắc phòng sỏi thận hiệu quả nhất: (1) Uống đủ nước rải đều cả ngày để đạt thể tích nước tiểu ≥2,0–2,5 lít/ngày (nước tiểu luôn có màu vàng rơm nhạt); (2) KHÔNG kiêng Canxi từ thực phẩm tự nhiên — ăn đủ 1.000–1.200 mg Canxi/ngày từ sữa, sữa chua, đậu phụ ngay TRONG bữa ăn để Canxi gắn kết Oxalate tại ruột và thải ra phân; (3) Giảm muối ăn xuống <5 g/ngày (ăn mặn làm tăng thải Canxi qua thận rất mạnh); (4) Tăng Citrate tự nhiên từ nước chanh tươi/cam pha loãng không đường; (5) Hạn chế đạm động vật quá mức, nội tạng và nước ngọt có đường/fructose.",
    "mechanism": "Kiêng Canxi thực phẩm là sai lầm phổ biến nhất làm tăng hấp thu tự do Oxalate từ ruột vào máu rồi thải qua thận, khiến sỏi Canxi Oxalate tái phát nhanh hơn. Ngược lại, uống đủ nước làm giảm độ bão hòa tinh thể và giảm muối làm giảm rõ canxi niệu.",
    "cautions": "Người suy tim mạn hoặc suy thận giai đoạn cuối có chỉ định hạn chế dịch phải tuân theo lượng nước bác sĩ quy định. Nếu cần uống viên bổ sung Canxi, nên uống CÙNG BỮA ĂN và ưu tiên Canxi Citrate.",
    "source": "AUA Medical Management of Kidney Stones Guideline; EAU Urolithiasis Guidelines (2024); NIDDK (NIH).",
    "relatedDiseases": [
      "kidney-stones",
      "gout"
    ],
    "relatedNutrients": [
      "potassium-citrate",
      "calcium",
      "water-electrolytes"
    ],
    "relatedDrugs": [
      "drug-diuretics"
    ]
  },
  {
    "id": "polypharmacy-brown-bag-review",
    "title": "Quản lý đa thuốc người cao tuổi & Quy tắc 'Túi thuốc đi khám' (Brown-Bag Review)",
    "pillar": "Phòng bệnh & Tầm soát",
    "evidenceGrade": "A",
    "action": "Với người dùng từ 5 loại thuốc trở lên (hoặc người trên 65 tuổi): trước mỗi kỳ tái khám 6 tháng, gom TẤT CẢ lọ thuốc kê đơn, thuốc không kê đơn (giảm đau, thuốc cảm, thuốc dạ dày), thực phẩm chức năng, vitamin và thuốc nhỏ mắt vào một túi mang tới cho bác sĩ/dược sĩ rà soát toàn diện. Lập 1 danh sách duy nhất ghi rõ: Tên hoạt chất (không chỉ tên biệt dược), hàm lượng, giờ uống sáng/trưa/tối và lý do dùng; sử dụng hộp chia thuốc theo ngày (Sáng–Trưa–Tối) để tránh quên hoặc uống trùng liều.",
    "mechanism": "Đa thuốc (Polypharmacy) là nguyên nhân hàng đầu gây nhập viện do phản ứng có hại của thuốc, té ngã, lú lẫn và trùng lặp hoạt chất (đặc biệt khi người cao tuổi khám cùng lúc nhiều chuyên khoa tim mạch, xương khớp, nội tiết khác nhau).",
    "cautions": "Không tự ý bỏ bớt thuốc kê đơn khi chưa hỏi bác sĩ (nhất là thuốc chống đông, hạ áp, chẹn Beta, Corticoid, thuốc tiểu đường) — quá trình giảm bớt thuốc không cần thiết (Deprescribing) phải do bác sĩ thực hiện có lộ trình.",
    "neverDo": [
      "KHÔNG lấy đơn thuốc cũ của người thân hoặc hàng xóm có triệu chứng giống mình để mua uống chung.",
      "KHÔNG giấu bác sĩ các loại thực phẩm chức năng, nhân sâm, linh chi hoặc thuốc nam đang uống kèm."
    ],
    "source": "AGS Beers Criteria (2023) for Potentially Inappropriate Medication Use in Older Adults; WHO Medication Without Harm; NHS.",
    "relatedDiseases": [
      "hypertension",
      "t2dm",
      "heart-failure",
      "dementia",
      "ckd"
    ],
    "relatedNutrients": [
      "vitamin-b12",
      "vitamin-d3",
      "magnesium",
      "ginseng-reishi"
    ],
    "relatedDrugs": [
      "drug-warfarin",
      "drug-doacs",
      "drug-ppi",
      "drug-nsaids",
      "drug-diuretics"
    ]
  },
  {
    "id": "fall-prevention-elderly",
    "title": "Phòng ngừa té ngã tại nhà cho người cao tuổi (USPSTF Mức B / CDC STEADI)",
    "pillar": "Vận động & Tư thế",
    "evidenceGrade": "B",
    "action": "Triển khai 4 trụ cột phòng té ngã đã được chứng minh giảm gãy cổ xương đùi: (1) Vận động thăng bằng & sức mạnh chân (như Thái cực quyền/Tai Chi hoặc bài tập Otago đứng lên ngồi xuống ghế, đứng một chân có điểm tựa) 2–3 buổi/tuần; (2) Cải tạo an toàn nhà ở: lắp tay vịn trong nhà tắm/cầu thang, dùng thảm chống trượt nhà tắm, loại bỏ thảm rời dễ vấp và lắp đèn cảm biến ban đêm dọc lối đi vệ sinh; (3) Khám mắt & đo kính định kỳ hằng năm; (4) Nhờ bác sĩ rà soát nhóm thuốc dễ gây chóng mặt/té ngã (thuốc ngủ, thuốc kháng histamine gây buồn ngủ, thuốc hạ áp quá mức) và đứng dậy từ từ theo nhịp 3 bước khi rời giường.",
    "mechanism": "Té ngã là nguyên nhân số 1 gây chấn thương nặng, gãy cổ xương đùi và mất khả năng tự lập ở người ≥65 tuổi. Tập thăng bằng tăng phản xạ tư thế và sức mạnh cơ tứ đầu đùi là biện pháp can thiệp đơn lẻ hiệu quả nhất (USPSTF 2024).",
    "cautions": "Người đã từng té ngã trong 12 tháng qua hoặc có dáng đi loạng choạng nên được bác sĩ đánh giá thêm hạ huyết áp tư thế, mật độ xương DEXA và nồng độ Vitamin D.",
    "source": "USPSTF Falls Prevention in Community-Dwelling Older Adults (2024 — Grade B for Exercise); CDC STEADI Initiative; WHO.",
    "relatedDiseases": [
      "osteoporosis",
      "cataract",
      "glaucoma",
      "dementia",
      "osteoarthritis"
    ],
    "relatedNutrients": [
      "vitamin-d3",
      "calcium",
      "protein"
    ],
    "relatedDrugs": [
      "drug-ccb-betablocker",
      "drug-diuretics",
      "drug-ssri-snri"
    ]
  },
  {
    "id": "post-stroke-rehab-basics",
    "title": "Phục hồi chức năng sớm & Dự phòng Đột quỵ tái phát chuẩn AHA/ASA",
    "pillar": "Vận động & Tư thế",
    "evidenceGrade": "A",
    "action": "Sau khi qua giai đoạn cấp tại bệnh viện, tập trung 4 nguyên tắc vàng: (1) Bắt đầu vật lý trị liệu, hoạt động trị liệu và ngôn ngữ trị liệu sớm theo chỉ định (giai đoạn 3–6 tháng đầu là cửa sổ vàng của tính mềm dẻo thần kinh); (2) Đánh giá rối loạn nuốt kỹ lưỡng trước khi cho ăn uống đường miệng để phòng viêm phổi hít (ngồi thẳng 90° khi ăn và giữ thẳng lưng 30 phút sau ăn); (3) Dự phòng tái phát chặt chẽ bằng tuân thủ tuyệt đối thuốc hạ áp, Statin, thuốc kháng tiểu cầu hoặc chống đông (nếu có rung nhĩ); (4) Tầm soát trầm cảm sau đột quỵ và tập dự phòng loét tỳ đè/co rút khớp.",
    "mechanism": "Khoảng 1/4 số ca đột quỵ là đột quỵ tái phát — kiểm soát huyết áp, LDL-C, rung nhĩ và bỏ thuốc lá giúp giảm tới 70–80% nguy cơ tái phát; đồng thời tập lặp lại các động tác có mục đích kích thích não bộ tái tổ chức đường dẫn truyền thần kinh mới.",
    "cautions": "Nếu bệnh nhân có dấu hiệu ho sặc khi uống nước lỏng, giọng nói ướt khàn sau ăn hoặc sốt tái diễn, cần báo bác sĩ đánh giá ngay rối loạn nuốt thay vì cố ép ăn uống.",
    "neverDo": [
      "Tuyệt đối KHÔNG tự ý ngưng thuốc chống đông/kháng tiểu cầu, Statin hay thuốc huyết áp để chuyển sang uống An Cung Ngưu Hoàng Hoàn hay thực phẩm chức năng.",
      "KHÔNG xoa bóp giật mạnh vùng vai bên liệt (dễ gây bán trật khớp vai và đau vai mạn tính)."
    ],
    "source": "AHA/ASA Guideline for the Prevention of Stroke in Patients With Stroke and TIA; AHA Adult Stroke Rehabilitation Guideline.",
    "relatedDiseases": [
      "hypertension",
      "atrial-fibrillation",
      "dyslipidemia",
      "depression"
    ],
    "relatedNutrients": [
      "protein",
      "omega3",
      "vitamin-d3"
    ],
    "relatedDrugs": [
      "drug-antiplatelets",
      "drug-doacs",
      "drug-warfarin",
      "drug-statin"
    ]
  },
  {
    "id": "smart-lab-prep-fasting",
    "title": "Chuẩn bị đúng trước ngày Xét nghiệm máu tổng quát để tránh sai lệch kết quả",
    "pillar": "Phòng bệnh & Tầm soát",
    "evidenceGrade": "A",
    "action": "Để kết quả đường huyết, mỡ máu, men gan và tuyến giáp phản ánh đúng thực tế: (1) Nhịn ăn 8–12 giờ trước khi lấy máu (chỉ tính với đường huyết đói và Triglyceride; KHÔNG cần nhịn ăn quá 14 giờ vì gây đói và sai lệch chuyển hóa); (2) ĐƯỢC VÀ NÊN uống nước lọc bình thường trong thời gian nhịn ăn để tránh cô đặc máu và giúp lấy ven dễ dàng (không uống cà phê sữa, nước ngọt, trà đường); (3) Ngưng viên mọc tóc/đa vitamin chứa Biotin (Vitamin B7) liều cao ít nhất 48–72 giờ trước xét nghiệm tuyến giáp (TSH, FT4) hoặc men tim Troponin; (4) Tránh rượu bia 24–48 giờ và tránh tập tạ/chạy marathon kiệt sức trong 24–48 giờ trước xét nghiệm (vì tập quá nặng làm tăng giả men gan AST/ALT, CK và Creatinine).",
    "mechanism": "Chất béo từ bữa ăn làm tăng vọt Triglyceride trong 6–8 giờ; Biotin liều cao gây nhiễu trực tiếp phản ứng miễn dịch Streptavidin-Biotin của máy xét nghiệm miễn dịch; vận động gắng sức gây vi tổn thương cơ vân làm phóng thích AST và Creatinine vào máu.",
    "cautions": "Với thuốc kê đơn buổi sáng (đặc biệt thuốc huyết áp): đa số vẫn nên uống với một ngụm nước lọc đúng giờ trừ khi bác sĩ dặn tạm hoãn (riêng thuốc tiểu đường kích thích insulin và Levothyroxine cần hỏi bác sĩ lịch uống sáng hôm lấy máu để tránh hạ đường huyết hoặc sai định lượng thuốc).",
    "source": "FDA Safety Communication on Biotin Lab Interference; MedlinePlus Fasting for a Blood Test; ADA / ESC.",
    "relatedDiseases": [
      "t2dm",
      "dyslipidemia",
      "hypothyroidism",
      "hyperthyroidism",
      "ckd"
    ],
    "relatedNutrients": [
      "vitamin-b7",
      "creatine"
    ],
    "relatedDrugs": [
      "drug-levothyroxine",
      "drug-sulfonylurea-sglt2i"
    ]
  }
];
