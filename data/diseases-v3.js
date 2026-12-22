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
      relatedTips: ["high-risk-vaccination-screening","periodic-screening","smart-lab-prep-fasting"],
      relatedDrugs: ["drug-paracetamol-otc","drug-hbv-antivirals","drug-herbal-tcm"]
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
      sources: "USPSTF Lung Cancer Screening Recommendation (2021, Grade B); WHO (2024); Bộ Y tế Việt Nam (2023).",
      relatedNutrients: ["vitamin-d3"],
      relatedTips: ["screening-50-64","high-risk-vaccination-screening"],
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
      relatedTips: ["screening-40-49","screening-50-64","zone2-cardio"],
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
      sources: "USPSTF Colorectal Cancer Screening Recommendation (2021, Grade A–B); WHO/IARC (2024); Bộ Y tế Việt Nam (2023).",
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
      sources: "USPSTF Cervical Cancer Screening (2018–2024, Grade A); WHO Cervical Cancer Elimination (2024); Bộ Y tế Việt Nam (2024).",
      relatedNutrients: ["vitamin-b9"],
      relatedTips: ["screening-18-39","screening-40-49","hand-hygiene-vaccine"],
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
      sources: "Hướng dẫn sàng lọc, chẩn đoán và điều trị bệnh Thalassemia – Bộ Y tế VN (2020); Thalassemia International Federation (TIF, 2021–2025).",
      relatedNutrients: ["vitamin-b9", "iron"],
      relatedTips: ["periodic-screening","smart-lab-prep-fasting"],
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
      management: ["Trầm cảm sau sinh là bệnh lý y khoa CÓ THỂ CHỮA KHỎI, hoàn toàn không phải sự yếu đuối (Mức A — ACOG / USPSTF 2025).","Tâm lý trị liệu (CBT, trị liệu tương tác cá nhân IPT) là lựa chọn đầu tay cho mức nhẹ–trung bình và được USPSTF khuyến cáo dự phòng ở phụ nữ nguy cơ cao (Mức A/B — ACOG / USPSTF 2025).","Trường hợp trung bình–nặng: bác sĩ tâm thần kê nhóm thuốc SSRI có dữ liệu an toàn khi cho con bú (**Sertraline** ưu tiên hàng đầu, hoặc Escitalopram); **KHÔNG tự ý ngưng thuốc chống trầm cảm** đang ổn định chỉ vì mang thai hay cho con bú. Theo **ACOG Clinical Practice Update**, thuốc uống tác dụng nhanh **Zuranolone** (14 ngày) là lựa chọn mới cho trầm cảm sau sinh trung bình–nặng (hiện chưa phổ biến rộng rãi tại Việt Nam)."],
      homeMonitoring: "Người thân cần chủ động quan sát giấc ngủ, cảm xúc của sản phụ trong 12 tháng đầu sau sinh.",
      doDont: {
        do: ["Chia sẻ thẳng thắn cảm xúc với chồng/người thân và bác sĩ", "Sắp xếp người trông bé để mẹ được ngủ đủ giấc và nghỉ ngơi"],
        dont: ["Không chỉ trích hay nói 'ai đẻ chẳng thế, cố lên'", "Không tự chịu đựng một mình khi có suy nghĩ tiêu cực kéo dài"]
      },
      myths: [{ myth: "Mẹ uống thuốc điều trị trầm cảm thì bắt buộc phải cai sữa mẹ.", fact: "Một số thuốc nhóm SSRI (như Sertraline) truyền qua sữa mẹ với lượng cực nhỏ và được ACOG/NICE đánh giá an toàn khi cho con bú dưới sự theo dõi của bác sĩ." }],
      doctorQuestions: ["Tình trạng của tôi là 'baby blues' thoáng qua hay Trầm cảm sau sinh cần điều trị?", "Tôi nên kiểm tra thêm tuyến giáp (TSH) và sắt dự trữ (Ferritin) không?"],
      sources: "ACOG Clinical Practice Guideline No. 5 (2023) & Clinical Practice Update on Zuranolone (2024–2026); USPSTF Perinatal Depression Prevention (2025); NICE Antenatal and Postnatal Mental Health; WHO.",
      relatedNutrients: ["iron", "omega3", "vitamin-d3"],
      relatedTips: ["social-connection","breathing-stress","sleep-hygiene"],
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
      "sources": "CDC STI Treatment Guidelines (2021, cập nhật 2024); ACOG Practice Bulletin No. 215 (2020); Bộ Y tế Việt Nam (2021).",
      relatedNutrients: ["probiotics"],
      relatedTips: ["pelvic-floor-urinary-hygiene","hand-hygiene-vaccine"],
      relatedDrugs: ["drug-macrolide-betalactam", "drug-nitroimidazole", "drug-antifungals"]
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
      sources: "Hướng dẫn chẩn đoán và điều trị bệnh Sởi – Bộ Y tế VN (QĐ 1019/QĐ-BYT, 2025); WHO Measles Fact Sheet (2024); QĐ 2780/QĐ-BYT (2025).",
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
      sources: "CDC Varicella/Chickenpox Guidelines (2024); NHS (2024); Bộ Y tế Việt Nam (2023).",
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
      relatedTips: ["periodic-screening"],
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
      sources: "WHO Soil-Transmitted Helminth Infections Guideline (2023); Viện Sốt rét – KST – CT Trung ương / Bộ Y tế VN (2022).",
      relatedNutrients: ["iron"],
      relatedTips: ["hand-hygiene-vaccine"],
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
      sources: "NICE Guideline CG113 (Panic Disorder, 2020); DSM-5-TR (2022); WHO mhGAP (2023).",
      relatedNutrients: ["magnesium"],
      relatedTips: ["breathing-stress","mindfulness-journal","caffeine-cutoff"],
      relatedDrugs: ["drug-ssri-snri", "drug-sedatives-hypnotics"]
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
      sources: "AAP Clinical Practice Guideline for ADHD (2019); NICE Guideline NG87 (2019–2024); DSM-5-TR (2022).",
      relatedNutrients: ["omega3", "iron", "zinc"],
      relatedTips: ["sleep-hygiene","morning-sunlight","zone2-cardio"],
      relatedDrugs: []
    },
    {
      "id": "bppv-vertigo",
      "name": "Chóng mặt tư thế kịch phát lành tính (BPPV / Tiền đình ngoại biên)",
      "enName": "Benign Paroxysmal Positional Vertigo (BPPV)",
      "icd": "ICD-11: AB31.2",
      "system": "Thần kinh – Giấc ngủ",
      "prevalenceLevel": "Rất phổ biến tại VN",
      "evidenceGrade": "A",
      "evidenceDetails": "Chẩn đoán bằng nghiệm pháp Dix-Hallpike và điều trị tái định vị sỏi tai (Epley) là chuẩn vàng Mức A (AAO-HNS 2017); thuốc giảm chóng mặt chỉ dùng ngắn ngày.",
      "epidemiology": {
        "global": "Nguyên nhân phổ biến nhất gây chóng mặt ngoại biên, tỷ lệ mắc trọn đời khoảng 2,4% dân số trưởng thành (AAO-HNS 2017).",
        "vietnam": "Rất thường gặp tại phòng khám nội thần kinh và tai mũi họng ở người từ 40 tuổi trở lên, thường bị gọi chung là 'rối loạn tiền đình'.",
        "riskGroups": "Người trên 50 tuổi, phụ nữ sau mãn kinh, người thiếu Vitamin D hoặc loãng xương, tiền sử chấn thương đầu nhẹ hoặc viêm thần kinh tiền đình."
      },
      "pathogenesis": "Các tinh thể canxi cacbonat nhỏ (sỏi tai / otolith) bong khỏi soan nang và lạc vào ống bán khuyên tai trong, khiến não nhận tín hiệu xoay tròn giả mỗi khi đổi tư thế đầu.",
      "nonModifiable": [
        "Tuổi cao làm thoái hóa màng thạch nhĩ",
        "Giới nữ có tỷ lệ mắc cao hơn nam (~2:1)",
        "Tiền sử tái phát BPPV"
      ],
      "modifiable": [
        "Bổ sung đủ Vitamin D và Canxi nếu thiếu hụt (giảm tỷ lệ tái phát)",
        "Tránh xoay đầu quá đột ngột khi vừa thức dậy",
        "Điều trị tốt loãng xương và chấn thương vùng đầu"
      ],
      "symptoms": [
        "Cơn chóng mặt xoay tròn dữ dội kéo dài ngắn (<1 phút) mỗi khi trở mình trên giường, nằm xuống hoặc ngẩng đầu",
        "Buồn nôn, nôn mửa, vã mồ hôi trong cơn",
        "KHÔNG kèm ù tai mới xuất hiện, KHÔNG điếc đột ngột, KHÔNG yếu liệt tay chân"
      ],
      "redFlags": [
        "Chóng mặt liên tục kèm nói đớ, nhìn đôi, nuốt sặc, yếu/tê nửa người hoặc đi loạng choạng không đứng vững (nguy cơ Đột quỵ tiểu não/thân não — Gọi 115 ngay)",
        "Chóng mặt kèm đau đầu dữ dội đột ngột hoặc mất ý thức",
        "Chóng mặt kèm nghe kém đột ngột một bên tai"
      ],
      "diagnostics": [
        "Nghiệm pháp Dix-Hallpike (ống bán khuyên sau) hoặc Supine Roll test (ống bán khuyên ngang) là tiêu chuẩn vàng lâm sàng (AAO-HNS 2017)",
        "Đánh giá quy tắc HINTS khi chóng mặt kéo dài liên tục để loại trừ đột quỵ hố sau; KHÔNG chụp MRI/CT não thường quy nếu lâm sàng BPPV điển hình"
      ],
      "management": [
        "Nghiệm pháp tái định vị sỏi tai (thường là nghiệm pháp Epley) do bác sĩ/kỹ thuật viên thực hiện giúp hết chóng mặt ở >80% bệnh nhân chỉ sau 1–2 lần (Mức A, AAO-HNS 2017)",
        "Không lạm dụng thuốc ức chế tiền đình (Cinnarizine, Flunarizine, Betahistine) kéo dài vì làm chậm khả năng bù trừ của não và gây buồn ngủ/té ngã ở người lớn tuổi",
        "Kiểm tra Vitamin D 25-OH ở người tái phát nhiều lần; tập phục hồi chức năng tiền đình (Brandt-Daroff) theo hướng dẫn"
      ],
      "homeMonitoring": "Ghi nhận tư thế gây khởi phát cơn và thời gian kéo dài cơn; ngồi dậy từ từ qua tư thế nằm nghiêng mỗi sáng để phòng té ngã.",
      "doDont": {
        "do": [
          "Ngồi yên tại chỗ khi cơn xoay tròn xuất hiện để tránh ngã chấn thương đầu",
          "Khám chuyên khoa TMH/Thần kinh để làm nghiệm pháp Epley chuẩn xác"
        ],
        "dont": [
          "Không tự ý truyền dịch 'bổ não' hoặc uống thuốc an thần/tiền đình kéo dài nhiều tuần",
          "Không lái xe hoặc leo cao khi cơn chóng mặt chưa được kiểm soát"
        ]
      },
      "myths": [
        {
          "myth": "Chóng mặt là do thiếu máu lên não, phải uống hoạt huyết dưỡng não kéo dài mới khỏi.",
          "fact": "Đa số cơn chóng mặt xoay tròn ngắn khi đổi tư thế là do lạc sỏi tai trong (BPPV), điều trị hiệu quả nhất bằng nghiệm pháp Epley chứ không phải thuốc bổ não."
        }
      ],
      "doctorQuestions": [
        "Cơn chóng mặt của tôi có phải BPPV ống bán khuyên sau không và có làm nghiệm pháp Epley ngay hôm nay được không?",
        "Tôi có cần kiểm tra Vitamin D 25-OH để giảm nguy cơ tái phát không?"
      ],
      "sources": "AAO-HNS Clinical Practice Guideline: BPPV (2017); BMJ Best Practice (2024); Hướng dẫn chẩn đoán và điều trị Tai Mũi Họng – Bộ Y tế VN (2023).",
      "relatedNutrients": [
        "vitamin-d3",
        "calcium",
        "ginkgo-biloba"
      ],
      "relatedTips": [
        "first-aid-stroke-befast",
        "fall-prevention-elderly"
      ],
      "relatedDrugs": [
        "drug-antihistamine",
        "drug-herbal-tcm"
      ]
    },
    {
      "id": "cervical-spondylosis",
      "name": "Thoái hóa cột sống cổ & Hội chứng cổ–vai–gáy",
      "enName": "Cervical Spondylosis & Neck Pain",
      "icd": "ICD-11: FA81.0",
      "system": "Cơ xương khớp",
      "prevalenceLevel": "Rất phổ biến tại VN",
      "evidenceGrade": "A",
      "evidenceDetails": "Vận động trị liệu, chỉnh công thái học và tập tăng sức mạnh cơ cổ–vai là nền tảng điều trị Mức A (NICE 2023 / NASS).",
      "epidemiology": {
        "global": "Ảnh hưởng >85% người trên 60 tuổi trên hình ảnh X-quang (nhiều trường hợp không triệu chứng) và là nguyên nhân hàng đầu gây đau mạn tính ở nhóm lao động văn phòng (WHO 2023).",
        "vietnam": "Gia tăng nhanh ở nhóm tuổi 25–45 do sử dụng điện thoại cúi cổ kéo dài và làm việc máy tính sai tư thế.",
        "riskGroups": "Nhân viên văn phòng, tài xế lái xe đường dài, người hay cúi cổ dùng điện thoại, người lớn tuổi."
      },
      "pathogenesis": "Đĩa đệm cột sống cổ mất nước và xẹp dần theo tuổi kết hợp quá tải tư thế cúi cổ (góc cúi 45–60° làm tăng tải trọng lên cột sống cổ gấp 4–5 lần), gây co thắt cơ cạnh sống, gai xương hoặc chèn ép rễ thần kinh/tủy cổ.",
      "nonModifiable": [
        "Tuổi tác và thoái hóa tự nhiên của đĩa đệm",
        "Cấu trúc ống sống cổ hẹp bẩm sinh"
      ],
      "modifiable": [
        "Tư thế cúi đầu kéo dài nhìn màn hình/điện thoại",
        "Gối ngủ quá cao hoặc quá cứng",
        "Ít vận động cơ vùng cổ–lưng trên",
        "Hút thuốc lá làm giảm nuôi dưỡng đĩa đệm"
      ],
      "symptoms": [
        "Đau mỏi âm ỉ vùng gáy, lan ra hai vai hoặc lên vùng chẩm, tăng về cuối ngày",
        "Hạn chế xoay cổ, có tiếng lục cục khi cử động",
        "Trường hợp chèn ép rễ thần kinh: đau buốt hoặc tê rần lan dọc cánh tay xuống ngón tay"
      ],
      "redFlags": [
        "Yếu tay đột ngột, hay làm rơi đồ vật, khó cài cúc áo hoặc đi lại loạng choạng cứng chân (nghi chèn ép tủy cổ — cần khám Ngoại thần kinh khẩn)",
        "Đau cổ sau chấn thương/tai nạn giao thông",
        "Đau cổ kèm sốt cao, cứng gáy, sụt cân không rõ nguyên nhân"
      ],
      "diagnostics": [
        "Khám lâm sàng thần kinh (đánh giá sức cơ, phản xạ, nghiệm pháp Spurling) là trọng tâm",
        "Chụp MRI cột sống cổ chỉ định khi có triệu chứng chèn ép rễ thần kinh/tủy cổ kéo dài >6 tuần hoặc có dấu hiệu cờ đỏ (NICE 2023)"
      ],
      "management": [
        "Tối ưu công thái học: nâng màn hình ngang tầm mắt, đứng dậy vận động mỗi 45–60 phút (Mức A)",
        "Vật lý trị liệu và bài tập tăng sức mạnh cơ cổ sâu (chin tuck), cơ thang dưới và kéo giãn ngực 15 phút/ngày (Mức A)",
        "Giảm đau ngắn hạn bằng Paracetamol hoặc NSAIDs đường bôi/uống theo chỉ định bác sĩ; tránh lạm dụng thuốc giảm đau kéo dài"
      ],
      "homeMonitoring": "Theo dõi mức độ tê lan xuống tay và sức nắm bàn tay; kiểm tra độ cao gối ngủ giữ cổ thẳng trục với cột sống ngực.",
      "doDont": {
        "do": [
          "Đặt màn hình máy tính ngang tầm mắt và kê điện thoại lên cao khi đọc",
          "Chườm ấm vùng cơ vai gáy co cứng 15 phút trước khi tập giãn cơ nhẹ"
        ],
        "dont": [
          "Tuyệt đối không để người không có chuyên môn bẻ cổ mạnh (nguy cơ bóc tách động mạch đốt sống gây đột quỵ)",
          "Không đeo đai cổ cứng liên tục nhiều tuần vì gây teo yếu cơ cổ"
        ]
      },
      "myths": [
        {
          "myth": "Phim X-quang có gai cột sống cổ nghĩa là phải uống thuốc tiêu gai hoặc mổ mới hết đau.",
          "fact": "Gai xương nhỏ là quá trình lão hóa bình thường và không thể tan bằng thuốc uống; phần lớn cơn đau xuất phát từ co thắt cơ–dây chằng và đáp ứng rất tốt với tập phục hồi chức năng."
        }
      ],
      "doctorQuestions": [
        "Triệu chứng của tôi hiện là đau cơ học đơn thuần hay đã có dấu hiệu chèn ép rễ/tủy cổ cần chụp MRI?",
        "Những bài tập cổ nào an toàn để tôi tự tập hằng ngày tại nhà?"
      ],
      "sources": "NICE Clinical Knowledge Summaries: Neck Pain (2023); North American Spine Society (NASS) Guidelines; Bộ Y tế VN – Hướng dẫn chẩn đoán & điều trị Cơ xương khớp (2020).",
      "relatedNutrients": [
        "vitamin-d3",
        "calcium",
        "magnesium",
        "omega3"
      ],
      "relatedTips": [
        "desk-ergonomics",
        "strength-training",
        "first-aid-sprain-fracture"
      ],
      "relatedDrugs": [
        "drug-nsaids",
        "drug-paracetamol-otc",
        "drug-herbal-tcm"
      ]
    },
    {
      "id": "gallstones",
      "name": "Sỏi túi mật & Polyp túi mật",
      "enName": "Gallstones (Cholelithiasis) & Gallbladder Polyps",
      "icd": "ICD-11: DC11",
      "system": "Tiêu hóa",
      "prevalenceLevel": "Phổ biến tại VN",
      "evidenceGrade": "A",
      "evidenceDetails": "Theo dõi bảo tồn sỏi túi mật không triệu chứng và phẫu thuật nội soi cắt túi mật khi có cơn đau quặn mật/biến chứng: Mức A (EASL 2016 / NICE); theo dõi polyp theo ngưỡng kích thước ESGAR 2022.",
      "epidemiology": {
        "global": "Ảnh hưởng 10–15% người trưởng thành phương Tây và 5–10% dân số châu Á; khoảng 80% sỏi túi mật không có triệu chứng (EASL 2016).",
        "vietnam": "Tỷ lệ phát hiện tình cờ qua siêu âm khám tổng quát ngày càng tăng cùng xu hướng thừa cân, rối loạn mỡ máu và chế độ ăn ít chất xơ.",
        "riskGroups": "Phụ nữ trên 40 tuổi, người thừa cân/béo phì, giảm cân quá nhanh (>1,5 kg/tuần), đái tháo đường, rối loạn mỡ máu hoặc tiền sử gia đình."
      },
      "pathogenesis": "Mất cân bằng giữa cholesterol, muối mật và lecithin làm kết tủa tinh thể tạo sỏi cholesterol; tại Việt Nam cũng gặp sỏi sắc tố mật liên quan nhiễm khuẩn/ký sinh trùng đường mật.",
      "nonModifiable": [
        "Tuổi ≥40",
        "Giới nữ và thai kỳ (nội tiết tố estrogen làm tăng bão hòa cholesterol trong mật)",
        "Yếu tố gia đình"
      ],
      "modifiable": [
        "Thừa cân, béo phì và mỡ máu cao",
        "Nhịn ăn kéo dài hoặc giảm cân cấp tốc",
        "Chế độ ăn nhiều chất béo bão hòa, ít chất xơ"
      ],
      "symptoms": [
        "Đa số sỏi và polyp nhỏ hoàn toàn KHÔNG có triệu chứng",
        "Cơn đau quặn mật điển hình: đau dữ dội vùng hạ sườn phải hoặc thượng vị sau bữa ăn nhiều dầu mỡ, kéo dài 30 phút đến vài giờ, có thể lan ra lưng hoặc vai phải",
        "Buồn nôn, đầy tức bụng sau ăn béo"
      ],
      "redFlags": [
        "Đau hạ sườn phải kéo dài >5–6 giờ kèm sốt cao, rét run (nguy cơ Viêm túi mật cấp / Nhiễm trùng đường mật — cấp cứu ngay)",
        "Vàng da, vàng mắt, nước tiểu sẫm màu như nước trà đặc (sỏi rơi gây tắc ống mật chủ)",
        "Đau bụng dữ dội lan ra sau lưng kèm nôn nhiều (nguy cơ Viêm tụy cấp do sỏi mật)"
      ],
      "diagnostics": [
        "Siêu âm ổ bụng là phương tiện đầu tay có độ nhạy >95% với sỏi và polyp túi mật (EASL 2016)",
        "Xét nghiệm men gan (AST, ALT, GGT), Bilirubin, Amylase/Lipase khi có đau hoặc vàng da; chụp MRI đường mật (MRCP) nếu nghi sỏi ống mật chủ"
      ],
      "management": [
        "Sỏi túi mật KHÔNG triệu chứng: đa số chỉ cần theo dõi định kỳ và điều chỉnh lối sống, KHÔNG cần mổ dự phòng (Mức A, EASL 2016)",
        "Sỏi đã gây cơn đau quặn mật hoặc viêm túi mật: phẫu thuật nội soi cắt túi mật là điều trị triệt để chuẩn vàng (Mức A)",
        "Polyp túi mật (ESGAR 2022): polyp <6 mm không yếu tố nguy cơ theo dõi siêu âm định kỳ; polyp ≥10 mm có chỉ định cân nhắc phẫu thuật cắt túi mật để phòng ung thư túi mật"
      ],
      "homeMonitoring": "Siêu âm bụng theo lịch hẹn (thường 6–12 tháng với polyp 6–9 mm); ghi lại tần suất cơn đau sau bữa ăn nhiều dầu mỡ.",
      "doDont": {
        "do": [
          "Ăn đúng bữa đều đặn, tăng chất xơ hòa tan và chất béo tốt (dầu ô liu, cá béo)",
          "Giảm cân từ từ an toàn (0,5–1 kg/tuần) nếu thừa cân"
        ],
        "dont": [
          "Tuyệt đối không áp dụng mẹo 'tẩy sỏi gan mật' bằng uống dầu ô liu + nước cốt chanh (các cục thải ra chỉ là xà phòng hóa dầu, có thể kích phát viêm tụy cấp)",
          "Không tự ý dùng thuốc nam tan sỏi khi đang có dấu hiệu sốt hoặc vàng da"
        ]
      },
      "myths": [
        {
          "myth": "Phát hiện sỏi túi mật là phải mổ ngay hoặc uống thuốc tan sỏi.",
          "fact": "Hơn 70–80% sỏi không triệu chứng có thể chung sống hòa bình suốt đời mà không cần mổ; thuốc tan sỏi (UDCA) chỉ hiệu quả ở nhóm rất nhỏ sỏi cholesterol nhỏ và tỷ lệ tái phát cao."
        }
      ],
      "doctorQuestions": [
        "Kích thước sỏi/polyp của tôi hiện tại có cần phẫu thuật hay chỉ theo dõi siêu âm định kỳ?",
        "Tần suất siêu âm kiểm tra lại phù hợp với tôi là bao lâu?"
      ],
      "sources": "EASL Clinical Practice Guidelines on Gallstones (2016); ESGAR/EAES Updated Guidelines on Gallbladder Polyps (2022); Bộ Y tế VN (2020).",
      "relatedNutrients": ["fiber","unsaturated-fat","vitamin-c","artichoke-solanum"],
      "relatedTips": [
        "fiber-first",
        "smart-lab-prep-fasting"
      ],
      "relatedDrugs": [
        "drug-statin",
        "drug-cocs",
        "drug-herbal-tcm"
      ]
    },
    {
      "id": "gastric-cancer",
      "name": "Ung thư dạ dày (Phòng ngừa H. pylori & Tầm soát nội soi)",
      "enName": "Gastric Cancer (Stomach Cancer)",
      "icd": "ICD-11: 2B72",
      "system": "Tiêu hóa",
      "prevalenceLevel": "Rất phổ biến tại VN",
      "evidenceGrade": "A",
      "evidenceDetails": "Diệt trừ H. pylori giúp giảm rõ rệt nguy cơ ung thư dạ dày (Mức A, Maastricht VI 2022 / WHO IARC); nội soi tầm soát định kỳ ở nhóm nguy cơ cao/viêm teo niêm mạc (BSG/ESGE).",
      "epidemiology": {
        "global": "Ung thư phổ biến thứ 5 và nguyên nhân tử vong do ung thư hàng đầu toàn cầu, tập trung cao tại Đông Á và Đông Nam Á (GLOBOCAN 2022).",
        "vietnam": "Nằm trong nhóm 5 ung thư có tỷ lệ mắc và tử vong cao nhất tại Việt Nam (GLOBOCAN 2022), liên quan mật thiết đến tỷ lệ nhiễm H. pylori cao và thói quen ăn mặn, đồ muối chua.",
        "riskGroups": "Người nhiễm H. pylori kéo dài, người từ 40–45 tuổi trở lên có triệu chứng tiêu hóa mới khởi phát, người có tiền sử gia đình bậc 1 mắc ung thư dạ dày, viêm teo niêm mạc/dị sản ruột, hút thuốc lá và ăn mặn."
      },
      "pathogenesis": "Nhiễm vi khuẩn H. pylori mạn tính kết hợp chế độ ăn nhiều muối và nitrosamine (thịt chế biến sẵn, dưa cà muối khú) thúc đẩy chuỗi tiến triển từ viêm mạn → viêm teo niêm mạc → dị sản ruột → loạn sản → ung thư dạ dày.",
      "nonModifiable": [
        "Tiền sử gia đình bậc 1 mắc ung thư dạ dày",
        "Tuổi >45–50",
        "Viêm teo niêm mạc dạ dày nặng hoặc dị sản ruột lan rộng"
      ],
      "modifiable": [
        "Tầm soát và điều trị tiệt trừ H. pylori đúng phác đồ",
        "Giảm muối xuống <5 g/ngày, hạn chế đồ muối chua/thịt xông khói",
        "Cai hoàn toàn thuốc lá và hạn chế rượu bia",
        "Ăn nhiều rau xanh và trái cây tươi giàu chất chống oxy hóa"
      ],
      "symptoms": [
        "Giai đoạn sớm thường KHÔNG có triệu chứng hoặc giống đau dạ dày thông thường",
        "Đầy bụng nhanh no sau ăn ít, ợ chua, đau âm ỉ vùng thượng vị kéo dài",
        "Giai đoạn tiến triển: sụt cân không rõ nguyên nhân, chán ăn, thiếu máu da xanh xao"
      ],
      "redFlags": [
        "Nuốt nghẹn, nuốt vướng tăng dần hoặc nôn ói kéo dài sau ăn",
        "Nôn ra máu hoặc đi ngoài phân đen sệt như bã cà phê",
        "Sụt cân >5% trong 1–3 tháng kèm đau thượng vị hoặc thiếu máu thiếu sắt không rõ nguyên nhân",
        "Người ≥40–45 tuổi mới xuất hiện đau dạ dày kéo dài chưa từng nội soi"
      ],
      "diagnostics": [
        "Nội soi thực quản – dạ dày – tá tràng ống mềm (có sinh thiết tổn thương nghi ngờ) là tiêu chuẩn vàng chẩn đoán (ESGE / Bộ Y tế VN)",
        "Không dùng xét nghiệm máu tìm chỉ dấu CEA/CA 72-4 thay thế nội soi để tầm soát ung thư dạ dày"
      ],
      "management": [
        "Điều trị tiệt trừ H. pylori đầy đủ theo phác đồ và kiểm tra lại hiệu quả sau kết thúc thuốc ≥4 tuần (Mức A, Maastricht VI 2022)",
        "Nội soi tầm soát và theo dõi định kỳ (mỗi 2–3 năm nếu có viêm teo/dị sản ruột lan rộng theo MAPS II/ESGE) giúp phát hiện tổn thương sớm có thể cắt tách dưới niêm mạc qua nội soi (ESD)",
        "Tuân thủ điều trị đa mô thức tại chuyên khoa Ung bướu nếu phát hiện bệnh; không tự uống thuốc nam làm mất cơ hội phẫu thuật triệt căn"
      ],
      "homeMonitoring": "Lưu giữ kết quả giải phẫu bệnh (sinh thiết) và lịch nội soi kiểm tra lại; theo dõi cân nặng và màu sắc phân.",
      "doDont": {
        "do": [
          "Giảm ăn mặn, ăn chín uống sôi, dùng đũa/muỗng riêng để giảm lây nhiễm H. pylori trong gia đình",
          "Nội soi kiểm tra sớm khi có triệu chứng báo động hoặc thuộc nhóm nguy cơ cao"
        ],
        "dont": [
          "Không tự mua thuốc PPI (omeprazole...) uống kéo dài nhiều tháng che lấp triệu chứng ung thư dạ dày",
          "Không tin vào xét nghiệm máu tầm soát ung thư dạ dày khi chưa nội soi"
        ]
      },
      "myths": [
        {
          "myth": "Chỉ cần xét nghiệm máu chỉ số CA 72-4 bình thường là chắc chắn không bị ung thư dạ dày.",
          "fact": "Các chỉ dấu khối u trong máu có độ nhạy rất thấp ở giai đoạn sớm; chỉ nội soi dạ dày có sinh thiết mới giúp chẩn đoán chính xác."
        }
      ],
      "doctorQuestions": [
        "Kết quả sinh thiết dạ dày của tôi có tình trạng viêm teo hay dị sản ruột cần nội soi theo dõi định kỳ không?",
        "Với tiền sử gia đình tôi, mấy năm tôi nên nội soi dạ dày một lần?"
      ],
      "sources": "GLOBOCAN Vietnam (IARC 2022); Maastricht VI/Florence Consensus on H. pylori (2022); ESGE MAPS II Guideline (2019–2024); Hướng dẫn chẩn đoán và điều trị Ung thư dạ dày – Bộ Y tế VN (2020).",
      "relatedNutrients": ["vitamin-c","fiber","iron","sodium"],
      "relatedTips": [
        "dash-sodium",
        "fiber-first",
        "periodic-screening"
      ],
      "relatedDrugs": [
        "drug-ppi",
        "drug-nitroimidazole",
        "drug-macrolide-betalactam"
      ]
    },
    {
      "id": "rheumatoid-arthritis",
      "name": "Viêm khớp dạng thấp (RA)",
      "enName": "Rheumatoid Arthritis (RA)",
      "icd": "ICD-11: FA20",
      "system": "Cơ xương khớp",
      "prevalenceLevel": "Phổ biến tại VN",
      "evidenceGrade": "A",
      "evidenceDetails": "Khởi trị sớm thuốc điều chỉnh bệnh (DMARDs, nền tảng Methotrexate) trong 'cửa sổ vàng' 3–6 tháng đầu theo chiến lược Treat-to-Target: Mức A (ACR 2021 / EULAR 2022 / BYT).",
      "epidemiology": {
        "global": "Ảnh hưởng khoảng 0,5–1% dân số trưởng thành toàn cầu, nữ mắc nhiều gấp 2–3 lần nam (WHO 2023).",
        "vietnam": "Một trong những bệnh khớp viêm tự miễn phổ biến nhất, thường khởi phát ở độ tuổi 30–55, dễ bị nhầm với thoái hóa khớp hoặc bị điều trị sai bằng thuốc gia truyền trộn corticoid.",
        "riskGroups": "Phụ nữ tuổi trung niên, người hút thuốc lá (yếu tố nguy cơ môi trường mạnh nhất), người có tiền sử gia đình mắc bệnh tự miễn hoặc viêm nha chu mạn tính."
      },
      "pathogenesis": "Hệ miễn dịch tấn công nhầm vào màng hoạt dịch khớp gây viêm mạn tính đối xứng; nếu không kiểm soát bằng DMARDs, quá trình viêm phá hủy sụn và đầu xương dẫn đến biến dạng khớp và tăng nguy cơ tim mạch.",
      "nonModifiable": [
        "Yếu tố di truyền (HLA-DRB1)",
        "Giới nữ",
        "Tiền sử gia đình mắc bệnh tự miễn"
      ],
      "modifiable": [
        "Cai thuốc lá tuyệt đối (hút thuốc làm bệnh nặng hơn và giảm đáp ứng thuốc DMARDs)",
        "Điều trị triệt để viêm nha chu",
        "Duy trì cân nặng hợp lý và tiêm phòng cúm/phế cầu đầy đủ"
      ],
      "symptoms": [
        "Đau, sưng nóng các khớp nhỏ đối xứng hai bên (khớp cổ tay, khớp bàn ngón tay, khớp ngón gần)",
        "Cứng khớp buổi sáng kéo dài >30–60 phút (điểm phân biệt quan trọng với thoái hóa khớp)",
        "Mệt mỏi toàn thân, sốt nhẹ từng đợt"
      ],
      "redFlags": [
        "Sốt cao kèm một khớp sưng nóng đỏ dữ dội (loại trừ viêm khớp nhiễm khuẩn — cấp cứu ngay)",
        "Khó thở, ho khan kéo dài (biến chứng bệnh phổi kẽ do RA hoặc tác dụng phụ thuốc)",
        "Vẻ mặt tròn, rạn da, bầm tím, loãng xương nặng do tự ý uống thuốc 'đông y gia truyền' trộn corticoid"
      ],
      "diagnostics": [
        "Xét nghiệm kháng thể tự miễn: Anti-CCP (độ đặc hiệu cao >95%) và Yếu tố dạng thấp RF, kết hợp chỉ số viêm CRP và máu lắng (ESR) (ACR/EULAR)",
        "Siêu âm khớp hoặc X-quang bàn tay phát hiện sớm viêm màng hoạt dịch và bào mòn xương"
      ],
      "management": [
        "Khởi trị sớm thuốc DMARDs (hàng đầu là Methotrexate kèm bổ sung Acid Folic 5 mg/tuần theo đơn) ngay khi chẩn đoán để chặn phá hủy khớp (Mức A, ACR 2021 / EULAR 2022)",
        "Không dùng Corticoid đơn trị kéo dài thay thế DMARDs; nếu dùng bắc cầu phải giảm liều sớm theo phác đồ bác sĩ Cơ xương khớp",
        "Tập vận động nhẹ nhàng bảo vệ khớp, bổ sung Omega-3 hỗ trợ giảm viêm nhẹ và kiểm tra tim mạch/loãng xương định kỳ"
      ],
      "homeMonitoring": "Ghi nhật ký số khớp sưng đau và thời gian cứng khớp buổi sáng; xét nghiệm định kỳ công thức máu và men gan (AST/ALT) mỗi 1–3 tháng khi đang dùng DMARDs.",
      "doDont": {
        "do": [
          "Tuân thủ tái khám chuyên khoa Cơ xương khớp đều đặn và uống Acid Folic theo lịch nếu dùng Methotrexate",
          "Cai thuốc lá và chăm sóc răng miệng kỹ"
        ],
        "dont": [
          "Tuyệt đối không mua thuốc hoàn tán, thuốc nam gia truyền quảng cáo 'hết đau khớp sau 2 ngày' (nguy cơ rất cao trộn lén Dexamethasone/NSAIDs gây suy thượng thận và xuất huyết tiêu hóa)",
          "Không tự ý ngưng DMARDs khi thấy hết đau"
        ]
      },
      "myths": [
        {
          "myth": "Đau khớp chỉ cần uống giảm đau hoặc thuốc nam cho đỡ là đủ, không cần thuốc tây lâu dài.",
          "fact": "Thuốc giảm đau không ngăn được phá hủy xương; chỉ thuốc DMARDs mới bảo vệ cấu trúc khớp và ngăn tàn phế."
        }
      ],
      "doctorQuestions": [
        "Tôi cần làm xét nghiệm máu kiểm tra men gan và công thức máu bao lâu một lần khi dùng thuốc DMARDs?",
        "Tôi cần tiêm những loại vắc-xin nào trước hoặc trong khi điều trị thuốc điều hòa miễn dịch?"
      ],
      "sources": "ACR Guideline for the Treatment of Rheumatoid Arthritis (2021); EULAR Recommendations (2022); Hướng dẫn chẩn đoán và điều trị Cơ xương khớp – Bộ Y tế VN (2020).",
      "relatedNutrients": [
        "vitamin-b9",
        "omega3",
        "vitamin-d3",
        "calcium"
      ],
      "relatedTips": [
        "oral-hygiene-periodontitis",
        "hand-hygiene-vaccine",
        "supplement-safety-audit"
      ],
      "relatedDrugs": [
        "drug-corticosteroids",
        "drug-nsaids",
        "drug-herbal-tcm"
      ]
    },
    {
      "id": "uterine-fibroids",
      "name": "U xơ tử cung (Nhân xơ tử cung)",
      "enName": "Uterine Fibroids (Leiomyomas)",
      "icd": "ICD-11: 2E86.0",
      "system": "Sinh sản – Lão khoa",
      "prevalenceLevel": "Rất phổ biến tại VN",
      "evidenceGrade": "A",
      "evidenceDetails": "Siêu âm phụ khoa là chuẩn chẩn đoán ban đầu; theo dõi bảo tồn với u không triệu chứng và điều trị cá thể hóa theo triệu chứng/nhu cầu sinh sản: Mức A (ACOG 2021 / BYT).",
      "epidemiology": {
        "global": "Khối u lành tính phổ biến nhất đường sinh dục nữ; gặp ở khoảng 40–70% phụ nữ trước tuổi 50, nhưng phần lớn không gây triệu chứng (ACOG 2021).",
        "vietnam": "Rất hay phát hiện tình cờ khi khám sức khỏe phụ khoa định kỳ ở phụ nữ độ tuổi 30–50; là nguyên nhân hàng đầu gây rong kinh và thiếu máu thiếu sắt ở nữ tuổi sinh sản.",
        "riskGroups": "Phụ nữ trong độ tuổi sinh sản 30–50, có kinh sớm, tiền sử gia đình (mẹ/chị em gái) mắc u xơ tử cung, thừa cân hoặc thiếu Vitamin D."
      },
      "pathogenesis": "Khối tăng sinh lành tính của tế bào cơ trơn tử cung chịu ảnh hưởng của nội tiết tố Estrogen và Progesterone; u thường có xu hướng co nhỏ tự nhiên sau mãn kinh. Nguy cơ ác tính (sarcoma cơ tử cung) rất hiếm (<0,5%).",
      "nonModifiable": [
        "Tuổi sinh sản (đỉnh cao 35–50 tuổi)",
        "Tiền sử gia đình",
        "Có kinh sớm (<11 tuổi)"
      ],
      "modifiable": [
        "Kiểm soát cân nặng và huyết áp",
        "Bổ sung đủ Sắt (khi có rong kinh) và Vitamin D",
        "Tăng rau xanh, trái cây và hạn chế thịt đỏ chế biến sẵn"
      ],
      "symptoms": [
        "Đa số u kích thước nhỏ hoàn toàn không có triệu chứng",
        "Rong kinh, cường kinh (ra máu nhiều, kéo dài >7 ngày, có cục máu đông) gây mệt mỏi, hoa mắt do thiếu máu",
        "Tức nặng vùng bụng dưới, tiểu lắt nhắt (do u chèn ép bàng quang) hoặc táo bón"
      ],
      "redFlags": [
        "Ra máu âm đạo ồ ạt (ướt đẫm >1 băng vệ sinh dày mỗi giờ trong ≥2 giờ liên tiếp) kèm choáng váng, mạch nhanh — cấp cứu ngay",
        "Đau bụng dưới dữ dội đột ngột (nghi xoắn u xơ có cuống hoặc thoái hóa cấp)",
        "Khối u to nhanh bất thường sau mãn kinh (cần khám loại trừ ác tính)"
      ],
      "diagnostics": [
        "Siêu âm phụ khoa (đầu dò âm đạo hoặc đường bụng) xác định vị trí (dưới niêm mạc, trong cơ, dưới thanh mạc) và kích thước (ACOG 2021)",
        "Tổng phân tích tế bào máu (Hb, MCV) và Ferritin để tầm soát thiếu máu thiếu sắt ở người rong kinh"
      ],
      "management": [
        "U xơ KHÔNG triệu chứng: chỉ cần theo dõi siêu âm định kỳ 6–12 tháng, KHÔNG cần phẫu thuật hay uống thuốc tiêu u (Mức A, ACOG 2021)",
        "Điều trị nội khoa kiểm soát rong kinh (Tranexamic acid, vòng nội tiết LNG-IUD, thuốc nội tiết phối hợp hoặc GnRH đối vận) và bù Sắt điều trị thiếu máu",
        "Can thiệp ngoại khoa/ít xâm lấn (bóc nhân xơ, nút mạch UAE, HIFU hoặc cắt tử cung) được cá thể hóa theo kích thước, vị trí u và nguyện vọng sinh con"
      ],
      "homeMonitoring": "Theo dõi số ngày hành kinh, lượng máu kinh và lịch siêu âm phụ khoa định kỳ 6–12 tháng.",
      "doDont": {
        "do": [
          "Kiểm tra Hemoglobin và Ferritin nếu kinh nguyệt kéo dài hoặc ra máu nhiều",
          "Tái khám phụ khoa định kỳ theo hẹn"
        ],
        "dont": [
          "Không tự ý mua thực phẩm chức năng quảng cáo 'tiêu u xơ tử cung thần tốc' chưa có chứng cứ lâm sàng",
          "Không quá lo lắng kiêng hoàn toàn đậu phụ/đậu nành tự nhiên (thực phẩm đậu nành thông thường không làm tăng nguy cơ u xơ)"
        ]
      },
      "myths": [
        {
          "myth": "Bị u xơ tử cung thì dễ biến chứng thành ung thư cổ tử cung/tử cung nên phải mổ sớm.",
          "fact": "U xơ tử cung là khối u cơ trơn lành tính (>99,5%) và không tiến triển thành ung thư cổ tử cung; đa số chỉ cần theo dõi nếu không gây biến chứng."
        }
      ],
      "doctorQuestions": [
        "Vị trí u xơ của tôi (dưới niêm mạc hay dưới thanh mạc) có ảnh hưởng đến khả năng mang thai không?",
        "Với kích thước hiện tại và triệu chứng kinh nguyệt của tôi, nên theo dõi hay điều trị nội khoa trước?"
      ],
      "sources": "ACOG Practice Bulletin No. 228: Management of Symptomatic Uterine Leiomyomas (2021); NICE Guideline NG88 (cập nhật 2024); Hướng dẫn chẩn đoán và điều trị Sản Phụ khoa – Bộ Y tế VN (2020).",
      "relatedNutrients": [
        "iron",
        "vitamin-d3",
        "vitamin-c"
      ],
      "relatedTips": [
        "iron-absorption-pair",
        "periodic-screening"
      ],
      "relatedDrugs": [
        "drug-cocs",
        "drug-nsaids",
        "drug-herbal-tcm"
      ]
    },
    {
      "id": "community-pneumonia",
      "name": "Viêm phổi mắc phải cộng đồng (CAP)",
      "enName": "Community-Acquired Pneumonia (CAP)",
      "icd": "ICD-11: CA40",
      "system": "Hô hấp – Miễn dịch",
      "prevalenceLevel": "Rất phổ biến tại VN",
      "evidenceGrade": "A",
      "evidenceDetails": "Chẩn đoán dựa trên lâm sàng + X-quang phổi, phân tầng mức độ nặng (CURB-65) và điều trị kháng sinh kinh nghiệm sớm + dự phòng bằng vắc-xin Phế cầu/Cúm: Mức A (ATS/IDSA 2019–2025 / BYT).",
      "epidemiology": {
        "global": "Nguyên nhân tử vong hàng đầu do bệnh nhiễm trùng ở trẻ dưới 5 tuổi và người cao tuổi trên toàn cầu (WHO 2024).",
        "vietnam": "Rất thường gặp đặc biệt vào mùa chuyển lạnh, mùa cúm và tại các đô thị ô nhiễm bụi mịn PM2.5; phế cầu khuẩn (Streptococcus pneumoniae) và vi khuẩn không điển hình là tác nhân hàng đầu.",
        "riskGroups": "Trẻ nhỏ <5 tuổi, người cao tuổi ≥65 tuổi, người hút thuốc lá, người mắc COPD, hen, đái tháo đường, suy tim, suy thận hoặc suy giảm miễn dịch."
      },
      "pathogenesis": "Vi khuẩn (Phế cầu, H. influenzae, Mycoplasma) hoặc virus (Cúm, RSV, SARS-CoV-2) xâm nhập sâu vào phế nang gây viêm và tiết dịch lấp đầy túi khí, làm giảm trao đổi oxy máu.",
      "nonModifiable": [
        "Tuổi <5 hoặc ≥65",
        "Bệnh nền tim phổi mạn tính hoặc suy giảm miễn dịch"
      ],
      "modifiable": [
        "Tiêm đầy đủ vắc-xin Phế cầu (PCV15/PCV20/PPSV23) và Cúm mùa hằng năm",
        "Cai thuốc lá và tránh khói bụi/ô nhiễm không khí",
        "Giữ vệ sinh răng miệng và rửa tay thường xuyên"
      ],
      "symptoms": [
        "Sốt cao, ớn lạnh hoặc rét run (người cao tuổi có thể không sốt cao mà chỉ mệt lả, lú lẫn)",
        "Ho khạc đờm đặc (vàng, xanh hoặc rỉ sắt)",
        "Đau tức ngực tăng khi hít sâu hoặc ho, khó thở, thở nhanh"
      ],
      "redFlags": [
        "Khó thở rõ, thở nhanh (người lớn ≥22–30 lần/phút; trẻ rút lõm lồng ngực), tím môi hoặc SpO2 <92% — cấp cứu ngay",
        "Lơ mơ, lú lẫn mới xuất hiện ở người cao tuổi",
        "Huyết áp tụt (<90/60 mmHg), mạch nhanh, không uống được nước hoặc sốt không giảm sau 48–72 giờ dùng kháng sinh"
      ],
      "diagnostics": [
        "Chụp X-quang ngực thẳng là tiêu chuẩn xác định tổn thương đông đặc/thâm nhiễm nhu mô phổi (ATS/IDSA / Bộ Y tế VN)",
        "Đo SpO2, công thức máu, CRP/Procalcitonin và phân tầng nguy cơ nhập viện theo thang điểm CURB-65"
      ],
      "management": [
        "Khám bác sĩ ngay để phân tầng điều trị ngoại trú hay nhập viện và dùng kháng sinh chuẩn phổ theo hướng dẫn (Beta-lactam ± Macrolide/Doxycycline hoặc Quinolone hô hấp tùy bệnh nền) (Mức A, ATS/IDSA / BYT)",
        "Uống đủ nước, hạ sốt bằng Paracetamol, nghỉ ngơi và theo dõi SpO2; tuyệt đối không tự ý ngưng kháng sinh sớm khi vừa cắt sốt",
        "Chủ động tiêm vắc-xin Cúm hằng năm và Phế cầu để phòng tái phát và giảm mạnh tỷ lệ nhập viện (Mức A)"
      ],
      "homeMonitoring": "Đo nhiệt độ, đếm nhịp thở và kẹp máy đo SpO2 tại nhà mỗi 6–8 giờ trong 72 giờ đầu điều trị; tái khám ngay nếu không cải thiện sau 48–72 giờ.",
      "doDont": {
        "do": [
          "Uống đủ liều và đủ ngày kháng sinh theo đơn bác sĩ (thường 5–7 ngày với CAP không biến chứng)",
          "Tiêm vắc-xin Phế cầu và Cúm sau khi hồi phục nếu thuộc nhóm nguy cơ"
        ],
        "dont": [
          "Không tự ý mua kháng sinh uống theo toa cũ hoặc bỏ dở thuốc giữa chừng gây kháng thuốc",
          "Không tự dùng thuốc ức chế ho mạnh (codeine/dextromethorphan) khi đang có nhiều đờm vì cản trở tống xuất đờm"
        ]
      },
      "myths": [
        {
          "myth": "Người cao tuổi không sốt cao thì không thể bị viêm phổi nặng.",
          "fact": "Ở người cao tuổi, viêm phổi thường biểu hiện kín đáo bằng mệt lả, bỏ ăn, thở nhanh hoặc lú lẫn đột ngột mà không có sốt cao."
        }
      ],
      "doctorQuestions": [
        "Theo thang điểm CURB-65 và SpO2 hiện tại, tôi có an toàn điều trị tại nhà không và dấu hiệu nào cần nhập viện ngay?",
        "Sau khi khỏi viêm phổi, tôi có cần chụp lại X-quang phổi sau 6 tuần không?"
      ],
      "sources": "ATS/IDSA Clinical Practice Guideline on Community-Acquired Pneumonia (2019–2025); WHO Pneumonia Fact Sheet (2024); Bộ Y tế VN – Hướng dẫn chẩn đoán và điều trị Viêm phổi mắc phải cộng đồng (2020).",
      "relatedNutrients": [
        "water-electrolytes",
        "vitamin-d3",
        "zinc",
        "protein"
      ],
      "relatedTips": [
        "hand-hygiene-vaccine",
        "high-risk-vaccination-screening"
      ],
      "relatedDrugs": [
        "drug-macrolide-betalactam",
        "drug-quinolone-tetra",
        "drug-paracetamol-otc"
      ]
    },
    {
      "id": "chronic-constipation",
      "name": "Táo bón mạn tính chức năng",
      "enName": "Chronic Functional Constipation",
      "icd": "ICD-11: ME05.0",
      "system": "Tiêu hóa",
      "prevalenceLevel": "Rất phổ biến tại VN",
      "evidenceGrade": "A",
      "evidenceDetails": "Tăng chất xơ hòa tan (Psyllium), uống đủ nước, vận động và thuốc nhuận tràng thẩm thấu PEG (Polyethylene glycol) là lựa chọn hàng đầu Mức A (AGA/ACG 2023).",
      "epidemiology": {
        "global": "Ảnh hưởng khoảng 10–15% người trưởng thành toàn cầu, tăng lên >25% ở người trên 65 tuổi và phụ nữ mang thai (AGA/ACG 2023).",
        "vietnam": "Rất phổ biến ở dân văn phòng ít vận động, người cao tuổi và trẻ nhỏ ăn ít rau củ; thường bị xử trí sai bằng lạm dụng trà giảm cân/thuốc xổ kích thích.",
        "riskGroups": "Người cao tuổi, phụ nữ mang thai, người ít vận động, người uống ít nước/ít chất xơ hoặc đang dùng thuốc gây táo bón (viên sắt, canxi, giảm đau opioid, chẹn kênh canxi, kháng histamin thế hệ 1)."
      },
      "pathogenesis": "Chậm nhu động đại tràng hoặc rối loạn phối hợp cơ sàn chậu khi rặn làm phân lưu lâu trong ruột già, bị tái hấp thu nước trở nên khô cứng (phân tuýp 1–2 theo thang Bristol).",
      "nonModifiable": [
        "Tuổi cao giảm nhu động ruột",
        "Thay đổi nội tiết khi mang thai"
      ],
      "modifiable": [
        "Khẩu phần thiếu chất xơ (<25–30 g/ngày) và uống ít nước",
        "Nhịn đi tiêu kéo dài làm mất phản xạ trực tràng",
        "Ít vận động thể lực",
        "Tác dụng phụ của thuốc đang dùng"
      ],
      "symptoms": [
        "Đi tiêu <3 lần/tuần kéo dài trên 3 tháng",
        "Phân khô cứng, lổn nhổn (thang Bristol tuýp 1–2), phải rặn mạnh",
        "Cảm giác đi tiêu chưa hết phân hoặc đầy chướng bụng dưới"
      ],
      "redFlags": [
        "Táo bón mới khởi phát ở người ≥45–50 tuổi chưa từng nội soi đại tràng",
        "Đi tiêu ra máu, phân có nhầy máu hoặc khuôn phân dẹt nhỏ dần bất thường",
        "Sụt cân không rõ nguyên nhân, thiếu máu thiếu sắt hoặc đau bụng dữ dội kèm bí trung đại tiện (nghi tắc ruột — cấp cứu ngay)"
      ],
      "diagnostics": [
        "Chẩn đoán lâm sàng dựa trên tiêu chuẩn Rome IV (≥2 triệu chứng trong ≥3 tháng)",
        "Tầm soát nguyên nhân thứ phát (TSH tuyến giáp, Canxi máu, rà soát đơn thuốc) và chỉ định nội soi đại tràng nếu ≥45 tuổi hoặc có dấu hiệu cờ đỏ (AGA/ACG 2023)"
      ],
      "management": [
        "Tăng chất xơ hòa tan dần dần lên 25–30 g/ngày (rau củ, đậu, yến mạch, vỏ hạt mã đề Psyllium) kèm uống đủ 1,5–2 lít nước/ngày (Mức A, AGA/ACG 2023)",
        "Dùng ghế kê chân cao 15–20 cm khi ngồi bồn cầu (tư thế ngồi xổm giúp mở góc hậu môn – trực tràng) và đi tiêu đúng khung giờ sau bữa sáng",
        "Nếu thay đổi lối sống chưa đủ: thuốc nhuận tràng thẩm thấu (PEG 3350 / Macrogol hoặc Lactulose) an toàn cho sử dụng kéo dài theo chỉ định (Mức A); tránh lạm dụng trà lá phan tả diệp (Senna) hằng ngày"
      ],
      "homeMonitoring": "Theo dõi tần suất đi tiêu và độ mềm của phân theo thang Bristol (mục tiêu tuýp 3–4).",
      "doDont": {
        "do": [
          "Uống thêm 1–2 ly nước lớn mỗi khi tăng chất xơ hoặc uống Psyllium",
          "Đi bộ hằng ngày giúp kích thích nhu động ruột tự nhiên"
        ],
        "dont": [
          "Không lạm dụng 'trà thải độc/trà giảm cân' chứa lá phan tả diệp (Senna) lâu dài (gây lệ thuộc ruột và nhiễm hắc tố đại tràng)",
          "Không ngồi rặn quá 5–10 phút trên bồn cầu vì dễ gây bệnh trĩ và nứt kẽ hậu môn"
        ]
      },
      "myths": [
        {
          "myth": "Không đi tiêu mỗi ngày nghĩa là bị táo bón và tích tụ độc tố cần thụt tháo đại tràng.",
          "fact": "Tần suất bình thường dao động từ 3 lần/ngày đến 3 lần/tuần miễn phân mềm dễ đi; tự ý thụt tháo cà phê/nước không có cơ sở khoa học và có nguy cơ thủng trực tràng."
        }
      ],
      "doctorQuestions": [
        "Trong các thuốc tôi đang uống hằng ngày có thuốc nào gây táo bón không?",
        "Tôi có thuộc nhóm cần nội soi đại tràng để loại trừ nguyên nhân thực thể không?"
      ],
      "sources": "AGA-ACG Clinical Practice Guideline: Pharmacological Management of Chronic Idiopathic Constipation (2023); Rome IV Criteria (2016); Bộ Y tế VN (2020).",
      "relatedNutrients": [
        "fiber",
        "psyllium",
        "water-electrolytes",
        "magnesium",
        "probiotics"
      ],
      "relatedTips": [
        "fiber-first",
        "hydration-habit",
        "post-meal-walk"
      ],
      "relatedDrugs": [
        "drug-gi-otc",
        "drug-ccb-betablocker",
        "drug-antihistamine"
      ]
    },
    {
      "id": "coronary-artery-disease",
      "name": "Bệnh mạch vành mạn (Thiếu máu cơ tim cục bộ)",
      "enName": "Chronic Coronary Syndrome (Coronary Artery Disease)",
      "icd": "ICD-11: BA80",
      "system": "Tim mạch – Chuyển hóa",
      "prevalenceLevel": "Rất phổ biến tại VN",
      "evidenceGrade": "A",
      "evidenceDetails": "Kiểm soát LDL-C mục tiêu (<1,4 mmol/L ở nhóm nguy cơ rất cao), kháng tiểu cầu & cai thuốc lá: Mức A (ESC CCS 2024 / AHA 2023 / VNHA 2024).",
      "epidemiology": {
        "global": "Bệnh tim thiếu máu cục bộ là nguyên nhân tử vong hàng đầu thế giới (~9 triệu ca tử vong/năm; WHO, 2024).",
        "vietnam": "Bệnh tim mạch chiếm khoảng 31–33% tổng số ca tử vong tại Việt Nam, trong đó bệnh mạch vành và đột quỵ là hai nguyên nhân hàng đầu và đang có xu hướng trẻ hóa ở nhóm 40–55 tuổi (WHO / Bộ Y tế VN).",
        "riskGroups": "Người tăng huyết áp, rối loạn mỡ máu (LDL-C/Lp(a) cao), đái tháo đường, hút thuốc lá, thừa cân béo phì, ít vận động hoặc có tiền sử gia đình nhồi máu cơ tim sớm (cha <55t, mẹ <65t)."
      },
      "pathogenesis": "Mảng xơ vữa giàu cholesterol tích tụ dần trong thành động mạch vành gây hẹp lòng mạch và giảm tưới máu cơ tim khi gắng sức (đau thắt ngực ổn định). Nếu mảng xơ vữa nứt vỡ đột ngột sẽ hình thành huyết khối gây tắc mạch cấp (nhồi máu cơ tim).",
      "nonModifiable": [
        "Tuổi cao (nam ≥45 tuổi, nữ sau mãn kinh ≥55 tuổi).",
        "Tiền sử gia đình bậc 1 mắc bệnh mạch vành sớm hoặc tăng Lipoprotein(a) di truyền."
      ],
      "modifiable": [
        "Cai hoàn toàn thuốc lá và tránh khói thuốc thụ động (giảm ~35% nguy cơ biến cố tim mạch trong 1–2 năm).",
        "Kiểm soát chặt LDL-C (thường mục tiêu <1,4 mmol/L và giảm ≥50% ở bệnh mạch vành đã xác định; ESC/EAS 2025).",
        "Kiểm soát huyết áp (120–129/70–79 mmHg nếu dung nạp; ESC 2024) và HbA1c (<7%).",
        "Vận động hiếu khí đều đặn theo ngưỡng an toàn bác sĩ tim mạch khuyến cáo và chế độ ăn Địa Trung Hải/DASH."
      ],
      "symptoms": [
        "Đau thắt, đè nặng hoặc bó chặt sau xương ức khi đi bộ nhanh, leo cầu thang hoặc xúc động mạnh, đỡ sau khi nghỉ 2–5 phút hoặc ngậm Nitroglycerin.",
        "Đau có thể lan lên vai trái, cánh tay trái, cổ, hàm dưới hoặc vùng thượng vị (dễ nhầm đau dạ dày).",
        "Khó thở khi gắng sức, mệt mỏi bất thường (đặc biệt ở người lớn tuổi, nữ giới và người đái tháo đường có thể không đau ngực điển hình)."
      ],
      "redFlags": [
        "Đau ngực dữ dội kéo dài >15–20 phút không giảm khi nghỉ hoặc không đỡ sau ngậm Nitroglycerin — GỌI 115 NGAY (nghi nhồi máu cơ tim cấp).",
        "Đau ngực xuất hiện ngay cả khi đang nghỉ ngơi hoặc tần suất/cường độ tăng nhanh trong vài ngày (đau thắt ngực không ổn định).",
        "Đau ngực kèm vã mồ hôi lạnh, khó thở, buồn nôn, choáng váng hoặc ngất xỉu."
      ],
      "diagnostics": [
        "Điện tâm đồ (ECG) lúc nghỉ, siêu âm tim đánh giá vận động vùng và chức năng co bóp thất trái (LVEF).",
        "Chụp CT mạch vành có cản quang (CCTA) hoặc nghiệm pháp gắng sức (điện tâm đồ gắng sức, siêu âm tim gắng sức) để đánh giá mức độ hẹp và thiếu máu cơ tim (ESC CCS 2024).",
        "Chụp động mạch vành qua da (DSA) là tiêu chuẩn vàng khi cần đánh giá can thiệp đặt stent hoặc phẫu thuật bắc cầu."
      ],
      "management": [
        "Tuân thủ tuyệt đối thuốc nền tảng bảo vệ tim mạch: Statin cường độ cao (phối hợp Ezetimibe/PCSK9i nếu chưa đạt LDL-C <1,4 mmol/L), thuốc kháng kết tập tiểu cầu (Aspirin/Clopidogrel) và thuốc kiểm soát nhịp/huyết áp theo đơn bác sĩ (Mức A — ESC CCS 2024).",
        "Không bao giờ tự ý ngưng thuốc kháng tiểu cầu kép sau đặt stent mạch vành vì nguy cơ huyết khối tắc stent gây đột tử cực cao (Mức A).",
        "Tham gia chương trình phục hồi chức năng tim mạch, ăn nhạt (<5g muối/ngày), tăng chất xơ hòa tan và tiêm phòng Cúm hằng năm (giảm biến cố tim mạch ở người bệnh mạch vành; ESC 2024)."
      ],
      "homeMonitoring": "Theo dõi huyết áp, nhịp tim, tần suất cơn đau ngực khi gắng sức và tái khám định kỳ xét nghiệm LDL-C, HbA1c, men gan/chức năng thận.",
      "doDont": {
        "do": [
          "Uống thuốc đúng giờ mỗi ngày và mang theo danh sách thuốc/thẻ stent khi đi khám hoặc làm thủ thuật răng miệng.",
          "Tiêm vắc-xin Cúm mùa hằng năm để giảm nguy cơ nhồi máu cơ tim khởi phát sau nhiễm trùng hô hấp."
        ],
        "dont": [
          "Không tự ý ngưng Aspirin, Clopidogrel hay Statin khi thấy hết đau ngực hoặc mỡ máu đã đẹp.",
          "Không tự uống thực phẩm chức năng 'tan cục máu đông' (như Nattokinase, Ginkgo liều cao) chung với thuốc kháng tiểu cầu mà chưa hỏi bác sĩ."
        ]
      },
      "myths": [
        {
          "myth": "Đã đặt stent mạch vành rồi nghĩa là khỏi hẳn bệnh, có thể ngưng thuốc hạ mỡ máu.",
          "fact": "Stent chỉ mở rộng đoạn mạch hẹp tại chỗ; quá trình xơ vữa vẫn diễn tiến ở toàn bộ hệ mạch vành nên bắt buộc duy trì thuốc kháng tiểu cầu, Statin và lối sống lành mạnh lâu dài."
        }
      ],
      "doctorQuestions": [
        "Mục tiêu LDL-C cụ thể của tôi là bao nhiêu và hiện đã đạt chuẩn chưa?",
        "Mức độ vận động thể lực nào an toàn cho tình trạng mạch vành hiện tại của tôi?"
      ],
      "sources": "ESC Guidelines for the Management of Chronic Coronary Syndromes (2024); AHA/ACC Chronic Coronary Disease Guideline (2023); ESC/EAS Dyslipidaemias Focused Update (2025); Hội Tim mạch học Việt Nam – VNHA (2024).",
      "relatedNutrients": ["omega3","fiber","unsaturated-fat","potassium","plant-sterols","nattokinase"],
      "relatedTips": ["first-aid-chest-pain-acs","dash-sodium","zone2-cardio","home-bp-protocol","hand-hygiene-vaccine","first-aid-syncope","diet-hypertension-dash-vn","diet-dyslipidemia-vn"],
      "relatedDrugs": [
        "drug-statin",
        "drug-antiplatelets",
        "drug-acei-arb",
        "drug-ccb-betablocker"
      ]
    },
    {
      "id": "stroke-tia",
      "name": "Đột quỵ não & Cơn thiếu máu não thoáng qua (TIA)",
      "enName": "Stroke & Transient Ischemic Attack (TIA)",
      "icd": "ICD-11: 8B20 / 8B10",
      "system": "Thần kinh – Giấc ngủ",
      "prevalenceLevel": "Rất phổ biến tại VN",
      "evidenceGrade": "A",
      "evidenceDetails": "Kiểm soát tăng huyết áp, kháng đông cho rung nhĩ và cấp cứu giờ vàng (tiêu sợi huyết/lấy huyết khối): Mức A (AHA/ASA 2024 / Hội Đột quỵ VN).",
      "epidemiology": {
        "global": "Nguyên nhân tử vong đứng thứ 2 và nguyên nhân gây tàn phế hàng đầu toàn cầu; hơn 80% ca đột quỵ có thể phòng ngừa được bằng kiểm soát yếu tố nguy cơ (WHO / AHA/ASA, 2024).",
        "vietnam": "Việt Nam ghi nhận khoảng 200.000 ca đột quỵ mới mỗi năm; tăng huyết áp không kiểm soát, rung nhĩ chưa phát hiện và hút thuốc lá là ba nguyên nhân hàng đầu (Bộ Y tế VN / Hội Đột quỵ VN, 2023).",
        "riskGroups": "Người tăng huyết áp, rung nhĩ, đái tháo đường, rối loạn mỡ máu, hút thuốc lá, ngưng thở khi ngủ (OSA), tiền sử đã từng bị TIA hoặc đột quỵ trước đó."
      },
      "pathogenesis": "Khoảng 80–85% là đột quỵ thiếu máu não (cục máu đông từ tim trong rung nhĩ hoặc mảng xơ vữa động mạch cảnh gây tắc mạch não) và 15–20% là xuất huyết não (vỡ mạch máu não, chủ yếu do tăng huyết áp kéo dài). TIA là 'cảnh báo đỏ' tắc mạch thoáng qua với nguy cơ đột quỵ thật rất cao trong 48 giờ – 7 ngày đầu.",
      "nonModifiable": [
        "Tuổi cao (nguy cơ tăng gấp đôi sau mỗi thập kỷ từ tuổi 55).",
        "Tiền sử gia đình hoặc bản thân từng bị đột quỵ / TIA."
      ],
      "modifiable": [
        "Kiểm soát huyết áp là biện pháp dự phòng đột quỵ hiệu quả số 1 (giảm 30–40% nguy cơ; AHA/ASA 2024).",
        "Phát hiện và điều trị chống đông chuẩn cho bệnh nhân Rung nhĩ.",
        "Kiểm soát LDL-C, đường huyết, cai thuốc lá, hạn chế rượu bia và vận động ≥150 phút/tuần."
      ],
      "symptoms": [
        "Áp dụng quy tắc BE-FAST: Mất thăng bằng đột ngột (Balance), mờ mắt/nhìn đôi 1 bên (Eyes), méo miệng/lệch mặt (Face), yếu hoặc tê bì 1 tay/1 nửa người (Arms), nói ngọng/khó tìm từ (Speech).",
        "Cơn TIA có triệu chứng y hệt đột quỵ nhưng tự hồi phục sau vài phút đến vài giờ — TUYỆT ĐỐI KHÔNG chủ quan bỏ qua vì đây là báo động đỏ trước cơn đột quỵ lớn."
      ],
      "redFlags": [
        "Bất kỳ dấu hiệu BE-FAST nào xuất hiện ĐỘT NGỘT (kể cả đã tự đỡ sau vài phút) — GỌI 115 ĐƯA ĐẾN BỆNH VIỆN CÓ ĐƠN VỊ ĐỘT QUỴ NGAY (giờ vàng tiêu sợi huyết ≤4,5 giờ, lấy huyết khối cơ học có thể mở rộng đến 24 giờ tùy hình ảnh học).",
        "Đau đầu dữ dội đột ngột kiểu 'sét đánh' kèm nôn vọt, cổ cứng hoặc hôn mê (nghi xuất huyết dưới nhện / xuất huyết não)."
      ],
      "diagnostics": [
        "Chụp CT sọ não không cản quang cấp cứu để phân biệt ngay xuất huyết não vs. thiếu máu não và quyết định tiêu sợi huyết.",
        "Chụp MRI sọ não + mạch máu não (MRA/CTA), siêu âm Doppler động mạch cảnh, điện tâm đồ/Holter ECG tầm soát rung nhĩ và siêu âm tim tìm nguồn huyết khối."
      ],
      "management": [
        "Cấp cứu giờ vàng tại trung tâm đột quỵ có khả năng tiêu sợi huyết tĩnh mạch và can thiệp lấy huyết khối (Mức A — AHA/ASA 2024).",
        "Dự phòng tái phát lâu dài: kháng kết tập tiểu cầu (hoặc chống đông DOACs/Warfarin nếu có rung nhĩ), Statin cường độ cao và kiểm soát huyết áp chặt chẽ (Mức A).",
        "Phục hồi chức năng (vật lý trị liệu, ngôn ngữ trị liệu, tập nuốt phòng viêm phổi hít) sớm ngay khi tình trạng ổn định."
      ],
      "homeMonitoring": "Đo huyết áp tại nhà hằng ngày, tuân thủ lịch uống thuốc chống đông/kháng tiểu cầu và theo dõi dấu hiệu tái phát BE-FAST.",
      "doDont": {
        "do": [
          "Ghi nhớ chính xác thời điểm người bệnh còn bình thường lần cuối để báo bác sĩ cấp cứu.",
          "Cho người bệnh nằm nghiêng an toàn nếu buồn nôn/lơ mơ trong lúc chờ xe cấp cứu 115."
        ],
        "dont": [
          "TUYỆT ĐỐI KHÔNG chích máu đầu ngón tay, cạo gió, nặn chanh hay cho uống An Cung Ngưu Hoàng Hoàn / thuốc hạ áp cấp tốc tại nhà (làm mất giờ vàng và gây sặc hoặc tụt tưới máu não).",
          "Không tự ý uống Aspirin tại nhà khi nghi đột quỵ vì chưa biết là nhồi máu hay xuất huyết não."
        ]
      },
      "myths": [
        {
          "myth": "Uống sẵn An Cung Ngưu Hoàng Hoàn hoặc chích máu 10 đầu ngón tay giúp cứu sống người đột quỵ.",
          "fact": "Không có bằng chứng khoa học; tự đổ thuốc vào miệng người đang rối loạn nuốt gây sặc phổi tử vong và làm mất 'giờ vàng' tiêu sợi huyết tại bệnh viện."
        }
      ],
      "doctorQuestions": [
        "Nguyên nhân gây đột quỵ/TIA của tôi thuộc nhóm xơ vữa mạch, huyết áp hay do rung nhĩ?",
        "Tôi có cần tầm soát hẹp động mạch cảnh hoặc đeo Holter ECG kéo dài để tìm rung nhĩ kịch phát không?"
      ],
      "sources": "AHA/ASA Guideline for the Primary Prevention of Stroke (2024); AHA/ASA Secondary Stroke Prevention Guideline (2021); Hội Đột quỵ Việt Nam (2023); Bộ Y tế VN (2020).",
      "relatedNutrients": ["potassium","omega3","fiber","vitamin-b9","vitamin-b12","nattokinase","sodium"],
      "relatedTips": ["first-aid-stroke-befast","post-stroke-rehab-basics","home-bp-protocol","dash-sodium","first-aid-seizure-adult","first-aid-head-injury","diet-hypertension-dash-vn","diet-dyslipidemia-vn"],
      "relatedDrugs": [
        "drug-antiplatelets",
        "drug-doacs",
        "drug-warfarin",
        "drug-statin",
        "drug-acei-arb",
        "drug-herbal-tcm"
      ]
    },
    {
      "id": "acute-bronchitis",
      "name": "Viêm phế quản cấp (Chống lạm dụng kháng sinh)",
      "enName": "Acute Bronchitis",
      "icd": "ICD-11: CA42",
      "system": "Hô hấp – Miễn dịch",
      "prevalenceLevel": "Rất phổ biến tại VN",
      "evidenceGrade": "A",
      "evidenceDetails": "Không dùng kháng sinh thường quy cho viêm phế quản cấp không biến chứng (>90% do virus): Mức A (NICE NG120 / CDC 2024 / Bộ Y tế VN).",
      "epidemiology": {
        "global": "Một trong 5 lý do đi khám ngoại trú phổ biến nhất toàn cầu, tăng mạnh vào mùa lạnh và giai đoạn giao mùa (CDC, 2024).",
        "vietnam": "Rất phổ biến tại Việt Nam khi chuyển mùa hoặc ô nhiễm bụi mịn PM2.5; đồng thời là bệnh lý bị tự ý mua và lạm dụng kháng sinh nhiều nhất tại nhà thuốc cộng đồng (Bộ Y tế VN).",
        "riskGroups": "Người hút thuốc lá, tiếp xúc bụi mịn/khói bếp, người có tiền sử hen phế quản, COPD hoặc vừa nhiễm cảm lạnh/cúm."
      },
      "pathogenesis": "Viêm cấp tính niêm mạc cây khí – phế quản, trên 90% trường hợp do virus hô hấp (Rhinovirus, Influenza, RSV, Parainfluenza, Adenovirus). Phản ứng viêm làm tăng tiết nhầy và tăng nhạy cảm thụ thể ho khiến cơn ho có thể kéo dài 2–3 tuần ngay cả khi virus đã hết.",
      "nonModifiable": [
        "Cơ địa đường thở nhạy cảm, tuổi cao hoặc trẻ nhỏ."
      ],
      "modifiable": [
        "Hút thuốc lá chủ động và thụ động.",
        "Tiếp xúc bụi mịn PM2.5, khói nhang/khói bếp trong phòng kín.",
        "Chưa tiêm vắc-xin Cúm mùa hằng năm."
      ],
      "symptoms": [
        "Ho khan giai đoạn đầu, sau đó ho có đờm trong, trắng hoặc vàng/xanh kéo dài trung bình 10–21 ngày.",
        "Đau rát nhẹ sau xương ức khi ho, khò khè nhẹ, mệt mỏi, có thể kèm sốt nhẹ hoặc triệu chứng cảm lạnh trước đó.",
        "Lưu ý: Đờm màu vàng/xanh KHÔNG đồng nghĩa với nhiễm vi khuẩn (chỉ phản ánh tế bào bạch cầu trung tính tham gia dọn viêm)."
      ],
      "redFlags": [
        "Sốt cao ≥38,5°C kéo dài >3 ngày hoặc sốt tái phát trở lại sau khi đã hạ (nghi viêm phổi bội nhiễm).",
        "Khó thở, thở nhanh, đau ngực kiểu màng phổi tăng khi hít sâu, SpO2 <94% hoặc ho ra máu.",
        "Ho kéo dài >3–4 tuần không giảm (cần chụp X-quang phổi loại trừ lao phổi, hen phế quản hoặc bệnh lý khác)."
      ],
      "diagnostics": [
        "Chẩn đoán chủ yếu dựa trên khám lâm sàng sau khi loại trừ viêm phổi (không có sốt cao dai dẳng, nhịp tim/nhịp thở bình thường, phổi không ran nổ khu trú).",
        "Chụp X-quang ngực chỉ định khi có dấu hiệu cảnh báo nghi viêm phổi hoặc ho kéo dài >3–4 tuần."
      ],
      "management": [
        "KHÔNG dùng kháng sinh thường quy ở người lớn khỏe mạnh bị viêm phế quản cấp không biến chứng — kháng sinh không rút ngắn thời gian ho nhưng gây tiêu chảy, dị ứng và kháng thuốc (Mức A — NICE NG120 / CDC 2024).",
        "Điều trị hỗ trợ triệu chứng: uống đủ nước ấm, mật ong giảm ho cho người >1 tuổi (tuyệt đối không dùng mật ong cho trẻ <12 tháng), súc họng nước muối ấm, nghỉ ngơi và tránh khói thuốc (Mức B).",
        "Chỉ dùng thuốc giãn phế quản hoặc kháng sinh khi bác sĩ đánh giá có bệnh nền COPD đợt cấp, hen phế quản hoặc bằng chứng viêm phổi/ho gà."
      ],
      "homeMonitoring": "Theo dõi nhiệt độ, nhịp thở và xu hướng giảm dần của cơn ho trong 2–3 tuần; đi khám ngay nếu xuất hiện sốt cao, khó thở hoặc ho kéo dài >3 tuần.",
      "doDont": {
        "do": [
          "Uống nhiều nước ấm để làm loãng đờm, giữ ẩm không khí và đeo khẩu trang lọc bụi mịn khi ra đường.",
          "Dùng 1–2 thìa cà phê mật ong pha nước ấm buổi tối (cho người >1 tuổi) giúp dịu ho hiệu quả theo khuyến cáo NICE."
        ],
        "dont": [
          "Không tự ra nhà thuốc mua kháng sinh (Amoxicillin, Azithromycin, Cefixime...) chỉ vì thấy đờm vàng/xanh.",
          "Không hút thuốc lá hoặc hít khói thuốc trong lúc đường thở đang viêm."
        ]
      },
      "myths": [
        {
          "myth": "Ho có đờm vàng hoặc đờm xanh chắc chắn là nhiễm vi khuẩn, phải uống kháng sinh mới khỏi.",
          "fact": "Đờm vàng/xanh rất thường gặp trong viêm phế quản do virus do enzyme của bạch cầu thoái hóa; hơn 90% trường hợp tự khỏi mà không cần kháng sinh."
        }
      ],
      "doctorQuestions": [
        "Triệu chứng của tôi hiện tại là viêm phế quản do virus hay có dấu hiệu viêm phổi cần chụp X-quang?",
        "Tôi có cần dùng kháng sinh không, hay chỉ chăm sóc giảm triệu chứng và theo dõi dấu hiệu cảnh báo nào?"
      ],
      "sources": "NICE Guideline NG120: Cough (acute): antimicrobial prescribing (2019–2024); CDC Adult Outpatient Treatment Recommendations: Acute Bronchitis (2024); Bộ Y tế VN (2020).",
      "relatedNutrients": [
        "water-electrolytes",
        "vitamin-c",
        "zinc",
        "nac"
      ],
      "relatedTips": [
        "hand-hygiene-vaccine",
        "saline-nasal-irrigation",
        "hydration-habit"
      ],
      "relatedDrugs": [
        "drug-macrolide-betalactam",
        "drug-paracetamol-otc",
        "drug-inhalers"
      ]
    },
    {
      "id": "lumbar-disc-herniation",
      "name": "Thoát vị đĩa đệm thắt lưng & Đau thần kinh tọa",
      "enName": "Lumbar Disc Herniation & Sciatica",
      "icd": "ICD-11: FA80.8",
      "system": "Cơ xương khớp",
      "prevalenceLevel": "Rất phổ biến tại VN",
      "evidenceGrade": "A",
      "evidenceDetails": "Điều trị bảo tồn (vận động có kiểm soát, vật lý trị liệu, giảm đau ngắn ngày) đạt cải thiện ở 80–90% ca không biến chứng thần kinh nặng: Mức A (NASS / NICE NG59 / Bộ Y tế VN).",
      "epidemiology": {
        "global": "Ảnh hưởng khoảng 1–3% dân số mỗi năm, đỉnh điểm ở nhóm tuổi lao động 30–55 tuổi (NASS / BMJ, 2023).",
        "vietnam": "Rất hay gặp ở nhân viên văn phòng ngồi lâu, tài xế, người lao động bê vác sai tư thế và người đi xe máy đường dài; nhiều trường hợp bị lạm dụng tiêm/uống thuốc giảm đau chứa corticoid trộn không rõ nguồn gốc.",
        "riskGroups": "Người ngồi lâu >6–8 giờ/ngày, mang vác nặng cúi gập lưng, thừa cân, hút thuốc lá (giảm nuôi dưỡng đĩa đệm), yếu cơ lõi (core)."
      },
      "pathogenesis": "Vòng xơ bao ngoài đĩa đệm (hay gặp nhất tầng L4–L5 và L5–S1) bị thoái hóa hoặc rách khiến nhân nhầy lồi/thoát ra sau, chèn ép và gây viêm rễ thần kinh tọa. Đa số khối thoát vị có thể tự co nhỏ một phần theo thời gian nhờ cơ chế thực bào tự nhiên.",
      "nonModifiable": [
        "Thoái hóa đĩa đệm sinh lý theo tuổi và yếu tố di truyền cấu trúc sụn đĩa đệm."
      ],
      "modifiable": [
        "Tư thế ngồi cong lưng kéo dài và bê vật nặng bằng lưng thay vì gập gối.",
        "Thừa cân, ít vận động làm yếu nhóm cơ lõi nâng đỡ cột sống.",
        "Hút thuốc lá làm giảm vi tuần hoàn nuôi đĩa đệm."
      ],
      "symptoms": [
        "Đau thắt lưng lan dọc xuống mông, mặt sau đùi, bắp chân đến bàn chân/ngón chân (thường 1 bên).",
        "Cảm giác tê bì, châm chích như kiến bò hoặc đau tăng rõ khi ho, hắt hơi, cúi gập người hay ngồi lâu."
      ],
      "redFlags": [
        "Hội chứng chùm đuôi ngựa — CẤP CỨU PHẪU THUẬT NGAY: bí tiểu hoặc tiểu/đại tiện không tự chủ, tê mất cảm giác vùng yên ngựa (bẹn, hậu môn, mặt trong đùi).",
        "Yếu liệt tiến triển nhanh ở chân (rơi bàn chân, không nhấc được mũi chân hoặc không kiễng được gót).",
        "Đau lưng kèm sốt, sụt cân không rõ nguyên nhân hoặc có tiền sử ung thư."
      ],
      "diagnostics": [
        "Khám thần kinh lâm sàng (nghiệm pháp Lasègue, kiểm tra phản xạ gân xương, sức cơ và cảm giác theo khoanh rễ).",
        "Chụp MRI cột sống thắt lưng: chỉ định khi có dấu hiệu cảnh báo đỏ, yếu liệt cơ hoặc đau rễ thần kinh không cải thiện sau 4–6 tuần điều trị bảo tồn (NICE NG59)."
      ],
      "management": [
        "80–90% trường hợp cải thiện tốt bằng điều trị bảo tồn trong 6–12 tuần: duy trì vận động nhẹ nhàng (tránh nằm bất động trên giường >1–2 ngày vì làm chậm hồi phục) kết hợp vật lý trị liệu và bài tập tăng sức mạnh cơ lõi (Mức A — NICE NG59 / NASS).",
        "Dùng thuốc giảm đau kháng viêm NSAIDs ngắn ngày hoặc thuốc giảm đau thần kinh theo đơn bác sĩ; tránh tự ý tiêm hoặc uống thuốc nam/gia truyền trộn Corticoid.",
        "Chỉ định phẫu thuật giải ép khi có hội chứng chùm đuôi ngựa, yếu liệt tiến triển hoặc đau dữ dội kháng trị làm mất chức năng sau điều trị bảo tồn đầy đủ."
      ],
      "homeMonitoring": "Theo dõi mức độ lan đau, cảm giác tê, khả năng nhấc mũi bàn chân và chức năng tiểu tiện hằng ngày.",
      "doDont": {
        "do": [
          "Ngồi thẳng lưng có gối tựa thắt lưng, đứng dậy đi lại mỗi 45–60 phút và gập gối giữ thẳng lưng khi nhấc vật nặng.",
          "Tập bơi lội, đi bộ phẳng và bài tập cơ lõi (McGill Big 3) theo hướng dẫn kỹ thuật viên vật lý trị liệu khi qua giai đoạn đau cấp."
        ],
        "dont": [
          "Không để người không có chuyên môn bẻ/giẫm đạp cột sống mạnh bạo vì có thể làm vỡ đĩa đệm nặng thêm gây liệt.",
          "Không tự mua thuốc 'giảm đau xương khớp gia truyền' dễ bị trộn Dexamethasone gây suy thượng thận và loét dạ dày."
        ]
      },
      "myths": [
        {
          "myth": "Chụp MRI thấy thoát vị đĩa đệm là chắc chắn phải mổ, hoặc nằm im một chỗ cả tháng mới lành.",
          "fact": "Khoảng 80–90% ca thoát vị đĩa đệm cải thiện mà không cần mổ nhờ điều trị bảo tồn; nằm bất động kéo dài làm yếu cơ và chậm hồi phục hơn so với vận động nhẹ có kiểm soát."
        }
      ],
      "doctorQuestions": [
        "Tôi có dấu hiệu chèn ép rễ thần kinh nặng cần chụp MRI sớm không?",
        "Các bài tập vật lý trị liệu nào an toàn và động tác nào tôi cần tránh trong 6 tuần tới?"
      ],
      "sources": "NICE Guideline NG59: Low Back Pain and Sciatica in Over 16s (2016–2023); North American Spine Society (NASS) Lumbar Disc Herniation Guideline; Bộ Y tế VN – Hướng dẫn chẩn đoán & điều trị Cơ xương khớp (2020).",
      "relatedNutrients": [
        "vitamin-d3",
        "calcium",
        "magnesium",
        "omega3",
        "vitamin-b12"
      ],
      "relatedTips": [
        "desk-ergonomics",
        "strength-training",
        "zone2-cardio"
      ],
      "relatedDrugs": [
        "drug-nsaids",
        "drug-paracetamol-otc",
        "drug-corticosteroids",
        "drug-herbal-tcm",
        "drug-antiepileptics"
      ]
    },
    {
      "id": "cirrhosis-ald",
      "name": "Bệnh gan do rượu & Xơ gan",
      "enName": "Alcohol-Associated Liver Disease & Cirrhosis",
      "icd": "ICD-11: DB94 / DB93",
      "system": "Tiêu hóa",
      "prevalenceLevel": "Rất phổ biến tại VN",
      "evidenceGrade": "A",
      "evidenceDetails": "Cai rượu hoàn toàn là can thiệp quan trọng nhất cải thiện sống còn ở mọi giai đoạn; tầm soát giãn tĩnh mạch thực quản & ung thư gan mỗi 6 tháng: Mức A (EASL / AASLD / Bộ Y tế VN).",
      "epidemiology": {
        "global": "Rượu bia là nguyên nhân của khoảng 25–30% số ca tử vong do xơ gan toàn cầu; xơ gan gây hơn 1,3 triệu ca tử vong mỗi năm (WHO, 2024).",
        "vietnam": "Việt Nam thuộc nhóm tiêu thụ rượu bia cao hàng đầu Đông Nam Á; sự kết hợp giữa lạm dụng rượu bia và tỷ lệ nhiễm Viêm gan B/C cao khiến xơ gan và ung thư gan tăng mạnh ở nam giới trung niên (WHO / Bộ Y tế VN).",
        "riskGroups": "Người uống rượu bia thường xuyên (đặc biệt >2 đơn vị/ngày ở nam hoặc >1 đơn vị/ngày ở nữ), người đồng nhiễm Viêm gan B/C mạn, người gan nhiễm mỡ chuyển hóa (MASLD) có uống rượu."
      },
      "pathogenesis": "Chuyển hóa ethanol tại gan tạo acetaldehyde độc tế bào và stress oxy hóa, tiến triển từ gan nhiễm mỡ do rượu → viêm gan do rượu → xơ hóa gan → xơ gan mất bù (tăng áp lực tĩnh mạch cửa, cổ trướng, xuất huyết tiêu hóa, bệnh não gan và nguy cơ cao ung thư gan HCC).",
      "nonModifiable": [
        "Giới nữ (nhạy cảm với độc tính gan của rượu hơn nam ở cùng lượng uống), yếu tố di truyền men chuyển hóa rượu (ALDH2/PNPLA3)."
      ],
      "modifiable": [
        "Ngưng hoàn toàn rượu bia (yếu tố quyết định số 1 đảo ngược gan nhiễm mỡ và làm chậm tiến triển xơ gan).",
        "Điều trị triệt để Viêm gan C hoặc kiểm soát Viêm gan B nếu đồng nhiễm.",
        "Tránh thuốc độc gan (quá liều Paracetamol, NSAIDs, thuốc nam không rõ nguồn gốc)."
      ],
      "symptoms": [
        "Xơ gan còn bù giai đoạn sớm thường KHÔNG có triệu chứng hoặc chỉ mệt mỏi nhẹ, đầy bụng, chán ăn.",
        "Giai đoạn mất bù: vàng da, vàng mắt, bụng to dần (cổ trướng), phù hai chân, sao mạch trên ngực, lòng bàn tay son, dễ bầm tím chảy máu chân răng."
      ],
      "redFlags": [
        "Nôn ra máu tươi hoặc đi ngoài phân đen sệt mùi khắm (nghi vỡ giãn tĩnh mạch thực quản — GỌI 115 NGAY).",
        "Lơ mơ, ngủ gà, nói nhảm, run vỗ cánh ở bàn tay (bệnh não gan cấp).",
        "Sốt kèm đau bụng âm ỉ ở người có cổ trướng (nghi viêm phúc mạc nhiễm khuẩn tự phát — cần nhập viện cấp cứu)."
      ],
      "diagnostics": [
        "Xét nghiệm men gan (AST, ALT — tỷ số AST/ALT thường >2 trong bệnh gan do rượu), GGT, Bilirubin, Albumin, đông máu INR và công thức máu (giảm tiểu cầu là dấu hiệu sớm tăng áp cửa).",
        "Siêu âm ổ bụng và đo độ đàn hồi gan (FibroScan) để phân độ xơ hóa F0–F4.",
        "Nội soi dạ dày–thực quản tầm soát giãn tĩnh mạch thực quản và siêu âm gan + AFP mỗi 6 tháng tầm soát ung thư gan (AASLD / EASL)."
      ],
      "management": [
        "Cai rượu bia hoàn toàn — ngay cả ở giai đoạn xơ gan, ngừng rượu giúp cải thiện rõ rệt tỷ lệ sống còn và giảm nguy cơ biến chứng (Mức A — EASL / AASLD).",
        "Dinh dưỡng chuyên biệt cho người xơ gan: KHÔNG kiêng đạm thái quá (nhu cầu 1,2–1,5 g protein/kg/ngày để tránh teo cơ), ăn chia nhiều bữa nhỏ kèm bữa phụ nhẹ buổi tối giàu tinh bột phức, hạn chế muối <5g/ngày nếu có cổ trướng và bổ sung Vitamin B1 (Thiamin) ở người nghiện rượu (Mức A — ESPEN).",
        "Tuân thủ điều trị biến chứng (chẹn beta không chọn lọc phòng vỡ tĩnh mạch thực quản, lợi tiểu, lactulose) và tầm soát ung thư gan định kỳ mỗi 6 tháng."
      ],
      "homeMonitoring": "Cân nặng mỗi sáng (phát hiện tăng cân nhanh do tích dịch cổ trướng), theo dõi màu phân, độ tỉnh táo và lịch siêu âm gan + AFP mỗi 6 tháng.",
      "doDont": {
        "do": [
          "Ngưng tuyệt đối rượu bia, kể cả rượu thuốc/rượu ngâm thảo dược.",
          "Hỏi bác sĩ Gan mật trước khi uống bất kỳ thuốc giảm đau hay thực phẩm chức năng nào (người xơ gan chỉ dùng Paracetamol liều tối đa ≤2 g/ngày khi cần)."
        ],
        "dont": [
          "Không tự mua thuốc 'giải độc gan', lá cây sắc uống không rõ nguồn gốc (nguy cơ suy gan cấp trên nền gan mạn).",
          "Không tự ý uống NSAIDs (Ibuprofen, Diclofenac) vì gây xuất huyết tiêu hóa và suy thận hội chứng gan–thận."
        ]
      },
      "myths": [
        {
          "myth": "Uống thêm thuốc bổ gan/giải rượu trước khi nhậu sẽ bảo vệ gan khỏi xơ gan.",
          "fact": "Không có viên giải độc gan nào ngăn được tổn thương tế bào gan do cồn; biện pháp bảo vệ duy nhất có bằng chứng mạnh là ngừng hoặc giảm tối đa rượu bia."
        }
      ],
      "doctorQuestions": [
        "Mức độ xơ hóa gan hiện tại của tôi (FibroScan) đang ở giai đoạn nào?",
        "Tôi có cần nội soi dạ dày tầm soát giãn tĩnh mạch thực quản và siêu âm gan mỗi 6 tháng không?"
      ],
      "sources": "EASL Clinical Practice Guidelines: Management of Alcohol-Related Liver Disease (2018–2024); AASLD Practice Guidance on ALD (2020–2024); ESPEN Guideline on Clinical Nutrition in Liver Disease (2020); Bộ Y tế VN.",
      "relatedNutrients": ["vitamin-b1","protein","vitamin-b9","zinc","milk-thistle-silymarin","artichoke-solanum","sodium"],
      "relatedTips": [
        "first-aid-methanol-food-poisoning",
        "dash-sodium",
        "periodic-screening"
      ],
      "relatedDrugs": [
        "drug-paracetamol-otc",
        "drug-nsaids",
        "drug-herbal-tcm",
        "drug-diuretics",
        "drug-ccb-betablocker",
        "drug-alcohol-meds"
      ]
    },
    {
      "id": "acute-gastroenteritis",
      "name": "Viêm dạ dày ruột cấp ở người lớn (Tiêu chảy cấp / Ngộ độc thực phẩm)",
      "enName": "Acute Gastroenteritis & Foodborne Illness (Adults)",
      "icd": "ICD-11: 1A40",
      "system": "Tiêu hóa",
      "prevalenceLevel": "Rất phổ biến tại VN",
      "evidenceGrade": "A",
      "evidenceDetails": "Bù nước điện giải Oresol chuẩn WHO là nền tảng hàng đầu; không dùng kháng sinh thường quy cho tiêu chảy nước cấp không biến chứng: Mức A (ACG / WHO 2024).",
      "epidemiology": {
        "global": "Gây hàng tỷ đợt bệnh mỗi năm trên toàn cầu, chủ yếu do Norovirus, Rotavirus hoặc vi khuẩn thực phẩm (Salmonella, Campylobacter, E. coli, tụ cầu vàng) (WHO, 2024).",
        "vietnam": "Thường bùng phát mạnh vào mùa nắng nóng và các dịp lễ Tết do thực phẩm bảo quản kém, ăn tiết canh/đồ sống hoặc mất vệ sinh an toàn thực phẩm (Cục ATTP – Bộ Y tế VN).",
        "riskGroups": "Người cao tuổi, phụ nữ mang thai, người suy giảm miễn dịch, người bệnh thận/tim mạch (dễ rối loạn điện giải nhanh khi mất nước)."
      },
      "pathogenesis": "Virus, vi khuẩn hoặc độc tố vi khuẩn trong thực phẩm nhiễm bẩn gây viêm niêm mạc ruột, tăng tiết dịch điện giải vào lòng ruột và rối loạn nhu động ruột, dẫn đến nôn ói, đau quặn bụng và tiêu chảy cấp (thường tự giới hạn sau 2–5 ngày nếu bù nước tốt).",
      "nonModifiable": [
        "Tuổi cao hoặc bệnh nền mạn tính làm giảm khả năng bù trừ khi mất nước."
      ],
      "modifiable": [
        "Ăn thực phẩm tái sống (tiết canh, gỏi cá, hàu sống), thức ăn để ngoài nhiệt độ phòng >2 giờ.",
        "Không rửa tay xà phòng trước khi ăn và sau khi đi vệ sinh."
      ],
      "symptoms": [
        "Đi ngoài phân lỏng/nước ≥3 lần trong 24 giờ, đau quặn bụng từng cơn, buồn nôn hoặc nôn ói.",
        "Có thể kèm sốt nhẹ, mệt mỏi, khát nước và khô miệng."
      ],
      "redFlags": [
        "Dấu hiệu mất nước nặng: khát dữ dội, choáng váng khi đứng dậy, tiểu rất ít hoặc >6–8 giờ không đi tiểu, lơ mơ.",
        "Tiêu chảy phân có máu tươi/nhầy mũi hoặc sốt cao ≥38,5°C kéo dài.",
        "Nôn ói liên tục không uống giữ nước được, đau bụng dữ dội khu trú (loại trừ viêm ruột thừa) hoặc tiêu chảy kéo dài >48–72 giờ ở người cao tuổi/bệnh nền."
      ],
      "diagnostics": [
        "Đa số ca nhẹ không cần xét nghiệm; chẩn đoán dựa trên lâm sàng và dịch tễ bữa ăn.",
        "Xét nghiệm phân (soi/cấy phân), công thức máu và điện giải đồ (Na⁺, K⁺, Creatinine) chỉ định khi tiêu chảy phân máu, sốt cao, mất nước nặng hoặc kéo dài >7 ngày (ACG)."
      ],
      "management": [
        "Bù nước và điện giải sớm bằng dung dịch Oresol độ thẩm thấu thấp pha ĐÚNG tỷ lệ nước theo hướng dẫn trên gói; uống từng ngụm nhỏ liên tục (Mức A — WHO 2024).",
        "Không tự ý dùng kháng sinh trong tiêu chảy phân nước nhẹ không sốt vì đa số do virus hoặc độc tố; kháng sinh chỉ dùng khi có chỉ định bác sĩ trong lỵ trực khuẩn/nhiễm khuẩn xâm lấn (Mức A — ACG).",
        "Ăn nhẹ dễ tiêu ngay khi đỡ nôn (cháo trắng, súp, chuối, khoai tây), tránh sữa béo, đồ cay dầu mỡ và rượu bia; không dùng Loperamide khi có sốt cao hoặc phân máu."
      ],
      "homeMonitoring": "Theo dõi số lần đi ngoài, lượng nước tiểu, màu sắc phân và thân nhiệt; đi khám ngay nếu không bù được nước bằng đường uống.",
      "doDont": {
        "do": [
          "Pha Oresol đúng thể tích nước in trên gói (không chia nhỏ gói ước lượng, không pha đặc) và uống từng ngụm nhỏ nếu đang buồn nôn.",
          "Rửa tay bằng xà phòng ≥20 giây và vệ sinh bề mặt nhà vệ sinh để tránh lây cho người nhà."
        ],
        "dont": [
          "Không tự mua Loperamide (Imodium) uống cầm tiêu chảy khi có sốt cao hoặc phân nhầy máu.",
          "Không tự uống kháng sinh bừa bãi (như Ciprofloxacin, Metronidazole) khi chưa có chẩn đoán."
        ]
      },
      "myths": [
        {
          "myth": "Bị tiêu chảy phải nhịn ăn hoàn toàn và uống ngay thuốc cầm tiêu chảy (Loperamide) để hết đi ngoài.",
          "fact": "Nhịn ăn kéo dài làm chậm phục hồi niêm mạc ruột; còn uống thuốc cầm tiêu chảy khi đang nhiễm khuẩn xâm lấn sẽ giữ độc tố lại trong ruột làm bệnh nặng hơn."
        }
      ],
      "doctorQuestions": [
        "Tình trạng tiêu chảy của tôi có cần xét nghiệm phân hoặc dùng kháng sinh không?",
        "Các thuốc huyết áp/đái tháo đường tôi đang uống hằng ngày (như SGLT2i, ACEi, lợi tiểu) có cần tạm ngưng trong lúc đang mất nước không?"
      ],
      "sources": "ACG Clinical Guideline: Diagnosis, Treatment, and Prevention of Acute Diarrheal Infections in Adults (2016–2024); WHO/UNICEF Acute Diarrhoea Guidance (2024); Bộ Y tế VN.",
      "relatedNutrients": ["oresol","water-electrolytes","probiotics","zinc","colostrum"],
      "relatedTips": ["first-aid-ors-diarrhea","first-aid-methanol-food-poisoning","hand-hygiene-vaccine","first-aid-chemical-poisoning"],
      "relatedDrugs": [
        "drug-gi-otc",
        "drug-quinolone-tetra",
        "drug-nitroimidazole",
        "drug-sulfonylurea-sglt2i"
      ]
    },
    {
      "id": "endometriosis",
      "name": "Lạc nội mạc tử cung (Đau bụng kinh thứ phát)",
      "enName": "Endometriosis",
      "icd": "ICD-11: GA10",
      "system": "Sinh sản – Lão khoa",
      "prevalenceLevel": "Phổ biến tại VN",
      "evidenceGrade": "A",
      "evidenceDetails": "Điều trị nội tiết (Progestin, thuốc tránh thai phối hợp, dụng cụ tử cung chứa Levonorgestrel) & NSAIDs giảm đau là lựa chọn bước 1: Mức A (ESHRE 2022 / ACOG / Bộ Y tế VN).",
      "epidemiology": {
        "global": "Ảnh hưởng khoảng 10% (khoảng 190 triệu) phụ nữ và trẻ gái trong độ tuổi sinh sản trên toàn cầu; thời gian chẩn đoán trung bình thường bị chậm 7–10 năm do dễ bị xem nhẹ là 'đau bụng kinh bình thường' (WHO, 2023).",
        "vietnam": "Gặp phổ biến ở phụ nữ 20–40 tuổi đi khám vì đau bụng kinh dữ dội tăng dần, nang lạc nội mạc buồng trứng (nang sô-cô-la) hoặc khó thụ thai (Bộ Y tế VN).",
        "riskGroups": "Phụ nữ có mẹ hoặc chị em gái mắc bệnh, dậy thì sớm (<11 tuổi), chu kỳ kinh ngắn (<27 ngày), hành kinh kéo dài (>7 ngày) hoặc chưa từng sinh con."
      },
      "pathogenesis": "Mô giống niêm mạc tử cung phát triển lạc chỗ bên ngoài buồng tử cung (buồng trứng, phúc mạc chậu, vách trực tràng–âm đạo). Dưới tác động estrogen hằng tháng, các ổ mô này viêm, chảy máu tại chỗ và tạo mô sẹo dính gây đau vùng chậu mạn tính và giảm khả năng thụ thai.",
      "nonModifiable": [
        "Tiền sử gia đình bậc 1 mắc lạc nội mạc tử cung, bất thường giải phẫu đường ra kinh nguyệt."
      ],
      "modifiable": [
        "Chẩn đoán và kiểm soát nội tiết sớm giúp giảm tiến triển dính vùng chậu và bảo tồn dự trữ buồng trứng."
      ],
      "symptoms": [
        "Đau bụng kinh dữ dội (thường bắt đầu trước kỳ kinh và tăng dần theo năm tháng, ảnh hưởng học tập/công việc, đáp ứng kém với thuốc giảm đau thông thường).",
        "Đau sâu khi quan hệ tình dục, đau vùng chậu mạn tính, đau khi đại tiện hoặc tiểu tiện trong kỳ kinh.",
        "Rong kinh, mệt mỏi kéo dài hoặc khó có thai sau 12 tháng (hoặc 6 tháng nếu ≥35 tuổi)."
      ],
      "redFlags": [
        "Đau bụng dưới dữ dội đột ngột 1 bên kèm buồn nôn, choáng váng (nguy cơ vỡ hoặc xoắn nang buồng trứng — khám cấp cứu Sản Phụ khoa ngay).",
        "Tiểu ra máu hoặc đại tiện ra máu theo chu kỳ kinh nguyệt (nghi lạc nội mạc xâm nhập bàng quang/trực tràng)."
      ],
      "diagnostics": [
        "Siêu âm phụ khoa đầu dò âm đạo (hoặc bụng) phát hiện nang lạc nội mạc buồng trứng (endometrioma) và lạc nội mạc sâu vùng chậu (ESHRE 2022).",
        "Chụp MRI vùng chậu khi nghi ngờ tổn thương xâm lấn sâu; hiện ESHRE 2022 KHÔNG còn bắt buộc phẫu thuật nội soi ổ bụng chỉ để chẩn đoán nếu hình ảnh học và lâm sàng đã rõ."
      ],
      "management": [
        "Điều trị bước 1 bằng thuốc nội tiết (Progestin như Dienogest, thuốc tránh thai nội tiết phối hợp COCs, hoặc vòng tránh thai chứa Levonorgestrel) giúp ức chế ổ lạc nội mạc và giảm đau bền vững, kết hợp NSAIDs đúng liều trong ngày đau (Mức A — ESHRE 2022).",
        "Phẫu thuật nội soi bóc tách chỉ cân nhắc khi đau không đáp ứng điều trị nội khoa, nang lớn có biến chứng hoặc cần hỗ trợ sinh sản (cần đánh giá dự trữ buồng trứng AMH trước mổ).",
        "Chế độ ăn chống viêm (giàu Omega-3, rau xanh, hạn chế thịt đỏ/đồ siêu chế biến), chườm ấm và vật lý trị liệu sàn chậu hỗ trợ giảm đau."
      ],
      "homeMonitoring": "Ghi nhật ký cơn đau theo chu kỳ kinh (thang điểm 1–10), đáp ứng với thuốc và siêu âm theo dõi kích thước nang theo lịch bác sĩ Phụ khoa.",
      "doDont": {
        "do": [
          "Đi khám Sản Phụ khoa sớm nếu đau bụng kinh khiến bạn phải nghỉ học/nghỉ làm hoặc cần uống thuốc giảm đau liều cao mỗi tháng.",
          "Trao đổi sớm kế hoạch sinh con với bác sĩ để có chiến lược bảo tồn dự trữ buồng trứng."
        ],
        "dont": [
          "Không tự ý uống các sản phẩm bổ sung nội tiết/estrogens (như mầm đậu nành liều cao, thảo dược tăng estrogen) không có tư vấn bác sĩ vì có thể kích thích ổ lạc nội mạc.",
          "Không tự ý phẫu thuật bóc nang buồng trứng lặp đi lặp lại nhiều lần vì dễ làm suy giảm dự trữ buồng trứng."
        ]
      },
      "myths": [
        {
          "myth": "Đau bụng kinh dữ dội là chuyện bình thường của phụ nữ, lấy chồng sinh con xong sẽ tự hết.",
          "fact": "Đau bụng kinh dữ dội tăng dần ảnh hưởng sinh hoạt là dấu hiệu bệnh lý (thường gặp nhất là lạc nội mạc tử cung); mang thai chỉ tạm làm dịu triệu chứng chứ không chữa khỏi hẳn bệnh."
        }
      ],
      "doctorQuestions": [
        "Với kết quả siêu âm hiện tại, tôi nên điều trị nội tiết duy trì loại nào để ít tác dụng phụ nhất?",
        "Tình trạng lạc nội mạc của tôi có ảnh hưởng đến dự trữ buồng trứng (AMH) và kế hoạch sinh con không?"
      ],
      "sources": "ESHRE Guideline: Endometriosis (2022); WHO Fact Sheet: Endometriosis (2023); ACOG; Bộ Y tế VN – Hướng dẫn chẩn đoán và điều trị Sản Phụ khoa (2020).",
      "relatedNutrients": [
        "omega3",
        "iron",
        "magnesium",
        "vitamin-d3",
        "curcumin"
      ],
      "relatedTips": [
        "pelvic-floor-urinary-hygiene",
        "zone2-cardio",
        "breathing-stress"
      ],
      "relatedDrugs": [
        "drug-cocs",
        "drug-nsaids",
        "drug-paracetamol-otc"
      ]
    },
    {
      "id": "amd-macular",
      "name": "Thoái hóa hoàng điểm tuổi già (AMD)",
      "enName": "Age-Related Macular Degeneration (AMD)",
      "icd": "ICD-11: 9B75.0",
      "system": "TMH – Mắt – Răng miệng",
      "prevalenceLevel": "Phổ biến ở người ≥55 tuổi tại VN",
      "evidenceGrade": "A",
      "evidenceDetails": "Cai thuốc lá, công thức AREDS2 (Lutein/Zeaxanthin + Kẽm + Vit C/E) làm chậm tiến triển AMD trung bình/muộn & tiêm nội nhãn Anti-VEGF cho thể ướt: Mức A (AAO PPP 2024 / NEI AREDS2).",
      "epidemiology": {
        "global": "Nguyên nhân hàng đầu gây mất thị lực trung tâm không hồi phục ở người trên 55–60 tuổi tại các nước đang già hóa dân số (~200 triệu người toàn cầu; WHO / AAO, 2024).",
        "vietnam": "Đang gia tăng nhanh cùng tốc độ già hóa dân số tại Việt Nam; thường bị phát hiện muộn do người cao tuổi lầm tưởng nhìn mờ chỉ là đục thủy tinh thể thông thường (Bệnh viện Mắt Trung ương).",
        "riskGroups": "Người trên 55–60 tuổi, người hút thuốc lá (tăng nguy cơ gấp 2–4 lần), tăng huyết áp, rối loạn mỡ máu, tiếp xúc tia UV mạnh kéo dài, tiền sử gia đình mắc AMD."
      },
      "pathogenesis": "Vùng hoàng điểm (trung tâm võng mạc phụ trách nhìn sắc nét, đọc chữ, nhận diện khuôn mặt) bị thoái hóa tích tụ lắng đọng drusen (thể khô — chiếm ~85–90%) hoặc hình thành tân mạch bất thường dễ rò dịch/xuất huyết gây mất thị lực nhanh (thể ướt — chiếm ~10–15% nhưng gây phần lớn ca mù nặng).",
      "nonModifiable": [
        "Tuổi cao (>55–60 tuổi) và yếu tố di truyền."
      ],
      "modifiable": [
        "Cai hoàn toàn thuốc lá (yếu tố nguy cơ có thể thay đổi mạnh nhất của AMD).",
        "Đeo kính râm chống tia UV400 khi ra nắng gắt.",
        "Ăn nhiều rau lá xanh đậm giàu Lutein/Zeaxanthin (cải bó xôi, cải xoăn, rau ngót, lòng đỏ trứng) và cá béo giàu Omega-3.",
        "Kiểm soát tốt huyết áp và mỡ máu."
      ],
      "symptoms": [
        "Nhìn mờ dần ở vùng trung tâm, khó đọc chữ nhỏ hoặc khó nhận diện khuôn mặt dù ánh sáng đủ.",
        "Dấu hiệu đặc trưng của thể ướt: nhìn các đường thẳng (khung cửa, lưới Amsler, dòng chữ) bị **cong vênh, méo mó** hoặc thấy một **điểm mờ/mảng tối đen** cố định ở chính giữa tầm nhìn."
      ],
      "redFlags": [
        "Nhìn đường thẳng đột ngột bị cong vẹo/biến dạng hoặc xuất hiện mảng đen trung tâm tăng nhanh trong vài ngày — KHÁM CHUYÊN KHOA MẮT (ĐÁY MẮT) CẤP CỨU TRONG 1–2 TUẦN để tiêm Anti-VEGF kịp thời cứu thị lực."
      ],
      "diagnostics": [
        "Soi đáy mắt giãn đồng tử và chụp cắt lớp quang học võng mạc (OCT) — tiêu chuẩn vàng phát hiện sớm drusen, phù hoàng điểm và tân mạch hắc mạc (AAO PPP 2024).",
        "Tự kiểm tra thị lực trung tâm tại nhà bằng bảng lưới Amsler (Amsler Grid) từng mắt một."
      ],
      "management": [
        "AMD thể khô trung bình hoặc muộn 1 bên: bổ sung công thức chuẩn **AREDS2** (Lutein 10 mg + Zeaxanthin 2 mg + Vitamin C 500 mg + Vitamin E 400 IU + Kẽm 80 mg + Đồng 2 mg — KHÔNG dùng Beta-carotene ở người hút thuốc) giúp giảm ~25% nguy cơ tiến triển nặng (Mức A — NEI AREDS2 10-year / AAO 2024).",
        "AMD thể ướt: tiêm nội nhãn thuốc kháng yếu tố tăng trưởng nội mô mạch máu (Anti-VEGF) định kỳ tại chuyên khoa Mắt giúp giữ và cải thiện thị lực rõ rệt (Mức A).",
        "Ngừng thuốc lá, đeo kính chống UV và kiểm soát huyết áp."
      ],
      "homeMonitoring": "Tự kiểm tra từng mắt với bảng lưới Amsler hằng tuần; nếu thấy đường kẻ bị cong méo hoặc mờ khuyết mới xuất hiện, đi khám chuyên khoa Đáy mắt ngay.",
      "doDont": {
        "do": [
          "Khám mắt giãn đồng tử định kỳ 1–2 năm/lần từ tuổi 50–60 (hằng năm từ ≥65 tuổi).",
          "Ăn đều rau lá xanh đậm giàu Lutein/Zeaxanthin và cá béo 2 bữa/tuần."
        ],
        "dont": [
          "Không chủ quan cho rằng nhìn mờ ở tuổi già chỉ là đục thủy tinh thể chờ chín mới mổ.",
          "Không dùng viên bổ mắt chứa Beta-carotene liều cao nếu đang hoặc từng hút thuốc lá (tăng nguy cơ ung thư phổi)."
        ]
      },
      "myths": [
        {
          "myth": "Thoái hóa hoàng điểm thể ướt là vô phương cứu chữa, chắc chắn sẽ mù hoàn toàn.",
          "fact": "Phát hiện sớm qua lưới Amsler/OCT và tiêm nội nhãn Anti-VEGF đúng phác đồ giúp bảo tồn thị lực hữu ích cho phần lớn bệnh nhân; hơn nữa AMD chủ yếu ảnh hưởng thị lực trung tâm chứ hiếm khi gây mù tối đen hoàn toàn."
        }
      ],
      "doctorQuestions": [
        "Tình trạng hoàng điểm của tôi hiện ở giai đoạn nào (sớm, trung bình hay thể ướt) và tôi có đủ chỉ định uống công thức AREDS2 không?",
        "Tôi cần chụp OCT kiểm tra lại sau bao lâu?"
      ],
      "sources": "AAO Age-Related Macular Degeneration Preferred Practice Pattern (2024); NEI / NIH AREDS2 10-Year Follow-up Study (JAMA Ophthalmology, 2022); Bệnh viện Mắt Trung ương.",
      "relatedNutrients": [
        "lutein-zeaxanthin",
        "omega3",
        "vitamin-c",
        "vitamin-e",
        "zinc",
        "copper"
      ],
      "relatedTips": [
        "screening-65-plus",
        "sun-protection",
        "desk-ergonomics"
      ],
      "relatedDrugs": [
        "drug-statin",
        "drug-antiplatelets"
      ]
    },
  {
    "id": "pediatric-myopia",
    "name": "Cận thị học đường & Tật khúc xạ trẻ em",
    "enName": "Pediatric Myopia & Childhood Refractive Errors",
    "icd": "ICD-11: 9D00.0",
    "system": "TMH – Mắt – Răng miệng",
    "prevalenceLevel": "Rất phổ biến tại đô thị Việt Nam (30–50% học sinh)",
    "evidenceGrade": "A",
    "evidenceDetails": "Hoạt động ngoài trời ≥2 giờ/ngày giảm ~50% nguy cơ khởi phát cận thị & kiểm soát tiến triển bằng kính quang học chuyên biệt / Atropine nồng độ thấp: Mức A (WSPOS Myopia Consensus 2025 / WHO).",
    "epidemiology": {
      "global": "Cận thị đang gia tăng nhanh toàn cầu, đặc biệt tại Đông Á và Đông Nam Á; ước tính gần 50% dân số thế giới có thể bị cận thị vào năm 2050 nếu không can thiệp (WHO / WSPOS, 2025).",
      "vietnam": "Tỷ lệ tật khúc xạ (chủ yếu là cận thị) ở học sinh tại các đô thị lớn Việt Nam đạt khoảng 30–50% và có xu hướng trẻ hóa từ bậc tiểu học (Bộ Y tế VN / Bệnh viện Mắt Trung ương).",
      "riskGroups": "Trẻ em học tập nhìn gần kéo dài, ít ra ngoài trời ban ngày, dùng màn hình sớm/nhiều, trẻ có bố hoặc mẹ (đặc biệt cả hai) bị cận thị."
    },
    "pathogenesis": "Nhãn cầu phát triển dài quá mức theo trục trước–sau khiến hình ảnh hội tụ phía trước võng mạc thay vì đúng trên võng mạc. Thiếu ánh sáng tự nhiên ngoài trời (làm giảm tiết dopamine võng mạc ức chế giãn trục nhãn cầu) và nhìn gần liên tục kéo dài là hai cơ chế môi trường chủ chốt thúc đẩy cận thị tiến triển.",
    "nonModifiable": [
      "Yếu tố di truyền (nguy cơ tăng gấp 2–3 lần nếu có 1 phụ huynh cận thị và cao hơn nữa nếu cả hai cận thị).",
      "Khởi phát cận thị sớm trước 7–8 tuổi làm tăng nguy cơ tiến triển thành cận thị nặng (≥ -6,00 D)."
    ],
    "modifiable": [
      "Tăng thời gian hoạt động ngoài trời dưới ánh sáng tự nhiên lên **tối thiểu 2 giờ/ngày** (kể cả ngày râm mát vẫn có tác dụng bảo vệ; WSPOS 2025).",
      "Tuân thủ quy tắc màn hình WHO (0-1-2): 0 giờ dưới 2 tuổi, ≤1 giờ/ngày ở trẻ 2–4 tuổi, hạn chế màn hình giải trí ≤2 giờ/ngày từ 5 tuổi trở lên.",
      "Áp dụng quy tắc 20-20-20 khi học/đọc sách và giữ khoảng cách đọc ≥30–35 cm trong đủ ánh sáng."
    ],
    "symptoms": [
      "Nheo mắt, nghiêng đầu khi nhìn bảng hoặc xem tivi; hay tiến sát lại gần màn hình hoặc cúi sát mặt vào vở.",
      "Mỏi mắt, nhức đầu nhẹ cuối buổi học, hay dụi mắt hoặc chớp mắt liên tục.",
      "Kết quả học tập giảm sút bất ngờ do không đọc rõ chữ trên bảng."
    ],
    "redFlags": [
      "Trẻ dưới 6 tuổi có dấu hiệu lé/lác mắt, che một mắt khi nhìn hoặc lệch độ khúc xạ lớn giữa hai mắt (nguy cơ nhược thị không hồi phục nếu phát hiện muộn).",
      "Trẻ cận thị nặng (≥ -6,00 D) đột ngột thấy chớp sáng, ruồi bay tăng vọt hoặc màn che tầm nhìn — KHÁM MẮT CẤP CỨU loại trừ bong võng mạc."
    ],
    "diagnostics": [
      "Đo khúc xạ có liệt điều tiết (nhỏ thuốc giãn đồng tử tại chuyên khoa Mắt) là tiêu chuẩn vàng ở trẻ em để tránh chẩn đoán nhầm cận thị giả do co quắp điều tiết (WSPOS 2025 / Bệnh viện Mắt TW).",
      "Đo chiều dài trục nhãn cầu (Axial Length) định kỳ mỗi 6 tháng giúp theo dõi chính xác tốc độ tiến triển cận thị."
    ],
    "management": [
      "Đeo kính gọng đúng độ được kê sau khám liệt điều tiết — KHÔNG cố tình đeo kính non độ vì nghiên cứu RCT cho thấy đeo thiếu độ làm cận thị tiến triển NHANH hơn (Mức A — WSPOS 2025).",
      "Với trẻ cận thị tiến triển nhanh (tăng ≥0,50–0,75 D/năm), bác sĩ nhãn khoa có thể chỉ định các phương pháp kiểm soát cận thị đã được kiểm chứng: kính gọng kiểm soát cận thị (DIMS/H.A.L.T.), kính áp tròng ban đêm Ortho-K, hoặc thuốc nhỏ mắt Atropine nồng độ thấp (0,01%–0,05%) (Mức A — WSPOS 2025).",
      "Duy trì tối thiểu 2 giờ/ngày ngoài trời và tái khám mắt định kỳ mỗi 6 tháng."
    ],
    "homeMonitoring": "Nhắc trẻ nghỉ mắt mỗi 20 phút khi học, kiểm tra tư thế ngồi và lịch ra ngoài trời hằng ngày; ghi lại độ kính mỗi lần tái khám 6 tháng.",
    "doDont": {
      "do": [
        "Cho trẻ khám mắt định kỳ mỗi 6–12 tháng kể từ tuổi mầm non (3–5 tuổi) dù chưa than mờ.",
        "Ưu tiên chơi thể thao hoặc đi bộ ngoài trời ban ngày tổng ≥2 giờ/ngày."
      ],
      "dont": [
        "Không tự ý mua thuốc nhỏ mắt Atropine hoặc kính chống ánh sáng xanh với kỳ vọng 'chữa khỏi cận thị' (kính lọc ánh sáng xanh không có bằng chứng ngăn cận thị tiến triển).",
        "Không ép trẻ bỏ kính hoặc đeo kính thấp độ hơn đơn bác sĩ."
      ]
    },
    "myths": [
      {
        "myth": "Đeo kính sớm sẽ làm mắt bị phụ thuộc và tăng độ nhanh hơn.",
        "fact": "Ngược lại, trẻ cận thị không đeo kính hoặc đeo kính non độ phải điều tiết liên tục, làm hình ảnh mờ võng mạc ngoại biên và khiến độ cận tăng nhanh hơn; đồng thời dễ gây nhược thị ở trẻ nhỏ."
      },
      {
        "myth": "Bài tập đảo mắt hoặc thực phẩm chức năng sáng mắt có thể chữa khỏi cận thị không cần kính.",
        "fact": "Chưa có bằng chứng khoa học nào chứng minh bài tập mắt hay viên uống giúp rút ngắn trục nhãn cầu đã giãn dài. Kiểm soát cận thị chỉ đạt hiệu quả bằng ánh sáng ngoài trời và phương pháp quang học/y khoa được bác sĩ nhãn khoa chỉ định."
      }
    ],
    "doctorQuestions": [
      "Con tôi đã được đo khúc xạ liệt điều tiết chưa và tốc độ tăng độ trong 6–12 tháng qua có cần can thiệp kiểm soát cận thị không?",
      "Với độ tuổi và mức độ cận hiện tại, phương pháp nào (kính kiểm soát cận thị, Ortho-K hay Atropine nồng độ thấp) phù hợp và an toàn nhất?"
    ],
    "sources": "WSPOS Myopia Consensus Statement (2025); WHO Guidelines on Physical Activity, Sedentary Behaviour and Sleep for Children (Quy tắc 0-1-2); Bộ Y tế Việt Nam & Bệnh viện Mắt Trung ương.",
    "relatedNutrients": [
      "vitamin-a",
      "lutein-zeaxanthin",
      "omega3",
      "vitamin-d3"
    ],
    "relatedTips": [
      "desk-ergonomics",
      "morning-sunlight"
    ],
    "relatedDrugs": [
      "drug-eyedrops-steroid"
    ]
  },
  {
    "id": "pediatric-rickets-vitd",
    "name": "Còi xương do thiếu Vitamin D ở trẻ em",
    "enName": "Nutritional Rickets (Vitamin D Deficiency in Children)",
    "icd": "ICD-11: 5B57.0",
    "system": "Nhi khoa",
    "prevalenceLevel": "Phổ biến ở trẻ <2 tuổi tại Việt Nam nếu không dự phòng Vitamin D",
    "evidenceGrade": "A",
    "evidenceDetails": "Bổ sung dự phòng Vitamin D3 400 IU/ngày cho trẻ <12 tháng (600 IU/ngày từ 1 tuổi) phòng còi xương: Mức A (Global Consensus 2016 / AAP / Viện Dinh dưỡng Quốc gia VN 2026).",
    "epidemiology": {
      "global": "Còi xương dinh dưỡng vẫn là vấn đề y tế công cộng đáng lưu ý ở trẻ nhũ nhi và trẻ nhỏ tại nhiều quốc gia nhiệt đới do thói quen che chắn nắng và hàm lượng Vitamin D trong sữa mẹ thấp (Global Consensus on Nutritional Rickets).",
      "vietnam": "Tổng điều tra Dinh dưỡng Quốc gia ghi nhận tỷ lệ thiếu/không đủ Vitamin D ở trẻ em Việt Nam vẫn ở mức đáng kể, đặc biệt tại khu vực đô thị ít không gian ngoài trời và ở trẻ bú mẹ hoàn toàn không bổ sung Vitamin D3 (Viện Dinh dưỡng Quốc gia VN, 2026).",
      "riskGroups": "Trẻ bú mẹ hoàn toàn không uống dự phòng Vitamin D3, trẻ sinh non/nhẹ cân, trẻ ít ra ngoài trời hoặc sống trong nhà thiếu ánh sáng, trẻ có chế độ ăn thiếu Canxi."
    },
    "pathogenesis": "Thiếu Vitamin D làm giảm mạnh khả năng hấp thu Canxi và Photpho tại ruột, dẫn đến giảm khoáng hóa sụn tăng trưởng và mô xương đang phát triển, gây mềm xương, biến dạng đầu xương dài và chậm phát triển thể chất.",
    "nonModifiable": [
      "Trẻ sinh non (dự trữ Vitamin D và Canxi từ mẹ trong quý 3 thai kỳ thấp).",
      "Mẹ bị thiếu Vitamin D nặng trong thai kỳ."
    ],
    "modifiable": [
      "Bổ sung dự phòng Vitamin D3 đường uống đều đặn hằng ngày ngay từ tuần đầu sau sinh.",
      "Đảm bảo khẩu phần giàu Canxi theo độ tuổi khi trẻ bắt đầu ăn dặm (sữa, chế phẩm sữa, cá nhỏ, đậu phụ, rau xanh).",
      "Mẹ mang thai và cho con bú duy trì đủ Vitamin D và Canxi theo khuyến nghị."
    ],
    "symptoms": [
      "Giai đoạn sớm thường không đặc hiệu: trẻ quấy khóc, ngủ không sâu giấc, chậm phát triển vận động (chậm lẫy, chậm ngồi, chậm đi) hoặc chậm mọc răng.",
      "Giai đoạn rõ rệt: thóp rộng chậm liền, bờ thóp mềm, chuỗi hạt sườn, cổ tay/cổ chân to bè, chân vòng kiềng (chữ O) hoặc chữ X khi trẻ bắt đầu đứng đi."
    ],
    "redFlags": [
      "Trẻ sơ sinh hoặc nhũ nhi xuất hiện cơn co giật, co rút bàn tay/bàn chân hoặc thở rít thanh quản do hạ Canxi máu nặng — CẤP CỨU NHI KHOA NGAY.",
      "Biến dạng lồng ngực rõ hoặc xương chi cong vẹo tiến triển nhanh."
    ],
    "diagnostics": [
      "Xét nghiệm sinh hóa: Vitamin D 25-OH huyết thanh (<30 nmol/L hay <12 ng/mL là thiếu nặng gây nguy cơ còi xương cao; 30–50 nmol/L là không đủ), Canxi máu, Photpho máu, Phosphatase kiềm (ALP — thường tăng cao) và PTH (Global Consensus / AAP).",
      "Chụp X-quang cổ tay hoặc khớp gối (khi có dấu hiệu lâm sàng nghi ngờ) thấy đầu hành xương loe rộng hình chén, tua gai."
    ],
    "management": [
      "Dự phòng chuẩn cho mọi trẻ sơ sinh và nhũ nhi <12 tháng (đặc biệt trẻ bú mẹ hoàn toàn hoặc uống <1 lít sữa công thức/ngày): **Vitamin D3 400 IU/ngày**; trẻ từ 1 tuổi trở lên: **600 IU/ngày** (Mức A — AAP / Global Consensus / Viện Dinh dưỡng Quốc gia VN 2026).",
      "Điều trị còi xương đã chẩn đoán: bác sĩ nhi khoa kê liều điều trị Vitamin D3 (thường 2.000 IU/ngày ở trẻ <12 tháng hoặc 3.000–6.000 IU/ngày ở trẻ lớn hơn trong tối thiểu 90 ngày) KÈM đủ Canxi (≥500 mg/ngày qua ăn uống hoặc bổ sung) rồi chuyển về liều duy trì (Mức A).",
      "Không tự ý dùng liều cao Vitamin D (liều tấn công hàng trăm nghìn đơn vị) khi không có chỉ định bác sĩ vì nguy cơ ngộ độc Vitamin D, tăng Canxi máu và vôi hóa thận."
    ],
    "homeMonitoring": "Dùng ống nhỏ giọt/xịt Vitamin D3 đúng liều chuẩn mỗi ngày (tránh nhỏ trực tiếp quá tay); theo dõi mốc vận động và biểu đồ tăng trưởng chiều cao của trẻ.",
    "doDont": {
      "do": [
        "Bổ sung Vitamin D3 dạng giọt 400 IU/ngày cho trẻ sơ sinh ngay từ những ngày đầu sau sinh.",
        "Đảm bảo trẻ ăn dặm đủ nhóm thực phẩm giàu Canxi khi bước sang tháng thứ 6."
      ],
      "dont": [
        "Không phơi nắng trực tiếp cho trẻ dưới 6 tháng tuổi (AAP khuyến cáo tránh nắng trực tiếp để phòng bỏng da và nguy cơ ung thư da về sau; phơi nắng qua cửa kính hoàn toàn không tạo Vitamin D).",
        "Không tự kết luận trẻ bị còi xương chỉ vì thấy rụng tóc vành khăn hay ra mồ hôi trộm."
      ]
    },
    "myths": [
      {
        "myth": "Trẻ rụng tóc vành khăn và ra mồ hôi trộm khi ngủ chắc chắn là bị còi xương, cần uống Canxi liều cao.",
        "fact": "Rụng tóc vành khăn chủ yếu do ma sát đầu trẻ với gối khi nằm ngửa, còn ra mồ hôi đầu là sinh lý bình thường do hệ thần kinh thực vật chưa hoàn thiện. Tự uống Canxi liều cao khi trẻ không thiếu có thể gây táo bón, giảm hấp thu sắt/kẽm và lắng đọng thận."
      },
      {
        "myth": "Phơi nắng sáng sớm (6–7 giờ) giúp trẻ tổng hợp đủ Vitamin D nên không cần uống nhỏ giọt.",
        "fact": "Tia UVB tạo Vitamin D hầu như rất yếu vào sáng sớm 6–7 giờ, trong khi tia nắng mạnh 10–15 giờ lại gây hại cho da non của trẻ. Vì vậy, bổ sung Vitamin D3 đường uống đúng liều là giải pháp an toàn và đáng tin cậy nhất."
      }
    ],
    "doctorQuestions": [
      "Con tôi có thực sự cần xét nghiệm Vitamin D 25-OH và ALP hay chỉ cần duy trì liều dự phòng 400–600 IU/ngày?",
      "Khẩu phần sữa và ăn dặm hiện tại của bé đã đủ nhu cầu Canxi theo tuổi chưa?"
    ],
    "sources": "Global Consensus Recommendations on Prevention and Management of Nutritional Rickets (JCEM, 2016); AAP Clinical Report on Vitamin D & Sun Safety; Viện Dinh dưỡng Quốc gia Việt Nam — Nhu cầu dinh dưỡng khuyến nghị (2026).",
    "relatedNutrients": [
      "vitamin-d3",
      "calcium",
      "magnesium",
      "phosphorus"
    ],
    "relatedTips": [
      "sun-protection",
      "periodic-screening"
    ],
    "relatedDrugs": [
      "drug-antiepileptics",
      "drug-corticosteroids"
    ]
  },
  {
    "id": "autism-spectrum-disorder",
    "name": "Rối loạn phổ tự kỷ ở trẻ em (ASD — Sàng lọc sớm)",
    "enName": "Autism Spectrum Disorder (ASD)",
    "icd": "ICD-11: 6A02",
    "system": "Nhi khoa",
    "prevalenceLevel": "Gặp ở khoảng 1/100 trẻ toàn cầu; phát hiện sớm tại VN đang cải thiện",
    "evidenceGrade": "A",
    "evidenceDetails": "Sàng lọc đặc hiệu ASD lúc 18 & 24 tháng (AAP/CDC) và can thiệp hành vi–ngôn ngữ sớm (EIBI / trị liệu ngôn ngữ) giúp cải thiện rõ rệt kỹ năng giao tiếp và hòa nhập: Mức A.",
    "epidemiology": {
      "global": "WHO ước tính khoảng 1/100 trẻ em trên toàn cầu nằm trên phổ tự kỷ; dữ liệu giám sát CDC tại Mỹ ghi nhận tỷ lệ cao hơn nhờ sàng lọc sớm rộng rãi (WHO / CDC, 2024–2025).",
      "vietnam": "Số trẻ được chẩn đoán tại Bệnh viện Nhi Trung ương và các bệnh viện nhi tuyến tỉnh tăng nhanh trong thập kỷ qua nhờ nâng cao nhận thức cộng đồng, song nhiều trẻ vẫn được đưa đi khám muộn sau 3 tuổi (Bộ Y tế VN / BV Nhi TW).",
      "riskGroups": "Trẻ có anh/chị ruột mắc ASD, sinh cực non/nhẹ cân, tuổi bố mẹ cao khi sinh; bé trai có tỷ lệ chẩn đoán cao hơn bé gái khoảng 3–4 lần."
    },
    "pathogenesis": "Rối loạn phát triển thần kinh có nền tảng di truyền đa gen kết hợp yếu tố sinh học sớm trong thai kỳ/chu sinh làm thay đổi cách não bộ xử lý thông tin xã hội, giao tiếp và cảm giác. **Khẳng định khoa học tuyệt đối:** Vắc-xin (kể cả MMR) KHÔNG gây ra tự kỷ (WHO / CDC / hàng chục nghiên cứu quy mô triệu trẻ).",
    "nonModifiable": [
      "Yếu tố di truyền và cấu trúc kết nối thần kinh bẩm sinh."
    ],
    "modifiable": [
      "Tương tác mặt đối mặt, đọc sách, trò chuyện trực tiếp hằng ngày và hạn chế tuyệt đối màn hình thụ động ở trẻ dưới 2 tuổi.",
      "Phát hiện sớm qua sàng lọc 18–24 tháng để can thiệp trong 'giai đoạn vàng' dưới 3 tuổi khi độ mềm dẻo thần kinh cao nhất."
    ],
    "symptoms": [
      "Khiếm khuyết giao tiếp – tương tác xã hội: ít hoặc không giao tiếp bằng mắt, gọi tên không quay lại (dù thính lực bình thường), không biết chỉ tay chia sẻ điều thú vị lúc 12–14 tháng, chậm nói hoặc nhại lời máy móc.",
      "Hành vi rập khuôn & sở thích thu hẹp: xếp đồ chơi thành hàng dài, xoay bánh xe lặp đi lặp lại, vẫy tay/nhón gót, khó chịu dữ dội khi thay đổi lịch trình quen thuộc, quá nhạy cảm hoặc kém nhạy cảm với âm thanh/ánh sáng/kết cấu thức ăn."
    ],
    "redFlags": [
      "Trẻ **mất đột ngột các kỹ năng ngôn ngữ hoặc giao tiếp xã hội đã từng có** (thoái lùi phát triển) ở BẤT KỲ độ tuổi nào — KHÁM CHUYÊN KHOA NHI / TÂM THẦN NHI NGAY.",
      "12 tháng chưa bập bẹ hoặc chưa biết vẫy tay/chỉ ngón; 16 tháng chưa nói được từ đơn; 24 tháng chưa ghép được cụm 2 từ có nghĩa (không tính nhại lại)."
    ],
    "diagnostics": [
      "Sàng lọc định kỳ theo khuyến cáo **AAP & CDC**: sàng lọc đặc hiệu ASD cho mọi trẻ tại mốc khám **18 tháng và 24 tháng tuổi** bằng bảng hỏi cha mẹ **M-CHAT-R/F** (20–23 câu), kết hợp sàng lọc phát triển tổng quát lúc 9, 18 và 30 tháng. (Lưu ý song song: **USPSTF** đánh giá chưa đủ bằng chứng [Mức I] để khuyến cáo hay phản đối sàng lọc đại trà ở trẻ không có lo ngại, nhưng tại Việt Nam, Bệnh viện Nhi TW áp dụng chủ động bảng M-CHAT-R/F nhằm không bỏ sót giai đoạn vàng).",
      "Chẩn đoán xác định dựa trên đánh giá đa chuyên ngành (bác sĩ tâm thần nhi, chuyên viên tâm lý, âm ngữ trị liệu) theo tiêu chuẩn **DSM-5-TR / ICD-11** (thang ADOS-2, ADI-R) và bắt buộc đo thính lực loại trừ điếc bẩm sinh."
    ],
    "management": [
      "Can thiệp sớm đa mô thức dựa trên bằng chứng là trụ cột chính: can thiệp hành vi phát triển tự nhiên (ESDM, ABA chuẩn đạo đức), âm ngữ trị liệu (Speech Therapy) và hoạt động trị liệu (Occupational Therapy) với sự đồng hành trực tiếp của gia đình (Mức A — AAP / NICE).",
      "Không có thuốc nào 'chữa khỏi' tự kỷ; thuốc chỉ được bác sĩ tâm thần nhi cân nhắc cho các triệu chứng đi kèm nặng (như kích động tự gây thương tích, tăng động nặng, động kinh hoặc rối loạn giấc ngủ kháng trị).",
      "Phối hợp giáo dục hòa nhập và hỗ trợ tâm lý cho cha mẹ để tránh kiệt sức."
    ],
    "homeMonitoring": "Theo dõi các mốc phát triển giao tiếp – vận động theo tháng tuổi; ghi nhật ký video ngắn các hành vi băn khoăn để mang theo khi khám chuyên khoa Nhi/Tâm bệnh.",
    "doDont": {
      "do": [
        "Đưa trẻ đi kiểm tra thính lực và khám phát triển ngay khi có bất kỳ nghi ngờ nào — không chờ 'lớn lên tự biết nói'.",
        "Chơi tương tác trực tiếp với con mỗi ngày theo sở thích của trẻ và kết nối chuyên viên trị liệu được đào tạo bài bản."
      ],
      "dont": [
        "Không tin vào các liệu pháp chưa có bằng chứng hoặc nguy hiểm như thải độc kim loại nặng (chelation), truyền tế bào gốc không kiểm chứng, uống dung dịch MMS/Chlorine dioxide hay kiêng khem cực đoan không có chỉ định bác sĩ.",
        "Không trì hoãn tiêm chủng vì tin đồn sai lệch vắc-xin gây tự kỷ."
      ]
    },
    "myths": [
      {
        "myth": "Trẻ tự kỷ là do bố mẹ cho xem tivi/điện thoại nhiều hoặc do tiêm vắc-xin MMR.",
        "fact": "Tự kỷ là rối loạn phát triển thần kinh có nguồn gốc sinh học – di truyền, hoàn toàn KHÔNG do vắc-xin. Xem màn hình quá sớm không trực tiếp sinh ra tự kỷ nhưng làm trầm trọng thêm tình trạng chậm nói và giảm tương tác xã hội ở trẻ."
      },
      {
        "myth": "Chờ đến 3–4 tuổi trẻ tự khắc biết nói rồi sẽ hết.",
        "fact": "Trì hoãn đánh giá làm lỡ 'giai đoạn vàng' can thiệp trước 3 tuổi — thời điểm não bộ tiếp nhận trị liệu ngôn ngữ và giao tiếp hiệu quả nhất."
      }
    ],
    "doctorQuestions": [
      "Điểm sàng lọc M-CHAT-R/F của con tôi đang ở mức nguy cơ nào và cần làm thêm đánh giá chuyên sâu (ADOS-2, đo thính lực) ở đâu?",
      "Gia đình nên ưu tiên mục tiêu can thiệp tại nhà nào ngay trong lúc chờ lịch trị liệu chuyên khoa?"
    ],
    "sources": "AAP Clinical Report: Identification, Evaluation, and Management of Children With ASD (2020–2024); CDC Clinical Screening for ASD (2025); WHO Autism Fact Sheet; Bộ Y tế VN & Bệnh viện Nhi Trung ương.",
    "relatedNutrients": [
      "omega3",
      "vitamin-d3",
      "iron",
      "zinc"
    ],
    "relatedTips": [
      "sleep-hygiene",
      "periodic-screening"
    ],
    "relatedDrugs": []
  },
  {
    "id": "croup-laryngotracheitis",
    "name": "Viêm thanh khí phế quản cấp (Croup — Ho ông ổng ở trẻ nhỏ)",
    "enName": "Acute Laryngotracheobronchitis (Croup)",
    "icd": "ICD-11: CA06.0",
    "system": "Nhi khoa",
    "prevalenceLevel": "Phổ biến ở trẻ 6 tháng – 3 tuổi khi giao mùa tại Việt Nam",
    "evidenceGrade": "A",
    "evidenceDetails": "Dexamethasone uống đơn liều (0,15–0,6 mg/kg theo chỉ định bác sĩ) giảm rõ rệt phù nề thanh quản và tỷ lệ nhập viện: Mức A (CPS / NICE / AAP).",
    "epidemiology": {
      "global": "Ảnh hưởng khoảng 3–5% trẻ em dưới 6 tuổi mỗi năm, đỉnh mắc ở nhóm 6 tháng đến 3 tuổi, chủ yếu do virus Parainfluenza (chiếm ~75%) và một phần do RSV, cúm, SARS-CoV-2 (NICE / CPS).",
      "vietnam": "Rất hay gặp vào mùa lạnh và thời điểm giao mùa ở miền Bắc cũng như mùa mưa ở miền Nam; thường khởi phát đột ngột về đêm khiến phụ huynh dễ hoảng loạn (Bệnh viện Nhi TW / BV Nhi Đồng).",
      "riskGroups": "Trẻ từ 6 tháng đến 3 tuổi (đường thở vùng hạ thanh môn còn rất hẹp nên chỉ cần phù nề nhẹ đã gây hẹp khít đường thở)."
    },
    "pathogenesis": "Virus đường hô hấp gây viêm phù nề niêm mạc thanh quản và vùng hạ thanh môn (nơi hẹp nhất của đường thở trẻ nhỏ), tạo ra tiếng ho đặc trưng như tiếng chó sủa ('ho ông ổng'), khàn tiếng và tiếng thở rít thì hít vào.",
    "nonModifiable": [
      "Đặc điểm giải phẫu đường thở nhỏ hẹp tự nhiên ở trẻ dưới 3–5 tuổi."
    ],
    "modifiable": [
      "Tiêm phòng đầy đủ vắc-xin cúm mùa hằng năm và vắc-xin bạch hầu – Hib (TCMR) để loại trừ viêm nắp thanh môn nguy hiểm.",
      "Tránh khói thuốc lá thụ động và giữ vệ sinh tay cho trẻ."
    ],
    "symptoms": [
      "Khởi đầu như cảm cúm nhẹ 1–2 ngày (sổ mũi, sốt nhẹ), sau đó xuất hiện đột ngột (thường nặng hơn về đêm): **ho ông ổng** (nghe vang rỗng như tiếng chó sủa hoặc hải cẩu).",
      "Giọng khàn, khóc khàn tiếng.",
      "**Thở rít thì hít vào** (âm thanh rít cao khi trẻ hít hơi vào), rõ hơn khi trẻ quấy khóc hoặc gắng sức."
    ],
    "redFlags": [
      "**Thở rít nghe rõ ngay cả khi trẻ đang nằm yên/nghỉ ngơi** — ĐƯA ĐI KHÁM CẤP CỨU NGAY.",
      "Rút lõm hõm ức, rút lõm lồng ngực, cánh mũi phập phồng, thở nhanh gắng sức.",
      "Trẻ chảy nước dãi nhiều, không nuốt được, cổ ngửa ra sau (cảnh giác viêm nắp thanh môn cấp — tuyệt đối không cố đè lưỡi khám họng).",
      "Môi tái tím, lờ đờ, kích thích vật vã hoặc SpO2 <92%."
    ],
    "diagnostics": [
      "Chẩn đoán chủ yếu dựa vào lâm sàng điển hình (ho ông ổng + khàn tiếng + thở rít) và đánh giá mức độ nặng theo **thang điểm Westley Croup Score** (CPS / NICE).",
      "Không khuyến cáo chụp X-quang cổ thường quy ở ca điển hình vì không cần thiết và có thể làm trẻ kích thích, nặng thêm tình trạng co thắt đường thở."
    ],
    "management": [
      "**Trấn an giữ trẻ bình tĩnh** là bước sơ cứu quan trọng nhất tại nhà (trẻ càng khóc mạnh, đường thở càng phù nề và hẹp hơn); bế trẻ tư thế ngồi thẳng, cho uống nước ấm/bú đủ dịch.",
      "**Corticoid uống đơn liều theo chỉ định bác sĩ** (Dexamethasone 0,15–0,6 mg/kg uống 1 liều duy nhất) là điều trị tiêu chuẩn giúp giảm phù nề thanh quản rõ rệt sau 1–2 giờ ở mọi mức độ (Mức A — NICE / CPS / Bộ Y tế VN).",
      "Trường hợp trung bình–nặng (thở rít khi nghỉ, rút lõm lồng ngực): bác sĩ cấp cứu cho khí dung Adrenaline (Epinephrine) kèm Dexamethasone và theo dõi tối thiểu 2–4 giờ tại bệnh viện.",
      "KHÔNG dùng kháng sinh vì >95% nguyên nhân là virus; KHÔNG dùng siro ức chế ho hay kháng histamin gây buồn ngủ."
    ],
    "homeMonitoring": "Đếm nhịp thở, quan sát hõm ức/bờ sườn khi trẻ ngủ yên và lắng nghe xem còn tiếng thở rít lúc nghỉ không; triệu chứng thường nặng nhất trong 2 đêm đầu và cải thiện dần sau 3–5 ngày.",
    "doDont": {
      "do": [
        "Giữ trẻ thật bình tĩnh trong lòng bố mẹ, cho uống đủ nước/sữa và hạ sốt bằng Paracetamol đúng liều theo cân nặng nếu sốt.",
        "Đưa trẻ đi khám sớm để bác sĩ đánh giá mức độ và cân nhắc liều Dexamethasone phù hợp."
      ],
      "dont": [
        "Không tự ý xông tinh dầu nóng (bạc hà, khuynh diệp) hoặc hơi nước quá nóng gây bỏng đường thở và kích ứng co thắt thanh quản nặng hơn.",
        "Không tự mua kháng sinh hay tự pha thuốc khí dung tại nhà."
      ]
    },
    "myths": [
      {
        "myth": "Trẻ ho ông ổng khàn tiếng nặng là viêm phổi, phải uống kháng sinh mạnh ngay.",
        "fact": "Croup hầu hết do virus Parainfluenza gây phù nề vùng thanh quản, kháng sinh hoàn toàn không có tác dụng diệt virus. Điều trị hiệu quả nhất theo y khoa thực chứng là giữ trẻ bình tĩnh và dùng Dexamethasone theo chỉ định bác sĩ."
      }
    ],
    "doctorQuestions": [
      "Mức độ Croup của con tôi hiện tại ở mức nhẹ hay trung bình và có cần uống 1 liều Dexamethasone không?",
      "Những dấu hiệu cụ thể nào trong đêm nay báo hiệu tôi cần đưa bé quay lại cấp cứu ngay?"
    ],
    "sources": "NICE Clinical Knowledge Summaries: Croup (2024); Canadian Paediatric Society (CPS) Practice Point: Acute Management of Croup; Bộ Y tế VN & Bệnh viện Nhi Trung ương.",
    "relatedNutrients": [
      "water-electrolytes",
      "zinc"
    ],
    "relatedTips": [
      "first-aid-fever-dengue",
      "hand-hygiene-vaccine"
    ],
    "relatedDrugs": [
      "drug-paracetamol-otc",
      "drug-corticosteroids"
    ]
  },
  {
    "id": "hyperemesis-gravidarum",
    "name": "Nôn nghén nặng thai kỳ (Hyperemesis Gravidarum)",
    "enName": "Hyperemesis Gravidarum (HG)",
    "icd": "ICD-11: JA60.1",
    "system": "Sinh sản – Lão khoa",
    "prevalenceLevel": "Gặp ở 0,3–3,6% thai kỳ; nguyên nhân nhập viện hàng đầu quý 1",
    "evidenceGrade": "A",
    "evidenceDetails": "Phân tầng bằng thang điểm PUQE, bù dịch NaCl 0,9% + Kali, bổ sung bắt buộc Thiamine (Vitamin B1) trước truyền đường & thuốc chống nôn an toàn thai kỳ theo bậc thang: Mức A (RCOG Green-top Guideline No. 69, 2024 / ACOG).",
    "epidemiology": {
      "global": "Nôn nghén thông thường (NVP) gặp ở ~70–80% thai phụ, trong khi thể nặng Hyperemesis Gravidarum (HG) chiếm 0,3–3,6% thai kỳ và là nguyên nhân nhập viện phổ biến nhất trong 3 tháng đầu (RCOG GTG 69, 2024).",
      "vietnam": "Rất thường gặp tại các khoa Sản ở Việt Nam nhưng dễ bị coi nhẹ là 'ốm nghén bình thường ai cũng bị', dẫn đến nhập viện muộn trong tình trạng mất nước nặng, rối loạn điện giải hoặc sụt cân nhiều (Bệnh viện Từ Dũ / BV Phụ sản TW).",
      "riskGroups": "Thai phụ mang đa thai, chửa trứng, tiền sử HG ở lần mang thai trước (nguy cơ tái phát rất cao), có mẹ/chị gái từng bị HG, hoặc bệnh lý tiêu hóa/tuyến giáp nền."
    },
    "pathogenesis": "Liên quan mật thiết đến độ nhạy cảm cao của não bộ với hormone GDF15 (do nhau thai tiết ra) và nồng độ hCG tăng cao trong tam cá nguyệt 1, dẫn đến nôn ói dai dẳng không kiểm soát, gây mất nước, hạ Kali máu, nhiễm ceton đói và thiếu hụt Vitamin B1 cấp.",
    "nonModifiable": [
      "Yếu tố di truyền liên quan gen GDF15, tiền sử từng bị HG, đa thai."
    ],
    "modifiable": [
      "Điều trị chống nôn sớm ngay khi triệu chứng bắt đầu ảnh hưởng ăn uống thay vì chịu đựng đến khi kiệt sức.",
      "Chia nhỏ bữa ăn khô, ít mùi, tránh kích thích mùi thức ăn và uống dịch từng ngụm nhỏ."
    ],
    "symptoms": [
      "Buồn nôn và nôn ói dữ dội nhiều lần trong ngày, không giữ được thức ăn và nước uống.",
      "Sụt **>5% trọng lượng cơ thể** so với trước khi mang thai.",
      "Khô môi, khát nhiều, nước tiểu rất ít và sẫm màu, chóng mặt khi đứng dậy, mệt lả ảnh hưởng nặng nề sinh hoạt và tâm lý."
    ],
    "redFlags": [
      "Không uống giữ được nước trong >24 giờ, tiểu rất ít (<500 mL/ngày) hoặc nước tiểu sẫm màu như nước trà đặc — NHẬP VIỆN BÙ DỊCH NGAY.",
      "Nôn ra máu, đau bụng dữ dội, sốt cao hoặc vàng da (loại trừ bệnh lý ngoại khoa/gan mật).",
      "Nhìn đôi, lú lẫn, đi loạng choạng (cấp cứu nghi **bệnh não Wernicke** do thiếu Vitamin B1 nặng)."
    ],
    "diagnostics": [
      "Đánh giá mức độ nặng bằng **thang điểm PUQE** (Pregnancy-Unique Quantification of Emesis: nhẹ ≤6, trung bình 7–12, nặng ≥13) (RCOG 2024).",
      "Xét nghiệm khi nhập viện: Điện giải đồ (Na, K), chức năng thận, tổng phân tích nước tiểu (tìm ceton niệu và loại trừ nhiễm khuẩn tiết niệu), men gan, TSH/fT4 (phân biệt cường giáp thoáng qua do hCG) và siêu âm thai (loại trừ đa thai/thai trứng)."
    ],
    "management": [
      "Biện pháp hỗ trợ mức nhẹ: chia 5–6 bữa nhỏ khô (bánh quy lạt, bánh mì nướng), tránh đồ béo/cay nồng; **Gừng** và **Vitamin B6 (Pyridoxine)** có bằng chứng hỗ trợ giảm buồn nôn nhẹ–trung bình (RCOG 2024 / ACOG).",
      "Thuốc chống nôn an toàn thai kỳ theo bậc thang của bác sĩ sản khoa: hàng 1 gồm phối hợp **Doxylamine + Vitamin B6** hoặc kháng histamin/phenothiazine; hàng 2 gồm Metoclopramide (tối đa 5 ngày) hoặc Ondansetron theo cân nhắc lợi ích–nguy cơ (Mức A — RCOG 2024).",
      "Nhập viện bù dịch tĩnh mạch khi mất nước/ceton niệu hoặc sụt >5% cân nặng: ưu tiên **NaCl 0,9% có bổ sung KCl**; **BẮT BUỘC bổ sung Thiamine (Vitamin B1)** đường uống hoặc tiêm tĩnh mạch trước khi truyền bất kỳ dung dịch chứa đường (Glucose/Dextrose) nào để phòng bệnh não Wernicke (Mức A — RCOG 2024).",
      "Hỗ trợ tâm lý vì HG làm tăng mạnh nguy cơ lo âu và trầm cảm chu sinh."
    ],
    "homeMonitoring": "Theo dõi cân nặng hằng tuần, màu sắc và số lần đi tiểu trong ngày, khả năng uống giữ nước và tự đánh giá mức độ nôn theo thang PUQE.",
    "doDont": {
      "do": [
        "Đi khám sản khoa sớm ngay khi nôn nhiều không uống đủ nước hoặc sụt cân, không cố chịu đựng.",
        "Uống nước lạnh/nước điện giải từng ngụm nhỏ rải rác suốt ngày thay vì uống một hơi đầy."
      ],
      "dont": [
        "Không tự ý truyền dịch đường (Glucose 5%) tại nhà hoặc phòng khám tư khi nôn kéo dài mà chưa bổ sung Vitamin B1 (nguy cơ khởi phát bệnh não Wernicke tổn thương não vĩnh viễn).",
        "Không ép bản thân uống viên sắt liều cao khi đang nôn dữ dội (có thể tạm ngưng viên sắt ngắn ngày theo hướng dẫn bác sĩ, nhưng duy trì Acid Folic)."
      ]
    },
    "myths": [
      {
        "myth": "Ốm nghén càng nặng chứng tỏ thai càng khỏe, chỉ cần cố chịu qua 3 tháng đầu là hết, không nên uống thuốc sợ hại thai.",
        "fact": "Nghén nặng (HG) gây mất nước, rối loạn điện giải và suy dinh dưỡng cho cả mẹ lẫn thai. Nhiều nhóm thuốc chống nôn thai kỳ (như Doxylamine + Vitamin B6) đã có dữ liệu an toàn vững chắc từ hàng triệu thai kỳ và giúp bảo vệ sức khỏe mẹ–bé."
      }
    ],
    "doctorQuestions": [
      "Mức độ nghén của tôi theo thang PUQE hiện tại cần điều trị ngoại trú hay nhập viện truyền dịch?",
      "Tôi có cần bổ sung Vitamin B1 (Thiamine) và tạm điều chỉnh viên sắt trong lúc đang nôn nhiều không?"
    ],
    "sources": "RCOG Green-top Guideline No. 69: The Management of Nausea and Vomiting of Pregnancy and Hyperemesis Gravidarum (Cập nhật 2024); ACOG Practice Bulletin No. 189; Phác đồ Sản khoa Bệnh viện Từ Dũ / Bộ Y tế VN.",
    "relatedNutrients": [
      "vitamin-b6",
      "vitamin-b1",
      "water-electrolytes",
      "vitamin-b9",
      "potassium"
    ],
    "relatedTips": [
      "hydration-habit"
    ],
    "relatedDrugs": [
      "drug-antihistamine",
      "drug-corticosteroids"
    ]
  },
  {
    "id": "lactation-mastitis",
    "name": "Tắc tia sữa & Viêm tuyến vú sau sinh (Phổ Mastitis)",
    "enName": "Lactation Mastitis Spectrum & Ductal Narrowing",
    "icd": "ICD-11: JB46.1",
    "system": "Sinh sản – Lão khoa",
    "prevalenceLevel": "Gặp ở 10–20% bà mẹ cho con bú, hay gặp nhất trong 6 tuần đầu",
    "evidenceGrade": "A",
    "evidenceDetails": "Tiếp tục cho bú sinh lý, chườm lạnh giảm phù nề, dùng NSAIDs/Paracetamol giảm viêm đau, TRÁNH bóp nặn mạnh và chỉ dùng kháng sinh khi viêm tuyến vú do vi khuẩn: ABM Clinical Protocol #36 (Revised 2022) / WHO.",
    "epidemiology": {
      "global": "Ảnh hưởng khoảng 10–20% phụ nữ đang nuôi con bằng sữa mẹ, đỉnh mắc trong 2–6 tuần đầu sau sinh và là nguyên nhân hàng đầu khiến mẹ cai sữa sớm ngoài ý muốn (ABM Protocol #36, 2022 / WHO).",
      "vietnam": "Rất phổ biến tại Việt Nam; thực hành sai lầm phổ biến là thuê dịch vụ 'thông tắc tia sữa' bóp nặn mạnh tay hoặc chườm nóng kéo dài, làm tăng tỷ lệ phù nề nặng và biến chứng áp xe vú phải chích rạch (Bệnh viện Phụ sản TW / BV Từ Dũ).",
      "riskGroups": "Mẹ tăng tiết sữa quá mức (hút kích sữa quá dày), ngậm bắt vú chưa đúng gây nứt đầu ti, bỏ cữ bú/hút đột ngột, mặc áo ngực chật gây tỳ đè mô vú."
    },
    "pathogenesis": "Theo mô hình sinh lý bệnh cập nhật (ABM 2022), 'tắc tia sữa' thực chất không phải do cục sữa đóng rắn nút kín ống dẫn mà do **phù nề mô kẽ và hẹp lòng ống dẫn sữa** quanh nang tuyến bị căng ứ. Nếu tiếp tục kích thích hút quá mức hoặc bóp nặn mạnh sẽ gây chấn thương vi mạch, viêm mô kẽ nặng (viêm tuyến vú không nhiễm khuẩn), từ đó tạo điều kiện cho vi khuẩn (thường là *Staphylococcus aureus*) phát triển thành viêm tuyến vú nhiễm khuẩn và áp xe vú.",
    "nonModifiable": [
      "Cơ địa tuyến sữa dày, phản xạ xuống sữa mạnh trong những tuần đầu sau sinh."
    ],
    "modifiable": [
      "Cho bé bú trực tiếp theo nhu cầu sinh lý với khớp ngậm đúng.",
      "Hạn chế lạm dụng máy hút sữa kích sữa vượt quá nhu cầu thực tế của trẻ.",
      "Chăm sóc nhẹ nhàng, tránh mặc áo bó sát và tránh bóp nặn/máy rung mạnh lên bầu ngực."
    ],
    "symptoms": [
      "Khởi đầu: một vùng bầu vú căng cứng, có khối lổn nhổn, ấn đau tức, da hơi đỏ ấm (cương sữa / hẹp ống dẫn sữa / viêm tuyến vú giai đoạn viêm).",
      "Tiến triển sang viêm tuyến vú nhiễm khuẩn: mảng đỏ nóng đau lan rộng hình chêm, kèm triệu chứng toàn thân **sốt ≥38,5°C, rét run, đau mỏi người như cảm cúm** kéo dài >24 giờ."
    ],
    "redFlags": [
      "Sốt cao ≥38,5°C, rét run, tim đập nhanh kéo dài **>24 giờ** không cải thiện dù đã chườm lạnh và nghỉ ngơi — KHÁM BÁC SĨ ĐỂ ĐÁNH GIÁ DÙNG KHÁNG SINH.",
      "Xuất hiện khối mềm phập phều, đau nhói dữ dội tăng dần hoặc chảy mủ từ đầu ti (nghi áp xe vú — cần siêu âm vú và chọc hút/dẫn lưu)."
    ],
    "diagnostics": [
      "Chẩn đoán chủ yếu dựa trên khám lâm sàng bầu vú và diễn biến triệu chứng toàn thân trong 24 giờ (ABM Protocol #36, 2022).",
      "Siêu âm tuyến vú khi nghi ngờ khối tụ dịch/áp xe vú hoặc không đáp ứng sau 48 giờ điều trị kháng sinh."
    ],
    "management": [
      "**Tiếp tục cho bé bú bình thường theo nhu cầu** (sữa mẹ khi viêm tuyến vú vẫn an toàn cho trẻ; KHÔNG vắt bỏ sữa và KHÔNG cố gắng 'hút kiệt' bằng máy vì sẽ càng kích thích tăng tiết sữa làm phù nề nặng hơn) (Mức A — ABM 2022 / WHO).",
      "**Chườm lạnh** (túi chườm bọc khăn) lên vùng sưng đỏ 10–15 phút mỗi giờ để co mạch giảm phù nề mô kẽ, kết hợp **NSAIDs (Ibuprofen)** hoặc **Paracetamol** đúng liều giúp giảm viêm đau an toàn khi cho con bú (ABM 2022).",
      "**Tránh tuyệt đối bóp nặn mạnh, đắp lá hoặc chườm nóng kéo dài** lên vùng đang sưng đỏ nóng.",
      "**Kháng sinh đường uống** (như Dicloxacillin/Cephalexin hoặc Clindamycin nếu dị ứng Penicillin theo kê đơn bác sĩ, thường 10–14 ngày) chỉ dành cho viêm tuyến vú do vi khuẩn (sốt/triệu chứng toàn thân kéo dài >24 giờ hoặc không cải thiện với chăm sóc bảo tồn) (Mức A — ABM 2022)."
    ],
    "homeMonitoring": "Theo dõi nhiệt độ cơ thể, kích thước vùng đỏ đau mỗi 6–12 giờ; nếu sau 24 giờ chườm lạnh và giảm đau vẫn sốt hoặc sưng đau tăng, đi khám sản khoa ngay.",
    "doDont": {
      "do": [
        "Điều chỉnh khớp ngậm của bé sâu đúng kỹ thuật và nghỉ ngơi, uống đủ nước.",
        "Chườm lạnh nhẹ nhàng sau cữ bú và mặc áo ngực nâng đỡ vừa vặn, không gọng cứng."
      ],
      "dont": [
        "Không để người khác bóp nặn mạnh tay, dùng lược chải, máy rung hay bàn chải điện ấn vào khối cứng (gây bầm tụ máu, tổn thương ống sữa và tăng nguy cơ áp xe vú).",
        "Không tự ý uống kháng sinh ngay khi mới hơi căng tức nhẹ chưa sốt, nhưng cũng không trì hoãn khám khi đã sốt >24 giờ."
      ]
    },
    "myths": [
      {
        "myth": "Tắc tia sữa phải chườm nóng thật nóng và bóp nặn thật mạnh cho 'tan cục sữa tắc' ra.",
        "fact": "Theo hướng dẫn cập nhật ABM Protocol #36 (2022), nguyên nhân tắc là phù nề mô kẽ làm hẹp ống dẫn sữa. Nhiệt nóng làm giãn mạch tăng phù nề, còn bóp nặn mạnh làm vỡ vi mạch và dập nát mô tuyến, rất dễ biến tắc tia đơn thuần thành áp xe vú nặng."
      },
      {
        "myth": "Mẹ bị viêm tuyến vú phải cai sữa hoặc vắt bỏ sữa vì sữa bị nhiễm khuẩn hại cho bé.",
        "fact": "Viêm tuyến vú KHÔNG phải chống chỉ định nuôi con bằng sữa mẹ. Tiếp tục cho bé bú sinh lý giúp lưu thông sữa nhẹ nhàng nhất và các kháng sinh điều trị viêm tuyến vú thông thường đều an toàn cho trẻ bú mẹ."
      }
    ],
    "doctorQuestions": [
      "Tình trạng hiện tại của tôi là viêm tuyến vú không nhiễm khuẩn hay đã cần dùng kháng sinh, và thuốc kê có an toàn để tiếp tục cho bé bú không?",
      "Tôi có cần siêu âm vú để loại trừ khối áp xe không?"
    ],
    "sources": "Academy of Breastfeeding Medicine (ABM) Clinical Protocol #36: The Mastitis Spectrum (Revised 2022); WHO Mastitis Guidance; Bệnh viện Từ Dũ / BV Phụ sản Trung ương.",
    "relatedNutrients": [
      "water-electrolytes",
      "choline",
      "vitamin-c"
    ],
    "relatedTips": [
      "hydration-habit"
    ],
    "relatedDrugs": [
      "drug-nsaids",
      "drug-paracetamol-otc",
      "drug-macrolide-betalactam"
    ]
  },
  {
    "id": "pregnancy-thyroid-disorders",
    "name": "Rối loạn tuyến giáp trong thai kỳ (Suy giáp & Cường giáp thai kỳ)",
    "enName": "Thyroid Disorders in Pregnancy",
    "icd": "ICD-11: JA65.Y",
    "system": "Nội tiết – Tuyến giáp",
    "prevalenceLevel": "Gặp ở 2–4% thai kỳ; ảnh hưởng trực tiếp phát triển não thai nhi",
    "evidenceGrade": "A",
    "evidenceDetails": "Điều chỉnh sớm liều Levothyroxine ở thai phụ suy giáp (thường tăng ~20–30% ngay khi biết có thai) & ưu tiên PTU trong tam cá nguyệt 1 ở cường giáp Basedow: Mức A (ATA Pregnancy Thyroid Guideline / Bộ Y tế VN).",
    "epidemiology": {
      "global": "Suy giáp (rõ và dưới lâm sàng) ảnh hưởng khoảng 2–3% thai kỳ, còn cường giáp gặp ở 0,1–0,4% (chủ yếu do Basedow hoặc cường giáp thoáng qua do hCG trong quý 1) (ATA).",
      "vietnam": "Rối loạn tuyến giáp thai kỳ ngày càng được phát hiện nhiều qua sàng lọc quý 1 tại Việt Nam; tình trạng thiếu hụt I-ốt nhẹ vẫn tồn tại ở một số nhóm phụ nữ mang thai chưa dùng muối I-ốt đều đặn (Viện Dinh dưỡng Quốc gia VN, 2026 / Hội Nội tiết – ĐTĐ VN).",
      "riskGroups": "Phụ nữ có tiền sử bệnh tuyến giáp (Hashimoto, Basedow), bướu cổ, có kháng thể Anti-TPO dương tính, tiền sử sảy thai/sinh non, đái tháo đường type 1, hoặc mang thai ≥30 tuổi."
    },
    "pathogenesis": "Trong 12–16 tuần đầu, thai nhi chưa tự tổng hợp đủ hormone tuyến giáp mà phụ thuộc hoàn toàn vào nguồn T4 truyền qua nhau thai từ mẹ để phát triển hệ thần kinh trung ương. Đồng thời, hormone hCG tăng cao ở quý 1 có cấu trúc tương tự TSH nên có thể làm TSH giảm sinh lý hoặc gây cường giáp thoáng qua (hay đi kèm nghén nặng).",
    "nonModifiable": [
      "Tiền sử bệnh tự miễn tuyến giáp (Anti-TPO dương tính, Basedow) hoặc từng phẫu thuật/điều trị I-ốt phóng xạ trước đó."
    ],
    "modifiable": [
      "Bổ sung đủ I-ốt trong giai đoạn chuẩn bị mang thai, thai kỳ và cho con bú (tổng ~220–250 mcg/ngày theo WHO/ATA và Viện Dinh dưỡng Quốc gia VN 2026; tránh vượt ngưỡng tối đa 500–600 mcg/ngày).",
      "Khám nội tiết ngay khi thử que 2 vạch nếu đang điều trị tuyến giáp sẵn."
    ],
    "symptoms": [
      "Suy giáp thai kỳ: thường kín đáo hoặc dễ nhầm với mệt mỏi thai kỳ (mệt nhiều, táo bón, sợ lạnh, tăng cân nhanh, phù nhẹ).",
      "Cường giáp thai kỳ: tim đập nhanh >100 lần/phút khi nghỉ, run tay, sụt cân hoặc không tăng cân dù ăn được, nóng bức vã mồ hôi, mắt lồi (nếu do Basedow)."
    ],
    "redFlags": [
      "Thai phụ cường giáp xuất hiện sốt cao, tim đập rất nhanh (>130–140 lần/phút), kích động, nôn tiêu chảy nhiều — CẤP CỨU NGHI CƠN BÃO GIÁP.",
      "Thai phụ đang dùng thuốc kháng giáp (PTU / Methimazole) bị **sốt, đau họng, loét miệng** (nghi giảm bạch cầu hạt) hoặc **vàng da, nước tiểu sẫm** (nghi tổn thương gan) — NGỪNG THUỐC VÀ ĐI KHÁM CẤP CỨU NGAY."
    ],
    "diagnostics": [
      "Xét nghiệm **TSH và fT4** (diễn giải theo **khoảng tham chiếu riêng từng tam cá nguyệt**; quý 1 TSH sinh lý thấp hơn người không mang thai).",
      "Xét nghiệm kháng thể **Anti-TPO** (đánh giá nguy cơ suy giáp tiến triển và viêm giáp sau sinh) và **TRAb** (bắt buộc ở thai phụ có tiền sử Basedow để đánh giá nguy cơ cường giáp thai nhi/sơ sinh) (ATA)."
    ],
    "management": [
      "**Suy giáp thai kỳ:** Dùng **Levothyroxine** theo đơn bác sĩ nội tiết để giữ TSH trong ngưỡng mục tiêu thai kỳ; phụ nữ đang uống Levothyroxine trước mang thai thường cần tăng liều khoảng 20–30% ngay khi phát hiện có thai và xét nghiệm lại TSH mỗi 4 tuần trong nửa đầu thai kỳ (Mức A — ATA).",
      "**Cường giáp thoáng qua do hCG (quý 1):** Thường tự cải thiện sau tuần 14–18, chỉ điều trị hỗ trợ (bù dịch nếu nghén nặng), KHÔNG dùng thuốc kháng giáp tổng hợp.",
      "**Cường giáp Basedow cần điều trị:** Dùng liều thấp nhất hiệu quả giữ fT4 ở giới hạn trên của mức bình thường thai kỳ; **ưu tiên Propylthiouracil (PTU) trong 16 tuần đầu** (giảm nguy cơ dị tật thai so với Methimazole), sau tuần 16 bác sĩ cân nhắc chuyển sang **Methimazole** để giảm nguy cơ độc gan cho mẹ. **Chống chỉ định tuyệt đối I-ốt phóng xạ (I-131)** trong thai kỳ (Mức A — ATA).",
      "Uống Levothyroxine lúc đói buổi sáng và **giãn cách ít nhất 4 giờ** với viên sắt, Canxi hoặc vitamin tổng hợp bầu."
    ],
    "homeMonitoring": "Đếm mạch buổi sáng khi nghỉ (nếu cường giáp), tuân thủ lịch xét nghiệm TSH/fT4 mỗi 2–4 tuần theo hẹn và ghi rõ giờ uống tách riêng Levothyroxine với viên bầu.",
    "doDont": {
      "do": [
        "Báo ngay bác sĩ Nội tiết khi có kế hoạch mang thai hoặc vừa thử thai dương tính nếu đang uống thuốc tuyến giáp.",
        "Uống Levothyroxine cách viên sắt và Canxi tối thiểu 4 giờ để không bị cản hấp thu."
      ],
      "dont": [
        "Không tự ý ngừng thuốc Levothyroxine hay thuốc kháng giáp khi biết mình mang thai (ngừng đột ngột gây nguy cơ sảy thai, tiền sản giật, sinh non và ảnh hưởng trí tuệ thai).",
        "Không tự uống thực phẩm chức năng chiết xuất tảo biển/rong biển liều cao chứa quá nhiều I-ốt (có thể làm nặng cường giáp hoặc ức chế tuyến giáp thai nhi)."
      ]
    },
    "myths": [
      {
        "myth": "Đang mang thai uống thuốc tuyến giáp (Levothyroxine) sẽ gây dị tật cho thai nhi nên phải ngưng ngay.",
        "fact": "Levothyroxine có cấu trúc giống hệt hormone tuyến giáp tự nhiên của cơ thể, hoàn toàn an toàn và thiết yếu cho sự phát triển não bộ thai nhi. Ngược lại, tự ý ngưng thuốc khi suy giáp mới gây nguy hiểm thực sự cho thai."
      }
    ],
    "doctorQuestions": [
      "Mức TSH và fT4 hiện tại của tôi có đạt mục tiêu cho tam cá nguyệt này chưa và bao lâu tôi cần xét nghiệm lại?",
      "Nếu tôi bị cường giáp Basedow, tôi nên dùng PTU đến tuần thứ mấy và có cần làm xét nghiệm kháng thể TRAb không?"
    ],
    "sources": "American Thyroid Association (ATA) Guidelines for the Diagnosis and Management of Thyroid Disease During Pregnancy and the Postpartum; Viện Dinh dưỡng Quốc gia VN (2026); Hội Nội tiết – Đái tháo đường Việt Nam.",
    "relatedNutrients": [
      "iodine",
      "selenium",
      "iron",
      "calcium",
      "vitamin-b9"
    ],
    "relatedTips": [
      "periodic-screening",
      "smart-lab-prep-fasting"
    ],
    "relatedDrugs": [
      "drug-levothyroxine",
      "drug-antithyroid",
      "drug-ccb-betablocker"
    ]
  },
  {
    "id": "frailty-sarcopenia-falls",
    "name": "Hội chứng dễ vỡ, Suy giảm khối cơ (Sarcopenia) & Phòng ngừa té ngã",
    "enName": "Frailty, Sarcopenia & Falls in Older Adults",
    "icd": "ICD-11: FB32.Y / MG2A",
    "system": "Sinh sản – Lão khoa",
    "prevalenceLevel": "Rất phổ biến ở người ≥60 tuổi tại Việt Nam (20–30% có nguy cơ suy giảm cơ/té ngã)",
    "evidenceGrade": "A",
    "evidenceDetails": "Bài tập đa thành phần (kháng lực + thăng bằng) phòng té ngã ở người ≥65 tuổi: Mức B (USPSTF 2024); chẩn đoán suy giảm sức khỏe cơ theo tiêu chuẩn châu Á mở rộng từ tuổi 50–64 & ≥65: AWGS 2025 Consensus Update.",
    "epidemiology": {
      "global": "Té ngã là nguyên nhân hàng đầu gây chấn thương nặng và tử vong do tai nạn ở người ≥65 tuổi; suy giảm khối cơ (Sarcopenia) ảnh hưởng khoảng 18–28% người cao tuổi châu Á theo cập nhật AWGS 2025 (WHO / AWGS, 2025).",
      "vietnam": "Việt Nam thuộc nhóm quốc gia có tốc độ già hóa dân số nhanh nhất châu Á; suy giảm cơ, yếu sức nắm tay và té ngã trong nhà tắm/cầu thang là nguyên nhân phổ biến gây gãy cổ xương đùi và mất tự chủ sinh hoạt ở người cao tuổi (Hội Lão khoa VN / Bệnh viện Lão khoa TW).",
      "riskGroups": "Người ≥65 tuổi (và nhóm 50–64 tuổi ít vận động theo AWGS 2025), người từng té ngã trong 12 tháng qua, sụt cân không chủ ý, ít ăn đạm, dùng thuốc ngủ/hạ áp gây tụt huyết áp tư thế, suy giảm thị lực hoặc thoái hóa khớp nặng."
    },
    "pathogenesis": "Từ tuổi 50, khối lượng và sức mạnh cơ xương giảm tự nhiên mỗi năm nếu không tập kháng lực và ăn đủ đạm (đặc biệt acid amin Leucine). Khi sức cơ, tốc độ đi bộ và dự trữ sinh lý giảm dưới ngưỡng ('hội chứng dễ vỡ' — Frailty), chỉ một tác nhân nhỏ (nhiễm trùng nhẹ, đổi thuốc, trượt sàn) cũng đủ gây té ngã, gãy xương và suy sụp chức năng kéo dài.",
    "nonModifiable": [
      "Quá trình lão hóa sinh học tự nhiên sau tuổi 50–65 và tiền sử đột quỵ/bệnh thần kinh nền."
    ],
    "modifiable": [
      "Tập kháng lực (nâng tạ nhẹ, dây kháng lực, đứng lên–ngồi xuống ghế) kết hợp bài tập thăng bằng (Thái cực quyền, đứng một chân có điểm vịn) tối thiểu 2–3 buổi/tuần (USPSTF 2024, Grade B).",
      "Đảm bảo đủ đạm chất lượng cao **1,0–1,2 g/kg/ngày** ở người cao tuổi khỏe mạnh (trừ người suy thận mạn nặng cần theo chỉ định bác sĩ) phân bổ đều 3 bữa.",
      "Rà soát bỏ thuốc gây buồn ngủ/tụt huyết áp tư thế và cải tạo an toàn nhà ở (tay vịn nhà tắm, thảm chống trượt, đèn ngủ cảm biến)."
    ],
    "symptoms": [
      "Đứng dậy khỏi ghế thấp khó khăn phải chống tay, leo 1 tầng cầu thang mệt nhanh, mở nắp lọ/vặn khăn yếu hơn trước rõ rệt.",
      "Đi bộ chậm lại, bước ngắn, dễ loạng choạng khi quay người hoặc đứng lên đột ngột.",
      "Sụt cân không chủ ý (≥4,5 kg hoặc ≥5% cân nặng trong 1 năm), mệt mỏi kéo dài, giảm hẳn hoạt động ngoài trời."
    ],
    "redFlags": [
      "Vừa té ngã kèm đập đầu (đặc biệt khi đang dùng thuốc chống đông Warfarin/DOACs/Aspirin), đau háng/đùi không tự đứng dậy được hoặc lú lẫn sau ngã — CẤP CỨU NGAY.",
      "Té ngã lặp lại ≥2 lần trong vòng 12 tháng hoặc ngất xỉu đột ngột không rõ nguyên nhân."
    ],
    "diagnostics": [
      "Sàng lọc tại cộng đồng theo **AWGS 2025** (áp dụng cho cả nhóm **50–64 tuổi** và **≥65 tuổi**): đo vòng bắp chân, bảng hỏi SARC-F, đo sức nắm tay bằng lực kế và đánh giá tốc độ đi bộ / bài kiểm tra đứng lên–ngồi xuống 5 lần (5-time chair stand).",
      "Đánh giá khối cơ xương chi (ASM/chiều cao²) bằng máy DEXA hoặc phân tích trở kháng điện sinh học (BIA) tại chuyên khoa Lão khoa.",
      "Đánh giá nguy cơ té ngã đa yếu tố: đo huyết áp tư thế (nằm – đứng), kiểm tra thị lực, bàn chân, Vitamin D 25-OH và rà soát toàn bộ đơn thuốc đang dùng (USPSTF 2024 / World Falls Guidelines)."
    ],
    "management": [
      "**Can thiệp vận động là biện pháp hiệu quả nhất** được **USPSTF 2024 khuyến cáo Mức B** cho người ≥65 tuổi nguy cơ té ngã: kết hợp tập kháng lực tăng sức cơ đùi–lưng và tập thăng bằng/dáng đi đều đặn tối thiểu 2–3 buổi/tuần (giảm đáng kể tỷ lệ té ngã và gãy xương).",
      "**Dinh dưỡng phục hồi cơ:** cung cấp đủ năng lượng và đạm (1,0–1,2 g/kg/ngày từ cá, trứng, thịt nạc, đậu phụ, sữa chua/đạm Whey bổ trợ nếu ăn kém), chia đều 20–30 g đạm mỗi bữa chính; lưu ý điều chỉnh riêng nếu có bệnh thận mạn giai đoạn 3b–5.",
      "**Can thiệp đa yếu tố cá thể hóa** (USPSTF 2024, Grade C): khử kê đơn thuốc gây ngã (thuốc ngủ, kháng histamin thế hệ 1, hạ áp quá mức), mổ đục thủy tinh thể khi có chỉ định, chọn giày dép đế bám chắc và lắp tay vịn nhà vệ sinh.",
      "Lưu ý cập nhật **USPSTF 2024**: bổ sung Vitamin D đơn độc ở người cao tuổi KHÔNG thiếu Vitamin D không còn được khuyến cáo đại trà để ngừa té ngã; chỉ bổ sung khi có thiếu hụt hoặc loãng xương theo chỉ định bác sĩ."
    ],
    "homeMonitoring": "Tự kiểm tra bài test đứng lên–ngồi xuống ghế không chống tay 5 lần định kỳ mỗi 3 tháng (nếu mất ≥12 giây gợi ý yếu cơ chi dưới); ghi nhận mọi lần trượt ngã hoặc suýt ngã để báo bác sĩ.",
    "doDont": {
      "do": [
        "Duy trì tập kháng lực nhẹ và bài tập thăng bằng 2–3 buổi/tuần, kèm đi bộ hằng ngày.",
        "Lắp tay vịn trong nhà tắm, dùng thảm chống trượt, bỏ dây điện vướng lối đi và bật đèn đủ sáng khi đi vệ sinh ban đêm."
      ],
      "dont": [
        "Không vì sợ ngã mà nằm/ngồi yên một chỗ suốt ngày (bất động làm teo cơ cực nhanh chỉ sau 1–2 tuần và tăng nguy cơ ngã nặng hơn).",
        "Không ăn kiêng đạm quá mức ở người cao tuổi bình thường vì sợ 'mỡ máu/gout' dẫn đến suy kiệt khối cơ."
      ]
    },
    "myths": [
      {
        "myth": "Người già yếu đi, đi chậm và hay vấp ngã là quy luật tuổi già không thể đảo ngược.",
        "fact": "Các thử nghiệm lâm sàng chứng minh ngay cả người trên 75–85 tuổi vẫn tăng được sức mạnh cơ bắp, cải thiện thăng bằng và giảm mạnh nguy cơ té ngã chỉ sau 8–12 tuần tập kháng lực phù hợp kết hợp đủ đạm."
      }
    ],
    "doctorQuestions": [
      "Trong đơn thuốc hiện tại của tôi/người thân, có thuốc nào làm tăng nguy cơ chóng mặt, tụt huyết áp tư thế hoặc té ngã có thể giảm liều/đổi không?",
      "Với bệnh nền hiện tại (đặc biệt chức năng thận), mức nạp đạm và chương trình tập kháng lực nào an toàn nhất?"
    ],
    "sources": "Asian Working Group for Sarcopenia (AWGS) 2025 Consensus Update (Nature Aging, 2025); USPSTF Falls Prevention in Community-Dwelling Older Adults (2024, Grade B); World Guidelines for Falls Prevention (2022); Hội Lão khoa Việt Nam.",
    "relatedNutrients": [
      "protein",
      "whey-soy-protein",
      "vitamin-d3",
      "calcium",
      "creatine",
      "omega3"
    ],
    "relatedTips": ["fall-prevention-elderly","strength-training","screening-65-plus","first-aid-head-injury","diet-ckd-stages"],
    "relatedDrugs": [
      "drug-sedatives-hypnotics",
      "drug-antihistamine",
      "drug-ccb-betablocker",
      "drug-diuretics"
    ]
  },
  {
    "id": "geriatric-polypharmacy",
    "name": "Dùng đa thuốc (Polypharmacy) & Khử kê đơn an toàn ở người cao tuổi",
    "enName": "Polypharmacy & Safe Deprescribing in Older Adults",
    "icd": "ICD-11: QC48 / QA0Y",
    "system": "Sinh sản – Lão khoa",
    "prevalenceLevel": "Rất phổ biến ở người ≥65 tuổi có ≥2 bệnh mạn tính tại Việt Nam",
    "evidenceGrade": "A",
    "evidenceDetails": "Rà soát đơn thuốc định kỳ theo tiêu chuẩn AGS Beers Criteria 2023 và quy tắc 'Túi thuốc đi khám' (Brown-Bag Review) giảm rõ rệt nhập viện do tác dụng phụ thuốc và té ngã: Mức A (AGS 2023 / WHO Medication Without Harm).",
    "epidemiology": {
      "global": "Khoảng 30–50% người ≥65 tuổi đang sử dụng đồng thời ≥5 loại thuốc mỗi ngày (định nghĩa đa thuốc — Polypharmacy); tương tác thuốc và phản ứng có hại của thuốc chiếm 10–20% ca nhập viện ở người cao tuổi (WHO / AGS Beers Criteria, 2023).",
      "vietnam": "Tình trạng đi khám nhiều chuyên khoa rời rạc (Tim mạch, Cơ xương khớp, Tiêu hóa, Thần kinh) kết hợp tự mua thêm thuốc giảm đau OTC, thực phẩm chức năng và thuốc Đông y khiến nguy cơ trùng hoạt chất và tương tác nguy hiểm rất cao tại Việt Nam (Bệnh viện Lão khoa TW / Dược thư Quốc gia VN).",
      "riskGroups": "Người ≥65 tuổi mắc từ 2 bệnh mạn tính trở lên, khám nhiều bệnh viện/phòng khám khác nhau, suy giảm chức năng thận (eGFR <60) hoặc suy giảm trí nhớ."
    },
    "pathogenesis": "Ở người cao tuổi, chức năng lọc thận và chuyển hóa gan giảm dần tự nhiên khiến thuốc dễ tích tụ gây độc. Đặc biệt dễ xảy ra **'thác kê đơn' (prescribing cascade)** — tức là tác dụng phụ của thuốc A bị nhầm thành bệnh mới rồi kê thêm thuốc B (ví dụ: uống Amlodipine bị phù chân rồi kê thêm thuốc lợi tiểu; uống NSAID tăng huyết áp rồi tăng liều thuốc hạ áp).",
    "nonModifiable": [
      "Tích lũy nhiều bệnh mạn tính theo tuổi và suy giảm sinh lý chức năng thận–gan."
    ],
    "modifiable": [
      "Mang toàn bộ hộp thuốc kê đơn, thuốc mua ngoài và thực phẩm chức năng trong một túi ('Brown-Bag Review') đến cho bác sĩ/dược sĩ rà soát định kỳ mỗi 6 tháng.",
      "Không tự ý mua thêm NSAIDs, thuốc ngủ, thuốc cảm cúm phối hợp hay thuốc Đông y không rõ thành phần.",
      "Sử dụng hộp chia thuốc theo sáng–trưa–chiều–tối và cập nhật danh sách thuốc trong mục Tủ thuốc của ứng dụng."
    ],
    "symptoms": [
      "Buồn ngủ ban ngày kéo dài, chóng mặt choáng váng khi đứng dậy, hay quên đột ngột tăng lên hoặc lú lẫn về chiều tối.",
      "Táo bón nặng, khô miệng, bí tiểu (dấu hiệu điển hình của quá tải **thuốc kháng cholinergic**).",
      "Bầm tím bất thường, đau thượng vị, chán ăn, sụt cân hoặc té ngã không rõ nguyên nhân."
    ],
    "redFlags": [
      "Xuất hiện lú lẫn cấp tính (mê sảng), ngất xỉu, thở chậm bất thường, nôn ra máu/đi cầu phân đen hoặc tiểu rất ít sau khi mới thêm hoặc tăng liều một loại thuốc — ĐI KHÁM CẤP CỨU VÀ MANG THEO TẤT CẢ ĐƠN THUỐC ĐANG UỐNG."
    ],
    "diagnostics": [
      "Rà soát đơn thuốc hệ thống theo **AGS Beers Criteria 2023** (dành cho người ≥65 tuổi) và bộ công cụ **STOPP/START** nhằm phát hiện thuốc tiềm ẩn nguy cơ vượt trội lợi ích (PIMs).",
      "Kiểm tra chức năng thận (**eGFR CKD-EPI 2021**), men gan, điện giải đồ (Na, K) định kỳ mỗi 6–12 tháng để hiệu chỉnh liều theo mức lọc cầu thận."
    ],
    "management": [
      "**Nhận diện 5 nhóm thuốc nguy cơ cao cần ưu tiên rà soát theo AGS Beers Criteria 2023:** (1) Thuốc ngủ Benzodiazepines / Z-drugs (nguy cơ té ngã, sa sút trí tuệ), (2) Kháng histamin thế hệ 1 & thuốc kháng cholinergic mạnh (gây lú lẫn, bí tiểu), (3) NSAIDs đường uống kéo dài (loét dạ dày, suy thận cấp, bộ ba Triple Whammy), (4) PPI dùng kéo dài >8 tuần không rõ chỉ định (thiếu B12/Mg, gãy xương), (5) Sulfonylurea tác dụng dài như Glibenclamide (hạ đường huyết nặng) (Mức A — AGS 2023).",
      "**Khử kê đơn có kế hoạch (Deprescribing):** Bác sĩ sẽ ưu tiên ngừng hoặc giảm liều từng thuốc một theo lộ trình an toàn; **tuyệt đối không tự ý dừng đột ngột** thuốc huyết áp, thuốc tim mạch, Corticoid, thuốc ngủ hoặc thuốc chống động kinh vì có thể gây hội chứng cai hoặc tai biến dội ngược.",
      "**Kiểm tra tương tác đa thuốc** mỗi khi thêm thuốc mới hoặc thực phẩm chức năng (có thể dùng ngay công cụ Kiểm tra Tương tác Đa thuốc trong ứng dụng này)."
    ],
    "homeMonitoring": "Duy trì một danh sách cập nhật (trên giấy hoặc trong Tủ thuốc của app) ghi rõ tên hoạt chất, liều dùng, giờ uống và bác sĩ kê đơn; đối chiếu lại mỗi lần tái khám.",
    "doDont": {
      "do": [
        "Gom toàn bộ thuốc kê đơn, thuốc không kê đơn và TPCN/thuốc nam mang theo trong mỗi lần tái khám 6 tháng để bác sĩ rà soát trùng hoạt chất.",
        "Hỏi rõ bác sĩ mục đích của từng viên thuốc mới và dự kiến uống trong bao lâu."
      ],
      "dont": [
        "Không dùng chung đơn thuốc của người khác hoặc tự mua lại đơn cũ kéo dài nhiều năm không tái khám.",
        "Không tự ý ngưng thuốc mạn tính đột ngột mà chưa hỏi ý kiến bác sĩ điều trị."
      ]
    },
    "myths": [
      {
        "myth": "Thuốc bổ, thực phẩm chức năng và thuốc thảo dược là 'tự nhiên' nên uống thêm bao nhiêu cũng không ảnh hưởng đến thuốc Tây đang uống.",
        "fact": "Nhiều thảo dược (như Bạch quả, Nhân sâm, Tỏi liều cao, Nattokinase, Cam thảo, Atisô/Cà gai leo không rõ tạp chất) tương tác trực tiếp với Warfarin, DOACs, thuốc huyết áp và gan–thận, làm tăng nguy cơ xuất huyết hoặc độc tính thuốc."
      }
    ],
    "doctorQuestions": [
      "Trong các thuốc tôi đang uống mỗi ngày, có loại nào trùng tác dụng, đã hoàn thành mục tiêu điều trị hoặc nằm trong nhóm cần thận trọng ở người cao tuổi (Beers Criteria) có thể giảm/ngưng dần không?",
      "Liều các thuốc hiện tại đã được điều chỉnh phù hợp với chỉ số eGFR thận gần nhất của tôi chưa?"
    ],
    "sources": "American Geriatrics Society (AGS) 2023 Updated AGS Beers Criteria® for Potentially Inappropriate Medication Use in Older Adults (JAGS, 2023); WHO Medication Without Harm — Medication Safety in Polypharmacy; Hội Lão khoa Việt Nam.",
    "relatedNutrients": [
      "vitamin-b12",
      "magnesium",
      "vitamin-d3",
      "potassium"
    ],
    "relatedTips": [
      "polypharmacy-brown-bag-review",
      "fall-prevention-elderly",
      "supplement-safety-audit",
      "screening-65-plus"
    ],
    "relatedDrugs": [
      "drug-sedatives-hypnotics",
      "drug-antihistamine",
      "drug-nsaids",
      "drug-ppi",
      "drug-herbal-tcm",
      "drug-warfarin",
      "drug-doacs"
    ]
  },
  {
    "id": "parkinsons-disease",
    "name": "Bệnh Parkinson",
    "enName": "Parkinson's Disease (PD)",
    "icd": "ICD-11: 8A00.0",
    "system": "Thần kinh – Giấc ngủ",
    "prevalenceLevel": "Bệnh thoái hóa thần kinh phổ biến thứ 2 sau Alzheimer (~1% người ≥60 tuổi)",
    "evidenceGrade": "A",
    "evidenceDetails": "Chẩn đoán theo tiêu chuẩn lâm sàng MDS, điều trị nền tảng bằng Levodopa kết hợp phục hồi chức năng vận động–ngôn ngữ sớm giúp duy trì chất lượng sống nhiều năm: Mức A (NICE NG71 / MDS / Bộ Y tế VN).",
    "epidemiology": {
      "global": "Bệnh thoái hóa thần kinh tăng trưởng nhanh nhất thế giới với hơn 8,5–10 triệu người mắc, chiếm ~1% dân số trên 60 tuổi (WHO, 2023–2025).",
      "vietnam": "Tỷ lệ mắc gia tăng rõ rệt tại Việt Nam theo đà già hóa dân số; nhiều bệnh nhân đến khám muộn do nhầm run tay chân là 'lão hóa bình thường' hoặc tự chữa bằng thuốc nam không rõ nguồn gốc (Hội Thần kinh học VN / Bộ Y tế VN).",
      "riskGroups": "Người trên 60 tuổi (nam nhiều hơn nữ khoảng 1,5 lần), tiền sử tiếp xúc kéo dài thuốc trừ sâu/hóa chất nông nghiệp, tiền sử chấn thương sọ não lặp lại hoặc có người thân bậc 1 mắc Parkinson."
    },
    "pathogenesis": "Thoái hóa tiến triển các tế bào thần kinh sản xuất **Dopamine** tại vùng chất đen (substantia nigra) ở thân não kèm tích tụ thể Lewy (protein alpha-synuclein). Sự thiếu hụt Dopamine làm rối loạn mạch điều khiển vận động tự động, đồng thời ảnh hưởng đến hệ thần kinh tự chủ, giấc ngủ và khí sắc.",
    "nonModifiable": [
      "Tuổi tác và một số biến thể gen nhạy cảm (khoảng 10–15% có yếu tố gia đình)."
    ],
    "modifiable": [
      "Tập thể dục hiếu khí cường độ vừa–khá và bài tập biên độ lớn (LSVT BIG, đi bộ nhịp điệu, đạp xe, Thái cực quyền) đều đặn giúp làm chậm suy giảm vận động (Mức A).",
      "Tránh tiếp xúc trực tiếp thuốc bảo vệ thực vật không có bảo hộ và phòng ngừa chấn thương đầu."
    ],
    "symptoms": [
      "**Triệu chứng vận động kinh điển:** chậm chạp vận động (**bradykinesia** — tiêu chuẩn bắt buộc: cài khuy áo chậm, viết chữ nhỏ dần, giảm đung đưa một bên tay khi đi), **run khi nghỉ** (thường khởi đầu 1 bên tay kiểu 'vê thuốc', giảm khi cầm nắm đồ vật), **cứng đơ cơ** và mất vững tư thế/bước đi ngắn lết chân (giai đoạn sau).",
      "**Triệu chứng ngoài vận động** (thường xuất hiện sớm hơn cả run nhiều năm): táo bón mạn tính, giảm/mất khứu giác, **rối loạn hành vi giấc ngủ REM** (nói mớ, vung tay đạp chân theo giấc mơ), trầm cảm, lo âu và tụt huyết áp tư thế."
    ],
    "redFlags": [
      "Sặc thức ăn/nước uống thường xuyên, ho sau khi ăn uống hoặc sụt cân nhanh (nguy cơ viêm phổi hít — cần đánh giá rối loạn nuốt ngay).",
      "Đột ngột cứng đơ toàn thân, sốt cao, lú lẫn sau khi **quên hoặc tự ý ngưng thuốc Levodopa đột ngột** (cấp cứu hội chứng ác tính kiểu Parkinson–tăng thân nhiệt).",
      "Xuất hiện ảo giác nhìn thấy người/vật không có thật, hoang tưởng hoặc té ngã tái diễn."
    ],
    "diagnostics": [
      "Chẩn đoán chủ yếu dựa vào **khám lâm sàng chuyên khoa Thần kinh** theo **Tiêu chuẩn MDS (Movement Disorder Society)**: có chậm vận động (bradykinesia) kèm ít nhất 1 trong 2 dấu hiệu (run khi nghỉ hoặc cứng đơ) và đáp ứng rõ rệt với liệu pháp **Levodopa** (NICE NG71 / MDS).",
      "MRI não không dùng để chẩn đoán xác định Parkinson nguyên phát nhưng giúp loại trừ các nguyên nhân gây hội chứng Parkinson thứ phát (đột quỵ đa ổ, não úng thủy áp lực bình thường, u não); đồng thời rà soát loại trừ Parkinson do thuốc (như thuốc chống nôn Metoclopramide, thuốc chống loạn thần, Cinnarizine/Flunarizine dùng kéo dài)."
    ],
    "management": [
      "**Levodopa** (phối hợp Carbidopa hoặc Benserazide để giảm buồn nôn) là thuốc hiệu quả nhất kiểm soát triệu chứng vận động; bác sĩ chuyên khoa Thần kinh có thể phối hợp thêm thuốc đồng vận Dopamine hoặc ức chế MAO-B/COMT tùy độ tuổi và giai đoạn (Mức A — NICE NG71 / Bộ Y tế VN).",
      "**Nguyên tắc uống Levodopa đúng giờ & cách đạm/sắt:** Uống đúng khung giờ cố định mỗi ngày; nếu có hiện tượng dao động 'bật–tắt' (wearing-off), uống Levodopa **trước bữa ăn giàu đạm 30–60 phút** (hoặc dồn phần lớn đạm sang bữa tối) và **tách viên sắt cách ít nhất 2 giờ** vì acid amin và sắt cạnh tranh hấp thu Levodopa tại ruột.",
      "**Phục hồi chức năng đa chuyên ngành ngay từ giai đoạn sớm:** vật lý trị liệu dáng đi–thăng bằng, âm ngữ trị liệu (tập nói to rõ, tập nuốt an toàn) và hoạt động trị liệu (Mức A — NICE NG71).",
      "Điều trị đồng thời các triệu chứng ngoài vận động (táo bón bằng chất xơ + đủ nước, hạ huyết áp tư thế, trầm cảm/rối loạn giấc ngủ); trường hợp dao động vận động nặng kháng trị có thể đánh giá phẫu thuật **kích thích não sâu (DBS)** tại trung tâm chuyên sâu."
    ],
    "homeMonitoring": "Ghi nhật ký giờ uống thuốc và thời điểm thuốc 'bật' (đi lại linh hoạt) hay 'tắt' (cứng chậm trở lại) trong vài ngày trước mỗi lần tái khám để bác sĩ tinh chỉnh lịch chia liều chính xác.",
    "doDont": {
      "do": [
        "Uống thuốc Parkinson đúng giờ tuyệt đối (đặt báo thức điện thoại) và duy trì tập luyện vận động hằng ngày.",
        "Uống đủ nước, ăn nhiều chất xơ hòa tan để kiểm soát táo bón (táo bón nặng cũng làm chậm hấp thu Levodopa)."
      ],
      "dont": [
        "TUYỆT ĐỐI không tự ý ngưng thuốc Levodopa đột ngột hoặc tự bỏ thuốc chuyển sang thuốc nam/thực phẩm chức năng không rõ thành phần.",
        "Tránh tự mua thuốc trị chóng mặt chứa Cinnarizine/Flunarizine hoặc thuốc chống nôn Metoclopramide vì chúng đối kháng Dopamine làm triệu chứng Parkinson nặng vọt lên."
      ]
    },
    "myths": [
      {
        "myth": "Phải trì hoãn uống Levodopa càng lâu càng tốt vì uống sớm sẽ bị 'nhờn thuốc' sau vài năm.",
        "fact": "Các nghiên cứu lớn và hướng dẫn NICE NG71 khẳng định Levodopa không gây độc thần kinh hay mất tác dụng sớm; trì hoãn vô cớ chỉ làm người bệnh chịu đựng tàn phế sớm hơn. Bác sĩ sẽ cá thể hóa liều tối ưu ngay khi triệu chứng ảnh hưởng sinh hoạt."
      },
      {
        "myth": "Cứ bị run tay ở người lớn tuổi là chắc chắn bị bệnh Parkinson.",
        "fact": "Run vô căn lành tính (run khi cầm cốc/viết chữ, thường cả hai tay) phổ biến hơn cả Parkinson và có cách điều trị hoàn toàn khác. Cần bác sĩ chuyên khoa Thần kinh thăm khám để phân biệt chính xác."
      }
    ],
    "doctorQuestions": [
      "Triệu chứng run/chậm vận động của tôi là Parkinson nguyên phát hay có liên quan đến thuốc nào tôi đang uống (như thuốc tiền đình/dạ dày)?",
      "Tôi nên sắp xếp giờ uống Levodopa cách bữa ăn giàu đạm và các thuốc khác như thế nào để giảm thời gian 'tắt thuốc'?"
    ],
    "sources": "NICE Guideline NG71: Parkinson's disease in adults (2017, cập nhật 2024); MDS Clinical Diagnostic Criteria (2015); WHO Parkinson Disease Fact Sheet (2023); Bộ Y tế Việt Nam (2020).",
    "relatedNutrients": [
      "fiber",
      "water-electrolytes",
      "vitamin-d3",
      "vitamin-b12",
      "iron"
    ],
    "relatedTips": [
      "fall-prevention-elderly",
      "strength-training",
      "zone2-cardio",
      "polypharmacy-brown-bag-review"
    ],
    "relatedDrugs": [
      "drug-sedatives-hypnotics",
      "drug-ssri-snri",
      "drug-antihistamine"
    ]
  }
];

  EXTRA_DISEASES_V3.forEach(item => {
    if (!DISEASES.some(d => d.id === item.id)) {
      DISEASES.push(item);
    }
  });
})();
