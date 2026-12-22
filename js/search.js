// [FIX] Chuẩn hóa an toàn mọi trường mảng/chuỗi để tránh TypeError khi gặp dữ liệu đơn chuỗi
function toSearchChunk(val) {
  if (Array.isArray(val)) return val.join(" ");
  return val == null ? "" : String(val);
}

// Từ điển từ đồng nghĩa y khoa phổ biến tại Việt Nam
const VN_SYNONYM_GROUPS = [
  ["mo mau", "roi loan lipid", "cholesterol", "triglyceride", "ldl", "apob", "lpa", "lipoprotein a", "non hdl", "mo mau mo rong"],
  ["tieu duong", "dai thao duong", "duong huyet", "hba1c", "glucose"],
  ["cao huyet ap", "huyet ap cao", "tang huyet ap"],
  ["sxh", "sot xuat huyet", "dengue", "ns1"],
  ["dau bao tu", "dau da day", "viem loet da day", "hp", "h. pylori", "trao nguoc", "gerd", "o nong", "ung thu da day"],
  ["gut", "gout", "acid uric", "axit uric"],
  ["acid folic", "axit folic", "vitamin b9", "folate"],
  ["tai bien", "dot quy", "be-fast", "befast"],
  ["suy than", "benh than man", "egfr", "creatinine", "uacr"],
  ["tcm", "tay chan mieng"],
  ["gan nhiem mo", "masld", "men gan", "ast", "alt", "ggt"],
  ["mat ngu", "kho ngu", "giac ngu", "melatonin"],
  ["cam cum", "cum mua", "sot sieu vi"],
  ["tien dinh", "roi loan tien dinh", "chong mat", "bppv", "epley"],
  ["dau nua dau", "migraine"],
  ["viem gan b", "hbv", "hbsag", "anti hbs", "anti hbc", "tenofovir", "entecavir"],
  ["viem gan c", "hcv", "anti hcv"],
  ["loang xuong", "dexa", "canxi", "vitamin d", "25 oh d", "vitamin d 25 oh"],
  ["thieu mau", "sat", "ferritin", "b12", "mcv", "thalassemia", "tan mau bam sinh"],
  ["soi than", "soi tiet nieu"],
  ["soi mat", "soi tui mat", "polyp tui mat"],
  ["tuyen giap", "suy giap", "cuong giap", "tsh", "ft4", "anti tpo", "hashimoto", "basedow"],
  ["viem khop", "thoai hoa khop", "dau khop", "viem khop dang thap", "thap khop"],
  ["dau vai gay", "co vai gay", "thoai hoa cot song co", "dau co"],
  ["hen suyen", "hen phe quan", "copd"],
  ["viem phoi", "viem phoi cong dong", "cap", "phe cau"],
  ["di ung", "me day", "phan ve", "soc phan ve"],
  ["benh tri", "bui tri", "tao bon", "tao bon man"],
  ["bong", "phong", "so cuu bong"],
  ["u xo tu cung", "nhan xo tu cung", "rong kinh", "cuong kinh"],
  ["tieu buot", "tieu rat", "nhiem trung tieu", "uti", "viem duong tiet nieu"],
  ["khi hu", "huyet trang", "viem am dao", "nam vung kin", "metronidazole"],
  ["hac lao", "lang ben", "nam da", "nam ben", "nam chan"],
  ["zona", "gioi leo", "herpes zoster", "shingrix"],
  ["lao phoi", "thuoc lao", "rifampicin", "isoniazid"],
  ["thuoc dong y", "thuoc nam", "thuoc bac", "thuoc gia truyen", "thao duoc", "cam thao"],
  ["buoi", "nuoc ep buoi", "buoi chum", "buoi ta", "grapefruit"],
  ["tra xanh", "che xanh", "tra dac", "egcg", "tanin", "ca phe"],
  ["bach qua", "ginkgo", "hoat huyet duong nao"],
  ["men gao do", "monacolin", "red yeast rice"],
  ["yen sao", "to yen"],
  ["bo mat", "lutein", "zeaxanthin", "diem vang"],
  ["dien giat", "giat dien"],
  ["chay mau cam", "chay mau mui"],
  ["bong gan", "trat khop", "gay xuong"],
  ["hoa chat ban vao mat", "di vat mat", "bong mat"],
  ["kien ba khoang", "ong dot", "sua bien", "sua dot"],
  ["tiem chung", "tcmr", "vac xin", "vaccine", "lich tiem chung"],
  ["nhoi mau co tim", "dau that nguc", "mach vanh", "thieu mau co tim", "stent"],
  ["thoat vi dia dem", "dau than kinh toa", "gai cot song", "dau lung lan xuong chan"],
  ["xo gan", "viem gan do ruou", "co truong", "ruou bia", "vang da"],
  ["viem phe quan", "ho co dom", "dom vang", "dom xanh", "ho keo dai"],
  ["ngo doc thuc pham", "viem da day ruot", "tieu chay cap", "dau bung di ngoai", "tao thao duoi"],
  ["dau bung kinh", "lac noi mac tu cung", "thong kinh", "nang so co la"],
  ["thoai hoa hoang diem", "amd", "nhin meo hinh", "luoi amsler", "mo mat trung tam"],
  ["ngat xiu", "tut huyet ap", "tut huyet ap tu the", "cao gio"],
  ["dong kinh", "co giat", "kinh phong", "can luoi"],
  ["uong nham hoa chat", "ngo doc thuoc tru sau", "nuoc javel", "tay rua", "qua lieu thuoc"],
  ["chan thuong dau", "te nga", "dap dau", "chan thuong so nao", "tu mau nao"],
  ["nattokinase", "tan cuc mau dong", "dau nanh len men", "natto"],
  ["atiso", "ca gai leo", "mat gan", "giai doc gan", "bo gan"],
  ["sua non", "colostrum", "tang de khang"],
  ["mam dau nanh", "isoflavone", "boc hoa", "tien man kinh", "noi tiet to nu"],
  ["insulin", "tiem insulin", "ha duong huyet", "tut duong huyet"],
  ["thuoc ngu", "an than", "seduxen", "rotunda", "benzodiazepine", "lyrica", "gabapentin"],
  ["dien giai do", "natri", "kali", "ha kali", "tang kali", "ha natri"],
  ["psa", "tuyen tien liet", "phi dai tien liet tuyen"],
  ["afp", "ung thu gan", "hcc"],
  ["hbv dna", "tai luong virus", "dinh luong virus viem gan b"],
  ["ft3", "ft4", "tsh", "cuong giap", "basedow"],
  ["rf", "anti ccp", "viem khop dang thap"],
  ["can thi","tat khuc xa","mat mo hoc duong","deo kinh","nhin xa mo","myopia","nhuoc thi"],
  ["coi xuong","thieu vitamin d tre em","cham moc rang","rung toc vanh khan","rickets","chan vong kieng"],
  ["tu ky","cham noi","roi loan pho tu ky","m-chat","asd","khong giao tiep mat","thoai lui ngon ngu"],
  ["ho ong ong","viem thanh khi phe quan","tho rit","khan tieng tre em","croup"],
  ["nghen nang","om nghen","non nghen thai ky","hyperemesis","puqe","non nhieu khi bau"],
  ["tac tia sua","viem tuyen vu","cuong sua","ap xe vu","mastitis","thong tac tia sua"],
  ["tuyen giap thai ky","suy giap bau","cuong giap bau","basedow thai ky","ptu","khang giap thai ky"],
  ["suy giam khoi co","mat co","hoi chung de vo","te nga nguoi gia","sarcopenia","frailty","yeu co"],
  ["da thuoc","uong nhieu thuoc","khu ke don","polypharmacy","beers","trung hoat chat"],
  ["parkinson","run tay chan","cham van dong","cung do nguoi gia","levodopa"],
  ["uong ruou uong thuoc","bia ruou tuong tac","say thuoc","disulfiram","ruou bia paracetamol"],
  ["khang giap", "methimazole", "carbimazole", "thyrozol", "ptu"],
  ["carbamazepine", "valproate", "phenytoin", "tegretol", "depakine", "thuoc dong kinh"],
  ["an man","nuoc mam","bot canh","hat nem","giam muoi","che do an dash","natri"],
  ["chi so duong huyet","tai duong huyet","dia an dai thao duong","com trang","gao lut","gi thap"],
  ["che do an suy than","an dam suy than","photpho vo co","muoi kali","kcl","luoc rau bo nuoc"],
  ["purin","gout an gi","noi tang","nuoc ham xuong","hai san vo cung","fructose"],
  ["oxalat","soi than an gi","cai bo xoi","rau den","canxi thuc pham"],
  ["vitamin k warfarin","rau xanh chong dong","buoi statin","thuc pham viet nam"]
];

// Hư từ tiếng Việt không mang nghĩa y khoa cốt lõi (không lược bỏ: dau, an, uong, thuoc, sot, ho, cao, thap, gan, tim, mat, da, co)
const VN_SEARCH_STOPWORDS = new Set([
  "bi", "la", "gi", "nen", "cach", "chua", "tri", "tai", "nha", "khi",
  "khong", "hay", "va", "hoac", "cua", "cho", "nguoi", "ve", "lam", "sao",
  "bao", "nhieu", "nhu", "the", "nao", "duoc", "voi", "trong", "ngoai",
  "de", "tu", "den", "sau", "truoc", "thuong", "can", "phai", "muon",
  "xem", "tra", "cuu", "mot", "nhung", "cac", "nay", "kia", "rat", "qua"
]);

const SEARCH_EMPTY_SUGGESTIONS = [
  "mỡ máu",
  "tiểu đường",
  "đau dạ dày",
  "sốt xuất huyết",
  "men gan",
  "gout"
];

// =========================================================================
// HỖ TRỢ KHẨN CẤP KHI NGƯỜI DÙNG TÌM VỀ Ý ĐỊNH TỰ LÀM HẠI
// =========================================================================
// Trước mỗi lần phát hành: gọi thử hoặc xem trang chính thức để xác nhận lại số và giờ trực.
const SUPPORT_HOTLINES = [
  { tel: "115", label: "Cấp cứu 115", note: "24/24, toàn quốc" },
  { tel: "111", label: "Tổng đài Quốc gia Bảo vệ Trẻ em 111", note: "24/24, miễn phí, cho trẻ em và người chăm sóc trẻ" },
  { tel: "0963061414", label: "Đường dây nóng Ngày Mai 096\u00a0306\u00a01414", note: "Hỗ trợ khủng hoảng tâm lý, trầm cảm. 13:00–20:30, thứ Tư đến Chủ nhật (giờ trực có thể thay đổi)" }
];

const CRISIS_RELATED_DISEASE_IDS = ["depression", "postpartum-depression"];

// kind "clear": chỉ hiện thẻ hỗ trợ. kind "soft": hay dùng như cách nói quá ("đau bụng muốn chết")
// nên khi có thêm từ khác vẫn hiện kết quả tìm kiếm bên dưới thẻ.
// exact: chỉ khớp khi gõ đủ dấu, vì bản không dấu trùng từ thường gặp ("tu van" = tư vấn, "tu hai" = tu hài).
const CRISIS_PATTERNS = [
  { text: "tự tử" }, { text: "tự sát" }, { text: "tự kết liễu" }, { text: "kết liễu đời" },
  { text: "kết thúc cuộc đời" }, { text: "kết thúc cuộc sống" }, { text: "tự làm hại" }, { text: "tự làm đau" },
  { text: "tự gây thương tích" }, { text: "cắt cổ tay" }, { text: "nhảy lầu" },
  { text: "không muốn sống" }, { text: "không còn muốn sống" }, { text: "chẳng muốn sống" }, { text: "hết muốn sống" },
  { text: "không thiết sống" }, { text: "chán sống" },
  { text: "suicide" }, { text: "suicidal" }, { text: "self harm" }, { text: "kill myself" },
  { text: "tự vẫn", exact: true }, { text: "tự hại", exact: true }, { text: "rạch tay", exact: true }, { text: "treo cổ", exact: true },
  { text: "muốn chết", kind: "soft" }
];

function splitQueryWords(str) {
  return String(str || "").toLowerCase().normalize("NFC").split(/[^\p{L}\p{N}]+/u).filter(Boolean);
}

// Mọi dấu có trong chữ đã gõ phải có trong chữ đích: "tu" khớp "tự", nhưng "từ" không khớp "tự"
function isCharTypedAs(typed, target) {
  if (typed === target) return true;
  if (normalizeText(typed) !== normalizeText(target)) return false;
  if (typed === "đ" && target !== "đ") return false;
  const targetMarks = target.normalize("NFD").slice(1);
  return Array.from(typed.normalize("NFD").slice(1)).every(mark => targetMarks.includes(mark));
}

// Từ gõ thiếu dấu vẫn khớp ("tu tu", "tự tu"), nhưng gõ dấu khác thì không ("từ từ" khác "tự tử")
function isWordTypedAs(typed, target, exact) {
  if (typed === target) return true;
  if (exact || typed.length !== target.length) return false;
  for (let i = 0; i < target.length; i++) {
    if (!isCharTypedAs(typed[i], target[i])) return false;
  }
  return true;
}

// Trả về "" | "card" (chỉ thẻ hỗ trợ) | "card-with-results"
function detectCrisisQuery(rawQuery) {
  const words = splitQueryWords(rawQuery);
  let found = "";
  CRISIS_PATTERNS.forEach(pattern => {
    const target = splitQueryWords(pattern.text);
    for (let i = 0; i + target.length <= words.length; i++) {
      if (!target.every((w, j) => isWordTypedAs(words[i + j], w, pattern.exact))) continue;
      const withResults = pattern.kind === "soft" && words.length > target.length;
      if (!withResults) found = "card";
      else if (!found) found = "card-with-results";
    }
  });
  return found;
}

function renderSupportHotlines(opts) {
  const list = opts && opts.include115 === false ? SUPPORT_HOTLINES.filter(h => h.tel !== "115") : SUPPORT_HOTLINES;
  return `
    <div class="hotline-list">
      ${list.map(h => `
        <a href="tel:${escapeHtml(h.tel)}" class="hotline-link">
          <strong>${escapeHtml(h.label)}</strong>
          <span>${escapeHtml(h.note)}</span>
        </a>
      `).join("")}
    </div>
  `;
}

function renderCrisisCard() {
  return `
    <div class="crisis-card" role="region" aria-label="Hỗ trợ khi có ý định tự làm hại bản thân">
      <h2 class="crisis-title">Bạn không phải một mình chịu đựng</h2>
      <p class="detail-p">Nếu bạn hoặc người bên cạnh đang có ý định tự làm hại bản thân, hãy gọi <strong>115</strong> hoặc đến phòng cấp cứu gần nhất ngay bây giờ. Nếu đã uống thuốc hoặc hóa chất, hãy đi cấp cứu ngay, kể cả khi thấy vẫn ổn.</p>
      <p class="detail-p">Hãy ở cạnh một người bạn tin tưởng và nói cho họ biết bạn đang thấy thế nào.</p>
      ${renderSupportHotlines()}
    </div>
  `;
}

function renderCrisisResults() {
  const related = CRISIS_RELATED_DISEASE_IDS.map(findDisease).filter(Boolean);
  const poisoning = findTip("first-aid-chemical-poisoning");
  return `
    ${renderCrisisCard()}
    <div class="section-header"><h3 class="section-title" style="font-size:calc(15px * var(--text-scale));">Thông tin liên quan</h3></div>
    <div class="ios-group">
      ${related.map(renderDiseaseRow).join("")}
      ${poisoning ? renderTipRow(poisoning) : ""}
    </div>
  `;
}

let _searchIndex = null;
let _searchVocab = null;

function cleanSearchText(str) {
  return normalizeText(str).replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
}

function hasPhraseInHay(hay, phrase) {
  if (!hay || !phrase) return false;
  if (phrase.length <= 3) {
    return (` ${hay} `).includes(` ${phrase} `);
  }
  return hay.includes(phrase);
}

// Kiểu đặt dấu cũ và mới là một: "hoà" = "hòa", "thuý" = "thúy"
const TONE_ON_SECOND_VOWEL = { "à": "ò", "á": "ó", "ả": "ỏ", "ã": "õ", "ạ": "ọ", "è": "ò", "é": "ó", "ẻ": "ỏ", "ẽ": "õ", "ẹ": "ọ" };
const TONE_ON_Y = { "ỳ": "ù", "ý": "ú", "ỷ": "ủ", "ỹ": "ũ", "ỵ": "ụ" };
function unifyToneStyle(word) {
  return word
    .replace(/o([àáảãạ])$/, (m, v) => `${TONE_ON_SECOND_VOWEL[v]}a`)
    .replace(/o([èéẻẽẹ])$/, (m, v) => `${TONE_ON_SECOND_VOWEL[v]}e`)
    .replace(/u([ỳýỷỹỵ])$/, (m, v) => `${TONE_ON_Y[v]}y`);
}

// Tạo hai chuỗi dài bằng nhau: plain (không dấu, để tìm nhanh) và marked (giữ dấu, để đối chiếu đúng dấu)
function buildSearchHay(parts) {
  const plain = [];
  const marked = [];
  splitQueryWords(parts.join(" ")).forEach(raw => {
    const word = unifyToneStyle(raw);
    cleanSearchText(word).split(" ").filter(Boolean).forEach(piece => {
      plain.push(piece);
      marked.push(piece.length === word.length ? word : piece);
    });
  });
  return { plain: plain.join(" "), marked: marked.join(" ") };
}

// Khớp cụm từ trong một trường: 0 = không khớp, 1 = khớp khi bỏ dấu phần người dùng gõ thiếu, 2 = khớp đúng từng dấu.
// phrase.marked rỗng nghĩa là người dùng gõ hoàn toàn không dấu: khi đó không phân biệt dấu và luôn trả về 2.
function matchPhrase(hay, phrase) {
  if (!phrase.plain || !hasPhraseInHay(hay.plain, phrase.plain)) return 0;
  if (!phrase.marked) return 2;
  const wholeWord = phrase.plain.length <= 3;
  let best = 0;
  for (let at = hay.plain.indexOf(phrase.plain); at !== -1; at = hay.plain.indexOf(phrase.plain, at + 1)) {
    const end = at + phrase.plain.length;
    if (wholeWord && ((at > 0 && hay.plain[at - 1] !== " ") || (end < hay.plain.length && hay.plain[end] !== " "))) continue;
    const found = hay.marked.slice(at, end);
    if (found === phrase.marked) return 2;
    if (!best && Array.from(phrase.marked).every((ch, i) => isCharTypedAs(ch, found[i]))) best = 1;
  }
  return best;
}

function toSearchPhrase(marked, useMarks) {
  return { plain: cleanSearchText(marked), marked: useMarks ? marked : "" };
}

// key: thông tin nhận diện chính (triệu chứng, công dụng); flags: cảnh báo & biến chứng, điểm thấp hơn
// để "khó thở" ưu tiên hen, COPD, suy tim hơn các bệnh chỉ nhắc khó thở như một dấu hiệu nguy hiểm
function buildSearchEntry(item, titleParts, keyParts, bodyParts, flagParts) {
  return {
    item,
    title: buildSearchHay(titleParts),
    key: buildSearchHay(keyParts),
    flags: buildSearchHay(flagParts || []),
    body: buildSearchHay(bodyParts)
  };
}

function buildSearchIndex() {
  _searchIndex = {
    diseases: DISEASES.map(d => buildSearchEntry(
      d,
      [d.name, d.enName, d.icd],
      [toSearchChunk(d.symptoms), d.system],
      [
        toSearchChunk(d.pathogenesis),
        toSearchChunk(d.management),
        toSearchChunk(d.diagnostics),
        (Array.isArray(d.myths) ? d.myths : []).map(m => `${m.myth || ""} ${m.fact || m.truth || ""}`).join(" "),
        toSearchChunk(d.doctorQuestions),
        toSearchChunk(d.homeMonitoring)
      ],
      [toSearchChunk(d.redFlags)]
    )),
    nutrients: NUTRIENTS.map(n => buildSearchEntry(
      n,
      [n.name, n.enName],
      [n.tier, toSearchChunk(n.goals), toSearchChunk(n.deficiency)],
      [
        toSearchChunk(n.role),
        toSearchChunk(n.interactions),
        toSearchChunk(n.absorption),
        (Array.isArray(n.foods) ? n.foods : []).map(f => f.name || "").join(" ")
      ]
    )),
    tips: TIPS.map(t => buildSearchEntry(
      t,
      [t.title],
      [t.pillar, toSearchChunk(t.emergencyRule), toSearchChunk(t.neverDo)],
      [t.action, t.mechanism, toSearchChunk(t.cautions)]
    )),
    drugs: DRUG_INTERACTIONS.map(dr => buildSearchEntry(
      dr,
      [dr.name, dr.examples],
      [dr.category, dr.severity, toSearchChunk(dr.avoidList)],
      [dr.summary, dr.spacingRule, dr.depletionRisk]
    )),
    labs: (typeof LAB_TESTS !== "undefined" ? LAB_TESTS : []).map(l => buildSearchEntry(
      l,
      [l.shortName, l.name],
      [l.group, l.highMeaning, l.lowMeaning, l.urgentThreshold],
      [l.refRange, l.prepMistakes, l.sources]
    )),
    foods: (typeof VN_CLINICAL_FOODS !== "undefined" ? VN_CLINICAL_FOODS : []).map(f => buildSearchEntry(
      f,
      [f.name, toSearchChunk(f.aliases)],
      [f.group, f.servingLabel, f.portionNote],
      [f.practicalTip]
    ))
  };

  // Xây dựng từ vựng gọn nhẹ cho tìm kiếm mờ (fuzzy fallback khi gõ sai chính tả)
  const vocabMap = new Map();
  const addVocab = (raw, label) => {
    const clean = cleanSearchText(raw);
    if (!clean || clean.length < 4 || clean.length > 36) return;
    if (!vocabMap.has(clean)) vocabMap.set(clean, label || clean);
  };

  VN_SYNONYM_GROUPS.forEach(group => {
    group.forEach(alias => addVocab(alias, alias));
  });
  Object.keys(_searchIndex).forEach(cat => {
    _searchIndex[cat].forEach(entry => {
      const it = entry.item;
      const rawTitle = it.shortName || it.name || it.title || "";
      const mainTitle = String(rawTitle).split("(")[0].trim();
      addVocab(mainTitle, mainTitle);
      if (it.enName) addVocab(String(it.enName).split("(")[0].trim(), String(it.enName).split("(")[0].trim());
      // Thêm từng từ đơn ≥ 4 ký tự trong tiêu đề (ví dụ: cholesterol, metformin, warfarin, dengue)
      entry.title.plain.split(" ").forEach(w => {
        if (w.length >= 4 && !VN_SEARCH_STOPWORDS.has(w)) addVocab(w, w);
      });
    });
  });

  _searchVocab = Array.from(vocabMap.entries()).map(([norm, label]) => ({ norm, label }));
}

function tokenizeQuery(cleanQuery) {
  const rawWords = cleanQuery.split(" ").filter(Boolean);
  const bigrams = [];
  for (let i = 0; i < rawWords.length - 1; i++) {
    const bg = `${rawWords[i]} ${rawWords[i + 1]}`;
    if (!bigrams.includes(bg)) bigrams.push(bg);
  }
  const filtered = [];
  rawWords.forEach(w => {
    if (w.length >= 2 && !VN_SEARCH_STOPWORDS.has(w) && !filtered.includes(w)) {
      filtered.push(w);
    }
  });
  const tokens = filtered.length > 0 ? filtered : rawWords.filter(w => w.length >= 2);
  return { rawWords, tokens, bigrams };
}

function expandQueryWithSynonyms(rawQuery, ignoreMarks) {
  const typed = buildSearchHay([rawQuery]);
  const q = typed.plain;
  const useMarks = !ignoreMarks && typed.marked !== typed.plain;
  const markedWords = typed.marked.split(" ");
  const toPhrase = (plain, start, count) => ({ plain, marked: useMarks ? markedWords.slice(start, start + count).join(" ") : "" });
  const { rawWords, tokens, bigrams } = tokenizeQuery(q);
  const terms = q ? [q] : [];
  const expandedAliases = [];

  if (q.length >= 2) {
    VN_SYNONYM_GROUPS.forEach(group => {
      const hit = group.some(rawAlias => {
        const alias = cleanSearchText(rawAlias);
        if (!alias) return false;
        if (q === alias) return true;
        if (alias.length >= 3 && hasPhraseInHay(q, alias)) return true;
        if (q.length >= 4 && rawWords.length <= 3 && (alias.startsWith(`${q} `) || alias === q)) return true;
        return false;
      });
      if (hit) {
        group.forEach(rawAlias => {
          const alias = cleanSearchText(rawAlias);
          if (alias && !terms.includes(alias)) {
            terms.push(alias);
            expandedAliases.push(rawAlias);
          }
        });
      }
    });
  }

  // Giữ danh sách từ khóa để highlight (ưu tiên cụm chính + bigrams + tokens + vài đồng nghĩa đầu)
  const highlightTerms = [];
  [q, ...bigrams, ...tokens, ...terms.slice(1, 6)].forEach(t => {
    if (t && t.length >= 2 && !highlightTerms.includes(t)) highlightTerms.push(t);
  });

  return {
    primary: q,
    terms,
    expandedAliases,
    rawWords,
    tokens,
    bigrams,
    useMarks,
    primaryPhrase: toPhrase(q, 0, rawWords.length),
    tokenPhrases: tokens.map(t => toPhrase(t, rawWords.indexOf(t), 1)),
    bigramPhrases: rawWords.slice(0, -1)
      .map((w, i) => toPhrase(`${w} ${rawWords[i + 1]}`, i, 2))
      .filter((p, i, all) => all.findIndex(x => x.plain === p.plain) === i),
    aliasPhrases: terms.slice(1).map(alias => ({ plain: alias, marked: "" })),
    highlightTerms: highlightTerms.map(t => {
      const words = t.split(" ");
      const start = rawWords.findIndex((w, i) => words.every((x, j) => rawWords[i + j] === x));
      return start >= 0 ? toPhrase(t, start, words.length) : { plain: t, marked: "" };
    })
  };
}

// Điểm của một cụm: lấy trường quan trọng nhất có khớp; khớp thiếu dấu chỉ được nửa điểm
function scorePhrase(entry, phrase, points) {
  const fields = [entry.title, entry.key, entry.flags, entry.body];
  for (let i = 0; i < fields.length; i++) {
    const quality = matchPhrase(fields[i], phrase);
    if (quality) return quality === 2 ? points[i] : points[i] / 2;
  }
  return 0;
}

// Triệu chứng được nêu sớm và nhắc nhiều lần là triệu chứng điển hình: cộng tối đa 14 điểm để phân định khi bằng điểm
function scoreProminence(entry, phrase) {
  if (!matchPhrase(entry.key, phrase)) return 0;
  const earlyBonus = Math.max(0, 8 - Math.floor(entry.key.plain.indexOf(phrase.plain) / 25));
  const mentions = [entry.key, entry.flags, entry.body].reduce((n, f) => n + f.plain.split(phrase.plain).length - 1, 0);
  return earlyBonus + Math.min(6, (mentions - 1) * 2);
}

function scoreEntry(entry, ctx, relaxed) {
  let score = 0;
  let directHit = false;
  const { primary, primaryPhrase, aliasPhrases, tokenPhrases, bigramPhrases } = ctx;
  const tokens = tokenPhrases;

  // 1. Khớp chính xác toàn cụm truy vấn
  if (primary && primary.length >= 2) {
    const primaryScore = scorePhrase(entry, primaryPhrase, [120, 55, 40, 28]);
    if (primaryScore) {
      score += primaryScore;
      if (primaryScore === 120 && (entry.title.plain === primary || entry.title.plain.startsWith(`${primary} `))) score += 40;
      score += scoreProminence(entry, primaryPhrase);
      directHit = true;
    }
  }

  // 2. Khớp từ đồng nghĩa mở rộng (giới hạn điểm để không lấn át khớp tiêu đề trực tiếp)
  let bestSynScore = 0;
  aliasPhrases.forEach(alias => {
    if (alias.plain.length >= 2) bestSynScore = Math.max(bestSynScore, scorePhrase(entry, alias, [48, 24, 18, 12]));
  });
  score += bestSynScore;

  // 3. Khớp đa từ (bigrams + tokens) cho truy vấn tự nhiên như "đau đầu buồn nôn", "uống thuốc huyết áp ăn bưởi"
  if (tokens.length >= 2) {
    const tokenScores = tokenPhrases.map(p => scorePhrase(entry, p, [18, 9, 7, 4]));
    const bigramScores = bigramPhrases.map(p => scorePhrase(entry, p, [34, 18, 14, 9]));
    const matchedTokens = tokenScores.filter(Boolean).length;
    const matchedBigrams = bigramScores.filter(Boolean).length;
    const tokenScore = tokenScores.reduce((a, b) => a + b, 0);
    const bigramScore = bigramScores.reduce((a, b) => a + b, 0);

    const minRequired = relaxed
      ? Math.max(2, Math.floor(tokens.length / 2))
      : (tokens.length === 2 ? 2 : Math.ceil(tokens.length * 0.6));

    const qualifiesByTokens =
      matchedTokens >= minRequired ||
      matchedBigrams >= 2 ||
      (bestSynScore > 0 && matchedTokens >= 1) ||
      directHit;

    if (!qualifiesByTokens) {
      return { score: 0, directHit: false };
    }

    score += tokenScore + bigramScore;
    if (matchedTokens === tokens.length) {
      score += 42;
      directHit = true;
    }
  }

  return { score, directHit };
}

function levenshteinBounded(a, b, maxDist) {
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > maxDist) return maxDist + 1;
  if (la === 0) return lb;
  if (lb === 0) return la;

  const prev = new Int16Array(lb + 1);
  const curr = new Int16Array(lb + 1);
  for (let j = 0; j <= lb; j++) prev[j] = j;

  for (let i = 1; i <= la; i++) {
    curr[0] = i;
    let rowMin = curr[0];
    const ca = a.charCodeAt(i - 1);
    for (let j = 1; j <= lb; j++) {
      const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
      const val = Math.min(
        prev[j] + 1,
        curr[j - 1] + 1,
        prev[j - 1] + cost
      );
      curr[j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist) return maxDist + 1;
    for (let j = 0; j <= lb; j++) prev[j] = curr[j];
  }
  return prev[lb];
}

function findFuzzySuggestion(cleanQuery) {
  if (!cleanQuery || cleanQuery.length < 4 || !_searchVocab || !_searchVocab.length) return null;
  const maxDist = cleanQuery.length >= 7 ? 2 : 1;
  let best = null;
  let bestDist = maxDist + 1;

  for (let i = 0; i < _searchVocab.length; i++) {
    const candidate = _searchVocab[i];
    if (candidate.norm === cleanQuery) continue;
    const d = levenshteinBounded(cleanQuery, candidate.norm, maxDist);
    if (d <= maxDist && (d < bestDist || (d === bestDist && best && candidate.norm.length < best.norm.length))) {
      bestDist = d;
      best = candidate;
      if (d === 1 && Math.abs(candidate.norm.length - cleanQuery.length) <= 1) break;
    }
  }
  return best;
}

function executeRankedSearch(ctx, relaxed) {
  let directCount = 0;
  const collect = list => {
    const scored = [];
    for (let i = 0; i < list.length; i++) {
      const entry = list[i];
      const res = scoreEntry(entry, ctx, relaxed);
      if (res.score > 0) {
        scored.push({ item: entry.item, score: res.score });
        if (res.directHit) directCount++;
      }
    }
    scored.sort((a, b) => b.score - a.score);
    return {
      items: scored.map(x => x.item),
      maxScore: scored.length ? scored[0].score : 0
    };
  };

  const dRes = collect(_searchIndex.diseases);
  const nRes = collect(_searchIndex.nutrients);
  const tRes = collect(_searchIndex.tips);
  const drRes = collect(_searchIndex.drugs);
  const labRes = collect(_searchIndex.labs || []);
  const foodRes = collect(_searchIndex.foods || []);
  const total = dRes.items.length + nRes.items.length + foodRes.items.length + drRes.items.length + tRes.items.length + labRes.items.length;

  return {
    dMatches: dRes.items,
    nMatches: nRes.items,
    tMatches: tRes.items,
    drMatches: drRes.items,
    labMatches: labRes.items,
    foodMatches: foodRes.items,
    maxScores: {
      diseases: dRes.maxScore,
      nutrients: nRes.maxScore,
      foods: foodRes.maxScore,
      drugs: drRes.maxScore + (drRes.maxScore > 0 && ctx && /\b(thuoc|tuong tac|uong thuoc)\b/.test(ctx.primary || "") ? 15 : 0),
      labs: labRes.maxScore,
      tips: tRes.maxScore
    },
    total,
    directCount
  };
}

// Highlight từ khớp không phân biệt dấu tiếng Việt, chạy an toàn trên TextNode để không bao giờ hỏng HTML
function highlightTextNode(node, phrases) {
  const text = node.nodeValue;
  if (!text || !text.trim()) return;

  // Xây dựng ánh xạ vị trí từ chuỗi không dấu về chuỗi gốc (nhánh nhanh O(1) cho ASCII)
  const normChars = [];
  const origIdxMap = [];
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    if (code < 128) {
      normChars.push(code >= 65 && code <= 90 ? String.fromCharCode(code + 32) : text[i]);
      origIdxMap.push(i);
    } else {
      const n = normalizeText(text[i]);
      for (let k = 0; k < n.length; k++) {
        normChars.push(n[k]);
        origIdxMap.push(i);
      }
    }
  }
  const normStr = normChars.join("");
  const ranges = [];

  phrases.forEach(phrase => {
    const term = phrase.plain;
    let pos = 0;
    while ((pos = normStr.indexOf(term, pos)) !== -1) {
      const startOrig = origIdxMap[pos];
      const endOrig = origIdxMap[pos + term.length - 1] + 1;
      const found = text.slice(startOrig, endOrig).toLowerCase();
      const isSameMarks = !phrase.marked || (found.length === phrase.marked.length && Array.from(phrase.marked).every((ch, i) => isCharTypedAs(ch, found[i])));
      if (isSameMarks) ranges.push([startOrig, endOrig]);
      pos += term.length;
    }
  });

  if (ranges.length === 0) return;

  // Gộp các đoạn trùng/gối nhau
  ranges.sort((a, b) => a[0] - b[0]);
  const merged = [ranges[0]];
  for (let i = 1; i < ranges.length; i++) {
    const prev = merged[merged.length - 1];
    if (ranges[i][0] <= prev[1]) {
      prev[1] = Math.max(prev[1], ranges[i][1]);
    } else {
      merged.push(ranges[i]);
    }
  }

  const frag = document.createDocumentFragment();
  let cursor = 0;
  merged.forEach(([start, end]) => {
    if (start > cursor) frag.appendChild(document.createTextNode(text.slice(cursor, start)));
    const mark = document.createElement("mark");
    mark.className = "search-hl";
    mark.textContent = text.slice(start, end);
    frag.appendChild(mark);
    cursor = end;
  });
  if (cursor < text.length) frag.appendChild(document.createTextNode(text.slice(cursor)));
  node.parentNode.replaceChild(frag, node);
}

let _highlightGen = 0;
let _highlightRaf = 0;

function applySearchHighlights(container, terms) {
  if (!container || typeof document === "undefined" || !document.createTreeWalker) return;
  _highlightGen++;
  if (_highlightRaf) {
    cancelAnimationFrame(_highlightRaf);
    _highlightRaf = 0;
  }
  const activeTerms = terms.filter(t => t.plain.length >= 2);
  if (activeTerms.length === 0) return;

  const targets = Array.from(container.querySelectorAll(".row-title, .row-sub"));
  if (targets.length === 0) return;

  const processRange = (startIdx, endIdx) => {
    for (let i = startIdx; i < endIdx; i++) {
      const el = targets[i];
      const walker = document.createTreeWalker(el, 4 /* NodeFilter.SHOW_TEXT */);
      const textNodes = [];
      let current;
      while ((current = walker.nextNode())) {
        textNodes.push(current);
      }
      for (let j = 0; j < textNodes.length; j++) {
        highlightTextNode(textNodes[j], activeTerms);
      }
    }
  };

  // Highlight ngay 28 phần tử đầu tiên (vùng nhìn thấy), phần còn lại chia batch qua rAF để không nghẽn phím
  const immediateCount = Math.min(targets.length, 28);
  processRange(0, immediateCount);

  if (immediateCount < targets.length) {
    const gen = _highlightGen;
    let cursor = immediateCount;
    const step = () => {
      _highlightRaf = 0;
      if (gen !== _highlightGen) return;
      const next = Math.min(targets.length, cursor + 32);
      processRange(cursor, next);
      cursor = next;
      if (cursor < targets.length) {
        _highlightRaf = requestAnimationFrame(step);
      }
    };
    _highlightRaf = requestAnimationFrame(step);
  }
}

let _recentBarCacheKey = "";
function renderRecentSearchBar(forceShow) {
  const bar = document.getElementById("recentSearchBar");
  if (!bar) return;
  const list = state.recentSearches || [];
  const shouldShow = Boolean(forceShow && list.length > 0 && state.searchQuery.trim().length === 0);
  const nextKey = shouldShow ? list.join("\u0001") : "__hidden__";
  if (nextKey === _recentBarCacheKey) return;
  _recentBarCacheKey = nextKey;

  bar.classList.toggle("visible", shouldShow);
  if (!shouldShow) {
    bar.innerHTML = "";
    return;
  }
  bar.innerHTML = `
    <span class="recent-search-label">Gần đây:</span>
    ${list.map(q => `<button type="button" class="recent-chip" data-recent-query="${escapeHtml(q)}">${escapeHtml(q)}</button>`).join("")}
    <button type="button" class="recent-clear-btn" id="clearRecentSearchBtn">Xóa</button>
  `;
}

function renderSearchResults(rawQuery) {
  const crisis = detectCrisisQuery(rawQuery);
  if (crisis === "card") {
    state._lastSearchTerms = [];
    return renderCrisisResults();
  }
  return (crisis ? renderCrisisCard() : "") + renderRankedSearchResults(rawQuery);
}

const SEARCH_SECTION_LIMIT = 8;

function renderFoodSearchRow(f) {
  return `
    <button type="button" class="ios-row" data-open-type="food" data-open-id="${escapeHtml(f.id)}">
      <div class="row-content">
        <div class="row-title">${escapeHtml(f.name)}</div>
        <div class="row-meta">${escapeHtml(f.group)} · ${escapeHtml(f.servingLabel || "")}</div>
      </div>
      <span class="chevron" aria-hidden="true">›</span>
    </button>
  `;
}

function renderSearchSection(section) {
  const { key, title, items, renderRow, listClass } = section;
  const visible = state.searchExpanded[key] ? items : items.slice(0, SEARCH_SECTION_LIMIT);
  const hiddenCount = items.length - visible.length;
  return `
    <div class="section-header"><h3 class="section-title" style="font-size:calc(15px * var(--text-scale));">${title}</h3><span class="section-count">${items.length}</span></div>
    <div class="${listClass || "ios-group"}">${visible.map(renderRow).join("")}</div>
    ${hiddenCount ? `<button type="button" class="action-btn search-more-btn" data-search-expand="${key}">Hiện thêm ${hiddenCount} kết quả ít liên quan hơn</button>` : ""}
  `;
}

function renderRankedSearchResults(rawQuery) {
  if (!_searchIndex) buildSearchIndex();
  let ctx = expandQueryWithSynonyms(rawQuery);
  let res = executeRankedSearch(ctx, false);
  let fuzzyUsed = null;

  // Gõ sai dấu ("viêm hong", "đau dạ day") không được làm mất kết quả: tìm lại không phân biệt dấu
  if (res.total === 0 && ctx.useMarks) {
    ctx = expandQueryWithSynonyms(rawQuery, true);
    res = executeRankedSearch(ctx, false);
  }

  // Ưu tiên tìm kiếm mờ (sửa lỗi chính tả nhẹ như "tieu duog" -> "tieu duong") trước khi nới lỏng từ khóa
  if (res.total === 0 && ctx.primary.length >= 4) {
    const suggestion = findFuzzySuggestion(ctx.primary);
    if (suggestion) {
      const fuzzyCtx = expandQueryWithSynonyms(suggestion.norm);
      const fuzzyRes = executeRankedSearch(fuzzyCtx, false);
      if (fuzzyRes.total > 0) {
        ctx = fuzzyCtx;
        res = fuzzyRes;
        fuzzyUsed = suggestion;
      }
    }
  }

  // Nếu vẫn 0 kết quả với truy vấn dài (>= 3 từ) -> thử nới lỏng điều kiện khớp (yêu cầu >= 2 từ khớp)
  if (res.total === 0 && ctx.tokens.length >= 3) {
    res = executeRankedSearch(ctx, true);
  }

  state._lastSearchTerms = ctx.highlightTerms;

  if (res.total === 0) {
    return `
      <div class="empty-state">
        ${ICONS.searchEmpty}
        <p class="empty-title">Không tìm thấy kết quả cho "${escapeHtml(rawQuery)}"</p>
        <p class="empty-desc">Thử chọn một từ khóa phổ biến hoặc dùng công cụ tra cứu theo vị trí đau và chỉ số xét nghiệm:</p>
        <div class="search-suggest-wrap">
          ${SEARCH_EMPTY_SUGGESTIONS.map(q => `<button type="button" class="recent-chip" data-suggest-query="${escapeHtml(q)}">${escapeHtml(q)}</button>`).join("")}
        </div>
        <div class="search-empty-actions">
          <button type="button" class="quick-btn" data-open-bodymap="1">Bản đồ đau cơ thể</button>
          <button type="button" class="quick-btn" data-open-lab-interpreter="1">Giải mã xét nghiệm</button>
        </div>
      </div>
    `;
  }

  const { dMatches, nMatches, tMatches, drMatches, labMatches, foodMatches, maxScores, total, directCount } = res;
  const fuzzyBanner = fuzzyUsed
    ? `<div class="search-fuzzy-banner">Hiển thị kết quả gần đúng cho "<strong>${escapeHtml(fuzzyUsed.label)}</strong>" (từ khóa gốc: "${escapeHtml(rawQuery)}").</div>`
    : "";

  const synonymBanner = !fuzzyUsed && ctx.expandedAliases.length > 0 && total > directCount
    ? `<div class="synonym-hint">Đã mở rộng từ đồng nghĩa cho "<strong>${escapeHtml(rawQuery)}</strong>": ${escapeHtml(ctx.expandedAliases.slice(0, 4).join(", "))}</div>`
    : "";

  const sections = [
    { key: "diseases", title: "Bệnh lý", items: dMatches, renderRow: renderDiseaseRow },
    { key: "drugs", title: "Tương tác thuốc &amp; vi chất", items: drMatches, renderRow: renderDrugRow },
    { key: "foods", title: "Thực phẩm Việt Nam", items: foodMatches, renderRow: renderFoodSearchRow },
    { key: "nutrients", title: "Dinh dưỡng &amp; Hoạt chất", items: nMatches, renderRow: renderNutrientRow },
    { key: "labs", title: "Sổ tay Xét nghiệm", items: labMatches, renderRow: renderLabRow, listClass: "lab-card-list" },
    { key: "tips", title: "Giao thức thực hành", items: tMatches, renderRow: renderTipRow }
  ]
    .filter(s => s.items.length)
    .map((s, order) => ({ score: maxScores[s.key] || 0, order, html: renderSearchSection(s) }));
  sections.sort((a, b) => (b.score - a.score) || (a.order - b.order));

  return `
    <div class="section-header">
      <h2 class="section-title">Kết quả tìm kiếm</h2>
      <span class="section-count">${total} mục khớp</span>
    </div>
    ${fuzzyBanner}
    ${synonymBanner}
    ${sections.map(s => s.html).join("")}
  `;
}
