// Bản đồ tầm soát cá nhân hóa theo độ tuổi & giới tính (USPSTF 2021–2025, ADA 2026, AHA/ACC 2025, ESC 2024, CDC 2025–2026 & Thông tư 13/2026/TT-BYT)
const SCREENING_AGES = [
  {
    "id": "0-17",
    "label": "0–17 tuổi (Nhi)"
  },
  {
    "id": "18-39",
    "label": "18–39 tuổi"
  },
  {
    "id": "40-49",
    "label": "40–49 tuổi"
  },
  {
    "id": "50-64",
    "label": "50–64 tuổi"
  },
  {
    "id": "65+",
    "label": "≥65 tuổi"
  }
];

const SCREENING_MAP = {
  "0-17": {
    "headline": "Nhi khoa & Vị thành niên: Tiêm chủng mở rộng, Sàng lọc sơ sinh, Thị lực & Phát triển",
    "tipId": "",
    "common": [
      {
        "title": "Sàng lọc sơ sinh (Gót chân 48–72h sau sinh) & Theo dõi vàng da 14 ngày đầu",
        "freq": "1 lần ngay sau sinh; theo dõi da & màu phân 2 tuần đầu",
        "grade": "A",
        "detail": "Phát hiện sớm thiếu men G6PD, suy giáp bẩm sinh, tăng sản thượng thận bẩm sinh và vàng da bệnh lý (Bộ Y tế VN / AAP).",
        "relatedDiseaseId": "neonatal-jaundice"
      },
      {
        "title": "Tiêm chủng mở rộng bắt buộc (Thông tư 13/2026/TT-BYT — thay thế TT 10/2024)",
        "freq": "Đủ lịch từ sơ sinh (Viêm gan B, Lao BCG) đến 18 tháng, 7 tuổi và HPV tuổi vị thành niên",
        "grade": "A",
        "detail": "Thông tư 13/2026/TT-BYT (hiệu lực 01/07/2026) chính thức đưa Rota, Phế cầu và HPV vào danh mục TCMR bắt buộc (Điều 3). Bấm mục 'Lịch tiêm chủng VN' bên dưới để xem chi tiết.",
        "relatedDiseaseId": "measles"
      },
      {
        "title": "Theo dõi biểu đồ tăng trưởng, thiếu máu thiếu sắt & thị lực học đường",
        "freq": "Định kỳ mỗi 6–12 tháng; đo thị lực trước vào lớp 1 và hằng năm",
        "grade": "B",
        "detail": "Phát hiện sớm suy dinh dưỡng, thừa cân, cận thị học đường, cong vẹo cột sống và dấu hiệu ADHD nếu khó tập trung kéo dài.",
        "relatedDiseaseId": "child-adhd"
      },
      {
        "title": "Tẩy giun định kỳ cho trẻ từ 12–24 tháng trở lên",
        "freq": "Mỗi 6 tháng/lần theo hướng dẫn Bộ Y tế VN",
        "grade": "A",
        "detail": "Giảm thiếu máu và suy dinh dưỡng do giun truyền qua đất tại Việt Nam.",
        "relatedDiseaseId": "helminthiasis"
      }
    ],
    "female": [
      {
        "title": "Vắc-xin HPV phòng ung thư cổ tử cung",
        "freq": "Tốt nhất từ 9–14 tuổi (2 mũi cách nhau 6–12 tháng)",
        "grade": "A",
        "detail": "Đạt hiệu quả bảo vệ cao nhất trước khi có phơi nhiễm; lộ trình TCMR 2026–2028 mở rộng triển khai theo QĐ 2780 & QĐ 3245/QĐ-BYT.",
        "relatedDiseaseId": "cervical-cancer"
      }
    ],
    "male": [
      {
        "title": "Vắc-xin HPV cho trẻ trai vị thành niên",
        "freq": "Từ 9–14 tuổi (2 mũi) giúp phòng ung thư hầu họng, hậu môn và sùi mào gà",
        "grade": "B",
        "detail": "Khuyến cáo mở rộng của WHO/CDC cho cả nam và nữ vị thành niên.",
        "relatedDiseaseId": "cervical-cancer"
      }
    ]
  },
  "18-39": {
    "headline": "Giai đoạn nền tảng: Huyết áp, Viêm gan B/C & Sàng lọc sớm theo yếu tố nguy cơ",
    "tipId": "screening-18-39",
    "common": [
      {
        "title": "Đo huyết áp chuẩn tại phòng khám",
        "freq": "Mỗi 1–2 năm (hằng năm nếu huyết áp ≥120/80 mmHg hoặc BMI ≥23)",
        "grade": "A",
        "detail": "Tầm soát tăng huyết áp thầm lặng: ESC 2024 khuyến cáo đo ít nhất mỗi 3 năm ở người <40 tuổi và hằng năm từ ≥40 tuổi (hằng năm sớm hơn nếu HA ≥120/80 mmHg hoặc có yếu tố nguy cơ; USPSTF / VSH–VNHA 2024).",
        "relatedDiseaseId": "hypertension"
      },
      {
        "title": "Sàng lọc Viêm gan B (HBsAg, Anti-HBs, Anti-HBc) & Viêm gan C (Anti-HCV)",
        "freq": "Ít nhất 1 lần ở mọi người trưởng thành tại Việt Nam",
        "grade": "A",
        "detail": "Việt Nam thuộc vùng lưu hành HBV cao. Nếu âm tính cả 3 chỉ số HBV thì tiêm đủ 3 mũi vắc-xin; nếu HBsAg(+) cần theo dõi tải lượng virus và siêu âm gan định kỳ.",
        "relatedDiseaseId": "hepatitis-b"
      },
      {
        "title": "Đường huyết đói / HbA1c & Bộ mỡ máu (Lipid Panel)",
        "freq": "Bắt đầu từ tuổi 35 (hoặc sớm hơn nếu BMI ≥23, vòng eo lớn, PCOS hoặc tiền sử gia đình)",
        "grade": "B",
        "detail": "Phát hiện sớm tiền đái tháo đường và rối loạn lipid máu ở nhóm thừa cân châu Á (USPSTF/ADA).",
        "relatedDiseaseId": "t2dm"
      },
      {
        "title": "Tiêm chủng trưởng thành nền tảng",
        "freq": "Cúm hằng năm; Tdap mỗi 10 năm; HPV (nếu chưa tiêm, đến 26 tuổi hoặc trao đổi đến 45 tuổi)",
        "grade": "A",
        "detail": "Giảm mạnh nguy cơ biến chứng hô hấp và các chủng HPV nguy cơ cao gây ung thư cổ tử cung/hầu họng.",
        "relatedDiseaseId": "influenza"
      }
    ],
    "female": [
      {
        "title": "Tầm soát ung thư cổ tử cung (Pap smear / hrHPV)",
        "freq": "Tuổi 21–29: Pap mỗi 3 năm; Tuổi 30–39: hrHPV mỗi 5 năm hoặc Pap mỗi 3 năm",
        "grade": "A",
        "detail": "Khuyến cáo mức A của USPSTF và Bộ Y tế VN; phát hiện sớm tổn thương tiền ung thư cổ tử cung.",
        "relatedDiseaseId": "cervical-cancer"
      },
      {
        "title": "Công thức máu & Ferritin (nếu kinh nguyệt nhiều hoặc chuẩn bị mang thai)",
        "freq": "Khi có dấu hiệu mệt mỏi, rong kinh hoặc khám tiền sản",
        "grade": "B",
        "detail": "Phát hiện sớm thiếu máu thiếu sắt và chuẩn bị bổ sung Acid Folic 400 mcg/ngày trước thụ thai 1–3 tháng.",
        "relatedDiseaseId": "iron-deficiency-anemia"
      }
    ],
    "male": [
      {
        "title": "Đánh giá nguy cơ gan nhiễm mỡ (MASLD) & Acid Uric khi có yếu tố nguy cơ",
        "freq": "Nếu BMI ≥23, vòng eo ≥90 cm hoặc uống rượu bia thường xuyên",
        "grade": "B",
        "detail": "Kiểm tra men gan (AST/ALT), siêu âm bụng và mỡ máu để can thiệp lối sống trước khi tiến triển xơ hóa gan.",
        "relatedDiseaseId": "masld"
      }
    ],
    "avoid": "Không cần làm gói xét nghiệm chỉ dấu ung thư máu đại trà (CEA, CA 19-9, CA-125, AFP...) hay chụp CT toàn thân khi không có triệu chứng hoặc chỉ định chuyên khoa vì tỷ lệ dương tính giả rất cao."
  },
  "40-49": {
    "headline": "Giai đoạn bản lề: Bắt đầu Nhũ ảnh từ tuổi 40 & Ung thư đại trực tràng từ tuổi 45",
    "tipId": "screening-40-49",
    "common": [
      {
        "title": "Tầm soát ung thư đại trực tràng (Từ 45 tuổi)",
        "freq": "Xét nghiệm máu ẩn trong phân (FIT) hằng năm HOẶC Nội soi đại tràng mỗi 10 năm",
        "grade": "B",
        "detail": "USPSTF hạ mốc bắt đầu từ 50 xuống 45 tuổi (Mức B cho tuổi 45–49). Nội soi giúp vừa phát hiện vừa cắt polyp tiền ung thư.",
        "relatedDiseaseId": "colorectal-cancer"
      },
      {
        "title": "Huyết áp, Bộ mỡ máu (LDL-C, Triglyceride) & Đường huyết / HbA1c",
        "freq": "Huyết áp hằng năm; Mỡ máu & HbA1c mỗi 1–3 năm (hằng năm nếu có nguy cơ cao)",
        "grade": "A",
        "detail": "Đánh giá nguy cơ tim mạch xơ vữa 10 năm và phát hiện sớm đái tháo đường típ 2.",
        "relatedDiseaseId": "dyslipidemia"
      },
      {
        "title": "Chức năng thận (eGFR & uACR nước tiểu) khi có tăng huyết áp / đái tháo đường",
        "freq": "Hằng năm ở nhóm có tăng huyết áp, đái tháo đường hoặc tiền sử gia đình bệnh thận",
        "grade": "A",
        "detail": "Phát hiện bệnh thận mạn giai đoạn sớm khi can thiệp kiểm soát huyết áp và thuốc bảo vệ thận còn hiệu quả tối đa.",
        "relatedDiseaseId": "ckd"
      },
      {
        "title": "Sàng lọc Viêm gan B/C (nếu trước đây chưa từng làm)",
        "freq": "Ít nhất 1 lần; siêu âm gan + AFP mỗi 6 tháng nếu đã chẩn đoán viêm gan B mạn",
        "grade": "A",
        "detail": "Giám sát biến chứng xơ gan và ung thư biểu mô tế bào gan theo phác đồ Bộ Y tế Việt Nam.",
        "relatedDiseaseId": "hepatitis-b"
      }
    ],
    "female": [
      {
        "title": "Chụp nhũ ảnh tầm soát ung thư vú (Mammography)",
        "freq": "Mỗi 2 năm một lần bắt đầu từ tuổi 40 (Cập nhật USPSTF 2024)",
        "grade": "B",
        "detail": "Khuyến cáo mới nhất năm 2024 của USPSTF áp dụng cho tất cả phụ nữ nguy cơ trung bình từ 40 đến 74 tuổi.",
        "relatedDiseaseId": "breast-cancer"
      },
      {
        "title": "Tầm soát ung thư cổ tử cung (hrHPV / Pap)",
        "freq": "hrHPV mỗi 5 năm, hoặc đồng xét nghiệm mỗi 5 năm, hoặc Pap mỗi 3 năm",
        "grade": "A",
        "detail": "Duy trì đều đặn dù đã tiêm vắc-xin HPV.",
        "relatedDiseaseId": "cervical-cancer"
      },
      {
        "title": "Kiểm tra tuyến giáp (TSH) khi có triệu chứng nghi ngờ",
        "freq": "Khi có mệt mỏi kéo dài, tăng/sụt cân bất thường, rối loạn kinh nguyệt hoặc bướu cổ",
        "grade": "B",
        "detail": "Bệnh lý tuyến giáp (suy giáp, nhân giáp) gặp phổ biến hơn rõ rệt ở phụ nữ tuổi 40+.",
        "relatedDiseaseId": "hypothyroidism"
      }
    ],
    "male": [
      {
        "title": "Đánh giá tim mạch & Gan nhiễm mỡ chuyển hóa",
        "freq": "Định kỳ 1–2 năm/lần (huyết áp, vòng eo, lipid, men gan AST/ALT)",
        "grade": "A",
        "detail": "Nam giới tuổi 40–49 bắt đầu gia tăng rõ rệt tỷ lệ rối loạn mỡ máu, tăng huyết áp và bệnh mạch vành sớm.",
        "relatedDiseaseId": "hypertension"
      }
    ],
    "avoid": "Tránh lạm dụng chụp MRI/CT toàn thân hoặc xét nghiệm tầm soát đa ung thư chưa được USPSTF/Bộ Y tế chuẩn hóa; tuân thủ đúng độ tuổi và khoảng cách giữa các lần sàng lọc chuẩn."
  },
  "50-64": {
    "headline": "Giai đoạn trọng điểm: Ung thư đại trực tràng, Phổi (nếu hút thuốc), Tim mạch & Vắc-xin Zona",
    "tipId": "screening-50-64",
    "common": [
      {
        "title": "Tầm soát ung thư đại trực tràng (Mức A)",
        "freq": "FIT hằng năm HOẶC Nội soi đại tràng mỗi 10 năm (sớm hơn nếu từng có polyp)",
        "grade": "A",
        "detail": "Bằng chứng mạnh nhất (USPSTF Grade A) giúp giảm rõ rệt tỷ lệ tử vong do ung thư đại trực tràng ở tuổi 50–75.",
        "relatedDiseaseId": "colorectal-cancer"
      },
      {
        "title": "CT ngực liều thấp (LDCT) tầm soát ung thư phổi",
        "freq": "Hằng năm CHỈ dành cho người 50–80 tuổi hút ≥20 bao-năm (đang hút hoặc bỏ <15 năm)",
        "grade": "B",
        "detail": "Giúp phát hiện ung thư phổi giai đoạn sớm có thể phẫu thuật. Không chỉ định cho người không hút thuốc.",
        "relatedDiseaseId": "lung-cancer"
      },
      {
        "title": "Đánh giá nguy cơ tim mạch 10 năm, HbA1c, Mỡ máu & Chức năng thận",
        "freq": "Hằng năm (Huyết áp, HbA1c, Lipid, eGFR/uACR nếu có bệnh nền)",
        "grade": "A",
        "detail": "Đánh giá nguy cơ tim mạch 10 năm bằng thang điểm PREVENT (AHA/ACC 2025, ngưỡng ≥7,5%) hoặc SCORE2 (ESC 2024) để cá nhân hóa ngưỡng khởi trị Statin và mục tiêu huyết áp.",
        "relatedDiseaseId": "hypertension"
      },
      {
        "title": "Tiêm chủng tuổi 50+: Zona thần kinh, Phế cầu (CDC ≥50t), Cúm & RSV nguy cơ cao",
        "freq": "Zona tái tổ hợp (2 mũi từ 50t); Phế cầu PCV15/20/21 (CDC hạ mốc thường quy ≥50t; VN ưu tiên ≥50–60t & bệnh nền); Cúm hằng năm; RSV 1 mũi duy nhất nếu 50–74t có bệnh nền nguy cơ cao",
        "grade": "A",
        "detail": "Giảm >90% nguy cơ Zona và đau thần kinh sau Zona; CDC/ACIP (2025–2026) mở rộng tiêm thường quy Phế cầu từ 50 tuổi và RSV 1 mũi cho nhóm 50–74 tuổi có nguy cơ nặng.",
        "relatedDiseaseId": "herpes-zoster"
      }
    ],
    "female": [
      {
        "title": "Chụp nhũ ảnh tầm soát ung thư vú (Mammography)",
        "freq": "Mỗi 2 năm một lần đến tuổi 74 (Cập nhật USPSTF tháng 4/2024, Mức B)",
        "grade": "B",
        "detail": "Khuyến cáo mức B của USPSTF 2024 cho phụ nữ nguy cơ trung bình từ 40 đến 74 tuổi.",
        "relatedDiseaseId": "breast-cancer"
      },
      {
        "title": "Tầm soát ung thư cổ tử cung (hrHPV / Pap)",
        "freq": "hrHPV mỗi 5 năm, đồng xét nghiệm mỗi 5 năm, hoặc Pap mỗi 3 năm đến tuổi 65",
        "grade": "A",
        "detail": "Khuyến cáo mức A của USPSTF và Bộ Y tế VN giúp phát hiện sớm tổn thương tiền ung thư.",
        "relatedDiseaseId": "cervical-cancer"
      },
      {
        "title": "Đo mật độ xương DEXA sớm (nếu sau mãn kinh có yếu tố nguy cơ)",
        "freq": "Đánh giá nguy cơ gãy xương (FRAX) nếu mãn kinh sớm, gầy (BMI <19), dùng corticoid hoặc gia đình gãy cổ xương đùi",
        "grade": "B",
        "detail": "Suy giảm estrogen sau mãn kinh làm mất khối lượng xương nhanh nhất trong 5–7 năm đầu.",
        "relatedDiseaseId": "osteoporosis"
      }
    ],
    "male": [
      {
        "title": "Thảo luận cá nhân hóa xét nghiệm PSA tuyến tiền liệt (Tuổi 55–69)",
        "freq": "Trao đổi trực tiếp với bác sĩ về lợi ích – rủi ro trước khi làm (USPSTF Grade C)",
        "grade": "C",
        "detail": "Không làm đại trà thiếu tư vấn vì nguy cơ chẩn đoán quá mức khối u tiến triển chậm; đồng thời đánh giá triệu chứng phì đại lành tính (BPH).",
        "relatedDiseaseId": "bph"
      }
    ],
    "avoid": "Không chụp CT ngực liều thấp nếu không thuộc nhóm hút thuốc ≥20 bao-năm; không tự ý uống Aspirin liều thấp hàng ngày để 'phòng đột quỵ' khi chưa từng mắc bệnh tim mạch (USPSTF khuyến cáo chống khởi trị Aspirin dự phòng tiên phát ở người ≥60 tuổi vì nguy cơ xuất huyết)."
  },
  "65+": {
    "headline": "Giai đoạn lão khoa: Loãng xương DEXA, Thị – Thính lực, Tim mạch, Trí nhớ & Vắc-xin Phế cầu",
    "tipId": "screening-65-plus",
    "common": [
      {
        "title": "Khám mắt toàn diện & Kiểm tra thính lực hằng năm",
        "freq": "Mỗi 1–2 năm (hằng năm nếu mắc đái tháo đường hoặc tăng huyết áp)",
        "grade": "Consensus",
        "detail": "Đồng thuận lão khoa/nhãn khoa (AAO/AGS; USPSTF xếp mức I cho sàng lọc đại trà không triệu chứng): giúp phát hiện sớm đục thủy tinh thể, glaucoma, bệnh võng mạc và nghe kém — yếu tố nguy cơ té ngã và sa sút trí tuệ.",
        "relatedDiseaseId": "cataract"
      },
      {
        "title": "Đánh giá Rung nhĩ, Nhận thức sớm & Rà soát đa thuốc",
        "freq": "Mỗi lần khám định kỳ (6–12 tháng)",
        "grade": "Consensus",
        "detail": "Đồng thuận chuyên khoa lão khoa/tim mạch (ESC/AGS; USPSTF xếp mức I cho sàng lọc đại trà không triệu chứng): bắt mạch/đo ECG khi khám lâm sàng và mang toàn bộ thuốc/TPCN để rà soát tương tác.",
        "relatedDiseaseId": "atrial-fibrillation"
      },
      {
        "title": "Tầm soát ung thư đại trực tràng (65–75 tuổi)",
        "freq": "Tiếp tục FIT hằng năm hoặc nội soi đến 75 tuổi; từ 76–85 tuổi cá nhân hóa theo sức khỏe nền",
        "grade": "A",
        "detail": "Ngưng tầm soát thường quy sau 85 tuổi khi rủi ro thủ thuật vượt quá lợi ích.",
        "relatedDiseaseId": "colorectal-cancer"
      },
      {
        "title": "Tiêm chủng người cao tuổi: Phế cầu, Cúm hằng năm & Zona",
        "freq": "Vắc-xin Phế cầu (PCV20/PCV21), Cúm hằng năm, Zona (nếu chưa tiêm) và RSV (1 mũi duy nhất cho mọi người ≥75 tuổi hoặc 50–74 tuổi có bệnh nền nguy cơ cao)",
        "grade": "A",
        "detail": "Phòng ngừa viêm phổi nặng, nhập viện và suy kiệt sau nhiễm trùng hô hấp (CDC/ACIP 2025–2026; WHO).",
        "relatedDiseaseId": "influenza"
      }
    ],
    "female": [
      {
        "title": "Đo mật độ xương DEXA cột sống thắt lưng & cổ xương đùi",
        "freq": "Bắt buộc cho toàn bộ phụ nữ ≥65 tuổi (Cập nhật USPSTF tháng 1/2025, Mức B)",
        "grade": "B",
        "detail": "Phát hiện loãng xương để bổ sung Canxi/Vitamin D chuẩn và điều trị chống hủy xương kịp thời, phòng gãy cổ xương đùi.",
        "relatedDiseaseId": "osteoporosis"
      },
      {
        "title": "Chụp nhũ ảnh (65–74 tuổi) & Ngưng sàng lọc cổ tử cung sau 65",
        "freq": "Nhũ ảnh mỗi 2 năm đến 74 tuổi; có thể ngưng Pap/HPV sau 65 tuổi nếu các lần trước âm tính đều đặn",
        "grade": "B",
        "detail": "Tuân thủ đúng độ tuổi dừng sàng lọc giúp tránh can thiệp không cần thiết ở người lớn tuổi.",
        "relatedDiseaseId": "breast-cancer"
      }
    ],
    "male": [
      {
        "title": "Siêu âm bụng 1 lần tầm soát Phình động mạch chủ bụng (AAA)",
        "freq": "1 lần duy nhất ở Nam 65–75 tuổi từng hút thuốc lá (≥100 điếu trong đời)",
        "grade": "B",
        "detail": "Khuyến cáo mức B của USPSTF giúp phát hiện sớm khối phình động mạch chủ bụng có nguy cơ vỡ đột ngột.",
        "relatedDiseaseId": "hypertension"
      },
      {
        "title": "Cân nhắc đo mật độ xương DEXA cá thể hóa (từ 70 tuổi hoặc có yếu tố nguy cơ)",
        "freq": "Nếu ≥70 tuổi, từng gãy xương nhẹ, dùng corticoid kéo dài hoặc suy giảm thể trạng",
        "grade": "Consensus",
        "detail": "USPSTF cập nhật 01/2025 xếp mức I (chưa đủ bằng chứng khuyến cáo đại trà ở nam); tuy nhiên đồng thuận chuyên khoa (Endocrine Society / BHOF / Hội Loãng xương VN) khuyến nghị cân nhắc cá thể hóa ở nam ≥70 tuổi hoặc có yếu tố nguy cơ gãy xương.",
        "relatedDiseaseId": "osteoporosis"
      }
    ],
    "avoid": "Không nên tự ý làm các xét nghiệm tầm soát ung thư xâm lấn ở tuổi >75–80 khi không có triệu chứng và sức khỏe nền yếu; không tự dùng Aspirin dự phòng tiên phát khi chưa từng có biến cố tim mạch."
  }
};

const SCREENING_RISK_PROFILES = [
  {
    "id": "pregnancy",
    "label": "Đang mang thai",
    "headline": "Tầm soát sản khoa & tiêm chủng thiết yếu bảo vệ mẹ và thai nhi (ACOG / USPSTF / Bộ Y tế VN)",
    "items": [
      {
        "title": "Nghiệm pháp 75g OGTT tầm soát Đái tháo đường thai kỳ",
        "freq": "Thường quy cho MỌI thai phụ ở tuần thai 24–28 (làm sớm hơn nếu có nguy cơ cao)",
        "grade": "B",
        "detail": "Phát hiện sớm GDM để can thiệp dinh dưỡng/vận động và ngăn ngừa thai to, tiền sản giật (USPSTF Mức B / ADA 2026 & Bộ Y tế VN).",
        "relatedDiseaseId": "gestational-diabetes"
      },
      {
        "title": "Đo huyết áp mọi lần khám thai & Dự phòng Tiền sản giật bằng Aspirin liều thấp",
        "freq": "Đo huyết áp mỗi lần khám; Aspirin 81–150 mg/ngày từ tuần 12–16 nếu thuộc nhóm nguy cơ cao",
        "grade": "B",
        "detail": "USPSTF (Mức B) và ACOG khuyến cáo sàng lọc nguy cơ tiền sản giật ngay quý 1 để dự phòng kịp thời.",
        "relatedDiseaseId": "preeclampsia"
      },
      {
        "title": "Xét nghiệm Viêm gan B (HBsAg), HIV, Giang mai & Công thức máu/Ferritin",
        "freq": "Ngay lần khám thai đầu tiên trong quý 1 (và lặp lại theo chỉ định ở quý 3)",
        "grade": "A",
        "detail": "USPSTF cập nhật 05/2025 tái khẳng định tầm soát Giang mai thai kỳ Mức A (làm sớm nhất có thể); đồng thời ngăn lây truyền HBV mẹ–con (HBIG + vắc-xin trong 24h đầu nếu mẹ HBsAg+) và phát hiện thiếu máu thiếu sắt.",
        "relatedDiseaseId": "hepatitis-b"
      },
      {
        "title": "Tiêm chủng thai kỳ: Vắc-xin Cúm bất hoạt & Tdap (Ho gà – Uốn ván – Bạch hầu)",
        "freq": "Cúm bất hoạt bất kỳ quý nào; Tdap 1 mũi ở tuần 27–36 trong MỖI thai kỳ",
        "grade": "A",
        "detail": "Truyền kháng thể thụ động qua nhau thai bảo vệ trẻ sơ sinh chống ho gà nặng trong 2 tháng đầu đời (CDC/WHO; Thông tư 13/2026/TT-BYT).",
        "relatedDiseaseId": "influenza"
      },
      {
        "title": "Sàng lọc trầm cảm thai kỳ/sau sinh & Tư vấn hỗ trợ nuôi con bằng sữa mẹ",
        "freq": "Sàng lọc trầm cảm (EPDS/PHQ-9) trong thai kỳ và sau sinh; tư vấn hỗ trợ sữa mẹ trước và sau sinh",
        "grade": "B",
        "detail": "Khuyến cáo Mức B của USPSTF (Trầm cảm chu sinh 2023; Hỗ trợ nuôi con bằng sữa mẹ cập nhật 04/2025) giúp cải thiện sức khỏe tâm thần mẹ và tỷ lệ bú mẹ hoàn toàn.",
        "relatedDiseaseId": "postpartum-depression"
      }
    ]
  },
  {
    "id": "hbv-chronic",
    "label": "Viêm gan B / C mạn",
    "headline": "Giám sát định kỳ phòng biến chứng xơ gan và phát hiện sớm ung thư gan giai đoạn chữa khỏi",
    "items": [
      {
        "title": "Siêu âm bụng (gan) kết hợp xét nghiệm AFP mỗi 6 tháng",
        "freq": "Đều đặn mỗi 6 tháng đối với người viêm gan B mạn có nguy cơ hoặc xơ gan (kể cả HCV đã chữa khỏi nhưng có xơ gan F3–F4)",
        "grade": "A",
        "detail": "Phát hiện khối u gan kích thước nhỏ (<2–3 cm) khi còn khả năng phẫu thuật/đốt sóng cao tần triệt căn (AASLD / Bộ Y tế VN).",
        "relatedDiseaseId": "liver-cancer"
      },
      {
        "title": "Theo dõi men gan (ALT/AST), tải lượng HBV-DNA & Độ xơ hóa gan (FibroScan)",
        "freq": "Mỗi 3–6 tháng (men gan) và mỗi 6–12 tháng (HBV-DNA / FibroScan) theo chỉ định bác sĩ",
        "grade": "A",
        "detail": "Xác định đúng thời điểm khởi trị thuốc kháng virus (Tenofovir/Entecavir) và đánh giá đáp ứng điều trị.",
        "relatedDiseaseId": "hepatitis-b"
      },
      {
        "title": "Tầm soát đồng nhiễm Viêm gan C (Anti-HCV) & Tiêm phòng Viêm gan A",
        "freq": "Kiểm tra Anti-HCV ít nhất 1 lần; tiêm vắc-xin Viêm gan A nếu chưa có miễn dịch",
        "grade": "B",
        "detail": "Tránh tổn thương gan kép do đồng nhiễm virus và điều trị dứt điểm HCV trong 8–12 tuần nếu dương tính.",
        "relatedDiseaseId": "hepatitis-c"
      }
    ]
  },
  {
    "id": "smoker-20py",
    "label": "Hút thuốc ≥20 bao-năm",
    "headline": "Tầm soát ung thư phổi, bệnh phổi tắc nghẽn mạn tính và mạch máu cho người hút thuốc lâu năm",
    "items": [
      {
        "title": "Chụp CT ngực liều thấp (LDCT) tầm soát ung thư phổi",
        "freq": "Hằng năm cho người 50–80 tuổi hút ≥20 bao-năm (đang hút hoặc đã bỏ <15 năm)",
        "grade": "B",
        "detail": "Khuyến cáo Mức B của USPSTF giúp giảm ~20% tử vong do ung thư phổi nhờ phát hiện sớm. Dùng công cụ 'Bao-năm hút thuốc' để kiểm tra điều kiện.",
        "relatedDiseaseId": "lung-cancer"
      },
      {
        "title": "Đo hô hấp ký (Spirometry) khi có ho khạc đờm kéo dài hoặc khó thở",
        "freq": "Khi có triệu chứng hô hấp mạn tính ở người hút thuốc >40 tuổi",
        "grade": "Consensus",
        "detail": "Khẳng định chẩn đoán COPD sớm theo GOLD 2025–2026 để cai thuốc và điều trị giãn phế quản kịp thời.",
        "relatedDiseaseId": "copd"
      },
      {
        "title": "Siêu âm bụng tầm soát Phình động mạch chủ bụng (AAA) ở Nam 65–75 tuổi",
        "freq": "1 lần duy nhất cho nam giới 65–75 tuổi từng hút ≥100 điếu thuốc trong đời",
        "grade": "B",
        "detail": "Khuyến cáo Mức B của USPSTF giúp phát hiện khối phình mạch trước khi vỡ đe dọa tính mạng.",
        "relatedDiseaseId": "hypertension"
      }
    ]
  },
  {
    "id": "family-cancer-cvd",
    "label": "Tiền sử gia đình ung thư / tim mạch sớm",
    "headline": "Tầm soát sớm hơn mốc tuổi thông thường khi bố mẹ hoặc anh chị em ruột mắc bệnh sớm",
    "items": [
      {
        "title": "Nội soi đại tràng sớm nếu gia đình bậc 1 mắc ung thư đại trực tràng",
        "freq": "Bắt đầu từ 40 tuổi HOẶC sớm hơn 10 năm so với tuổi người thân được chẩn đoán (chọn mốc nào sớm hơn), lặp lại mỗi 5 năm",
        "grade": "Consensus",
        "detail": "Đồng thuận chuyên khoa tiêu hóa (USMSTF / ACG) giúp phát hiện và cắt bỏ polyp tiền ung thư sớm.",
        "relatedDiseaseId": "colorectal-cancer"
      },
      {
        "title": "Tầm soát Mỡ máu (kèm Lp(a) 1 lần) & Tim mạch sớm từ tuổi 20–30",
        "freq": "Nếu cha (<55 tuổi) hoặc mẹ (<65 tuổi) từng bị nhồi máu cơ tim/đột quỵ sớm",
        "grade": "Consensus",
        "detail": "Phát hiện tăng cholesterol gia đình (FH) hoặc tăng Lipoprotein(a) di truyền để can thiệp Statin sớm theo AHA/ESC.",
        "relatedDiseaseId": "dyslipidemia"
      },
      {
        "title": "Khám mắt đo nhãn áp & soi đĩa thị sớm nếu gia đình có người bị Glaucoma",
        "freq": "Mỗi 1–2 năm ngay từ tuổi 35–40",
        "grade": "Consensus",
        "detail": "Tiền sử gia đình bậc 1 làm tăng nguy cơ mắc Glaucoma lên 4–9 lần (AAO).",
        "relatedDiseaseId": "glaucoma"
      }
    ]
  }
];


// Cẩm nang Tiêm chủng trọn đời tại Việt Nam (v3.0.0)
// Đồng bộ Thông tư 13/2026/TT-BYT (16/05/2026, hiệu lực 01/07/2026 — thay thế TT 10/2024/TT-BYT), QĐ 2780/QĐ-BYT (2025) & QĐ 3245/QĐ-BYT (2026)
const VACCINE_SCHEDULE_VN = {
  sources: "Thông tư 13/2026/TT-BYT (16/05/2026, hiệu lực 01/07/2026 — thay thế TT 10/2024/TT-BYT); Quyết định 2780/QĐ-BYT (29/08/2025) & Quyết định 3245/QĐ-BYT (16/10/2026) về Kế hoạch TCMR 2026–2028; CDC/ACIP Adult Immunization Schedule (2025–2026); WHO (2025).",
  tcmr: [
    { age: "Sơ sinh (trong 24h & tháng đầu)", vaccines: "Viêm gan B liều sơ sinh (trong 24h đầu); Lao (BCG) trong tháng đầu.", note: "Bắt buộc miễn phí trong TCMR (Thông tư 13/2026/TT-BYT, Điều 3)." },
    { age: "2 – 3 – 4 tháng tuổi", vaccines: "5 trong 1 (Bạch hầu – Ho gà – Uốn ván – Viêm gan B – Hib); Bại liệt uống bOPV (2, 3, 4 tháng); Uống vắc-xin Rota phòng tiêu chảy cấp (2 liều từ 2 tháng).", note: "Thông tư 13/2026/TT-BYT (Điều 3) chính thức đưa Rota, Phế cầu & HPV vào danh mục TCMR bắt buộc theo lộ trình triển khai 2026–2028 (QĐ 2780 & 3245/QĐ-BYT)." },
    { age: "5 & 9 tháng tuổi", vaccines: "Bại liệt tiêm IPV (5 tháng & 9 tháng); Sởi mũi 1 (9 tháng).", note: "Không trì hoãn mũi Sởi 9 tháng vì kháng thể mẹ truyền đã giảm mạnh." },
    { age: "12 – 18 tháng tuổi", vaccines: "Viêm não Nhật Bản (từ 12 tháng); Sởi – Rubella (MR) lúc 18 tháng; Nhắc Bạch hầu – Ho gà – Uốn ván (DPT4) lúc 18 tháng.", note: "Hoàn thành mũi Sởi thứ 2 đạt hiệu quả bảo vệ >97%." },
    { age: "7 tuổi & Vị thành niên", vaccines: "Uốn ván – Bạch hầu giảm liều (Td) lúc 7 tuổi; Vắc-xin HPV (từ 9–14 tuổi, lộ trình mở rộng TCMR theo QĐ 2780/3245).", note: "Kiểm tra sổ tiêm chủng trước khi trẻ nhập học tiểu học." },
    { age: "Phụ nữ có thai (TCMR bắt buộc)", vaccines: "Uốn ván (TT): 2 mũi cơ bản cách nhau ≥1 tháng (mũi 2 trước sinh ≥1 tháng) nếu chưa tiêm hoặc không rõ tiền sử; nhắc 1 mũi ở các thai kỳ sau theo lịch.", note: "Bắt buộc miễn phí trong TCMR theo Thông tư 13/2026/TT-BYT (hiệu lực 01/07/2026) để phòng uốn ván sơ sinh." }
  ],
  adult: [
    { name: "Cúm mùa (Tứ giá)", schedule: "Tiêm nhắc 1 mũi mỗi năm (trước mùa đông – xuân)", target: "Mọi người từ 6 tháng tuổi; ưu tiên người ≥60t, bệnh mạn tính tim/phổi/ĐTĐ, thai phụ." },
    { name: "Phế cầu khuẩn (PCV15/PCV20/PCV21/PPSV23)", schedule: "1 mũi PCV20 hoặc PCV21 (hoặc PCV15 + PPSV23 sau 1 năm) theo tư vấn bác sĩ", target: "CDC/ACIP (2025–2026) hạ mốc tiêm thường quy xuống mọi người lớn ≥50 tuổi; thực hành tại VN ưu tiên trẻ nhỏ, người ≥50–60 tuổi và người mắc COPD, hen, tim mạch, ĐTĐ, suy thận." },
    { name: "Virus hợp bào hô hấp (RSV người lớn)", schedule: "1 mũi duy nhất (chưa có khuyến cáo tiêm nhắc hằng năm; tốt nhất trước mùa dịch)", target: "CDC/ACIP (cập nhật 06/2025 & 02/2026): mọi người ≥75 tuổi và người 50–74 tuổi có nguy cơ nặng (bệnh tim/phổi/gan/thận mạn, suy giảm miễn dịch, béo phì nặng); trao đổi bác sĩ về nguồn vắc-xin dịch vụ tại VN." },
    { name: "Viêm gan B (nếu HBsAg âm & Anti-HBs <10)", schedule: "3 mũi (0 – 1 – 6 tháng)", target: "Mọi người trưởng thành tại Việt Nam chưa có kháng thể bảo vệ." },
    { name: "HPV (Ung thư cổ tử cung & hầu họng)", schedule: "2 mũi (9–14t) hoặc 3 mũi (15–45t)", target: "Cả nữ và nam đến 26 tuổi (cân nhắc mở rộng đến 45 tuổi)." },
    { name: "Zona thần kinh (Shingrix tái tổ hợp)", schedule: "2 mũi cách nhau 2–6 tháng", target: "Người trưởng thành ≥50 tuổi (và người ≥18 tuổi suy giảm miễn dịch theo chỉ định bác sĩ) giúp giảm >90% đau dây thần kinh sau Zona." },
    { name: "Uốn ván / Tdap thai kỳ", schedule: "Chưa tiêm/không rõ tiền sử: 2 mũi Uốn ván cách nhau ≥1 tháng theo Thông tư 13/2026/TT-BYT (mũi 2 trước sinh ≥1 tháng); ưu tiên chọn 1 mũi Tdap ở tuần 27–36 MỖI thai kỳ; nhắc Td mỗi 10 năm", target: "Phụ nữ mang thai (phòng uốn ván sơ sinh & truyền kháng thể ho gà) và người trưởng thành." },
    { name: "Sốt xuất huyết (Qdenga)", schedule: "2 mũi cách nhau 3 tháng (đã cấp phép tại VN từ 5/2024)", target: "Người từ ≥4 tuổi sống vùng lưu hành; trao đổi bác sĩ tiêm chủng về tiền sử bệnh và chống chỉ định (không tiêm cho thai phụ/suy giảm miễn dịch)." }
  ]
};
