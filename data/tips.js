// 32 giao thức sức khỏe hằng ngày & sổ tay sơ cứu thực chứng (6 trụ cột)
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
  }
];
