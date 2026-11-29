/* =========================================================
   لقطون — Laqtoon
   كل المحتوى اللي يتبدل موجود هنا فوق (الفيديوهات، الخدمات، النصوص)
   ========================================================= */

/* ---------- الشوريل السينمائي (أول قسم في الصفحة) ----------
   preview: مقطع قصير بدون صوت يخدم في الخلفية
   video:   الشوريل الكامل بالصوت (يتفتح لما تضغط "شاهد الشوريل كامل") */
const SHOWREEL = { video: "media/showreel.mp4", preview: "media/showreel-loop.mp4", poster: "media/showreel.jpg" };

/* ---------- الأعمال ----------
   الأصليات في مجلد videos — والنسخ المضغوطة للموقع في مجلد media.
   video:   الفيديو الكامل (ملف، أو رابط تيك توك / إنستغرام / يوتيوب / فيميو)
   preview: مقطع 6 ثواني بدون صوت يخدم على الكرت
   poster:  صورة الغلاف
   desc:    وصف المشروع (اختياري) — اكتبه انت، فاضي = ما يظهرش */
const WORKS = [
  /* ريلز — أدكس بنسخها المتلقطنة (موشن لقطون فوق الريل الأصلي) + عمرة أراك مكة */
  { category: "reels", title: { ar: "أدكس — خدمات في مكان واحد", en: "Adex — All in one app" },  video: "media/reel-adex7.mp4",  preview: "media/reel-adex7-preview.mp4",  poster: "media/reel-adex7.jpg",  vertical: true },
  { category: "reels", title: { ar: "أدكس — خصم أول مشوار", en: "Adex — First ride offer" },     video: "media/reel-adex5.mp4",  preview: "media/reel-adex5-preview.mp4",  poster: "media/reel-adex5.jpg",  vertical: true },
  { category: "reels", title: { ar: "أدكس — مندوب التوصيل", en: "Adex — Courier service" },      video: "media/reel-adexm2.mp4", preview: "media/reel-adexm2-preview.mp4", poster: "media/reel-adexm2.jpg", vertical: true },
  { category: "reels", title: { ar: "أراك مكة — عمرة", en: "Arak Makkah — Umrah" },              video: "media/reel-3.mp4",      preview: "media/reel-3-preview.mp4",      poster: "media/reel-3.jpg",      vertical: true },

  /* موشن جرافيك — الطولي أولاً ثم العرضي. الأصليات في D:\me\motion-lab و D:\me\j\شغل
     spec: true = تصميم تجريبي (مش شغل طلبته الشركة) — تظهر عليه علامة Spec */
  { category: "motion", title: { ar: "بلاي مود — بطاقة لكل شاشة", en: "Play Mood — A card for every screen" }, video: "media/motion-playmood.mp4", preview: "media/motion-playmood-preview.mp4", poster: "media/motion-playmood.jpg", vertical: true },
  { category: "motion", title: { ar: "أويا — أكاديمية الطيران", en: "OYA — Cabin crew academy" },  video: "media/motion-oya.mp4",       preview: "media/motion-oya-preview.mp4",       poster: "media/motion-oya.jpg",       vertical: true },
  { category: "motion", title: { ar: "منصة إدراك — أوترو", en: "Edrak — App outro" },          video: "media/motion-edrak.mp4",     preview: "media/motion-edrak-preview.mp4",     poster: "media/motion-edrak.jpg", flip: "media/motion-edrak-flip.mp4" },
  { category: "motion", title: { ar: "Adex — إعلان التطبيق", en: "Adex — App ad" },               video: "media/motion-adex.mp4",      preview: "media/motion-adex-preview.mp4",      poster: "media/motion-adex.jpg" },
  { category: "motion", title: { ar: "Mega Store — إعلان التطبيق", en: "Mega Store — App ad" },   video: "media/motion-megastore.mp4", preview: "media/motion-megastore-preview.mp4", poster: "media/motion-megastore.jpg" },
  { category: "motion", title: { ar: "البيك", en: "ALBAIK" }, spec: true,                         video: "media/motion-albaik.mp4",    preview: "media/motion-albaik-preview.mp4",    poster: "media/motion-albaik.jpg" },
  { category: "motion", title: { ar: "ChatGPT بالعربي", en: "ChatGPT in Arabic" }, spec: true,    video: "media/motion-chatgpt.mp4",   preview: "media/motion-chatgpt-preview.mp4",   poster: "media/motion-chatgpt.jpg" },

  /* سينمائي */
  { category: "cinematic", title: { ar: "سينمائي 01", en: "Cinematic 01" },   video: "media/cinematic-1.mp4", preview: "media/cinematic-1-preview.mp4", poster: "media/cinematic-1.jpg", vertical: true },
  { category: "cinematic", title: { ar: "سينمائي 02", en: "Cinematic 02" },   video: "media/cinematic-2.mp4", preview: "media/cinematic-2-preview.mp4", poster: "media/cinematic-2.jpg", vertical: true },
  { category: "cinematic", title: { ar: "سينمائي 03", en: "Cinematic 03" },   video: "media/cinematic-3.mp4", preview: "media/cinematic-3-preview.mp4", poster: "media/cinematic-3.jpg", vertical: true },
  { category: "cinematic", title: { ar: "ريكسونا", en: "Rexona" },           video: "media/commercial.mp4",  preview: "media/commercial-preview.mp4",  poster: "media/commercial-cover.jpg", vertical: true },
];

/* ---------- الخدمات (نفس ترتيب الأقسام في الأعمال) ----------
   cover: الكرت ياخذ غلافه ومعاينته من المشروع اللي ترتيبه هذا في WORKS */
const SERVICES = [
  { id: "reels", cover: 0,
    ar: ["مونتاج ريلز", "محتوى قصير احترافي لريلز إنستغرام، تيك توك، ويوتيوب شورتس — إيقاع سريع يشد من أول ثانية."],
    en: ["Reels Editing", "Professional short-form content for Instagram Reels, TikTok and YouTube Shorts — fast pacing that hooks from the first second."] },
  { id: "motion", cover: 4,
    ar: ["موشن جرافيك", "إعلانات تطبيقات، تحريك لوقو، وفيديوهات موشن بحركة ناعمة وصوت مدروس."],
    en: ["Motion Graphics", "App ads, logo animations and motion videos with smooth movement and crafted sound."] },
  { id: "cinematic", cover: 10,
    ar: ["مونتاج سينمائي", "سرد سينمائي، جو، تصميم صوت، تلوين، ولقطات متقنة تعطي فيديوك إحساس الأفلام."],
    en: ["Cinematic Editing", "Cinematic storytelling, atmosphere, sound design, color grading and polished visual sequences."] },
];

/* ---------- أبرز العملاء ----------
   الشعارات في assets/clients: كلها بدون خلفية ومقصوصة. r = عرض الشعار ÷ طوله،
   والموقع يحسب منها الحجم باش كل الشعارات تبان بنفس الحجم للعين (العريض يقصر، المربع يصغر).
   creators = صناع المحتوى: صورهم في دوائر صغيرة جنب بعض */
const CLIENTS = [
  { ar: "أدكس", en: "Adex", logo: "adex.png", r: 5.0 },
  { ar: "ريكسونا", en: "Rexona", logo: "rexona.svg", r: 1.02 },
  { ar: "بلاي مود", en: "Play Mood", logo: "playmood.png", r: 1.265 },
  { ar: "أويا للطيران", en: "Fly OYA", logo: "oya.svg", r: 3.166 },
  { ar: "ميجا ستور", en: "Mega Store", logo: "megastore.png", r: 1.469 },
  { ar: "EFES", en: "EFES", logo: "efes.png", r: 1.369 },
  { ar: "مجموعة التقدم", en: "Al-Takaddom Group", logo: "takaddum.png", r: 1.038 },
  { ar: "باتركس", en: "Pattrix", logo: "pattrix.png", r: 4.262 },
  { ar: "بابار", en: "BABAR", logo: "babar.png", r: 1.154 },
  { ar: "سمو للدعاية", en: "Sumuw Creative Agency", logo: "sumuw.png", r: 1.777 },
  { ar: "المراعي الخصبة", en: "Almarai Al-Khasiba", logo: "almarai.png", r: 0.731 },
  { ar: "الأشقاء للبلاستيك", en: "Alasheka Plast", logo: "asheqa.png", r: 1.908 },
  { ar: "المنهل", en: "Al-Manhal", logo: "manhal.png", r: 0.892 },
  { ar: "سبارو", en: "Sparrow", logo: "sparrow.png", r: 1.281 },
  { ar: "أراك مكة", en: "Arak Makkah", logo: "arak.png", r: 1.115 },
  { ar: "مصنع الأسرة", en: "Al-Osra", logo: "osra.png", r: 1.262 },
  { ar: "أسلوب للخدمات الإعلانية", en: "Uslub", logo: "uslub.png", r: 1.588 },
  { ar: "النور للبصريات", en: "Al Noor Optical Center", logo: "nour.png", r: 1.708 },
  { ar: "فيفوريت", en: "Favoritt", logo: "favorite.png", r: 5.474 },
  { ar: "درب فت", en: "DripFit", logo: "dripfit.png", r: 1.515 },
  { ar: "B.A Growth", en: "B.A Growth", logo: "bagrowth.png", r: 1.138 },
];
const CREATORS = [
  { ar: "ميمو", en: "Memo", photo: "memo.png" },
  { ar: "رواد فيلم", en: "Rawad Film", photo: "rawad.png" },
];

const STEPS = [
  { ar: ["الرؤية", "تبعتلي فكرتك والهدف من الفيديو."],         en: ["Brief", "You share your idea and goals."] },
  { ar: ["التخطيط", "نتفقوا على الستايل، المدة، والسعر."],      en: ["Plan", "We agree on style, length and price."] },
  { ar: ["المونتاج", "نخدم على الفيديو ونبعتلك نسخة أولى."],    en: ["Edit", "I edit and send you a first cut."] },
  { ar: ["التسليم", "تعديلاتك، وبعدها التسليم بأعلى جودة."],    en: ["Deliver", "Your revisions, then final high-quality export."] },
];

/* ---------- النصوص ---------- */
const I18N = {
  ar: {
    "brand": "لقطون",
    "nav.work": "أعمالي", "nav.services": "الخدمات", "nav.about": "من أنا", "nav.contact": "تواصل",
    "cta.short": "ابدأ مشروعك",
    "hero.tag": "الشوريل السينمائي",
    "hero.title": 'كل لقطة<br><span class="accent">تحكي قصة.</span>',
    "hero.lead": "مختارات من شغلي في المونتاج السينمائي — قصة، جو، صوت، وتلوين.",
    "hero.play": "شاهد الشوريل كامل", "hero.services": "خدماتي",
    "stats.years": "سنين خبرة", "stats.projects": "مشروع منجز", "stats.clients": "عميل",
    "services.eyebrow": "الخدمات", "services.title": "ثلاث خدمات، ستايل واحد",
    "services.explore": "شوف الأعمال",
    "work.eyebrow": "البورتفوليو", "work.title": "أعمالي",
    "work.all": "الكل", "work.projects": n => n === 1 ? "مشروع واحد" : `${n} مشاريع`,
    "work.featured": "مشروع مميز",
    "work.spec": "Spec", "work.specTitle": "تصميم تجريبي — مش شغل طلبته الشركة",
    "work.more": n => `شوف الكل (${n})`, "work.less": "عرض أقل",
    "work.featuredText": "فيديو إعلاني من مونتاج لقطون.",
    "work.watchAd": "شاهد الإعلان", "work.orderAd": "اطلب إعلان لمشروعك",
    "clients.eyebrow": "العملاء", "clients.title": "أبرز العملاء", "clients.creators": "صناع محتوى",
    "process.eyebrow": "طريقة الشغل", "process.title": "من الفكرة للتسليم في 4 خطوات",
    "about.eyebrow": "من أنا", "about.title": "مونتير شغوف بالتفاصيل",
    "about.stills": "لقطات من أعمالي السينمائية",
    "about.text": "أنا لقطون، مونتير بخبرة 4 سنين في مونتاج الريلز والفيديوهات السينمائية والإعلانات. خدمت مع أكثر من 25 عميل ونفذت أكثر من 200 مشروع. هدفي إن كل فيديو يطلع بإيقاع يشد، وصورة نظيفة، وقصة توصل للناس.",
    "contact.eyebrow": "تواصل", "contact.title": "عندك فيديو يحتاج لمسة؟",
    "contact.lead": "ابعتلي فكرتك وخلينا نحكوا على التفاصيل والسعر.",
    "contact.whatsapp": "راسلني على واتساب",
    "contact.copy": "انسخ الرقم", "contact.copied": "تم النسخ ✓",
    "wa.title": "تيك توك ما يسمحش بفتح واتساب", "wa.copy": "انسخ رقم الواتساب",
    "wa.step1": "انسخ الرقم وافتح واتساب، وابعتلي رسالة على طول",
    "wa.step2": "أو اضغط ⋯ فوق واختار «فتح في المتصفح»، وبعدها اضغط زر الواتساب",
    "wa.close": "سكّر",
    "contact.inapp": "لو واتساب ما فتحش: اضغط ⋯ فوق واختار «فتح في المتصفح»، أو انسخ الرقم.",
    "footer.made": "صُنع بشغف ✦ كل لقطة تحكي قصة",
    "modal.soon": "الفيديو حيكون هنا قريباً 🎬",
  },
  en: {
    "brand": "Laqtoon",
    "nav.work": "Work", "nav.services": "Services", "nav.about": "About", "nav.contact": "Contact",
    "cta.short": "Start a project",
    "hero.tag": "Cinematic Showreel",
    "hero.title": 'Every shot<br><span class="accent">tells a story.</span>',
    "hero.lead": "A selection of my cinematic editing — story, atmosphere, sound and color.",
    "hero.play": "Watch full showreel", "hero.services": "My services",
    "stats.years": "Years of experience", "stats.projects": "Projects delivered", "stats.clients": "Clients",
    "services.eyebrow": "Services", "services.title": "Three services, one signature style",
    "services.explore": "Explore work",
    "work.eyebrow": "Portfolio", "work.title": "Selected work",
    "work.all": "All", "work.projects": n => n === 1 ? "1 project" : `${n} projects`,
    "work.featured": "Featured project",
    "work.spec": "Spec", "work.specTitle": "Spec work — not commissioned by the brand",
    "work.more": n => `Show all (${n})`, "work.less": "Show less",
    "work.featuredText": "An advertising video edited by Laqtoon.",
    "work.watchAd": "Watch the ad", "work.orderAd": "Get an ad for your brand",
    "clients.eyebrow": "Clients", "clients.title": "Key clients", "clients.creators": "Content creators",
    "process.eyebrow": "Process", "process.title": "From idea to delivery in 4 steps",
    "about.eyebrow": "About", "about.title": "An editor obsessed with details",
    "about.stills": "Stills from my cinematic work",
    "about.text": "I'm Laqtoon, a video editor with 4 years of experience in reels, cinematic edits and commercials. I've worked with 25+ clients and delivered 200+ projects. My goal: every video has a gripping rhythm, a clean look, and a story that connects.",
    "contact.eyebrow": "Contact", "contact.title": "Got a video that needs magic?",
    "contact.lead": "Send me your idea and let's talk details and pricing.",
    "contact.whatsapp": "Message me on WhatsApp",
    "contact.copy": "Copy number", "contact.copied": "Copied ✓",
    "wa.title": "TikTok doesn't allow opening WhatsApp", "wa.copy": "Copy WhatsApp number",
    "wa.step1": "Copy the number, open WhatsApp and send me a message",
    "wa.step2": "Or tap ⋯ at the top, choose “Open in browser”, then tap the WhatsApp button",
    "wa.close": "Close",
    "contact.inapp": "If WhatsApp didn't open: tap ⋯ at the top and choose “Open in browser”, or copy the number.",
    "footer.made": "Made with passion ✦ Every shot tells a story",
    "modal.soon": "Video coming soon 🎬",
  },
};

/* =========================================================
   المنطق — ما تحتاجش تبدل حاجة تحت هذا السطر
   ========================================================= */
let lang = "ar";
let activeFilter = "all";
let motionExpanded = false;
const MOTION_LIMIT = 7;
try { lang = localStorage.getItem("laqtoon-lang") || "ar"; } catch (e) {}

const $ = (s, el = document) => el.querySelector(s);
const t = k => I18N[lang][k];
const PLAY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
const ARROW = '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/* متصفحات التطبيقات (تيك توك، إنستغرام، فيسبوك، سناب) تفتح أي فيديو يشتغل وحده في شاشة كاملة،
   فيها ما نشغلوش حتى فيديو تلقائياً — الزبون يضغط ويتفرج بالصوت والجودة الكاملة */
const inAppBrowser = /musical_ly|trill_|TikTok|Bytedance|Instagram|FBAN|FBAV|FB_IAB|Snapchat/i.test(navigator.userAgent);
let noAutoplay = reduceMotion || inAppBrowser;
try { if (sessionStorage.getItem("laqtoon-no-autoplay")) noAutoplay = true; } catch (e) {}
const canHover = window.matchMedia("(hover: hover)").matches;
const ORDER = SERVICES.map(s => s.id);
const serviceName = id => SERVICES.find(s => s.id === id)[lang][0];

/* --- تحليل رابط الفيديو --- */
function parseVideo(src) {
  if (!src) return null;
  let m = src.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/) || src.match(/^([\w-]{11})$/);
  if (m) return { type: "youtube", id: m[1] };
  m = src.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (m) return { type: "vimeo", id: m[1] };
  m = src.match(/tiktok\.com\/.*\/video\/(\d+)/);
  if (m) return { type: "tiktok", id: m[1], vertical: true };
  m = src.match(/instagram\.com\/(?:[\w.]+\/)?(?:reel|reels|p)\/([\w-]+)/);
  if (m) return { type: "instagram", id: m[1], vertical: true };
  return { type: "file", src };
}

/* غلاف + معاينة (تشتغل لما تعدي الماوس، أو لما يبان الكرت في الموبايل) */
function mediaHTML(w) {
  const poster = w.poster ? `<img src="${w.poster}" alt="" loading="lazy" decoding="async">` : "";
  const preview = w.preview ? `<video muted loop playsinline webkit-playsinline disablepictureinpicture preload="none" data-src="${w.preview}"></video>` : "";
  return poster + preview;
}

/* --- الترجمة --- */
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const v = t(el.dataset.i18n); if (typeof v === "string") el.textContent = v;
  });
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const v = t(el.dataset.i18nHtml); if (v) el.innerHTML = v;
  });
  $("#langToggle").textContent = lang === "ar" ? "EN" : "ع";
  renderServices(); renderFilters(); renderWork(); renderClients(); renderSteps();
}

/* --- الخدمات --- */
function renderServices() {
  $("#servicesList").innerHTML = SERVICES.map(s => {
    const cover = WORKS[s.cover];
    const count = WORKS.filter(w => w.category === s.id).length;
    return `
      <a class="svc reveal" href="#work/${s.id}" data-preview>
        <div class="svc__media">${cover ? mediaHTML(cover) : ""}
          <span class="chip chip--dark">${t("work.projects")(count)}</span>
        </div>
        <div class="svc__body">
          <h3>${s[lang][0]}</h3>
          <p>${s[lang][1]}</p>
          <span class="svc__cta">${t("services.explore")} ${ARROW}</span>
        </div>
      </a>`;
  }).join("");
  observeReveal(); observePreviews();
}

/* --- الأعمال --- */
function renderFilters() {
  const tabs = [["all", t("work.all")], ...ORDER.map(id => [id, serviceName(id)])];
  $("#filters").innerHTML = tabs.map(([k, label]) =>
    `<button class="filter${k === activeFilter ? " is-active" : ""}" data-filter="${k}" role="tab" aria-selected="${k === activeFilter}">${label}</button>`
  ).join("");
}

function videoCard(w, wide) {
  const i = WORKS.indexOf(w);
  const cls = "vcard" + (wide ? " vcard--wide" : "") + (wide && w.vertical ? " vcard--fit" : "");
  const spec = w.spec ? `<span class="chip chip--dark vcard__chip" title="${t("work.specTitle")}">${t("work.spec")}</span>` : "";
  return `
    <article class="${cls}" data-index="${i}" data-preview tabindex="0" role="button" aria-label="${w.title[lang]}">
      ${mediaHTML(w)}${spec}
      <div class="vcard__play"><span>${PLAY_ICON}</span></div>
      <h4 class="vcard__title">${w.title[lang]}</h4>
    </article>`;
}

function featuredBlock(w) {
  const i = WORKS.indexOf(w);
  const desc = (w.desc && w.desc[lang]) || t("work.featuredText");
  return `
    <div class="feature">
      <div class="feature__media vcard" data-index="${i}" data-preview tabindex="0" role="button" aria-label="${w.title[lang]}">
        ${mediaHTML(w)}
        <div class="vcard__play is-visible"><span>${PLAY_ICON}</span></div>
      </div>
      <div class="feature__body">
        <span class="chip chip--accent">${t("work.featured")}</span>
        <span class="feature__kicker">${serviceName(w.category)}</span>
        <h3 class="feature__title">${w.client || w.title[lang]}</h3>
        <p>${desc}</p>
        <div class="feature__cta">
          <button type="button" class="btn btn--light" data-play="${i}">${PLAY_ICON}<span>${t("work.watchAd")}</span></button>
          <a href="#contact" class="btn btn--glass">${t("work.orderAd")}</a>
        </div>
      </div>
    </div>`;
}

function renderWork() {
  const ids = activeFilter === "all" ? ORDER : [activeFilter];
  $("#workGroups").innerHTML = ids.map(id => {
    const items = WORKS.filter(w => w.category === id);
    if (!items.length) return "";
    const s = SERVICES.find(x => x.id === id);
    let body;
    if (items.length === 1) body = featuredBlock(items[0]);
    else if (id === "motion") {
      /* الموشن: الطولي فوق في صف لحاله، والعرضي تحته في كروت عريضة. أول 6 بس لين يضغط "شوف الكل" */
      const shown = motionExpanded || activeFilter === "motion" ? items : items.slice(0, MOTION_LIMIT);
      const tall = shown.filter(w => w.vertical), wide = shown.filter(w => !w.vertical);
      const more = items.length > MOTION_LIMIT && activeFilter !== "motion"
        ? `<button type="button" class="btn btn--ghost work-more" data-more>${motionExpanded ? t("work.less") : t("work.more")(items.length)}</button>` : "";
      body = (tall.length ? `<div class="vgrid vgrid--tall">${tall.map(w => videoCard(w)).join("")}</div>` : "")
           + (wide.length ? `<div class="vgrid vgrid--wide">${wide.map(w => videoCard(w, true)).join("")}</div>` : "") + more;
    }
    else body = `<div class="vgrid${items.length === 4 ? " vgrid--4" : ""}">${items.map(w => videoCard(w)).join("")}</div>`;
    return `
      <div class="work-group" id="group-${id}">
        <div class="work-group__head">
          <h3>${s[lang][0]}</h3>
          <span class="work-group__count">${t("work.projects")(items.length)}</span>
        </div>
        ${body}
      </div>`;
  }).join("");
  observePreviews();
}

function renderClients() {
  /* حجم موحد للعين: نفس المساحة لكل شعار، مع حد أقصى للعرض والطول */
  const AREA = 8200, MAX_W = 190, MAX_H = 84;
  const size = r => {
    let w = Math.sqrt(AREA * r), h = w / r;
    if (w > MAX_W) { w = MAX_W; h = w / r; }
    if (h > MAX_H) { h = MAX_H; w = h * r; }
    return [Math.round(w), Math.round(h)];
  };
  const logos = CLIENTS.filter(c => c.logo).map(c => {
    const [w, h] = size(c.r);
    return `<li class="client reveal" title="${c[lang]}">
      <img src="assets/clients/${c.logo}" alt="${c[lang]}" style="--w:${w};--h:${h}" loading="lazy" decoding="async" onerror="this.closest('li').remove()">
    </li>`;
  }).join("");
  const creators = CREATORS.length ? `<li class="client client--creators reveal">
      <div class="creators">${CREATORS.map(c => `<img src="assets/clients/${c.photo}" alt="${c[lang]}" title="${c[lang]}" loading="lazy" decoding="async">`).join("")}</div>
      <span>${t("clients.creators")}</span>
    </li>` : "";
  $("#clientsList").innerHTML = logos + creators;
  observeReveal();
}

function renderSteps() {
  $("#stepsList").innerHTML = STEPS.map(s => `
    <li class="step reveal"><h3>${s[lang][0]}</h3><p>${s[lang][1]}</p></li>`).join("");
  observeReveal();
}

function setFilter(f, scroll) {
  activeFilter = ORDER.includes(f) ? f : "all";
  renderFilters(); renderWork();
  if (scroll) $("#work").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
}

/* --- معاينات الفيديو --- */
function playPreview(el) {
  const v = el.querySelector("video[data-src]"); if (!v || noAutoplay) return;
  if (!v.src) v.src = v.dataset.src;
  v.play().then(() => el.classList.add("is-playing")).catch(() => {});
}
function stopPreview(el) {
  const v = el.querySelector("video[data-src]"); if (!v) return;
  v.pause(); el.classList.remove("is-playing");
}

/* المعاينات تخدم بس بالماوس (كمبيوتر). في الموبايل الكروت تعرض الغلاف، والزبون يضغط ويتفرج —
   لأن بعض متصفحات التطبيقات (زي تيك توك) تفتح أي فيديو يخدم وحده في شاشة كاملة */
function observePreviews() {}
if (canHover) {
  document.addEventListener("mouseover", e => {
    const el = e.target.closest("[data-preview]"); if (el && !el.contains(e.relatedTarget)) playPreview(el);
  });
  document.addEventListener("mouseout", e => {
    const el = e.target.closest("[data-preview]"); if (el && !el.contains(e.relatedTarget)) stopPreview(el);
  });
}

/* --- نافذة الفيديو --- */
function openVideo(src, vertical) {
  const v = parseVideo(src);
  let html;
  if (!v) html = `<div class="modal__empty">${t("modal.soon")}</div>`;
  else if (v.type === "youtube") html = `<iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe>`;
  else if (v.type === "vimeo") html = `<iframe src="https://player.vimeo.com/video/${v.id}?autoplay=1" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
  else if (v.type === "tiktok") html = `<iframe src="https://www.tiktok.com/embed/v2/${v.id}" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe>`;
  else if (v.type === "instagram") html = `<iframe src="https://www.instagram.com/reel/${v.id}/embed" allowfullscreen scrolling="no"></iframe>`;
  else html = `<video src="${v.src}" dir="ltr" controls autoplay playsinline></video>`;
  $("#modalFrame").innerHTML = html;
  // الفيديوهات الطولية (ريلز/تيك توك) تتعرض بالطول
  const vid = $("#modalFrame video");
  const setVertical = on => $("#modal").classList.toggle("is-vertical", on);
  setVertical(!!(vertical || (v && v.vertical)));
  if (vid) {
    vid.addEventListener("loadedmetadata", () => setVertical(vid.videoHeight > vid.videoWidth));
    vid.addEventListener("webkitbeginfullscreen", ltrForFullscreen);
    vid.addEventListener("webkitendfullscreen", restoreDir);
    if (isIOS && !canHover) ltrForFullscreen();   // آيفون: التيك توك يفتحه شاشة كاملة فوراً
  }
  $("#modal").classList.add("is-open");
  $("#modal").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  heroVideo.pause();
  $(".modal__close").focus();
}

/* مشغّل الشاشة الكاملة في آيفون (داخل تيك توك) يقلب الفيديو زي المراية لما الصفحة عربية (RTL).
   وقت الشاشة الكاملة نخلّوا الصفحة LTR، ونرجعوها لما يتسكّر الفيديو */
let savedDir = null;
function ltrForFullscreen() {
  if (savedDir === null) savedDir = document.documentElement.dir;
  document.documentElement.dir = "ltr";
}
function restoreDir() {
  if (savedDir !== null) { document.documentElement.dir = savedDir; savedDir = null; }
}
["fullscreenchange", "webkitfullscreenchange"].forEach(ev => document.addEventListener(ev, () => {
  const fs = document.fullscreenElement || document.webkitFullscreenElement;
  if (fs && fs.closest && fs.closest("#modalFrame")) ltrForFullscreen(); else if (!fs) restoreDir();
}));

function closeVideo() {
  restoreDir();
  if (!$("#modal").classList.contains("is-open")) return;
  $("#modal").classList.remove("is-open");
  $("#modal").setAttribute("aria-hidden", "true");
  $("#modalFrame").innerHTML = "";
  document.body.style.overflow = "";
  if (heroVisible) startHero();
}
/* تيك توك في آيفون لغته عربي يقلب مشغّل الشاشة الكاملة زي المراية (فيديو وأرقام).
   نبعتوله نسخة مقلوبة مسبقاً (flip) فيرجع يبان صح. الباقي ياخذوا النسخة العادية.
   تجربة على إدراك أولاً — لو نجحت نعمموها على كل الفيديوهات */
const mirroredPlayer = () => isIOS && isTikTok && (navigator.languages || [navigator.language]).some(l => /^ar/i.test(l || ""));
const openWork = i => {
  const w = WORKS[i], flip = w.flip && mirroredPlayer();
  openVideo(flip ? w.flip : w.video, w.vertical);
  if (flip) $("#modalFrame").insertAdjacentHTML("beforeend", '<span class="flip-mark">↔</span>');   // علامة مؤقتة للتجربة
};

/* --- ظهور العناصر مع السكرول --- */
const io = "IntersectionObserver" in window
  ? new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
    }), { threshold: 0.15 })
  : null;
function observeReveal() {
  document.querySelectorAll(".reveal:not(.is-visible)").forEach(el => io ? io.observe(el) : el.classList.add("is-visible"));
}

/* --- الشوريل في الخلفية: يخدم بس لما يكون ظاهر --- */
const heroVideo = $("#heroVideo");
let heroVisible = true;
function startHero() {
  if (noAutoplay) return;
  if (!heroVideo.src) heroVideo.src = SHOWREEL.preview;
  heroVideo.play().then(() => { if (heroVideo.webkitDisplayingFullscreen) blockAutoplay(); }).catch(() => {});
}

/* حماية: لو المتصفح حاول يفتح الشوريل في شاشة كاملة وحده، نسكروا الشاشة الكاملة
   ونرجعوا لصورة الغلاف، وما نشغلوش حتى فيديو تلقائياً بعدها */
function blockAutoplay() {
  noAutoplay = true;
  try { sessionStorage.setItem("laqtoon-no-autoplay", "1"); } catch (e) {}
  try { heroVideo.webkitExitFullscreen && heroVideo.webkitExitFullscreen(); } catch (e) {}
  try { if (document.fullscreenElement === heroVideo) document.exitFullscreen(); } catch (e) {}
  heroVideo.pause();
  heroVideo.removeAttribute("src");
  heroVideo.load();
}
heroVideo.addEventListener("webkitbeginfullscreen", blockAutoplay);
heroVideo.addEventListener("enterpictureinpicture", blockAutoplay);
["fullscreenchange", "webkitfullscreenchange"].forEach(ev => document.addEventListener(ev, () => {
  const fs = document.fullscreenElement || document.webkitFullscreenElement;
  if (fs === heroVideo) blockAutoplay();
}));
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => {
    heroVisible = e.isIntersecting;
    heroVisible && !$("#modal").classList.contains("is-open") ? startHero() : heroVideo.pause();
  }, { threshold: 0.2 }).observe($("#showreel"));
} else startHero();
$("#playReel").addEventListener("click", () => openVideo(SHOWREEL.video, false));

/* --- واتساب ---
   متصفحات التطبيقات (تيك توك خاصة) تمنع النوافذ الجديدة وروابط التطبيقات، فالزر ما يفتح شي.
   في الموبايل: نفتحوا تطبيق واتساب مباشرة (Android بـ intent، iPhone بـ whatsapp://)،
   ولو ما انفتحش خلال لحظة نمشوا لـ wa.me في نفس الصفحة. والرقم ظاهر تحت الزر مع زر نسخ. */
const WA_PHONE = "218916818292";
const waWeb = `https://wa.me/${WA_PHONE}`;
const isAndroid = /Android/i.test(navigator.userAgent);
const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
const isTikTok = /musical_ly|trill_|TikTok|Bytedance/i.test(navigator.userAgent);
const waBtn = $("#whatsappBtn");
function openWaSheet() {
  $("#waSheet").hidden = false;
  document.body.style.overflow = "hidden";
  $("#waSheetCopy").focus();
}
function closeWaSheet() {
  $("#waSheet").hidden = true;
  if (!$("#modal").classList.contains("is-open")) document.body.style.overflow = "";
}
document.querySelectorAll("[data-sheet-close]").forEach(el => el.addEventListener("click", closeWaSheet));
if (!canHover) waBtn.removeAttribute("target");   // في الموبايل نفس الصفحة، مش نافذة جديدة
if (inAppBrowser) $("#inAppHint").hidden = false;
waBtn.addEventListener("click", e => {
  if (canHover) return;                             // الكمبيوتر: الرابط العادي يكفي
  e.preventDefault();
  if (isTikTok) return openWaSheet();               // تيك توك يمنع واتساب نهائياً: نعرضوا الرقم للنسخ
  const app = isAndroid
    ? `intent://send/?phone=${WA_PHONE}#Intent;scheme=whatsapp;package=com.whatsapp;S.browser_fallback_url=${encodeURIComponent(waWeb)};end`
    : `whatsapp://send?phone=${WA_PHONE}`;
  let left = false;
  const onHide = () => { left = true; };
  document.addEventListener("visibilitychange", onHide, { once: true });
  window.addEventListener("pagehide", onHide, { once: true });
  location.href = app;
  setTimeout(() => {                                // ما انفتحش التطبيق؟ نجربوا رابط الويب
    if (!left && document.visibilityState === "visible") {
      if (inAppBrowser) openWaSheet();              // متصفح تطبيق منع الفتح
      else location.href = waWeb;
      $("#inAppHint").hidden = false;
    }
  }, isIOS ? 1500 : 1200);
});
async function copyPhone(b) {
  const num = "+" + WA_PHONE;
  try { await navigator.clipboard.writeText(num); }
  catch (err) {                                     // متصفحات قديمة/داخلية بدون clipboard API
    const ta = document.createElement("textarea"); ta.value = num; ta.setAttribute("readonly", "");
    ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e2) {} ta.remove();
  }
  const label = b.textContent;
  b.textContent = t("contact.copied");
  setTimeout(() => { b.textContent = label; }, 1800);
}
$("#copyPhone").addEventListener("click", e => copyPhone(e.currentTarget));
$("#waSheetCopy").addEventListener("click", e => copyPhone(e.currentTarget));

/* --- الأحداث --- */
$("#langToggle").addEventListener("click", () => {
  lang = lang === "ar" ? "en" : "ar";
  try { localStorage.setItem("laqtoon-lang", lang); } catch (e) {}
  applyLang();
});

$("#filters").addEventListener("click", e => {
  const b = e.target.closest("[data-filter]"); if (!b) return;
  history.replaceState(null, "", b.dataset.filter === "all" ? "#work" : `#work/${b.dataset.filter}`);
  setFilter(b.dataset.filter, false);
});

$("#workGroups").addEventListener("click", e => {
  if (e.target.closest("[data-more]")) {
    motionExpanded = !motionExpanded; renderWork();
    if (!motionExpanded) $("#group-motion").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    return;
  }
  const b = e.target.closest("[data-play]"); if (b) return openWork(b.dataset.play);
  const c = e.target.closest("[data-index]"); if (c) openWork(c.dataset.index);
});
$("#workGroups").addEventListener("keydown", e => {
  const c = e.target.closest("[data-index]");
  if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openWork(c.dataset.index); }
});

/* روابط الخدمات (#work/reels ...) — تخدم حتى مع زر الرجوع في المتصفح */
function handleHash() {
  const m = location.hash.match(/^#work\/(\w+)/);
  if (m) setFilter(m[1], true);
}
window.addEventListener("hashchange", handleHash);

document.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeVideo));
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeVideo(); closeWaSheet(); } });

const menuBtn = $("#menuToggle"), nav = $("#nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", e => {
  if (e.target.tagName === "A") { nav.classList.remove("is-open"); menuBtn.setAttribute("aria-expanded", "false"); }
});

/* هيدر + تمييز القسم الحالي في القائمة */
const header = $("#header");
const sections = ["services", "work", "about", "contact"].map(id => document.getElementById(id));
window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 10);
  const y = window.scrollY + window.innerHeight / 3;
  let current = "";
  sections.forEach(s => { if (s.offsetTop <= y) current = s.id; });
  nav.querySelectorAll("a").forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + current));
}, { passive: true });

$("#year").textContent = new Date().getFullYear();
applyLang();
handleHash();
