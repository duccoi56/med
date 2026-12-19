// Mở rộng +14 bệnh lý bổ sung (tổng 74 bệnh lý) trọng điểm Việt Nam (v3.0.0)
// Bao phủ: Ung thư phổ biến VN, Huyết học di truyền, Sản phụ khoa, Nhi khoa–Truyền nhiễm & Tâm thần
(function () {
  if (typeof DISEASES === "undefined") return;
  const EXTRA_DISEASES_V3 = [
    {
      id: "liver-cancer",
      name: "Ung thư gan nguyên phát (HCC — Phòng ngừa & Tầm soát sớm)",
      enName: "Hepatocellular Carcinoma (Primary Liver Cancer)",
      icd: "ICD-11: 2C12.02",
      system: "Tiêu hóa",
      prevalenceLevel: "Rất phổ biến tại VN",
      evidenceGrade: "A",
      evidenceDetails: "Tầm soát siêu âm + AFP mỗi 6 tháng ở nhóm xơ gan/HBV mạn: Mức A (AASLD/EASL/BYT); Hỗ trợ lối sống & dinh dưỡng: Mức B.",
      epidemiology: {
        global: "Nguyên nhân tử vong do ung thư đứng thứ 3 toàn cầu (GLOBOCAN).",
        vietnam: "Một trong những ung thư có tỷ lệ mắc và tử vong hàng đầu tại Việt Nam, chủ yếu trên nền Viêm gan B/C mạn và xơ gan do rượu.",
        riskGroups: "Người nhiễm Viêm gan B/C mạn tính, người xơ gan mọi nguyên nhân, uống rượu bia kéo dài, gan nhiễm mỡ chuyển hóa (MASLD) tiến triển."
      },
      pathogenesis: "Viêm gan mạn tính kéo dài gây xơ hóa gan và đột biến tế bào gan. Phát hiện sớm ở giai đoạn khối u nhỏ cho phép điều trị triệt căn với tiên lượng tốt hơn rất nhiều so với giai đoạn muộn.",
      nonModifiable: ["Nhiễm HBV từ mẹ sang con trước khi có vắc-xin", "Tuổi >40 ở nam hoặc >50 ở nữ mang HBV mạn", "Tiền sử gia đình mắc ung thư gan"],
      modifiable: ["Tiêm vắc-xin Viêm gan B đầy đủ", "Điều trị kháng virus HBV/HCV đúng chỉ định", "Ngưng hoàn toàn rượu bia", "Tránh thực phẩm mốc chứa độc tố Aflatoxin (lạc/ngô mốc)", "Kiểm soát cân nặng và đái tháo đường"],
      symptoms: ["Giai đoạn sớm thường KHÔNG có triệu chứng rõ ràng", "Mệt mỏi kéo dài, chán ăn, sụt cân không rõ nguyên nhân", "Đau âm ỉ hoặc tức nặng hạ sườn phải", "Giai đoạn muộn: vàng da, vàng mắt, bụng chướng cổ trướng"],
      redFlags: ["Đau bụng dữ dội đột ngột vùng hạ sườn phải kèm choáng váng, mạch nhanh (nguy cơ vỡ u gan — Gọi 115 ngay)", "Nôn ra máu tươi hoặc đi ngoài phân đen như bã cà phê", "Vàng da tăng nhanh, lơ mơ, rối loạn ý thức (bệnh não gan)", "Sụt cân >5% trong 1–3 tháng kèm tức hạ sườn phải ở người có Viêm gan B/C"],
      diagnostics: ["Siêu âm ổ bụng kết hợp xét nghiệm AFP mỗi 6 tháng cho nhóm nguy cơ cao (AASLD 2023 / Bộ Y tế VN)", "CT-scan hoặc MRI gan có thuốc cản quang/tương phản từ đa pha để chẩn đoán xác định khối u gan"],
      management: ["Tiêm vắc-xin phòng Viêm gan B và điều trị kiểm soát HBV/HCV giúp giảm mạnh nguy cơ tiến triển thành ung thư gan (Mức A)", "Tuân thủ siêu âm gan + AFP đều đặn mỗi 6 tháng ở người xơ gan hoặc HBV mạn nguy cơ cao để phát hiện sớm (Mức A)", "Khi có nghi ngờ u gan, khám ngay chuyên khoa Ung bướu / Gan mật tại bệnh viện tuyến chuyên sâu; tuyệt đối không tự uống thuốc nam/lá cây làm mất giai đoạn vàng phẫu thuật"],
      homeMonitoring: "Ghi nhớ lịch siêu âm gan và xét nghiệm men gan/AFP mỗi 6 tháng nếu đang nhiễm HBV/HCV hoặc xơ gan.",
      doDont: {
        do: ["Ngưng hoàn toàn rượu bia và thuốc lá", "Bảo quản hạt ngũ cốc khô ráo, vứt bỏ ngay lạc/đậu mốc", "Tái khám đúng lịch theo dõi Viêm gan B/C"],
        dont: ["Không tự ý dùng thuốc nam, thuốc gia truyền hay thực phẩm chức năng giải độc gan không rõ nguồn gốc", "Không chờ đau mới đi siêu âm nếu thuộc nhóm nguy cơ"]
      },
      myths: [{ myth: "Gan không đau nghĩa là gan khỏe, không cần siêu âm.", fact: "Nhu mô gan không có dây thần kinh cảm giác đau nên ung thư gan giai đoạn sớm gần như không gây đau; chỉ siêu âm định kỳ mới phát hiện sớm." }],
      doctorQuestions: ["Với tình trạng gan hiện tại của tôi, tôi có cần siêu âm gan và xét nghiệm AFP mỗi 6 tháng không?", "Tôi có đủ tiêu chuẩn dùng thuốc kháng virus Viêm gan B để giảm nguy cơ ung thư gan không?"],
      sources: "AASLD Practice Guidance on HCC (2023); GLOBOCAN Vietnam; Hướng dẫn chẩn đoán và điều trị Ung thư biểu mô tế bào gan – Bộ Y tế Việt Nam.",
      relatedNutrients: ["vitamin-d3"],
      relatedTips: [],
      relatedDrugs: ["drug-paracetamol-otc"]
    },
    {
      id: "lung-cancer",
      name: "Ung thư phổi (Phòng ngừa & Tầm soát LDCT)",
      enName: "Lung Cancer (Prevention & Screening)",
      icd: "ICD-11: 2C25",
      system: "Hô hấp – Miễn dịch",
      prevalenceLevel: "Rất phổ biến tại VN",
      evidenceGrade: "A",
      evidenceDetails: "Cai thuốc lá và tầm soát CT liều thấp (LDCT) hằng năm ở nhóm nguy cơ cao: Mức A–B (USPSTF).",
      epidemiology: {
        global: "Nguyên nhân tử vong hàng đầu do ung thư trên toàn cầu.",
        vietnam: "Đứng nhóm đầu về tỷ lệ mắc và tử vong tại Việt Nam, liên quan chặt tới hút thuốc lá chủ động, hút thuốc thụ động và ô nhiễm bụi mịn PM2.5.",
        riskGroups: "Người 50–80 tuổi có tiền sử hút ≥20 bao-năm (đang hút hoặc bỏ <15 năm), người tiếp xúc khói thuốc thụ động/amiăng lâu dài."
      },
      pathogenesis: "Khói thuốc lá và các tác nhân sinh ung thư đường thở gây đột biến DNA tế bào biểu mô phế quản – phế nang. Phát hiện sớm bằng CT ngực liều thấp (LDCT) giúp giảm tỷ lệ tử vong rõ rệt.",
      nonModifiable: ["Tuổi >50", "Tiền sử gia đình ung thư phổi", "Tiền sử xạ trị vùng ngực"],
      modifiable: ["Cai thuốc lá chủ động và thuốc lá điện tử", "Tránh hít khói thuốc thụ động", "Giảm phơi nhiễm bụi mịn PM2.5, khói bếp than và hóa chất công nghiệp"],
      symptoms: ["Ho kéo dài >3 tuần hoặc thay đổi tính chất cơn ho mạn tính", "Ho ra máu (dù chỉ vướng tia máu nhỏ)", "Khó thở tăng dần, khàn tiếng kéo dài >2 tuần, đau tức ngực", "Sụt cân không rõ nguyên nhân, viêm phổi tái diễn cùng một vị trí"],
      redFlags: ["Ho ra máu lượng nhiều hoặc khó thở dữ dội đột ngột (Gọi 115 ngay)", "Đau ngực cấp kèm sưng mặt/cổ/tĩnh mạch cổ nổi", "Ho kéo dài >3 tuần kèm sụt cân ở người >45 tuổi hoặc có hút thuốc"],
      diagnostics: ["Chụp CT ngực liều thấp (LDCT) hằng năm cho nhóm 50–80 tuổi hút ≥20 bao-năm (USPSTF Grade B)", "Chụp CT ngực cản quang, nội soi phế quản và sinh thiết mô bệnh học là tiêu chuẩn chẩn đoán xác định"],
      management: ["Cai thuốc lá hoàn toàn là biện pháp phòng ngừa hiệu quả nhất ở mọi lứa tuổi (Mức A)", "Sử dụng công cụ tính Bao-năm hút thuốc trong ứng dụng để kiểm tra tiêu chuẩn chụp tầm soát LDCT hằng năm (Mức B)", "Khám chuyên khoa Hô hấp / Ung bướu sớm nếu có ho kéo dài >3 tuần hoặc ho ra máu"],
      homeMonitoring: "Theo dõi tính chất cơn ho, cân nặng và dùng công cụ Bao-năm hút thuốc nếu từng hút thuốc.",
      doDont: {
        do: ["Đặt lịch cai thuốc lá có hỗ trợ y tế nếu khó bỏ", "Đeo khẩu trang lọc bụi mịn đạt chuẩn khi không khí ô nhiễm"],
        dont: ["Không chủ quan với ho ra tia máu dù chỉ xảy ra một lần", "Không chụp X-quang phổi thông thường để thay thế LDCT trong tầm soát nhóm nguy cơ cao"]
      },
      myths: [{ myth: "Không hút thuốc thì chắc chắn không bị ung thư phổi.", fact: "Tại châu Á, một tỷ lệ đáng kể ung thư phổi (đặc biệt ở phụ nữ) xảy ra ở người không hút thuốc do đột biến gen EGFR, khói thuốc thụ động và ô nhiễm không khí." }],
      doctorQuestions: ["Với số bao-năm hút thuốc của tôi, tôi có nên chụp CT ngực liều thấp (LDCT) tầm soát hằng năm không?", "Cơn ho kéo dài của tôi cần làm xét nghiệm hình ảnh nào để loại trừ nguyên nhân nguy hiểm?"],
      sources: "USPSTF Lung Cancer Screening Recommendation; WHO; Bộ Y tế Việt Nam.",
      relatedNutrients: ["vitamin-d3"],
      relatedTips: [],
      relatedDrugs: ["drug-corticosteroids"]
    },
    {
      id: "breast-cancer",
      name: "Ung thư vú (Tầm soát Nhũ ảnh chuẩn USPSTF 2024)",
      enName: "Breast Cancer (Early Detection & Screening)",
      icd: "ICD-11: 2C6Z",
      system: "Sinh sản – Lão khoa",
      prevalenceLevel: "Rất phổ biến ở nữ",
      evidenceGrade: "A",
      evidenceDetails: "Chụp nhũ ảnh (Mammography) mỗi 2 năm cho phụ nữ 40–74 tuổi: Mức B (USPSTF cập nhật 04/2024); Tự khám chỉ hỗ trợ nhận biết thay đổi bất thường (Đồng thuận).",
      epidemiology: {
        global: "Ung thư phổ biến nhất ở phụ nữ toàn cầu.",
        vietnam: "Đứng đầu trong các loại ung thư ở nữ giới Việt Nam, nhưng tỷ lệ chữa khỏi rất cao (>90%) nếu phát hiện ở giai đoạn sớm.",
        riskGroups: "Phụ nữ ≥40 tuổi, có mẹ/chị em ruột mắc ung thư vú hoặc mang đột biến BRCA1/2, mô vú dày."
      },
      pathogenesis: "Tăng sinh ác tính tế bào ống tuyến hoặc tiểu thùy vú. Nhũ ảnh phát hiện tổn thương vi vôi hóa từ 1–3 năm trước khi có thể sờ thấy khối u bằng tay.",
      nonModifiable: ["Giới tính nữ và tuổi tăng dần", "Đột biến gen BRCA1/BRCA2", "Tiền sử gia đình bậc 1 mắc ung thư vú/buồng trứng", "Có kinh sớm (<12 tuổi) hoặc mãn kinh muộn (>55 tuổi)"],
      modifiable: ["Duy trì cân nặng hợp lý sau mãn kinh", "Hạn chế tối đa rượu bia", "Vận động thể chất đều đặn ≥150 phút/tuần", "Nuôi con bằng sữa mẹ"],
      symptoms: ["Khối u cứng, không đau, bờ không đều ở vú hoặc vùng nách", "Da vú lõm, dày lên giống vỏ cam, đỏ hoặc bong vảy quanh núm vú", "Tụt núm vú mới xuất hiện hoặc tiết dịch máu một bên núm vú"],
      redFlags: ["Khối u vú mới xuất hiện cứng, cố định, phát triển nhanh", "Tiết dịch máu tự nhiên một bên núm vú hoặc tụt núm vú mới", "Da vùng vú sưng đỏ nóng lan nhanh giống viêm (cần loại trừ ung thư vú thể viêm)"],
      diagnostics: ["Chụp nhũ ảnh (Mammography) định kỳ mỗi 2 năm cho phụ nữ 40–74 tuổi (USPSTF 2024, Grade B; ≥75 tuổi mức I — trao đổi cá thể hóa)", "Siêu âm tuyến vú bổ trợ (hữu ích ở phụ nữ châu Á có mô vú dày) và sinh thiết lõi kim khi phát hiện tổn thương BI-RADS 4–5"],
      management: ["Chủ động chụp nhũ ảnh định kỳ từ tuổi 40 theo khuyến cáo USPSTF 2024; phụ nữ nguy cơ cao (BRCA/gia đình) trao đổi bác sĩ để tầm soát sớm hơn kèm MRI vú (Mức B)", "Khám chuyên khoa Tuyến vú / Ung bướu ngay khi sờ thấy khối bất thường kéo dài qua 1 chu kỳ kinh (Mức A)", "Duy trì lối sống vận động và hạn chế rượu bia (Mức A)"],
      homeMonitoring: "Nhận biết hình dáng tự nhiên của tuyến vú; nếu thấy khối lạ, lõm da hay tiết dịch bất thường thì đi khám sớm.",
      doDont: {
        do: ["Đặt lịch chụp nhũ ảnh định kỳ từ tuổi 40 mỗi 2 năm", "Giữ lại phim cũ để bác sĩ so sánh thay đổi qua các năm"],
        dont: ["Không đắp thuốc lá hay xoa bóp mạnh vào khối u vú chưa rõ bản chất", "Không trì hoãn khám chỉ vì khối u không gây đau"]
      },
      myths: [{ myth: "Khối u vú không đau thì chắc chắn là u lành.", fact: "Phần lớn khối u ung thư vú giai đoạn sớm KHÔNG gây đau; mọi khối mới xuất hiện đều cần siêu âm/nhũ ảnh đánh giá." }],
      doctorQuestions: ["Với mật độ mô vú và tiền sử gia đình của tôi, tôi nên chụp nhũ ảnh kết hợp siêu âm bao lâu một lần?", "Kết quả phân loại BI-RADS trên phiếu siêu âm/nhũ ảnh của tôi có ý nghĩa gì?"],
      sources: "USPSTF Breast Cancer Screening Recommendation (04/2024); WHO; Bộ Y tế Việt Nam.",
      relatedNutrients: ["vitamin-d3"],
      relatedTips: [],
      relatedDrugs: ["drug-cocs"]
    },
    {
      id: "colorectal-cancer",
      name: "Ung thư đại trực tràng (Tầm soát sớm từ tuổi 45)",
      enName: "Colorectal Cancer (Prevention & Screening)",
      icd: "ICD-11: 2B90",
      system: "Tiêu hóa",
      prevalenceLevel: "Phổ biến, đang trẻ hóa",
      evidenceGrade: "A",
      evidenceDetails: "Tầm soát từ tuổi 45–75 bằng nội soi đại tràng hoặc test tìm máu ẩn trong phân FIT: Mức A–B (USPSTF).",
      epidemiology: {
        global: "Đứng thứ 3 về tỷ lệ mắc và thứ 2 về tử vong do ung thư toàn cầu.",
        vietnam: "Tăng nhanh tại Việt Nam, đặc biệt ở đô thị với chế độ ăn ít chất xơ, nhiều thịt chế biến sẵn.",
        riskGroups: "Người ≥45 tuổi, có tiền sử gia đình mắc ung thư đại trực tràng/polyp tuyến, viêm loét đại tràng mạn, béo phì, hút thuốc, uống rượu."
      },
      pathogenesis: "Đa số tiến triển chậm (5–10 năm) từ polyp tuyến lành tính. Nội soi đại tràng cắt polyp sớm giúp NGĂN NGỪA trực tiếp ung thư hình thành.",
      nonModifiable: ["Tuổi ≥45", "Tiền sử gia đình bậc 1 mắc ung thư đại trực tràng", "Hội chứng di truyền (Lynch, FAP)", "Bệnh viêm ruột mạn (IBD)"],
      modifiable: ["Tăng chất xơ rau củ ngũ cốc nguyên hạt", "Giảm thịt đỏ và thịt chế biến sẵn (xúc xích, thịt nguội)", "Hạn chế rượu bia, không hút thuốc", "Vận động đều và kiểm soát vòng eo"],
      symptoms: ["Thay đổi thói quen đại tiện kéo dài >2–4 tuần (táo bón xen kẽ tiêu chảy, phân dẹt nhỏ)", "Đi ngoài ra máu đỏ sẫm hoặc nhầy máu (dễ nhầm với bệnh trĩ)", "Đau bụng âm ỉ, cảm giác mót rặn đi ngoài chưa hết", "Thiếu máu thiếu sắt không rõ nguyên nhân, sụt cân"],
      redFlags: ["Đi ngoài ra máu nhiều, choáng váng, đau bụng dữ dội kèm bí trung đại tiện (tắc ruột — Cấp cứu ngay)", "Đi ngoài ra máu mới xuất hiện ở người ≥40 tuổi (KHÔNG tự mặc định là trĩ)", "Thiếu máu thiếu sắt không giải thích được ở nam giới hoặc nữ sau mãn kinh"],
      diagnostics: ["Xét nghiệm tìm máu ẩn trong phân miễn dịch (FIT) hằng năm HOẶC Nội soi đại tràng toàn bộ mỗi 10 năm bắt đầu từ tuổi 45 (USPSTF Grade B 45–49t, Grade A 50–75t)", "Nội soi đại tràng kèm sinh thiết là tiêu chuẩn vàng chẩn đoán và cắt polyp"],
      management: ["Chủ động tầm soát từ tuổi 45 (hoặc sớm hơn 10 năm so với tuổi mắc của người thân bậc 1) bằng FIT hoặc nội soi đại tràng (Mức A)", "Ăn giàu chất xơ ≥25–30g/ngày, hạn chế thịt chế biến sẵn và rượu bia (Mức A)", "Khám tiêu hóa ngay nếu có thay đổi thói quen đi cầu hoặc đi ngoài ra máu kéo dài"],
      homeMonitoring: "Quan sát màu sắc, khuôn phân và ghi nhớ lịch lặp lại xét nghiệm FIT hằng năm hoặc lịch nội soi theo kết quả polyp.",
      doDont: {
        do: ["Nội soi đại tràng kiểm tra nếu trên 40 tuổi có đi ngoài ra máu", "Ăn nhiều rau củ, đậu hạt và vận động hằng ngày"],
        dont: ["Không tự mua thuốc đặt trĩ kéo dài khi chưa nội soi loại trừ tổn thương đại trực tràng", "Không bỏ qua kết quả xét nghiệm máu ẩn trong phân dương tính"]
      },
      myths: [{ myth: "Đi ngoài ra máu tươi chắc chắn chỉ là bệnh trĩ.", fact: "Trĩ và ung thư trực tràng có thể cùng tồn tại; người ≥40 tuổi đi ngoài ra máu cần nội soi đại tràng để loại trừ chắc chắn." }],
      doctorQuestions: ["Tôi nên chọn xét nghiệm máu ẩn trong phân FIT hằng năm hay nội soi đại tràng tầm soát?", "Nếu phát hiện polyp khi nội soi, tôi cần soi kiểm tra lại sau bao lâu?"],
      sources: "USPSTF Colorectal Cancer Screening; WHO/IARC; Bộ Y tế Việt Nam.",
      relatedNutrients: ["fiber", "calcium", "vitamin-d3"],
      relatedTips: ["fiber-first"],
      relatedDrugs: ["drug-nsaids"]
    },
    {
      id: "cervical-cancer",
      name: "Ung thư cổ tử cung (Vắc-xin HPV & Tầm soát Pap/hrHPV)",
      enName: "Cervical Cancer (HPV Prevention & Screening)",
      icd: "ICD-11: 2C77",
      system: "Sinh sản – Lão khoa",
      prevalenceLevel: "Phổ biến, phòng ngừa được",
      evidenceGrade: "A",
      evidenceDetails: "Tầm soát Pap mỗi 3 năm (21–29t) hoặc Pap 3 năm / hrHPV 5 năm (30–65t) và tiêm vắc-xin HPV: Mức A (USPSTF/WHO).",
      epidemiology: {
        global: "WHO đặt mục tiêu thanh toán ung thư cổ tử cung thông qua tiêm HPV, tầm soát và điều trị tổn thương tiền ung thư.",
        vietnam: "Một trong những ung thư phụ khoa phổ biến nhất tại Việt Nam nhưng gần như có thể phòng ngừa hoàn toàn.",
        riskGroups: "Phụ nữ nhiễm dai dẳng virus HPV nguy cơ cao (type 16, 18...), chưa tiêm vắc-xin HPV, không tầm soát định kỳ, hút thuốc lá."
      },
      pathogenesis: "Trên 95% ca bệnh do nhiễm dai dẳng virus HPV nguy cơ cao gây biến đổi tế bào tiền ung thư (CIN) trong nhiều năm trước khi tiến triển thành ung thư xâm lấn.",
      nonModifiable: ["Suy giảm miễn dịch (HIV, dùng thuốc ức chế miễn dịch)"],
      modifiable: ["Tiêm vắc-xin HPV sớm (tốt nhất từ 9–14 tuổi; mở rộng đến 26–45 tuổi theo tư vấn)", "Tầm soát Pap/hrHPV định kỳ theo độ tuổi", "Quan hệ tình dục an toàn", "Không hút thuốc lá"],
      symptoms: ["Giai đoạn tiền ung thư và sớm KHÔNG có triệu chứng", "Ra máu âm đạo bất thường (sau quan hệ tình dục, giữa kỳ kinh hoặc sau mãn kinh)", "Khí hư ra nhiều, có mùi hôi hoặc lẫn máu kéo dài", "Đau vùng chậu hoặc đau khi quan hệ"],
      redFlags: ["Ra máu âm đạo ồ ạt gây choáng váng, da xanh tái (Cấp cứu ngay)", "Ra máu âm đạo sau khi đã mãn kinh (phải khám phụ khoa sớm)", "Chảy máu lặp lại sau quan hệ tình dục"],
      diagnostics: ["Phụ nữ 21–29 tuổi: Xét nghiệm tế bào học cổ tử cung (Pap smear / ThinPrep) mỗi 3 năm (USPSTF Grade A)", "Phụ nữ 30–65 tuổi: Pap mỗi 3 năm, HOẶC xét nghiệm hrHPV mỗi 5 năm, HOẶC đồng xét nghiệm (Co-testing) mỗi 5 năm (USPSTF Grade A)"],
      management: ["Tiêm phòng vắc-xin HPV theo lịch Bộ Y tế VN / WHO (Mức A)", "Duy trì tầm soát định kỳ ngay cả khi ĐÃ tiêm vắc-xin HPV vì vắc-xin không phủ 100% mọi chủng (Mức A)", "Điều trị triệt để tổn thương tiền ung thư nếu phát hiện sớm"],
      homeMonitoring: "Lưu lại ngày làm Pap/hrHPV gần nhất để không bỏ sót chu kỳ 3–5 năm.",
      doDont: {
        do: ["Đi làm xét nghiệm Pap/hrHPV ngoài kỳ kinh nguyệt, tránh đặt thuốc âm đạo 48h trước khám", "Tiêm vắc-xin HPV cho trẻ vị thành niên theo khuyến cáo"],
        dont: ["Không thụt rửa sâu âm đạo trước khi đi lấy mẫu xét nghiệm", "Không bỏ qua triệu chứng ra máu sau mãn kinh"]
      },
      myths: [{ myth: "Đã tiêm vắc-xin HPV rồi thì không cần tầm soát Pap nữa.", fact: "Vắc-xin phòng được các chủng nguy cơ cao phổ biến nhất nhưng không bao phủ tất cả các chủng; vẫn cần tầm soát định kỳ theo tuổi." }],
      doctorQuestions: ["Ở độ tuổi của tôi, tôi nên làm xét nghiệm Pap, hrHPV hay đồng xét nghiệm (Co-testing)?", "Nếu kết quả HPV dương tính nhưng tế bào bình thường, tôi cần theo dõi lại sau bao lâu?"],
      sources: "USPSTF Cervical Cancer Screening (Grade A); WHO Cervical Cancer Elimination; Bộ Y tế Việt Nam.",
      relatedNutrients: ["vitamin-b9"],
      relatedTips: [],
      relatedDrugs: ["drug-cocs"]
    },
    {
      id: "thalassemia",
      name: "Tan máu bẩm sinh (Thalassemia — Sàng lọc Tiền hôn nhân)",
      enName: "Thalassemia (Alpha & Beta Thalassemia)",
      icd: "ICD-11: 3A50",
      system: "Da liễu & Huyết học",
      prevalenceLevel: "Rất phổ biến tại VN",
      evidenceGrade: "A",
      evidenceDetails: "Sàng lọc công thức máu (MCV/MCH) + điện di huyết sắc tố tiền hôn nhân & thai kỳ: Mức A (Bộ Y tế VN / WHO).",
      epidemiology: {
        global: "Bệnh di truyền đơn gen phổ biến nhất toàn cầu, tập trung cao ở Đông Nam Á.",
        vietnam: "Ước tính trên 13% dân số Việt Nam mang gen bệnh Thalassemia (cao hơn nhiều ở một số vùng dân tộc thiểu số), phần lớn người mang gen hoàn toàn khỏe mạnh không biết mình mang gen.",
        riskGroups: "Các cặp đôi chuẩn bị kết hôn hoặc mang thai (đặc biệt khi cả hai cùng mang gen bệnh — mỗi lần sinh có 25% nguy cơ sinh con mắc thể nặng)."
      },
      pathogenesis: "Đột biến gen tổng hợp chuỗi alpha hoặc beta globin làm hồng cầu nhỏ, nhược sắc và dễ vỡ. Người mang gen (thể ẩn) sống bình thường nhưng có thể truyền gen cho con.",
      nonModifiable: ["Di truyền lặn trên nhiễm sắc thể thường từ cha và mẹ"],
      modifiable: ["Xét nghiệm sàng lọc tiền hôn nhân và trước sinh để chủ động tư vấn di truyền", "Tuyệt đối không tự ý uống viên sắt kéo dài ở người Thalassemia khi chưa kiểm tra Ferritin"],
      symptoms: ["Thể mang gen (ẩn): thường KHÔNG có triệu chứng, chỉ phát hiện tình cờ hồng cầu nhỏ (MCV <80 fL, MCH <27 pg)", "Thể trung gian/nặng: thiếu máu mạn, da xanh, vàng mắt nhẹ, mệt mỏi, gan lách to, chậm phát triển ở trẻ em"],
      redFlags: ["Trẻ nhỏ da xanh xao tiến triển, bú kém, bụng to dần (gan lách to) hoặc vàng da kéo dài cần khám Huyết học ngay", "Cả hai vợ chồng có chỉ số MCV <80 fL hoặc MCH <27 pg khi đang mang thai cần tư vấn tiền sản sớm"],
      diagnostics: ["Tổng phân tích tế bào máu ngoại vi: chú ý chỉ số MCV <80 fL và MCH <27 pg (gợi ý cần tầm soát tiếp)", "Định lượng Ferritin (phân biệt với thiếu máu thiếu sắt), Điện di huyết sắc tố (Hb electrophoresis) và xét nghiệm gen Thalassemia"],
      management: ["Mọi cặp đôi tại Việt Nam nên làm xét nghiệm công thức máu tầm soát tiền hôn nhân hoặc ngay lần khám thai đầu tiên (Mức A — Bộ Y tế VN)", "Người mắc hoặc mang gen Thalassemia KHÔNG tự ý bổ sung sắt nếu không có thiếu sắt thực sự (Ferritin thấp) vì dễ gây quá tải sắt làm hỏng gan, tim (Mức A)", "Thể nặng cần theo dõi chuyên khoa Huyết học định kỳ (truyền máu, thải sắt)"],
      homeMonitoring: "Lưu giữ kết quả điện di huyết sắc tố và xét nghiệm gen trong hồ sơ gia đình.",
      doDont: {
        do: ["Kiểm tra Ferritin trước khi uống bất kỳ viên bổ sắt nào nếu bạn có MCV thấp", "Tư vấn di truyền trước khi mang thai nếu cả hai vợ chồng cùng mang gen"],
        dont: ["Không tự ý mua thuốc bổ máu chứa sắt uống kéo dài chỉ vì thấy Hb hơi thấp"]
      },
      myths: [{ myth: "Thấy thiếu máu (Hb thấp) là cứ mua viên sắt về uống.", fact: "Ở Việt Nam rất nhiều người có hồng cầu nhỏ do Thalassemia chứ không thiếu sắt; uống sắt thừa sẽ tích tụ gây xơ gan và suy tim." }],
      doctorQuestions: ["Chỉ số MCV và MCH của tôi thấp là do thiếu sắt hay mang gen Thalassemia?", "Vợ/chồng tôi có cần làm thêm điện di huyết sắc tố hoặc xét nghiệm gen không?"],
      sources: "Hướng dẫn sàng lọc, chẩn đoán và điều trị bệnh Thalassemia – Bộ Y tế Việt Nam; Thalassemia International Federation.",
      relatedNutrients: ["vitamin-b9", "iron"],
      relatedTips: [],
      relatedDrugs: ["drug-paracetamol-otc"]
    },
    {
      id: "postpartum-depression",
      name: "Trầm cảm sau sinh (Postpartum Depression)",
      enName: "Postpartum Depression (Perinatal Depression)",
      icd: "ICD-11: 6E20",
      system: "Thần kinh – Giấc ngủ",
      prevalenceLevel: "Phổ biến sau sinh",
      evidenceGrade: "A",
      evidenceDetails: "Sàng lọc bằng thang điểm Edinburgh (EPDS), tâm lý trị liệu (CBT/IPT) và thuốc an toàn cho con bú khi cần: Mức A (ACOG/NICE/USPSTF).",
      epidemiology: {
        global: "Ảnh hưởng khoảng 10–15% phụ nữ sau sinh (khác với cảm xúc buồn thoáng qua 'baby blues' tự hết sau 2 tuần).",
        vietnam: "Rất thường bị bỏ sót do áp lực chăm con, thiếu ngủ kéo dài và định kiến xã hội.",
        riskGroups: "Tiền sử trầm cảm/lo âu, thiếu sự hỗ trợ gia đình, sinh khó/con hay quấy khóc, mất ngủ kéo dài sau sinh."
      },
      pathogenesis: "Sụt giảm đột ngột hormone Estrogen/Progesterone sau sinh kết hợp thiếu ngủ mạn tính, kiệt sức và áp lực tâm lý làm rối loạn chất dẫn truyền thần kinh.",
      nonModifiable: ["Tiền sử trầm cảm hoặc rối loạn lo âu trước đó", "Nhạy cảm với biến động nội tiết sau sinh"],
      modifiable: ["Chia sẻ ca chăm con ban đêm để mẹ có ít nhất 4–5 giờ ngủ liền mạch", "Sàng lọc sớm bằng thang điểm EPDS tại tuần 2–6 sau sinh", "Hỗ trợ tâm lý trị liệu và điều trị sớm"],
      symptoms: ["Buồn bã, trống rỗng, khóc nhiều kéo dài >2 tuần sau sinh", "Mất hứng thú với mọi việc, cảm giác tội lỗi, thấy mình là 'người mẹ tệ'", "Lo âu quá mức về an toàn của bé, mất ngủ ngay cả khi bé đã ngủ", "Kiệt sức, khó gắn kết với con, dễ cáu gắt hoặc thu mình"],
      redFlags: ["Có ý nghĩ tự làm hại bản thân hoặc làm hại em bé (Cấp cứu Tâm thần ngay / Gọi 115, không để mẹ ở một mình)", "Ảo giác, hoang tưởng, nói nhảm, kích động mạnh (Loạn thần sau sinh — Cấp cứu tuyệt đối)", "Buồn bã, mất ngủ kéo dài >2 tuần không cải thiện"],
      diagnostics: ["Thang sàng lọc Trầm cảm sau sinh Edinburgh (EPDS ≥10–13 điểm cần đánh giá chuyên sâu)", "Loại trừ nguyên nhân thực thể đi kèm như suy giáp sau sinh (TSH) và thiếu máu thiếu sắt (Hb, Ferritin)"],
      management: ["Trầm cảm sau sinh là bệnh lý y khoa CÓ THỂ CHỮA KHỎI, hoàn toàn không phải sự yếu đuối (Mức A)", "Tâm lý trị liệu (CBT, trị liệu tương tác cá nhân IPT) là lựa chọn đầu tay cho mức nhẹ–trung bình (Mức A — ACOG/NICE)", "Trường hợp trung bình–nặng: bác sĩ tâm thần kê nhóm thuốc SSRI có dữ liệu an toàn khi cho con bú (như Sertraline) (Mức A)"],
      homeMonitoring: "Người thân cần chủ động quan sát giấc ngủ, cảm xúc của sản phụ trong 12 tháng đầu sau sinh.",
      doDont: {
        do: ["Chia sẻ thẳng thắn cảm xúc với chồng/người thân và bác sĩ", "Sắp xếp người trông bé để mẹ được ngủ đủ giấc và nghỉ ngơi"],
        dont: ["Không chỉ trích hay nói 'ai đẻ chẳng thế, cố lên'", "Không tự chịu đựng một mình khi có suy nghĩ tiêu cực kéo dài"]
      },
      myths: [{ myth: "Mẹ uống thuốc điều trị trầm cảm thì bắt buộc phải cai sữa mẹ.", fact: "Một số thuốc nhóm SSRI (như Sertraline) truyền qua sữa mẹ với lượng cực nhỏ và được ACOG/NICE đánh giá an toàn khi cho con bú dưới sự theo dõi của bác sĩ." }],
      doctorQuestions: ["Tình trạng của tôi là 'baby blues' thoáng qua hay Trầm cảm sau sinh cần điều trị?", "Tôi nên kiểm tra thêm tuyến giáp (TSH) và sắt dự trữ (Ferritin) không?"],
      sources: "ACOG Clinical Practice Guideline on Perinatal Mental Health (2023); NICE Antenatal and Postnatal Mental Health; WHO.",
      relatedNutrients: ["iron", "omega3", "vitamin-d3"],
      relatedTips: [],
      relatedDrugs: ["drug-ssri-snri"]
    },
    {
      id: "vaginitis",
      name: "Viêm âm đạo thường gặp (Nấm, Vi khuẩn & Trùng roi)",
      enName: "Vulvovaginitis (Candidiasis, Bacterial Vaginosis, Trichomoniasis)",
      icd: "ICD-11: GA02",
      system: "Sinh sản – Lão khoa",
      prevalenceLevel: "Rất phổ biến ở nữ",
      evidenceGrade: "A",
      evidenceDetails: "Chẩn đoán phân biệt nguyên nhân qua soi tươi/pH trước khi đặt thuốc: Mức A (CDC STI Guidelines).",
      epidemiology: {
        global: "Nguyên nhân phổ biến nhất khiến phụ nữ đi khám phụ khoa.",
        vietnam: "Rất hay tái phát do thói quen tự mua viên đặt phối hợp không đúng căn nguyên và thụt rửa sâu âm đạo.",
        riskGroups: "Phụ nữ sau dùng kháng sinh phổ rộng, thai kỳ, đái tháo đường kiểm soát kém, thói quen thụt rửa âm đạo."
      },
      pathogenesis: "Mất cân bằng hệ lợi khuẩn Lactobacillus âm đạo tạo điều kiện cho nấm Candida, vi khuẩn kỵ khí (BV) hoặc trùng roi Trichomonas phát triển. Mỗi tác nhân cần thuốc đặc hiệu khác nhau.",
      nonModifiable: ["Thay đổi nội tiết thai kỳ hoặc mãn kinh"],
      modifiable: ["Không thụt rửa sâu bên trong âm đạo", "Mặc đồ lót cotton thoáng khí, giữ khô ráo", "Kiểm soát tốt đường huyết nếu bị đái tháo đường", "Quan hệ tình dục an toàn"],
      symptoms: ["Viêm do nấm Candida: ngứa rát nhiều, khí hư trắng đục vón cục như bã đậu, không hôi", "Viêm do vi khuẩn (BV): khí hư trắng xám loãng, mùi tanh cá rõ hơn sau quan hệ", "Trùng roi (Trichomonas): khí hư vàng xanh có bọt, mùi hôi, tiểu buốt"],
      redFlags: ["Đau bụng dưới dữ dội kèm sốt cao >38,5°C, buồn nôn (nghi viêm vùng chậu PID — Khám cấp cứu)", "Viêm âm đạo ở phụ nữ đang mang thai (cần khám sản khoa chọn thuốc an toàn, tránh sinh non)", "Tái phát ≥4 lần/năm (cần xét nghiệm đường huyết và nuôi cấy định danh nấm)"],
      diagnostics: ["Khám phụ khoa, đo pH âm đạo và soi tươi dịch âm đạo dưới kính hiển vi để phân biệt chính xác Nấm vs Vi khuẩn vs Trùng roi (CDC)"],
      management: ["Điều trị đúng nguyên nhân sau khi xác định tác nhân (thuốc kháng nấm cho Candida vs kháng sinh đặc hiệu cho BV/Trichomonas) (Mức A — CDC)", "Với Trùng roi (Trichomonas): cần điều trị đồng thời cả bạn tình để tránh tái nhiễm (Mức A)", "Rửa nhẹ vùng ngoài bằng nước sạch hoặc dung dịch dịu nhẹ không mùi, không thụt rửa sâu"],
      homeMonitoring: "Theo dõi màu sắc, mùi khí hư và đi khám nếu triệu chứng không hết sau liệu trình.",
      doDont: {
        do: ["Vệ sinh từ trước ra sau sau khi đi vệ sinh", "Đi khám soi tươi khí hư nếu triệu chứng lần đầu hoặc hay tái phát"],
        dont: ["Không tự ý thụt rửa sâu âm đạo bằng lá trầu không, muối đặc hay dung dịch sát khuẩn mạnh", "Không dùng lại đơn thuốc đặt cũ khi tính chất khí hư khác trước"]
      },
      myths: [{ myth: "Thụt rửa sâu bên trong âm đạo mỗi ngày sẽ sạch và hết viêm.", fact: "Âm đạo có cơ chế tự làm sạch nhờ lợi khuẩn Lactobacillus; thụt rửa sâu tiêu diệt lợi khuẩn và làm viêm nhiễm nặng, tái phát dai dẳng hơn." }],
      doctorQuestions: ["Kết quả soi tươi của tôi thuộc loại nấm, vi khuẩn hay trùng roi?", "Bạn tình của tôi có cần điều trị cùng đợt này không?"],
      sources: "CDC STI Treatment Guidelines; ACOG; Bộ Y tế Việt Nam.",
      relatedNutrients: ["probiotics"],
      relatedTips: [],
      relatedDrugs: ["drug-macrolide-betalactam"]
    },
    {
      id: "measles",
      name: "Bệnh Sởi (Phòng ngừa vắc-xin & Bổ sung Vitamin A)",
      enName: "Measles (Rubeola)",
      icd: "ICD-11: 1F03",
      system: "Truyền nhiễm phổ biến",
      prevalenceLevel: "Dễ bùng phát dịch",
      evidenceGrade: "A",
      evidenceDetails: "Tiêm đủ 2 mũi vắc-xin sởi (9 tháng & 18 tháng) và bổ sung Vitamin A liều cao khi mắc bệnh: Mức A (WHO/BYT).",
      epidemiology: {
        global: "Một trong những bệnh truyền nhiễm dễ lây lan nhất qua đường hô hấp.",
        vietnam: "Có chu kỳ bùng phát dịch tại cộng đồng có khoảng trống tiêm chủng; Bộ Y tế duy trì chiến dịch tiêm bù vắc-xin sởi theo QĐ 2780/QĐ-BYT.",
        riskGroups: "Trẻ chưa tiêm đủ 2 mũi vắc-xin sởi, trẻ <9 tháng tuổi, trẻ suy dinh dưỡng hoặc suy giảm miễn dịch."
      },
      pathogenesis: "Virus sởi lây qua giọt bắn và không khí, gây suy giảm miễn dịch tạm thời kéo dài nhiều tuần nên dễ biến chứng viêm phổi, viêm tai giữa, tiêu chảy nặng và viêm não.",
      nonModifiable: ["Trẻ nhỏ chưa đến tuổi tiêm mũi 1 (<9 tháng)"],
      modifiable: ["Tiêm đủ 2 mũi vắc-xin sởi theo lịch TCMR (mũi 1 lúc 9 tháng, mũi 2 lúc 18 tháng)", "Cách ly người bệnh ít nhất 4 ngày sau khi phát ban"],
      symptoms: ["Sốt cao liên tục 39–40°C kèm bộ ba viêm long: ho khan, chảy mũi, mắt đỏ chảy nước mắt", "Hạt Koplik trắng nhỏ ở niêm mạc má (giai đoạn sớm)", "Phát ban đỏ mịn mọc theo thứ tự đặc trưng: sau tai → mặt → cổ → thân mình → tay chân; khi bay để lại vết thâm 'vằn da hổ'"],
      redFlags: ["Trẻ thở nhanh, rút lõm lồng ngực, tím tái (biến chứng viêm phổi nặng — Cấp cứu ngay)", "Li bì khó đánh thức, co giật, nôn nhiều (biến chứng viêm não — Gọi 115 ngay)", "Sốt vẫn cao trở lại khi ban đã bay hết hoặc tiêu chảy mất nước nặng"],
      diagnostics: ["Chẩn đoán lâm sàng theo đặc điểm sốt + viêm long + phát ban theo thứ tự, khẳng định bằng xét nghiệm huyết thanh IgM Sởi (Bộ Y tế VN)"],
      management: ["Không có thuốc kháng virus đặc hiệu; chăm sóc hỗ trợ hạ sốt bằng Paracetamol đúng liều, bù nước Oresol, dinh dưỡng đủ đạm và vệ sinh mắt mũi sạch (Mức A)", "Bổ sung Vitamin A liều cao theo phác đồ tuổi của WHO/Bộ Y tế VN (2 ngày liên tiếp) giúp giảm mạnh tỷ lệ tử vong và biến chứng mù lòa do loét giác mạc (Mức A)", "Tiêm đủ 2 mũi vắc-xin sởi đạt hiệu quả bảo vệ >97% (Mức A)"],
      homeMonitoring: "Đếm nhịp thở của trẻ khi ngủ, theo dõi ăn uống, nước tiểu và dấu hiệu sốt quay lại.",
      doDont: {
        do: ["Đưa trẻ đi khám sớm để được bác sĩ cấp Vitamin A đúng liều tuổi", "Tắm nhanh bằng nước ấm trong phòng kín gió, vệ sinh sạch để tránh nhiễm trùng da"],
        dont: ["Không kiêng tắm, kiêng gió quá mức hay ủ kín nhiều lớp quần áo gây sốt cao co giật", "Không tự ý dùng kháng sinh hay corticoid khi chưa có chỉ định bác sĩ"]
      },
      myths: [{ myth: "Trẻ bị sởi phải kiêng nước, kiêng tắm tuyệt đối để ban mọc hết.", fact: "Kiêng tắm làm mồ hôi và vi khuẩn tích tụ dễ gây nhiễm trùng da, viêm phổi; cần lau rửa/tắm nhanh nước ấm nơi kín gió." }],
      doctorQuestions: ["Con tôi cần uống Vitamin A liều bao nhiêu theo độ tuổi trong đợt sởi này?", "Những dấu hiệu biến chứng viêm phổi nào cần đưa trẻ nhập viện ngay?"],
      sources: "Hướng dẫn chẩn đoán và điều trị bệnh Sởi – Bộ Y tế Việt Nam; WHO Measles Fact Sheet; QĐ 2780/QĐ-BYT.",
      relatedNutrients: ["vitamin-a", "zinc"],
      relatedTips: ["first-aid-fever-dengue", "first-aid-ors-diarrhea"],
      relatedDrugs: ["drug-paracetamol-otc"]
    },
    {
      id: "chickenpox",
      name: "Bệnh Thủy đậu (Varicella)",
      enName: "Chickenpox (Varicella)",
      icd: "ICD-11: 1E90",
      system: "Truyền nhiễm phổ biến",
      prevalenceLevel: "Phổ biến theo mùa",
      evidenceGrade: "A",
      evidenceDetails: "Vắc-xin thủy đậu 2 liều phòng bệnh hiệu quả; hạ sốt bằng Paracetamol, TRÁNH Aspirin/Ibuprofen: Mức A (CDC/NHS/BYT).",
      epidemiology: {
        global: "Bệnh rất dễ lây do virus Varicella-Zoster (VZV), thường lành tính ở trẻ khỏe mạnh nhưng có thể nặng ở người lớn, thai phụ và người suy giảm miễn dịch.",
        vietnam: "Thường gia tăng mạnh vào mùa Đông – Xuân (tháng 2–5).",
        riskGroups: "Trẻ em chưa tiêm vắc-xin, người lớn chưa từng mắc, phụ nữ mang thai (nguy cơ biến chứng viêm phổi và ảnh hưởng thai nhi)."
      },
      pathogenesis: "Virus VZV lây qua đường hô hấp và dịch mụn nước. Sau khi khỏi, virus ngủ yên ở hạch thần kinh cảm giác và có thể tái hoạt sau nhiều năm thành bệnh Zona thần kinh.",
      nonModifiable: ["Suy giảm miễn dịch hoặc đang mang thai"],
      modifiable: ["Tiêm đủ 2 mũi vắc-xin thủy đậu", "Cách ly đến khi toàn bộ nốt mụn nước đóng vảy khô hoàn toàn"],
      symptoms: ["Sốt nhẹ–vừa, mệt mỏi 1–2 ngày trước phát ban", "Mụn nước trong như giọt sương trên nền da đỏ, mọc nhiều đợt nên trên cùng vùng da có đủ: nốt đỏ, mụn nước trong, mụn đục và vảy khô", "Ngứa nhiều, mọc cả ở da đầu và niêm mạc miệng"],
      redFlags: ["Khó thở, thở nhanh, đau ngực, ho nhiều (viêm phổi thủy đậu — Cấp cứu ngay)", "Đau đầu dữ dội, cứng gáy, đi loạng choạng, lơ mơ hoặc co giật (viêm não)", "Nốt mụn sưng đỏ nóng lan rộng, chảy mủ, sốt cao trở lại (bội nhiễm da nặng)", "Phụ nữ mang thai hoặc trẻ sơ sinh mắc thủy đậu cần khám viện ngay"],
      diagnostics: ["Chẩn đoán chủ yếu dựa vào lâm sàng đặc trưng (mụn nước đa lứa tuổi, rải rác toàn thân và da đầu)"],
      management: ["Hạ sốt CHỈ DÙNG Paracetamol đúng liều; TUYỆT ĐỐI CẤM Aspirin (nguy cơ Hội chứng Reye) và TRÁNH Ibuprofen (tăng nguy cơ nhiễm trùng mô mềm nặng do liên cầu) (Mức A — CDC/NHS)", "Giữ da sạch, cắt ngắn móng tay, tắm nhẹ nước ấm không làm vỡ mụn nước; chấm dung dịch sát khuẩn dịu nhẹ (Xanh methylen) lên nốt đã vỡ", "Người lớn, thanh thiếu niên ≥12 tuổi, thai phụ hoặc người suy giảm miễn dịch cần khám sớm trong 24 giờ đầu để cân nhắc thuốc kháng virus Acyclovir (Mức A)"],
      homeMonitoring: "Kiểm tra dấu hiệu bội nhiễm da, nhịp thở và cách ly khoảng 7–10 ngày đến khi khô vảy hoàn toàn.",
      doDont: {
        do: ["Tắm rửa nhẹ nhàng hằng ngày bằng nước sạch để giảm ngứa và tránh nhiễm trùng", "Cắt ngắn móng tay cho trẻ để tránh gãi vỡ mụn nước gây sẹo"],
        dont: ["Không dùng Aspirin hoặc Ibuprofen để hạ sốt khi bị thủy đậu", "Không tắm nước gốc rạ, lá cây không sạch hoặc bôi thuốc mỡ chứa corticoid"]
      },
      myths: [{ myth: "Bị thủy đậu phải kiêng tắm và uống nước gốc rạ mới nhanh khỏi.", fact: "Kiêng tắm làm tăng nguy cơ bội nhiễm vi khuẩn gây sẹo lõm và nhiễm trùng huyết; tắm nhẹ bằng nước sạch mới an toàn." }],
      doctorQuestions: ["Trường hợp của tôi/con tôi có cần uống thuốc kháng virus Acyclovir trong 24 giờ đầu không?", "Tôi nên bôi thuốc gì để giảm ngứa mà không gây nhiễm trùng mụn nước?"],
      sources: "CDC Chickenpox Guidelines; NHS; Bộ Y tế Việt Nam.",
      relatedNutrients: ["vitamin-c", "zinc"],
      relatedTips: ["first-aid-fever-dengue"],
      relatedDrugs: ["drug-paracetamol-otc", "drug-nsaids"]
    },
    {
      id: "neonatal-jaundice",
      name: "Vàng da sơ sinh (Phân biệt Sinh lý vs Bệnh lý)",
      enName: "Neonatal Jaundice (Hyperbilirubinemia)",
      icd: "ICD-11: KA87",
      system: "Nhi khoa",
      prevalenceLevel: "Rất phổ biến ở trẻ sơ sinh",
      evidenceGrade: "A",
      evidenceDetails: "Sàng lọc Bilirubin, chiếu đèn chuyên dụng theo ngưỡng giờ tuổi và KHÔNG phơi nắng thay điều trị: Mức A (AAP 2022 / WHO / BYT).",
      epidemiology: {
        global: "Gặp ở khoảng 60% trẻ đủ tháng và 80% trẻ sinh non trong tuần đầu sau sinh.",
        vietnam: "Phần lớn là vàng da sinh lý tự hết, nhưng chậm phát hiện vàng da bệnh lý có thể gây biến chứng vàng da nhân não để lại di chứng thần kinh vĩnh viễn.",
        riskGroups: "Trẻ sinh non (<38 tuần), bất đồng nhóm máu mẹ–con (ABO, Rh), thiếu men G6PD, trẻ bú kém mất nước, bướu huyết thanh."
      },
      pathogenesis: "Hồng cầu thai nhi vỡ nhanh sau sinh tạo nhiều Bilirubin trong khi gan trẻ sơ sinh chưa trưởng thành để chuyển hóa hết. Nếu Bilirubin tự do quá cao sẽ thấm qua hàng rào máu não.",
      nonModifiable: ["Sinh non", "Bất đồng nhóm máu mẹ–con", "Thiếu men G6PD bẩm sinh"],
      modifiable: ["Cho trẻ bú mẹ sớm và đủ cữ (8–12 cữ/ngày) giúp đào thải Bilirubin qua phân su", "Quan sát da trẻ dưới ánh sáng tự nhiên mỗi ngày trong 2 tuần đầu"],
      symptoms: ["Da và củng mạc mắt vàng theo trình tự từ mặt → ngực → bụng → đùi → lòng bàn tay, bàn chân", "Vàng da sinh lý: xuất hiện sau 24 giờ tuổi, mức độ nhẹ (chủ yếu mặt/ngực), trẻ bú tốt, tự hết sau 7–10 ngày", "Vàng da bệnh lý: xuất hiện sớm <24 giờ sau sinh, vàng đậm lan nhanh xuống bụng/chân/lòng bàn tay chân, hoặc kéo dài >14 ngày"],
      redFlags: ["Trẻ vàng da xuất hiện TRONG 24 GIỜ ĐẦU sau sinh (Khám cấp cứu sơ sinh ngay)", "Vàng đậm lan tới bụng, đùi hoặc lòng bàn tay, bàn chân", "Trẻ lừ đừ, bỏ bú, khóc thét, ưỡn cổ, co giật (dấu hiệu tổn thương não cấp — Gọi 115 ngay)", "Vàng da kéo dài >14 ngày ở trẻ đủ tháng hoặc đi ngoài phân bạc màu trắng/xám (nghi teo đường mật bẩm sinh)"],
      diagnostics: ["Đo Bilirubin qua da (TcB) sàng lọc và định lượng Bilirubin toàn phần/trực tiếp trong máu đối chiếu biểu đồ theo giờ tuổi (AAP 2022)"],
      management: ["Chiếu đèn ánh sáng xanh chuyên dụng tại cơ sở y tế là phương pháp điều trị chuẩn, an toàn và hiệu quả nhất (Mức A — AAP 2022)", "Cho trẻ bú mẹ tích cực 8–12 lần/ngày (không cần ngừng sữa mẹ trừ chỉ định đặc biệt) (Mức A)", "TUYỆT ĐỐI KHÔNG tự phơi nắng tại nhà để chữa vàng da bệnh lý vì không đủ phổ ánh sáng điều trị, gây cháy nắng và làm chậm trễ giờ vàng chiếu đèn (Mức A)"],
      homeMonitoring: "Ấn nhẹ ngón tay lên vùng trán, ngực và đùi trẻ dưới ánh sáng ban ngày mỗi ngày trong 14 ngày đầu; theo dõi màu phân và số tã ướt.",
      doDont: {
        do: ["Cho bé bú mẹ đầy đủ để đi phân su nhanh", "Đưa bé khám ngay nếu vàng lan xuống quá rốn hoặc kéo dài quá 2 tuần"],
        dont: ["Không phơi nắng giữa trưa để trị vàng da sơ sinh", "Không cho trẻ sơ sinh uống nước lọc, nước đường hay thuốc nam"]
      },
      myths: [{ myth: "Trẻ sơ sinh vàng da cứ bế ra phơi nắng sáng là sẽ khỏi.", fact: "AAP và Bộ Y tế VN khẳng định phơi nắng KHÔNG phải biện pháp điều trị vàng da vì cường độ ánh sáng xanh không đủ và dễ gây bỏng da, mất nước, làm bỏ lỡ thời điểm chiếu đèn an toàn." }],
      doctorQuestions: ["Chỉ số Bilirubin của bé hiện tại có gần ngưỡng cần chiếu đèn theo giờ tuổi không?", "Màu phân của bé như thế nào là bất thường cần quay lại khám ngay?"],
      sources: "AAP Clinical Practice Guideline: Management of Hyperbilirubinemia in the Newborn (2022); WHO; Bộ Y tế Việt Nam.",
      relatedNutrients: ["vitamin-d3"],
      relatedTips: [],
      relatedDrugs: []
    },
    {
      id: "helminthiasis",
      name: "Nhiễm giun sán đường ruột phổ biến",
      enName: "Soil-Transmitted Helminthiasis (Intestinal Worms)",
      icd: "ICD-11: 1F6Z",
      system: "Truyền nhiễm phổ biến",
      prevalenceLevel: "Phổ biến tại VN",
      evidenceGrade: "A",
      evidenceDetails: "Tẩy giun định kỳ bằng Albendazole / Mebendazole cho trẻ ≥12 tháng & người lớn vùng lưu hành: Mức A (WHO / Bộ Y tế VN).",
      epidemiology: {
        global: "Hơn 1,5 tỷ người nhiễm giun truyền qua đất (giun đũa, giun tóc, giun móc) tại các vùng nhiệt đới.",
        vietnam: "Phổ biến ở cả trẻ em và người lớn do khí hậu nóng ẩm, thói quen ăn rau sống, gỏi cá, tiết canh hoặc tiếp xúc đất.",
        riskGroups: "Trẻ mầm non/tiểu học, người làm nông tiếp xúc đất, người hay ăn đồ tái sống (gỏi cá, rau thủy sinh chưa chín, thịt tái)."
      },
      pathogenesis: "Trứng giun/ấu trùng sán xâm nhập qua đường tiêu hóa (thức ăn, tay bẩn) hoặc xuyên qua da chân trần (giun móc), gây rối loạn tiêu hóa, thiếu máu thiếu sắt và chậm lớn ở trẻ em.",
      nonModifiable: ["Môi trường khí hậu nhiệt đới nóng ẩm thuận lợi cho trứng giun tồn tại"],
      modifiable: ["Tẩy giun định kỳ mỗi 6 tháng", "Ăn chín uống sôi, tuyệt đối không ăn gỏi cá/tiết canh/thịt tái", "Rửa tay bằng xà phòng trước ăn và sau đi vệ sinh", "Mang giày dép khi đi trên đất"],
      symptoms: ["Đa số nhiễm nhẹ không có triệu chứng rõ", "Đau bụng âm ỉ quanh rốn, đầy hơi, rối loạn tiêu hóa", "Ngứa hậu môn về đêm (đặc trưng giun kim ở trẻ nhỏ)", "Da xanh xao thiếu máu kéo dài (giun móc), chậm tăng cân, nổi mề đay tái diễn (sán chó/ấu trùng sán)"],
      redFlags: ["Đau bụng dữ dội từng cơn, nôn ói liên tục, bụng chướng (nguy cơ tắc ruột do búi giun — Cấp cứu ngay)", "Đau đầu dữ dội, co giật, yếu liệt ở người có thói quen ăn thịt tái/rau sống (nghi ấu trùng sán lợn não)", "Sốt cao, đau hạ sườn phải (nghi sán lá gan lớn)"],
      diagnostics: ["Soi phân tìm trứng giun/sán (tiêu chuẩn chẩn đoán giun đường ruột)", "Xét nghiệm huyết thanh ELISA khi nghi nhiễm ký sinh trùng mô (sán lá gan lớn, giun đũa chó Toxocara) kèm tăng bạch cầu ái toan"],
      management: ["Tẩy giun định kỳ mỗi 6 tháng theo đúng lứa tuổi (WHO / Bộ Y tế VN, Mức A): trẻ 12 đến dưới 24 tháng dùng Albendazole 200 mg (nửa liều) hoặc Mebendazole 500 mg liều duy nhất; trẻ ≥24 tháng và người lớn dùng Albendazole 400 mg hoặc Mebendazole 500 mg liều duy nhất (tránh dùng trong 3 tháng đầu thai kỳ)", "Giun kim cần tẩy đồng thời cho cả gia đình và giặt nước nóng chăn ga để tránh tái nhiễm (Mức A)", "Nhiễm sán lá gan, sán dây hoặc giun đũa chó cần thuốc đặc hiệu theo đơn bác sĩ chuyên khoa Ký sinh trùng (không tự uống liều tẩy giun thông thường)"],
      homeMonitoring: "Ghi lịch tẩy giun định kỳ 2 lần/năm cho cả gia đình (trừ phụ nữ có thai 3 tháng đầu và trẻ <12 tháng).",
      doDont: {
        do: ["Rửa tay xà phòng, cắt ngắn móng tay cho trẻ", "Tẩy giun định kỳ 6 tháng/lần theo đúng tuổi"],
        dont: ["Không ăn tiết canh, gỏi cá sống, thịt lợn tái hay rau sống rửa không kỹ", "Không tự dùng thuốc tẩy giun cho phụ nữ mang thai 3 tháng đầu"]
      },
      myths: [{ myth: "Uống thuốc tẩy giun là phải nhịn ăn sáng hoặc ăn thật no mới có tác dụng.", fact: "Albendazole và Mebendazole thế hệ hiện đại có thể uống bất kỳ lúc nào trong ngày, không cần nhịn đói hay uống thuốc xổ kèm theo." }],
      doctorQuestions: ["Gia đình tôi nên dùng loại thuốc tẩy giun nào và liều lượng cho trẻ nhỏ ra sao?", "Triệu chứng ngứa mề đay kéo dài của tôi có cần xét nghiệm sán lá gan hoặc giun đũa chó không?"],
      sources: "WHO Soil-Transmitted Helminth Infections Guideline; Viện Sốt rét – Ký sinh trùng – Côn trùng Trung ương (Bộ Y tế VN).",
      relatedNutrients: ["iron"],
      relatedTips: [],
      relatedDrugs: []
    },
    {
      id: "panic-disorder",
      name: "Rối loạn hoảng sợ (Cơn hoảng loạn — Panic Disorder)",
      enName: "Panic Disorder",
      icd: "ICD-11: 6B01",
      system: "Thần kinh – Giấc ngủ",
      prevalenceLevel: "Thường bị nhầm bệnh tim",
      evidenceGrade: "A",
      evidenceDetails: "Loại trừ nguyên nhân tim mạch/tuyến giáp + Trị liệu nhận thức hành vi (CBT) & thuốc SSRI: Mức A (NICE/DSM-5-TR).",
      epidemiology: {
        global: "Khoảng 2–4% dân số trải qua rối loạn hoảng sợ trong đời, khởi phát phổ biến ở tuổi 20–35.",
        vietnam: "Rất nhiều người bệnh đi cấp cứu tim mạch nhiều lần vì tim đập dồn dập, khó thở, sợ sắp chết nhưng điện tâm đồ và siêu âm tim hoàn toàn bình thường.",
        riskGroups: "Người chịu stress kéo dài, rối loạn lo âu, mất ngủ, tiêu thụ nhiều caffeine/chất kích thích."
      },
      pathogenesis: "Hệ thần kinh giao cảm kích hoạt báo động giả 'chiến đấu hay bỏ chạy' đột ngột dù không có nguy hiểm thực sự, làm tăng vọt Adrenaline trong 5–20 phút.",
      nonModifiable: ["Yếu tố di truyền nhạy cảm hệ thần kinh tự chủ"],
      modifiable: ["Giảm/ngưng caffeine, rượu bia và thiếu ngủ", "Tập kỹ thuật thở chậm kiểm soát tăng thông khí", "Trị liệu tâm lý CBT chuẩn y khoa"],
      symptoms: ["Cơn bùng phát đột ngột đạt đỉnh trong 10 phút: tim đập thình thịch, hồi hộp, đau thắt ngực", "Cảm giác nghẹt thở, hụt hơi, chóng mặt, tê râm ran tay chân, vã mồ hôi lạnh", "Nỗi sợ mãnh liệt rằng mình sắp ngất, sắp lên cơn đau tim hoặc mất kiểm soát", "Lo sợ dai dẳng cơn tiếp theo tái diễn dẫn đến né tránh nơi đông người"],
      redFlags: ["Lần ĐẦU TIÊN xuất hiện đau thắt ngực, khó thở dữ dội hoặc có yếu tố nguy cơ tim mạch: PHẢI đi khám cấp cứu/đo ECG để loại trừ nhồi máu cơ tim trước khi kết luận hoảng sợ (Gọi 115 nếu đau ngực cấp)", "Ý nghĩ tự làm hại bản thân hoặc trầm cảm nặng đi kèm"],
      diagnostics: ["Chẩn đoán theo tiêu chuẩn DSM-5-TR sau khi đã làm ECG, kiểm tra TSH (loại trừ cường giáp), đường huyết và công thức máu để loại trừ bệnh lý thực thể"],
      management: ["Trong cơn: nhắc bản thân cơn hoảng sợ đạt đỉnh trong 10 phút và sẽ qua, tập thở chậm 4 giây hít vào – 6 giây thở ra để giảm tăng thông khí (Mức B)", "Trị liệu nhận thức – hành vi (CBT) là phương pháp nền tảng hiệu quả lâu dài nhất (Mức A — NICE)", "Thuốc nhóm SSRI/SNRI theo đơn bác sĩ Tâm thần giúp cắt tần suất cơn (cần 2–4 tuần mới phát huy tác dụng, không lạm dụng thuốc an thần Benzodiazepine kéo dài) (Mức A)"],
      homeMonitoring: "Ghi nhật ký các tác nhân kích hoạt cơn (thiếu ngủ, cà phê, stress) và luyện bài thở chậm mỗi ngày lúc bình thường.",
      doDont: {
        do: ["Khám tim mạch và tuyến giáp 1 lần để yên tâm loại trừ bệnh thực thể", "Hạn chế cà phê đặc, trà đậm, nước tăng lực"],
        dont: ["Không tự mua thuốc an thần ngủ uống kéo dài dễ gây lệ thuộc", "Không né tránh hoàn toàn mọi hoạt động ngoài trời vì sẽ làm nỗi sợ nặng thêm"]
      },
      myths: [{ myth: "Cơn hoảng sợ có thể làm tim đập nhanh đến mức ngừng tim đột tử.", fact: "Dù cảm giác rất đáng sợ, cơn hoảng sợ là phản ứng Adrenaline lành tính và KHÔNG trực tiếp gây ngừng tim ở người có trái tim khỏe mạnh." }],
      doctorQuestions: ["Sau khi điện tâm đồ và xét nghiệm tuyến giáp bình thường, tôi có nên bắt đầu trị liệu tâm lý CBT không?", "Nếu cần dùng thuốc SSRI, tôi cần dùng trong bao lâu và cần lưu ý gì trong 2 tuần đầu?"],
      sources: "NICE Guideline CG113 (Panic Disorder); DSM-5-TR; WHO mhGAP.",
      relatedNutrients: ["magnesium"],
      relatedTips: [],
      relatedDrugs: ["drug-ssri-snri"]
    },
    {
      id: "child-adhd",
      name: "Rối loạn Tăng động Giảm chú ý ở trẻ em (ADHD)",
      enName: "Attention-Deficit/Hyperactivity Disorder (Childhood ADHD)",
      icd: "ICD-11: 6A05",
      system: "Nhi khoa",
      prevalenceLevel: "Phổ biến tuổi học đường",
      evidenceGrade: "A",
      evidenceDetails: "Đánh giá đa bối cảnh (nhà + trường), huấn luyện hành vi cha mẹ (trẻ <6 tuổi) & phối hợp trị liệu/thuốc theo bác sĩ (trẻ ≥6 tuổi): Mức A (AAP/NICE).",
      epidemiology: {
        global: "Ảnh hưởng khoảng 5–7% trẻ em độ tuổi học đường trên toàn cầu.",
        vietnam: "Thường bị hiểu nhầm là trẻ 'hư', 'lười học' dẫn đến la mắng hoặc đánh phạt làm tổn thương tâm lý và giảm tự tin của trẻ.",
        riskGroups: "Trẻ có tiền sử gia đình ADHD, sinh non nhẹ cân, phơi nhiễm khói thuốc trong thai kỳ."
      },
      pathogenesis: "Rối loạn phát triển thần kinh liên quan đến vùng vỏ não trước trán và hệ dẫn truyền Dopamine/Norepinephrine kiểm soát chức năng điều hành, tập trung và kiềm chế xung động.",
      nonModifiable: ["Yếu tố di truyền (tính di truyền cao ~70–80%)", "Sinh non, nhẹ cân khi sinh"],
      modifiable: ["Huấn luyện kỹ năng quản lý hành vi tích cực cho cha mẹ", "Thiết lập lịch sinh hoạt cố định, ngủ đủ giấc, giảm thời gian màn hình nhanh", "Phối hợp chặt chẽ giữa gia đình, giáo viên và bác sĩ Tâm thần Nhi"],
      symptoms: ["Giảm chú ý: dễ xao nhãng, hay quên đồ dùng học tập, khó hoàn thành bài tập nhiều bước, có vẻ không nghe khi được gọi", "Tăng động – Xung động: ngồi không yên, chạy nhảy quá mức, nói ngắt lời, khó chờ đến lượt", "Triệu chứng kéo dài ≥6 tháng và xuất hiện ở ÍT NHẤT 2 môi trường (ở nhà VÀ ở trường), gây ảnh hưởng học tập/quan hệ"],
      redFlags: ["Trẻ có hành vi tự gây thương tích, bỏ nhà đi hoặc biểu hiện trầm cảm, lo âu nặng đi kèm (Khám chuyên khoa Tâm thần Nhi sớm)", "Trẻ suy giảm học tập đột ngột hoặc mất kỹ năng đã có (cần loại trừ bệnh lý thần kinh/thính lực/thị lực)"],
      diagnostics: ["Chẩn đoán lâm sàng bởi bác sĩ Tâm thần Nhi / Nhi phát triển dựa trên tiêu chuẩn DSM-5-TR và thang đánh giá từ CẢ cha mẹ lẫn giáo viên (Vanderbilt/Conners), sau khi loại trừ giảm thính lực, thiếu ngủ hoặc rối loạn học tập"],
      management: ["Trẻ 4–5 tuổi: Huấn luyện hành vi cho cha mẹ (Parent Training in Behavior Management) là lựa chọn đầu tay bắt buộc (Mức A — AAP)", "Trẻ ≥6 tuổi: Phối hợp can thiệp hành vi + hỗ trợ tại trường học và cân nhắc thuốc điều trị chuẩn khi mức độ trung bình–nặng theo đơn bác sĩ chuyên khoa (Mức A — AAP/NICE)", "Đảm bảo trẻ ngủ đủ giấc, vận động thể chất hằng ngày và hạn chế video ngắn cường độ nhanh"],
      homeMonitoring: "Chia nhỏ nhiệm vụ thành bước 10–15 phút, khen thưởng ngay lập tức hành vi tích cực và trao đổi định kỳ với giáo viên chủ nhiệm.",
      doDont: {
        do: ["Xây dựng thời gian biểu trực quan bằng hình ảnh/checklist cố định", "Khen cụ thể nỗ lực của con thay vì chỉ tập trung vào lỗi sai"],
        dont: ["Không dán nhãn con là 'hư/dốt' hay dùng đòn roi (làm nặng thêm hành vi chống đối)", "Không tự ý mua thực phẩm chức năng 'tăng tập trung' thay thế đánh giá chuyên khoa"]
      },
      myths: [{ myth: "Trẻ ADHD là do bố mẹ nuông chiều hoặc trẻ ăn quá nhiều đường.", fact: "ADHD là rối loạn phát triển thần kinh có nền tảng sinh học và di truyền rõ rệt; đường không gây ra ADHD và la mắng không thể chữa khỏi." }],
      doctorQuestions: ["Con tôi cần làm thang đánh giá từ giáo viên và kiểm tra giấc ngủ/thính lực trước khi chẩn đoán không?", "Những kỹ thuật quản lý hành vi cụ thể nào gia đình có thể áp dụng ngay tại nhà?"],
      sources: "AAP Clinical Practice Guideline for ADHD; NICE Guideline NG87; DSM-5-TR.",
      relatedNutrients: ["omega3", "iron", "zinc"],
      relatedTips: [],
      relatedDrugs: []
    }
  ];

  EXTRA_DISEASES_V3.forEach(item => {
    if (!DISEASES.some(d => d.id === item.id)) {
      DISEASES.push(item);
    }
  });
})();
