/* Sort It Right - shared script
   1. Injects the header, nav and footer on every page (edit PAGES below to change the menu)
   2. Language toggle (EN / BM / 中文) for the nav, home hero and the item guide + quiz
   3. Accessibility tools (text size, high contrast)
   4. Item guide search/filter, recycling quiz, myth cards, animated bars
*/

/* ---------- safe storage helpers ---------- */
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
};

/* ---------- menu: edit here ---------- */
const PAGES = [
  ["index.html", "nav_home"],
  ["problem.html", "nav_problem"],
  ["inclusion.html", "nav_inclusion"],
  ["findings.html", "nav_findings"],
  ["solution.html", "nav_solution"],
  ["digital-presence.html", "nav_presence"],
  ["final-direction.html", "nav_final"],
  ["team.html", "nav_team"],
  ["whiteboard.html", "nav_board"]
];

/* ---------- translations ---------- */
const I18N = {
  en: {
    nav_home: "Home", nav_problem: "Problem", nav_inclusion: "Inclusion", nav_findings: "Findings",
    nav_solution: "Solution", nav_presence: "Digital Presence", nav_final: "Final Direction",
    nav_team: "Team", nav_board: "Whiteboard", menu: "Menu",
    hero_eyebrow: "Making recycling simple for everyone",
    hero_sub: "Most of us want to recycle. The hard part is knowing what goes where.",
    hero_cta1: "Try the item guide", hero_cta2: "Read the project",
    guide_title: "Which bin does it go in?", guide_search: "Search an item, e.g. bottle",
    guide_all: "All", guide_none: "No match. Try another word.",
    guide_note: "Local rules differ by council, so always check with your local council or SWCorp if unsure.",
    quiz_title: "Quick quiz: can you sort it right?", quiz_start: "Start quiz", quiz_q: "Where does this go?",
    quiz_next: "Next", quiz_again: "Play again", quiz_right: "Correct!", quiz_wrong: "Not quite.",
    quiz_score: "Your score", quiz_of: "out of",
    a11y_text: "Text size", a11y_contrast: "High contrast", lang_label: "Language",
    footer_note: "Student project for LDCW6123 Fundamentals of Digital Competence for Programmers, Multimedia University.",
    skip: "Skip to main content", nav_refs: "References"
  },
  ms: {
    nav_home: "Utama", nav_problem: "Masalah", nav_inclusion: "Inklusi", nav_findings: "Dapatan",
    nav_solution: "Penyelesaian", nav_presence: "Kehadiran Digital", nav_final: "Hala Tuju",
    nav_team: "Pasukan", nav_board: "Whiteboard", menu: "Menu",
    hero_eyebrow: "Menjadikan kitar semula mudah untuk semua",
    hero_sub: "Kebanyakan daripada kita mahu mengitar semula. Yang sukar ialah mengetahui apa yang perlu dimasukkan ke mana.",
    hero_cta1: "Cuba panduan barang", hero_cta2: "Baca projek",
    guide_title: "Masuk tong yang mana?", guide_search: "Cari barang, cth. botol",
    guide_all: "Semua", guide_none: "Tiada padanan. Cuba perkataan lain.",
    guide_note: "Peraturan berbeza mengikut majlis tempatan. Semak dengan majlis anda atau SWCorp jika tidak pasti.",
    quiz_title: "Kuiz pantas: boleh asingkan dengan betul?", quiz_start: "Mula kuiz", quiz_q: "Ke mana barang ini pergi?",
    quiz_next: "Seterusnya", quiz_again: "Main lagi", quiz_right: "Betul!", quiz_wrong: "Belum tepat.",
    quiz_score: "Skor anda", quiz_of: "daripada",
    a11y_text: "Saiz teks", a11y_contrast: "Kontras tinggi", lang_label: "Bahasa",
    footer_note: "Projek pelajar untuk LDCW6123 Fundamentals of Digital Competence for Programmers, Multimedia University.",
    skip: "Langkau ke kandungan utama", nav_refs: "Rujukan"
  },
  zh: {
    nav_home: "首页", nav_problem: "问题", nav_inclusion: "数字包容", nav_findings: "研究发现",
    nav_solution: "解决方案", nav_presence: "数字形象", nav_final: "最终方向",
    nav_team: "团队", nav_board: "白板记录", menu: "菜单",
    hero_eyebrow: "让回收变得人人都懂",
    hero_sub: "我们大多数人都想回收，难的是不知道什么该丢进哪个桶。",
    hero_cta1: "试试物品指南", hero_cta2: "阅读项目",
    guide_title: "这个该丢哪里？", guide_search: "搜索物品，例如：瓶子",
    guide_all: "全部", guide_none: "没有结果，换个词试试。",
    guide_note: "各地规定不同，如有疑问请向当地政府或 SWCorp 确认。",
    quiz_title: "小测验：你会分类吗？", quiz_start: "开始测验", quiz_q: "这个应该丢哪里？",
    quiz_next: "下一题", quiz_again: "再玩一次", quiz_right: "答对了！", quiz_wrong: "不太对。",
    quiz_score: "你的得分", quiz_of: "满分",
    a11y_text: "文字大小", a11y_contrast: "高对比度", lang_label: "语言",
    footer_note: "这是 LDCW6123 数字能力基础（程序员）课程的学生项目，Multimedia University。",
    skip: "跳到主要内容", nav_refs: "参考资料"
  }
};

const CATS = {
  plastic: { en: "Plastic", ms: "Plastik", zh: "塑料" },
  metal:   { en: "Metal / cans", ms: "Logam / tin", zh: "金属 / 罐" },
  paper:   { en: "Paper", ms: "Kertas", zh: "纸张" },
  glass:   { en: "Glass", ms: "Kaca", zh: "玻璃" },
  general: { en: "General waste", ms: "Sisa umum", zh: "一般垃圾" },
  ewaste:  { en: "E-waste drop-off", ms: "Pusat e-sisa", zh: "电子废物回收点" },
  organic: { en: "Food waste", ms: "Sisa makanan", zh: "厨余" },
  check:   { en: "Check locally", ms: "Semak setempat", zh: "请向当地确认" }
};

/* Item guide data. Keep tips cautious: rules vary by local council. */
const ITEMS = [
  { e: "🧴", cat: "plastic",
    n: { en: "Empty plastic bottle", ms: "Botol plastik kosong", zh: "空塑料瓶" },
    t: { en: "Empty it and rinse. Flatten if you can.", ms: "Kosongkan dan bilas. Kemekkan jika boleh.", zh: "倒空并冲洗，可压扁。" } },
  { e: "🥫", cat: "metal",
    n: { en: "Drink can", ms: "Tin minuman", zh: "饮料罐" },
    t: { en: "Rinse, then drop it in.", ms: "Bilas, kemudian masukkan.", zh: "冲洗后投入。" } },
  { e: "📰", cat: "paper",
    n: { en: "Newspaper or magazine", ms: "Surat khabar atau majalah", zh: "报纸或杂志" },
    t: { en: "Keep it dry and clean.", ms: "Pastikan kering dan bersih.", zh: "保持干燥清洁。" } },
  { e: "📦", cat: "paper",
    n: { en: "Clean cardboard box", ms: "Kotak kadbod bersih", zh: "干净纸箱" },
    t: { en: "Flatten it to save space.", ms: "Ratakan untuk jimat ruang.", zh: "压平以节省空间。" } },
  { e: "🫙", cat: "glass",
    n: { en: "Glass jar or bottle", ms: "Balang atau botol kaca", zh: "玻璃瓶罐" },
    t: { en: "Rinse first. Wrap broken glass safely.", ms: "Bilas dahulu. Bungkus kaca pecah dengan selamat.", zh: "先冲洗。碎玻璃请安全包好。" } },
  { e: "🍕", cat: "general",
    n: { en: "Greasy pizza box", ms: "Kotak piza berminyak", zh: "油腻的披萨盒" },
    t: { en: "Grease spoils paper. Tear off any clean part and recycle that.", ms: "Minyak merosakkan kertas. Koyakkan bahagian bersih untuk dikitar semula.", zh: "油渍会污染纸张。可撕下干净部分回收。" } },
  { e: "🧻", cat: "general",
    n: { en: "Used tissue or paper towel", ms: "Tisu terpakai", zh: "用过的纸巾" },
    t: { en: "Too soiled to recycle.", ms: "Terlalu kotor untuk dikitar semula.", zh: "太脏，无法回收。" } },
  { e: "📱", cat: "ewaste",
    n: { en: "Old phone, charger or battery", ms: "Telefon lama, pengecas atau bateri", zh: "旧手机、充电器或电池" },
    t: { en: "Do not bin it. Take it to an e-waste collection point.", ms: "Jangan buang ke tong. Hantar ke pusat pungutan e-sisa.", zh: "不要丢进垃圾桶，请送到电子废物回收点。" } },
  { e: "🍌", cat: "organic",
    n: { en: "Food scraps", ms: "Sisa makanan", zh: "厨余" },
    t: { en: "Compost, or use a food waste bin if your area has one.", ms: "Kompos, atau guna tong sisa makanan jika ada di kawasan anda.", zh: "可堆肥，或使用所在地区的厨余桶。" } },
  { e: "🥡", cat: "check",
    n: { en: "Styrofoam food box", ms: "Bekas makanan polistirena", zh: "泡沫饭盒" },
    t: { en: "Often not accepted. Ask your council or SWCorp.", ms: "Selalunya tidak diterima. Tanya majlis anda atau SWCorp.", zh: "常不被接受，请向地方政府或 SWCorp 确认。" } },
  { e: "🧃", cat: "check",
    n: { en: "Drink carton", ms: "Kotak minuman", zh: "饮料纸盒" },
    t: { en: "Rules differ by area, so check locally.", ms: "Peraturan berbeza mengikut kawasan.", zh: "各地规定不同，请向当地确认。" } },
  { e: "🍬", cat: "check",
    n: { en: "Snack wrapper or plastic bag", ms: "Pembungkus snek atau beg plastik", zh: "零食包装或塑料袋" },
    t: { en: "Soft plastics are often not accepted.", ms: "Plastik lembut selalunya tidak diterima.", zh: "软塑料通常不被接受。" } }
];

let lang = store.get("sir_lang") || "en";
if (!I18N[lang]) lang = "en";
const tr = (k) => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;

/* ---------- inject header + footer ---------- */
const LOGO = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#1f6b4a"/><path d="M20 9c-5 2-8 6-8 11 0 5 3.500 9 8 11 4.500-2 8-6 8-11 0-5-3-9-8-11z" fill="#f6f3ea"/><path d="M20 14v14M20 21l5-4M20 24l-5-4" stroke="#1f6b4a" stroke-width="2" stroke-linecap="round" fill="none"/></svg>';

function buildChrome() {
  const here = (location.pathname.split("/").pop() || "index.html");
  const hdr = document.getElementById("site-header");
  const ftr = document.getElementById("site-footer");
  if (hdr) {
    hdr.innerHTML =
      '<a class="skip" href="#main" data-i18n="skip">' + tr("skip") + '</a>' +
      '<div class="utility"><div class="wrap">' +
        '<div class="group" role="group" aria-label="' + tr("a11y_text") + '">' +
          '<span data-i18n="a11y_text">' + tr("a11y_text") + '</span>' +
          '<button type="button" id="txt-minus" aria-label="Decrease text size">A-</button>' +
          '<button type="button" id="txt-reset" aria-label="Reset text size">A</button>' +
          '<button type="button" id="txt-plus" aria-label="Increase text size">A+</button>' +
          '<button type="button" id="hc-btn" aria-pressed="false" data-i18n="a11y_contrast">' + tr("a11y_contrast") + '</button>' +
        '</div>' +
        '<div class="group" role="group" aria-label="Language">' +
          '<span data-i18n="lang_label">' + tr("lang_label") + '</span>' +
          '<button type="button" data-lang="en" aria-pressed="false">EN</button>' +
          '<button type="button" data-lang="ms" aria-pressed="false">BM</button>' +
          '<button type="button" data-lang="zh" aria-pressed="false" lang="zh">中文</button>' +
        '</div>' +
      '</div></div>' +
      '<header class="site"><div class="wrap">' +
        '<a class="brand" href="index.html">' + LOGO + '<span>Sort It Right</span></a>' +
        '<button class="menu-btn" id="menu-btn" aria-expanded="false" aria-controls="main-nav" data-i18n="menu">' + tr("menu") + '</button>' +
        '<nav class="main" id="main-nav" aria-label="Main"><ul>' +
          PAGES.map(function (p) {
            return '<li><a href="' + p[0] + '"' + (p[0] === here ? ' aria-current="page"' : '') + ' data-i18n="' + p[1] + '">' + tr(p[1]) + '</a></li>';
          }).join("") +
        '</ul></nav>' +
      '</div></header>';
  }
  if (ftr) {
    ftr.innerHTML =
      '<footer class="site"><div class="wrap">' +
        '<p><strong>Sort It Right</strong> &middot; LDCW6123 Assignment 1 &middot; Trimester T2630</p>' +
        '<p data-i18n="footer_note">' + tr("footer_note") + '</p>' +
        '<p><a href="references.html" data-i18n="nav_refs">' + tr("nav_refs") + '</a> &middot; <a href="team.html" data-i18n="nav_team">' + tr("nav_team") + '</a> &middot; <a href="whiteboard.html" data-i18n="nav_board">' + tr("nav_board") + '</a></p>' +
      '</div></footer>';
  }
}

/* ---------- page-wide translation ----------
   Every heading, paragraph, list item, table cell, caption and button on the pages is looked up
   by its English text in PAGE_I18N (see i18n-pages.js). If an entry exists, it is swapped for the
   chosen language. If you edit the English text later and there is no matching entry, that text
   simply stays in English, so nothing breaks. Add a new entry to i18n-pages.js to translate it. */
const I18N_SEL = "h1,h2,h3,p,li,td,th,summary,figcaption,caption,dt,label,.btn,.tag,.pill,.callout,.front,.back,.lbl,.mock-short span,.mock-short strong,.qr-box";
const I18N_SKIP = "#site-header,#site-footer,#item-grid,#quiz,#chips,[data-i18n],[data-no-i18n],li[id^=\"ref\"]";
function i18nNorm(s) { return s.replace(/\s+/g, " ").trim(); }
function collectTranslatables() {
  return Array.prototype.filter.call(document.querySelectorAll(I18N_SEL), function (el) {
    if (el.closest(I18N_SKIP)) return false;
    if (el.querySelector(I18N_SEL)) return false;          /* only the innermost elements */
    return i18nNorm(el.textContent) !== "";
  });
}
function applyPageText() {
  const dict = window.PAGE_I18N || {};
  collectTranslatables().forEach(function (el) {
    if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
    const hit = dict[i18nNorm(el.dataset.en)];
    if (lang !== "en" && hit && hit[lang]) { el.innerHTML = hit[lang]; el.dataset.tr = "1"; }
    else if (el.dataset.tr === "1") { el.innerHTML = el.dataset.en; el.dataset.tr = ""; }
  });
  const titles = window.PAGE_TITLES || {};
  if (!document.documentElement.dataset.enTitle) document.documentElement.dataset.enTitle = document.title;
  const tHit = titles[document.documentElement.dataset.enTitle];
  document.title = (lang !== "en" && tHit && tHit[lang]) ? tHit[lang] : document.documentElement.dataset.enTitle;
}

/* ---------- apply language ---------- */
function applyLang() {
  document.documentElement.lang = lang === "zh" ? "zh-Hans" : lang === "ms" ? "ms" : "en";
  applyPageText();
  document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = tr(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-i18n-ph]").forEach(function (el) { el.setAttribute("placeholder", tr(el.getAttribute("data-i18n-ph"))); });
  document.querySelectorAll("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
  renderChips();
  renderItems();
  if (quiz.active) renderQuiz(); else renderQuizIdle();
}

/* ---------- accessibility tools ---------- */
function initA11y() {
  let size = parseInt(store.get("sir_size") || "100", 10);
  const setSize = function (s) {
    size = Math.max(85, Math.min(150, s));
    document.documentElement.style.fontSize = size + "%";
    store.set("sir_size", String(size));
  };
  setSize(size);
  const on = function (id, fn) { const el = document.getElementById(id); if (el) el.addEventListener("click", fn); };
  on("txt-minus", function () { setSize(size - 10); });
  on("txt-plus", function () { setSize(size + 10); });
  on("txt-reset", function () { setSize(100); });
  const hc = store.get("sir_hc") === "1";
  document.documentElement.classList.toggle("hc", hc);
  const hcBtn = document.getElementById("hc-btn");
  if (hcBtn) {
    hcBtn.setAttribute("aria-pressed", String(hc));
    hcBtn.addEventListener("click", function () {
      const now = !document.documentElement.classList.contains("hc");
      document.documentElement.classList.toggle("hc", now);
      hcBtn.setAttribute("aria-pressed", String(now));
      store.set("sir_hc", now ? "1" : "0");
    });
  }
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { lang = b.dataset.lang; store.set("sir_lang", lang); applyLang(); });
  });
  const mb = document.getElementById("menu-btn"), nav = document.getElementById("main-nav");
  if (mb && nav) mb.addEventListener("click", function () {
    const open = nav.classList.toggle("open");
    mb.setAttribute("aria-expanded", String(open));
  });
}

/* ---------- item guide ---------- */
let activeCat = "all";
function renderChips() {
  const box = document.getElementById("chips");
  if (!box) return;
  const keys = ["all"].concat(Object.keys(CATS));
  box.innerHTML = keys.map(function (k) {
    const label = k === "all" ? tr("guide_all") : CATS[k][lang];
    return '<button type="button" class="chip" data-cat="' + k + '" aria-pressed="' + (k === activeCat) + '">' + label + '</button>';
  }).join("");
  box.querySelectorAll(".chip").forEach(function (c) {
    c.addEventListener("click", function () { activeCat = c.dataset.cat; renderChips(); renderItems(); });
  });
}
function renderItems() {
  const grid = document.getElementById("item-grid");
  if (!grid) return;
  const q = ((document.getElementById("item-search") || {}).value || "").trim().toLowerCase();
  const list = ITEMS.filter(function (it) {
    const okCat = activeCat === "all" || it.cat === activeCat;
    const okQ = !q || it.n[lang].toLowerCase().indexOf(q) > -1 || it.n.en.toLowerCase().indexOf(q) > -1;
    return okCat && okQ;
  });
  grid.innerHTML = list.length ? list.map(function (it) {
    return '<article class="item" style="--cat:var(--c-' + it.cat + ')">' +
      '<div class="emoji" aria-hidden="true">' + it.e + '</div>' +
      '<h3>' + it.n[lang] + '</h3>' +
      '<span class="bin">' + CATS[it.cat][lang] + '</span>' +
      '<p>' + it.t[lang] + '</p></article>';
  }).join("") : '<p class="empty">' + tr("guide_none") + '</p>';
}

/* ---------- quiz ---------- */
const quiz = { active: false, qs: [], i: 0, score: 0, answered: false };
const QUIZ_CATS = ["plastic", "metal", "paper", "glass", "general", "ewaste"];
function shuffle(a) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = b[i]; b[i] = b[j]; b[j] = t; } return b; }
function renderQuizIdle() {
  const box = document.getElementById("quiz");
  if (!box) return;
  box.innerHTML = '<h3>' + tr("quiz_title") + '</h3><button type="button" class="btn" id="quiz-start">' + tr("quiz_start") + '</button>';
  document.getElementById("quiz-start").addEventListener("click", startQuiz);
}
function startQuiz() {
  const pool = ITEMS.filter(function (it) { return QUIZ_CATS.indexOf(it.cat) > -1; });
  quiz.qs = shuffle(pool).slice(0, 6);
  quiz.i = 0; quiz.score = 0; quiz.answered = false; quiz.active = true;
  renderQuiz();
}
function renderQuiz() {
  const box = document.getElementById("quiz");
  if (!box) return;
  if (quiz.i >= quiz.qs.length) {
    quiz.active = false;
    box.innerHTML = '<h3>' + tr("quiz_title") + '</h3><p class="q">' + tr("quiz_score") + ': <strong>' + quiz.score + '</strong> ' + tr("quiz_of") + ' ' + quiz.qs.length + '</p>' +
      '<button type="button" class="btn" id="quiz-again">' + tr("quiz_again") + '</button>';
    document.getElementById("quiz-again").addEventListener("click", startQuiz);
    return;
  }
  const it = quiz.qs[quiz.i];
  box.innerHTML =
    '<progress max="' + quiz.qs.length + '" value="' + quiz.i + '" aria-label="Progress"></progress>' +
    '<p class="q"><span aria-hidden="true">' + it.e + '</span> ' + it.n[lang] + '<br><small>' + tr("quiz_q") + '</small></p>' +
    '<div class="opts" role="group" aria-label="' + tr("quiz_q") + '">' +
      QUIZ_CATS.map(function (c) { return '<button type="button" data-c="' + c + '">' + CATS[c][lang] + '</button>'; }).join("") +
    '</div><div class="feedback" role="status" aria-live="polite"></div><div id="quiz-next-wrap"></div>';
  quiz.answered = false;
  box.querySelectorAll(".opts button").forEach(function (b) {
    b.addEventListener("click", function () {
      if (quiz.answered) return;
      quiz.answered = true;
      const ok = b.dataset.c === it.cat;
      if (ok) quiz.score++;
      box.querySelectorAll(".opts button").forEach(function (x) {
        x.disabled = true;
        if (x.dataset.c === it.cat) x.classList.add("right");
      });
      if (!ok) b.classList.add("wrong");
      box.querySelector(".feedback").textContent = (ok ? tr("quiz_right") : tr("quiz_wrong")) + " " + it.t[lang];
      const w = document.getElementById("quiz-next-wrap");
      w.innerHTML = '<button type="button" class="btn" id="quiz-next" style="margin-top:.8rem">' + tr("quiz_next") + '</button>';
      document.getElementById("quiz-next").focus();
      document.getElementById("quiz-next").addEventListener("click", function () { quiz.i++; renderQuiz(); });
    });
  });
}

/* ---------- myth cards, bars, reveal ---------- */
function initMyths() {
  document.querySelectorAll(".myth button").forEach(function (b) {
    b.addEventListener("click", function () {
      const open = b.getAttribute("aria-pressed") === "true";
      b.setAttribute("aria-pressed", String(!open));
      const front = b.querySelector(".front"), back = b.querySelector(".back");
      front.hidden = !open; back.hidden = open;
    });
  });
}
function initBars() {
  const fills = document.querySelectorAll(".bar-fill");
  if (!fills.length) return;
  const run = function (el) { el.style.width = el.dataset.w + "%"; };
  if (!("IntersectionObserver" in window)) { fills.forEach(run); return; }
  const io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }); }, { threshold: 0.4 });
  fills.forEach(function (f) { io.observe(f); });
}
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
  const io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.12 });
  els.forEach(function (e) { io.observe(e); });
}
function initTeamPhotos() {
  document.querySelectorAll(".avatar img").forEach(function (img) {
    img.addEventListener("error", function () { img.remove(); });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  buildChrome();
  initA11y();
  const s = document.getElementById("item-search");
  if (s) s.addEventListener("input", renderItems);
  initMyths(); initBars(); initReveal(); initTeamPhotos();
  applyLang();
});
