// Bản đồ tầm soát cá nhân hóa theo độ tuổi & giới tính (USPSTF 2024-2025 & Bộ Y tế VN)
const SCREENING_AGES = [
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
  "18-39": {
    "headline": "Giai đoạn nền tảng: Huyết áp, Viêm gan B/C & Sàng lọc sớm theo yếu tố nguy cơ",
    "tipId": "screening-18-39",
    "common": [
      {
        "title": "Đo huyết áp chuẩn tại phòng khám",
        "freq": "Mỗi 1–2 năm (hằng năm nếu huyết áp ≥120/80 mmHg hoặc BMI ≥23)",
        "grade": "A",
        "detail": "Tầm soát tăng huyết áp thầm lặng theo khuyến cáo USPSTF và Hội Tim mạch học Việt Nam.",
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
        "relatedDiseaseId": "pcos"
      },
      {
        "title": "Công thức máu & Ferritin (nếu kinh nguyệt nhiều hoặc chuẩn bị mang thai)",
        "freq": "Khi có dấu hiệu mệt mỏi, rong kinh hoặc khám tiền sản",
        "grade": "B",
        "detail": "Phát hiện sớm thiếu máu thiếu sắt và chuẩn bị bổ sung Axit Folic 400 mcg/ngày trước thụ thai 1–3 tháng.",
        "relatedDiseaseId": "iron-deficiency-anemia"
      }
    ],
    "male": [
      {
        "title": "Đánh giá nguy cơ gan nhiễm mỡ (MASLD) & Axit Uric khi có yếu tố nguy cơ",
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
        "relatedDiseaseId": "hemorrhoids"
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
        "relatedDiseaseId": "menopause"
      },
      {
        "title": "Tầm soát ung thư cổ tử cung (hrHPV / Pap)",
        "freq": "hrHPV mỗi 5 năm, hoặc đồng xét nghiệm mỗi 5 năm, hoặc Pap mỗi 3 năm",
        "grade": "A",
        "detail": "Duy trì đều đặn dù đã tiêm vắc-xin HPV.",
        "relatedDiseaseId": "menopause"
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
        "relatedDiseaseId": "hemorrhoids"
      },
      {
        "title": "CT ngực liều thấp (LDCT) tầm soát ung thư phổi",
        "freq": "Hằng năm CHỈ dành cho người 50–80 tuổi hút ≥20 bao-năm (đang hút hoặc bỏ <15 năm)",
        "grade": "B",
        "detail": "Giúp phát hiện ung thư phổi giai đoạn sớm có thể phẫu thuật. Không chỉ định cho người không hút thuốc.",
        "relatedDiseaseId": "copd"
      },
      {
        "title": "Đánh giá nguy cơ tim mạch 10 năm, HbA1c, Mỡ máu & Chức năng thận",
        "freq": "Hằng năm (Huyết áp, HbA1c, Lipid, eGFR/uACR nếu có bệnh nền)",
        "grade": "A",
        "detail": "Quyết định ngưỡng khởi trị Statin và mục tiêu huyết áp cá nhân hóa theo AHA/ACC.",
        "relatedDiseaseId": "hypertension"
      },
      {
        "title": "Tiêm chủng tuổi 50+: Zona thần kinh & Cúm hằng năm",
        "freq": "Vắc-xin Zona tái tổ hợp (2 mũi cách nhau 2–6 tháng từ 50 tuổi); Cúm hằng năm",
        "grade": "A",
        "detail": "Giảm >90% nguy cơ mắc Zona thần kinh và biến chứng đau dây thần kinh sau Zona kéo dài.",
        "relatedDiseaseId": "herpes-zoster"
      }
    ],
    "female": [
      {
        "title": "Chụp nhũ ảnh (Mammography) & Sàng lọc cổ tử cung",
        "freq": "Nhũ ảnh mỗi 2 năm; Cổ tử cung (hrHPV mỗi 5 năm / Pap mỗi 3 năm) đến tuổi 65",
        "grade": "A",
        "detail": "Duy trì đều đặn theo khuyến cáo USPSTF 2024.",
        "relatedDiseaseId": "menopause"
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
        "grade": "A",
        "detail": "Phát hiện sớm đục thủy tinh thể, tăng nhãn áp (glaucoma), bệnh võng mạc và nghe kém — yếu tố nguy cơ hàng đầu của té ngã và sa sút trí tuệ.",
        "relatedDiseaseId": "cataract"
      },
      {
        "title": "Tầm soát Rung nhĩ, Đánh giá nhận thức sớm & Rà soát đa thuốc",
        "freq": "Mỗi lần khám định kỳ (6–12 tháng)",
        "grade": "A",
        "detail": "Bắt mạch/đo ECG phát hiện rung nhĩ thầm lặng gây đột quỵ; mang toàn bộ thuốc và thực phẩm chức năng để bác sĩ kiểm tra tương tác thuốc.",
        "relatedDiseaseId": "atrial-fibrillation"
      },
      {
        "title": "Tầm soát ung thư đại trực tràng (65–75 tuổi)",
        "freq": "Tiếp tục FIT hằng năm hoặc nội soi đến 75 tuổi; từ 76–85 tuổi cá nhân hóa theo sức khỏe nền",
        "grade": "A",
        "detail": "Ngưng tầm soát thường quy sau 85 tuổi khi rủi ro thủ thuật vượt quá lợi ích.",
        "relatedDiseaseId": "dementia"
      },
      {
        "title": "Tiêm chủng người cao tuổi: Phế cầu, Cúm hằng năm & Zona",
        "freq": "Vắc-xin Phế cầu (PCV20/PCV21), Cúm hằng năm, Zona (nếu chưa tiêm) và cân nhắc RSV",
        "grade": "A",
        "detail": "Phòng ngừa viêm phổi nặng, nhập viện và suy kiệt sau nhiễm trùng hô hấp (CDC/WHO).",
        "relatedDiseaseId": "influenza"
      }
    ],
    "female": [
      {
        "title": "Đo mật độ xương DEXA cột sống thắt lưng & cổ xương đùi",
        "freq": "Bắt buộc cho toàn bộ phụ nữ ≥65 tuổi (Cập nhật USPSTF tháng 1/2025, Mức B)",
        "grade": "A",
        "detail": "Phát hiện loãng xương để bổ sung Canxi/Vitamin D chuẩn và điều trị chống hủy xương kịp thời, phòng gãy cổ xương đùi.",
        "relatedDiseaseId": "osteoporosis"
      },
      {
        "title": "Chụp nhũ ảnh (65–74 tuổi) & Ngưng sàng lọc cổ tử cung sau 65",
        "freq": "Nhũ ảnh mỗi 2 năm đến 74 tuổi; có thể ngưng Pap/HPV sau 65 tuổi nếu các lần trước âm tính đều đặn",
        "grade": "B",
        "detail": "Tuân thủ đúng độ tuổi dừng sàng lọc giúp tránh can thiệp không cần thiết ở người lớn tuổi.",
        "relatedDiseaseId": "osteoporosis"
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
        "title": "Cân nhắc đo mật độ xương DEXA (từ 70 tuổi hoặc sớm hơn nếu có nguy cơ)",
        "freq": "Nếu ≥70 tuổi, từng gãy xương nhẹ, dùng corticoid kéo dài hoặc suy giảm thể trạng",
        "grade": "B",
        "detail": "Khoảng 1/5 nam giới lớn tuổi có nguy cơ gãy xương do loãng xương nhưng thường bị bỏ sót.",
        "relatedDiseaseId": "osteoporosis"
      }
    ],
    "avoid": "Không nên tự ý làm các xét nghiệm tầm soát ung thư xâm lấn ở tuổi >75–80 khi không có triệu chứng và sức khỏe nền yếu; không tự dùng Aspirin dự phòng tiên phát khi chưa từng có biến cố tim mạch."
  }
};
