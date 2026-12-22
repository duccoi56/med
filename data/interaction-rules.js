// Quy tắc tương tác theo hoạt chất cho công cụ Kiểm tra tương tác (js/interaction-engine.js).
// - sets: mỗi vế là danh sách lựa chọn; "warfarin" = đúng hoạt chất đó, "#nsaid" = mọi hoạt chất có tag nsaid,
//   "n:iron" = vi chất trong data/nutrients.js, "*" = mọi thuốc uống. Quy tắc chỉ khớp khi mỗi vế có một hoạt chất KHÁC NHAU.
// - severity: "avoid" (nguy cơ cao, không tự dùng chung) | "monitor" (cần theo dõi) | "spacing" (uống cách giờ).
// - replaces: ẩn các quy tắc nhỏ hơn đã nằm trọn trong quy tắc này.
// - sources: nơi đã đối chiếu nội dung.
const INTERACTION_RULES = [
  {
    id: "vka-nsaid",
    sets: [["#vka"], ["#nsaid"]],
    severity: "avoid",
    title: "Chảy máu nặng, nhất là dạ dày",
    detail: "Thuốc giảm đau kháng viêm vừa gây loét dạ dày vừa làm tiểu cầu kém hoạt động, trong khi thuốc chống đông làm máu khó đông.",
    action: "Không tự mua thuốc nhóm này. Khi cần giảm đau, hỏi bác sĩ về Paracetamol liều thấp.",
    sources: [
      { name: "Nhãn FDA: Warfarin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=19a69a72-ac5d-45d5-a94d-a5aaecbe4730" }
    ]
  },
  {
    id: "vka-antiplatelet",
    sets: [["#vka"], ["#antiplatelet"]],
    severity: "monitor",
    title: "Tăng nguy cơ chảy máu",
    detail: "Hai thuốc cùng làm máu khó cầm. Chỉ dùng chung khi bác sĩ tim mạch chỉ định, ví dụ sau đặt stent.",
    action: "Dùng đúng thời hạn bác sĩ dặn. Báo ngay nếu phân đen, chảy máu khó cầm, bầm tím lan rộng.",
    sources: [
      { name: "Nhãn FDA: Warfarin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0cbce382-9c88-4f58-ae0f-532a841e8f95" }
    ]
  },
  {
    id: "vka-doac",
    sets: [["#vka"], ["#doac"]],
    severity: "avoid",
    title: "Dùng trùng hai thuốc chống đông",
    detail: "Tác dụng chống đông cộng dồn, nguy cơ chảy máu rất cao.",
    action: "Không uống cùng lúc. Việc chuyển từ thuốc này sang thuốc kia phải theo lịch của bác sĩ.",
    sources: [
      { name: "Nhãn FDA: Rivaroxaban", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=10db92f9-2300-4a80-836b-673e1ae91610" },
      { name: "Nhãn FDA: Apixaban", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=095a08ac-cf0e-497e-a682-ddef38d6b29c" }
    ]
  },
  {
    id: "doac-doac",
    sets: [["#doac"], ["#doac"]],
    severity: "avoid",
    title: "Dùng trùng hai thuốc chống đông",
    detail: "Tác dụng chống đông cộng dồn, nguy cơ chảy máu rất cao.",
    action: "Chỉ dùng một thuốc. Liên hệ bác sĩ kê đơn ngay để biết cần bỏ thuốc nào.",
    sources: [
      { name: "Nhãn FDA: Rivaroxaban", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=10db92f9-2300-4a80-836b-673e1ae91610" }
    ]
  },
  {
    id: "doac-nsaid",
    sets: [["#doac"], ["#nsaid"]],
    severity: "avoid",
    title: "Chảy máu nặng, nhất là dạ dày",
    detail: "Thuốc giảm đau kháng viêm làm tăng nguy cơ chảy máu ở người đang uống thuốc chống đông.",
    action: "Không tự mua thuốc nhóm này. Khi cần giảm đau, hỏi bác sĩ về Paracetamol.",
    sources: [
      { name: "Nhãn FDA: Apixaban", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=095a08ac-cf0e-497e-a682-ddef38d6b29c" },
      { name: "Nhãn FDA: Rivaroxaban", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=10db92f9-2300-4a80-836b-673e1ae91610" }
    ]
  },
  {
    id: "doac-antiplatelet",
    sets: [["#doac"], ["#antiplatelet"]],
    severity: "monitor",
    title: "Tăng nguy cơ chảy máu",
    detail: "Hai thuốc cùng làm máu khó cầm. Chỉ dùng chung khi bác sĩ tim mạch chỉ định.",
    action: "Hỏi rõ dùng chung đến ngày nào. Báo ngay nếu phân đen hoặc chảy máu khó cầm.",
    sources: [
      { name: "Nhãn FDA: Apixaban", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=095a08ac-cf0e-497e-a682-ddef38d6b29c" },
      { name: "Nhãn FDA: Dabigatran", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=13649035-a498-4e31-a7ea-8b18cedceca7" }
    ]
  },
  {
    id: "antiplatelet-nsaid",
    sets: [["#antiplatelet"], ["#nsaid"]],
    severity: "avoid",
    title: "Chảy máu dạ dày; giảm tác dụng bảo vệ tim",
    detail: "Ibuprofen có thể cản tác dụng chống đông của Aspirin liều thấp, và cả hai cùng gây loét, chảy máu dạ dày.",
    action: "Không tự mua thuốc nhóm này. Khi cần giảm đau, ưu tiên Paracetamol đúng liều.",
    sources: [
      { name: "Nhãn FDA: Ibuprofen", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0170876a-d8cd-4a2d-8397-db2acdf72ffb" },
      { name: "Nhãn FDA: Clopidogrel", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0078fb3d-3595-4ae1-a059-1d5e81c879cf" }
    ]
  },
  {
    id: "antiplatelet-antiplatelet",
    sets: [["#antiplatelet"], ["#antiplatelet"]],
    severity: "monitor",
    title: "Tăng nguy cơ chảy máu",
    detail: "Dùng hai thuốc kháng tiểu cầu chỉ đúng khi bác sĩ tim mạch chỉ định, ví dụ sau đặt stent hoặc đột quỵ nhẹ.",
    action: "Không tự ngừng và cũng không tự kéo dài. Hỏi rõ thời hạn dùng hai thuốc.",
    sources: [
      { name: "Nhãn FDA: Ticagrelor", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1225fd45-9b56-1671-ee77-cd0c9f2174a5" },
      { name: "Nhãn FDA: Clopidogrel", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0078fb3d-3595-4ae1-a059-1d5e81c879cf" }
    ]
  },
  {
    id: "nsaid-nsaid",
    sets: [["#nsaid"], ["#nsaid"]],
    severity: "avoid",
    title: "Dùng trùng nhóm thuốc giảm đau kháng viêm",
    detail: "Không giảm đau hơn, nhưng tăng loét, chảy máu dạ dày và hại thận.",
    action: "Chỉ dùng một thuốc trong nhóm này.",
    sources: [
      { name: "Nhãn FDA: Naproxen", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=000155a8-709c-44e5-a75f-cd890f3a7caf" },
      { name: "Nhãn FDA: Meloxicam", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=06a401f0-4380-4081-86ed-a309a25abf6b" }
    ]
  },
  {
    id: "ssri-bleed",
    sets: [["#ssri"], ["#vka", "#doac", "#antiplatelet"]],
    severity: "monitor",
    title: "Tăng nguy cơ chảy máu",
    detail: "Thuốc chống trầm cảm nhóm này làm tiểu cầu kém kết dính, cộng thêm tác dụng của thuốc chống đông hoặc kháng tiểu cầu.",
    action: "Không tự ngừng thuốc. Báo cả hai bác sĩ và theo dõi bầm tím, phân đen.",
    sources: [
      { name: "Nhãn FDA: Sertraline", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00179766-980b-44b0-99d3-1fee2bb27e37" },
      { name: "Nhãn FDA: Rivaroxaban", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=10db92f9-2300-4a80-836b-673e1ae91610" }
    ]
  },
  {
    id: "ssri-nsaid",
    sets: [["#ssri"], ["#nsaid"]],
    severity: "monitor",
    title: "Tăng nguy cơ chảy máu dạ dày",
    detail: "Hai thuốc cùng làm tăng nguy cơ chảy máu đường tiêu hóa.",
    action: "Ưu tiên Paracetamol. Nếu buộc phải dùng, hỏi bác sĩ về thuốc bảo vệ dạ dày.",
    sources: [
      { name: "Nhãn FDA: Sertraline", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00179766-980b-44b0-99d3-1fee2bb27e37" },
      { name: "Nhãn FDA: Fluoxetine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02283de9-6087-45f7-a9ce-3b082ce860de" }
    ]
  },
  {
    id: "steroid-nsaid",
    sets: [["#corticosteroid"], ["#nsaid", "aspirin-low"]],
    severity: "avoid",
    title: "Loét và chảy máu dạ dày",
    detail: "Cả hai cùng làm hại niêm mạc dạ dày.",
    action: "Không tự dùng chung. Nếu bác sĩ chỉ định cả hai, hỏi về thuốc bảo vệ dạ dày.",
    sources: [
      { name: "Nhãn FDA: Naproxen", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=000155a8-709c-44e5-a75f-cd890f3a7caf" },
      { name: "Nhãn FDA: Prednisone", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0062fcc7-aa08-4990-9d33-d798725907f1" }
    ]
  },
  {
    id: "alcohol-nsaid",
    sets: [["alcohol"], ["#nsaid", "aspirin-low"]],
    severity: "avoid",
    title: "Chảy máu dạ dày",
    detail: "Rượu bia và thuốc giảm đau kháng viêm cùng làm hại niêm mạc dạ dày.",
    action: "Không uống rượu bia trong những ngày dùng thuốc.",
    sources: [
      { name: "Nhãn FDA: Ibuprofen", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00872852-680a-41b3-901b-b991b12a176d" },
      { name: "Nhãn FDA: Naproxen", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=000155a8-709c-44e5-a75f-cd890f3a7caf" }
    ]
  },
  {
    id: "vka-azole",
    sets: [["#vka"], ["#azole", "miconazole-gel"]],
    severity: "avoid",
    title: "INR tăng vọt, chảy máu nặng",
    detail: "Thuốc kháng nấm nhóm azole ngăn gan thải trừ thuốc chống đông. Gel rơ miệng Miconazol cũng gây tương tác này.",
    action: "Báo bác sĩ trước khi dùng. Nếu buộc phải dùng, cần chỉnh liều và thử INR sớm.",
    sources: [
      { name: "Nhãn FDA: Warfarin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0cbce382-9c88-4f58-ae0f-532a841e8f95" },
      { name: "Nhãn FDA: Fluconazole", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01df20c4-7b94-044e-e063-6394a90a406a" }
    ]
  },
  {
    id: "vka-metro-cotrim",
    sets: [["#vka"], ["#nitroimidazole", "cotrimoxazole"]],
    severity: "avoid",
    title: "INR tăng vọt, chảy máu nặng",
    detail: "Các kháng sinh này ngăn gan thải trừ thuốc chống đông.",
    action: "Báo bác sĩ kê đơn rằng bạn đang uống thuốc chống đông để đổi kháng sinh hoặc chỉnh liều và thử INR.",
    sources: [
      { name: "Nhãn FDA: Metronidazole", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02046a22-a5eb-4bb7-bec7-e5a2aa55e142" },
      { name: "Nhãn FDA: Sulfamethoxazole and trimethoprim", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=079c828c-148f-45b9-966e-d8906043b2a2" }
    ]
  },
  {
    id: "vka-antibiotic",
    sets: [["#vka"], ["#macrolide3a4", "azithromycin", "#quinolone", "#penicillin", "#cephalosporin", "#tetracycline"]],
    severity: "monitor",
    title: "INR có thể tăng khi dùng kháng sinh",
    detail: "Kháng sinh có thể làm tăng tác dụng thuốc chống đông. Mức độ khác nhau tùy thuốc và tùy người.",
    action: "Báo bác sĩ quản lý INR ngay khi bắt đầu kháng sinh và hẹn thử lại INR sau vài ngày.",
    sources: [
      { name: "Nhãn FDA: Clarithromycin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0be243c6-de02-45dd-8210-cab1bbc8dfa7" },
      { name: "Nhãn FDA: Levofloxacin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=05d179f5-b200-8597-e063-6394a90a10cc" },
      { name: "Nhãn FDA: Amoxicillin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00fbd46e-05fd-4f8a-9f59-a7a4d01c8e54" }
    ]
  },
  {
    id: "vka-amiodarone",
    sets: [["#vka"], ["amiodarone"]],
    severity: "avoid",
    title: "INR tăng cao và kéo dài",
    detail: "Amiodaron làm thuốc chống đông tích lũy; tác dụng còn kéo dài nhiều tuần sau khi ngừng.",
    action: "Chỉ dùng chung khi bác sĩ tim mạch theo dõi: thường phải giảm liều thuốc chống đông và thử INR dày hơn.",
    sources: [
      { name: "Nhãn FDA: Amiodarone", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02f4a736-63ed-4ad4-a1f1-b21a71e928bd" }
    ]
  },
  {
    id: "vka-inducer",
    sets: [["#vka"], ["#inducer"]],
    severity: "avoid",
    title: "Mất tác dụng chống đông, dễ tắc mạch",
    detail: "Thuốc này làm gan thải trừ thuốc chống đông nhanh hơn. Khi ngừng, INR lại có thể tăng vọt.",
    action: "Không tự thêm hoặc tự ngừng. Cần bác sĩ chỉnh liều và thử INR nhiều lần.",
    sources: [
      { name: "Nhãn FDA: Warfarin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0cbce382-9c88-4f58-ae0f-532a841e8f95" },
      { name: "Nhãn FDA: Rifampin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0391f1e1-70d4-4b15-8b58-055bb6a385b8" }
    ]
  },
  {
    id: "vka-paracetamol",
    sets: [["#vka"], ["paracetamol"]],
    severity: "monitor",
    title: "INR có thể tăng nếu uống nhiều ngày",
    detail: "Paracetamol vẫn là lựa chọn giảm đau an toàn hơn, nhưng uống liều cao liên tục nhiều ngày có thể làm tăng INR.",
    action: "Dùng liều thấp nhất, ít ngày nhất. Nếu cần uống quá 3 ngày, báo bác sĩ để thử INR.",
    sources: [
      { name: "Nhãn FDA: Acetaminophen", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0005aafa-08f8-4990-a54d-cc097195708f" }
    ]
  },
  {
    id: "vka-lipid",
    sets: [["#vka"], ["simvastatin", "lovastatin", "rosuvastatin", "fenofibrate", "gemfibrozil"]],
    severity: "monitor",
    title: "INR có thể tăng",
    detail: "Một số thuốc mỡ máu làm tăng tác dụng thuốc chống đông.",
    action: "Thử lại INR khi bắt đầu, đổi liều hoặc ngừng thuốc mỡ máu.",
    sources: [
      { name: "Nhãn FDA: Rosuvastatin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02797697-300a-43db-92cf-9b78f08626be" },
      { name: "Nhãn FDA: Fenofibrate", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00c2f942-e839-46fc-948a-f8e2fa79ccd1" },
      { name: "Nhãn FDA: Simvastatin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00896fff-081d-4553-be8c-1999a8a73dda" }
    ]
  },
  {
    id: "vka-thyroid",
    sets: [["#vka"], ["levothyroxine", "#antithyroid"]],
    severity: "monitor",
    title: "INR thay đổi khi chỉnh thuốc tuyến giáp",
    detail: "Chức năng tuyến giáp thay đổi thì nhu cầu thuốc chống đông cũng thay đổi.",
    action: "Thử INR thường xuyên hơn mỗi khi bắt đầu hoặc chỉnh liều thuốc tuyến giáp.",
    sources: [
      { name: "Nhãn FDA: Levothyroxine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=008de8fd-150f-4022-8ccb-c8bfa94875c7" },
      { name: "Nhãn FDA: Methimazole", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=05a8fed7-f805-4c59-8840-630174b6d130" }
    ]
  },
  {
    id: "vka-other",
    sets: [["#vka"], ["tramadol", "allopurinol"]],
    severity: "monitor",
    title: "INR có thể tăng",
    detail: "Đã có báo cáo INR tăng khi dùng chung.",
    action: "Báo bác sĩ quản lý INR và thử lại sớm sau khi thêm thuốc.",
    sources: [
      { name: "Nhãn FDA: Tramadol", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=004de5a4-80f8-4040-a6ea-be5e99352a36" },
      { name: "Nhãn FDA: Allopurinol", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=005048dd-844f-468c-bf56-1a09727e3477" }
    ]
  },
  {
    id: "vka-vitk",
    sets: [["#vka"], ["n:vitamin-k2"]],
    severity: "avoid",
    title: "Mất tác dụng chống đông",
    detail: "Vitamin K là chất đối kháng trực tiếp với thuốc này.",
    action: "Không tự uống viên vitamin K. Giữ lượng rau lá xanh đều mỗi ngày, không cần kiêng hẳn.",
    sources: [
      { name: "Nhãn FDA: Warfarin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0cbce382-9c88-4f58-ae0f-532a841e8f95" }
    ]
  },
  {
    id: "vka-steroid",
    sets: [["#vka"], ["#corticosteroid"]],
    severity: "monitor",
    title: "INR thay đổi",
    detail: "Corticoid có thể làm tăng hoặc giảm tác dụng thuốc chống đông.",
    action: "Báo bác sĩ quản lý INR và thử lại sớm khi bắt đầu hoặc ngừng corticoid.",
    sources: [
      { name: "Nhãn FDA: Prednisone", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0062fcc7-aa08-4990-9d33-d798725907f1" }
    ]
  },
  {
    id: "bleed-omega3",
    sets: [["#vka", "#doac", "#antiplatelet"], ["n:omega3"]],
    severity: "monitor",
    title: "Có thể dễ chảy máu hơn",
    detail: "Omega-3 liều cao có thể kéo dài thời gian chảy máu.",
    action: "Báo bác sĩ nếu uống liều cao mỗi ngày. Theo dõi bầm tím, chảy máu cam.",
    sources: [
      { name: "Nhãn FDA: Icosapent ethyl", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=019cc0ac-0c2f-426d-996a-6d932f954443" }
    ]
  },
  {
    id: "vka-herb",
    sets: [["#vka"], ["#herbbleed", "ginseng", "herbal-unknown"]],
    severity: "avoid",
    title: "INR dao động khó lường",
    detail: "Thảo dược có thể làm tăng chảy máu hoặc làm giảm tác dụng thuốc chống đông, và hàm lượng thường không ổn định.",
    action: "Không tự dùng. Nếu đang dùng, báo bác sĩ và thử INR.",
    sources: [
      { name: "Nhãn FDA: Warfarin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0cbce382-9c88-4f58-ae0f-532a841e8f95" }
    ]
  },
  {
    id: "vka-alcohol",
    sets: [["#vka"], ["alcohol"]],
    severity: "monitor",
    title: "INR dao động, dễ chảy máu",
    detail: "Uống nhiều một lúc hoặc thay đổi lượng uống làm INR dao động và dễ chảy máu.",
    action: "Không uống nhiều một lúc. Hỏi bác sĩ lượng cho phép. Nếu vừa uống nhiều, báo nơi thử INR.",
    sources: [
      { name: "NHS: Warfarin", url: "https://www.nhs.uk/medicines/warfarin/common-questions-about-warfarin" }
    ]
  },
  {
    id: "doac-strong-inhibitor",
    sets: [["#doac"], ["ketoconazole", "itraconazole", "voriconazole", "paxlovid"]],
    severity: "avoid",
    title: "Thuốc chống đông tích lũy, chảy máu nặng",
    detail: "Thuốc này làm cơ thể thải trừ thuốc chống đông chậm đi rõ rệt.",
    action: "Báo bác sĩ trước khi dùng để đổi thuốc hoặc chỉnh liều.",
    sources: [
      { name: "Nhãn FDA: Rivaroxaban", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=10db92f9-2300-4a80-836b-673e1ae91610" },
      { name: "Nhãn FDA: Apixaban", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=095a08ac-cf0e-497e-a682-ddef38d6b29c" }
    ]
  },
  {
    id: "dabi-pgp",
    sets: [["dabigatran", "edoxaban"], ["amiodarone", "verapamil", "clarithromycin", "erythromycin", "cyclosporine"]],
    severity: "monitor",
    title: "Thuốc chống đông có thể tích lũy",
    detail: "Nguy cơ tăng thêm nếu chức năng thận kém.",
    action: "Hỏi bác sĩ có cần chỉnh liều hoặc giờ uống không, nhất là người lớn tuổi hoặc suy thận.",
    sources: [
      { name: "Nhãn FDA: Dabigatran", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=13649035-a498-4e31-a7ea-8b18cedceca7" },
      { name: "Nhãn FDA: Edoxaban", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e77d3400-56ad-11e3-949a-0800200c9a66" }
    ]
  },
  {
    id: "doac-inducer",
    sets: [["#doac"], ["#inducer"]],
    severity: "avoid",
    title: "Mất tác dụng chống đông, dễ đột quỵ",
    detail: "Thuốc này làm nồng độ thuốc chống đông giảm mạnh.",
    action: "Không tự dùng chung. Bác sĩ cần chọn thuốc chống đông hoặc thuốc điều trị khác.",
    sources: [
      { name: "Nhãn FDA: Rivaroxaban", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=10db92f9-2300-4a80-836b-673e1ae91610" },
      { name: "Nhãn FDA: Apixaban", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=095a08ac-cf0e-497e-a682-ddef38d6b29c" }
    ]
  },
  {
    id: "doac-herb",
    sets: [["#doac"], ["#herbbleed", "herbal-unknown"]],
    severity: "monitor",
    title: "Tăng nguy cơ chảy máu",
    detail: "Một số thảo dược cản tiểu cầu; thuốc không rõ thành phần thì không thể đánh giá được.",
    action: "Không tự dùng thêm sản phẩm \"hoạt huyết\", \"bổ não\". Hỏi bác sĩ trước.",
    sources: [
      { name: "Nhãn FDA: Warfarin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0cbce382-9c88-4f58-ae0f-532a841e8f95" }
    ]
  },
  {
    id: "antiplatelet-herb",
    sets: [["#antiplatelet"], ["#herbbleed"]],
    severity: "monitor",
    title: "Dễ chảy máu hơn",
    detail: "Bạch quả và tỏi liều cao có thể cản tiểu cầu, cộng thêm tác dụng của thuốc.",
    action: "Báo bác sĩ. Hỏi thời điểm ngừng trước khi nhổ răng hoặc phẫu thuật.",
    sources: [
      { name: "Nhãn FDA: Warfarin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0cbce382-9c88-4f58-ae0f-532a841e8f95" }
    ]
  },
  {
    id: "clopidogrel-ppi",
    sets: [["clopidogrel"], ["omeprazole", "esomeprazole"]],
    severity: "avoid",
    title: "Clopidogrel kém tác dụng, dễ tắc mạch",
    detail: "Hai thuốc dạ dày này cản gan chuyển Clopidogrel thành dạng có tác dụng.",
    action: "Hỏi bác sĩ đổi sang thuốc dạ dày khác như Pantoprazol. Không tự ngừng Clopidogrel.",
    sources: [
      { name: "Nhãn FDA: Clopidogrel", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0078fb3d-3595-4ae1-a059-1d5e81c879cf" }
    ]
  },
  {
    id: "ticagrelor-3a4",
    sets: [["ticagrelor"], ["#strong3a4", "#inducer"]],
    severity: "avoid",
    title: "Tác dụng Ticagrelor thay đổi mạnh",
    detail: "Một số thuốc làm Ticagrelor tích lũy gây chảy máu; một số khác làm mất tác dụng, dễ tắc stent.",
    action: "Không tự dùng chung. Gọi bác sĩ tim mạch trước khi uống.",
    sources: [
      { name: "Nhãn FDA: Ticagrelor", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1225fd45-9b56-1671-ee77-cd0c9f2174a5" }
    ]
  },
  {
    id: "ticagrelor-statin",
    sets: [["ticagrelor"], ["simvastatin", "lovastatin", "rosuvastatin"]],
    severity: "monitor",
    title: "Nồng độ statin tăng",
    detail: "Ticagrelor làm tăng nồng độ các statin này, dễ đau cơ khi dùng liều cao.",
    action: "Hỏi bác sĩ nếu đang uống trên 40 mg/ngày Simvastatin hoặc Lovastatin, hay trên 20 mg/ngày Rosuvastatin.",
    sources: [
      { name: "Nhãn FDA: Ticagrelor", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1225fd45-9b56-1671-ee77-cd0c9f2174a5" }
    ]
  },
  {
    id: "opioid-benzo",
    sets: [["#opioid"], ["#benzo", "#zdrug"]],
    severity: "avoid",
    title: "Ngừng thở, hôn mê, tử vong",
    detail: "Thuốc giảm đau gây nghiện và thuốc ngủ, an thần cùng làm chậm nhịp thở.",
    action: "Không dùng chung nếu bác sĩ không chỉ định rõ. Gọi 115 nếu người bệnh lơ mơ, thở chậm hoặc môi tím.",
    sources: [
      { name: "Nhãn FDA: Tramadol", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=004de5a4-80f8-4040-a6ea-be5e99352a36" },
      { name: "Nhãn FDA: Diazepam", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01f04ee4-fff9-499a-8213-984e16368084" }
    ]
  },
  {
    id: "opioid-alcohol",
    sets: [["#opioid"], ["alcohol"]],
    severity: "avoid",
    title: "Ngừng thở, hôn mê",
    detail: "Rượu bia làm tăng tác dụng ức chế hô hấp.",
    action: "Không uống rượu bia khi đang dùng thuốc.",
    sources: [
      { name: "Nhãn FDA: Tramadol", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=004de5a4-80f8-4040-a6ea-be5e99352a36" },
      { name: "Nhãn FDA: Codeine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=010905f9-3bcb-4b50-9fe8-a3ad0010f14c" }
    ]
  },
  {
    id: "opioid-gabapentinoid",
    sets: [["#opioid"], ["#gabapentinoid"]],
    severity: "avoid",
    title: "Buồn ngủ sâu, khó thở",
    detail: "Hai thuốc cộng dồn tác dụng ức chế thần kinh, nguy hiểm hơn ở người lớn tuổi hoặc có bệnh phổi.",
    action: "Chỉ dùng chung khi bác sĩ chỉ định và bắt đầu liều thấp.",
    sources: [
      { name: "Nhãn FDA: Gabapentin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01b810b7-f4c8-4412-bbc5-b9220d8770d8" },
      { name: "Nhãn FDA: Pregabalin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0101cd1f-4a95-40e9-86a8-ccde8d656e3d" }
    ]
  },
  {
    id: "opioid-sedating",
    sets: [["#opioid"], ["#sedating"]],
    severity: "avoid",
    title: "Buồn ngủ sâu, khó thở",
    detail: "Thuốc gây buồn ngủ cộng dồn với thuốc giảm đau gây nghiện.",
    action: "Hỏi dược sĩ thuốc thay thế ít gây buồn ngủ. Không lái xe.",
    sources: [
      { name: "Nhãn FDA: Tramadol", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=004de5a4-80f8-4040-a6ea-be5e99352a36" },
      { name: "Nhãn FDA: Promethazine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=047b9a7c-586b-4635-a63e-2c7ce9ec34e7" }
    ]
  },
  {
    id: "opioid-opioid",
    sets: [["#opioid"], ["#opioid"]],
    severity: "avoid",
    title: "Dùng trùng thuốc giảm đau gây nghiện",
    detail: "Cộng dồn tác dụng gây buồn ngủ và chậm nhịp thở.",
    action: "Chỉ dùng chung khi có phác đồ giảm đau của bác sĩ.",
    sources: [
      { name: "Nhãn FDA: Tramadol", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=004de5a4-80f8-4040-a6ea-be5e99352a36" }
    ]
  },
  {
    id: "benzo-alcohol",
    sets: [["#benzo", "#zdrug"], ["alcohol"]],
    severity: "avoid",
    title: "Mất ý thức, ngừng thở",
    detail: "Rượu bia và thuốc ngủ, an thần cùng làm chậm nhịp thở.",
    action: "Tuyệt đối không uống rượu bia khi dùng thuốc. Gọi 115 nếu gọi hỏi không đáp ứng.",
    sources: [
      { name: "Nhãn FDA: Alprazolam", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02840ea6-e4a0-96a0-e063-6394a90a19ae" },
      { name: "Nhãn FDA: Zolpidem", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=021153ce-fe27-4ed1-8d88-b4157b0ed734" }
    ]
  },
  {
    id: "benzo-gabapentinoid",
    sets: [["#benzo", "#zdrug"], ["#gabapentinoid"]],
    severity: "avoid",
    title: "Buồn ngủ sâu, té ngã, khó thở",
    detail: "Tác dụng an thần cộng dồn, nhất là ở người lớn tuổi hoặc có bệnh phổi.",
    action: "Chỉ dùng chung khi bác sĩ chỉ định. Không lái xe.",
    sources: [
      { name: "Nhãn FDA: Pregabalin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0101cd1f-4a95-40e9-86a8-ccde8d656e3d" },
      { name: "Nhãn FDA: Gabapentin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01b810b7-f4c8-4412-bbc5-b9220d8770d8" }
    ]
  },
  {
    id: "benzo-sedating",
    sets: [["#benzo", "#zdrug"], ["#sedah"]],
    severity: "avoid",
    title: "Ngủ gà, lú lẫn, té ngã",
    detail: "Hai thuốc cùng gây buồn ngủ. Thuốc cảm và thuốc dị ứng thế hệ cũ thường có chất này.",
    action: "Hỏi dược sĩ đổi sang thuốc dị ứng ít gây ngủ như Fexofenadin hoặc Loratadin.",
    sources: [
      { name: "Nhãn FDA: Zolpidem", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=021153ce-fe27-4ed1-8d88-b4157b0ed734" },
      { name: "Nhãn FDA: Alprazolam", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02840ea6-e4a0-96a0-e063-6394a90a19ae" }
    ]
  },
  {
    id: "benzo-sedpsy",
    sets: [["#benzo", "#zdrug"], ["#sedpsy"]],
    severity: "monitor",
    title: "Buồn ngủ nhiều, té ngã",
    detail: "Hai thuốc cùng gây buồn ngủ. Bác sĩ đôi khi kê chung có chủ đích.",
    action: "Hỏi bác sĩ kê đơn về liều. Không lái xe và không thêm rượu bia hay thuốc cảm gây ngủ.",
    sources: [
      { name: "Nhãn FDA: Quetiapine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01261008-5f42-4844-8a65-d4545a67a309" },
      { name: "Nhãn FDA: Zolpidem", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=021153ce-fe27-4ed1-8d88-b4157b0ed734" }
    ]
  },
  {
    id: "sedating-sedating",
    sets: [["#sedating"], ["#sedating"]],
    severity: "monitor",
    title: "Buồn ngủ nhiều hơn",
    detail: "Hai thuốc cùng gây buồn ngủ, có thể kèm khô miệng, bí tiểu, lú lẫn ở người lớn tuổi.",
    action: "Không lái xe. Hỏi dược sĩ thuốc dị ứng ít gây ngủ hơn.",
    sources: [
      { name: "Nhãn FDA: Promethazine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=047b9a7c-586b-4635-a63e-2c7ce9ec34e7" },
      { name: "Nhãn FDA: Hydroxyzine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02616eee-a1a4-4afc-b84e-69fd28755138" }
    ]
  },
  {
    id: "benzo-benzo",
    sets: [["#benzo", "#zdrug"], ["#benzo", "#zdrug"]],
    severity: "avoid",
    title: "Dùng trùng thuốc ngủ, an thần",
    detail: "Buồn ngủ sâu, giảm trí nhớ, té ngã.",
    action: "Chỉ dùng một thuốc. Hỏi bác sĩ cách giảm liều thuốc còn lại, không ngừng đột ngột.",
    sources: [
      { name: "Nhãn FDA: Zolpidem", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=021153ce-fe27-4ed1-8d88-b4157b0ed734" }
    ]
  },
  {
    id: "benzo-3a4",
    sets: [["alprazolam", "midazolam"], ["#strong3a4", "erythromycin", "fluconazole"]],
    severity: "avoid",
    title: "Thuốc an thần tích lũy, ngủ sâu kéo dài",
    detail: "Thuốc này làm cơ thể thải trừ thuốc an thần chậm đi rõ rệt.",
    action: "Báo bác sĩ để đổi một trong hai thuốc.",
    sources: [
      { name: "Nhãn FDA: Alprazolam", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02840ea6-e4a0-96a0-e063-6394a90a19ae" },
      { name: "Nhãn FDA: Midazolam", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=06e4f754-72df-4eb4-aaed-b538524f5277" }
    ]
  },
  {
    id: "alcohol-sedating",
    sets: [["alcohol"], ["#sedating", "#gabapentinoid"]],
    severity: "avoid",
    title: "Buồn ngủ sâu, tai nạn",
    detail: "Rượu bia làm tăng tác dụng gây buồn ngủ.",
    action: "Không uống rượu bia khi dùng thuốc. Không lái xe.",
    sources: [
      { name: "Nhãn FDA: Promethazine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=047b9a7c-586b-4635-a63e-2c7ce9ec34e7" },
      { name: "Nhãn FDA: Pregabalin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0101cd1f-4a95-40e9-86a8-ccde8d656e3d" },
      { name: "Nhãn FDA: Quetiapine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01261008-5f42-4844-8a65-d4545a67a309" }
    ]
  },
  {
    id: "codeine-2d6",
    sets: [["codeine"], ["#strong2d6"]],
    severity: "monitor",
    title: "Thuốc giảm đau tác dụng thất thường",
    detail: "Thuốc chống trầm cảm này cản enzym chuyển hóa thuốc giảm đau, có thể làm giảm hiệu quả.",
    action: "Nếu không đỡ đau, không tự tăng liều. Hỏi bác sĩ đổi thuốc giảm đau.",
    sources: [
      { name: "Nhãn FDA: Codeine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=010905f9-3bcb-4b50-9fe8-a3ad0010f14c" }
    ]
  },
  {
    id: "opioid-3a4",
    sets: [["fentanyl", "oxycodone", "methadone"], ["#strong3a4", "erythromycin"]],
    severity: "avoid",
    title: "Thuốc giảm đau tích lũy, ngừng thở",
    detail: "Thuốc này làm cơ thể thải trừ thuốc giảm đau gây nghiện chậm đi.",
    action: "Phải báo bác sĩ trước khi dùng. Gọi 115 nếu lơ mơ, thở chậm.",
    sources: [
      { name: "Nhãn FDA: Fentanyl", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0c10e465-4117-48ba-a454-23ccb7a3fcc7" },
      { name: "Nhãn FDA: Oxycodone", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01db4606-d49c-4b10-a78a-1cf41880a9fb" }
    ]
  },
  {
    id: "tramadol-serotonin",
    sets: [["tramadol"], ["#serotonergic", "#triptan"]],
    severity: "avoid",
    title: "Hội chứng serotonin và co giật",
    detail: "Hai thuốc cùng làm tăng serotonin; Tramadol còn làm dễ co giật.",
    action: "Báo bác sĩ đổi thuốc giảm đau. Đi cấp cứu nếu sốt, run, cứng cơ, vã mồ hôi, kích động.",
    sources: [
      { name: "Nhãn FDA: Tramadol", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=004de5a4-80f8-4040-a6ea-be5e99352a36" }
    ]
  },
  {
    id: "serotonin-serotonin",
    sets: [["#serotonergic"], ["#serotonergic", "#triptan", "dextromethorphan", "fentanyl", "lithium"]],
    severity: "monitor",
    title: "Nguy cơ hội chứng serotonin",
    detail: "Nhiều thuốc cùng làm tăng serotonin. Biểu hiện: run, vã mồ hôi, sốt, tim nhanh, kích động.",
    action: "Báo bác sĩ đầy đủ các thuốc đang dùng. Đi cấp cứu nếu có các biểu hiện trên.",
    sources: [
      { name: "Nhãn FDA: Sertraline", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00179766-980b-44b0-99d3-1fee2bb27e37" },
      { name: "Nhãn FDA: Escitalopram", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0458445b-e431-4c82-86b8-90373813c10a" }
    ]
  },
  {
    id: "sjw-antidepressant",
    sets: [["st-johns-wort"], ["#ssri", "amitriptyline", "mirtazapine", "tramadol", "#triptan"]],
    severity: "avoid",
    title: "Hội chứng serotonin",
    detail: "Cỏ ban âu có tác dụng giống thuốc chống trầm cảm nên cộng dồn với thuốc này.",
    action: "Không tự dùng thêm. Khi muốn đổi thuốc, hỏi bác sĩ về khoảng cách giữa hai thuốc.",
    replaces: ["serotonin-serotonin", "tramadol-serotonin"],
    sources: [
      { name: "Nhãn FDA: Sertraline", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01800452-c353-4235-a66a-214048752e74" },
      { name: "Nhãn FDA: Escitalopram", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0458445b-e431-4c82-86b8-90373813c10a" }
    ]
  },
  {
    id: "maoi-serotonin",
    sets: [["#maoi"], ["#serotonergic", "tramadol", "#triptan", "dextromethorphan", "fentanyl", "methadone", "lithium"]],
    severity: "avoid",
    title: "Hội chứng serotonin nặng",
    detail: "Linezolid ngăn cơ thể phân hủy serotonin.",
    action: "Phải báo bác sĩ kê Linezolid rằng bạn đang dùng thuốc này.",
    sources: [
      { name: "Nhãn FDA: Linezolid", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=16007ca5-7956-4414-af38-406a6623400e" }
    ]
  },
  {
    id: "maoi-decongestant",
    sets: [["#maoi"], ["#decongestant"]],
    severity: "avoid",
    title: "Huyết áp tăng vọt",
    detail: "Linezolid làm tăng mạnh tác dụng co mạch của thuốc nghẹt mũi.",
    action: "Không dùng thuốc cảm có chất chống nghẹt mũi trong lúc điều trị.",
    sources: [
      { name: "Nhãn FDA: Linezolid", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=16007ca5-7956-4414-af38-406a6623400e" }
    ]
  },
  {
    id: "triptan-ergot",
    sets: [["#triptan"], ["#ergot"]],
    severity: "avoid",
    title: "Co thắt mạch máu kéo dài",
    detail: "Hai thuốc trị đau nửa đầu cùng gây co mạch.",
    action: "Phải cách nhau ít nhất 24 giờ. Không uống trong cùng một ngày.",
    sources: [
      { name: "Nhãn FDA: Sumatriptan", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01293e09-d49a-411d-9647-6f23318ac201" }
    ]
  },
  {
    id: "ergot-3a4",
    sets: [["#ergot"], ["#strong3a4", "erythromycin"]],
    severity: "avoid",
    title: "Co mạch gây hoại tử tay chân, thiếu máu não",
    detail: "Thuốc này làm Ergotamin tích lũy đến mức nguy hiểm. Đây là chống chỉ định.",
    action: "Tuyệt đối không dùng chung. Đi cấp cứu nếu tay chân lạnh, tím, đau hoặc tê.",
    sources: [
      { name: "Nhãn FDA: Dihydroergotamine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=07a9112c-8c04-4849-8cb3-9463f58731d2" },
      { name: "Nhãn FDA: Clarithromycin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0be243c6-de02-45dd-8210-cab1bbc8dfa7" }
    ]
  },
  {
    id: "qt-qt",
    sets: [["#qt"], ["#qt"]],
    severity: "avoid",
    title: "Loạn nhịp tim nguy hiểm (QT kéo dài)",
    detail: "Cả hai thuốc đều có thể làm kéo dài khoảng QT trên điện tim, dễ gây loạn nhịp và ngất.",
    action: "Không tự dùng chung. Hỏi bác sĩ về đo điện tim và kali máu. Gọi 115 nếu ngất hoặc đánh trống ngực dữ dội.",
    sources: [
      { name: "Nhãn FDA: Azithromycin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=003307c5-3f73-4a5d-a704-bfdea3c656e8" },
      { name: "Nhãn FDA: Amiodarone", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02f4a736-63ed-4ad4-a1f1-b21a71e928bd" },
      { name: "Nhãn FDA: Ondansetron", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00327696-c496-4c83-a63e-9e29fd6246d4" },
      { name: "Nhãn FDA: Escitalopram", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0458445b-e431-4c82-86b8-90373813c10a" },
      { name: "Nhãn FDA: Levofloxacin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=05d179f5-b200-8597-e063-6394a90a10cc" },
      { name: "Nhãn FDA: Hydroxychloroquine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=04139607-f7c0-4fe1-a210-ffa5af347d56" }
    ]
  },
  {
    id: "domperidone-3a4",
    sets: [["domperidone"], ["#strong3a4", "#macrolide3a4", "fluconazole"]],
    severity: "avoid",
    title: "Loạn nhịp tim nguy hiểm",
    detail: "Thuốc này làm Domperidon tích lũy, dễ gây loạn nhịp tim.",
    action: "Không dùng chung. Hỏi dược sĩ thuốc chống nôn khác.",
    sources: [
      { name: "EMA: Domperidone", url: "https://www.ema.europa.eu/en/medicines/human/referrals/domperidone-containing-medicines" }
    ]
  },
  {
    id: "nitrate-pde5",
    sets: [["#nitrate"], ["#pde5"]],
    severity: "avoid",
    title: "Tụt huyết áp nặng, có thể tử vong",
    detail: "Thuốc đau thắt ngực và thuốc cương dương cùng làm giãn mạch. Đây là chống chỉ định.",
    action: "Tuyệt đối không dùng chung. Nếu đau ngực sau khi uống thuốc cương dương, gọi 115 và nói rõ đã uống thuốc gì, lúc nào.",
    sources: [
      { name: "Nhãn FDA: Sildenafil", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00ee09dd-2de0-4dc4-85f6-b51ed6eabd5b" },
      { name: "Nhãn FDA: Nitroglycerin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=041f127e-5166-4484-bc1a-0a373d1187ae" }
    ]
  },
  {
    id: "pde5-alpha",
    sets: [["#pde5"], ["#alphablocker"]],
    severity: "monitor",
    title: "Tụt huyết áp, choáng khi đứng dậy",
    detail: "Hai thuốc cùng làm giãn mạch.",
    action: "Hỏi bác sĩ về liều khởi đầu thấp. Đứng dậy từ từ.",
    sources: [
      { name: "Nhãn FDA: Sildenafil", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00ee09dd-2de0-4dc4-85f6-b51ed6eabd5b" },
      { name: "Nhãn FDA: Tamsulosin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00097e78-9c04-4e62-8260-ddb50e9a6a93" }
    ]
  },
  {
    id: "pde5-3a4",
    sets: [["#pde5"], ["#strong3a4", "erythromycin"]],
    severity: "avoid",
    title: "Tụt huyết áp, choáng, rối loạn thị giác",
    detail: "Thuốc này làm thuốc cương dương tích lũy trong máu.",
    action: "Không tự dùng chung. Hỏi bác sĩ về liều hoặc tạm ngừng.",
    sources: [
      { name: "Nhãn FDA: Sildenafil", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00ee09dd-2de0-4dc4-85f6-b51ed6eabd5b" },
      { name: "Nhãn FDA: Tadalafil", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00cbc656-768d-4995-bb6d-a0d4b32a248c" }
    ]
  },
  {
    id: "beta-nondhp",
    sets: [["#betablocker"], ["#nondhp"]],
    severity: "avoid",
    title: "Nhịp tim quá chậm, tụt huyết áp, suy tim",
    detail: "Hai thuốc cùng làm chậm nhịp và giảm sức co bóp tim.",
    action: "Chỉ dùng chung khi bác sĩ tim mạch theo dõi. Gọi 115 nếu ngất hoặc mạch rất chậm kèm choáng.",
    sources: [
      { name: "Nhãn FDA: Verapamil", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=03c5daf8-5399-4d89-a747-9a9d7667b6e4" },
      { name: "Nhãn FDA: Metoprolol", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00940cc5-d2eb-4841-9138-de97d7b1c674" }
    ]
  },
  {
    id: "amiodarone-rate",
    sets: [["amiodarone"], ["#betablocker", "#nondhp"]],
    severity: "monitor",
    title: "Nhịp tim quá chậm",
    detail: "Các thuốc này cùng làm chậm nhịp tim.",
    action: "Đo mạch hằng ngày. Báo bác sĩ nếu mạch dưới 50 lần/phút, choáng hoặc ngất.",
    sources: [
      { name: "Nhãn FDA: Amiodarone", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02f4a736-63ed-4ad4-a1f1-b21a71e928bd" }
    ]
  },
  {
    id: "digoxin-toxic",
    sets: [["digoxin"], ["amiodarone", "verapamil", "clarithromycin", "erythromycin", "itraconazole", "cyclosporine"]],
    severity: "avoid",
    title: "Ngộ độc Digoxin",
    detail: "Thuốc này làm Digoxin tích lũy. Biểu hiện: buồn nôn, nhìn mờ hoặc vàng, mạch chậm, loạn nhịp.",
    action: "Phải báo bác sĩ: thường cần giảm liều Digoxin và đo nồng độ trong máu.",
    sources: [
      { name: "Nhãn FDA: Digoxin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=03612934-62f4-4002-85af-6c66cd172acb" }
    ]
  },
  {
    id: "digoxin-diuretic",
    sets: [["digoxin"], ["#thiazide", "#loop"]],
    severity: "monitor",
    title: "Hạ kali làm dễ ngộ độc Digoxin",
    detail: "Thuốc lợi tiểu làm mất kali, khiến tim nhạy với Digoxin hơn.",
    action: "Thử kali máu định kỳ. Báo bác sĩ nếu buồn nôn, nhìn mờ, yếu cơ.",
    sources: [
      { name: "Nhãn FDA: Digoxin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=03612934-62f4-4002-85af-6c66cd172acb" },
      { name: "Nhãn FDA: Furosemide", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01a5f094-b473-4e46-9e61-69d5ec6dd766" }
    ]
  },
  {
    id: "digoxin-rate",
    sets: [["digoxin"], ["#betablocker", "diltiazem"]],
    severity: "monitor",
    title: "Nhịp tim quá chậm",
    detail: "Các thuốc này cùng làm chậm nhịp tim.",
    action: "Đo mạch hằng ngày. Báo bác sĩ nếu mạch dưới 50 lần/phút hoặc choáng.",
    sources: [
      { name: "Nhãn FDA: Digoxin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=03612934-62f4-4002-85af-6c66cd172acb" }
    ]
  },
  {
    id: "triple-whammy",
    sets: [["#acei", "#arb"], ["#thiazide", "#loop", "#ksparing"], ["#nsaid"]],
    severity: "avoid",
    title: "Suy thận cấp (\"bộ ba nguy hiểm\")",
    detail: "Thuốc huyết áp, thuốc lợi tiểu và thuốc giảm đau kháng viêm dùng cùng lúc dễ làm thận suy đột ngột, nhất là khi mất nước.",
    action: "Không tự mua thuốc giảm đau kháng viêm; ưu tiên Paracetamol. Đi khám nếu tiểu ít, phù, mệt lả.",
    replaces: ["ras-nsaid"],
    sources: [
      { name: "Nhãn FDA: Lisinopril", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=021831ab-dfeb-40fc-aede-4aa1fbb8d918" },
      { name: "Nhãn FDA: Naproxen", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=000155a8-709c-44e5-a75f-cd890f3a7caf" }
    ]
  },
  {
    id: "ras-nsaid",
    sets: [["#acei", "#arb"], ["#nsaid"]],
    severity: "monitor",
    title: "Huyết áp khó kiểm soát, hại thận",
    detail: "Thuốc giảm đau kháng viêm làm giảm tác dụng thuốc huyết áp và giảm máu đến thận.",
    action: "Ưu tiên Paracetamol. Nếu phải dùng quá 3 ngày, hỏi bác sĩ về kiểm tra huyết áp và chức năng thận.",
    sources: [
      { name: "Nhãn FDA: Lisinopril", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=021831ab-dfeb-40fc-aede-4aa1fbb8d918" },
      { name: "Nhãn FDA: Losartan", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=021cd76a-b093-4704-8410-5e7d01e20a54" }
    ]
  },
  {
    id: "ras-ksparing",
    sets: [["#acei", "#arb"], ["#ksparing"]],
    severity: "monitor",
    title: "Kali máu tăng cao, loạn nhịp",
    detail: "Hai thuốc cùng giữ kali. Phối hợp này có thể đúng trong suy tim nhưng phải theo dõi.",
    action: "Thử kali và chức năng thận theo hẹn. Không tự uống thêm kali hoặc dùng muối ăn kiêng chứa kali.",
    sources: [
      { name: "Nhãn FDA: Spironolactone", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0347c155-4164-46bb-a554-2d5b96489b6f" },
      { name: "Nhãn FDA: Losartan", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=021cd76a-b093-4704-8410-5e7d01e20a54" }
    ]
  },
  {
    id: "potassium-supp",
    sets: [["#acei", "#arb", "#ksparing"], ["#potassium", "n:potassium"]],
    severity: "avoid",
    title: "Kali máu tăng cao, loạn nhịp",
    detail: "Thuốc này đã giữ kali trong cơ thể; thêm kali dễ gây tăng kali nguy hiểm.",
    action: "Không tự uống viên kali hoặc dùng muối ăn kiêng chứa kali. Chỉ dùng khi bác sĩ chỉ định và thử máu.",
    sources: [
      { name: "Nhãn FDA: Spironolactone", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0347c155-4164-46bb-a554-2d5b96489b6f" },
      { name: "Nhãn FDA: Lisinopril", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=021831ab-dfeb-40fc-aede-4aa1fbb8d918" }
    ]
  },
  {
    id: "ras-cotrim",
    sets: [["#acei", "#arb", "#ksparing"], ["cotrimoxazole"]],
    severity: "avoid",
    title: "Kali máu tăng cao đột ngột",
    detail: "Trimethoprim cũng giữ kali. Nguy cơ cao hơn ở người lớn tuổi hoặc suy thận.",
    action: "Nhắc bác sĩ về thuốc huyết áp đang uống để chọn kháng sinh khác hoặc thử kali sớm.",
    sources: [
      { name: "Nhãn FDA: Sulfamethoxazole and trimethoprim", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=079c828c-148f-45b9-966e-d8906043b2a2" }
    ]
  },
  {
    id: "acei-arb",
    sets: [["#acei"], ["#arb"]],
    severity: "avoid",
    title: "Suy thận, tụt huyết áp, tăng kali",
    detail: "Hai nhóm thuốc huyết áp tác động cùng một hệ, dùng chung tăng hại mà không thêm lợi ích.",
    action: "Hỏi lại bác sĩ. Có thể bạn đang uống trùng thuốc cũ và thuốc mới.",
    sources: [
      { name: "Nhãn FDA: Lisinopril", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=021831ab-dfeb-40fc-aede-4aa1fbb8d918" },
      { name: "Nhãn FDA: Telmisartan", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=09d31eee-cd22-4918-a889-3eb4d2969525" }
    ]
  },
  {
    id: "acei-sacubitril",
    sets: [["#acei"], ["sacubitril"]],
    severity: "avoid",
    title: "Phù mạch gây khó thở",
    detail: "Chống chỉ định. Phải cách nhau ít nhất 36 giờ khi đổi thuốc.",
    action: "Không uống cả hai. Gọi 115 nếu sưng môi, lưỡi hoặc khó thở.",
    sources: [
      { name: "Nhãn FDA: Sacubitril and valsartan", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=000dc81d-ab91-450c-8eae-8eb74e72296f" }
    ]
  },
  {
    id: "lithium-renal",
    sets: [["lithium"], ["#acei", "#arb", "#thiazide", "#loop", "#nsaid", "metronidazole"]],
    severity: "avoid",
    title: "Ngộ độc Lithi",
    detail: "Thuốc này làm thận thải Lithi chậm đi. Biểu hiện: run tay, đi loạng choạng, nôn, lú lẫn.",
    action: "Phải báo bác sĩ tâm thần trước khi dùng để đổi thuốc hoặc đo nồng độ Lithi.",
    sources: [
      { name: "Nhãn FDA: Lithium", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01c4facd-ed79-4078-ba33-2044de372d0f" }
    ]
  },
  {
    id: "statin-strong",
    sets: [["#statin3a4"], ["#strong3a4", "erythromycin"]],
    severity: "avoid",
    title: "Tiêu cơ vân, suy thận",
    detail: "Thuốc này làm statin tích lũy trong máu, gây tổn thương cơ. Azithromycin ít gây tương tác này hơn.",
    action: "Hỏi bác sĩ tạm ngừng statin trong đợt điều trị hoặc đổi thuốc. Đi khám ngay nếu đau cơ kèm nước tiểu sẫm.",
    sources: [
      { name: "Nhãn FDA: Simvastatin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=121b0e00-abb7-4e07-a7b2-311be89fabb7" },
      { name: "Nhãn FDA: Atorvastatin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00afce9b-48c9-487a-a738-e359c005c707" }
    ]
  },
  {
    id: "simva-cardiac",
    sets: [["simvastatin", "lovastatin"], ["amiodarone", "verapamil", "diltiazem"]],
    severity: "monitor",
    title: "Tăng nguy cơ tổn thương cơ",
    detail: "Thuốc tim này làm tăng nồng độ statin.",
    action: "Hỏi bác sĩ về giới hạn liều hoặc đổi statin khác.",
    sources: [
      { name: "Nhãn FDA: Simvastatin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00896fff-081d-4553-be8c-1999a8a73dda" }
    ]
  },
  {
    id: "simva-amlodipine",
    sets: [["simvastatin"], ["amlodipine"]],
    severity: "monitor",
    title: "Tăng nguy cơ tổn thương cơ",
    detail: "Amlodipin làm tăng nồng độ Simvastatin.",
    action: "Liều Simvastatin không nên quá 20 mg/ngày khi dùng chung. Hỏi bác sĩ nếu đang uống liều cao hơn.",
    sources: [
      { name: "Nhãn FDA: Simvastatin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00896fff-081d-4553-be8c-1999a8a73dda" }
    ]
  },
  {
    id: "statin-fluconazole",
    sets: [["simvastatin", "lovastatin", "atorvastatin"], ["fluconazole"]],
    severity: "monitor",
    title: "Tăng nguy cơ tổn thương cơ",
    detail: "Fluconazol có thể làm tăng nồng độ statin.",
    action: "Báo bác sĩ nếu phải uống Fluconazol nhiều ngày. Đi khám nếu đau cơ, nước tiểu sẫm.",
    sources: [
      { name: "Nhãn FDA: Fluconazole", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01df20c4-7b94-044e-e063-6394a90a406a" }
    ]
  },
  {
    id: "statin-gemfibrozil",
    sets: [["#statin"], ["gemfibrozil"]],
    severity: "avoid",
    title: "Tiêu cơ vân, suy thận",
    detail: "Gemfibrozil làm tăng mạnh nguy cơ tổn thương cơ khi dùng với statin.",
    action: "Không tự dùng chung. Hỏi bác sĩ thuốc thay thế.",
    sources: [
      { name: "Nhãn FDA: Gemfibrozil", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=05bfbcdc-03ab-4fba-9582-980602410ef9" },
      { name: "Nhãn FDA: Simvastatin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00896fff-081d-4553-be8c-1999a8a73dda" }
    ]
  },
  {
    id: "statin-fenofibrate",
    sets: [["#statin"], ["fenofibrate"]],
    severity: "monitor",
    title: "Tăng nguy cơ tổn thương cơ",
    detail: "Nguy cơ thấp hơn Gemfibrozil nhưng vẫn cần theo dõi.",
    action: "Báo bác sĩ nếu đau, yếu cơ hoặc nước tiểu sẫm.",
    sources: [
      { name: "Nhãn FDA: Fenofibrate", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0178ea2e-2c79-b97b-e063-6394a90ac145" }
    ]
  },
  {
    id: "statin-colchicine",
    sets: [["#statin"], ["colchicine"]],
    severity: "monitor",
    title: "Tăng nguy cơ tổn thương cơ",
    detail: "Cả hai thuốc đều có thể gây hại cơ, nhất là khi suy thận.",
    action: "Theo dõi đau, yếu cơ. Hỏi bác sĩ về liều Colchicin nếu chức năng thận kém.",
    sources: [
      { name: "Nhãn FDA: Colchicine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0f69b9c6-8c00-45e2-b950-34dc5ae62352" },
      { name: "Nhãn FDA: Atorvastatin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00afce9b-48c9-487a-a738-e359c005c707" }
    ]
  },
  {
    id: "statin-cyclosporine",
    sets: [["#statin"], ["cyclosporine"]],
    severity: "avoid",
    title: "Tiêu cơ vân",
    detail: "Ciclosporin làm tăng mạnh nồng độ statin.",
    action: "Phải hỏi bác sĩ ghép tạng hoặc bác sĩ kê đơn trước khi dùng.",
    sources: [
      { name: "Nhãn FDA: Rosuvastatin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02797697-300a-43db-92cf-9b78f08626be" },
      { name: "Nhãn FDA: Simvastatin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00896fff-081d-4553-be8c-1999a8a73dda" }
    ]
  },
  {
    id: "statin-grapefruit",
    sets: [["#statin3a4"], ["grapefruit"]],
    severity: "avoid",
    title: "Statin tích lũy, dễ đau cơ",
    detail: "Bưởi làm chậm phân hủy các statin này ở ruột; uống cách giờ không tránh được.",
    action: "Tránh ăn nhiều bưởi hoặc uống nước bưởi, hoặc hỏi bác sĩ đổi sang Rosuvastatin hay Pravastatin.",
    sources: [
      { name: "Nhãn FDA: Simvastatin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00896fff-081d-4553-be8c-1999a8a73dda" },
      { name: "Nhãn FDA: Atorvastatin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00afce9b-48c9-487a-a738-e359c005c707" }
    ]
  },
  {
    id: "colchicine-inhibitor",
    sets: [["colchicine"], ["#strong3a4", "erythromycin", "cyclosporine", "fluconazole", "#nondhp"]],
    severity: "avoid",
    title: "Ngộ độc Colchicin, có thể tử vong",
    detail: "Thuốc này làm Colchicin tích lũy, gây tiêu chảy nặng, suy tủy, suy đa tạng.",
    action: "Không tự dùng chung. Chống chỉ định với một số thuốc nếu có bệnh gan hoặc thận.",
    sources: [
      { name: "Nhãn FDA: Colchicine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0f69b9c6-8c00-45e2-b950-34dc5ae62352" }
    ]
  },
  {
    id: "dhp-3a4",
    sets: [["#dhp"], ["#strong3a4", "erythromycin"]],
    severity: "monitor",
    title: "Tụt huyết áp, phù chân",
    detail: "Thuốc này làm tăng nồng độ thuốc huyết áp.",
    action: "Đo huyết áp thường xuyên hơn. Báo bác sĩ nếu choáng, tiểu ít.",
    sources: [
      { name: "Nhãn FDA: Clarithromycin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0be243c6-de02-45dd-8210-cab1bbc8dfa7" },
      { name: "Nhãn FDA: Amlodipine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=003dd1ec-16f8-4f96-b6a8-c4689d35892a" }
    ]
  },
  {
    id: "grapefruit-other",
    sets: [["grapefruit"], ["felodipine", "nifedipine", "carbamazepine", "colchicine", "#calcineurin", "amiodarone"]],
    severity: "avoid",
    title: "Nồng độ thuốc tăng",
    detail: "Bưởi làm chậm phân hủy thuốc này ở ruột; uống cách giờ không tránh được.",
    action: "Tránh bưởi và nước bưởi trong thời gian dùng thuốc.",
    sources: [
      { name: "Nhãn FDA: Nifedipine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0b4e9bbc-4c16-4611-9ea2-903852804227" },
      { name: "Nhãn FDA: Tacrolimus", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=08cf2861-2483-405d-a872-a88a5c235f9a" },
      { name: "Nhãn FDA: Carbamazepine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=047bc284-060a-4db9-bf37-75d10f95a0a6" }
    ]
  },
  {
    id: "alpha-3a4",
    sets: [["alfuzosin", "tamsulosin"], ["#strong3a4"]],
    severity: "avoid",
    title: "Tụt huyết áp, ngất",
    detail: "Thuốc này làm thuốc tiền liệt tuyến tích lũy.",
    action: "Không tự dùng chung. Hỏi bác sĩ thuốc thay thế.",
    sources: [
      { name: "Nhãn FDA: Alfuzosin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=26fcc267-c8d7-e059-1bcf-830dded43690" },
      { name: "Nhãn FDA: Tamsulosin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00097e78-9c04-4e62-8260-ddb50e9a6a93" }
    ]
  },
  {
    id: "urate-diuretic",
    sets: [["#urate", "colchicine"], ["#thiazide", "#loop"]],
    severity: "monitor",
    title: "Thuốc lợi tiểu làm tăng acid uric",
    detail: "Dễ tái phát cơn gout và giảm hiệu quả điều trị.",
    action: "Hỏi bác sĩ có thể đổi thuốc huyết áp khác không. Không tự ngừng.",
    sources: [
      { name: "Nhãn FDA: Hydrochlorothiazide", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01ad3531-5ed9-434c-b7d5-02d72aa82e46" },
      { name: "Nhãn FDA: Furosemide", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01a5f094-b473-4e46-9e61-69d5ec6dd766" }
    ]
  },
  {
    id: "metoprolol-2d6",
    sets: [["metoprolol", "carvedilol"], ["#strong2d6"]],
    severity: "monitor",
    title: "Nhịp tim chậm, tụt huyết áp",
    detail: "Thuốc chống trầm cảm này làm tăng nồng độ thuốc chẹn beta.",
    action: "Đo mạch và huyết áp khi bắt đầu dùng chung.",
    sources: [
      { name: "Nhãn FDA: Metoprolol", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00940cc5-d2eb-4841-9138-de97d7b1c674" }
    ]
  },
  {
    id: "ssri-thiazide",
    sets: [["#ssri"], ["#thiazide"]],
    severity: "monitor",
    title: "Hạ natri máu",
    detail: "Cả hai có thể làm giảm natri, nhất là ở người lớn tuổi.",
    action: "Đi khám nếu đau đầu, lú lẫn, yếu, té ngã. Hỏi bác sĩ về thử natri máu.",
    sources: [
      { name: "Nhãn FDA: Sertraline", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01800452-c353-4235-a66a-214048752e74" },
      { name: "Nhãn FDA: Escitalopram", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0458445b-e431-4c82-86b8-90373813c10a" }
    ]
  },
  {
    id: "decongestant-bp",
    sets: [["#decongestant"], ["#acei", "#arb", "#dhp", "#nondhp", "#betablocker", "#thiazide"]],
    severity: "monitor",
    title: "Huyết áp tăng",
    detail: "Chất chống nghẹt mũi trong thuốc cảm làm co mạch, có thể làm tăng huyết áp.",
    action: "Hỏi dược sĩ thuốc cảm không có chất này. Đo huyết áp nếu đã uống.",
    sources: [
      { name: "Nhãn FDA: Pseudoephedrine hydrochloride", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00a8327b-41f0-4498-ad13-331256b539f9" }
    ]
  },
  {
    id: "steroid-diuretic",
    sets: [["#corticosteroid"], ["#thiazide", "#loop"]],
    severity: "monitor",
    title: "Hạ kali máu",
    detail: "Cả hai cùng làm mất kali.",
    action: "Hỏi bác sĩ về thử kali máu nếu dùng nhiều ngày. Đi khám nếu yếu cơ, chuột rút, hồi hộp.",
    sources: [
      { name: "Nhãn FDA: Prednisone", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0062fcc7-aa08-4990-9d33-d798725907f1" },
      { name: "Nhãn FDA: Furosemide", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01a5f094-b473-4e46-9e61-69d5ec6dd766" }
    ]
  },
  {
    id: "thiazide-calcium",
    sets: [["#thiazide"], ["n:calcium", "n:vitamin-d3"]],
    severity: "monitor",
    title: "Canxi máu tăng cao",
    detail: "Lợi tiểu nhóm này giữ canxi trong máu.",
    action: "Không tự uống canxi hoặc vitamin D liều cao. Hỏi bác sĩ về thử canxi máu.",
    sources: [
      { name: "Nhãn FDA: Hydrochlorothiazide", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01ad3531-5ed9-434c-b7d5-02d72aa82e46" }
    ]
  },
  {
    id: "licorice-cv",
    sets: [["licorice"], ["#acei", "#arb", "#dhp", "#nondhp", "#betablocker", "#thiazide", "#loop", "digoxin", "#corticosteroid"]],
    severity: "monitor",
    title: "Tăng huyết áp, hạ kali",
    detail: "Cam thảo dùng nhiều ngày làm giữ muối nước và mất kali.",
    action: "Tránh dùng cam thảo hằng ngày hoặc thang thuốc có nhiều cam thảo.",
    sources: [
      { name: "Nhãn FDA: Furosemide", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01a5f094-b473-4e46-9e61-69d5ec6dd766" },
      { name: "Merck Manual: Licorice", url: "https://www.merckmanuals.com/en-ca/professional/special-subjects/dietary-supplements/licorice" }
    ]
  },
  {
    id: "hypo-alcohol",
    sets: [["#sulfonylurea", "insulin"], ["alcohol"]],
    severity: "avoid",
    title: "Hạ đường huyết nặng, dễ nhầm với say rượu",
    detail: "Rượu bia ngăn gan tạo đường, có thể gây hạ đường huyết nhiều giờ sau khi uống.",
    action: "Không uống khi đói. Nếu có uống, phải ăn kèm và đo đường huyết trước khi ngủ. Gọi 115 nếu gọi không tỉnh.",
    sources: [
      { name: "Nhãn FDA: Glimepiride", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0003458f-352a-46fa-9d99-230daa76ae29" },
      { name: "Nhãn FDA: Insulin glargine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0ad21db3-2b1c-4ed9-a687-bdd6a74d0aae" }
    ]
  },
  {
    id: "su-inhibitor",
    sets: [["#sulfonylurea"], ["fluconazole", "voriconazole", "miconazole-gel", "clarithromycin", "cotrimoxazole"]],
    severity: "avoid",
    title: "Hạ đường huyết nặng",
    detail: "Thuốc này làm tăng tác dụng của thuốc tiểu đường.",
    action: "Báo bác sĩ trước khi dùng. Đo đường huyết nhiều lần hơn, mang theo kẹo hoặc nước đường.",
    sources: [
      { name: "Nhãn FDA: Glimepiride", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0003458f-352a-46fa-9d99-230daa76ae29" },
      { name: "Nhãn FDA: Fluconazole", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01df20c4-7b94-044e-e063-6394a90a406a" }
    ]
  },
  {
    id: "quinolone-glucose",
    sets: [["#quinolone"], ["#antidiabetic"]],
    severity: "monitor",
    title: "Đường huyết dao động bất thường",
    detail: "Kháng sinh nhóm này có thể gây hạ hoặc tăng đường huyết, nặng nhất khi dùng với Sulfonylurea hoặc Insulin.",
    action: "Đo đường huyết thường xuyên hơn trong đợt kháng sinh.",
    sources: [
      { name: "Nhãn FDA: Levofloxacin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=05d179f5-b200-8597-e063-6394a90a10cc" },
      { name: "Nhãn FDA: Ciprofloxacin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0c355077-7361-41d0-9e82-eb31beaf5daa" }
    ]
  },
  {
    id: "su-insulin",
    sets: [["#sulfonylurea"], ["insulin"]],
    severity: "monitor",
    title: "Hạ đường huyết",
    detail: "Hai thuốc cùng làm giảm đường huyết.",
    action: "Đo đường huyết thường xuyên. Hỏi bác sĩ có cần giảm liều Sulfonylurea không.",
    sources: [
      { name: "Nhãn FDA: Insulin glargine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0ad21db3-2b1c-4ed9-a687-bdd6a74d0aae" },
      { name: "Nhãn FDA: Glimepiride", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0003458f-352a-46fa-9d99-230daa76ae29" }
    ]
  },
  {
    id: "glp1-hypo",
    sets: [["#glp1"], ["#sulfonylurea", "insulin"]],
    severity: "monitor",
    title: "Hạ đường huyết",
    detail: "Thuốc này làm tăng nguy cơ hạ đường huyết khi dùng với Sulfonylurea hoặc Insulin.",
    action: "Hỏi bác sĩ về giảm liều Sulfonylurea hoặc Insulin khi bắt đầu.",
    sources: [
      { name: "Nhãn FDA: Semaglutide", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=42bdd912-2393-44c4-b7e0-47672ca28991" }
    ]
  },
  {
    id: "su-su",
    sets: [["#sulfonylurea"], ["#sulfonylurea"]],
    severity: "avoid",
    title: "Dùng trùng nhóm thuốc, hạ đường huyết",
    detail: "Hai thuốc cùng nhóm, cùng cách tác dụng.",
    action: "Chỉ dùng một thuốc. Liên hệ bác sĩ kê đơn.",
    sources: [
      { name: "Nhãn FDA: Glimepiride", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0003458f-352a-46fa-9d99-230daa76ae29" }
    ]
  },
  {
    id: "sglt2-insulin",
    sets: [["#sglt2i"], ["insulin", "#sulfonylurea"]],
    severity: "monitor",
    title: "Hạ đường huyết; nhiễm toan ceton",
    detail: "Dễ hạ đường huyết khi dùng chung. Giảm Insulin quá nhanh có thể gây nhiễm toan ceton dù đường huyết không cao.",
    action: "Không tự ngừng Insulin. Đi cấp cứu nếu buồn nôn, đau bụng, thở nhanh.",
    sources: [
      { name: "Nhãn FDA: Empagliflozin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1782b947-4a72-4feb-a488-1469d9af82bd" }
    ]
  },
  {
    id: "sglt2-diuretic",
    sets: [["#sglt2i"], ["#thiazide", "#loop"]],
    severity: "monitor",
    title: "Mất nước, tụt huyết áp",
    detail: "Hai thuốc cùng làm tiểu nhiều.",
    action: "Uống đủ nước. Hỏi bác sĩ khi nôn, tiêu chảy hoặc choáng.",
    sources: [
      { name: "Nhãn FDA: Empagliflozin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1782b947-4a72-4feb-a488-1469d9af82bd" }
    ]
  },
  {
    id: "steroid-glucose",
    sets: [["#corticosteroid"], ["#antidiabetic"]],
    severity: "monitor",
    title: "Đường huyết tăng cao",
    detail: "Corticoid làm tăng đường huyết, nhất là buổi chiều và sau ăn.",
    action: "Đo đường huyết nhiều hơn. Bác sĩ có thể chỉnh liều tạm thời.",
    sources: [
      { name: "Nhãn FDA: Prednisone", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0062fcc7-aa08-4990-9d33-d798725907f1" },
      { name: "Nhãn FDA: Insulin glargine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0ad21db3-2b1c-4ed9-a687-bdd6a74d0aae" }
    ]
  },
  {
    id: "beta-hypo",
    sets: [["#betablocker"], ["insulin", "#sulfonylurea"]],
    severity: "monitor",
    title: "Khó nhận ra cơn hạ đường huyết",
    detail: "Thuốc chẹn beta che mất dấu hiệu run tay, tim đập nhanh; thường vẫn còn vã mồ hôi.",
    action: "Đo đường huyết khi vã mồ hôi, đói cồn cào hoặc choáng.",
    sources: [
      { name: "Nhãn FDA: Insulin glargine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0ad21db3-2b1c-4ed9-a687-bdd6a74d0aae" },
      { name: "Nhãn FDA: Metoprolol", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00940cc5-d2eb-4841-9138-de97d7b1c674" }
    ]
  },
  {
    id: "metformin-alcohol",
    sets: [["metformin"], ["alcohol"]],
    severity: "avoid",
    title: "Nhiễm toan lactic",
    detail: "Uống nhiều rượu bia làm tăng nguy cơ biến chứng hiếm nhưng nặng này.",
    action: "Tránh uống nhiều. Đi cấp cứu nếu thở nhanh, đau bụng, mệt lả.",
    sources: [
      { name: "Nhãn FDA: Metformin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=011de1a5-1ac0-4831-9e8d-26ec79ba2205" }
    ]
  },
  {
    id: "metro-alcohol",
    sets: [["#nitroimidazole"], ["alcohol"]],
    severity: "avoid",
    title: "Đỏ bừng, nôn, tim đập nhanh",
    detail: "Có thể xảy ra phản ứng khó chịu khi uống rượu bia trong đợt thuốc.",
    action: "Không uống rượu bia trong đợt thuốc và ít nhất 3 ngày sau viên cuối.",
    sources: [
      { name: "Nhãn FDA: Metronidazole", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02046a22-a5eb-4bb7-bec7-e5a2aa55e142" },
      { name: "Nhãn FDA: Tinidazole", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=32167dd7-5d37-457b-9b00-cd735de6b060" }
    ]
  },
  {
    id: "quinolone-steroid",
    sets: [["#quinolone"], ["#corticosteroid"]],
    severity: "avoid",
    title: "Viêm gân, đứt gân gót",
    detail: "Nguy cơ cao hơn ở người trên 60 tuổi.",
    action: "Hỏi bác sĩ kháng sinh khác. Ngừng vận động và đi khám ngay nếu đau gân.",
    sources: [
      { name: "Nhãn FDA: Levofloxacin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=05d179f5-b200-8597-e063-6394a90a10cc" },
      { name: "Nhãn FDA: Ciprofloxacin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0c355077-7361-41d0-9e82-eb31beaf5daa" }
    ]
  },
  {
    id: "quinolone-nsaid",
    sets: [["#quinolone"], ["#nonaspirin"]],
    severity: "monitor",
    title: "Tăng nguy cơ co giật",
    detail: "Dùng chung có thể kích thích thần kinh trung ương.",
    action: "Tránh nếu từng co giật hoặc động kinh. Ưu tiên Paracetamol.",
    sources: [
      { name: "Nhãn FDA: Levofloxacin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=05d179f5-b200-8597-e063-6394a90a10cc" },
      { name: "Nhãn FDA: Ciprofloxacin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0c355077-7361-41d0-9e82-eb31beaf5daa" }
    ]
  },
  {
    id: "quinolone-cation",
    sets: [["#quinolone"], ["#cation", "n:calcium", "n:iron", "n:magnesium", "n:zinc"]],
    severity: "spacing",
    title: "Kháng sinh không hấp thu được",
    detail: "Khoáng chất và thuốc kháng acid giữ kháng sinh lại trong ruột.",
    action: "Uống kháng sinh trước ít nhất 2 giờ, hoặc sau 6 giờ. Moxifloxacin cần cách xa hơn: trước 4 giờ hoặc sau 8 giờ.",
    sources: [
      { name: "Nhãn FDA: Ciprofloxacin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0c355077-7361-41d0-9e82-eb31beaf5daa" },
      { name: "Nhãn FDA: Moxifloxacin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02c29e8e-8346-4e28-b7fc-2f4cb61ad37d" }
    ]
  },
  {
    id: "tetra-cation",
    sets: [["#tetracycline"], ["#cation", "n:calcium", "n:iron", "n:magnesium", "n:zinc"]],
    severity: "spacing",
    title: "Kháng sinh kém hấp thu",
    detail: "Khoáng chất và thuốc kháng acid giữ kháng sinh lại trong ruột.",
    action: "Uống cách nhau ít nhất 2–3 giờ.",
    sources: [
      { name: "Nhãn FDA: Doxycycline", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00b2aa98-dea2-90c3-e063-6294a90a35d6" },
      { name: "Nhãn FDA: Tetracycline", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00acf413-c5d2-4a54-9d0d-56266cbc9edc" }
    ]
  },
  {
    id: "cipro-1a2",
    sets: [["ciprofloxacin", "fluvoxamine"], ["tizanidine", "theophylline"]],
    severity: "avoid",
    title: "Thuốc tích lũy gây tụt huyết áp hoặc co giật",
    detail: "Tizanidin tích lũy gây tụt huyết áp, ngủ sâu; Theophyllin tích lũy gây nôn, loạn nhịp, co giật.",
    action: "Không dùng chung với Tizanidin (chống chỉ định). Với Theophyllin, bác sĩ phải đổi thuốc hoặc đo nồng độ.",
    sources: [
      { name: "Nhãn FDA: Ciprofloxacin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0c355077-7361-41d0-9e82-eb31beaf5daa" },
      { name: "Nhãn FDA: Tizanidine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=03fa03a6-fd05-4f17-872a-3c123330935d" }
    ]
  },
  {
    id: "theo-macrolide",
    sets: [["theophylline"], ["#macrolide3a4"]],
    severity: "avoid",
    title: "Ngộ độc Theophyllin",
    detail: "Biểu hiện: nôn, tim nhanh, run, co giật.",
    action: "Báo bác sĩ để đổi kháng sinh hoặc đo nồng độ thuốc.",
    sources: [
      { name: "Nhãn FDA: Theophylline", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=04f1d1da-ce61-45b3-acf4-903cc81d16da" }
    ]
  },
  {
    id: "contraceptive-inducer",
    sets: [["#contraceptive"], ["#inducer"]],
    severity: "avoid",
    title: "Mất tác dụng tránh thai",
    detail: "Thuốc này làm hormone tránh thai bị phân hủy nhanh, dễ có thai ngoài ý muốn.",
    action: "Dùng bao cao su hoặc vòng tránh thai trong đợt điều trị và ít nhất 28 ngày sau đó. Với tránh thai khẩn cấp, hỏi dược sĩ ngay.",
    sources: [
      { name: "Nhãn FDA: Rifampin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0391f1e1-70d4-4b15-8b58-055bb6a385b8" },
      { name: "Nhãn FDA: Carbamazepine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=047bc284-060a-4db9-bf37-75d10f95a0a6" },
      { name: "Nhãn FDA: Levonorgestrel", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00657f4e-9df8-4f58-91a0-eff5a467f988" }
    ]
  },
  {
    id: "coc-lamotrigine",
    sets: [["coc"], ["lamotrigine"]],
    severity: "monitor",
    title: "Lamotrigin giảm tác dụng, dễ co giật",
    detail: "Thuốc tránh thai chứa estrogen làm giảm nồng độ Lamotrigin; tuần nghỉ thuốc nồng độ lại tăng.",
    action: "Báo bác sĩ thần kinh trước khi bắt đầu hoặc ngừng thuốc tránh thai.",
    sources: [
      { name: "Nhãn FDA: Lamotrigine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=003663e5-c0c7-4fc1-a64d-313f2a5b10d2" }
    ]
  },
  {
    id: "isoniazid-alcohol",
    sets: [["isoniazid", "rifampicin", "pyrazinamide"], ["alcohol"]],
    severity: "avoid",
    title: "Viêm gan do thuốc",
    detail: "Thuốc lao đã có hại cho gan; rượu bia làm tăng nguy cơ.",
    action: "Không uống rượu bia trong suốt đợt điều trị lao. Đi khám nếu vàng da, nước tiểu sẫm, chán ăn.",
    sources: [
      { name: "Nhãn FDA: Isoniazid", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=03bf3bd5-64f9-4491-89fd-96c5c10d0129" }
    ]
  },
  {
    id: "isoniazid-epilepsy",
    sets: [["isoniazid"], ["carbamazepine", "phenytoin", "valproate"]],
    severity: "monitor",
    title: "Thuốc động kinh tích lũy",
    detail: "Biểu hiện: chóng mặt, nhìn đôi, đi loạng choạng.",
    action: "Báo cả hai bác sĩ. Có thể cần đo nồng độ thuốc động kinh.",
    sources: [
      { name: "Nhãn FDA: Isoniazid", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=03bf3bd5-64f9-4491-89fd-96c5c10d0129" }
    ]
  },
  {
    id: "paracetamol-liver",
    sets: [["paracetamol"], ["isoniazid", "carbamazepine", "phenytoin", "phenobarbital"]],
    severity: "monitor",
    title: "Dễ hại gan hơn",
    detail: "Thuốc này có thể làm Paracetamol tạo nhiều chất độc cho gan.",
    action: "Dùng liều thấp nhất, không uống liên tục nhiều ngày.",
    sources: [
      { name: "Nhãn FDA: Isoniazid", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=03bf3bd5-64f9-4491-89fd-96c5c10d0129" },
      { name: "Nhãn FDA: Carbamazepine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=047bc284-060a-4db9-bf37-75d10f95a0a6" }
    ]
  },
  {
    id: "paracetamol-alcohol",
    sets: [["paracetamol"], ["alcohol"]],
    severity: "avoid",
    title: "Hại gan nặng",
    detail: "Uống rượu bia thường xuyên làm gan dễ tổn thương với Paracetamol. Nhiều thuốc cảm cũng chứa Paracetamol.",
    action: "Không uống rượu bia khi dùng thuốc. Người uống rượu hằng ngày phải hỏi bác sĩ về liều.",
    sources: [
      { name: "Nhãn FDA: Acetaminophen", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0005aafa-08f8-4990-a54d-cc097195708f" }
    ]
  },
  {
    id: "methotrexate-tox",
    sets: [["methotrexate"], ["#nsaid", "cotrimoxazole", "#ppi", "#penicillin"]],
    severity: "avoid",
    title: "Ngộ độc Methotrexat",
    detail: "Thuốc này làm Methotrexat thải trừ chậm. Biểu hiện: loét miệng, sốt, chảy máu, mệt lả.",
    action: "Phải hỏi bác sĩ kê Methotrexat trước khi dùng. Đi khám ngay nếu loét miệng hoặc sốt.",
    sources: [
      { name: "Nhãn FDA: Methotrexate", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=04a95db9-a124-4b97-bd71-1c37a6b3b0c8" },
      { name: "Nhãn FDA: Sulfamethoxazole and trimethoprim", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=079c828c-148f-45b9-966e-d8906043b2a2" }
    ]
  },
  {
    id: "methotrexate-alcohol",
    sets: [["methotrexate"], ["alcohol"]],
    severity: "avoid",
    title: "Hại gan nặng",
    detail: "Cả hai cùng gây tổn thương gan.",
    action: "Không uống rượu bia trong thời gian dùng thuốc.",
    sources: [
      { name: "Nhãn FDA: Methotrexate", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=04a95db9-a124-4b97-bd71-1c37a6b3b0c8" }
    ]
  },
  {
    id: "azathioprine-urate",
    sets: [["azathioprine"], ["#urate"]],
    severity: "avoid",
    title: "Suy tủy, giảm bạch cầu nặng",
    detail: "Thuốc gout này ngăn phân hủy Azathioprin và Mercaptopurin. Với Febuxostat là chống chỉ định.",
    action: "Không dùng chung nếu chưa có bác sĩ chỉnh liều. Đi khám ngay nếu sốt, loét miệng, bầm tím.",
    sources: [
      { name: "Nhãn FDA: Allopurinol", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=005048dd-844f-468c-bf56-1a09727e3477" },
      { name: "Nhãn FDA: Febuxostat", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=04f80eb2-8171-4e18-93e4-514440e84b75" }
    ]
  },
  {
    id: "allopurinol-amoxicillin",
    sets: [["allopurinol"], ["#penicillin"]],
    severity: "monitor",
    title: "Dễ nổi ban da",
    detail: "Tỷ lệ phát ban cao hơn khi dùng chung.",
    action: "Ngừng thuốc và đi khám nếu nổi ban, nhất là kèm sốt hoặc loét miệng.",
    sources: [
      { name: "Nhãn FDA: Amoxicillin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00fbd46e-05fd-4f8a-9f59-a7a4d01c8e54" }
    ]
  },
  {
    id: "calcineurin-inhibitor",
    sets: [["#calcineurin"], ["#strong3a4", "erythromycin", "fluconazole", "#nondhp"]],
    severity: "avoid",
    title: "Thuốc chống thải ghép tích lũy, hại thận",
    detail: "Thuốc này làm nồng độ thuốc chống thải ghép tăng mạnh.",
    action: "Phải gọi bác sĩ ghép tạng trước khi dùng để đổi thuốc hoặc đo nồng độ.",
    sources: [
      { name: "Nhãn FDA: Tacrolimus", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=08cf2861-2483-405d-a872-a88a5c235f9a" },
      { name: "Nhãn FDA: Cyclosporine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1952d4c7-a40e-4924-b669-c41400774cb9" }
    ]
  },
  {
    id: "calcineurin-inducer",
    sets: [["#calcineurin"], ["#inducer"]],
    severity: "avoid",
    title: "Mất tác dụng chống thải ghép",
    detail: "Thuốc này làm nồng độ thuốc chống thải ghép giảm mạnh.",
    action: "Không tự dùng chung, kể cả thảo dược cỏ ban âu.",
    sources: [
      { name: "Nhãn FDA: Tacrolimus", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=08cf2861-2483-405d-a872-a88a5c235f9a" },
      { name: "Nhãn FDA: Cyclosporine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1952d4c7-a40e-4924-b669-c41400774cb9" }
    ]
  },
  {
    id: "calcineurin-nsaid",
    sets: [["#calcineurin"], ["#nsaid"]],
    severity: "avoid",
    title: "Hại thận",
    detail: "Cả hai cùng làm giảm chức năng thận.",
    action: "Không tự mua thuốc giảm đau kháng viêm. Ưu tiên Paracetamol.",
    sources: [
      { name: "Nhãn FDA: Cyclosporine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1952d4c7-a40e-4924-b669-c41400774cb9" },
      { name: "Nhãn FDA: Naproxen", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=000155a8-709c-44e5-a75f-cd890f3a7caf" }
    ]
  },
  {
    id: "calcineurin-cotrim",
    sets: [["#calcineurin"], ["cotrimoxazole"]],
    severity: "monitor",
    title: "Hại thận, tăng kali máu",
    detail: "Hai thuốc cùng có thể ảnh hưởng thận. Bác sĩ ghép tạng đôi khi kê chung có chủ đích.",
    action: "Chỉ dùng khi bác sĩ ghép tạng biết. Thử chức năng thận và kali theo hẹn.",
    sources: [
      { name: "Nhãn FDA: Sulfamethoxazole and trimethoprim", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=079c828c-148f-45b9-966e-d8906043b2a2" }
    ]
  },
  {
    id: "carbamazepine-inhibitor",
    sets: [["carbamazepine"], ["#strong3a4", "erythromycin", "fluconazole", "#nondhp"]],
    severity: "avoid",
    title: "Ngộ độc Carbamazepin",
    detail: "Biểu hiện: chóng mặt nặng, nhìn đôi, đi loạng choạng, nôn.",
    action: "Báo bác sĩ để đổi thuốc hoặc đo nồng độ Carbamazepin.",
    sources: [
      { name: "Nhãn FDA: Carbamazepine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=047bc284-060a-4db9-bf37-75d10f95a0a6" }
    ]
  },
  {
    id: "phenytoin-inhibitor",
    sets: [["phenytoin"], ["fluconazole", "amiodarone"]],
    severity: "monitor",
    title: "Phenytoin tích lũy",
    detail: "Biểu hiện: rung giật mắt, đi loạng choạng, lơ mơ.",
    action: "Báo bác sĩ để đo nồng độ Phenytoin.",
    sources: [
      { name: "Nhãn FDA: Phenytoin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=035a8d4e-2063-4240-83cb-d7eebcabe301" }
    ]
  },
  {
    id: "valproate-lamotrigine",
    sets: [["valproate"], ["lamotrigine"]],
    severity: "monitor",
    title: "Lamotrigin tăng gấp đôi, phát ban nặng",
    detail: "Dùng chung phải bắt đầu Lamotrigin liều rất thấp và tăng chậm.",
    action: "Tuân thủ đúng lịch tăng liều. Ngừng và đi cấp cứu nếu nổi ban kèm sốt hoặc loét miệng.",
    sources: [
      { name: "Nhãn FDA: Lamotrigine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=003663e5-c0c7-4fc1-a64d-313f2a5b10d2" }
    ]
  },
  {
    id: "tdf-nsaid",
    sets: [["tenofovir-df"], ["#nsaid"]],
    severity: "monitor",
    title: "Hại thận",
    detail: "Dùng liều cao hoặc nhiều thuốc giảm đau kháng viêm cùng Tenofovir có thể gây suy thận cấp.",
    action: "Ưu tiên Paracetamol. Hỏi bác sĩ gan mật trước khi dùng.",
    sources: [
      { name: "Nhãn FDA: Tenofovir disoproxil fumarate", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=08a30772-02fc-4f63-e063-6394a90afd43" }
    ]
  },
  {
    id: "amiodarone-sofosbuvir",
    sets: [["amiodarone"], ["sofosbuvir"]],
    severity: "avoid",
    title: "Tim đập rất chậm, ngừng tim",
    detail: "Đã có báo cáo nhịp chậm nguy hiểm khi điều trị viêm gan C cùng Amiodaron.",
    action: "Không dùng chung nếu còn lựa chọn khác. Gọi 115 nếu choáng, ngất.",
    sources: [
      { name: "Nhãn FDA: Sofosbuvir", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=80beab2c-396e-4a37-a4dc-40fdb62859cf" }
    ]
  },
  {
    id: "sofosbuvir-inducer",
    sets: [["sofosbuvir"], ["#inducer"]],
    severity: "avoid",
    title: "Thuốc viêm gan C mất tác dụng",
    detail: "Thuốc này làm nồng độ Sofosbuvir giảm, có thể thất bại điều trị.",
    action: "Không dùng chung. Báo bác sĩ gan mật trước khi bắt đầu hoặc đổi thuốc.",
    sources: [
      { name: "Nhãn FDA: Sofosbuvir", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=80beab2c-396e-4a37-a4dc-40fdb62859cf" }
    ]
  },
  {
    id: "ics-3a4",
    sets: [["#ics"], ["#strong3a4"]],
    severity: "avoid",
    title: "Corticoid tích lũy, suy tuyến thượng thận",
    detail: "Thuốc này làm corticoid dạng hít hoặc xịt mũi hấp thu nhiều vào máu.",
    action: "Hỏi bác sĩ thuốc thay thế. Không tự ngừng thuốc hen.",
    sources: [
      { name: "Nhãn FDA: Fluticasone propionate", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=038e6c40-9421-40ef-874b-8f4d7110a74a" },
      { name: "Nhãn FDA: Budesonide", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=10336e42-0e9d-45c4-80bc-5149d5ec9e1c" }
    ]
  },
  {
    id: "quetiapine-3a4",
    sets: [["quetiapine"], ["#strong3a4"]],
    severity: "avoid",
    title: "Quetiapin tích lũy, ngủ sâu, tụt huyết áp",
    detail: "Bác sĩ phải giảm liều Quetiapin rất nhiều nếu buộc phải dùng.",
    action: "Báo bác sĩ tâm thần trước khi uống.",
    sources: [
      { name: "Nhãn FDA: Quetiapine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01261008-5f42-4844-8a65-d4545a67a309" }
    ]
  },
  {
    id: "salmeterol-3a4",
    sets: [["salmeterol"], ["#strong3a4"]],
    severity: "avoid",
    title: "Tim nhanh, loạn nhịp",
    detail: "Thuốc này làm Salmeterol tích lũy.",
    action: "Hỏi bác sĩ thuốc thay thế. Không tự ngừng thuốc hen.",
    sources: [
      { name: "Nhãn FDA: Fluticasone propionate and salmeterol", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=038db4da-1448-4603-a34d-2efd9059811b" }
    ]
  },
  {
    id: "beta2-betablocker",
    sets: [["#beta2"], ["#betablocker"]],
    severity: "avoid",
    title: "Co thắt phế quản, thuốc cắt cơn kém tác dụng",
    detail: "Thuốc chẹn beta, nhất là Propranolol và Carvedilol, cản tác dụng của thuốc giãn phế quản.",
    action: "Người bị hen phải báo bác sĩ tim mạch. Không tự ngừng thuốc chẹn beta đột ngột.",
    sources: [
      { name: "Nhãn FDA: Albuterol", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=04c8a345-0a0d-5a01-e063-6294a90a40d2" }
    ]
  },
  {
    id: "levo-cation",
    sets: [["levothyroxine"], ["#cation", "n:calcium", "n:iron", "n:magnesium", "n:zinc"]],
    severity: "spacing",
    title: "Levothyroxin kém hấp thu",
    detail: "Khoáng chất và thuốc kháng acid giữ hormone lại trong ruột.",
    action: "Uống cách nhau ít nhất 4 giờ.",
    sources: [
      { name: "Nhãn FDA: Levothyroxine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=008de8fd-150f-4022-8ccb-c8bfa94875c7" }
    ]
  },
  {
    id: "levo-ppi",
    sets: [["levothyroxine"], ["#ppi"]],
    severity: "monitor",
    title: "Levothyroxin có thể kém hấp thu",
    detail: "Dạ dày ít acid làm thuốc tuyến giáp hấp thu kém hơn.",
    action: "Thử lại TSH sau khi bắt đầu hoặc ngừng thuốc dạ dày.",
    sources: [
      { name: "Nhãn FDA: Levothyroxine", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=008de8fd-150f-4022-8ccb-c8bfa94875c7" }
    ]
  },
  {
    id: "bisphos-cation",
    sets: [["#bisphosphonate"], ["#cation", "n:calcium", "n:iron", "n:magnesium", "n:zinc"]],
    severity: "spacing",
    title: "Thuốc loãng xương không hấp thu được",
    detail: "Khoáng chất, thuốc kháng acid và cả thức ăn đều cản hấp thu.",
    action: "Uống thuốc loãng xương trước với nước lọc lúc đói, chờ ít nhất 30–60 phút rồi mới uống thứ khác.",
    sources: [
      { name: "Nhãn FDA: Alendronate", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=09765234-01bc-40f7-b9bb-c167056f3909" }
    ]
  },
  {
    id: "bisphos-nsaid",
    sets: [["#bisphosphonate"], ["#nsaid"]],
    severity: "monitor",
    title: "Kích ứng, loét thực quản và dạ dày",
    detail: "Cả hai cùng kích ứng đường tiêu hóa trên.",
    action: "Ưu tiên Paracetamol. Ngừng thuốc và đi khám nếu nuốt đau, đau sau xương ức.",
    sources: [
      { name: "Nhãn FDA: Alendronate", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=09765234-01bc-40f7-b9bb-c167056f3909" }
    ]
  },
  {
    id: "ppi-azole",
    sets: [["#ppi", "antacid"], ["ketoconazole", "itraconazole"]],
    severity: "monitor",
    title: "Thuốc kháng nấm kém hấp thu",
    detail: "Hai thuốc này cần acid dạ dày để hấp thu.",
    action: "Hỏi bác sĩ cách uống hoặc đổi thuốc.",
    sources: [
      { name: "Nhãn FDA: Itraconazole", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=23126370-8d6a-4027-bd8f-860e2776ba3a" }
    ]
  },
  {
    id: "adsorbent-any",
    sets: [["#adsorbent"], ["*"]],
    severity: "spacing",
    title: "Giảm hấp thu mọi thuốc uống cùng lúc",
    detail: "Smecta và than hoạt giữ thuốc khác lại trong ruột.",
    action: "Uống các thuốc khác cách Smecta hoặc than hoạt ít nhất 2 giờ.",
    sources: [
      { name: "ANSM: Tóm tắt đặc tính sản phẩm Smecta", url: "https://agence-prd.ansm.sante.fr/php/ecodex/rcp/R0426315.htm" }
    ]
  },
  {
    id: "antithyroid-other",
    sets: [["methimazole"], ["#betablocker", "digoxin", "theophylline"]],
    severity: "monitor",
    title: "Cần chỉnh liều khi tuyến giáp ổn định",
    detail: "Khi cường giáp được kiểm soát, các thuốc này thải trừ chậm lại nên có thể dư liều.",
    action: "Đo mạch, huyết áp. Hỏi bác sĩ về giảm liều.",
    sources: [
      { name: "Nhãn FDA: Methimazole", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=05a8fed7-f805-4c59-8840-630174b6d130" }
    ]
  },
  {
    id: "tea-spacing",
    sets: [["tea-coffee"], ["levothyroxine", "n:iron", "#bisphosphonate"]],
    severity: "spacing",
    title: "Trà, cà phê làm giảm hấp thu",
    detail: "Trà và cà phê cản hấp thu các thuốc này.",
    action: "Uống thuốc với nước lọc. Levothyroxin và thuốc loãng xương: chờ ít nhất 30–60 phút. Sắt: cách ít nhất 1–2 giờ.",
    sources: [
      { name: "Nhãn FDA: Alendronate", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=09765234-01bc-40f7-b9bb-c167056f3909" },
      { name: "Nghiên cứu trà và hấp thu sắt (PubMed)", url: "https://pubmed.ncbi.nlm.nih.gov/29046302/" },
      { name: "VA: Levothyroxine and Diet", url: "https://www.nutrition.va.gov/docs/UpdatedPatientEd/LevothyroxineandDietAug2023.pdf" }
    ]
  },
  {
    id: "caffeine-1a2",
    sets: [["#caffeine"], ["ciprofloxacin", "theophylline", "fluvoxamine"]],
    severity: "monitor",
    title: "Hồi hộp, run, mất ngủ",
    detail: "Caffeine đào thải chậm hơn hoặc cộng thêm tác dụng kích thích.",
    action: "Giảm trà, cà phê, nước tăng lực trong thời gian dùng thuốc.",
    sources: [
      { name: "Nhãn FDA: Ciprofloxacin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=05b2836d-cd3d-4d7f-970c-66ec2d788667" }
    ]
  },
  {
    id: "herbal-steroid",
    sets: [["herbal-unknown"], ["#corticosteroid", "#nsaid", "#antidiabetic", "#calcineurin", "methotrexate"]],
    severity: "avoid",
    title: "Không biết trong thuốc có gì",
    detail: "Một số thuốc gia truyền bị trộn corticoid, thuốc giảm đau hoặc phenformin (thuốc tiểu đường đã bị cấm), dễ gây ngộ độc và quá liều.",
    action: "Ngừng dùng và mang theo thuốc khi đi khám.",
    sources: [
      { name: "FDA: Curcuflex chứa thuốc ẩn", url: "https://www.fda.gov/drugs/medication-health-fraud-notifications/curcuflex-may-be-harmful-due-hidden-drug-ingredients" },
      { name: "Báo Nhân Dân: Thuốc nam trộn thuốc tiểu đường bị cấm", url: "https://nhandan.vn/ocop/ngo-doc-thuoc-nam-tron-thuoc-chua-dai-thao-duong-da-bi-cam-su-dung-post737685.html" }
    ]
  }
];
