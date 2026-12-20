// Từ điển thuật ngữ y khoa bình dân — "Chạm thuật ngữ để hiểu nhanh"
// 100% ngoại tuyến, viết bằng tiếng Việt dễ hiểu cho người không chuyên y khoa.
const MEDICAL_GLOSSARY = [
  // ===== 1. MỨC ĐỘ BẰNG CHỨNG & MÃ HÓA Y KHOA =====
  {
    id: "evidence-level-a",
    term: "Mức A",
    aliases: ["Bằng chứng Mức A", "Khuyến cáo Mức A"],
    patterns: ["Mức\\s+A"],
    category: "Mức độ bằng chứng",
    plainTitle: "Mức A — Bằng chứng khoa học vững chắc nhất",
    simpleExplain: "Giống như một phương pháp đã được kiểm chứng trên hàng chục nghìn người qua nhiều nghiên cứu độc lập và đều cho kết quả giống nhau. Các hiệp hội y khoa lớn hoàn toàn tin cậy vào hiệu quả và độ an toàn của khuyến cáo này.",
    whyMatters: "Bạn có thể yên tâm ưu tiên thực hiện các khuyến cáo Mức A vì lợi ích đã được chứng minh rất rõ ràng."
  },
  {
    id: "evidence-level-b",
    term: "Mức B",
    aliases: ["Bằng chứng Mức B", "Khuyến cáo Mức B"],
    patterns: ["Mức\\s+B"],
    category: "Mức độ bằng chứng",
    plainTitle: "Mức B — Bằng chứng khoa học khá vững",
    simpleExplain: "Phương pháp này đã có các nghiên cứu chất lượng tốt ủng hộ, nhưng quy mô nhỏ hơn Mức A hoặc vẫn cần thêm thời gian theo dõi dài hạn. Trong thực tế khám bệnh, bác sĩ vẫn thường xuyên áp dụng khuyến cáo này.",
    whyMatters: "Khuyến cáo Mức B mang lại lợi ích rõ rệt, nhưng bác sĩ sẽ cân nhắc thêm hoàn cảnh riêng của từng người bệnh."
  },
  {
    id: "evidence-level-c",
    term: "Mức C",
    aliases: ["Bằng chứng Mức C", "Khuyến cáo Mức C"],
    patterns: ["Mức\\s+C"],
    category: "Mức độ bằng chứng",
    plainTitle: "Mức C — Đồng thuận từ kinh nghiệm chuyên gia",
    simpleExplain: "Khuyến cáo dựa chủ yếu vào kinh nghiệm thực hành lâu năm của các hội đồng bác sĩ đầu ngành hoặc nghiên cứu quy mô nhỏ. Điều này không có nghĩa là sai, mà do khó làm thử nghiệm lớn trên người vì lý do đạo đức hoặc kỹ thuật.",
    whyMatters: "Nên trao đổi trực tiếp với bác sĩ điều trị để xem khuyến cáo Mức C có phù hợp với tình trạng cụ thể của bạn hay không."
  },
  {
    id: "icd-11",
    term: "ICD-11",
    aliases: [],
    patterns: ["ICD-11:\\s*[A-Z0-9][A-Z0-9.\\-–/]*(?:\\s*\\/\\s*[A-Z0-9][A-Z0-9.\\-–/]*)?"],
    category: "Mã phân loại bệnh",
    plainTitle: "ICD-11 — Mã định danh bệnh chuẩn toàn cầu của WHO",
    simpleExplain: "Giống như \"mã vạch\" hay \"số căn cước\" của mỗi căn bệnh do Tổ chức Y tế Thế giới (WHO) ban hành phiên bản mới nhất lần thứ 11. Nhờ mã này, bác sĩ ở Việt Nam hay bất kỳ nước nào khác đều hiểu chính xác cùng một chẩn đoán, tránh nhầm lẫn tên gọi.",
    whyMatters: "Khi xem giấy ra viện hoặc hồ sơ bảo hiểm, mã ICD giúp bạn tra đúng tên bệnh và quyền lợi chi trả."
  },
  {
    id: "rct",
    term: "RCT",
    aliases: ["thử nghiệm RCT"],
    category: "Nghiên cứu y học",
    plainTitle: "RCT — Thử nghiệm lâm sàng chia nhóm ngẫu nhiên",
    simpleExplain: "Đây là \"tiêu chuẩn vàng\" để thử xem một loại thuốc hay cách chữa có thật sự hiệu quả không. Người tham gia được chia ngẫu nhiên như tung đồng xu: một nhóm dùng thuốc thật, một nhóm dùng giả dược, rồi so sánh kết quả công bằng.",
    whyMatters: "Các phương pháp đã qua RCT đáng tin cậy hơn rất nhiều so với lời truyền miệng hay quảng cáo chưa kiểm chứng."
  },

  // ===== 2. HƯỚNG DẪN LÂM SÀNG & TỔ CHỨC Y KHOA =====
  {
    id: "vsh-vnha",
    term: "VSH-VNHA 2024",
    aliases: ["VSH/VNHA 2024", "VSH/VNHA", "VSH-VNHA", "VNHA 2024", "VNHA", "VSH"],
    patterns: ["VSH[-/]VNHA(?:\\s*20\\d{2})?"],
    category: "Hướng dẫn lâm sàng",
    plainTitle: "VSH-VNHA 2024 — Hướng dẫn Tăng huyết áp tại Việt Nam",
    simpleExplain: "Là bộ hướng dẫn chẩn đoán và điều trị tăng huyết áp do Phân hội Tăng huyết áp Việt Nam (VSH) và Hội Tim mạch học Việt Nam (VNHA) cập nhật năm 2024. Nội dung được điều chỉnh sát với thể trạng, thói quen ăn mặn và điều kiện khám chữa bệnh của người Việt.",
    whyMatters: "Giúp người bệnh biết chính xác ngưỡng huyết áp cần điều trị và cách đo huyết áp tại nhà đúng chuẩn Việt Nam.",
    relatedLink: { type: "disease", id: "hypertension", label: "Tăng huyết áp nguyên phát" }
  },
  {
    id: "ada-guideline",
    term: "ADA 2026",
    aliases: ["ADA 2025", "ADA 2024", "ADA"],
    patterns: ["ADA\\s*20\\d{2}"],
    category: "Hướng dẫn lâm sàng",
    plainTitle: "ADA 2026 — Chuẩn chăm sóc Đái tháo đường mới nhất",
    simpleExplain: "Là bộ hướng dẫn uy tín hàng đầu thế giới do Hiệp hội Đái tháo đường Hoa Kỳ (American Diabetes Association) cập nhật hằng năm. Tài liệu quy định rõ ngưỡng đường huyết chẩn đoán, mục tiêu HbA1c, chế độ ăn và các nhóm thuốc mới bảo vệ tim–thận.",
    whyMatters: "Cập nhật theo chuẩn ADA giúp người bệnh kiểm soát đường huyết an toàn và phòng biến chứng tim, thận, mắt từ sớm.",
    relatedLink: { type: "disease", id: "t2dm", label: "Đái tháo đường type 2" }
  },
  {
    id: "esc-eas",
    term: "ESC/EAS 2025",
    aliases: ["ESC/EAS", "ESC 2024", "ESC 2025", "ESC"],
    patterns: ["ESC/EAS(?:\\s*20\\d{2})?"],
    category: "Hướng dẫn lâm sàng",
    plainTitle: "ESC/EAS 2025 — Hướng dẫn Mỡ máu & Tim mạch châu Âu",
    simpleExplain: "Là bộ khuyến cáo chung của Hội Tim mạch châu Âu (ESC) và Hội Xơ vữa động mạch châu Âu (EAS). Tài liệu này nổi tiếng với việc đặt mục tiêu hạ mỡ xấu LDL-C rất cụ thể theo từng mức nguy cơ của mỗi người.",
    whyMatters: "Giúp bạn hiểu vì sao cùng một con số mỡ máu nhưng người có bệnh tim hoặc tiểu đường lại cần hạ thấp hơn nhiều người khỏe mạnh.",
    relatedLink: { type: "disease", id: "dyslipidemia", label: "Rối loạn mỡ máu" }
  },
  {
    id: "kdigo",
    term: "KDIGO 2024",
    aliases: ["KDIGO"],
    patterns: ["KDIGO(?:\\s*20\\d{2})?"],
    category: "Hướng dẫn lâm sàng",
    plainTitle: "KDIGO 2024 — Chuẩn toàn cầu về Bệnh thận mạn",
    simpleExplain: "Là tổ chức quốc tế xây dựng hướng dẫn thực hành cho bác sĩ thận học trên toàn thế giới. Bản cập nhật 2024 nhấn mạnh cách phát hiện sớm suy thận qua hai xét nghiệm đơn giản là eGFR và uACR, kèm chiến lược ăn uống và dùng thuốc bảo vệ thận.",
    whyMatters: "Bệnh thận mạn thường diễn tiến âm thầm; làm theo chuẩn KDIGO giúp giữ gìn chức năng thận lâu dài và tránh phải chạy thận.",
    relatedLink: { type: "disease", id: "ckd", label: "Bệnh thận mạn giai đoạn sớm" }
  },
  {
    id: "uspstf",
    term: "USPSTF 2024",
    aliases: ["USPSTF 2025", "USPSTF 2021", "USPSTF"],
    patterns: ["USPSTF(?:\\s*20\\d{2})?"],
    category: "Hướng dẫn lâm sàng",
    plainTitle: "USPSTF 2024 — Hội đồng Tầm soát Bệnh sớm Hoa Kỳ",
    simpleExplain: "Là hội đồng chuyên gia độc lập chuyên đánh giá xem xét nghiệm tầm soát nào thực sự cứu sống được người khỏe mạnh, và xét nghiệm nào không cần thiết. Họ phân hạng rõ ràng độ tuổi bắt đầu chụp nhũ ảnh, nội soi đại tràng hay chụp phổi liều thấp.",
    whyMatters: "Giúp bạn đi khám tầm soát đúng tuổi, đúng bệnh, không bỏ sót ung thư sớm mà cũng không tốn tiền làm xét nghiệm dư thừa.",
    relatedLink: { type: "tip", id: "periodic-screening", label: "Lịch khám tầm soát định kỳ" }
  },
  {
    id: "aha-acc",
    term: "AHA/ACC",
    aliases: ["AHA/ASA", "AHA", "ACC"],
    patterns: ["AHA/(?:ACC|ASA)(?:\\s*20\\d{2})?"],
    category: "Hướng dẫn lâm sàng",
    plainTitle: "AHA/ACC — Hiệp hội Tim mạch & Trường môn Tim Hoa Kỳ",
    simpleExplain: "Là hai tổ chức tim mạch lớn nhất của Mỹ, thường xuyên phối hợp ban hành hướng dẫn về huyết áp, đột quỵ, suy tim và cấp cứu ngừng tim CPR. Các quy trình đo huyết áp tại nhà và sơ cứu đột quỵ phổ biến hiện nay đều xuất phát từ đây.",
    whyMatters: "Các chuẩn của AHA/ACC giúp người bệnh nhận diện sớm dấu hiệu tim mạch nguy hiểm và tự theo dõi huyết áp chính xác.",
    relatedLink: { type: "tip", id: "home-bp-protocol", label: "Quy trình đo huyết áp tại nhà" }
  },
  {
    id: "prevent-score",
    term: "PREVENT",
    aliases: ["thang điểm PREVENT", "mô hình PREVENT"],
    category: "Công cụ đánh giá",
    plainTitle: "PREVENT — Công cụ tính nguy cơ tim mạch–thận thế hệ mới",
    simpleExplain: "Là công thức tính toán do Hiệp hội Tim mạch Hoa Kỳ (AHA) mới công bố để dự báo nguy cơ nhồi máu cơ tim, đột quỵ và suy tim trong 10 năm hoặc 30 năm tới. Điểm mới của PREVENT là tính gộp cả chức năng thận (eGFR) và không phân biệt chủng tộc.",
    whyMatters: "Giúp bác sĩ ước lượng chính xác hơn xem bạn đã cần dùng thuốc hạ mỡ máu hay huyết áp dự phòng sớm hay chưa."
  },
  {
    id: "who",
    term: "WHO",
    aliases: ["Tổ chức Y tế Thế giới"],
    category: "Tổ chức y tế",
    plainTitle: "WHO — Tổ chức Y tế Thế giới",
    simpleExplain: "Là cơ quan y tế chuyên môn cao nhất của Liên Hợp Quốc, điều phối các chuẩn mực sức khỏe toàn cầu từ pha Oresol, tiêm chủng, ăn giảm muối đến phân loại bệnh tật.",
    whyMatters: "Khuyến cáo của WHO đặt an toàn cộng đồng lên hàng đầu và có thể áp dụng rộng rãi trong đời sống hằng ngày."
  },
  {
    id: "cdc",
    term: "CDC",
    aliases: ["US CDC"],
    category: "Tổ chức y tế",
    plainTitle: "CDC — Trung tâm Kiểm soát và Phòng ngừa Dịch bệnh Mỹ",
    simpleExplain: "Là cơ quan y tế công cộng hàng đầu chuyên theo dõi dịch bệnh, lịch tiêm chủng vắc-xin và hướng dẫn phòng chống lây nhiễm, ngộ độc, té ngã.",
    whyMatters: "Thông tin từ CDC rất thực tế, giúp gia đình chủ động tiêm phòng và xử trí đúng khi có dịch bệnh theo mùa."
  },
  {
    id: "nih-ods",
    term: "NIH",
    aliases: ["ODS", "NIH ODS", "NCCIH"],
    category: "Tổ chức y tế",
    plainTitle: "NIH / ODS — Viện Y tế Quốc gia & Văn phòng Vi chất Hoa Kỳ",
    simpleExplain: "Là hệ thống viện nghiên cứu y sinh công lập lớn nhất thế giới của chính phủ Mỹ. Văn phòng Thực phẩm bổ sung (ODS) trực thuộc NIH chuyên công bố nhu cầu chuẩn (RDA) và giới hạn an toàn (UL) của từng loại vitamin, khoáng chất.",
    whyMatters: "Giúp bạn tra cứu liều bổ sung vitamin trung thực, tránh uống quá liều gây hại gan thận."
  },
  {
    id: "nice-nhs",
    term: "NICE",
    aliases: ["NHS"],
    category: "Tổ chức y tế",
    plainTitle: "NICE / NHS — Chuẩn điều trị và Dịch vụ Y tế Quốc gia Anh",
    simpleExplain: "NHS là hệ thống y tế công của Vương quốc Anh, còn NICE là viện chuyên thẩm định xem thuốc và cách điều trị nào thật sự có lợi, an toàn và đáng chi phí nhất.",
    whyMatters: "Khuyến cáo từ NICE và NHS nổi tiếng rõ ràng, dễ hiểu và rất thận trọng với việc lạm dụng thuốc không cần thiết."
  },
  {
    id: "cochrane",
    term: "Cochrane",
    aliases: ["Thư viện Cochrane"],
    category: "Nghiên cứu y học",
    plainTitle: "Cochrane — Tổ chức tổng hợp bằng chứng y học độc lập",
    simpleExplain: "Hãy tưởng tượng Cochrane như một \"tòa án khoa học\" độc lập, gom toàn bộ nghiên cứu trên thế giới về một loại thuốc hay mẹo chữa bệnh để chấm điểm xem nó có thật sự hiệu quả không, không nhận tài trợ từ hãng dược.",
    whyMatters: "Kết luận của Cochrane giúp vạch trần nhiều sản phẩm quảng cáo quá đà và khẳng định biện pháp nào thật sự hữu ích."
  },
  {
    id: "gina-gold",
    term: "GINA",
    aliases: ["GOLD", "GINA 2024", "GOLD 2024", "GOLD 2025"],
    category: "Hướng dẫn lâm sàng",
    plainTitle: "GINA / GOLD — Hướng dẫn toàn cầu về Hen và COPD",
    simpleExplain: "GINA là tổ chức toàn cầu về Hen phế quản, còn GOLD là tổ chức toàn cầu về Bệnh phổi tắc nghẽn mạn tính (COPD). Cả hai cùng ban hành phác đồ dùng ống hít chuẩn để giảm cơn khó thở nguy hiểm.",
    whyMatters: "Giúp người bệnh hen và COPD dùng đúng loại bình xịt dự phòng thay vì chỉ lệ thuộc vào thuốc cắt cơn tạm thời.",
    relatedLink: { type: "disease", id: "asthma", label: "Hen phế quản" }
  },
  {
    id: "easl-aasld",
    term: "EASL",
    aliases: ["AASLD"],
    category: "Hướng dẫn lâm sàng",
    plainTitle: "EASL / AASLD — Hiệp hội Nghiên cứu Bệnh Gan châu Âu & Mỹ",
    simpleExplain: "Là hai hiệp hội chuyên sâu uy tín nhất thế giới về các bệnh lý gan mật như viêm gan B, viêm gan C, gan nhiễm mỡ chuyển hóa (MASLD) và xơ gan.",
    whyMatters: "Hướng dẫn của EASL và AASLD giúp người có bệnh gan biết khi nào cần dùng thuốc kháng virus và khi nào cần siêu âm tầm soát u gan.",
    relatedLink: { type: "disease", id: "hepatitis-b", label: "Viêm gan B mạn tính" }
  },
  {
    id: "ata",
    term: "ATA",
    aliases: ["Hiệp hội Tuyến giáp Hoa Kỳ"],
    category: "Hướng dẫn lâm sàng",
    plainTitle: "ATA — Hiệp hội Tuyến giáp Hoa Kỳ",
    simpleExplain: "Là tổ chức chuyên khoa hàng đầu xây dựng hướng dẫn về suy giáp, cường giáp, nhân tuyến giáp và chăm sóc tuyến giáp trong thai kỳ.",
    whyMatters: "Giúp người bệnh hiểu rõ khi nào nhân tuyến giáp chỉ cần theo dõi siêu âm định kỳ mà không cần mổ vội.",
    relatedLink: { type: "disease", id: "hypothyroidism", label: "Suy giáp" }
  },
  {
    id: "acog",
    term: "ACOG",
    aliases: ["Hiệp hội Sản Phụ khoa Hoa Kỳ"],
    category: "Hướng dẫn lâm sàng",
    plainTitle: "ACOG — Hiệp hội Sản Phụ khoa Hoa Kỳ",
    simpleExplain: "Là tổ chức uy tín hàng đầu đưa ra chuẩn chăm sóc sức khỏe phụ nữ, thai kỳ an toàn, tiểu đường thai kỳ, tiền sản giật và tiền mãn kinh.",
    whyMatters: "Giúp thai phụ và phụ nữ nắm rõ các mốc xét nghiệm thai kỳ quan trọng và dấu hiệu cần đi cấp cứu sản khoa.",
    relatedLink: { type: "disease", id: "preeclampsia", label: "Tăng huyết áp thai kỳ & Tiền sản giật" }
  },
  {
    id: "aap",
    term: "AAP",
    aliases: ["Học viện Nhi khoa Hoa Kỳ"],
    category: "Hướng dẫn lâm sàng",
    plainTitle: "AAP — Học viện Nhi khoa Hoa Kỳ",
    simpleExplain: "Là tổ chức tập hợp các bác sĩ nhi khoa hàng đầu, chuyên ban hành hướng dẫn nuôi dạy, tiêm chủng, hạ sốt an toàn và xử trí bệnh thường gặp ở trẻ em.",
    whyMatters: "Giúp cha mẹ chăm sóc trẻ đúng cách dựa trên khoa học thay vì các mẹo dân gian có thể gây hại cho bé."
  },
  {
    id: "fda",
    term: "FDA",
    aliases: ["US FDA"],
    category: "Cơ quan quản lý",
    plainTitle: "FDA — Cục Quản lý Thực phẩm và Dược phẩm Hoa Kỳ",
    simpleExplain: "Là cơ quan kiểm duyệt nghiêm ngặt độ an toàn và hiệu quả của thuốc, vắc-xin và thiết bị y tế tại Mỹ trước khi cho phép lưu hành. Lưu ý rằng thực phẩm chức năng thường không trải qua quy trình kiểm duyệt thuốc nghiêm ngặt như thuốc chữa bệnh.",
    whyMatters: "Biết rõ vai trò của FDA giúp bạn phân biệt thuốc chữa bệnh đã kiểm chứng với thực phẩm chức năng chỉ mang tính hỗ trợ.",
    relatedLink: { type: "tip", id: "supplement-safety-audit", label: "5 bước kiểm định Thực phẩm chức năng" }
  },

  // ===== 3. XÉT NGHIỆM & CHỈ SỐ CẬN LÂM SÀNG =====
  {
    id: "ecg",
    term: "ECG",
    aliases: ["EKG", "điện tâm đồ", "điện tim"],
    category: "Xét nghiệm",
    plainTitle: "ECG — Điện tâm đồ ghi nhịp đập của tim",
    simpleExplain: "Giống như một chiếc máy ghi âm lại \"dòng điện\" điều khiển từng nhịp co bóp của quả tim. Bác sĩ dán vài miếng điện cực lên ngực và tay chân trong khoảng 1–2 phút, hoàn toàn không đau và không gây giật điện.",
    whyMatters: "ECG giúp phát hiện nhanh rối loạn nhịp tim như rung nhĩ hoặc dấu hiệu thiếu máu cơ tim, nhồi máu cơ tim cấp.",
    relatedLink: { type: "disease", id: "atrial-fibrillation", label: "Rung nhĩ" }
  },
  {
    id: "creatinine",
    term: "Creatinine",
    aliases: ["Creatinin", "creatinine huyết thanh"],
    category: "Xét nghiệm",
    plainTitle: "Creatinine — Chất thải từ cơ bắp phản ánh sức lọc của thận",
    simpleExplain: "Hằng ngày cơ bắp hoạt động sẽ tạo ra một lượng chất thải nhỏ gọi là Creatinine, và thận có nhiệm vụ lọc sạch chất này ra nước tiểu. Khi thận bắt đầu yếu đi, \"bộ lọc\" bị nghẹt nên Creatinine ứ lại và tăng cao trong máu.",
    whyMatters: "Chỉ cần một lần xét nghiệm máu đo Creatinine, bác sĩ có thể tính ra độ lọc cầu thận (eGFR) để biết thận còn khỏe bao nhiêu phần trăm.",
    relatedLink: { type: "lab", id: "lab-creatinine", label: "Xét nghiệm Creatinine huyết thanh" }
  },
  {
    id: "egfr",
    term: "eGFR",
    aliases: ["CKD-EPI", "CKD-EPI 2021", "độ lọc cầu thận"],
    category: "Xét nghiệm",
    plainTitle: "eGFR — Chỉ số đo sức lọc của thận",
    simpleExplain: "Hãy hình dung thận như chiếc máy lọc nước chạy suốt ngày đêm, còn eGFR là con số cho biết mỗi phút thận lọc được bao nhiêu ml máu sạch. Người khỏe mạnh thường có eGFR trên 90; con số này càng tụt xuống thấp thì thận đang càng yếu đi.",
    whyMatters: "eGFR giúp phát hiện suy thận mạn từ giai đoạn rất sớm (khi chưa hề có triệu chứng) để điều chỉnh thuốc và ăn uống kịp thời.",
    relatedLink: { type: "lab", id: "lab-egfr", label: "Chi tiết chỉ số eGFR" }
  },
  {
    id: "uacr",
    term: "uACR",
    aliases: ["ACR niệu", "Albumin/Creatinine niệu"],
    category: "Xét nghiệm",
    plainTitle: "uACR — Xét nghiệm tìm chất đạm bị rò rỉ qua nước tiểu",
    simpleExplain: "Thận khỏe giống như cái rây mịn giữ lại chất đạm quý (Albumin) trong máu, không để lọt ra nước tiểu. Xét nghiệm uACR lấy một mẫu nước tiểu bất kỳ để kiểm tra xem màng lọc thận có đang bị \"thủng lỗ nhỏ\" làm rò đạm ra ngoài hay không.",
    whyMatters: "Với người tăng huyết áp hoặc tiểu đường, uACR tăng cao là dấu hiệu báo động tổn thương thận sớm nhất, đôi khi xuất hiện trước cả khi eGFR giảm.",
    relatedLink: { type: "lab", id: "lab-uacr", label: "Chi tiết xét nghiệm uACR" }
  },
  {
    id: "arr-ratio",
    term: "tỷ số ARR",
    aliases: ["ARR", "Aldosterone/Renin"],
    category: "Xét nghiệm",
    plainTitle: "Tỷ số ARR — Xét nghiệm tầm soát tăng huyết áp do nội tiết",
    simpleExplain: "ARR là tỷ lệ giữa hai hormone điều hòa muối và huyết áp (Aldosterone và Renin) trong máu. Nếu tuyến thượng thận tiết quá nhiều Aldosterone như chiếc van giữ muối bị kẹt mở, huyết áp sẽ tăng cao khó hạ và hay kèm hạ kali máu.",
    whyMatters: "Người tăng huyết áp khi còn trẻ, huyết áp khó kiểm soát dù uống nhiều thuốc hoặc hay tụt kali nên làm ARR để tìm nguyên nhân có thể chữa triệt để.",
    relatedLink: { type: "disease", id: "hypertension", label: "Tăng huyết áp nguyên phát" }
  },
  {
    id: "hba1c",
    term: "HbA1c",
    aliases: ["A1c", "HbA1C"],
    category: "Xét nghiệm",
    plainTitle: "HbA1c — Bức ảnh đường huyết trung bình trong 2–3 tháng",
    simpleExplain: "Nếu đo đường huyết ngón tay chỉ giống như chụp một tấm ảnh tại đúng giây phút đó, thì HbA1c giống như cuốn phim quay chậm toàn bộ 2–3 tháng gần nhất. Nó đo lượng đường đã bám vào tế bào hồng cầu nên không bị sai lệch chỉ vì bạn ăn kiêng gấp trước ngày đi khám.",
    whyMatters: "HbA1c là thước đo quan trọng nhất để chẩn đoán tiểu đường và đánh giá xem phác đồ điều trị vài tháng qua có thực sự hiệu quả không.",
    relatedLink: { type: "lab", id: "lab-hba1c", label: "Chi tiết chỉ số HbA1c" }
  },
  {
    id: "ogtt",
    term: "OGTT",
    aliases: ["nghiệm pháp dung nạp glucose", "nghiệm pháp dung nạp đường"],
    category: "Xét nghiệm",
    plainTitle: "OGTT — Bài kiểm tra khả năng xử lý nước đường của cơ thể",
    simpleExplain: "Người khám nhịn đói rồi uống một cốc nước pha đúng 75g đường glucose, sau đó lấy máu kiểm tra ở mốc 1 giờ và 2 giờ. Cách làm này giống như \"chạy thử tải\" xem tuyến tụy có đủ sức dọn sạch lượng đường vừa nạp vào hay không.",
    whyMatters: "OGTT là xét nghiệm bắt buộc ở tuần thai 24–28 để phát hiện tiểu đường thai kỳ và tìm sớm tiền đái tháo đường khi đường đói vẫn bình thường.",
    relatedLink: { type: "disease", id: "gestational-diabetes", label: "Đái tháo đường thai kỳ (GDM)" }
  },
  {
    id: "anti-tpo",
    term: "Anti-TPO",
    aliases: ["TPOAb", "kháng thể Anti-TPO"],
    category: "Xét nghiệm",
    plainTitle: "Anti-TPO — Kháng thể nhận diện viêm tuyến giáp tự miễn",
    simpleExplain: "Bình thường hệ miễn dịch chỉ đánh vi khuẩn, virus, nhưng đôi khi nó nhận nhầm tuyến giáp là \"kẻ lạ\" và tạo ra kháng thể Anti-TPO tấn công vào tuyến giáp. Chỉ số này dương tính cho thấy tuyến giáp đang bị viêm âm thầm kiểu Hashimoto.",
    whyMatters: "Giúp bác sĩ giải thích nguyên nhân gốc gây suy giáp và dự báo nguy cơ tuyến giáp suy yếu dần theo thời gian, đặc biệt ở phụ nữ mang thai.",
    relatedLink: { type: "lab", id: "lab-anti-tpo", label: "Chi tiết xét nghiệm Anti-TPO" }
  },
  {
    id: "tsh",
    term: "TSH",
    aliases: ["hormone TSH"],
    category: "Xét nghiệm",
    plainTitle: "TSH — Tín hiệu chỉ huy tuyến giáp từ não bộ",
    simpleExplain: "Hãy tưởng tượng tuyến yên trên não là \"người quản lý\", còn tuyến giáp ở cổ là \"nhà máy\" tạo năng lượng. Khi nhà máy làm chậm (suy giáp), quản lý phải hét to hơn nên TSH tăng cao; ngược lại khi nhà máy chạy quá tốc (cường giáp), TSH giảm thấp.",
    whyMatters: "TSH là xét nghiệm đầu tay nhạy nhất để phát hiện suy giáp hay cường giáp khi bạn thấy mệt mỏi, tăng/sụt cân bất thường hoặc hồi hộp.",
    relatedLink: { type: "lab", id: "lab-tsh", label: "Chi tiết xét nghiệm TSH" }
  },
  {
    id: "ft4-ft3",
    term: "FT4",
    aliases: ["Free T4", "FT3", "Free T3"],
    category: "Xét nghiệm",
    plainTitle: "FT4 / FT3 — Lượng hormone tuyến giáp đang hoạt động tự do",
    simpleExplain: "Đây là hai loại hormone trực tiếp điều chỉnh tốc độ đốt năng lượng, nhịp tim và thân nhiệt của cơ thể. Đo dạng \"tự do\" (Free) cho biết chính xác lượng hormone sẵn sàng đi vào tế bào làm việc.",
    whyMatters: "Kết hợp FT4 với TSH giúp bác sĩ phân biệt rõ bạn chỉ mới rối loạn tuyến giáp nhẹ hay đã suy giáp/cường giáp thật sự cần dùng thuốc.",
    relatedLink: { type: "lab", id: "lab-ft4", label: "Chi tiết xét nghiệm FT4" }
  },
  {
    id: "ldl-c",
    term: "LDL-C",
    aliases: ["LDL Cholesterol", "LDL-Cholesterol"],
    category: "Xét nghiệm",
    plainTitle: "LDL-C — \"Mỡ xấu\" dễ đóng mảng làm hẹp mạch máu",
    simpleExplain: "Hãy hình dung LDL-C như những chiếc xe tải chở mỡ đi khắp cơ thể; nếu có quá nhiều xe lưu thông, mỡ sẽ rơi vãi và bám dày lên thành mạch máu giống cặn vôi đóng trong ống nước. Lâu ngày mảng bám có thể nứt vỡ gây tắc mạch tim hoặc não.",
    whyMatters: "Hạ LDL-C xuống đúng mục tiêu là cách hiệu quả nhất đã được chứng minh để phòng ngừa nhồi máu cơ tim và đột quỵ.",
    relatedLink: { type: "lab", id: "lab-ldl", label: "Chi tiết chỉ số LDL-C" }
  },
  {
    id: "hdl-c",
    term: "HDL-C",
    aliases: ["HDL Cholesterol", "HDL-Cholesterol"],
    category: "Xét nghiệm",
    plainTitle: "HDL-C — \"Mỡ tốt\" dọn dẹp mỡ thừa trong mạch máu",
    simpleExplain: "Ngược lại với LDL-C, HDL-C giống như đội xe thu gom rác, đi gom cholesterol thừa bám trên thành mạch mang về gan xử lý. Tập thể dục đều đặn và bỏ thuốc lá là cách tự nhiên tốt nhất để nâng chỉ số này.",
    whyMatters: "HDL-C quá thấp thường đi kèm mỡ bụng, ít vận động và làm tăng nguy cơ mắc bệnh tim mạch chuyển hóa.",
    relatedLink: { type: "lab", id: "lab-hdl", label: "Chi tiết chỉ số HDL-C" }
  },
  {
    id: "non-hdl",
    term: "Non-HDL",
    aliases: ["Non-HDL-C", "Non-HDL Cholesterol"],
    category: "Xét nghiệm",
    plainTitle: "Non-HDL — Tổng toàn bộ các loại mỡ có khả năng gây xơ vữa",
    simpleExplain: "Chỉ số này tính rất đơn giản bằng cách lấy Cholesterol toàn phần trừ đi mỡ tốt HDL-C. Nó gom trọn mọi hạt mỡ xấu trong máu, kể cả những hạt nhỏ dễ lọt qua thành mạch khi Triglyceride cao.",
    whyMatters: "Đặc biệt hữu ích cho người tiểu đường hoặc béo phì có Triglyceride cao, vì lúc đó chỉ nhìn riêng LDL-C có thể đánh giá thấp nguy cơ tim mạch.",
    relatedLink: { type: "lab", id: "lab-non-hdl", label: "Chi tiết chỉ số Non-HDL" }
  },
  {
    id: "apob",
    term: "ApoB",
    aliases: ["Apolipoprotein B"],
    category: "Xét nghiệm",
    plainTitle: "ApoB — Đếm chính xác số lượng hạt mỡ gây tắc mạch",
    simpleExplain: "Mỗi hạt mỡ xấu đều gắn đúng một \"biển số\" gọi là ApoB. Vì vậy đo ApoB giống như đếm trực tiếp xem có bao nhiêu chiếc xe chở mỡ đang chạy trong mạch máu, chính xác hơn việc chỉ ước lượng tổng khối lượng mỡ.",
    whyMatters: "Giúp phát hiện nguy cơ tim mạch ẩn ở người có LDL-C trông bình thường nhưng thực tế lại có rất nhiều hạt mỡ nhỏ đậm đặc.",
    relatedLink: { type: "lab", id: "lab-apob", label: "Chi tiết xét nghiệm ApoB" }
  },
  {
    id: "lpa",
    term: "Lp(a)",
    aliases: ["Lipoprotein(a)"],
    category: "Xét nghiệm",
    plainTitle: "Lp(a) — Loại mỡ xấu mang tính di truyền bẩm sinh",
    simpleExplain: "Lp(a) là một biến thể \"dính\" hơn của mỡ xấu LDL, dễ gây xơ vữa và cục máu đông hơn bình thường. Nồng độ Lp(a) gần như được quyết định bởi gen di truyền từ cha mẹ, ít thay đổi dù bạn ăn kiêng hay tập luyện.",
    whyMatters: "Mỗi người trưởng thành nên xét nghiệm Lp(a) ít nhất 1 lần trong đời, nhất là khi gia đình có người bị nhồi máu cơ tim hoặc đột quỵ sớm.",
    relatedLink: { type: "lab", id: "lab-lpa", label: "Chi tiết xét nghiệm Lp(a)" }
  },
  {
    id: "ast-alt",
    term: "AST/ALT",
    aliases: ["ALT", "AST", "GGT"],
    category: "Xét nghiệm",
    plainTitle: "AST / ALT / GGT — Nhóm men gan báo hiệu tế bào gan bị tổn thương",
    simpleExplain: "Bình thường các men này nằm gọn bên trong tế bào gan. Khi gan bị viêm do rượu bia, mỡ gan, virus hoặc thuốc, tế bào gan bị rách màng khiến men tràn vào máu làm chỉ số tăng vọt.",
    whyMatters: "Theo dõi men gan giúp phát hiện sớm gan nhiễm mỡ, viêm gan virus hoặc tổn thương gan do dùng thuốc, rượu bia.",
    relatedLink: { type: "lab", id: "lab-alt", label: "Chi tiết men gan ALT" }
  },
  {
    id: "ferritin",
    term: "Ferritin",
    aliases: ["Ferritin huyết thanh"],
    category: "Xét nghiệm",
    plainTitle: "Ferritin — Đo \"kho dự trữ sắt\" của cơ thể",
    simpleExplain: "Nếu Hemoglobin là lượng sắt đang lưu thông ngoài mặt trận, thì Ferritin chính là số sắt còn cất trong nhà kho. Nhà kho có thể đã cạn kiệt từ lâu trước khi bạn bị thiếu máu rõ rệt trên công thức máu.",
    whyMatters: "Ferritin thấp giải thích vì sao nhiều phụ nữ hay mệt mỏi, rụng tóc, chóng mặt dù chỉ số hồng cầu chưa giảm mạnh.",
    relatedLink: { type: "lab", id: "lab-ferritin", label: "Chi tiết xét nghiệm Ferritin" }
  },
  {
    id: "mcv-mch",
    term: "MCV",
    aliases: ["MCH", "MCV/MCH"],
    category: "Xét nghiệm",
    plainTitle: "MCV / MCH — Kích thước và màu sắc của tế bào hồng cầu",
    simpleExplain: "MCV đo xem tế bào hồng cầu to hay nhỏ, còn MCH đo lượng huyết sắc tố chứa bên trong mỗi tế bào. Hồng cầu nhỏ nhược sắc thường gặp ở thiếu sắt hoặc mang gen tan máu bẩm sinh (Thalassemia), còn hồng cầu quá to hay gặp khi thiếu Vitamin B12 hoặc Folate.",
    whyMatters: "Chỉ cần nhìn MCV trên phiếu công thức máu thường quy đã có thể gợi ý sàng lọc gen Thalassemia trước khi kết hôn hoặc mang thai.",
    relatedLink: { type: "lab", id: "lab-mcv", label: "Chi tiết chỉ số MCV & MCH" }
  },
  {
    id: "hs-crp",
    term: "hs-CRP",
    aliases: ["CRP siêu nhạy", "CRP"],
    category: "Xét nghiệm",
    plainTitle: "hs-CRP / CRP — Chỉ dấu phản ứng viêm trong cơ thể",
    simpleExplain: "CRP là chất đạm do gan tiết ra rất nhanh mỗi khi cơ thể có ổ viêm hoặc nhiễm khuẩn, giống như \"chuông báo cháy\". Bản siêu nhạy (hs-CRP) còn đo được cả mức viêm âm ỉ rất nhỏ trong thành mạch máu.",
    whyMatters: "CRP giúp phân biệt nhiễm khuẩn nặng hay nhẹ, còn hs-CRP hỗ trợ đánh giá thêm nguy cơ bệnh mạch vành ở nhóm trung gian.",
    relatedLink: { type: "lab", id: "lab-hscrp", label: "Chi tiết xét nghiệm hs-CRP" }
  },
  {
    id: "inr",
    term: "INR",
    aliases: ["chỉ số INR"],
    category: "Xét nghiệm",
    plainTitle: "INR — Thước đo độ loãng của máu khi dùng thuốc chống đông",
    simpleExplain: "Ở người không uống thuốc chống đông, INR quanh mức 1,0. Khi dùng thuốc kháng Vitamin K (như Warfarin/Sintrom), bác sĩ cần giữ INR trong một khung an toàn (thường 2,0–3,0): quá thấp dễ tạo cục máu đông, quá cao dễ gây chảy máu.",
    whyMatters: "Người đang uống Warfarin/Sintrom phải thử INR định kỳ đúng hẹn để chỉnh liều thuốc an toàn, tránh xuất huyết nguy hiểm.",
    relatedLink: { type: "drug", id: "drug-warfarin", label: "Tương tác thuốc Warfarin / Sintrom" }
  },
  {
    id: "hbsag",
    term: "HBsAg",
    aliases: ["Anti-HBs", "Anti-HBc", "HBV-DNA", "HBV"],
    category: "Xét nghiệm",
    plainTitle: "HBsAg / Anti-HBs / HBV-DNA — Bộ xét nghiệm Viêm gan B",
    simpleExplain: "HBsAg giống như \"vỏ áo\" của virus Viêm gan B (dương tính nghĩa là đang có virus trong cơ thể); Anti-HBs là \"lá chắn\" bảo vệ sau khi tiêm vắc-xin; còn HBV-DNA đếm xem trong máu đang có bao nhiêu bản sao virus đang hoạt động.",
    whyMatters: "Việt Nam có tỷ lệ nhiễm Viêm gan B cao; hiểu bộ xét nghiệm này giúp bạn biết mình cần tiêm ngừa hay cần theo dõi gan định kỳ.",
    relatedLink: { type: "lab", id: "lab-hbsag", label: "Chi tiết xét nghiệm HBsAg" }
  },
  {
    id: "afp",
    term: "AFP",
    aliases: ["Alpha-Fetoprotein"],
    category: "Xét nghiệm",
    plainTitle: "AFP — Dấu ấn hỗ trợ tầm soát ung thư gan ở nhóm nguy cơ",
    simpleExplain: "AFP là một loại đạm bình thường rất thấp ở người lớn khỏe mạnh, nhưng có thể tăng lên khi tế bào gan sinh sôi bất thường. Tuy nhiên AFP không dùng một mình mà luôn đi kèm siêu âm bụng mỗi 6 tháng ở người viêm gan B, C hoặc xơ gan.",
    whyMatters: "Giúp phát hiện khối u gan khi kích thước còn nhỏ, lúc khả năng điều trị khỏi vẫn còn cao.",
    relatedLink: { type: "lab", id: "lab-afp", label: "Chi tiết xét nghiệm AFP" }
  },
  {
    id: "psa",
    term: "PSA",
    aliases: ["Total PSA"],
    category: "Xét nghiệm",
    plainTitle: "PSA — Chất đạm đặc hiệu do tuyến tiền liệt tiết ra",
    simpleExplain: "PSA tăng không phải lúc nào cũng là ung thư; phì đại lành tính, viêm tuyến tiền liệt hay vừa đạp xe đường dài cũng có thể làm PSA nhích lên. Bác sĩ luôn kết hợp tuổi tác, siêu âm và thăm khám trước khi kết luận.",
    whyMatters: "Nam giới từ 50–69 tuổi nên trao đổi với bác sĩ về lợi ích và hạn chế của xét nghiệm PSA trước khi quyết định tầm soát.",
    relatedLink: { type: "lab", id: "lab-psa", label: "Chi tiết xét nghiệm PSA" }
  },
  {
    id: "ns1",
    term: "NS1",
    aliases: ["kháng nguyên NS1", "Dengue NS1"],
    category: "Xét nghiệm",
    plainTitle: "NS1 — Xét nghiệm nhanh phát hiện Sốt xuất huyết từ ngày đầu",
    simpleExplain: "NS1 là một phần protein của virus Dengue xuất hiện ngay trong máu từ ngày sốt thứ 1 đến ngày thứ 3–5. Làm test NS1 sớm giúp biết rõ cơn sốt cao có phải do Sốt xuất huyết hay không.",
    whyMatters: "Phát hiện sớm Sốt xuất huyết giúp bạn tránh tuyệt đối các thuốc hạ sốt cấm dùng như Ibuprofen hay Aspirin vốn dễ gây xuất huyết nặng.",
    relatedLink: { type: "lab", id: "lab-dengue-ns1", label: "Chi tiết xét nghiệm Dengue NS1" }
  },
  {
    id: "spo2",
    term: "SpO2",
    aliases: ["SpO₂", "độ bão hòa oxy"],
    category: "Chỉ số sinh tồn",
    plainTitle: "SpO2 — Phần trăm oxy đang có trong máu",
    simpleExplain: "Đo bằng thiết bị kẹp nhẹ đầu ngón tay hoàn toàn không đau. Người khỏe mạnh thường đạt 96%–100%; nếu SpO2 tụt xuống dưới 94% (hoặc dưới 92% ở trẻ nhỏ/người bệnh phổi) nghĩa là phổi đang thiếu oxy.",
    whyMatters: "Là dấu hiệu cảnh báo sớm tình trạng suy hô hấp thầm lặng khi bị viêm phổi, hen cấp hoặc COVID/cúm nặng cần đi viện ngay."
  },
  {
    id: "ldct",
    term: "LDCT",
    aliases: ["CT ngực liều thấp", "CT phổi liều thấp"],
    category: "Tầm soát ung thư",
    plainTitle: "LDCT — Chụp cắt lớp phổi liều tia xạ thấp",
    simpleExplain: "Giống như chụp CT ngực thông thường nhưng giảm lượng tia X xuống chỉ còn khoảng 1/5 để an toàn hơn khi chụp lặp lại hằng năm. Máy chụp rất nhanh trong vài giây và phát hiện được những nốt phổi rất nhỏ mà phim X-quang thường dễ bỏ sót.",
    whyMatters: "Đây là phương pháp duy nhất được chứng minh giúp giảm tử vong do ung thư phổi ở người 50–80 tuổi có tiền sử hút thuốc lá nhiều năm.",
    relatedLink: { type: "disease", id: "lung-cancer", label: "Ung thư phổi & Tầm soát LDCT" }
  },
  {
    id: "dexa",
    term: "DEXA",
    aliases: ["DXA", "đo loãng xương DEXA"],
    category: "Chẩn đoán hình ảnh",
    plainTitle: "DEXA — Máy đo mật độ xương tiêu chuẩn vàng",
    simpleExplain: "DEXA dùng hai chùm tia X năng lượng rất thấp quét qua cột sống thắt lưng và cổ xương đùi để tính chỉ số T-score (≤ −2,5 là loãng xương). Máy đo ở gót chân tại các chương trình quảng cáo không chính xác bằng DEXA tại bệnh viện.",
    whyMatters: "Phụ nữ từ 65 tuổi (hoặc sớm hơn nếu có yếu tố nguy cơ) nên đo DEXA để điều trị loãng xương trước khi xảy ra gãy xương hông nguy hiểm.",
    relatedLink: { type: "disease", id: "osteoporosis", label: "Loãng xương" }
  },
  {
    id: "fit-test",
    term: "FIT",
    aliases: ["xét nghiệm FIT"],
    category: "Tầm soát ung thư",
    plainTitle: "FIT — Xét nghiệm tìm máu ẩn siêu nhỏ trong phân",
    simpleExplain: "Các polyp hoặc khối u sớm trong đại tràng thường rỉ ra một lượng máu cực nhỏ mà mắt thường không thể nhìn thấy. Xét nghiệm FIT lấy mẫu phân tại nhà rất nhẹ nhàng để phát hiện dấu vết máu người này mỗi năm một lần.",
    whyMatters: "Là cách tầm soát ung thư đại trực tràng đơn giản, không đau từ tuổi 45; nếu FIT dương tính, người bệnh sẽ được chỉ định nội soi đại tràng kiểm tra.",
    relatedLink: { type: "disease", id: "colorectal-cancer", label: "Ung thư đại trực tràng" }
  },
  {
    id: "hbpm-abpm",
    term: "HBPM",
    aliases: ["ABPM", "đo huyết áp tại nhà"],
    category: "Theo dõi tại nhà",
    plainTitle: "HBPM / ABPM — Đo huyết áp tại nhà và đo tự động 24 giờ",
    simpleExplain: "HBPM là bạn tự đo huyết áp tại nhà bằng máy bắp tay vào sáng và tối trong 7 ngày, còn ABPM là đeo máy đo tự động suốt 24 giờ kể cả lúc ngủ. Cả hai cách giúp loại bỏ tình trạng \"huyết áp áo choàng trắng\" do hồi hộp khi gặp bác sĩ.",
    whyMatters: "Con số huyết áp đo tại nhà đúng quy trình phản ánh chính xác nguy cơ tim mạch thật sự của bạn hơn một lần đo vội tại phòng khám.",
    relatedLink: { type: "tip", id: "home-bp-protocol", label: "Quy trình đo huyết áp tại nhà" }
  },
  {
    id: "findrisc",
    term: "FINDRISC",
    aliases: ["thang điểm FINDRISC"],
    category: "Công cụ đánh giá",
    plainTitle: "FINDRISC — Bảng chấm điểm nguy cơ tiểu đường trong 10 năm",
    simpleExplain: "Gồm 8 câu hỏi đơn giản về tuổi, vòng eo, cân nặng, vận động, ăn rau và tiền sử gia đình, không cần lấy máu. Tổng điểm càng cao thì xác suất phát triển đái tháo đường type 2 trong 10 năm tới càng lớn.",
    whyMatters: "Giúp bạn tự biết mình có đang ở nhóm nguy cơ cao hay không để đi thử đường huyết sớm và thay đổi lối sống kịp thời.",
    relatedLink: { type: "disease", id: "t2dm", label: "Đái tháo đường type 2" }
  },
  {
    id: "bmi-whtr",
    term: "BMI",
    aliases: ["WHtR", "chỉ số khối cơ thể"],
    category: "Chỉ số cơ thể",
    plainTitle: "BMI / WHtR — Thước đo cân nặng và mỡ bụng theo chiều cao",
    simpleExplain: "BMI tính bằng cân nặng chia cho bình phương chiều cao (người châu Á lý tưởng 18,5–22,9). Còn WHtR là tỷ lệ vòng eo chia cho chiều cao — một quy tắc rất dễ nhớ là \"giữ vòng eo nhỏ hơn nửa chiều cao của bạn\" (WHtR < 0,5).",
    whyMatters: "WHtR giúp phát hiện \"béo bụng ẩn\" ở người Việt có cân nặng trông bình thường nhưng vẫn tích nhiều mỡ nội tạng."
  },

  // ===== 4. NHÓM THUỐC & DƯỢC LÝ =====
  {
    id: "acei",
    term: "ACEi",
    aliases: ["ức chế men chuyển", "nhóm ACEi"],
    category: "Nhóm thuốc",
    plainTitle: "ACEi — Thuốc hạ huyết áp giãn mạch và bảo vệ thận",
    simpleExplain: "Nhóm thuốc thường có đuôi \"-pril\" (như Enalapril, Perindopril, Lisinopril) giúp mạch máu thư giãn mềm mại hơn nên huyết áp hạ xuống và giảm áp lực lên màng lọc thận. Một tác dụng phụ lành tính nhưng khá hay gặp là ho khan dai dẳng.",
    whyMatters: "Cần báo bác sĩ nếu bị ho khan khó chịu để đổi sang nhóm ARB, và phụ nữ mang thai tuyệt đối không được dùng thuốc này.",
    relatedLink: { type: "drug", id: "drug-acei-arb", label: "Tương tác thuốc nhóm ACEi & ARB" }
  },
  {
    id: "arb",
    term: "ARB",
    aliases: ["chẹn thụ thể angiotensin", "nhóm ARB"],
    category: "Nhóm thuốc",
    plainTitle: "ARB — Thuốc hạ huyết áp bảo vệ tim thận, ít gây ho khan",
    simpleExplain: "Nhóm thuốc thường có đuôi \"-sartan\" (như Losartan, Valsartan, Telmisartan) có công dụng giãn mạch và bảo vệ thận tương tự ACEi, nhưng gần như không gây tác dụng phụ ho khan. Không bao giờ dùng gộp cả ACEi và ARB cùng lúc.",
    whyMatters: "Khi dùng ARB cần hạn chế muối ăn kiêng chứa Kali (KCl) và tránh tự ý uống thêm thuốc giảm đau NSAIDs để bảo vệ thận.",
    relatedLink: { type: "drug", id: "drug-acei-arb", label: "Tương tác thuốc nhóm ACEi & ARB" }
  },
  {
    id: "mra",
    term: "MRA",
    aliases: ["đối kháng aldosterone", "Spironolactone", "Finerenone"],
    category: "Nhóm thuốc",
    plainTitle: "MRA — Thuốc chặn hormone giữ muối giúp bảo vệ tim và thận",
    simpleExplain: "MRA (như Spironolactone, Eplerenone hoặc Finerenone) khóa tác động của hormone Aldosterone — chất khiến cơ thể giữ nước, tăng huyết áp và làm xơ cứng cơ tim, mô thận. Nhóm này là một trong 4 trụ cột quan trọng của điều trị suy tim và bảo vệ thận tiểu đường.",
    whyMatters: "Thuốc có thể làm tăng Kali trong máu, nên người bệnh cần xét nghiệm điện giải đồ và chức năng thận đúng hẹn của bác sĩ.",
    relatedLink: { type: "disease", id: "heart-failure", label: "Suy tim mạn tính" }
  },
  {
    id: "nsaids",
    term: "NSAIDs",
    aliases: ["NSAID", "kháng viêm không steroid"],
    category: "Nhóm thuốc",
    plainTitle: "NSAIDs — Thuốc giảm đau, kháng viêm không chứa corticoid",
    simpleExplain: "Gồm các thuốc rất quen thuộc như Ibuprofen, Naproxen, Diclofenac, Meloxicam, Celecoxib, Aspirin liều giảm đau. Chúng giảm đau nhức xương khớp và hạ sốt tốt, nhưng lại dễ làm mòn lớp bảo vệ dạ dày và giảm lượng máu tưới đến thận nếu dùng bừa bãi.",
    whyMatters: "Tuyệt đối cấm dùng NSAIDs khi nghi ngờ Sốt xuất huyết (gây chảy máu ồ ạt), và người bệnh thận, dạ dày, tăng huyết áp cần hỏi bác sĩ trước khi uống.",
    relatedLink: { type: "drug", id: "drug-nsaids", label: "An toàn thuốc giảm đau NSAIDs" }
  },
  {
    id: "statin",
    term: "Statin",
    aliases: ["nhóm Statin"],
    category: "Nhóm thuốc",
    plainTitle: "Statin — Thuốc hạ mỡ xấu và làm bền mảng xơ vữa mạch máu",
    simpleExplain: "Gồm các thuốc đuôi \"-statin\" (như Atorvastatin, Rosuvastatin, Simvastatin). Không chỉ giảm sản xuất mỡ xấu LDL-C tại gan, Statin còn giống như lớp \"xi măng\" làm chắc lại các mảng bám trong mạch máu để chúng không nứt vỡ gây tắc mạch đột ngột.",
    whyMatters: "Đừng tự ý ngưng Statin khi thấy mỡ máu đã đẹp vì chỉ số sẽ tăng lại; tránh ăn nhiều bưởi chùm với một số loại Statin và báo bác sĩ nếu đau mỏi cơ bất thường.",
    relatedLink: { type: "drug", id: "drug-statin", label: "Tương tác thuốc nhóm Statin" }
  },
  {
    id: "sglt2i",
    term: "SGLT2i",
    aliases: ["SGLT2", "ức chế SGLT2"],
    category: "Nhóm thuốc",
    plainTitle: "SGLT2i — Thuốc thải bớt đường qua nước tiểu, bảo vệ tim và thận",
    simpleExplain: "Gồm các thuốc đuôi \"-gliflozin\" (như Dapagliflozin, Empagliflozin). Thuốc mở một \"van xả phụ\" ở thận để đẩy bớt đường và muối thừa ra nước tiểu, đồng thời giảm gánh nặng rõ rệt cho cả tim lẫn thận — ngay cả ở người không bị tiểu đường.",
    whyMatters: "Cần uống đủ nước, giữ vệ sinh vùng kín sạch sẽ (do nước tiểu có đường dễ gây nấm nhẹ) và hỏi bác sĩ cách tạm ngưng khi bị ốm nặng, nôn ói nhiều.",
    relatedLink: { type: "drug", id: "drug-sulfonylurea-sglt2i", label: "Chi tiết nhóm thuốc ức chế SGLT2" }
  },
  {
    id: "glp1",
    term: "GLP-1",
    aliases: ["GLP-1 RA", "GLP-1/GIP"],
    category: "Nhóm thuốc",
    plainTitle: "GLP-1 — Thuốc mô phỏng hormone tạo cảm giác no tự nhiên",
    simpleExplain: "Nhóm thuốc (như Semaglutide, Liraglutide, Tirzepatide) bắt chước hormone đường ruột giúp tuyến tụy tiết insulin đúng lúc sau ăn và làm dạ dày tiêu chậm lại, từ đó giảm thèm ăn, hạ đường huyết và giảm cân bền vững.",
    whyMatters: "Đây là thuốc kê đơn cần tăng liều từ từ theo hướng dẫn bác sĩ để tránh buồn nôn và tuyệt đối không mua hàng xách tay trôi nổi.",
    relatedLink: { type: "drug", id: "drug-glp1", label: "Chi tiết thuốc đồng vận GLP-1" }
  },
  {
    id: "ppi",
    term: "PPI",
    aliases: ["nhóm PPI", "ức chế bơm proton"],
    category: "Nhóm thuốc",
    plainTitle: "PPI — Thuốc khóa bớt van tiết acid dạ dày",
    simpleExplain: "Gồm các thuốc đuôi \"-prazole\" (như Omeprazole, Esomeprazole, Pantoprazole, Rabeprazole). Thuốc giúp vết loét dạ dày và thực quản có thời gian yên tĩnh để lành lại. Thường uống trước bữa ăn sáng 30–60 phút để đạt hiệu quả tối đa.",
    whyMatters: "Không nên tự ý uống PPI kéo dài hàng năm trời mà không tái khám, vì dùng lâu dễ làm thiếu Magie, Vitamin B12 và giảm hấp thu Canxi.",
    relatedLink: { type: "drug", id: "drug-ppi", label: "Lưu ý dùng thuốc dạ dày PPI" }
  },
  {
    id: "doacs",
    term: "DOACs",
    aliases: ["DOAC", "NOACs", "NOAC"],
    category: "Nhóm thuốc",
    plainTitle: "DOACs — Thuốc chống đông thế hệ mới phòng cục máu đông",
    simpleExplain: "Gồm các thuốc như Rivaroxaban, Apixaban, Dabigatran, Edoxaban dùng cho người rung nhĩ hoặc huyết khối tĩnh mạch. Ưu điểm lớn so với Warfarin là không cần kiêng rau xanh nghiêm ngặt và không phải thử máu INR hằng tháng.",
    whyMatters: "Phải uống đúng giờ mỗi ngày và không tự ý bỏ liều; nếu cần nhổ răng hay phẫu thuật, luôn báo trước cho bác sĩ biết bạn đang dùng DOACs.",
    relatedLink: { type: "drug", id: "drug-doacs", label: "An toàn thuốc chống đông DOACs" }
  },
  {
    id: "ccb",
    term: "CCB",
    aliases: ["chẹn kênh Canxi"],
    category: "Nhóm thuốc",
    plainTitle: "CCB — Thuốc chẹn kênh Canxi giúp giãn mạch hạ huyết áp",
    simpleExplain: "Gồm các thuốc quen thuộc như Amlodipine, Nifedipine, Lercanidipine. Thuốc ngăn bớt canxi đi vào tế bào cơ thành mạch để mạch máu mở rộng ra, giúp tim bơm máu nhẹ nhàng hơn. Một số người có thể hơi phù nhẹ hai mắt cá chân.",
    whyMatters: "Là thuốc hạ áp rất phổ biến và hiệu quả ở người lớn tuổi Việt Nam; không tự ý bẻ hoặc nghiền viên phóng thích chậm (SR/XL/LA).",
    relatedLink: { type: "drug", id: "drug-ccb-betablocker", label: "Chi tiết nhóm thuốc CCB & Chẹn Beta" }
  },
  {
    id: "ssri-snri",
    term: "SSRI",
    aliases: ["SNRI", "SSRI/SNRI"],
    category: "Nhóm thuốc",
    plainTitle: "SSRI / SNRI — Thuốc cân bằng chất dẫn truyền thần kinh",
    simpleExplain: "Là nhóm thuốc hàng đầu điều trị rối loạn lo âu và trầm cảm (như Sertraline, Escitalopram, Fluoxetine, Venlafaxine). Thuốc không phải \"thuốc ngủ gây nghiện\" mà giúp não bộ duy trì đủ lượng Serotonin ổn định cảm xúc, thường cần 2–4 tuần mới thấy rõ hiệu quả.",
    whyMatters: "Tuyệt đối không tự ý ngưng thuốc đột ngột khi thấy đỡ vì dễ gây chóng mặt, khó chịu; luôn giảm liều từ từ theo lịch bác sĩ.",
    relatedLink: { type: "drug", id: "drug-ssri-snri", label: "Lưu ý thuốc nhóm SSRI / SNRI" }
  },
  {
    id: "ics-laba",
    term: "ICS/LABA",
    aliases: ["ICS", "LABA", "SABA", "LAMA"],
    category: "Nhóm thuốc",
    plainTitle: "ICS / LABA / SABA — Các nhóm thuốc hít điều trị Hen và COPD",
    simpleExplain: "SABA là bình xịt cắt cơn nhanh khi đang khó thở; ICS là corticoid dạng hít làm dịu viêm đường thở tại chỗ; còn LABA giúp giãn phế quản kéo dài suốt 12–24 giờ. Xịt trực tiếp vào phổi giúp liều thuốc rất nhỏ và ít tác dụng phụ hơn hẳn uống viên.",
    whyMatters: "Sau khi hít thuốc có chứa ICS, luôn súc miệng và nhổ bỏ nước để tránh nấm miệng và khàn tiếng.",
    relatedLink: { type: "drug", id: "drug-inhalers", label: "Hướng dẫn dùng bình xịt Hen / COPD" }
  },
  {
    id: "dmards",
    term: "DMARDs",
    aliases: ["DMARD"],
    category: "Nhóm thuốc",
    plainTitle: "DMARDs — Thuốc làm chậm quá trình phá hủy khớp",
    simpleExplain: "Nếu thuốc giảm đau chỉ giống như \"tắt chuông báo cháy\", thì DMARDs (như Methotrexate, Hydroxychloroquine) là \"đội lính cứu hỏa\" trực tiếp dập phản ứng miễn dịch tấn công khớp trong viêm khớp dạng thấp.",
    whyMatters: "Bắt đầu DMARDs càng sớm trong \"giai đoạn cửa sổ vàng\" thì càng bảo toàn được hình dáng khớp và khả năng vận động lâu dài.",
    relatedLink: { type: "disease", id: "rheumatoid-arthritis", label: "Viêm khớp dạng thấp (RA)" }
  },
  {
    id: "cyp3a4",
    term: "CYP3A4",
    aliases: ["men CYP3A4"],
    category: "Dược lý",
    plainTitle: "CYP3A4 — \"Nhà máy\" men gan phân giải hơn nửa số thuốc uống",
    simpleExplain: "CYP3A4 là một loại men ở gan và thành ruột có nhiệm vụ phân hủy nhiều loại thuốc sau khi chúng phát huy tác dụng. Nếu một thực phẩm (như bưởi chùm) hay thuốc khác khóa mất men này, thuốc sẽ tích tụ quá cao trong máu dễ gây ngộ độc.",
    whyMatters: "Hiểu về men gan này giúp bạn biết vì sao phải tránh bưởi chùm hoặc báo đủ danh sách thuốc đang uống mỗi khi đi khám.",
    relatedLink: { type: "drug", id: "drug-grapefruit-pomelo", label: "Tương tác của Bưởi với thuốc" }
  },
  {
    id: "otc",
    term: "OTC",
    aliases: ["thuốc OTC"],
    category: "Dược lý",
    plainTitle: "OTC — Thuốc không cần đơn bác sĩ tại nhà thuốc",
    simpleExplain: "Viết tắt của \"Over-the-Counter\", chỉ các thuốc thông thường bạn có thể tự mua như Paracetamol hạ sốt, thuốc cảm cúm, men tiêu hóa hay nước muối sinh lý. Tuy mua dễ dàng nhưng OTC vẫn là thuốc thật và có thể gây quá liều nếu uống trùng hoạt chất.",
    whyMatters: "Luôn đọc kỹ bảng thành phần thuốc cảm cúm OTC để không vô tình uống chồng hai loại cùng chứa Paracetamol gây độc gan.",
    relatedLink: { type: "drug", id: "drug-paracetamol-otc", label: "An toàn Paracetamol & Thuốc cảm OTC" }
  },

  // ===== 5. SƠ CỨU, BỆNH LÝ & LỐI SỐNG THỰC CHỨNG =====
  {
    id: "be-fast",
    term: "BE-FAST",
    aliases: ["FAST"],
    category: "Sơ cứu khẩn cấp",
    plainTitle: "BE-FAST — 6 chữ vàng nhận diện Đột quỵ trong vài giây",
    simpleExplain: "B (Balance): mất thăng bằng đột ngột; E (Eyes): mờ hoặc mất thị lực; F (Face): méo miệng một bên; A (Arms): yếu hoặc tê liệt một tay/chân; S (Speech): nói ngọng, không hiểu lời; T (Time): ghi ngay giờ khởi phát và gọi cấp cứu 115 lập tức.",
    whyMatters: "Mỗi phút trôi qua khi đột quỵ làm chết hàng triệu tế bào não; nhận diện đúng BE-FAST và đưa viện sớm giúp cứu sống và giảm liệt suốt đời.",
    relatedLink: { type: "tip", id: "first-aid-stroke-befast", label: "Phác đồ sơ cứu Đột quỵ BE-FAST" }
  },
  {
    id: "cpr",
    term: "CPR",
    aliases: ["hồi sức tim phổi"],
    category: "Sơ cứu khẩn cấp",
    plainTitle: "CPR — Ép tim ngoài lồng ngực giữ máu lên não khi ngừng tim",
    simpleExplain: "Khi một người bất tỉnh và không còn thở bình thường, quả tim đã ngừng bơm máu. Ép mạnh và đều vào giữa ngực (100–120 lần/phút, sâu 5–6 cm ở người lớn) biến đôi tay bạn thành \"chiếc bơm tạm thời\" giữ não sống sót trong lúc chờ xe cấp cứu 115.",
    whyMatters: "Thực hiện CPR ngay trong 3–5 phút đầu có thể tăng gấp 2–3 lần cơ hội sống sót cho nạn nhân đuối nước, điện giật hay ngừng tim đột ngột.",
    relatedLink: { type: "tip", id: "first-aid-drowning-cpr", label: "Hướng dẫn ép tim CPR cơ bản" }
  },
  {
    id: "oresol",
    term: "Oresol",
    aliases: ["ORS", "Oresol chuẩn WHO"],
    category: "Sơ cứu & Điều trị",
    plainTitle: "Oresol (ORS) — Dung dịch bù nước và muối khoáng chuẩn WHO",
    simpleExplain: "Khi tiêu chảy hoặc sốt cao nôn nhiều, cơ thể mất cả nước lẫn muối điện giải. Oresol có tỷ lệ đường và muối tính toán cực chuẩn giúp ruột hấp thu nước nhanh gấp nhiều lần so với chỉ uống nước lọc hay nước ngọt.",
    whyMatters: "Phải pha đúng lượng nước ghi trên gói (không chia nhỏ gói pha áng chừng), vì pha quá đặc có thể làm rối loạn muối máu nguy hiểm ở trẻ nhỏ.",
    relatedLink: { type: "tip", id: "first-aid-ors-diarrhea", label: "Cách pha và uống Oresol chuẩn WHO" }
  },
  {
    id: "masld",
    term: "MASLD",
    aliases: ["NAFLD", "gan nhiễm mỡ chuyển hóa"],
    category: "Bệnh lý",
    plainTitle: "MASLD — Gan nhiễm mỡ liên quan rối loạn chuyển hóa",
    simpleExplain: "Là tên gọi y khoa mới thay cho \"gan nhiễm mỡ không do rượu\" (NAFLD). Tình trạng này xảy ra khi mỡ tích tụ quá nhiều bên trong tế bào gan do béo bụng, ăn nhiều đường tinh luyện, mỡ máu cao hoặc kháng insulin.",
    whyMatters: "Giảm 5% cân nặng đã giúp giảm mỡ gan rõ rệt, còn giảm 7–10% qua ăn uống và vận động giúp cải thiện cả viêm và xơ hóa gan.",
    relatedLink: { type: "disease", id: "masld", label: "Gan nhiễm mỡ chuyển hóa (MASLD)" }
  },
  {
    id: "zone-2",
    term: "Zone 2",
    aliases: ["vùng nhịp tim Zone 2"],
    category: "Vận động",
    plainTitle: "Zone 2 — Cường độ vận động vừa sức giúp bền tim và đốt mỡ",
    simpleExplain: "Là mức tập tim mạch (đi bộ nhanh, đạp xe, chạy chậm) đạt khoảng 60–70% nhịp tim tối đa. Cách kiểm tra dễ nhất không cần đồng hồ: bạn hơi thở nhanh nhưng vẫn nói trọn được từng câu ngắn, chỉ không hát được thôi.",
    whyMatters: "Duy trì khoảng 150 phút Zone 2 mỗi tuần giúp hạ huyết áp, giảm đường huyết, đốt mỡ nội tạng và tăng tuổi thọ rất bền vững.",
    relatedLink: { type: "tip", id: "zone2-cardio", label: "Hướng dẫn tập Zone 2 (150 phút/tuần)" }
  },
  {
    id: "dash-diet",
    term: "DASH",
    aliases: ["chế độ ăn DASH"],
    category: "Dinh dưỡng",
    plainTitle: "DASH — Chế độ ăn giảm muối, giàu rau củ hạ huyết áp",
    simpleExplain: "Viết tắt của \"Phương pháp dinh dưỡng ngăn chặn Tăng huyết áp\". Thay vì ăn kiêng khắc nghiệt, DASH khuyến khích giảm muối/nước mắm xuống dưới 5g/ngày, tăng rau xanh, trái cây, ngũ cốc nguyên cám, cá và các loại đậu giàu Kali, Magie.",
    whyMatters: "Áp dụng đều đặn chế độ ăn DASH có thể giúp hạ huyết áp tâm thu tới 8–14 mmHg — tương đương tác dụng của một viên thuốc hạ áp nhẹ.",
    relatedLink: { type: "tip", id: "diet-hypertension-dash-vn", label: "Thực đơn DASH kiểu Việt Nam" }
  },
  {
    id: "gerd",
    term: "GERD",
    aliases: ["trào ngược dạ dày thực quản"],
    category: "Bệnh lý",
    plainTitle: "GERD — Bệnh trào ngược dạ dày thực quản",
    simpleExplain: "Giữa thực quản và dạ dày có một chiếc \"van một chiều\" giữ thức ăn và acid ở bên dưới. Khi chiếc van này bị lỏng, acid dạ dày trào ngược lên ngực gây ợ nóng, ợ chua, vướng cổ hoặc ho khan về đêm.",
    whyMatters: "Kết thúc bữa tối ít nhất 3 giờ trước khi nằm ngủ, kê cao đầu giường và giảm cân nếu thừa cân giúp giảm trào ngược rõ rệt.",
    relatedLink: { type: "disease", id: "gerd", label: "Trào ngược dạ dày thực quản (GERD)" }
  },
  {
    id: "ckd",
    term: "CKD",
    aliases: ["bệnh thận mạn"],
    category: "Bệnh lý",
    plainTitle: "CKD — Bệnh thận mạn tính (giảm chức năng thận kéo dài)",
    simpleExplain: "Là tình trạng cấu trúc hoặc sức lọc của thận bị suy giảm kéo dài trên 3 tháng, thường do biến chứng của tăng huyết áp, đái tháo đường hoặc lạm dụng thuốc giảm đau, thuốc không rõ nguồn gốc.",
    whyMatters: "Phát hiện CKD sớm ở giai đoạn 1–3 giúp kiểm soát tốt huyết áp, đường huyết và chế độ ăn để giữ thận khỏe nhiều chục năm.",
    relatedLink: { type: "disease", id: "ckd", label: "Bệnh thận mạn giai đoạn sớm (CKD)" }
  },
  {
    id: "copd",
    term: "COPD",
    aliases: ["bệnh phổi tắc nghẽn mạn tính"],
    category: "Bệnh lý",
    plainTitle: "COPD — Bệnh phổi tắc nghẽn mạn tính do đường thở bị hẹp dần",
    simpleExplain: "Là tình trạng đường dẫn khí trong phổi bị viêm mạn và các túi khí mất dần độ đàn hồi, khiến người bệnh ho có đờm kéo dài và khó thở khi gắng sức. Nguyên nhân hàng đầu là hút thuốc lá lâu năm hoặc hít khói bếp, bụi nghề nghiệp.",
    whyMatters: "Bỏ thuốc lá là biện pháp quan trọng nhất để làm chậm tốc độ suy phổi, kết hợp tiêm vắc-xin cúm, phế cầu và dùng bình xịt đúng kỹ thuật.",
    relatedLink: { type: "disease", id: "copd", label: "Bệnh phổi tắc nghẽn mạn tính (COPD)" }
  },
  {
    id: "pcos",
    term: "PCOS",
    aliases: ["buồng trứng đa nang"],
    category: "Bệnh lý",
    plainTitle: "PCOS — Hội chứng buồng trứng đa nang do mất cân bằng nội tiết",
    simpleExplain: "Không phải là \"u nang cần mổ\", mà là rối loạn nội tiết khiến trứng khó rụng đều, thường đi kèm kinh nguyệt thưa, mụn trứng cá, rậm lông và dễ đề kháng insulin (dễ tăng cân vùng bụng).",
    whyMatters: "Quản lý lối sống, tập kháng lực và kiểm soát cân nặng giúp điều hòa kinh nguyệt, bảo vệ khả năng sinh sản và phòng tiểu đường về sau.",
    relatedLink: { type: "disease", id: "pcos", label: "Hội chứng buồng trứng đa nang (PCOS)" }
  },
  {
    id: "osa",
    term: "OSA",
    aliases: ["ngưng thở khi ngủ"],
    category: "Bệnh lý",
    plainTitle: "OSA — Ngưng thở khi ngủ do đường thở vùng họng bị xẹp",
    simpleExplain: "Khi ngủ sâu, cơ vùng họng giãn ra làm hẹp hoặc tắc hoàn toàn đường thở trong 10–30 giây khiến người bệnh ngáy to ngắt quãng, thở hổn hển rồi giật mình vi thức mà sáng dậy không nhớ, nhưng ban ngày rất buồn ngủ và mệt mỏi.",
    whyMatters: "OSA không điều trị là nguyên nhân ẩn hàng đầu gây tăng huyết áp kháng trị, đột quỵ và tai nạn giao thông do buồn ngủ ban ngày.",
    relatedLink: { type: "disease", id: "osa", label: "Ngưng thở khi ngủ do tắc nghẽn (OSA)" }
  },
  {
    id: "ibs",
    term: "IBS",
    aliases: ["hội chứng ruột kích thích"],
    category: "Bệnh lý",
    plainTitle: "IBS — Hội chứng ruột kích thích (rối loạn trục não–ruột)",
    simpleExplain: "Là tình trạng đường ruột trở nên quá nhạy cảm, dễ co bóp bất thường gây đau bụng, đầy hơi, tiêu chảy hoặc táo bón xen kẽ — đặc biệt khi căng thẳng hoặc ăn đồ lạ, nhưng nội soi ruột hoàn toàn không thấy loét hay u.",
    whyMatters: "IBS lành tính và không biến thành ung thư; nhận diện đúng giúp bạn giảm lo lắng, điều chỉnh thực phẩm kích thích và quản lý stress.",
    relatedLink: { type: "disease", id: "ibs", label: "Hội chứng ruột kích thích (IBS)" }
  },
  {
    id: "uti",
    term: "UTI",
    aliases: ["nhiễm khuẩn đường tiết niệu", "nhiễm trùng tiểu"],
    category: "Bệnh lý",
    plainTitle: "UTI — Nhiễm khuẩn đường tiết niệu (viêm bàng quang/thận)",
    simpleExplain: "Xảy ra khi vi khuẩn (thường từ vùng ruột) xâm nhập ngược dòng vào ống tiểu và bàng quang, gây tiểu buốt, tiểu rắt, tiểu lắt nhắt nhiều lần hoặc nước tiểu đục có mùi hôi.",
    whyMatters: "Cần đi khám để dùng đúng kháng sinh đủ ngày; nếu kèm sốt cao, rét run, đau hông lưng là dấu hiệu nhiễm trùng đã lan lên thận cần khám cấp cứu.",
    relatedLink: { type: "disease", id: "uti", label: "Nhiễm khuẩn đường tiết niệu (UTI)" }
  },
  {
    id: "bph",
    term: "BPH",
    aliases: ["phì đại tuyến tiền liệt"],
    category: "Bệnh lý",
    plainTitle: "BPH — Tăng sản lành tính tuyến tiền liệt ở nam giới trung niên",
    simpleExplain: "Tuyến tiền liệt nằm ôm quanh ống dẫn tiểu giống chiếc nhẫn. Khi nam giới lớn tuổi, tuyến này to dần một cách lành tính (không phải ung thư) và ép nhẹ vào ống tiểu, gây tiểu yếu, tiểu ngập ngừng hoặc hay thức dậy tiểu đêm.",
    whyMatters: "Thay đổi thói quen uống nước buổi tối và dùng thuốc đúng chỉ định giúp cải thiện giấc ngủ rõ rệt và tránh biến chứng bí tiểu cấp.",
    relatedLink: { type: "disease", id: "bph", label: "Tăng sản lành tính tuyến tiền liệt (BPH)" }
  },
  {
    id: "bppv",
    term: "BPPV",
    aliases: ["chóng mặt tư thế"],
    category: "Bệnh lý",
    plainTitle: "BPPV — Chóng mặt xoay tròn ngắn khi thay đổi tư thế đầu",
    simpleExplain: "Bên trong tai trong có các hạt tinh thể nhỏ giúp giữ thăng bằng. Khi vài hạt bị lạc chỗ sang ống bán khuyên, mỗi lần bạn trở mình trên giường hay ngước đầu lên sẽ thấy nhà cửa quay cuồng trong 15–60 giây rồi tự hết.",
    whyMatters: "BPPV rất phổ biến và có thể chữa nhanh bằng bài tập vật lý trị liệu tái định vị (như nghiệm pháp Epley) thay vì uống thuốc bổ não kéo dài.",
    relatedLink: { type: "disease", id: "bppv-vertigo", label: "Chóng mặt tư thế kịch phát (BPPV)" }
  },
  {
    id: "rda-ul",
    term: "RDA",
    aliases: ["UL", "RDA/AI"],
    category: "Dinh dưỡng",
    plainTitle: "RDA & UL — Nhu cầu hằng ngày và Giới hạn tối đa an toàn",
    simpleExplain: "RDA là lượng vitamin hoặc khoáng chất cần nạp mỗi ngày để đáp ứng nhu cầu của hầu hết người khỏe mạnh. Còn UL là \"trần an toàn\" cao nhất mỗi ngày — vượt quá mốc UL kéo dài có thể bắt đầu gây ngộ độc hoặc hại gan thận.",
    whyMatters: "Luôn đối chiếu liều trên lọ thực phẩm chức năng với hai mốc RDA và UL để bổ sung vừa đủ, không uống liều quá cao một cách mù quáng."
  },
  {
    id: "gi-gl",
    term: "GI/GL",
    aliases: ["chỉ số GI", "tải đường huyết", "GL thấp", "GI thấp", "GI", "GL"],
    category: "Dinh dưỡng",
    plainTitle: "GI & GL — Tốc độ và mức độ làm tăng đường huyết của món ăn",
    simpleExplain: "GI cho biết một món ăn làm đường máu tăng nhanh hay chậm, còn GL tính thêm cả lượng tinh bột thực tế bạn ăn trong một khẩu phần. Ví dụ dưa hấu có GI cao nhưng nhiều nước nên ăn một miếng nhỏ vẫn có GL thấp.",
    whyMatters: "Ăn rau trước, đạm sau, tinh bột cuối cùng giúp làm chậm đường huyết tăng vọt sau bữa ăn mà không cần bỏ hoàn toàn cơm.",
    relatedLink: { type: "tip", id: "diet-diabetes-vn-plate", label: "Đĩa ăn Đái tháo đường kiểu Việt Nam" }
  },
  {
    id: "cbt",
    term: "CBT",
    aliases: ["CBT-I", "nhận thức hành vi"],
    category: "Tâm lý trị liệu",
    plainTitle: "CBT / CBT-I — Liệu pháp nhận thức – hành vi không dùng thuốc",
    simpleExplain: "Là phương pháp trị liệu khoa học giúp bạn nhận ra những vòng xoáy suy nghĩ tiêu cực hoặc thói quen xấu đang nuôi dưỡng lo âu, trầm cảm hay mất ngủ (CBT-I), rồi từng bước thay bằng thói quen lành mạnh hơn.",
    whyMatters: "CBT-I là lựa chọn điều trị đầu tay tốt nhất cho mất ngủ mạn tính, mang lại hiệu quả bền vững hơn thuốc ngủ mà không gây lệ thuộc.",
    relatedLink: { type: "disease", id: "insomnia", label: "Mất ngủ mạn tính" }
  },
  // ===== 6. BỔ SUNG KIỂM TOÁN TOÀN DIỆN (v4.1.1) =====
  {
    id: "mri-ct",
    term: "MRI",
    aliases: ["CT-scan", "Chụp CT", "chụp CT", "MRI/CT", "CT ngực", "CT sọ não", "CT mạch vành", "CT liều thấp", "CT hệ tiết niệu"],
    category: "Chẩn đoán hình ảnh",
    plainTitle: "MRI & CT — Hai kỹ thuật chụp cắt lớp nhìn sâu bên trong cơ thể",
    simpleExplain: "CT dùng tia X quay vòng chụp rất nhanh (vài giây), cực mạnh trong cấp cứu đột quỵ, chấn thương và khảo sát phổi, sỏi thận. MRI dùng từ trường mạnh (không có tia X) nên chụp rõ mô mềm như não, đĩa đệm cột sống, dây chằng khớp mà không gây nhiễm xạ.",
    whyMatters: "Mỗi kỹ thuật có thế mạnh riêng; bác sĩ chỉ định đúng loại giúp chẩn đoán chính xác và tránh chiếu tia X không cần thiết."
  },
  {
    id: "fibroscan",
    term: "FibroScan",
    aliases: ["siêu âm đàn hồi gan"],
    category: "Chẩn đoán hình ảnh",
    plainTitle: "FibroScan — Máy siêu âm đo độ cứng (xơ gan) và lượng mỡ trong gan",
    simpleExplain: "Giống như một đầu dò siêu âm đặt nhẹ lên vùng mạn sườn phải, hoàn toàn không đau và không cần chọc kim sinh thiết gan. Máy phát sóng rung nhẹ để đo xem lá gan còn mềm mại hay đã bắt đầu chai cứng (xơ hóa) và nhiễm mỡ mức độ nào.",
    whyMatters: "Giúp người bị viêm gan B, viêm gan C hoặc gan nhiễm mỡ theo dõi sát nguy cơ xơ gan để can thiệp kịp thời.",
    relatedLink: { type: "disease", id: "masld", label: "Gan nhiễm mỡ chuyển hóa (MASLD)" }
  },
  {
    id: "tirads",
    term: "TI-RADS",
    aliases: ["TIRADS"],
    category: "Chẩn đoán hình ảnh",
    plainTitle: "TI-RADS — Thang chấm điểm nguy cơ của nhân tuyến giáp trên siêu âm",
    simpleExplain: "Thang điểm từ TI-RADS 1 đến 5 giúp bác sĩ phân loại xem nhân tuyến giáp trông lành tính hay đáng ngờ. Phần lớn nhân TI-RADS 2–3 là lành tính chỉ cần theo dõi siêu âm định kỳ, không cần vội vàng chọc kim hay phẫu thuật.",
    whyMatters: "Hiểu phân độ TI-RADS giúp bạn bớt hoang mang khi phiếu siêu âm ghi có nhân tuyến giáp và biết khi nào mới cần làm FNA.",
    relatedLink: { type: "disease", id: "thyroid-nodule", label: "Nhân tuyến giáp lành tính" }
  },
  {
    id: "birads",
    term: "BI-RADS",
    aliases: ["BIRADS"],
    category: "Chẩn đoán hình ảnh",
    plainTitle: "BI-RADS — Thang phân loại kết quả chụp nhũ ảnh và siêu âm vú",
    simpleExplain: "BI-RADS chia kết quả từ độ 1 (hoàn toàn bình thường) đến độ 5 (rất nghi ngờ ác tính). Đa số kết quả BI-RADS 2 là tổn thương lành tính chắc chắn, còn BI-RADS 3 có trên 98% lành tính và chỉ cần theo dõi lại sau 6 tháng.",
    whyMatters: "Giúp phụ nữ đọc hiểu kết quả tầm soát vú rõ ràng và tuân thủ đúng lịch tái khám hoặc sinh thiết khi bác sĩ khuyến cáo.",
    relatedLink: { type: "disease", id: "breast-cancer", label: "Ung thư vú & Tầm soát sớm" }
  },
  {
    id: "fib4",
    term: "FIB-4",
    aliases: ["chỉ số FIB-4"],
    category: "Công cụ đánh giá",
    plainTitle: "FIB-4 — Công thức ước tính nguy cơ xơ gan từ xét nghiệm máu thường quy",
    simpleExplain: "Chỉ cần ghép tuổi, men gan AST, ALT và số lượng tiểu cầu từ phiếu xét nghiệm máu thông thường, bác sĩ tính ra điểm FIB-4. Nếu FIB-4 thấp (<1,3), khả năng bị xơ gan nặng rất thấp; nếu cao hơn, bác sĩ sẽ chỉ định làm thêm FibroScan.",
    whyMatters: "Là bước sàng lọc ban đầu miễn phí, không xâm lấn giúp phát hiện sớm người gan nhiễm mỡ có nguy cơ tiến triển xơ gan.",
    relatedLink: { type: "disease", id: "masld", label: "Gan nhiễm mỡ chuyển hóa (MASLD)" }
  },
  {
    id: "anti-ccp",
    term: "Anti-CCP",
    aliases: ["anti-CCP"],
    category: "Xét nghiệm",
    plainTitle: "Anti-CCP — Kháng thể đặc hiệu cao chẩn đoán Viêm khớp dạng thấp",
    simpleExplain: "Khi hệ miễn dịch tự tấn công màng hoạt dịch khớp, cơ thể sinh ra kháng thể Anti-CCP. Xét nghiệm này có độ chính xác cao hơn yếu tố thấp (RF) và đôi khi dương tính từ trước khi khớp bị biến dạng.",
    whyMatters: "Giúp chẩn đoán sớm viêm khớp dạng thấp để khởi trị thuốc DMARDs kịp thời, giữ gìn chức năng bàn tay và khớp.",
    relatedLink: { type: "lab", id: "lab-rf-anticcp", label: "Xét nghiệm RF & Anti-CCP" }
  },
  {
    id: "igm-igg",
    term: "IgM",
    aliases: ["IgG", "IgM/IgG"],
    category: "Xét nghiệm",
    plainTitle: "IgM & IgG — Hai loại kháng thể cho biết bạn mới nhiễm hay đã từng nhiễm",
    simpleExplain: "IgM giống như \"đội phản ứng nhanh\" xuất hiện đầu tiên khi cơ thể vừa gặp mầm bệnh (nhiễm cấp tính). IgG giống như \"đội bảo vệ dài hạn\" xuất hiện muộn hơn và tồn tại nhiều năm như ký ức miễn dịch sau khi khỏi bệnh hoặc tiêm vắc-xin.",
    whyMatters: "Giúp phân biệt bệnh đang hoạt động cấp tính với tình trạng đã từng nhiễm trong quá khứ, tránh điều trị nhầm hoặc lo lắng quá mức.",
    relatedLink: { type: "lab", id: "lab-dengue-ns1", label: "Xét nghiệm NS1 & IgM/IgG Dengue" }
  },
  {
    id: "fna",
    term: "FNA",
    aliases: ["chọc hút tế bào kim nhỏ"],
    category: "Thủ thuật chẩn đoán",
    plainTitle: "FNA — Chọc hút tế bào bằng kim siêu nhỏ dưới hướng dẫn siêu âm",
    simpleExplain: "Bác sĩ dùng một chiếc kim rất mảnh (nhỏ cỡ kim lấy máu) chọc nhẹ vào nhân tuyến giáp hoặc hạch dưới màn hình siêu âm để lấy vài giọt tế bào soi dưới kính hiển vi. Thủ thuật diễn ra nhanh vài phút, rất ít đau và về nhà ngay.",
    whyMatters: "Là cách đáng tin cậy nhất để xác định nhân tuyến giáp là lành tính hay ác tính, giúp tránh những ca mổ tuyến giáp không cần thiết.",
    relatedLink: { type: "disease", id: "thyroid-nodule", label: "Nhân tuyến giáp lành tính" }
  },
  {
    id: "oct",
    term: "OCT",
    aliases: ["chụp OCT"],
    category: "Chẩn đoán hình ảnh",
    plainTitle: "OCT — Chụp cắt lớp vi mô từng lớp võng mạc đáy mắt",
    simpleExplain: "Giống như \"siêu âm bằng ánh sáng\" hoàn toàn không chạm vào mắt và không dùng tia X. Máy quét trong vài giây để tạo ảnh cắt lớp siêu nét của điểm vàng và dây thần kinh thị giác.",
    whyMatters: "Giúp phát hiện cực sớm bệnh tăng nhãn áp (Glaucoma), thoái hóa hoàng điểm tuổi già và biến chứng võng mạc do tiểu đường trước khi mất thị lực.",
    relatedLink: { type: "disease", id: "amd-macular", label: "Thoái hóa hoàng điểm tuổi già (AMD)" }
  },
  {
    id: "hla-b5801",
    term: "HLA-B*5801",
    aliases: ["HLA-B"],
    category: "Xét nghiệm gen",
    plainTitle: "HLA-B*5801 — Xét nghiệm gen phòng dị ứng nặng với thuốc Gout Allopurinol",
    simpleExplain: "Khoảng 6–8% người Việt Nam mang biến thể gen HLA-B*5801. Nếu người mang gen này uống thuốc hạ acid uric Allopurinol, họ có nguy cơ cao bị phản ứng dị ứng phồng rộp da toàn thân rất nguy hiểm (hội chứng Stevens-Johnson).",
    whyMatters: "Làm xét nghiệm gen này 1 lần duy nhất trước khi dùng Allopurinol giúp bác sĩ chọn thuốc hạ acid uric khác an toàn tuyệt đối cho bạn.",
    relatedLink: { type: "drug", id: "drug-gout-meds", label: "An toàn thuốc điều trị Gout" }
  },
  {
    id: "lvef",
    term: "LVEF",
    aliases: ["HFrEF", "HFpEF", "phân suất tống máu"],
    category: "Chỉ số tim mạch",
    plainTitle: "LVEF — Phần trăm lượng máu tim bơm ra trong mỗi nhịp đập",
    simpleExplain: "Đo trên siêu âm tim: quả tim khỏe mỗi nhịp co bóp sẽ tống khoảng 55–70% lượng máu chứa trong tâm thất trái ra nuôi cơ thể. Nếu LVEF tụt xuống ≤40% gọi là suy tim phân suất tống máu giảm (HFrEF); nếu tim bị cứng dù LVEF ≥50% gọi là HFpEF.",
    whyMatters: "Con số LVEF quyết định trực tiếp bộ thuốc trụ cột mà bác sĩ kê để giúp tim khỏe lại và giảm nguy cơ nhập viện.",
    relatedLink: { type: "disease", id: "heart-failure", label: "Suy tim mạn tính" }
  },
  {
    id: "hcv-rna",
    term: "HCV-RNA",
    aliases: ["HCV", "Anti-HCV"],
    category: "Xét nghiệm",
    plainTitle: "HCV / HCV-RNA — Xét nghiệm phát hiện và đo lượng virus Viêm gan C",
    simpleExplain: "Anti-HCV chỉ cho biết cơ thể từng tiếp xúc với virus Viêm gan C, còn HCV-RNA mới khẳng định chính xác virus có đang thực sự nhân lên trong máu hay không.",
    whyMatters: "Viêm gan C ngày nay có thể chữa khỏi hoàn toàn >95% bằng thuốc uống ngắn ngày (DAA) nếu được xác nhận sớm bằng HCV-RNA.",
    relatedLink: { type: "disease", id: "hepatitis-c", label: "Viêm gan C mạn tính" }
  },
  {
    id: "bnp",
    term: "NT-proBNP",
    aliases: ["BNP"],
    category: "Xét nghiệm",
    plainTitle: "BNP / NT-proBNP — Chỉ dấu máu báo hiệu cơ tim đang bị căng quá tải",
    simpleExplain: "Khi buồng tim bị ứ dịch và căng giãn do suy tim, chính tế bào cơ tim sẽ tiết ra chất BNP hoặc NT-proBNP vào máu như tín hiệu cầu cứu. Nếu chỉ số này bình thường, khả năng khó thở do suy tim cấp là rất thấp.",
    whyMatters: "Giúp bác sĩ phân biệt nhanh cơn khó thở do suy tim với khó thở do bệnh phổi và theo dõi hiệu quả điều trị suy tim.",
    relatedLink: { type: "disease", id: "heart-failure", label: "Suy tim mạn tính" }
  },
  {
    id: "fev1",
    term: "FEV1",
    aliases: ["PEF", "đo hô hấp ký"],
    category: "Xét nghiệm hô hấp",
    plainTitle: "FEV1 / PEF — Chỉ số đo độ thông thoáng của đường thở trong phổi",
    simpleExplain: "Khi bạn hít thật sâu rồi thổi mạnh hết sức vào ống đo hô hấp ký, FEV1 là lượng không khí bạn thổi ra được trong giây đầu tiên. Nếu đường thở bị co thắt hoặc tắc nghẽn do hen/COPD, con số này sẽ giảm rõ rệt.",
    whyMatters: "Là tiêu chuẩn vàng để chẩn đoán chính xác hen phế quản hay COPD và đánh giá xem bình xịt đang dùng có mở thông đường thở tốt không.",
    relatedLink: { type: "disease", id: "copd", label: "Bệnh phổi tắc nghẽn mạn tính (COPD)" }
  },
  {
    id: "abi",
    term: "ABI",
    aliases: ["chỉ số ABI"],
    category: "Xét nghiệm mạch máu",
    plainTitle: "ABI — Tỷ lệ huyết áp cổ chân chia cho huyết áp cánh tay",
    simpleExplain: "Bác sĩ đo huyết áp ở cả cánh tay lẫn cổ chân bằng đầu dò siêu âm nhỏ. Bình thường hai nơi gần bằng nhau (ABI 1,0–1,4); nếu ABI dưới 0,9 chứng tỏ động mạch xuống chân đang bị hẹp xơ vữa làm giảm máu nuôi chân.",
    whyMatters: "Giúp phát hiện sớm bệnh động mạch ngoại biên ở người hút thuốc lá hoặc tiểu đường hay bị đau bắp chân khi đi bộ.",
    relatedLink: { type: "disease", id: "coronary-artery-disease", label: "Bệnh mạch vành mạn" }
  },
  {
    id: "pcr",
    term: "PCR",
    aliases: ["RT-PCR", "xét nghiệm PCR"],
    category: "Xét nghiệm",
    plainTitle: "PCR — Kỹ thuật nhân bản vật liệu di truyền để tìm đúng mầm bệnh",
    simpleExplain: "Giống như một \"máy photocopy siêu nhạy\" phóng đại hàng triệu lần một đoạn gen siêu nhỏ của virus hay vi khuẩn trong mẫu dịch mũi, đờm hoặc máu, giúp nhận diện chính xác tác nhân gây bệnh ngay cả khi số lượng còn rất ít.",
    whyMatters: "PCR có độ chính xác vượt trội hơn test nhanh, rất hữu ích trong chẩn đoán cúm nặng, lao, HPV, viêm gan virus hay nhiễm trùng đặc thù."
  },
  {
    id: "curb65",
    term: "CURB-65",
    aliases: ["thang điểm CURB-65"],
    category: "Công cụ đánh giá",
    plainTitle: "CURB-65 — Thang điểm quyết định người viêm phổi điều trị tại nhà hay nhập viện",
    simpleExplain: "Chấm nhanh 5 yếu tố: lú lẫn (C), Ure máu cao (U), thở nhanh ≥30 lần/phút (R), huyết áp tụt (B) và tuổi ≥65. Điểm 0–1 thường an toàn điều trị ngoại trú; từ 2 điểm trở lên cần nhập viện theo dõi sát.",
    whyMatters: "Giúp nhận diện sớm ca viêm phổi có nguy cơ trở nặng để nhập viện kịp thời thay vì chủ quan uống thuốc tại nhà.",
    relatedLink: { type: "disease", id: "community-pneumonia", label: "Viêm phổi mắc phải cộng đồng" }
  },
  {
    id: "cha2ds2-vasc",
    term: "CHA2DS2-VASc",
    aliases: ["thang điểm CHA2DS2-VASc"],
    category: "Công cụ đánh giá",
    plainTitle: "CHA2DS2-VASc — Thang tính nguy cơ đột quỵ ở người bị Rung nhĩ",
    simpleExplain: "Cộng điểm từ các yếu tố như suy tim, tăng huyết áp, tuổi cao (≥65 hoặc ≥75), đái tháo đường, tiền sử đột quỵ và bệnh mạch máu. Điểm càng cao, nguy cơ hình thành cục máu đông từ tim bắn lên não càng lớn.",
    whyMatters: "Giúp bác sĩ quyết định chính xác khi nào người bệnh rung nhĩ bắt buộc phải uống thuốc chống đông dự phòng đột quỵ.",
    relatedLink: { type: "disease", id: "atrial-fibrillation", label: "Rung nhĩ" }
  },
  {
    id: "puqe",
    term: "PUQE",
    aliases: ["thang điểm PUQE"],
    category: "Công cụ đánh giá",
    plainTitle: "PUQE — Thang điểm đo mức độ nặng của cơn nôn nghén thai kỳ",
    simpleExplain: "Chấm điểm dựa trên 3 câu hỏi trong 24 giờ qua: số giờ buồn nôn, số lần nôn thực sự và số lần nôn khan. Tổng điểm giúp phân biệt ốm nghén nhẹ bình thường với nôn nghén nặng (Hyperemesis Gravidarum) cần truyền dịch.",
    whyMatters: "Giúp thai phụ nhận biết kịp thời khi nào cần nhập viện bù nước và Vitamin B1, tránh suy kiệt cho cả mẹ và bé.",
    relatedLink: { type: "disease", id: "hyperemesis-gravidarum", label: "Nôn nghén nặng thai kỳ" }
  },
  {
    id: "mchat-ados",
    term: "M-CHAT",
    aliases: ["M-CHAT-R/F", "ADOS-2"],
    category: "Sàng lọc nhi khoa",
    plainTitle: "M-CHAT & ADOS-2 — Bộ công cụ sàng lọc và chẩn đoán sớm tự kỷ ở trẻ",
    simpleExplain: "M-CHAT là bảng 20 câu hỏi đơn giản cha mẹ có thể tự trả lời cho bé 16–30 tháng tuổi (như bé có nhìn theo tay chỉ, có quay lại khi gọi tên không). ADOS-2 là bài đánh giá quan sát chuyên sâu do chuyên gia thực hiện để chẩn đoán xác định.",
    whyMatters: "Can thiệp sớm trong \"giai đoạn vàng\" trước 3 tuổi giúp trẻ cải thiện vượt bậc kỹ năng giao tiếp và hòa nhập.",
    relatedLink: { type: "disease", id: "autism-spectrum-disorder", label: "Rối loạn phổ tự kỷ ở trẻ em" }
  },
  {
    id: "amsler",
    term: "Amsler",
    aliases: ["lưới Amsler", "bảng Amsler"],
    category: "Tự theo dõi mắt",
    plainTitle: "Lưới Amsler — Tờ giấy kẻ ô vuông tự kiểm tra điểm vàng mắt tại nhà",
    simpleExplain: "Chỉ là một hình vuông kẻ nhiều đường thẳng cắt nhau có chấm đen ở giữa. Khi che từng mắt nhìn vào chấm đen, nếu thấy đường thẳng bị cong méo, gợn sóng hoặc mất một mảng mờ, đó là dấu hiệu võng mạc trung tâm đang bị tổn thương.",
    whyMatters: "Người trên 55 tuổi hoặc có thoái hóa hoàng điểm nên nhìn lưới Amsler mỗi tuần để phát hiện sớm thể ướt cần tiêm thuốc cứu thị lực.",
    relatedLink: { type: "disease", id: "amd-macular", label: "Thoái hóa hoàng điểm tuổi già (AMD)" }
  },
  {
    id: "hpv-pap",
    term: "HPV",
    aliases: ["hrHPV", "Pap smear", "Pap"],
    category: "Tầm soát ung thư",
    plainTitle: "HPV & Pap — Virus gây ung thư cổ tử cung và bộ xét nghiệm tầm soát",
    simpleExplain: "HPV (đặc biệt nhóm nguy cơ cao hrHPV) là virus lây qua đường tình dục gây ra gần như toàn bộ ca ung thư cổ tử cung. Xét nghiệm Pap soi tìm tế bào bất thường, còn test hrHPV tìm trực tiếp virus trước cả khi tế bào kịp biến đổi.",
    whyMatters: "Tiêm vắc-xin HPV kết hợp tầm soát định kỳ bằng Pap/hrHPV giúp phòng ngừa trên 90% nguy cơ ung thư cổ tử cung.",
    relatedLink: { type: "disease", id: "cervical-cancer", label: "Ung thư cổ tử cung" }
  },
  {
    id: "rsv",
    term: "RSV",
    aliases: ["virus hợp bào hô hấp"],
    category: "Bệnh lý hô hấp",
    plainTitle: "RSV — Virus hợp bào hô hấp rất dễ gây khò khè nặng ở trẻ nhỏ",
    simpleExplain: "Ở người lớn RSV thường chỉ giống cảm lạnh nhẹ, nhưng ở trẻ dưới 2 tuổi (nhất là dưới 6 tháng), virus này làm sưng phù và tăng đờm ở các nhánh phế quản siêu nhỏ, khiến bé thở nhanh, rút lõm lồng ngực và bỏ bú.",
    whyMatters: "Cha mẹ cần theo dõi sát nhịp thở và độ rút lõm ngực của bé, không tự ý dùng kháng sinh hay thuốc ho vì RSV là virus.",
    relatedLink: { type: "disease", id: "bronchiolitis-rsv", label: "Viêm tiểu phế quản cấp (RSV)" }
  },
  {
    id: "amd",
    term: "AMD",
    aliases: ["thoái hóa hoàng điểm"],
    category: "Bệnh lý mắt",
    plainTitle: "AMD — Thoái hóa hoàng điểm tuổi già làm mờ vùng nhìn trung tâm",
    simpleExplain: "Hoàng điểm là vùng nhỏ ở đáy mắt giúp bạn đọc chữ và nhận diện khuôn mặt. Khi lớn tuổi, vùng này bị lão hóa (thể khô) hoặc mọc mạch máu bất thường rỉ dịch (thể ướt), khiến trung tâm tầm nhìn bị méo hình hoặc có đốm mờ tối.",
    whyMatters: "Bỏ thuốc lá, ăn nhiều rau xanh đậm và khám mắt định kỳ giúp làm chậm mất thị lực và phát hiện sớm thể ướt có thuốc điều trị.",
    relatedLink: { type: "disease", id: "amd-macular", label: "Thoái hóa hoàng điểm tuổi già (AMD)" }
  },
  {
    id: "gdm",
    term: "GDM",
    aliases: ["đái tháo đường thai kỳ"],
    category: "Thai kỳ",
    plainTitle: "GDM — Đái tháo đường xuất hiện lần đầu trong khi mang thai",
    simpleExplain: "Hormone từ bánh nhau đôi khi làm cơ thể mẹ khó sử dụng insulin hơn, khiến đường huyết tăng cao từ giữa thai kỳ. Phần lớn sản phụ chỉ cần điều chỉnh chế độ ăn và đi bộ nhẹ sau ăn là kiểm soát tốt đường huyết.",
    whyMatters: "Kiểm soát tốt GDM giúp tránh biến chứng thai to, sinh khó, hạ đường huyết sơ sinh và giảm nguy cơ tiểu đường type 2 cho mẹ sau này.",
    relatedLink: { type: "disease", id: "gestational-diabetes", label: "Đái tháo đường thai kỳ (GDM)" }
  },
  {
    id: "adhd",
    term: "ADHD",
    aliases: ["tăng động giảm chú ý"],
    category: "Sức khỏe tâm thần",
    plainTitle: "ADHD — Rối loạn phát triển thần kinh ảnh hưởng khả năng tập trung và kiềm chế",
    simpleExplain: "Không phải do trẻ \"hư\" hay cha mẹ dạy kém, mà do vùng não điều hành sự tập trung và kiểm soát xung động hoạt động khác biệt. Trẻ dễ mất tập trung, hay quên, bồn chồn hoặc hành động bột phát ở cả nhà lẫn trường.",
    whyMatters: "Chẩn đoán đúng và phối hợp liệu pháp hành vi cùng hỗ trợ học đường giúp trẻ phát huy tối đa năng lực và sự tự tin.",
    relatedLink: { type: "disease", id: "child-adhd", label: "Rối loạn Tăng động Giảm chú ý (ADHD)" }
  },
  {
    id: "asd",
    term: "ASD",
    aliases: ["rối loạn phổ tự kỷ"],
    category: "Nhi khoa",
    plainTitle: "ASD — Rối loạn phổ tự kỷ ảnh hưởng giao tiếp xã hội và hành vi lặp lại",
    simpleExplain: "Gọi là \"phổ\" vì mỗi trẻ có mức độ rất khác nhau: có trẻ chậm nói, ít giao tiếp mắt, thích chơi một mình theo quy tắc cứng nhắc; có trẻ nói tốt nhưng khó hiểu cảm xúc người khác. Vắc-xin hoàn toàn KHÔNG gây tự kỷ.",
    whyMatters: "Phát hiện sớm từ 18–24 tháng tuổi giúp can thiệp ngôn ngữ và kỹ năng xã hội hiệu quả nhất.",
    relatedLink: { type: "disease", id: "autism-spectrum-disorder", label: "Rối loạn phổ tự kỷ ở trẻ em" }
  },
  {
    id: "tia",
    term: "TIA",
    aliases: ["cơn thiếu máu não thoáng qua"],
    category: "Cấp cứu thần kinh",
    plainTitle: "TIA — \"Cơn đột quỵ cảnh báo\" tự hết nhanh nhưng cực kỳ nguy hiểm",
    simpleExplain: "Giống như một cục máu đông nhỏ tạm thời chặn mạch máu não gây méo miệng, yếu tay hoặc nói ngọng trong vài phút rồi tự tan ra và người bệnh hồi phục hoàn toàn. Dù đã hết triệu chứng, nguy cơ xảy ra đột quỵ thật sự trong 48 giờ tới rất cao.",
    whyMatters: "Tuyệt đối không chủ quan nằm nghỉ ở nhà khi triệu chứng tự hết — phải đi cấp cứu ngay trong ngày để chặn cơn đột quỵ lớn.",
    relatedLink: { type: "disease", id: "stroke-tia", label: "Đột quỵ não & Cơn TIA" }
  },
  {
    id: "hcc",
    term: "HCC",
    aliases: ["ung thư biểu mô tế bào gan"],
    category: "Ung thư",
    plainTitle: "HCC — Ung thư gan nguyên phát phổ biến nhất tại Việt Nam",
    simpleExplain: "Là khối u ác tính xuất phát trực tiếp từ tế bào gan, thường hình thành trên nền gan bị tổn thương kéo dài do viêm gan B, viêm gan C, uống nhiều rượu bia hoặc gan nhiễm mỡ tiến triển xơ gan.",
    whyMatters: "Siêu âm bụng kết hợp xét nghiệm AFP mỗi 6 tháng ở nhóm nguy cơ giúp phát hiện HCC khi u còn nhỏ và có cơ hội chữa khỏi cao.",
    relatedLink: { type: "disease", id: "liver-cancer", label: "Ung thư gan nguyên phát (HCC)" }
  },
  {
    id: "ev71",
    term: "EV71",
    aliases: ["Enterovirus 71"],
    category: "Bệnh truyền nhiễm",
    plainTitle: "EV71 — Chủng virus gây bệnh Tay chân miệng dễ chuyển biến nặng",
    simpleExplain: "Phần lớn ca tay chân miệng do Coxsackie thường nhẹ và tự khỏi, nhưng chủng EV71 có thể tấn công hệ thần kinh trung ương gây giật mình chới với, sốt cao khó hạ, run chi hoặc biến chứng tim phổi rất nhanh.",
    whyMatters: "Cha mẹ cần đếm số lần trẻ giật mình lúc thiu thiu ngủ và đưa viện ngay nếu trẻ giật mình ≥2 lần trong 30 phút hoặc sốt >39°C kéo dài.",
    relatedLink: { type: "disease", id: "hand-foot-mouth", label: "Bệnh Tay chân miệng (Trẻ em)" }
  },
  {
    id: "sarcopenia",
    term: "Sarcopenia",
    aliases: ["suy giảm khối cơ"],
    category: "Lão khoa",
    plainTitle: "Sarcopenia — Mất dần khối cơ và sức mạnh cơ bắp theo tuổi tác",
    simpleExplain: "Sau tuổi 50, nếu ít vận động và ăn thiếu đạm, cơ bắp sẽ teo dần giống như ngôi nhà bị yếu phần cột chống, khiến người lớn tuổi đứng lên khỏi ghế khó khăn, đi chậm, yếu sức nắm tay và rất dễ té ngã.",
    whyMatters: "Tập kháng lực nhẹ 2–3 buổi/tuần kết hợp ăn đủ chất đạm giúp làm chậm và đảo ngược Sarcopenia ở mọi độ tuổi.",
    relatedLink: { type: "disease", id: "frailty-sarcopenia-falls", label: "Suy giảm khối cơ & Phòng té ngã" }
  },
  {
    id: "polypharmacy",
    term: "Polypharmacy",
    aliases: ["đa thuốc", "khử kê đơn"],
    category: "An toàn dùng thuốc",
    plainTitle: "Polypharmacy — Dùng đồng thời từ 5 loại thuốc trở lên mỗi ngày",
    simpleExplain: "Người cao tuổi khám nhiều chuyên khoa dễ tích tụ 6–10 loại thuốc và thực phẩm chức năng mỗi ngày, dẫn tới trùng hoạt chất, tương tác thuốc và tăng nguy cơ chóng mặt té ngã. \"Khử kê đơn\" là việc bác sĩ chủ động rà soát và bỏ bớt thuốc không còn cần thiết.",
    whyMatters: "Mang toàn bộ \"túi thuốc đang uống\" (kể cả thuốc bổ) đi khám giúp bác sĩ cắt gọn đơn thuốc an toàn hơn.",
    relatedLink: { type: "disease", id: "geriatric-polypharmacy", label: "Dùng đa thuốc & Khử kê đơn an toàn" }
  },
  {
    id: "insulin-resistance",
    term: "kháng insulin",
    aliases: ["đề kháng insulin"],
    category: "Chuyển hóa",
    plainTitle: "Kháng insulin — Tế bào \"lì\" với chìa khóa mở cửa đưa đường vào",
    simpleExplain: "Hãy hình dung Insulin như chiếc chìa khóa mở cửa tế bào cho đường đi vào tạo năng lượng. Khi bị mỡ bụng nhiều và ít vận động, ổ khóa bị \"rỉ sét\" nên tuyến tụy phải gồng mình sản xuất gấp đôi insulin, lâu ngày kiệt sức dẫn tới tiểu đường type 2.",
    whyMatters: "Giảm vòng eo, đi bộ sau ăn và tập cơ giúp \"bôi trơn lại ổ khóa\" insulin rất hiệu quả ngay từ giai đoạn sớm.",
    relatedLink: { type: "disease", id: "t2dm", label: "Đái tháo đường type 2" }
  },
  {
    id: "atherosclerosis",
    term: "xơ vữa động mạch",
    aliases: ["mảng xơ vữa"],
    category: "Tim mạch",
    plainTitle: "Xơ vữa động mạch — Mảng mỡ bám cứng làm hẹp dần lòng mạch máu",
    simpleExplain: "Giống như đường ống nước lâu ngày đóng cặn vôi dày lên khiến dòng nước chảy yếu đi. Khi mảng mỡ trong mạch máu tim hoặc não bất ngờ nứt vỡ, cục máu đông hình thành tức thì gây nhồi máu cơ tim hoặc đột quỵ.",
    whyMatters: "Kiểm soát huyết áp, hạ mỡ xấu LDL-C, bỏ thuốc lá và kiểm soát đường huyết giúp chặn mảng xơ vữa lớn thêm.",
    relatedLink: { type: "disease", id: "coronary-artery-disease", label: "Bệnh mạch vành mạn" }
  },
  {
    id: "orthostatic-hypotension",
    term: "tụt huyết áp tư thế",
    aliases: ["hạ huyết áp tư thế"],
    category: "Tim mạch",
    plainTitle: "Tụt huyết áp tư thế — Choáng váng tối sầm mắt khi đột ngột đứng dậy",
    simpleExplain: "Khi bạn bật dậy quá nhanh từ tư thế nằm hoặc ngồi, trọng lực kéo máu dồn xuống chân nhanh hơn tốc độ mạch máu kịp co lại, làm não thoáng thiếu máu vài giây gây hoa mắt, chao đảo.",
    whyMatters: "Người lớn tuổi đang uống thuốc huyết áp hoặc lợi tiểu nên ngồi thõng chân 1–2 phút trước khi đứng dậy để tránh té ngã gãy xương.",
    relatedLink: { type: "tip", id: "first-aid-syncope", label: "Sơ cứu Ngất xỉu & Tụt huyết áp tư thế" }
  },
  {
    id: "anaphylaxis",
    term: "sốc phản vệ",
    aliases: ["phản vệ"],
    category: "Cấp cứu khẩn cấp",
    plainTitle: "Sốc phản vệ — Phản ứng dị ứng toàn thân diễn tiến nguy kịch trong vài phút",
    simpleExplain: "Là tình trạng hệ miễn dịch phản ứng quá dữ dội với thức ăn, thuốc hoặc nọc ong, gây nổi mề đay nhanh kèm sưng môi lưỡi, khò khè khó thở, đau bụng nôn hoặc tụt huyết áp choáng váng.",
    whyMatters: "Đây là cấp cứu đe dọa tính mạng tức thì — phải gọi 115 ngay và tiêm Adrenaline (Epinephrine) càng sớm càng tốt.",
    relatedLink: { type: "tip", id: "first-aid-anaphylaxis", label: "Nhận diện & Xử trí Sốc phản vệ" }
  },
  {
    id: "preeclampsia-term",
    term: "tiền sản giật",
    aliases: ["Tiền sản giật"],
    category: "Thai kỳ",
    plainTitle: "Tiền sản giật — Biến chứng tăng huyết áp nguy hiểm sau tuần thai 20",
    simpleExplain: "Xảy ra khi mạch máu bánh nhau hoạt động bất thường khiến huyết áp mẹ tăng cao (≥140/90 mmHg) kèm rò đạm qua nước tiểu hoặc ảnh hưởng gan, thận, tiểu cầu. Có thể gây đau đầu dữ dội, nhìn mờ, đau thượng vị.",
    whyMatters: "Khám thai đều để đo huyết áp và thử nước tiểu giúp phát hiện sớm; nếu có dấu hiệu cảnh báo phải đi viện sản ngay lập tức.",
    relatedLink: { type: "disease", id: "preeclampsia", label: "Tăng huyết áp thai kỳ & Tiền sản giật" }
  },
  {
    id: "polyp",
    term: "polyp",
    aliases: ["Polyp"],
    category: "Tiêu hóa & Tầm soát",
    plainTitle: "Polyp — Khối mô nhỏ lồi lên trên lớp niêm mạc bên trong cơ thể",
    simpleExplain: "Hãy hình dung polyp giống như một \"mụn thịt nhỏ\" mọc trên vách ruột già, túi mật hoặc dạ dày. Phần lớn polyp ban đầu là lành tính, nhưng một số loại polyp tuyến ở đại tràng có thể âm thầm biến đổi thành ung thư sau 5–10 năm.",
    whyMatters: "Nội soi phát hiện và cắt bỏ sớm polyp đại tràng là cách hiệu quả nhất để chặn ung thư đại trực tràng ngay từ trứng nước.",
    relatedLink: { type: "disease", id: "colorectal-cancer", label: "Ung thư đại trực tràng" }
  },
  {
    id: "kcl",
    term: "KCl",
    aliases: ["Kali Clorua", "muối Kali"],
    category: "Dinh dưỡng & An toàn",
    plainTitle: "KCl — Muối thay thế chứa Kali (cần thận trọng với người bệnh thận)",
    simpleExplain: "Một số loại muối ăn kiêng giảm natri thay một phần muối thường (NaCl) bằng Kali Clorua (KCl). Loại này có lợi cho người tăng huyết áp có thận khỏe, nhưng lại có thể làm Kali máu tăng vọt gây rối loạn nhịp tim ở người suy thận.",
    whyMatters: "Người bị bệnh thận mạn hoặc đang uống thuốc nhóm ACEi, ARB, MRA tuyệt đối không tự dùng muối KCl khi chưa hỏi bác sĩ.",
    relatedLink: { type: "tip", id: "diet-ckd-stages", label: "Chế độ ăn Bệnh thận mạn (CKD)" }
  },
  {
    id: "areds2",
    term: "AREDS2",
    aliases: ["công thức AREDS2"],
    category: "Dinh dưỡng mắt",
    plainTitle: "AREDS2 — Công thức vi chất đã chứng minh làm chậm thoái hóa điểm vàng",
    simpleExplain: "Là tổ hợp liều chuẩn gồm Lutein, Zeaxanthin, Vitamin C, Vitamin E, Kẽm và Đồng (không chứa Beta-carotene để an toàn cho người từng hút thuốc). Lưu ý: công thức này dành cho người đã có AMD giai đoạn trung bình trở lên, không dùng bừa bãi để phòng bệnh ở mắt khỏe.",
    whyMatters: "Giúp giảm khoảng 25% nguy cơ tiến triển nặng ở người thoái hóa hoàng điểm trung bình khi dùng đúng chỉ định bác sĩ mắt.",
    relatedLink: { type: "nutrient", id: "lutein-zeaxanthin", label: "Lutein & Zeaxanthin" }
  },
  {
    id: "ptu",
    term: "PTU",
    aliases: ["Propylthiouracil"],
    category: "Nhóm thuốc",
    plainTitle: "PTU — Thuốc kháng giáp ưu tiên dùng trong 3 tháng đầu thai kỳ",
    simpleExplain: "Giúp hãm bớt tuyến giáp hoạt động quá mức ở phụ nữ mang thai bị cường giáp/Basedow. Bác sĩ thường ưu tiên PTU trong quý 1 thai kỳ vì ít ảnh hưởng hình thái thai nhi hơn Methimazole, sau đó cân nhắc chuyển thuốc ở quý 2 để bảo vệ gan mẹ.",
    whyMatters: "Thai phụ bị cường giáp cần tái khám nội tiết đều và báo ngay cho bác sĩ nếu thấy sốt cao, đau họng hoặc vàng da khi dùng thuốc.",
    relatedLink: { type: "drug", id: "drug-antithyroid", label: "An toàn thuốc kháng giáp" }
  },
  {
    id: "fodmap",
    term: "FODMAP",
    aliases: ["Low-FODMAP"],
    category: "Dinh dưỡng",
    plainTitle: "FODMAP — Nhóm đường ngắn dễ lên men sinh hơi trong đường ruột",
    simpleExplain: "Có nhiều trong hành tỏi, sữa bò tươi, táo, lê, mật ong, một số loại đậu và lúa mì. Ở người hội chứng ruột kích thích (IBS), ruột non hấp thu kém nhóm đường này nên vi khuẩn đại tràng lên men mạnh gây chướng bụng, đầy hơi và tiêu chảy.",
    whyMatters: "Ăn giảm FODMAP ngắn hạn (2–6 tuần) rồi thử lại từng nhóm giúp bạn tìm chính xác món ăn nào khiến bụng mình khó chịu.",
    relatedLink: { type: "disease", id: "ibs", label: "Hội chứng ruột kích thích (IBS)" }
  },
  {
    id: "daa",
    term: "DAA",
    aliases: ["thuốc DAA"],
    category: "Nhóm thuốc",
    plainTitle: "DAA — Thuốc uống thế hệ mới chữa khỏi hoàn toàn Viêm gan C",
    simpleExplain: "Viết tắt của thuốc kháng virus tác động trực tiếp. Khác với thuốc tiêm cũ nhiều tác dụng phụ, phác đồ DAA chỉ cần uống viên mỗi ngày trong 8–12 tuần, rất êm dịu và đạt tỷ lệ sạch virus trên 95%.",
    whyMatters: "Người có Anti-HCV dương tính nên đi xét nghiệm HCV-RNA sớm để điều trị dứt điểm bằng DAA trước khi gan bị xơ hóa.",
    relatedLink: { type: "disease", id: "hepatitis-c", label: "Viêm gan C mạn tính" }
  },
  {
    id: "mht",
    term: "MHT",
    aliases: ["liệu pháp hormone mãn kinh"],
    category: "Điều trị nội tiết",
    plainTitle: "MHT — Liệu pháp bổ sung hormone giảm triệu chứng tiền mãn kinh, mãn kinh",
    simpleExplain: "Bổ sung lượng nhỏ Estrogen (kèm Progestogen nếu còn tử cung) để làm dịu các cơn bốc hỏa nặng, vã mồ hôi đêm, khô hạn và bảo vệ mật độ xương. Hiệu quả và an toàn nhất khi khởi đầu trước tuổi 60 hoặc trong vòng 10 năm sau mãn kinh.",
    whyMatters: "Cần được bác sĩ sản phụ khoa khám sàng lọc vú và yếu tố đông máu trước khi dùng, không tự ý mua thuốc nội tiết trôi nổi.",
    relatedLink: { type: "disease", id: "menopause", label: "Tiền mãn kinh & Mãn kinh" }
  },
  {
    id: "rig-pep",
    term: "PEP",
    aliases: ["RIG", "huyết thanh kháng dại"],
    category: "Cấp cứu phòng bệnh",
    plainTitle: "PEP & RIG — Phác đồ tiêm phòng sau phơi nhiễm và Huyết thanh kháng dại",
    simpleExplain: "PEP là quy trình xử trí khẩn cấp ngay sau khi bị chó, mèo cào cắn (rửa vết thương xà phòng 15 phút + tiêm vắc-xin dại). Với vết cắn sâu, chảy máu nhiều hoặc gần đầu mặt cổ, cần tiêm thêm huyết thanh kháng dại (RIG) để bảo vệ tức thì trong lúc chờ vắc-xin tạo miễn dịch.",
    whyMatters: "Bệnh Dại khi đã lên cơn gần như tử vong 100%, nhưng có thể phòng tránh hoàn toàn nếu thực hiện PEP đúng và đủ ngay từ giờ đầu.",
    relatedLink: { type: "disease", id: "rabies-pep", label: "Bệnh Dại & Dự phòng PEP" }
  },
  {
    id: "cpap",
    term: "CPAP",
    aliases: ["máy thở CPAP"],
    category: "Thiết bị điều trị",
    plainTitle: "CPAP — Máy thổi luồng khí nhẹ giữ thông đường thở khi ngủ",
    simpleExplain: "Khi ngủ, người bệnh đeo một chiếc mặt nạ mũi nhỏ nối với máy êm ái thổi luồng khí áp lực nhẹ liên tục, giống như \"chiếc nẹp bằng không khí\" ngăn thành họng sụp xuống gây ngáy và ngưng thở.",
    whyMatters: "Là phương pháp điều trị hiệu quả nhất cho ngưng thở khi ngủ (OSA) mức độ vừa–nặng, giúp ngủ sâu, hết buồn ngủ ban ngày và giảm huyết áp.",
    relatedLink: { type: "disease", id: "osa", label: "Ngưng thở khi ngủ do tắc nghẽn (OSA)" }
  },
  {
    id: "tdf-taf",
    term: "TDF",
    aliases: ["TAF", "TDF/TAF"],
    category: "Nhóm thuốc",
    plainTitle: "TDF / TAF — Hai dạng thuốc Tenofovir kháng virus Viêm gan B hàng đầu",
    simpleExplain: "Cả hai đều có tác dụng khóa chặt virus Viêm gan B không cho nhân lên và rất ít bị kháng thuốc. TAF là phiên bản cải tiến có liều thấp hơn nên thân thiện hơn với thận và mật độ xương ở người lớn tuổi hoặc có bệnh thận.",
    whyMatters: "Người đang uống TDF/TAF phải uống đều mỗi ngày, tuyệt đối không tự ý ngưng thuốc đột ngột vì dễ gây bùng phát viêm gan cấp nguy hiểm.",
    relatedLink: { type: "drug", id: "drug-hbv-antivirals", label: "Thuốc kháng virus Viêm gan B" }
  },
  {
    id: "arni",
    term: "ARNI",
    aliases: ["Sacubitril/Valsartan"],
    category: "Nhóm thuốc",
    plainTitle: "ARNI — Thuốc tim mạch thế hệ mới trụ cột trong điều trị Suy tim",
    simpleExplain: "Là thuốc phối hợp 2 trong 1 giúp mạch máu giãn nở tốt hơn, thải bớt muối thừa và bảo vệ cơ tim mạnh hơn so với thuốc hạ áp truyền thống. Không bao giờ dùng chung ARNI với nhóm ACEi (phải ngưng ACEi ít nhất 36 giờ trước khi đổi sang ARNI).",
    whyMatters: "Giúp cải thiện rõ rệt triệu chứng khó thở, giảm nguy cơ nhập viện và kéo dài tuổi thọ ở người suy tim phân suất tống máu giảm.",
    relatedLink: { type: "disease", id: "heart-failure", label: "Suy tim mạn tính" }
  },
  {
    id: "epley",
    term: "Epley",
    aliases: ["nghiệm pháp Epley"],
    category: "Vật lý trị liệu",
    plainTitle: "Nghiệm pháp Epley — Chuỗi xoay đầu đơn giản chữa chóng mặt tư thế BPPV",
    simpleExplain: "Gồm 4 tư thế xoay đầu và nằm nghiêng chậm rãi theo trình tự, giống như \"nghiêng chiếc hộp mê cung\" để đưa các hạt tinh thể tai trong bị lạc chỗ quay về đúng vị trí cũ.",
    whyMatters: "Có thể làm hết hẳn cơn chóng mặt quay cuồng chỉ sau 1–2 lần thực hiện đúng kỹ thuật, không cần uống thuốc tiền đình kéo dài.",
    relatedLink: { type: "disease", id: "bppv-vertigo", label: "Chóng mặt tư thế kịch phát (BPPV)" }
  },
  {
    id: "heimlich",
    term: "Heimlich",
    aliases: ["thủ thuật Heimlich"],
    category: "Sơ cứu khẩn cấp",
    plainTitle: "Thủ thuật Heimlich — Ép bụng đẩy dị vật đang bít tắc đường thở",
    simpleExplain: "Người sơ cứu đứng sau lưng nạn nhân (người lớn hoặc trẻ trên 1 tuổi đang tỉnh nhưng không ho, không nói được), đặt nắm tay ngay trên rốn và giật mạnh vào trong–lên trên để tạo luồng khí tống thức ăn văng ra ngoài. Trẻ dưới 1 tuổi KHÔNG làm Heimlich mà dùng vỗ lưng–ấn ngực.",
    whyMatters: "Biết đúng thao tác Heimlich giúp cứu sống người bị hóc thức ăn chỉ trong vài chục giây trước khi bị ngạt thở.",
    relatedLink: { type: "tip", id: "first-aid-choking", label: "Sơ cứu Hóc dị vật đường thở" }
  },
  {
    id: "peace-love",
    term: "PEACE & LOVE",
    aliases: ["PEACE and LOVE"],
    category: "Sơ cứu chấn thương",
    plainTitle: "PEACE & LOVE — Nguyên tắc mới phục hồi bong gân, chấn thương mô mềm",
    simpleExplain: "Thay thế nguyên tắc RICE cũ: những ngày đầu bảo vệ vùng đau, kê cao, băng ép nhẹ và tránh lạm dụng thuốc kháng viêm quá sớm (PEACE); sau đó vận động nhẹ tăng dần, lạc quan và tập phục hồi tuần hoàn (LOVE) để dây chằng lành chắc hơn.",
    whyMatters: "Giúp cổ chân hoặc khớp bị bong gân hồi phục nhanh hơn và ít bị lỏng khớp tái phát về sau.",
    relatedLink: { type: "tip", id: "first-aid-sprain-fracture", label: "Sơ cứu Bong gân, Trật khớp & Gãy xương" }
  },
  {
    id: "epa-dha",
    term: "EPA",
    aliases: ["DHA", "EPA & DHA"],
    category: "Dinh dưỡng",
    plainTitle: "EPA & DHA — Hai acid béo Omega-3 thiết yếu từ cá béo biển sâu",
    simpleExplain: "EPA hỗ trợ giảm viêm và hạ mỡ máu Triglyceride, còn DHA là nguyên liệu quan trọng cấu tạo nên võng mạc mắt và tế bào não. Cơ thể chuyển đổi rất ít từ Omega-3 thực vật (ALA), nên ăn cá béo 2 bữa/tuần là nguồn tốt nhất.",
    whyMatters: "Khi mua dầu cá, hãy cộng riêng hàm lượng EPA + DHA ở mặt sau lọ thay vì chỉ nhìn con số tổng \"1000 mg dầu cá\" ở mặt trước.",
    relatedLink: { type: "nutrient", id: "omega3", label: "Omega-3 (EPA & DHA)" }
  },
  {
    id: "coq10",
    term: "CoQ10",
    aliases: ["Coenzyme Q10"],
    category: "Dinh dưỡng",
    plainTitle: "CoQ10 — Chất đồng hành giúp tế bào tạo năng lượng, nhất là cơ tim",
    simpleExplain: "CoQ10 tồn tại tự nhiên trong \"nhà máy điện\" của mọi tế bào, tập trung nhiều nhất ở tim và cơ bắp. Nồng độ CoQ10 có xu hướng giảm dần theo tuổi hoặc khi dùng một số thuốc hạ mỡ máu Statin.",
    whyMatters: "Có bằng chứng hỗ trợ nhất định trong dự phòng đau nửa đầu hoặc suy tim phối hợp, nhưng cần lưu ý tương tác với thuốc chống đông Warfarin.",
    relatedLink: { type: "nutrient", id: "coq10", label: "Chi tiết Coenzyme Q10 (CoQ10)" }
  },
  {
    id: "pm25",
    term: "PM2.5",
    aliases: ["bụi mịn PM2.5"],
    category: "Sức khỏe môi trường",
    plainTitle: "PM2.5 — Hạt bụi siêu mịn nhỏ hơn 1/30 sợi tóc lọt sâu vào phổi và máu",
    simpleExplain: "Vì kích thước siêu nhỏ (≤2,5 micromet), bụi PM2.5 dễ dàng vượt qua hàng rào lông mũi để đi thẳng xuống tận phế nang phổi và thấm vào mạch máu, gây viêm đường thở, kích phát cơn hen và tăng nguy cơ tim mạch.",
    whyMatters: "Những ngày chỉ số chất lượng không khí xấu (AQI cao), nên đóng cửa sổ, dùng khẩu trang lọc bụi mịn chuẩn N95/KF94 khi ra đường và hạn chế tập ngoài trời."
  },
  {
    id: "byt",
    term: "BYT",
    aliases: ["TT-BYT", "QĐ-BYT"],
    category: "Cơ quan y tế",
    plainTitle: "BYT / TT-BYT — Bộ Y tế Việt Nam và các Thông tư, Quyết định chuyên môn",
    simpleExplain: "Là cơ quan quản lý nhà nước cao nhất về y tế tại Việt Nam, ban hành các phác đồ chẩn đoán – điều trị chuẩn quốc gia (QĐ-BYT) và danh mục vắc-xin, tiêm chủng bắt buộc (TT-BYT).",
    whyMatters: "Các hướng dẫn của Bộ Y tế bảo đảm phác đồ phù hợp dịch tễ tại Việt Nam như sốt xuất huyết, tay chân miệng, viêm gan B và lịch tiêm chủng."
  },
  {
    id: "tcmr",
    term: "TCMR",
    aliases: ["Tiêm chủng mở rộng"],
    category: "Tiêm chủng",
    plainTitle: "TCMR — Chương trình Tiêm chủng Mở rộng miễn phí của Việt Nam",
    simpleExplain: "Là chương trình y tế công cộng cung cấp miễn phí các loại vắc-xin thiết yếu nhất cho trẻ em và phụ nữ mang thai tại trạm y tế phường/xã (như Lao, Viêm gan B, 5 trong 1, Bại liệt, Sởi–Rubella, Viêm não Nhật Bản, Uốn ván).",
    whyMatters: "Tiêm đúng và đủ lịch TCMR là lá chắn hiệu quả, tiết kiệm nhất để bảo vệ trẻ khỏi các bệnh truyền nhiễm nguy hiểm.",
    relatedLink: { type: "tip", id: "high-risk-vaccination-screening", label: "Lịch Tiêm chủng & Tầm soát tại VN" }
  },
  {
    id: "acr-eular",
    term: "ACR",
    aliases: ["EULAR"],
    category: "Hướng dẫn lâm sàng",
    plainTitle: "ACR & EULAR — Hai hiệp hội Thấp khớp học hàng đầu Mỹ và châu Âu",
    simpleExplain: "Chuyên ban hành các hướng dẫn chuẩn toàn cầu về bệnh Gout, thoái hóa khớp, viêm khớp dạng thấp và các bệnh tự miễn xương khớp.",
    whyMatters: "Giúp người bệnh xương khớp biết rõ mục tiêu hạ acid uric (Gout) và phương pháp điều trị thực chứng thay vì uống thuốc gia truyền trộn corticoid.",
    relatedLink: { type: "disease", id: "gout", label: "Bệnh Gout (Gút)" }
  },
  {
    id: "ags-beers",
    term: "Beers Criteria",
    aliases: ["AGS", "Beers"],
    category: "Hướng dẫn lão khoa",
    plainTitle: "AGS Beers Criteria — Danh mục thuốc người từ 65 tuổi cần tránh hoặc thận trọng",
    simpleExplain: "Do Hội Lão khoa Hoa Kỳ (AGS) cập nhật định kỳ, liệt kê những thuốc dễ gây lú lẫn, buồn ngủ ban ngày, té ngã, xuất huyết tiêu hóa hoặc hại thận ở người cao tuổi (như thuốc ngủ nhóm Benzodiazepine, thuốc kháng dị ứng thế hệ 1 gây buồn ngủ, NSAIDs kéo dài).",
    whyMatters: "Giúp gia đình và bác sĩ rà soát đơn thuốc của ông bà để thay thế bằng lựa chọn an toàn hơn.",
    relatedLink: { type: "disease", id: "geriatric-polypharmacy", label: "Dùng đa thuốc & Khử kê đơn an toàn" }
  },
  {
    id: "aao",
    term: "AAO",
    aliases: ["AAO-HNS"],
    category: "Hướng dẫn lâm sàng",
    plainTitle: "AAO / AAO-HNS — Viện Hàn lâm Nhãn khoa & Tai Mũi Họng Hoa Kỳ",
    simpleExplain: "AAO là tổ chức chuyên khoa mắt hàng đầu (hướng dẫn cận thị, đục thủy tinh thể, tăng nhãn áp, khô mắt), còn AAO-HNS là Viện Hàn lâm Tai Mũi Họng (hướng dẫn chóng mặt BPPV, viêm xoang, viêm tai giữa).",
    whyMatters: "Các hướng dẫn này giúp người bệnh bảo vệ thị lực và thính lực đúng chuẩn, tránh nhỏ mắt chứa corticoid bừa bãi gây mù lòa."
  },
  {
    id: "acg",
    term: "ACG",
    aliases: ["Trường môn Tiêu hóa Hoa Kỳ"],
    category: "Hướng dẫn lâm sàng",
    plainTitle: "ACG — Trường môn Tiêu hóa Hoa Kỳ",
    simpleExplain: "Là tổ chức chuyên sâu hàng đầu về các bệnh đường tiêu hóa như trào ngược GERD, vi khuẩn H. pylori, hội chứng ruột kích thích IBS, táo bón mạn và tầm soát ung thư đại trực tràng.",
    whyMatters: "Giúp người bệnh tiêu hóa điều trị đúng phác đồ, tránh lạm dụng thuốc dạ dày kéo dài hoặc ăn kiêng quá mức không cần thiết.",
    relatedLink: { type: "disease", id: "gerd", label: "Trào ngược dạ dày thực quản (GERD)" }
  },
  {
    id: "aua-eau",
    term: "AUA",
    aliases: ["EAU"],
    category: "Hướng dẫn lâm sàng",
    plainTitle: "AUA & EAU — Hiệp hội Tiết niệu Hoa Kỳ và châu Âu",
    simpleExplain: "Hai tổ chức uy tín nhất thế giới về sỏi thận, nhiễm khuẩn đường tiết niệu (UTI) và tăng sản lành tính tuyến tiền liệt (BPH).",
    whyMatters: "Hướng dẫn cụ thể lượng nước cần uống và cách ăn uống đúng để giảm một nửa nguy cơ tái phát sỏi thận.",
    relatedLink: { type: "tip", id: "kidney-stone-prevention-diet", label: "Chế độ ăn phòng Sỏi thận tái phát" }
  },
  {
    id: "aasm",
    term: "AASM",
    aliases: ["Viện Hàn lâm Y học Giấc ngủ"],
    category: "Hướng dẫn lâm sàng",
    plainTitle: "AASM — Viện Hàn lâm Y học Giấc ngủ Hoa Kỳ",
    simpleExplain: "Là tổ chức đầu ngành nghiên cứu và ban hành chuẩn điều trị mất ngủ mạn tính (CBT-I), rối loạn nhịp sinh học và ngưng thở khi ngủ (OSA).",
    whyMatters: "Giúp người mất ngủ áp dụng các quy tắc vệ sinh giấc ngủ khoa học thay vì lệ thuộc vào thuốc ngủ.",
    relatedLink: { type: "disease", id: "insomnia", label: "Mất ngủ mạn tính" }
  },
  {
    id: "aad",
    term: "AAD",
    aliases: ["Viện Hàn lâm Da liễu Hoa Kỳ"],
    category: "Hướng dẫn lâm sàng",
    plainTitle: "AAD — Viện Hàn lâm Da liễu Hoa Kỳ",
    simpleExplain: "Tổ chức chuyên khoa da liễu uy tín hàng đầu ban hành hướng dẫn về chống nắng, mụn trứng cá, viêm da cơ địa, vảy nến và nấm da.",
    whyMatters: "Giúp bạn chăm sóc da dựa trên bằng chứng (như kem chống nắng SPF ≥30 và dưỡng ẩm phục hồi hàng rào da) thay vì kem trộn gây teo da.",
    relatedLink: { type: "disease", id: "atopic-dermatitis", label: "Viêm da cơ địa" }
  },
  {
    id: "idsa",
    term: "IDSA",
    aliases: ["Hội Bệnh Truyền nhiễm Hoa Kỳ"],
    category: "Hướng dẫn lâm sàng",
    plainTitle: "IDSA — Hội Bệnh Truyền nhiễm Hoa Kỳ",
    simpleExplain: "Chuyên ban hành phác đồ sử dụng kháng sinh hợp lý cho viêm họng liên cầu, viêm xoang, viêm phổi và nhiễm trùng tiểu nhằm ngăn chặn tình trạng vi khuẩn kháng thuốc.",
    whyMatters: "Giúp bạn hiểu rõ khi nào cảm cúm, viêm xoang chỉ do virus (không cần kháng sinh) và khi nào mới cần uống đủ liệu trình kháng sinh."
  },
  {
    id: "awgs",
    term: "AWGS",
    aliases: ["AWGS 2025"],
    category: "Hướng dẫn lão khoa",
    plainTitle: "AWGS — Nhóm công tác châu Á về suy giảm khối cơ ở người lớn tuổi",
    simpleExplain: "Xây dựng tiêu chuẩn đo sức nắm tay, chu vi bắp chân và tốc độ đi bộ phù hợp riêng với vóc dáng người châu Á để phát hiện sớm tình trạng suy giảm khối cơ (Sarcopenia).",
    whyMatters: "Áp dụng ngưỡng riêng của người châu Á giúp phát hiện sớm nguy cơ suy yếu và té ngã ở người cao tuổi Việt Nam.",
    relatedLink: { type: "disease", id: "frailty-sarcopenia-falls", label: "Suy giảm khối cơ & Phòng té ngã" }
  },
  {
    id: "aan",
    term: "AAN",
    aliases: ["Viện Hàn lâm Thần kinh học Hoa Kỳ"],
    category: "Hướng dẫn lâm sàng",
    plainTitle: "AAN — Viện Hàn lâm Thần kinh học Hoa Kỳ",
    simpleExplain: "Tổ chức chuyên khoa thần kinh hàng đầu ban hành hướng dẫn điều trị đau nửa đầu (Migraine), bệnh Parkinson, sa sút trí tuệ và động kinh.",
    whyMatters: "Giúp người bệnh thần kinh tiếp cận phương pháp điều trị khoa học và tránh lạm dụng thuốc giảm đau gây đau đầu do thuốc.",
    relatedLink: { type: "disease", id: "migraine", label: "Đau nửa đầu (Migraine)" }
  },
  {
    id: "efsa-usda",
    term: "EFSA",
    aliases: ["USDA"],
    category: "Dinh dưỡng & Thực phẩm",
    plainTitle: "EFSA & USDA — Cơ quan An toàn Thực phẩm châu Âu & Dữ liệu Dinh dưỡng Mỹ",
    simpleExplain: "EFSA đánh giá ngưỡng an toàn tối đa của vitamin và phụ gia thực phẩm tại châu Âu, còn USDA FoodData Central là ngân hàng dữ liệu thành phần dinh dưỡng thực phẩm tiêu chuẩn toàn cầu.",
    whyMatters: "Đảm bảo các con số về lượng đạm, đường, muối, purin và giới hạn vitamin trong ứng dụng đều có nguồn kiểm chứng khoa học."
  },
  {
    id: "dsm5",
    term: "DSM-5-TR",
    aliases: ["DSM-5"],
    category: "Chẩn đoán tâm thần",
    plainTitle: "DSM-5-TR — Sổ tay tiêu chuẩn chẩn đoán các rối loạn tâm thần quốc tế",
    simpleExplain: "Là bộ tiêu chuẩn chi tiết do Hiệp hội Tâm thần học Hoa Kỳ xuất bản, giúp bác sĩ phân biệt rõ buồn chán thoáng qua với trầm cảm chủ yếu, rối loạn lo âu, hoảng sợ hay ADHD.",
    whyMatters: "Giúp chẩn đoán sức khỏe tinh thần khách quan, tránh tự dán nhãn bệnh qua các bài trắc nghiệm thiếu cơ sở trên mạng.",
    relatedLink: { type: "disease", id: "depression", label: "Rối loạn trầm cảm chủ yếu" }
  },
  {
    id: "steadi",
    term: "STEADI",
    aliases: ["CDC STEADI"],
    category: "Phòng ngừa té ngã",
    plainTitle: "STEADI — Bộ công cụ phòng ngừa té ngã cho người cao tuổi của CDC",
    simpleExplain: "Gồm các bước đơn giản: sàng lọc nguy cơ ngã, kiểm tra lại thuốc gây chóng mặt, đánh giá thị lực, tập giữ thăng bằng và cải tạo nhà cửa (thêm tay vịn nhà tắm, đèn ngủ, bỏ thảm trơn).",
    whyMatters: "Té ngã là nguyên nhân hàng đầu gây gãy cổ xương đùi ở người trên 65 tuổi; làm theo STEADI giúp giảm mạnh tai nạn trong chính ngôi nhà của bạn.",
    relatedLink: { type: "tip", id: "fall-prevention-elderly", label: "Phòng ngừa té ngã cho người cao tuổi" }
  },
  // ===== 7. BỔ SUNG KIỂM TOÁN CHUYÊN SÂU NỘI DUNG (v4.1.2) =====
  {
    id: "corticoid",
    term: "Corticoid",
    aliases: ["corticoid", "Steroid", "steroid"],
    category: "Nhóm thuốc",
    plainTitle: "Corticoid (Steroid) — Thuốc kháng viêm, ức chế miễn dịch rất mạnh",
    simpleExplain: "Là \"con dao hai lưỡi\" trong y khoa: khi bác sĩ kê đúng bệnh (như cơn hen cấp, dị ứng nặng, bệnh tự miễn), thuốc cứu nguy rất nhanh. Ngược lại, tự ý dùng kéo dài qua thuốc gia truyền, thuốc đau khớp không rõ nhãn hay kem trộn sẽ gây mỏng da, loãng xương, tăng đường huyết và suy tuyến thượng thận.",
    whyMatters: "Nếu đã uống Corticoid kéo dài, tuyệt đối không ngưng đột ngột mà phải giảm liều từ từ theo lịch bác sĩ để tránh tụt huyết áp nguy hiểm.",
    relatedLink: { type: "drug", id: "drug-corticosteroids", label: "An toàn thuốc Corticoid đường uống" }
  },
  {
    id: "endoscopy",
    term: "nội soi",
    aliases: ["Nội soi"],
    category: "Thủ thuật chẩn đoán",
    plainTitle: "Nội soi — Đưa ống mềm có camera siêu nhỏ quan sát trực tiếp bên trong",
    simpleExplain: "Bác sĩ luồn một sợi dây mềm mảnh có đèn và camera để nhìn rõ từng milimet niêm mạc dạ dày hoặc đại tràng trên màn hình. Ngày nay có thể nội soi gây mê nhẹ (ngủ êm 10–15 phút không đau), đồng thời cắt luôn polyp hoặc lấy mẫu sinh thiết ngay trong một lần làm.",
    whyMatters: "Nội soi là tiêu chuẩn vàng phát hiện sớm loét, vi khuẩn H. pylori và ung thư đường tiêu hóa ngay từ giai đoạn có thể chữa khỏi hoàn toàn.",
    relatedLink: { type: "disease", id: "colorectal-cancer", label: "Ung thư đại trực tràng & Tầm soát" }
  },
  {
    id: "anticoagulant",
    term: "chống đông",
    aliases: ["thuốc chống đông"],
    category: "Nhóm thuốc",
    plainTitle: "Thuốc chống đông — Làm chậm quá trình đông máu để ngừa cục máu đông",
    simpleExplain: "Không làm \"loãng máu\" như nước mà kéo dài thời gian hình thành cục máu đông ở người bị rung nhĩ, van tim nhân tạo hoặc huyết khối tĩnh mạch. Gồm 2 nhóm chính: kháng Vitamin K (Warfarin/Sintrom cần thử INR) và nhóm thế hệ mới DOACs.",
    whyMatters: "Uống đúng giờ, không tự ý bỏ liều và báo ngay bác sĩ nếu thấy bầm tím bất thường, chảy máu chân răng kéo dài hoặc đi ngoài phân đen.",
    relatedLink: { type: "drug", id: "drug-doacs", label: "An toàn thuốc chống đông DOACs" }
  },
  {
    id: "hypoglycemia",
    term: "hạ đường huyết",
    aliases: ["Hạ đường huyết"],
    category: "Cấp cứu chuyển hóa",
    plainTitle: "Hạ đường huyết — Tụt đường máu xuống thấp nguy hiểm (<3,9 mmol/L)",
    simpleExplain: "Thường xảy ra ở người tiểu đường tiêm Insulin hoặc uống thuốc nhóm Sulfonylurea nhưng ăn muộn, bỏ bữa hoặc tập quá sức. Dấu hiệu báo động là run tay, vã mồ hôi lạnh, đói cồn cào, tim đập nhanh, hoa mắt; nặng hơn có thể lú lẫn hoặc hôn mê.",
    whyMatters: "Xử trí ngay theo Quy tắc 15–15: uống 15g đường hấp thu nhanh (3–4 viên kẹo đường hoặc nửa ly nước trái cây), chờ 15 phút rồi đo lại đường huyết.",
    relatedLink: { type: "tip", id: "first-aid-hypoglycemia", label: "Cấp cứu Hạ đường huyết theo Quy tắc 15–15" }
  },
  {
    id: "electrolytes",
    term: "điện giải",
    aliases: ["Điện giải", "điện giải đồ"],
    category: "Xét nghiệm",
    plainTitle: "Chất điện giải — Các khoáng chất mang điện (Natri, Kali, Clo) duy trì sự sống",
    simpleExplain: "Hãy hình dung Natri và Kali như \"nguồn pin\" giúp cơ tim đập đều, cơ bắp co duỗi và giữ cân bằng lượng nước trong tế bào. Tiêu chảy nặng, nôn nhiều, dùng thuốc lợi tiểu hoặc suy thận đều có thể làm lệch các chỉ số này.",
    whyMatters: "Rối loạn điện giải nặng (đặc biệt là tăng hoặc hạ Kali máu) có thể gây yếu liệt cơ và loạn nhịp tim nguy hiểm tính mạng.",
    relatedLink: { type: "lab", id: "lab-electrolytes", label: "Chi tiết xét nghiệm Điện giải đồ" }
  },
  {
    id: "cirrhosis",
    term: "xơ gan",
    aliases: ["Xơ gan", "cổ trướng"],
    category: "Bệnh lý gan",
    plainTitle: "Xơ gan & Cổ trướng — Gan bị sẹo hóa cứng và tụ dịch trong ổ bụng",
    simpleExplain: "Khi gan bị viêm kéo dài nhiều năm (do rượu bia, viêm gan B/C, mỡ gan), mô gan mềm dần bị thay thế bởi các dải mô sẹo cứng như vết sẹo trên da. Giai đoạn muộn, máu qua gan bị ứ trệ làm dịch rỉ ra khoang bụng gây bụng phình to gọi là cổ trướng.",
    whyMatters: "Ngưng rượu bia tuyệt đối, điều trị gốc viêm gan virus và tầm soát u gan mỗi 6 tháng giúp làm chậm xơ gan và tránh biến chứng nguy hiểm.",
    relatedLink: { type: "disease", id: "cirrhosis-ald", label: "Bệnh gan do rượu & Xơ gan" }
  },
  {
    id: "uric-acid",
    term: "Acid Uric",
    aliases: ["acid uric", "axit uric"],
    category: "Xét nghiệm",
    plainTitle: "Acid Uric — Chất thải từ đạm Purin dễ kết tinh thành \"kim nhọn\" ở khớp",
    simpleExplain: "Khi cơ thể phân hủy thực phẩm giàu Purin (nội tạng, hải sản vỏ cứng, thịt đỏ, bia rượu), Acid Uric được tạo ra và thải qua thận. Nếu nồng độ trong máu tăng quá cao, nó kết tủa thành các tinh thể sắc nhọn đọng trong khớp ngón chân cái gây cơn Gout sưng nóng đau dữ dội.",
    whyMatters: "Giữ Acid Uric dưới ngưỡng mục tiêu (<360 µmol/L hoặc <300 µmol/L khi có hạt tophi) giúp chấm dứt cơn Gout tái phát và bảo vệ thận.",
    relatedLink: { type: "lab", id: "lab-uric-acid", label: "Chi tiết xét nghiệm Acid Uric máu" }
  },
  {
    id: "platelets",
    term: "tiểu cầu",
    aliases: ["Tiểu cầu"],
    category: "Xét nghiệm",
    plainTitle: "Tiểu cầu — Đội \"vá lỗ thủng\" cầm máu khi mạch máu bị tổn thương",
    simpleExplain: "Là những mảnh tế bào siêu nhỏ trong máu lập tức kết dính lại tạo nút cầm máu mỗi khi bạn đứt tay. Khi tiểu cầu tụt quá thấp (như ngày thứ 3–6 của Sốt xuất huyết Dengue), cơ thể dễ xuất hiện chấm xuất huyết dưới da, chảy máu cam hoặc chảy máu chân răng.",
    whyMatters: "Theo dõi tiểu cầu kết hợp Hematocrit (Hct) hằng ngày trong Sốt xuất huyết giúp bác sĩ phát hiện sớm giai đoạn nguy hiểm.",
    relatedLink: { type: "lab", id: "lab-plt", label: "Chi tiết chỉ số Tiểu cầu (PLT)" }
  },
  {
    id: "triglyceride",
    term: "Triglyceride",
    aliases: ["triglyceride"],
    category: "Xét nghiệm",
    plainTitle: "Triglyceride — Mỡ trung tính dự trữ năng lượng từ đường, tinh bột và rượu bia",
    simpleExplain: "Khi bạn ăn dư cơm trắng, nước ngọt, bánh kẹo hoặc uống nhiều rượu bia, gan chuyển năng lượng thừa thành Triglyceride chạy trong máu. Khác với LDL-C chủ yếu liên quan mỡ bão hòa, Triglyceride tăng vọt rất nhạy với đồ ngọt và rượu.",
    whyMatters: "Triglyceride tăng cao làm tăng nguy cơ bệnh tim mạch, gan nhiễm mỡ, và nếu vượt mốc 5,6 mmol/L (500 mg/dL) có thể kích phát viêm tụy cấp nguy hiểm.",
    relatedLink: { type: "lab", id: "lab-triglyceride", label: "Chi tiết chỉ số Triglyceride" }
  },
  {
    id: "atrial-fib-term",
    term: "rung nhĩ",
    aliases: ["Rung nhĩ"],
    category: "Tim mạch",
    plainTitle: "Rung nhĩ — Rối loạn nhịp làm tâm nhĩ rung lăn tăn thay vì bóp đều",
    simpleExplain: "Thay vì đập nhịp nhàng, hai buồng tim phía trên rung hỗn loạn khiến máu chảy xoáy và dễ đọng lại thành cục máu đông. Nếu cục máu đông bị bơm lên não sẽ gây đột quỵ tắc mạch lớn.",
    whyMatters: "Người rung nhĩ thường cần đánh giá thang điểm CHA2DS2-VASc để uống thuốc chống đông dự phòng đột quỵ dù không thấy hồi hộp rõ rệt.",
    relatedLink: { type: "disease", id: "atrial-fibrillation", label: "Chi tiết bệnh Rung nhĩ" }
  },
  {
    id: "potassium-disorder",
    term: "tăng kali máu",
    aliases: ["Tăng kali máu", "hạ kali máu", "Hạ kali máu", "tăng Kali máu", "hạ Kali máu"],
    category: "Cấp cứu điện giải",
    plainTitle: "Tăng / Hạ Kali máu — Lệch khoáng chất kiểm soát trực tiếp nhịp tim",
    simpleExplain: "Kali máu có khoảng an toàn rất hẹp (3,5–5,0 mmol/L). Tăng Kali thường gặp ở người suy thận hoặc uống thuốc nhóm ACEi/ARB/MRA kết hợp muối KCl; còn hạ Kali hay gặp khi tiêu chảy nhiều, nôn ói hoặc dùng thuốc lợi tiểu thải Kali.",
    whyMatters: "Cả tăng quá cao lẫn tụt quá thấp đều có thể gây yếu cơ đột ngột và rối loạn nhịp tim nguy hiểm, cần xét nghiệm điện giải định kỳ khi dùng thuốc tim–thận.",
    relatedLink: { type: "lab", id: "lab-electrolytes", label: "Chi tiết xét nghiệm Điện giải đồ" }
  },
  {
    id: "probiotics-prebiotics",
    term: "Probiotic",
    aliases: ["probiotic", "Probiotics", "Prebiotic", "prebiotic"],
    category: "Dinh dưỡng tiêu hóa",
    plainTitle: "Probiotic & Prebiotic — Lợi khuẩn sống và \"thức ăn\" nuôi lợi khuẩn đường ruột",
    simpleExplain: "Probiotic là các vi sinh vật có lợi sống trong sữa chua, thực phẩm lên men hoặc men vi sinh theo đúng chủng đặc hiệu (như LGG, S. boulardii). Prebiotic là nhóm chất xơ hòa tan (có trong rau củ, chuối xanh, yến mạch, tỏi) làm thức ăn nuôi đội lợi khuẩn đó phát triển.",
    whyMatters: "Hiệu quả của men vi sinh phụ thuộc từng chủng cụ thể chứ không phải loại nào cũng giống nhau; bổ sung chất xơ tự nhiên hằng ngày luôn là nền tảng bền vững nhất.",
    relatedLink: { type: "nutrient", id: "probiotics", label: "Probiotics (Chủng đặc hiệu)" }
  },
  {
    id: "thrombosis",
    term: "huyết khối",
    aliases: ["Huyết khối", "huyết khối tĩnh mạch sâu"],
    category: "Tim mạch",
    plainTitle: "Huyết khối — Cục máu đông hình thành bất thường làm tắc mạch máu",
    simpleExplain: "Cục máu đông có thể xuất hiện ở tĩnh mạch sâu bắp chân (gây sưng to, đau căng, nóng đỏ một bên chân — gọi là huyết khối tĩnh mạch sâu) khi ngồi bất động quá lâu sau phẫu thuật, bay đường dài hoặc dùng thuốc nội tiết có Estrogen.",
    whyMatters: "Nếu cục máu đông bong ra trôi lên phổi sẽ gây tắc mạch phổi đe dọa tính mạng; cần đi cấp cứu ngay nếu một chân bỗng sưng đau kèm khó thở, đau ngực."
  },
  {
    id: "myocardial-infarction",
    term: "nhồi máu cơ tim",
    aliases: ["Nhồi máu cơ tim"],
    category: "Cấp cứu tim mạch",
    plainTitle: "Nhồi máu cơ tim — Tắc đột ngột mạch máu nuôi tim khiến cơ tim hoại tử",
    simpleExplain: "Xảy ra khi mảng xơ vữa trong động mạch vành nứt vỡ tạo cục máu đông bít kín dòng máu nuôi một vùng cơ tim. Biểu hiện điển hình là đau thắt, đè nặng giữa ngực kéo dài >15 phút, có thể lan lên hàm, vai trái, kèm vã mồ hôi lạnh và khó thở.",
    whyMatters: "Gọi cấp cứu 115 ngay lập tức (không tự lái xe máy đi viện) vì can thiệp thông mạch vành trong những giờ đầu quyết định sự sống còn của cơ tim.",
    relatedLink: { type: "tip", id: "first-aid-chest-pain-acs", label: "Nhận diện & Xử trí cơn đau ngực cấp" }
  },
  {
    id: "gi-bleeding",
    term: "xuất huyết tiêu hóa",
    aliases: ["Xuất huyết tiêu hóa"],
    category: "Cấp cứu tiêu hóa",
    plainTitle: "Xuất huyết tiêu hóa — Chảy máu bên trong dạ dày hoặc đường ruột",
    simpleExplain: "Thường do ổ loét dạ dày ăn mòn mạch máu (nhất là khi dùng thuốc giảm đau NSAIDs, Corticoid hoặc nhiễm H. pylori), vỡ tĩnh mạch thực quản ở người xơ gan. Dấu hiệu đặc trưng là nôn ra máu tươi/dịch đen như bã cà phê hoặc đi ngoài phân đen sệt mùi khắm như hắc ín.",
    whyMatters: "Đây là tình huống cấp cứu cần đến bệnh viện ngay trong ngày, không tự uống thuốc cầm máu hay chờ theo dõi tại nhà."
  },
  {
    id: "bilirubin",
    term: "Bilirubin",
    aliases: ["bilirubin"],
    category: "Xét nghiệm",
    plainTitle: "Bilirubin — Sắc tố màu vàng tạo ra khi hồng cầu già bị phân hủy",
    simpleExplain: "Bình thường gan thu gom Bilirubin rồi thải qua mật vào đường ruột. Khi gan bị viêm, đường mật bị tắc do sỏi, hoặc hồng cầu vỡ quá nhanh (tan máu, vàng da sơ sinh), Bilirubin ứ lại trong máu làm vàng tròng trắng mắt và vàng da.",
    whyMatters: "Vàng da ở người lớn luôn là dấu hiệu cần khám gan mật sớm; còn ở trẻ sơ sinh, đo Bilirubin kịp thời giúp chiếu đèn an toàn tránh tổn thương não.",
    relatedLink: { type: "lab", id: "lab-bilirubin", label: "Chi tiết xét nghiệm Bilirubin toàn phần" }
  },
  {
    id: "antibiotic-resistance",
    term: "kháng kháng sinh",
    aliases: ["vi khuẩn kháng thuốc", "kháng thuốc"],
    category: "An toàn dùng thuốc",
    plainTitle: "Kháng kháng sinh — Vi khuẩn \"học cách né đòn\" khiến thuốc không còn tác dụng",
    simpleExplain: "Mỗi khi bạn tự mua kháng sinh uống cho bệnh do virus (như cảm lạnh, cúm) hoặc thấy đỡ sau 2 ngày đã tự ý bỏ thuốc, những con vi khuẩn khỏe nhất sống sót sẽ biến đổi để vô hiệu hóa chính loại kháng sinh đó.",
    whyMatters: "Chỉ dùng kháng sinh khi có đơn bác sĩ và uống đủ số ngày quy định để bảo vệ hiệu lực thuốc cho chính bạn và gia đình khi thật sự mắc nhiễm trùng nặng."
  },
  {
    id: "contraindication",
    term: "chống chỉ định",
    aliases: ["Chống chỉ định"],
    category: "An toàn dùng thuốc",
    plainTitle: "Chống chỉ định — Tình huống tuyệt đối KHÔNG được dùng thuốc hoặc thủ thuật",
    simpleExplain: "Khác với \"thận trọng\" (vẫn có thể dùng nếu bác sĩ theo dõi sát), \"chống chỉ định\" nghĩa là rủi ro gây hại vượt xa mọi lợi ích — ví dụ cấm dùng Ibuprofen khi nghi Sốt xuất huyết hay cấm dùng ACEi/ARB cho phụ nữ mang thai.",
    whyMatters: "Luôn đọc mục chống chỉ định và báo rõ cho bác sĩ nếu bạn đang mang thai, cho con bú, dị ứng thuốc hoặc có bệnh gan thận nền."
  },
  {
    id: "biopsy",
    term: "sinh thiết",
    aliases: ["Sinh thiết"],
    category: "Thủ thuật chẩn đoán",
    plainTitle: "Sinh thiết — Lấy mẫu mô siêu nhỏ soi dưới kính hiển vi để chẩn đoán chắc chắn",
    simpleExplain: "Siêu âm, chụp CT hay xét nghiệm máu chỉ gợi ý khả năng, còn sinh thiết là bước \"nhìn tận mắt\" từng tế bào mô dưới kính hiển vi giải phẫu bệnh để khẳng định 100% khối u là lành tính hay ác tính và thuộc loại tế bào nào.",
    whyMatters: "Sinh thiết KHÔNG làm \"ung thư lan nhanh\" như lời đồn; ngược lại, nó là chìa khóa giúp bác sĩ chọn đúng phác đồ điều trị trúng đích."
  },
  {
    id: "proteinuria",
    term: "đạm niệu",
    aliases: ["Đạm niệu"],
    category: "Xét nghiệm",
    plainTitle: "Đạm niệu — Có chất đạm (Protein/Albumin) thoát ra ngoài qua nước tiểu",
    simpleExplain: "Bình thường nước tiểu hầu như không có đạm. Khi màng lọc thận bị tổn thương (do tiểu đường, tăng huyết áp, viêm cầu thận) hoặc trong tiền sản giật thai kỳ, đạm bị rò rỉ ra nước tiểu, đôi khi làm nước tiểu có nhiều bọt nhỏ lâu tan.",
    whyMatters: "Phát hiện đạm niệu sớm qua xét nghiệm nước tiểu (uACR) giúp điều trị bảo vệ thận trước khi chức năng thận sụt giảm không hồi phục.",
    relatedLink: { type: "lab", id: "lab-uacr", label: "Chi tiết xét nghiệm Đạm niệu (uACR)" }
  },
  {
    id: "bioavailability",
    term: "sinh khả dụng",
    aliases: ["Sinh khả dụng"],
    category: "Dược lý & Dinh dưỡng",
    plainTitle: "Sinh khả dụng — Phần trăm hoạt chất thực sự đi vào máu sau khi uống",
    simpleExplain: "Không phải cứ nuốt 100 mg một chất là cơ thể dùng được đủ 100 mg; một phần có thể bị acid dạ dày phá hủy hoặc ruột hấp thu kém. Ví dụ Curcumin trong bột nghệ thường có sinh khả dụng rất thấp, hay Sắt uống cùng trà đặc sẽ giảm hấp thu mạnh.",
    whyMatters: "Hiểu sinh khả dụng giúp bạn uống thuốc và vi chất đúng thời điểm (trước/sau ăn, ghép cặp Vitamin C với Sắt) để đạt hiệu quả tối đa mà không tốn tiền vô ích."
  },
  {
    id: "microcytic-anemia",
    term: "hồng cầu nhỏ",
    aliases: ["nhược sắc"],
    category: "Xét nghiệm máu",
    plainTitle: "Hồng cầu nhỏ nhược sắc — Tế bào hồng cầu bé và nhạt màu hơn bình thường",
    simpleExplain: "Thể hiện trên phiếu công thức máu bằng chỉ số MCV và MCH giảm thấp. Tại Việt Nam, hai nguyên nhân phổ biến nhất là thiếu sắt (do kinh nguyệt nhiều, ăn thiếu sắt, xuất huyết tiêu hóa rỉ rả) và mang gen bệnh tan máu bẩm sinh (Thalassemia).",
    whyMatters: "Không tự ý uống viên sắt liều cao khi mới thấy hồng cầu nhỏ — cần đo thêm Ferritin để phân biệt thiếu sắt với Thalassemia (tránh thừa sắt hại gan tim).",
    relatedLink: { type: "lab", id: "lab-mcv", label: "Chi tiết chỉ số MCV & MCH" }
  },
  {
    id: "adrenal-insufficiency",
    term: "suy thượng thận",
    aliases: ["Suy thượng thận"],
    category: "Nội tiết",
    plainTitle: "Suy thượng thận — Tuyến thượng thận \"ngủ quên\", không tự tiết đủ hormone chống stress",
    simpleExplain: "Thường gặp nhất ở Việt Nam là suy thượng thận do lạm dụng thuốc trộn Corticoid kéo dài: vì luôn có Corticoid từ ngoài đưa vào nên tuyến thượng thận tự ngừng làm việc. Khi ngưng thuốc đột ngột hoặc bị ốm, cơ thể rơi vào mệt lả, buồn nôn, tụt huyết áp nguy kịch.",
    whyMatters: "Tránh xa các thuốc đau khớp, tăng cân \"gia truyền\" không rõ thành phần và không bao giờ tự ngưng đột ngột thuốc Corticoid đang uống dài ngày.",
    relatedLink: { type: "drug", id: "drug-corticosteroids", label: "An toàn thuốc Corticoid đường uống" }
  },
  {
    id: "acute-pancreatitis",
    term: "viêm tụy cấp",
    aliases: ["Viêm tụy cấp"],
    category: "Cấp cứu tiêu hóa",
    plainTitle: "Viêm tụy cấp — Tuyến tụy tự viêm sưng dữ dội gây đau bụng trên lan ra lưng",
    simpleExplain: "Tuyến tụy tiết men tiêu hóa thức ăn, nhưng khi bị sỏi mật kẹt ống dẫn, uống nhiều rượu bia hoặc mỡ máu Triglyceride tăng quá cao, các men này bị kích hoạt ngay bên trong tụy làm tụy tự \"tiêu hóa\" chính mình, gây đau bụng dữ dội kèm nôn ói liên tục.",
    whyMatters: "Viêm tụy cấp có thể diễn tiến sốc và suy đa cơ quan rất nhanh — phải nhập viện cấp cứu nhịn ăn và truyền dịch ngay, không tự uống thuốc đau dạ dày."
  },
  {
    id: "angle-closure-glaucoma",
    term: "tăng nhãn áp góc đóng",
    aliases: ["góc đóng"],
    category: "Cấp cứu nhãn khoa",
    plainTitle: "Tăng nhãn áp góc đóng cấp — Áp lực trong mắt vọt cao đe dọa mù lòa trong vài giờ",
    simpleExplain: "Giống như cống thoát nước trong nhãn cầu bất ngờ bị bịt kín khiến dịch tích tụ căng cứng nhãn cầu. Người bệnh đột ngột đau nhức mắt dữ dội lan lên nửa đầu, mắt đỏ, nhìn mờ có quầng xanh đỏ quanh bóng đèn và buồn nôn.",
    whyMatters: "Đây là cấp cứu nhãn khoa tối khẩn — cần đi viện Mắt ngay trong vài giờ đầu để hạ nhãn áp kịp thời, cứu dây thần kinh thị giác.",
    relatedLink: { type: "disease", id: "glaucoma", label: "Bệnh Tăng nhãn áp (Glaucoma)" }
  },
  {
    id: "thyroid-storm",
    term: "cơn bão giáp",
    aliases: ["Cơn bão giáp"],
    category: "Cấp cứu nội tiết",
    plainTitle: "Cơn bão giáp — Cường giáp bùng phát cực độ đe dọa tính mạng",
    simpleExplain: "Xảy ra khi người bị cường giáp/Basedow tự ý bỏ thuốc kháng giáp hoặc gặp nhiễm trùng, phẫu thuật khiến hormone tuyến giáp tràn ngập máu làm tim đập dồn dập (>140 lần/phút), sốt cao, vã mồ hôi, kích động, mê sảng hoặc tiêu chảy nặng.",
    whyMatters: "Cần gọi cấp cứu 115 hoặc đưa viện ngay lập tức, đồng thời người cường giáp tuyệt đối không tự ngưng thuốc khi thấy đỡ.",
    relatedLink: { type: "disease", id: "hyperthyroidism", label: "Cường giáp & Bệnh Basedow" }
  },
  {
    id: "serotonin-syndrome",
    term: "hội chứng Serotonin",
    aliases: ["Hội chứng Serotonin", "hội chứng serotonin"],
    category: "An toàn dùng thuốc",
    plainTitle: "Hội chứng Serotonin — Quá tải chất dẫn truyền Serotonin do tương tác thuốc",
    simpleExplain: "Có thể xảy ra khi uống chồng nhiều thuốc cùng làm tăng Serotonin (như thuốc chống trầm cảm SSRI/SNRI phối hợp thuốc giảm đau Tramadol, thuốc ho Dextromethorphan hoặc thảo dược St. John's Wort), gây bồn chồn, vã mồ hôi, sốt, nhịp tim nhanh và run giật cơ.",
    whyMatters: "Luôn báo cho bác sĩ và dược sĩ danh sách thuốc tâm thần đang dùng trước khi mua thêm thuốc ho, thuốc giảm đau hay thảo dược.",
    relatedLink: { type: "drug", id: "drug-ssri-snri", label: "An toàn thuốc nhóm SSRI / SNRI" }
  },
  {
    id: "lactic-acidosis",
    term: "nhiễm toan lactic",
    aliases: ["Nhiễm toan lactic"],
    category: "An toàn dùng thuốc",
    plainTitle: "Nhiễm toan lactic — Tích tụ acid lactic trong máu hiếm gặp nhưng nặng",
    simpleExplain: "Là biến chứng rất hiếm gặp ở người dùng thuốc tiểu đường Metformin, chủ yếu khi thận đã suy nặng (eGFR <30), nghiện rượu nặng hoặc đang bị mất nước, sốc, thiếu oxy cấp mà vẫn tiếp tục uống thuốc.",
    whyMatters: "Người dùng Metformin nên kiểm tra chức năng thận định kỳ và hỏi bác sĩ về nguyên tắc tạm ngưng thuốc khi ốm nặng, nôn tiêu chảy nhiều hoặc trước khi chụp CT có cản quang.",
    relatedLink: { type: "drug", id: "drug-metformin", label: "An toàn thuốc tiểu đường Metformin" }
  },
  {
    id: "placebo",
    term: "giả dược",
    aliases: ["Giả dược", "Placebo"],
    category: "Nghiên cứu y học",
    plainTitle: "Giả dược (Placebo) — Viên \"thuốc trắng\" không có hoạt chất dùng để đối chứng",
    simpleExplain: "Trong thử nghiệm khoa học, một nhóm uống thuốc thật và một nhóm uống viên giả dược giống hệt về hình dáng nhưng không có dược chất. Nhờ vậy nhà khoa học biết chắc hiệu quả đo được là do thuốc thật chứ không phải chỉ do tâm lý tin tưởng.",
    whyMatters: "Một sản phẩm chỉ được xem là có hiệu quả thực chứng khi chứng minh vượt trội rõ ràng so với giả dược trong thử nghiệm RCT."
  },
  {
    id: "t-score",
    term: "T-score",
    aliases: ["chỉ số T-score"],
    category: "Chẩn đoán loãng xương",
    plainTitle: "T-score — Điểm so sánh độ đặc xương của bạn với người trẻ khỏe mạnh",
    simpleExplain: "Đo trên máy DEXA: T-score từ −1,0 trở lên là xương bình thường; từ −1,0 đến −2,5 là thiếu xương (bắt đầu thưa xương); từ −2,5 trở xuống là loãng xương cần cân nhắc điều trị thuốc chuyên khoa.",
    whyMatters: "Hiểu con số T-score giúp bạn biết chính xác tình trạng xương của mình để bổ sung Canxi, Vitamin D, tập chịu lực hoặc dùng thuốc chống loãng xương kịp thời.",
    relatedLink: { type: "disease", id: "osteoporosis", label: "Loãng xương" }
  },
  {
    id: "frax",
    term: "FRAX",
    aliases: ["công cụ FRAX"],
    category: "Công cụ đánh giá",
    plainTitle: "FRAX — Công cụ tính xác suất gãy xương do loãng xương trong 10 năm tới",
    simpleExplain: "Kết hợp tuổi, giới tính, cân nặng, tiền sử gãy xương, hút thuốc lá, dùng Corticoid và mật độ xương (nếu có) để ước tính phần trăm nguy cơ gãy cổ xương đùi hoặc gãy xương lớn trong 10 năm.",
    whyMatters: "Giúp bác sĩ quyết định người mới ở mức \"thiếu xương\" nào đã cần dùng thuốc phòng gãy xương sớm.",
    relatedLink: { type: "disease", id: "osteoporosis", label: "Loãng xương" }
  },
  {
    id: "anti-vegf",
    term: "Anti-VEGF",
    aliases: ["kháng VEGF"],
    category: "Điều trị nhãn khoa",
    plainTitle: "Anti-VEGF — Thuốc tiêm mắt chặn mạch máu bất thường gây chảy máu võng mạc",
    simpleExplain: "Trong thoái hóa hoàng điểm thể ướt hoặc bệnh võng mạc tiểu đường, đáy mắt mọc ra các mạch máu non dễ vỡ gây rỉ dịch và mờ mắt nhanh. Thuốc Anti-VEGF được bác sĩ mắt tiêm nhẹ nhàng vào nhãn cầu (có nhỏ tê không đau) để làm xẹp các mạch máu xấu này.",
    whyMatters: "Tiêm Anti-VEGF đúng lịch là phương pháp hiệu quả nhất giúp giữ lại và cải thiện thị lực, ngăn ngừa mù lòa ở bệnh võng mạc thể ướt.",
    relatedLink: { type: "disease", id: "amd-macular", label: "Thoái hóa hoàng điểm tuổi già (AMD)" }
  },
  {
    id: "cauda-equina",
    term: "chùm đuôi ngựa",
    aliases: ["Chùm đuôi ngựa", "hội chứng chùm đuôi ngựa", "Hội chứng chùm đuôi ngựa", "hội chứng đuôi ngựa", "Hội chứng đuôi ngựa"],
    category: "Cấp cứu cột sống",
    plainTitle: "Hội chứng đuôi ngựa — Chèn ép cấp tính chùm dây thần kinh cuối tủy sống",
    simpleExplain: "Xảy ra khi khối thoát vị đĩa đệm thắt lưng rất lớn chèn ép mạnh bó dây thần kinh điều khiển bàng quang, ruột và hai chân, gây tê bì vùng \"yên ngựa\" (bẹn, mông), bí tiểu hoặc tiểu không tự chủ và yếu liệt hai chân tiến triển nhanh.",
    whyMatters: "Đây là cấp cứu phẫu thuật cột sống trong vòng 24–48 giờ để tránh liệt chân và mất kiểm soát tiểu tiện vĩnh viễn.",
    relatedLink: { type: "disease", id: "lumbar-disc-herniation", label: "Thoát vị đĩa đệm thắt lưng" }
  },
  {
    id: "hemoglobin",
    term: "Hemoglobin",
    aliases: ["Huyết sắc tố"],
    category: "Xét nghiệm máu",
    plainTitle: "Hemoglobin — Chất đạm chứa sắt trong hồng cầu làm nhiệm vụ chở oxy",
    simpleExplain: "Hemoglobin (Hb) giống như những \"chiếc ghế\" trên xe buýt hồng cầu chuyên chở oxy từ phổi đi nuôi não, tim và cơ bắp, đồng thời tạo nên màu đỏ của máu. Khi Hemoglobin giảm dưới ngưỡng bình thường gọi là thiếu máu.",
    whyMatters: "Là chỉ số chính xác nhất để chẩn đoán mức độ thiếu máu khi bạn thấy da xanh xao, mệt mỏi, hụt hơi hoặc chóng mặt.",
    relatedLink: { type: "lab", id: "lab-hb", label: "Chi tiết chỉ số Hemoglobin (Hb)" }
  },
  {
    id: "hematocrit",
    term: "Hematocrit",
    aliases: ["Dung tích hồng cầu"],
    category: "Xét nghiệm máu",
    plainTitle: "Hematocrit (Hct) — Tỷ lệ phần trăm thể tích hồng cầu chiếm trong máu",
    simpleExplain: "Cho biết máu đang \"loãng\" (giảm trong thiếu máu, mất máu) hay đang bị \"cô đặc\" lại (tăng lên khi mất nước nặng hoặc thoát huyết tương trong Sốt xuất huyết Dengue).",
    whyMatters: "Trong Sốt xuất huyết, Hematocrit tăng vọt nhanh là dấu hiệu cô đặc máu báo động nguy cơ sốc cần truyền dịch tại bệnh viện ngay.",
    relatedLink: { type: "lab", id: "lab-hct", label: "Chi tiết chỉ số Hematocrit (Hct)" }
  }
];
