const SOURCES = [
  // ---------- RSS / news sites ----------
  { id: "ynet-news", publisher: "ynet", name: "ynet", kind: "site", adapter: "rss", url: "https://www.ynet.co.il/Integration/StoryRss2.xml", home: "https://www.ynet.co.il/news", language: "he", verified: true },

  { id: "walla-news", publisher: "walla", name: "וואלה חדשות", kind: "site", adapter: "rss", url: "https://rss.walla.co.il/feed/1?type=main", home: "https://news.walla.co.il/", language: "he", verified: true },

  { id: "globes-all", publisher: "globes", name: "גלובס", kind: "site", adapter: "rss", url: "https://www.globes.co.il/webservice/rss/rssfeeder.asmx/FeederNode?iID=2", home: "https://www.globes.co.il/", language: "he", verified: true },

  { id: "timesofisrael", publisher: "timesofisrael", name: "Times of Israel", kind: "site", adapter: "rss", url: "https://www.timesofisrael.com/feed/", home: "https://www.timesofisrael.com/", language: "en", verified: true },
  { id: "jpost-breaking", publisher: "jpost", name: "Jerusalem Post Breaking", kind: "site", adapter: "rss", url: "https://www.jpost.com/rss/rssfeedsheadlines.aspx", home: "https://www.jpost.com/breaking-news", language: "en", verified: true },

  { id: "kikar-latest", publisher: "kikar", name: "כיכר השבת", kind: "site", adapter: "rss", url: "https://a.kikar.co.il/v1/rss/articles/latest/rss2", home: "https://www.kikar.co.il/", language: "he", verified: true },

  // ---------- HTML/JSON-LD fallbacks: source is only exposed if live items are actually parsed ----------
  { id: "israelhayom-news", publisher: "israelhayom", name: "ישראל היום", kind: "site", adapter: "jsonld", url: "https://www.israelhayom.co.il/israelnow", home: "https://www.israelhayom.co.il/israelnow", language: "he", verified: true },
  { id: "n12-breaking", publisher: "n12", name: "N12 מבזקים", kind: "site", adapter: "jsonld", url: "https://www.n12.co.il/Tagit/%D7%9E%D7%91%D7%96%D7%A7", home: "https://www.n12.co.il/Tagit/%D7%9E%D7%91%D7%96%D7%A7", language: "he", verified: true },
  { id: "kan-headlines", publisher: "kan", name: "כאן חדשות", kind: "site", adapter: "jsonld", url: "https://www.kan.org.il/headlines/", home: "https://www.kan.org.il/headlines/", language: "he", verified: true },
  { id: "now14-breaking", publisher: "now14", name: "עכשיו 14 מבזקים", kind: "site", adapter: "jsonld", url: "https://www.c14.co.il/news-flash", home: "https://www.c14.co.il/news-flash", language: "he", verified: true },
  { id: "0404", publisher: "0404", name: "חדשות 04", kind: "site", adapter: "jsonld", url: "https://0404.co.il/", home: "https://0404.co.il/", language: "he", verified: true },
  { id: "bhol-breaking", publisher: "bhol", name: "בחדרי חרדים מבזקים", kind: "site", adapter: "jsonld", url: "https://www.bhol.co.il/newsflash", home: "https://www.bhol.co.il/newsflash", language: "he", verified: true },
  { id: "bhol-news", publisher: "bhol", name: "בחדרי חרדים", kind: "site", adapter: "jsonld", url: "https://www.bhol.co.il/categories/1072/", home: "https://www.bhol.co.il/categories/1072/", language: "he", verified: true },
  { id: "jdn", publisher: "jdn", name: "JDN", kind: "site", adapter: "jsonld", url: "https://www.jdn.co.il/", home: "https://www.jdn.co.il/", language: "he", verified: true },


  // ---------- Official institutional sources (direct public pages) ----------
  { id: "govil-news", publisher: "govil", name: "Gov.il חדשות הממשלה", kind: "site", adapter: "htmlnews", url: "https://www.gov.il/he/collectors/news", home: "https://www.gov.il/he/collectors/news", language: "he", verified: true, official: true },
  { id: "boi-press", publisher: "boi", name: "בנק ישראל - הודעות לעיתונות", kind: "site", adapter: "htmlnews", url: "https://www.boi.org.il/publications/pressreleases/", home: "https://www.boi.org.il/publications/pressreleases/", language: "he", verified: true, official: true },
  { id: "knesset-press", publisher: "knesset", name: "הכנסת - חדשות הכנסת", kind: "site", adapter: "htmlnews", url: "https://main.knesset.gov.il/News/PressReleases/Pages/default.aspx", home: "https://main.knesset.gov.il/News/PressReleases/Pages/default.aspx", language: "he", verified: true, official: true, defaultCategory: "politics" },
  { id: "iaa-updates", publisher: "iaa", name: "רשות שדות התעופה - עדכונים", kind: "site", adapter: "htmlnews", url: "https://www.iaa.gov.il/airports/ben-gurion/notifications-and-updates/", home: "https://www.iaa.gov.il/airports/ben-gurion/notifications-and-updates/", language: "he", verified: true, official: true },

  // ---------- Telegram public preview pages ----------
  { id: "tg-health", publisher: "health", name: "משרד הבריאות", kind: "telegram", adapter: "telegram", url: "https://t.me/s/MOHreport", home: "https://t.me/MOHreport", language: "he", verified: true, official: true },
  { id: "tg-idf", publisher: "idf", name: "צה״ל - הערוץ הרשמי", kind: "telegram", adapter: "telegram", url: "https://t.me/s/idf_telegram", home: "https://t.me/idf_telegram", language: "he", verified: true, official: true, defaultCategory: "security" },
  { id: "tg-homefront", publisher: "homefront", name: "פיקוד העורף", kind: "telegram", adapter: "telegram", url: "https://t.me/s/PikudHaOref_all", home: "https://t.me/PikudHaOref_all", language: "he", verified: true, official: true, defaultCategory: "security" },
  { id: "tg-police", publisher: "police", name: "משטרת ישראל", kind: "telegram", adapter: "telegram", url: "https://t.me/s/israelpoliceforce", home: "https://t.me/israelpoliceforce", language: "he", verified: true, official: true },
  { id: "tg-mda", publisher: "mda", name: "מגן דוד אדום", kind: "telegram", adapter: "telegram", url: "https://t.me/s/mdaisrael", home: "https://t.me/mdaisrael", language: "he", verified: true, official: true, defaultCategory: "security" },
  { id: "tg-abuali", publisher: "abuali", name: "אבו עלי אקספרס", kind: "telegram", adapter: "telegram", url: "https://t.me/s/abualiexpress", home: "https://t.me/abualiexpress", language: "he", verified: false, defaultCategory: "security" },
  { id: "tg-newsil", publisher: "newsil", name: "חדשות ישראל בטלגרם", kind: "telegram", adapter: "telegram", url: "https://t.me/s/firstreportsnews", home: "https://t.me/firstreportsnews", language: "he", verified: false },
  { id: "tg-301", publisher: "301", name: "חדשות 301 העולם הערבי", kind: "telegram", adapter: "telegram", url: "https://t.me/s/arabworld301news", home: "https://t.me/arabworld301news", language: "he", verified: false, defaultCategory: "security" },
  { id: "tg-ram", publisher: "ram", name: "מבזקי רעם", kind: "telegram", adapter: "telegram", url: "https://t.me/s/ramreports", home: "https://t.me/ramreports", language: "he", verified: false },
  { id: "tg-daniel", publisher: "danielamram", name: "דניאל עמרם", kind: "telegram", adapter: "telegram", url: "https://t.me/s/danielamram3", home: "https://t.me/danielamram3", language: "he", verified: false },
  { id: "tg-amitsegal", publisher: "amitsegal", name: "עמית סגל", kind: "telegram", adapter: "telegram", url: "https://t.me/s/amitsegal", home: "https://t.me/amitsegal", language: "he", verified: true, defaultCategory: "politics" },
  { id: "13tv-flash", publisher: "13tv", name: "חדשות 13 מבזקים", kind: "site", adapter: "jsonld", url: "https://13tv.co.il/news/news-flash/", home: "https://13tv.co.il/news/", language: "he", verified: true },
  { id: "tg-newssil", publisher: "newssil", name: "חדשות ישראל IL", kind: "telegram", adapter: "telegram", url: "https://t.me/s/newssil", home: "https://t.me/newssil", language: "he", verified: false },
  { id: "tg-hotnews", publisher: "hotnews", name: "החדשות החמות", kind: "telegram", adapter: "telegram", url: "https://t.me/s/hotnews1", home: "https://t.me/hotnews1", language: "he", verified: false },

  // ---------- Additional live Telegram newsrooms / journalists ----------
  { id: "maariv-flash", publisher: "maariv", name: "מעריב מבזקים", kind: "site", adapter: "rss", url: "https://www.maariv.co.il/Rss/RssFeedsMivzakiChadashot", home: "https://www.maariv.co.il/news", language: "he", verified: true },
  { id: "calcalist", publisher: "calcalist", name: "כלכליסט", kind: "site", adapter: "jsonld", url: "https://www.calcalist.co.il/home/0,7340,L-8,00.html", home: "https://www.calcalist.co.il/", language: "he", verified: true },
  { id: "makorrishon", publisher: "makorrishon", name: "מקור ראשון", kind: "site", adapter: "jsonld", url: "https://www.makorrishon.co.il/", home: "https://www.makorrishon.co.il/", language: "he", verified: true },
  { id: "srugim", publisher: "srugim", name: "סרוגים", kind: "site", adapter: "rss", url: "https://www.srugim.co.il/feed", home: "https://www.srugim.co.il/", language: "he", verified: true },
  { id: "arutz7", publisher: "arutz7", name: "ערוץ 7", kind: "site", adapter: "jsonld", url: "https://www.inn.co.il/", home: "https://www.inn.co.il/", language: "he", verified: true },
  { id: "tg-yinon", publisher: "yinonews", name: "ינון מגל - YINONEWS", kind: "telegram", adapter: "telegram", url: "https://t.me/s/yinonews", home: "https://t.me/yinonews", language: "he", verified: true, defaultCategory: "politics" },
  { id: "tg-hamoked", publisher: "hamoked", name: "חדשות המוקד", kind: "telegram", adapter: "telegram", url: "https://t.me/s/hamoked_il", home: "https://t.me/hamoked_il", language: "he", verified: false },
  { id: "tg-moriahdoron", publisher: "moriahdoron", name: "קבינט מדיני ביטחוני - מוריה אסרף & דורון קדוש", kind: "telegram", adapter: "telegram", url: "https://t.me/s/moriahdoron", home: "https://t.me/moriahdoron", language: "he", verified: true, defaultCategory: "security" },
  { id: "tg-amichaishtein", publisher: "amichaishtein", name: "עמיחי שטיין - הערוץ המדיני", kind: "telegram", adapter: "telegram", url: "https://t.me/s/US2020US", home: "https://t.me/US2020US", language: "he", verified: true, defaultCategory: "diplomatic" },
  { id: "tg-haskupim", publisher: "haskupim", name: "חדשות הסקופים", kind: "telegram", adapter: "telegram", url: "https://t.me/s/haskupim", home: "https://t.me/haskupim", language: "he", verified: false, independent: true },
  { id: "tg-aharon-yediot", publisher: "aharon-yediot", name: "אהרון ידיעות", kind: "telegram", adapter: "telegram", url: "https://t.me/s/aharonyediotnews", home: "https://t.me/aharonyediotnews", language: "he", verified: false, independent: true },
  { id: "tg-divuhim", publisher: "divuhim", name: "דיווחים חמים מהשטח", kind: "telegram", adapter: "telegram", url: "https://t.me/s/divuhim1234", home: "https://t.me/divuhim1234", language: "he", verified: false, independent: true },
  { id: "tg-israel-news-uncensored", publisher: "israel-news-uncensored", name: "ללא צנזורה חדשות ישראל", kind: "telegram", adapter: "telegram", url: "https://t.me/s/israel_news_telegram", home: "https://t.me/israel_news_telegram", language: "he", verified: false, independent: true }
];

// V242 — FACT-SIGNAL SOURCE POLICY (copyright-safe public projection).
// Public RSS feeds, official institutional pages and public Telegram preview pages may
// be read internally to identify facts, event overlap, source count and links. Raw
// publisher wording, previews and publisher imagery are NOT republished by the public
// news API, Push payload or UI. Media remains separately fail-closed. This keeps the
// newsroom useful while separating the factual signal from third-party expression.
// A source can still be disabled manually if access is blocked or a rights request is
// received. This policy adds no extra polling, DO request or storage write.
const SOURCE_RIGHTS_POLICY = Object.freeze({
  "globes-all": { collection:"public-fact-signal", factsOnly:true, media:false, reviewedAt:"2026-09-05", basis:"public feed used internally for fact/event detection; public wording is independently projected" },
  "jpost-breaking": { collection:"public-fact-signal", factsOnly:true, media:false, reviewedAt:"2026-09-05", basis:"public feed used internally for fact/event detection; public wording is independently projected" },
  "govil-news": { collection:"official-public-source", factsOnly:true, media:false, reviewedAt:"2026-09-05", basis:"official institutional public source" },
  "boi-press": { collection:"official-public-source", factsOnly:true, media:false, reviewedAt:"2026-09-05", basis:"official institutional public source" },
  "knesset-press": { collection:"official-public-source", factsOnly:true, media:false, reviewedAt:"2026-09-05", basis:"official institutional public source" },
  "iaa-updates": { collection:"official-public-source", factsOnly:true, media:false, reviewedAt:"2026-09-05", basis:"official institutional public source" }
});
function sourceRightsPolicy(source){
  if(!source)return {collection:"disabled",factsOnly:true,media:false};
  if(SOURCE_RIGHTS_POLICY[source.id])return SOURCE_RIGHTS_POLICY[source.id];
  if(source.kind==="telegram")return {collection:"public-preview-facts-only",factsOnly:true,media:false,reviewedAt:"2026-09-05",basis:"public preview used internally to identify facts; wording/media are not republished"};
  if(source.adapter==="rss")return {collection:"public-feed-fact-signal",factsOnly:true,media:false,reviewedAt:"2026-09-05",basis:"public RSS used internally for fact/event detection; raw wording/media are not exposed publicly"};
  return {collection:"disabled-nonsyndication",factsOnly:true,media:false,reviewedAt:"2026-09-05",basis:"commercial HTML/JSON-LD collection disabled by default; prefer RSS/official/public-preview signals"};
}
function sourceCollectionAllowed(source){
  if(!source)return false;
  const policy=sourceRightsPolicy(source);
  return policy.collection!=="disabled" && policy.collection!=="disabled-nonsyndication";
}

const SECURITY_WORDS = [
  "צהל", "צה״ל", "חמאס", "חיזבאללה", "איראן", "איראני", "פיגוע", "מחבל", "מחבלים", "טיל", "טילים", "רקט", "כטב", "רחפן", "אזעק", "יירוט", "יירט", "תקיפה", "תקיפות", "ירי", "נפילה", "גבול", "עזה", "לבנון", "סוריה", "שבכ", "שב״כ", "מוסד", "צבא", "ביטחון", "ביטחוני", "כוחות", "חטוף", "חטופים", "טרור", "terror", "idf", "hamas", "hezbollah", "iran", "missile", "rocket", "drone", "attack", "security", "gaza", "lebanon", "syria", "hostage"
];
const POLITICS_WORDS = [
  "כנסת", "ממשלה", "נתניהו", "בחירות", "ליכוד", "מפלגה", "מפלגות", "חכ", "ח״כ", "שר ", "שרים", "קואליציה", "אופוזיציה", "קבינט", "סמוטריץ", "בן גביר", "גנץ", "לפיד", "איזנקוט", "פוליטי", "politic", "election", "knesset", "coalition", "opposition", "netanyahu", "likud", "minister"
];
const DIPLOMATIC_WORDS = [
  "מדיני", "דיפלומט", "שגריר", "שגרירות", "משרד החוץ", "או״ם", "אום", "ארהב", "ארה״ב", "טראמפ", "וושינגטון", "הסכם", "הפסקת אש", "שיחות", "משא ומתן", "מו״מ", "סעודיה", "קטאר", "מצרים", "ירדן", "אירופה", "איחוד האירופי", "יחסי חוץ", "diplomat", "diplomacy", "trump", "white house", "ceasefire", "agreement", "negotiation", "united nations", "saudi", "qatar", "egypt", "jordan", "washington"
];

const STOP_WORDS = new Set(["של", "את", "על", "עם", "לא", "גם", "זה", "זו", "כי", "כך", "הוא", "היא", "הם", "הן", "כל", "אל", "לפי", "אחרי", "לפני", "עוד", "היום", "עכשיו", "חדש", "חדשה", "חדשות", "דיווח", "דיווחים", "עדכון", "עדכונים", "ראשוני", "ישראל", "ישראלי", "ישראלית", "the", "a", "an", "of", "to", "in", "on", "for", "and", "is", "are", "with", "after", "before", "breaking", "report", "reports", "update"]);


const PROMO_ADMIN_PASSWORD_HASH = "b029547edde8d1922c9e07f1b8da5d45423e7e6996dea977d9fb03574411305b";
const ADMIN_SESSION_COOKIE = "kp_admin_session";
const ADMIN_SESSION_MAX_AGE = 60 * 60 * 24 * 365 * 5;
const PUBLIC_SITE_ORIGIN = "https://koteretplus.com";
const PROMO_ADMIN_PATH = "/manage-kp-7538";
const PROMO_CACHE_PATH = "/__koteretplus_promo_v1";
const FEED_PROMO_CACHE_PATH = "/__koteretplus_feed_promo_v1";
let promoMemory = null;
let feedPromoMemory = null;

const CITIES = {
  telaviv: { name: "תל אביב", latitude: 32.0853, longitude: 34.7818, candleMinutes: 18 },
  jerusalem: { name: "ירושלים", latitude: 31.7683, longitude: 35.2137, candleMinutes: 40 },
  haifa: { name: "חיפה", latitude: 32.7940, longitude: 34.9896, candleMinutes: 30 },
  beersheva: { name: "באר שבע", latitude: 31.25297, longitude: 34.79146, candleMinutes: 18 },
  eilat: { name: "אילת", latitude: 29.5577, longitude: 34.9519, candleMinutes: 18 }
};

export default {
  async scheduled(controller, env, ctx) {
    ctx.waitUntil(runBackgroundPushMonitor(env, ctx));
  },

  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // V170: one secure canonical origin for users, Google and PWA state.
    // Preserve path/query and method semantics with 308 when an alternate host
    // or an HTTP URL reaches the Worker.
    if (url.protocol === "http:" || url.hostname.toLowerCase() === "www.koteretplus.com") {
      url.protocol = "https:";
      url.hostname = "koteretplus.com";
      return Response.redirect(url.toString(), 308);
    }

    if (url.pathname === "/api/promo") {
      if (request.method !== "GET") return json({ error: "Method not allowed" }, 405);
      return handlePromoPublic(request);
    }
    if (url.pathname === "/api/admin/session") {
      if (!["GET", "POST", "DELETE"].includes(request.method)) return json({ error: "Method not allowed" }, 405);
      return handleAdminSession(request, env);
    }
    if (url.pathname === "/api/admin/promo") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      return handlePromoAdmin(request, env);
    }
    if (url.pathname === "/api/feed-promo") {
      if (request.method !== "GET") return json({ error: "Method not allowed" }, 405);
      return handleFeedPromoPublic(request);
    }
    if (url.pathname === "/api/admin/feed-promo") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      return handleFeedPromoAdmin(request, env);
    }
    if (url.pathname === PROMO_ADMIN_PATH) {
      return serveHtmlAsset(request, env, url.origin, "/admin.html");
    }

    if (url.pathname === "/api/push/config") {
      if (request.method !== "GET") return json({ error: "Method not allowed" }, 405);
      return handlePushHubRequest(env, "/config", request);
    }
    if (url.pathname === "/api/push/subscribe") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      return handlePushHubRequest(env, "/subscribe", request);
    }
    if (url.pathname === "/api/push/unsubscribe") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      return handlePushHubRequest(env, "/unsubscribe", request);
    }
    if (url.pathname === "/api/push/latest") {
      if (request.method !== "GET") return json({ error: "Method not allowed" }, 405);
      return handlePushHubRequest(env, "/latest", request);
    }
    if (url.pathname === "/api/hot-story") {
      if (request.method === "GET") return handlePushHubRequest(env, "/hot-story", request);
      if (request.method === "POST") return handleHotStorySync(request, env);
      return json({ error: "Method not allowed" }, 405);
    }
    if (url.pathname === "/api/push/status") {
      if (request.method !== "GET") return json({ error: "Method not allowed" }, 405);
      return handlePushHubRequest(env, "/status", request);
    }
    if (url.pathname === "/api/push/notification") {
      if (request.method !== "GET") return json({ error: "Method not allowed" }, 405);
      return handlePushHubRequest(env, `/notification${url.search}`, request);
    }
    if (url.pathname === "/api/push/event") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      return handlePushHubRequest(env, "/event", request);
    }
    if (url.pathname === "/api/ad/event") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      return handlePushHubRequest(env, "/ad/event", request);
    }
    if (url.pathname === "/api/analytics/visit") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      return handlePushHubRequest(env, "/analytics/visit", request);
    }
    if (url.pathname === "/api/analytics/public") {
      if (request.method !== "GET") return json({ error: "Method not allowed" }, 405);
      return handlePushHubRequest(env, `/analytics/public${url.search}`, request);
    }
    if (url.pathname === "/api/contact") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      return handleContactSubmission(request, env);
    }
    if (url.pathname === "/api/admin/dashboard") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      return handleAdminDashboard(request, env);
    }
    if (url.pathname === "/api/admin/register-device") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      return handleAdminRegisterDevice(request, env);
    }
    if (url.pathname === "/api/admin/device") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      return handleAdminDevice(request, env);
    }
    if (url.pathname === "/api/admin/push") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      return handleAdminPush(request, env);
    }
    if (url.pathname === "/api/admin/contact") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      return handleAdminContact(request, env);
    }

    if (url.pathname === "/api/news-bundle") {
      if (request.method === "OPTIONS") return cors(new Response(null, { status: 204 }));
      if (request.method !== "GET") return json({ error: "Method not allowed" }, 405);
      return handleNewsBundle(request, env, ctx);
    }

    if (url.pathname === "/api/news") {
      if (request.method === "OPTIONS") return cors(new Response(null, { status: 204 }));
      if (request.method !== "GET") return json({ error: "Method not allowed" }, 405);
      return handleNews(request, env, ctx);
    }

    if (url.pathname === "/api/media") {
      // V248: illustrative/open-media lookup remains retired. The public UI may show only
      // the exact story/source image when an explicit reusable-rights basis exists.
      if (request.method === "OPTIONS") return cors(new Response(null, { status: 204 }));
      return cors(json({ image: null, error: "retired_exact_source_media_only" }, 410, {
        "Cache-Control": "public, max-age=0, s-maxage=86400",
        "X-Hadashota-Version": "253.0.1"
      }));
    }

    if (url.pathname === "/api/source-image") {
      // V242 legal-safe policy: article-page images are not a licence. This legacy
      // endpoint is intentionally retired so publisher OG/body images can never
      // re-enter the public UI through a hidden fallback.
      if (request.method === "OPTIONS") return cors(new Response(null, { status: 204 }));
      return cors(json({ image: null, error: "retired_rights_policy" }, 410, {
        "Cache-Control": "public, max-age=0, s-maxage=86400",
        "X-Hadashota-Version": "253.0.1"
      }));
    }

    if (url.pathname === "/api/utilities") {
      if (request.method === "OPTIONS") return cors(new Response(null, { status: 204 }));
      if (request.method !== "GET") return json({ error: "Method not allowed" }, 405);
      return handleUtilities(request, ctx);
    }

    if (url.pathname === "/api/alerts") {
      if (request.method === "OPTIONS") return cors(new Response(null, { status: 204 }));
      if (request.method !== "GET") return json({ error: "Method not allowed" }, 405);
      return handleEmergencyAlerts(env, ctx);
    }

    if (url.pathname === "/api/escalation") {
      if (request.method === "OPTIONS") return cors(new Response(null, { status: 204 }));
      if (request.method !== "GET") return json({ error: "Method not allowed" }, 405);
      // A home-page read must never initiate an external refresh.
      if(url.searchParams.get("summary")==="1"){
        try{return json(await escalationHubCall(env,"/escalation/summary"),200,{"Cache-Control":"no-store","X-Hadashota-Version":"253.0.1"});}
        catch{return json({ok:false,latest:null},503,{"Cache-Control":"no-store"});}
      }
      return handleEscalation(request, env, ctx);
    }

    if (url.pathname === "/api/health") {
      const deep = url.searchParams.get("deep");
      if (deep) {
        const configuredKey = String(env?.HADASHOTA_DIAGNOSTIC_KEY || "");
        const suppliedKey = request.headers.get("X-Hadashota-Diagnostic-Key") || url.searchParams.get("key") || "";
        if (!configuredKey || suppliedKey !== configuredKey) {
          return json({ error: "Deep diagnostics are disabled" }, 403, { "Cache-Control": "no-store" });
        }
        const requestedShard = String(url.searchParams.get("shard") || deep || "sites");
        const shard = /^(sites|telegram)(-[123])?$/.test(requestedShard) ? requestedShard : "sites";
        const checkedAt = new Date().toISOString();
        const retryBudget = { remaining: 2 };
        const shardSources = getShardSources(shard);
        const results = await fetchSourcesWithLimit(shardSources, 6, retryBudget, true, 18_000);
        const sourceStatus = results.map((r) => ({
          id: r.source.id,
          name: r.source.name,
          kind: r.source.kind,
          ok: r.items.length > 0,
          items: r.items.length,
          latest: r.items[0]?.publishedAt || null,
          latencyMs: r.latencyMs,
          error: r.error
        }));
        return json({
          ok: sourceStatus.some((item) => item.ok),
          service: "hadashota-news",
          version: "253.0.1",
          checkedAt,
          shard,
          configuredSources: SOURCES.length,
          activeRightsClearedSources: SOURCES.filter(sourceCollectionAllowed).length,
          blockedPermissionRequiredSources: SOURCES.filter((s)=>!sourceCollectionAllowed(s)).length,
          configuredShardSources: shardSources.length,
          respondingSources: sourceStatus.filter((item) => item.ok).length,
          diagnosticShards: ["sites-1","sites-2","sites-3","telegram-1","telegram-2","telegram-3"],
          sources: sourceStatus
        });
      }
      return json({
        ok: true,
        service: "hadashota-news",
        version: "253.0.1",
        time: new Date().toISOString(),
        configuredSources: SOURCES.length,
        configuredSiteSources: getShardSources("sites").length,
        configuredTelegramSources: getShardSources("telegram").length,
        collectionPolicy: "full-pass-before-retry",
        newsShards: ["sites-1","sites-2","sites-3","telegram-1","telegram-2","telegram-3"]
      });
    }

    // V167: the workers.dev hostname is kept only as a technical endpoint.
    // Public documents permanently resolve to the official Koteret Plus domain.
    if ((request.method === "GET" || request.method === "HEAD") && (url.hostname === "hadashota.singles-pr.workers.dev" || url.hostname === "www.koteretplus.com")) {
      const publicPaths = new Map([
        ["/", "/"], ["/index.html", "/"],
        ["/escalation", "/escalation"], ["/escalation.html", "/escalation"], ["/%D7%9E%D7%93%D7%93-%D7%94%D7%94%D7%A1%D7%9C%D7%9E%D7%94", "/escalation"],
        ["/about", "/about"], ["/about.html", "/about"],
        ["/how-it-works", "/how-it-works"], ["/how-it-works.html", "/how-it-works"],
        ["/contact", "/contact"], ["/contact.html", "/contact"],
        ["/privacy", "/privacy"], ["/privacy.html", "/privacy"],
        ["/terms", "/terms"], ["/terms.html", "/terms"],
        ["/copyright", "/copyright"], ["/copyright.html", "/copyright"]
      ]);
      const officialPath = publicPaths.get(url.pathname);
      if (officialPath) {
        const target = new URL(officialPath, PUBLIC_SITE_ORIGIN);
        target.search = url.search;
        return Response.redirect(target.toString(), 308);
      }
    }

    if (url.pathname === "/sw.js") return serveNoCacheAsset(request, env, "/sw.js", "application/javascript; charset=utf-8");
    if (url.pathname === "/app.js") return serveNoCacheAsset(request, env, "/app.js", "application/javascript; charset=utf-8");
    if (url.pathname === "/styles.css") return serveNoCacheAsset(request, env, "/styles.css", "text/css; charset=utf-8");
    if (url.pathname === "/escalation.js") return serveNoCacheAsset(request, env, "/escalation.js", "application/javascript; charset=utf-8");
    if (url.pathname === "/escalation.css") return serveNoCacheAsset(request, env, "/escalation.css", "text/css; charset=utf-8");
    if (url.pathname === "/site.webmanifest") return serveNoCacheAsset(request, env, "/site.webmanifest", "application/manifest+json; charset=utf-8");
    if (url.pathname === "/robots.txt") return robotsResponse(PUBLIC_SITE_ORIGIN);
    if (url.pathname === "/sitemap.xml") return sitemapResponse(PUBLIC_SITE_ORIGIN);

    // V72: Static Assets runs with html_handling:"none".
    // Resolve clean HTML routes explicitly and internally so the browser always
    // receives a 200 response. Never redirect "/" to itself and never rely on
    // automatic HTML canonicalization.
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return serveHtmlAsset(request, env, url.origin, "/index.html");
    }
    if (url.pathname === "/escalation" || url.pathname === "/escalation.html" || url.pathname === "/%D7%9E%D7%93%D7%93-%D7%94%D7%94%D7%A1%D7%9C%D7%9E%D7%94") {
      return serveEscalationHtmlAsset(request, env, url.origin);
    }

    const htmlRoutes = new Map([
      ["/about", "/about.html"],
      ["/about.html", "/about.html"],
      ["/how-it-works", "/how-it-works.html"],
      ["/how-it-works.html", "/how-it-works.html"],
      ["/contact", "/contact.html"],
      ["/contact.html", "/contact.html"],
      ["/copyright", "/copyright.html"],
      ["/copyright.html", "/copyright.html"],
      ["/privacy", "/privacy.html"],
      ["/privacy.html", "/privacy.html"],
      ["/terms", "/terms.html"],
      ["/terms.html", "/terms.html"]
    ]);
    const htmlAssetPath = htmlRoutes.get(url.pathname);
    if (htmlAssetPath) return serveHtmlAsset(request, env, url.origin, htmlAssetPath);

    return env.ASSETS.fetch(request);
  }
};


function promoCacheKey(origin=PUBLIC_SITE_ORIGIN){
  let base=PUBLIC_SITE_ORIGIN;try{base=new URL(String(origin||PUBLIC_SITE_ORIGIN)).origin}catch{}
  return new Request(`${base}${PROMO_CACHE_PATH}`,{method:"GET"});
}
async function sha256Hex(value){const bytes=new TextEncoder().encode(String(value));const digest=await crypto.subtle.digest("SHA-256",bytes);return [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,"0")).join("")}
async function verifyPromoAdminPassword(password){return await sha256Hex(String(password||""))===PROMO_ADMIN_PASSWORD_HASH}
function adminSessionCookieValue(request){
  const raw=String(request.headers.get("Cookie")||"");
  for(const part of raw.split(";")){const i=part.indexOf("=");if(i<0)continue;if(part.slice(0,i).trim()===ADMIN_SESSION_COOKIE)return decodeURIComponent(part.slice(i+1).trim())}
  return "";
}
function adminSessionCookie(token,maxAge=ADMIN_SESSION_MAX_AGE){return `${ADMIN_SESSION_COOKIE}=${encodeURIComponent(String(token||""))}; Max-Age=${Math.max(0,Number(maxAge)||0)}; Path=/api/admin; Secure; HttpOnly; SameSite=Strict`}
async function verifyAdminSession(request,env){
  const token=adminSessionCookieValue(request);if(!token)return false;
  const tokenHash=await sha256Base64Url(token);
  try{const result=await adminHubJson(env,"/admin/session/verify",{tokenHash});return !!result?.ok}catch{return false}
}
async function handleAdminSession(request,env){
  if(request.method==="POST"){
    let body;try{body=await request.json()}catch{return json({error:"Invalid JSON"},400,{"Cache-Control":"no-store"})}
    if(!(await verifyPromoAdminPassword(body?.password)))return json({error:"סיסמה שגויה"},401,{"Cache-Control":"no-store"});
    const bytes=crypto.getRandomValues(new Uint8Array(32)),token=bytesToBase64Url(bytes),tokenHash=await sha256Base64Url(token);
    const userAgent=String(request.headers.get("User-Agent")||"").slice(0,220);
    const deviceId=String(body?.deviceId||"").replace(/[^a-zA-Z0-9._:-]/g,"").slice(0,120);
    await adminHubJson(env,"/admin/session/create",{tokenHash,userAgent,deviceId,maxAge:ADMIN_SESSION_MAX_AGE});
    return json({ok:true,persistent:true},200,{"Cache-Control":"no-store","Set-Cookie":adminSessionCookie(token)});
  }
  if(request.method==="GET"){
    const ok=await verifyAdminSession(request,env);
    return ok?json({ok:true,persistent:true},200,{"Cache-Control":"no-store"}):json({error:"נדרשת התחברות"},401,{"Cache-Control":"no-store"});
  }
  const token=adminSessionCookieValue(request);
  if(token){const tokenHash=await sha256Base64Url(token);await adminHubJson(env,"/admin/session/delete",{tokenHash}).catch(()=>{})}
  return json({ok:true},200,{"Cache-Control":"no-store","Set-Cookie":adminSessionCookie("",0)});
}
function sanitizePromoPayload(value={},existing={}){
  const text=cleanText(String(value.text||"")).slice(0,120);let url="";
  try{const parsed=new URL(String(value.url||""));if(!/^https?:$/.test(parsed.protocol))throw new Error();url=parsed.toString()}catch{}
  const imageData=String(value.imageData||"");
  const safeImage=/^data:image\/(?:jpeg|jpg|png|webp);base64,/i.test(imageData)&&imageData.length<=750000?imageData:"";
  const rawMeta=value?.imageMeta&&typeof value.imageMeta==="object"?value.imageMeta:{};
  const imageMeta={originalWidth:Math.max(0,Math.min(10000,Number(rawMeta.originalWidth)||0)),originalHeight:Math.max(0,Math.min(10000,Number(rawMeta.originalHeight)||0)),width:Math.max(0,Math.min(10000,Number(rawMeta.width)||0)),height:Math.max(0,Math.min(10000,Number(rawMeta.height)||0))};
  const id=String(existing?.id||value?.id||crypto.randomUUID()).replace(/[^a-zA-Z0-9._:-]/g,"").slice(0,120)||crypto.randomUUID();
  return{active:Boolean(text&&url),id,text,url,imageData:safeImage,imageMeta,updatedAt:new Date().toISOString()}
}
async function readPromo(request){
  const requestOrigin=new URL(request.url).origin;
  const keys=[promoCacheKey(PUBLIC_SITE_ORIGIN)];
  if(requestOrigin!==PUBLIC_SITE_ORIGIN)keys.push(promoCacheKey(requestOrigin));
  try{
    for(let i=0;i<keys.length;i++){
      const cached=await caches.default.match(keys[i]);
      if(!cached)continue;
      const value=await cached.json();promoMemory=value;
      // One-time migration from the old workers.dev-origin cache key.
      if(i>0)await caches.default.put(keys[0],new Response(JSON.stringify(value),{headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"public, max-age=31536000"}}));
      return value;
    }
  }catch{}
  if(promoMemory)return promoMemory;
  return{active:false,text:"",url:"",imageData:"",updatedAt:null}
}
async function writePromo(request,promo){
  promoMemory=promo;
  const requestOrigin=new URL(request.url).origin;
  const keys=[promoCacheKey(PUBLIC_SITE_ORIGIN)];if(requestOrigin!==PUBLIC_SITE_ORIGIN)keys.push(promoCacheKey(requestOrigin));
  try{await Promise.all(keys.map(key=>caches.default.put(key,new Response(JSON.stringify(promo),{headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"public, max-age=31536000"}}))))}catch(e){console.warn("Promo cache write failed",e)}
}
async function handlePromoPublic(request){return json(await readPromo(request),200,{"Cache-Control":"no-store","X-Koteret-Promo-Store":"edge-cache"})}
async function handlePromoAdmin(request,env){
  let body;try{body=await request.json()}catch{return json({error:"Invalid JSON"},400,{"Cache-Control":"no-store"})}
  if(!(await verifyAdminSession(request,env)))return json({error:"נדרשת התחברות"},401,{"Cache-Control":"no-store"});
  const action=String(body?.action||"get");
  const current=await readPromo(request);
  if(action==="get"){const stats=current?.id?(await adminHubJson(env,"/ad/stats",{slot:"top",id:current.id}).catch(()=>({stats:{views:0,clicks:0}}))).stats:{views:0,clicks:0};return json({ok:true,promo:{...current,stats}},200,{"Cache-Control":"no-store"});}
  if(action==="remove"){if(current?.id)await adminHubJson(env,"/ad/delete",{slot:"top",id:current.id}).catch(()=>{});const promo={active:false,id:"",text:"",url:"",imageData:"",imageMeta:{},updatedAt:new Date().toISOString()};await writePromo(request,promo);return json({ok:true,promo},200,{"Cache-Control":"no-store"})}
  if(action==="save"){const promo=sanitizePromoPayload(body?.promo||{},current);if(!promo.active)return json({error:"יש להזין מלל וקישור תקין"},400,{"Cache-Control":"no-store"});await writePromo(request,promo);const stats=(await adminHubJson(env,"/ad/stats",{slot:"top",id:promo.id}).catch(()=>({stats:{views:0,clicks:0}}))).stats;return json({ok:true,promo:{...promo,stats}},200,{"Cache-Control":"no-store"})}
  return json({error:"Unknown action"},400,{"Cache-Control":"no-store"})
}

async function adminHubCall(env,path,payload={}){
  const stub=pushHubStub(env);
  if(!stub)return json({error:"מערכת הניהול אינה מחוברת ל-Durable Object"},503,{"Cache-Control":"no-store"});
  return stub.fetch(new Request(`https://push.internal${path}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)}));
}
async function adminHubJson(env,path,payload={}){
  const response=await adminHubCall(env,path,payload);
  const data=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(data?.error||`Admin hub ${response.status}`);
  return data;
}
async function handleHotStorySync(request,env){
  const origin=String(request.headers.get("Origin")||"");
  const referer=String(request.headers.get("Referer")||"");
  let sameSite=false;
  try{sameSite=[PUBLIC_SITE_ORIGIN,"https://www.koteretplus.com"].includes(origin)||[PUBLIC_SITE_ORIGIN,"https://www.koteretplus.com"].includes(new URL(referer).origin);}catch{}
  if(!sameSite)return json({error:"Forbidden"},403,{"Cache-Control":"no-store"});
  let body;try{body=await request.json()}catch{return json({error:"Invalid JSON"},400,{"Cache-Control":"no-store"})}
  const fingerprint=String(body?.fingerprint||"").replace(/[<>{}\r\n]/g,"").trim().slice(0,220);
  const incomingSafeText=String(body?.textPolicy||"")==="source-original-title-v251";
  const title=incomingSafeText?cleanPushTitle(body?.title||""):"סיפור מרכזי חדש בכותרת פלוס";
  const sources=Math.max(0,Math.min(100,Number(body?.sources)||0));
  let at=String(body?.at||"");if(!Number.isFinite(Date.parse(at)))at=new Date().toISOString();
  let firstAt=String(body?.firstAt||"");if(!Number.isFinite(Date.parse(firstAt)))firstAt="";
  const displayOnly=body?.displayOnly===true;
  const official=body?.official===true;
  if(!fingerprint||title.length<6||sources<1||(sources<2&&!(displayOnly&&official)))return json({error:"Invalid hot story"},400,{"Cache-Control":"no-store"});
  const cleanHttp=(value)=>{try{const u=new URL(String(value||""),PUBLIC_SITE_ORIGIN);return /^https?:$/.test(u.protocol)?u.toString():""}catch{return""}};
  // Browser display sync is never a rights authority for images. Home-page
  // media stays local to the public page; the DO hot-story mirror intentionally
  // omits it unless a future server-side rights record is introduced.
  const payload={fingerprint,title,sources,at,firstAt,official,link:cleanHttp(body?.link),image:"",generatedAt:new Date().toISOString(),origin:"site",textPolicy:"source-original-title-v251"};
  const stub=pushHubStub(env);
  if(!stub)return json({error:"Push infrastructure is not bound"},503,{"Cache-Control":"no-store"});
  const displayResponse=await stub.fetch(new Request("https://push.internal/hot-story/display",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)}));
  // V209: a page view/refresh is never allowed to wake the Push fan-out. The
  // browser may synchronize only what is visibly displayed. The autonomous
  // scheduled 6-shard collector is the sole producer permitted to POST /lead.
  // This guarantees that opening or refreshing the site cannot notify every
  // subscriber, while Push continues to work with every browser fully closed.
  return json({ok:displayResponse.ok,displaySynced:displayResponse.ok,pushSync:{queued:false,reason:"background-only"}},displayResponse.ok?200:207,{"Cache-Control":"no-store"});
}

async function handleContactSubmission(request,env){
  let body;try{body=await request.json()}catch{return json({error:"Invalid JSON"},400,{"Cache-Control":"no-store"})}
  const name=cleanText(String(body?.name||"")).slice(0,80);
  const phone=String(body?.phone||"").replace(/[^0-9+()\-\s]/g,"").trim().slice(0,30);
  const email=String(body?.email||"").trim().toLowerCase().replace(/[<>\r\n]/g,"").slice(0,160);
  const topic=cleanText(String(body?.topic||"כללי")).slice(0,60)||"כללי";
  const message=cleanText(String(body?.message||"")).slice(0,1200);
  if(name.length<2)return json({error:"יש להזין שם"},400,{"Cache-Control":"no-store"});
  if(phone.replace(/\D/g,"").length<5)return json({error:"יש להזין מספר טלפון תקין"},400,{"Cache-Control":"no-store"});
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email))return json({error:"יש להזין כתובת אימייל תקינה"},400,{"Cache-Control":"no-store"});
  if(message.length<2)return json({error:"יש לכתוב הודעה"},400,{"Cache-Control":"no-store"});
  const ip=String(request.headers.get("CF-Connecting-IP")||"");
  const ua=String(request.headers.get("User-Agent")||"").slice(0,160);
  const clientKey=(await sha256Base64Url(`${ip}|${ua}`)).slice(0,32);
  const source=String(body?.source||"site").slice(0,30);
  return adminHubCall(env,"/contact",{name,phone,email,topic,message,clientKey,source});
}
async function handleAdminContact(request,env){
  let body;try{body=await request.json()}catch{return json({error:"Invalid JSON"},400,{"Cache-Control":"no-store"})}
  if(!(await verifyAdminSession(request,env)))return json({error:"נדרשת התחברות"},401,{"Cache-Control":"no-store"});
  const action=String(body?.action||"").slice(0,20);
  const id=String(body?.id||"").replace(/[^a-zA-Z0-9._:-]/g,"").slice(0,100);
  return adminHubCall(env,"/admin/contact",{action,id});
}

async function handleAdminDashboard(request,env){
  let body;try{body=await request.json()}catch{return json({error:"Invalid JSON"},400,{"Cache-Control":"no-store"})}
  if(!(await verifyAdminSession(request,env)))return json({error:"נדרשת התחברות"},401,{"Cache-Control":"no-store"});
  const currentDeviceId=String(body?.deviceId||"").replace(/[^a-zA-Z0-9._:-]/g,"").slice(0,120);
  const token=adminSessionCookieValue(request),currentSessionHash=token?await sha256Base64Url(token):"";
  return adminHubCall(env,"/admin/dashboard",{currentDeviceId,currentSessionHash});
}
async function handleAdminRegisterDevice(request,env){
  let body;try{body=await request.json()}catch{return json({error:"Invalid JSON"},400,{"Cache-Control":"no-store"})}
  if(!(await verifyAdminSession(request,env)))return json({error:"נדרשת התחברות"},401,{"Cache-Control":"no-store"});
  const deviceId=String(body?.deviceId||"").replace(/[^a-zA-Z0-9._:-]/g,"").slice(0,120);
  const userAgent=String(body?.userAgent||request.headers.get("User-Agent")||"").slice(0,220);
  if(!deviceId)return json({error:"מזהה מכשיר חסר"},400,{"Cache-Control":"no-store"});
  const token=adminSessionCookieValue(request),currentSessionHash=token?await sha256Base64Url(token):"";
  const notificationsEnabled=body?.notificationsEnabled===true?true:undefined;
  return adminHubCall(env,"/admin/register-device",{deviceId,userAgent,currentSessionHash,notificationsEnabled});
}
async function handleAdminDevice(request,env){
  let body;try{body=await request.json()}catch{return json({error:"Invalid JSON"},400,{"Cache-Control":"no-store"})}
  if(!(await verifyAdminSession(request,env)))return json({error:"נדרשת התחברות"},401,{"Cache-Control":"no-store"});
  const action=String(body?.action||"").slice(0,40);
  const deviceId=String(body?.deviceId||"").replace(/[^a-zA-Z0-9._:-]/g,"").slice(0,120);
  const sessionHash=String(body?.sessionHash||"").replace(/[^a-zA-Z0-9_-]/g,"").slice(0,120);
  const currentDeviceId=String(body?.currentDeviceId||"").replace(/[^a-zA-Z0-9._:-]/g,"").slice(0,120);
  const token=adminSessionCookieValue(request),currentSessionHash=token?await sha256Base64Url(token):"";
  return adminHubCall(env,"/admin/device",{action,deviceId,sessionHash,currentDeviceId,currentSessionHash});
}
async function handleAdminPush(request,env){
  let body;try{body=await request.json()}catch{return json({error:"Invalid JSON"},400,{"Cache-Control":"no-store"})}
  if(!(await verifyAdminSession(request,env)))return json({error:"נדרשת התחברות"},401,{"Cache-Control":"no-store"});
  const action=String(body?.action||"").slice(0,30);
  const title=cleanText(String(body?.title||"")).slice(0,120);
  const message=cleanText(String(body?.body||"")).slice(0,220);
  let url="/";try{const u=new URL(String(body?.url||"/"),new URL(request.url).origin);if(u.origin===new URL(request.url).origin)url=`${u.pathname}${u.search}${u.hash}`;}catch{}
  const deviceId=String(body?.deviceId||"").replace(/[^a-zA-Z0-9._:-]/g,"").slice(0,120);
  return adminHubCall(env,"/admin/push",{action,title,body:message,url,deviceId});
}


function feedPromoCacheKey(origin=PUBLIC_SITE_ORIGIN){let base=PUBLIC_SITE_ORIGIN;try{base=new URL(String(origin||PUBLIC_SITE_ORIGIN)).origin}catch{}return new Request(`${base}${FEED_PROMO_CACHE_PATH}`,{method:"GET"})}
async function readFeedPromo(request){
  const requestOrigin=new URL(request.url).origin,keys=[feedPromoCacheKey(PUBLIC_SITE_ORIGIN)];if(requestOrigin!==PUBLIC_SITE_ORIGIN)keys.push(feedPromoCacheKey(requestOrigin));
  try{for(let i=0;i<keys.length;i++){const cached=await caches.default.match(keys[i]);if(!cached)continue;const value=await cached.json();feedPromoMemory=value;if(i>0)await caches.default.put(keys[0],new Response(JSON.stringify(value),{headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"public, max-age=31536000"}}));return value}}catch{}
  if(feedPromoMemory)return feedPromoMemory;
  return{active:false,text:"",url:"",imageData:"",updatedAt:null}
}
async function writeFeedPromo(request,promo){
  feedPromoMemory=promo;const requestOrigin=new URL(request.url).origin,keys=[feedPromoCacheKey(PUBLIC_SITE_ORIGIN)];if(requestOrigin!==PUBLIC_SITE_ORIGIN)keys.push(feedPromoCacheKey(requestOrigin));
  try{await Promise.all(keys.map(key=>caches.default.put(key,new Response(JSON.stringify(promo),{headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"public, max-age=31536000"}}))))}catch(e){console.warn("Feed promo cache write failed",e)}
}
async function handleFeedPromoPublic(request){return json(await readFeedPromo(request),200,{"Cache-Control":"no-store","X-Koteret-Promo-Store":"edge-cache"})}
async function handleFeedPromoAdmin(request,env){
  let body;try{body=await request.json()}catch{return json({error:"Invalid JSON"},400,{"Cache-Control":"no-store"})}
  if(!(await verifyAdminSession(request,env)))return json({error:"נדרשת התחברות"},401,{"Cache-Control":"no-store"});
  const action=String(body?.action||"get");
  const current=await readFeedPromo(request);
  if(action==="get"){const stats=current?.id?(await adminHubJson(env,"/ad/stats",{slot:"feed",id:current.id}).catch(()=>({stats:{views:0,clicks:0}}))).stats:{views:0,clicks:0};return json({ok:true,promo:{...current,stats}},200,{"Cache-Control":"no-store"});}
  if(action==="remove"){if(current?.id)await adminHubJson(env,"/ad/delete",{slot:"feed",id:current.id}).catch(()=>{});const promo={active:false,id:"",text:"",url:"",imageData:"",imageMeta:{},updatedAt:new Date().toISOString()};await writeFeedPromo(request,promo);return json({ok:true,promo},200,{"Cache-Control":"no-store"})}
  if(action==="save"){const promo=sanitizePromoPayload(body?.promo||{},current);if(!promo.active)return json({error:"יש להזין מלל וקישור תקין"},400,{"Cache-Control":"no-store"});await writeFeedPromo(request,promo);const stats=(await adminHubJson(env,"/ad/stats",{slot:"feed",id:promo.id}).catch(()=>({stats:{views:0,clicks:0}}))).stats;return json({ok:true,promo:{...promo,stats}},200,{"Cache-Control":"no-store"})}
  return json({error:"Unknown action"},400,{"Cache-Control":"no-store"})
}

async function serveNoCacheAsset(request, env, assetPath, contentType = "application/octet-stream") {
  const assetRequest = new Request(new URL(assetPath, request.url), request);
  const asset = await env.ASSETS.fetch(assetRequest);
  if (!asset.ok) return asset;
  const headers = new Headers(asset.headers);
  headers.set("Content-Type", contentType);
  // HTML and the service worker must always revalidate. Versioned CSS/JS/manifest
  // can safely stay in the browser cache because every release changes ?v=.
  const requestedVersion = new URL(request.url).searchParams.get("v") || "";
  const versionedStatic = assetPath !== "/sw.js" && /^\d+\.\d+\.\d+$/.test(requestedVersion);
  headers.set("Cache-Control", versionedStatic ? "public, max-age=31536000, immutable" : "no-cache, max-age=0, must-revalidate");
  headers.set("X-Content-Type-Options", "nosniff");
  return new Response(asset.body, { status: asset.status, statusText: asset.statusText, headers });
}

async function serveHtmlAsset(request, env, origin, assetPath) {
  const assetUrl = new URL(assetPath, request.url);
  // Preserve query parameters only for cache-busting/debug parameters; the
  // requested asset path itself is explicit and cannot be normalized into a loop.
  assetUrl.search = new URL(request.url).search;
  const assetRequest = new Request(assetUrl, request);
  const asset = await env.ASSETS.fetch(assetRequest);
  if (!asset.ok) return asset;

  const headers = new Headers(asset.headers);
  headers.set("Content-Type", "text/html; charset=utf-8");
  headers.set("Cache-Control", "no-cache, no-store, max-age=0, must-revalidate");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("X-Robots-Tag", "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");
  headers.set("X-Frame-Options", "SAMEORIGIN");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "geolocation=(self), camera=(), microphone=(), payment=(), usb=()");
  headers.set("Content-Security-Policy", "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self' https://www.google.com; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https:; connect-src 'self' https:; manifest-src 'self'; worker-src 'self'; upgrade-insecure-requests");
  headers.set("Cross-Origin-Opener-Policy", "same-origin-allow-popups");

  // HEAD must remain body-less, while GET receives the rewritten HTML.
  if (request.method === "HEAD") {
    return new Response(null, { status: 200, headers });
  }
  const html = (await asset.text()).replaceAll("__SITE_URL__", PUBLIC_SITE_ORIGIN);
  headers.delete("Content-Length");
  return new Response(html, { status: 200, headers });
}

async function serveEscalationHtmlAsset(request, env, origin) {
  const assetUrl = new URL("/escalation.html", request.url);
  const asset = await env.ASSETS.fetch(new Request(assetUrl, request));
  if (!asset.ok) return asset;
  const headers = new Headers(asset.headers);
  headers.set("Content-Type", "text/html; charset=utf-8");
  headers.set("Cache-Control", "no-cache, no-store, max-age=0, must-revalidate");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("X-Robots-Tag", "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");
  headers.set("X-Frame-Options", "SAMEORIGIN");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "geolocation=(), camera=(), microphone=(), payment=(), usb=()");
  headers.set("Content-Security-Policy", "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https:; connect-src 'self' https:; manifest-src 'self'; upgrade-insecure-requests");
  headers.set("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
  if (request.method === "HEAD") return new Response(null, { status: 200, headers });
  const html = (await asset.text()).replaceAll("__SITE_URL__", PUBLIC_SITE_ORIGIN);
  headers.delete("Content-Length");
  return new Response(html, { status: 200, headers });
}

function robotsResponse(origin) {
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}

function sitemapResponse(origin) {
  const today = new Date().toISOString();
  const safeOrigin = escapeXml(origin);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${safeOrigin}/</loc><lastmod>${today}</lastmod><changefreq>hourly</changefreq><priority>1.0</priority></url>
  <url><loc>${safeOrigin}/about</loc><changefreq>monthly</changefreq><priority>0.6</priority></url>
  <url><loc>${safeOrigin}/how-it-works</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>
  <url><loc>${safeOrigin}/escalation</loc><lastmod>${today}</lastmod><changefreq>hourly</changefreq><priority>0.9</priority></url>
  <url><loc>${safeOrigin}/contact</loc><changefreq>yearly</changefreq><priority>0.4</priority></url>
  <url><loc>${safeOrigin}/copyright</loc><changefreq>monthly</changefreq><priority>0.5</priority></url>
  <url><loc>${safeOrigin}/privacy</loc><changefreq>yearly</changefreq><priority>0.4</priority></url>
  <url><loc>${safeOrigin}/terms</loc><changefreq>yearly</changefreq><priority>0.4</priority></url>
</urlset>`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=1800" } });
}

function escapeXml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[ch]));
}

function loggedWaitUntil(ctx, promise, label = "background task") {
  if (!ctx?.waitUntil) return;
  ctx.waitUntil(Promise.resolve(promise).catch((error) => {
    console.warn(`${label} failed`, error);
  }));
}

async function handleEmergencyAlerts(env, ctx) {
  const endpoint = "https://www.oref.org.il/WarningMessages/alert/alerts.json";
  const cache = caches.default;
  const cacheKey = new Request("https://hadashota.internal/v120/oref-current", { method: "GET" });
  const cached = await cache.match(cacheKey);
  if (cached) return cors(cached);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort("timeout"), 3500);
  try {
    const response = await fetch(endpoint, {
      signal: controller.signal,
      redirect: "follow",
      headers: {
        "Accept": "application/json,text/plain,*/*",
        "Referer": "https://www.oref.org.il/",
        "X-Requested-With": "XMLHttpRequest",
        "User-Agent": "Mozilla/5.0 (compatible; KoteretPlus/119.0; +https://www.oref.org.il/)",
        "Cache-Control": "no-cache"
      },
      cf: { cacheEverything: true, cacheTtl: 2 }
    });
    if (!response.ok) throw new Error(`OREF HTTP ${response.status}`);
    const raw = (await response.text()).replace(/^\uFEFF/, "").trim();
    const parsed = raw && raw !== "null" ? JSON.parse(raw) : null;
    const payload = {
      ok: true,
      source: "פיקוד העורף",
      official: true,
      checkedAt: new Date().toISOString(),
      alerts: normalizeOrefCurrentAlerts(parsed)
    };
    const clientResponse = json(payload, 200, {
      "Cache-Control":"no-store, no-cache, must-revalidate, max-age=0",
      "Pragma":"no-cache"
    });
    const sharedResponse = json(payload, 200, {
      "Cache-Control":"public, max-age=0, s-maxage=2"
    });
    loggedWaitUntil(ctx, cache.put(cacheKey, sharedResponse), "OREF cache write");
    if(payload.alerts.length)loggedWaitUntil(ctx, queueOrefAlerts(env,payload.alerts), "OREF push queue");
    return clientResponse;
  } catch (error) {
    return json({ ok:false, source:"פיקוד העורף", official:true, checkedAt:new Date().toISOString(), alerts:[], error:String(error?.message || error) }, 502, { "Cache-Control":"no-store" });
  } finally { clearTimeout(timeout); }
}

function normalizeOrefCurrentAlerts(payload) {
  if (!payload) return [];
  const rows = Array.isArray(payload) ? payload : [payload];
  return rows.flatMap((row, index) => {
    if (!row || typeof row !== "object") return [];
    const areas = Array.isArray(row.data) ? row.data : Array.isArray(row.cities) ? row.cities : Array.isArray(row.areas) ? row.areas : [];
    const cleanedAreas = [...new Set(areas.map((area) => String(area || "").trim()).filter(Boolean))];
    if (!cleanedAreas.length && !row.title && !row.desc) return [];
    return [{
      id: String(row.id || row.notificationId || `${row.cat || row.category || "alert"}-${index}-${cleanedAreas.join("|")}`),
      category: String(row.cat ?? row.category ?? row.threat ?? ""),
      title: String(row.title || row.desc || "התרעה פעילה").trim(),
      description: String(row.desc || row.description || "").trim(),
      areas: cleanedAreas,
      isDrill: Boolean(row.isDrill || row.drill),
      rawTime: row.time || row.alertDate || null
    }];
  }).filter((alert) => !alert.isDrill);
}


async function queueOrefAlerts(env,alerts=[]){
  const stub=pushHubStub(env);if(!stub)return;
  const rows=(Array.isArray(alerts)?alerts:[]).filter((a)=>a&&!a.isDrill).slice(0,10);
  for(const alert of rows){
    const areas=[...new Set((Array.isArray(alert.areas)?alert.areas:[]).map((x)=>String(x||"").trim()).filter(Boolean))].slice(0,80);
    const id=String(alert.id||"").slice(0,160);
    const title=cleanPushTitle(alert.title||"התרעת פיקוד העורף")||"התרעת פיקוד העורף";
    const fingerprint=`oref:${await sha256Base64Url(`${id}|${title}|${areas.join("|")}`)}`;
    const notification={fingerprint,kind:"oref",title:`🚨 ${title}`,body:areas.length?areas.slice(0,8).join(", "):"התקבלה התרעה חדשה של פיקוד העורף",url:"/",areas,at:new Date().toISOString()};
    await stub.fetch(new Request("https://push.internal/queue",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(notification)}));
  }
}

function mediaQueryVariants(raw, category = "other") {
  const text = cleanText(raw || "");
  const pieces = text.split("|").map((x) => cleanText(x)).filter(Boolean);
  const map = [
    [/איראן|איראני/g, "Iran"], [/כווית/g, "Kuwait"], [/בחריין/g, "Bahrain"], [/קטאר/g, "Qatar"],
    [/ירדן/g, "Jordan"], [/עיראק/g, "Iraq"], [/סעודיה/g, "Saudi Arabia"], [/תימן/g, "Yemen"],
    [/טהרן/g, "Tehran"], [/לבנון|ביירות/g, "Lebanon Beirut"], [/סוריה|דמשק/g, "Syria Damascus"],
    [/ישראל/g, "Israel"], [/נתניהו/g, "Benjamin Netanyahu"], [/טראמפ/g, "Donald Trump"],
    [/כנסת/g, "Knesset Israel"], [/צה.?ל/g, "Israel Defense Forces"], [/משטרה/g, "Israel Police"],
    [/טיל|טילים|ירי|שיגור/g, "missile"], [/תקיפה|מתקפה|הפצצה/g, "air strike"],
    [/יירוט|יירוטים/g, "interception"], [/מטוס|חיל האוויר/g, "military aircraft"],
    [/נעדר|נעדרת|חיפושים/g, "missing person"], [/אותר|נמצא|נמצאה/g, "rescue"],
    [/בחירות/g, "election Israel"], [/ממשלה|קואליציה/g, "Israel government"],
    [/נתב.?ג|נמל התעופה/g, "Ben Gurion Airport"], [/בורסה|מניות|שוק ההון/g, "stock market Israel"],
    [/טלפון|טלפונים|סלולרי|נייד/g, "smartphone mobile phone"], [/הודעת אזהרה|הודעת חירום|התראת חירום|אזעקת חירום/g, "emergency alert notification"],
    [/התרעה|אזהרה/g, "alert warning"], [/אזרחים/g, "civilians people"],
    [/אופנוע|אופנוען|רוכב אופנוע/g, "motorcycle rider"], [/קטנוע/g, "motor scooter rider"],
    [/תאונה|התנגשות|נפצע|נפגע/g, "traffic accident"], [/מכונית|רכב/g, "car vehicle"],
    [/צאט.?גיפיטי|צ.?אט.?ג.?יפיטי|ChatGPT/gi, "OpenAI ChatGPT"], [/OpenAI/gi, "OpenAI"],
    [/תקלה|שיבוש|לא עובד|נפל/g, "service outage"]
  ];
  const translate = (value) => {
    let q = cleanText(value);
    for (const [re, replacement] of map) q = q.replace(re, ` ${replacement} `);
    const normalized = q.replace(/[א-ת]+/g, " ").replace(/[|•:;–—-]+/g, " ").replace(/\s+/g, " ").trim();
    const seen = new Set();
    return normalized.split(/\s+/).filter((token) => {
      const key = token.toLowerCase();
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    }).join(" ");
  };
  const fallbackMap = {
    security: "Israel military security",
    politics: "Knesset Israel politics",
    diplomatic: "Israel diplomacy",
    other: ""
  };
  const out = [];
  const push = (q, specificity = 1) => {
    q = cleanText(q).slice(0, 100);
    if (q && !out.some((row) => row.q === q)) out.push({ q, specificity });
  };

  // High-value subject rescue queries. These remain semantically strict, but
  // avoid ending with no image merely because a long event query was too specific.
  const concepts = mediaConcepts(text);
  if (concepts.has("openai")) {
    push("OpenAI logo", 4);
    push("ChatGPT OpenAI", 4);
  }
  if (concepts.has("motorcycle")) {
    push("motorcycle rider", 4);
    push("motorcycle", 3);
  }
  if (concepts.has("scooter")) {
    push("motor scooter", 4);
  }
  // Exact structured pieces first: person -> entity/action pair -> strongest headline.
  pieces.slice(0, 4).forEach((part, idx) => {
    const translated = translate(part);
    if (translated) push(translated, idx === 0 ? 4 : idx === 1 ? 3 : 2);
    if (/^[\p{L}\p{N}\s.'’-]{3,70}$/u.test(part)) push(part, idx === 0 ? 4 : 2);
  });
  // Then useful combinations of English entities/actions.
  const translatedAll = translate(text);
  if (translatedAll) {
    const words = translatedAll.split(/\s+/).filter(Boolean);
    if (words.length > 2) push(words.slice(0, 7).join(" "), 2);
    // Location-only queries are allowed only as illustrative archive imagery.
    // They are deliberately lower-specificity than event/person searches.
    const knownPlaces = ["Iran","Kuwait","Bahrain","Qatar","Jordan","Iraq","Saudi Arabia","Yemen","Tehran","Lebanon","Beirut","Syria","Damascus","Israel","Ben Gurion Airport","Knesset Israel"];
    for (const place of knownPlaces) if (translatedAll.toLowerCase().includes(place.toLowerCase())) push(place, 1);
  }
  // Generic category imagery is a true last resort. It is explicitly marked as
  // illustrative in the response so users never mistake an archive/location photo
  // for a photograph of the exact event.
  const genericFallback = fallbackMap[category] || fallbackMap.other;
  if (genericFallback) push(genericFallback, 0);
  return out.slice(0, 10);
}

function mediaTokens(value) {
  return new Set(cleanText(value || "").toLowerCase()
    .replace(/[^a-z0-9\u0590-\u05ff ]+/g, " ")
    .split(/\s+/).filter((t) => t.length >= 3 && !["the","and","with","from","news","israel","photo","image","file","חדשות","דיווח","דיווחים"].includes(t)));
}

function mediaConcepts(value) {
  const text = cleanText(value || "").toLowerCase();
  const concepts = new Set();
  const has = (re) => re.test(text);

  if (has(/\bmotorcycle\b|\bmotorbike\b|אופנוע/)) concepts.add("motorcycle");
  if (has(/\bscooter\b|קטנוע/)) concepts.add("scooter");
  if (has(/\bcar\b|\bautomobile\b|\bvehicle\b|מכונית|רכב/)) concepts.add("car");
  if (has(/\broad\b|\bstreet\b|\bhighway\b|\broute\b|כביש|דרך/)) concepts.add("road");

  if (has(/\bopenai\b|\bchatgpt\b|\bgpt[- ]?[0-9a-z]*\b|צאט.?גיפיטי/)) concepts.add("openai");
  if (has(/\banthropic\b|\bclaude\b/)) concepts.add("anthropic");
  if (has(/\bgemini\b/)) concepts.add("gemini");
  if (has(/\bmicrosoft\b|\bwindows\b|\bazure\b/)) concepts.add("microsoft");
  if (has(/\bapple\b|אפל/)) concepts.add("apple");

  if (has(/\boutage\b|\bincident\b|\bdown\b|תקלה|שיבוש/)) concepts.add("outage");
  if (has(/\baccident\b|\bcrash\b|\bcollision\b|תאונ|התנגש/)) concepts.add("accident");
  if (has(/\bmissile\b|\brocket\b|טיל|רקט/)) concepts.add("missile");
  if (has(/\bair strike\b|\battack\b|תקיפ|הפצצ/)) concepts.add("attack");
  if (has(/\bphone\b|\bsmartphone\b|\bmobile\b|טלפונ|סלולרי/)) concepts.add("phone");
  return concepts;
}

// V248 cost/rights guardrail: legacy article-image scraping and Commons/Openverse
// lookup code was removed entirely. /api/media and /api/source-image are retired
// above with HTTP 410; the UI can display only exact, explicitly reusable media
// already attached to the selected news item.

async function handleUtilities(request, ctx) {
  const requestUrl = new URL(request.url);
  const cityKey = CITIES[requestUrl.searchParams.get("city")] ? requestUrl.searchParams.get("city") : "telaviv";
  const city = CITIES[cityKey];

  const weatherUrl = new URL("https://api.open-meteo.com/v1/forecast");
  weatherUrl.searchParams.set("latitude", String(city.latitude));
  weatherUrl.searchParams.set("longitude", String(city.longitude));
  weatherUrl.searchParams.set("current", "temperature_2m,apparent_temperature,weather_code,wind_speed_10m");
  weatherUrl.searchParams.set("daily", "temperature_2m_max,temperature_2m_min,precipitation_probability_max");
  weatherUrl.searchParams.set("timezone", "Asia/Jerusalem");
  weatherUrl.searchParams.set("forecast_days", "2");

  const shabbatUrl = new URL("https://www.hebcal.com/shabbat");
  shabbatUrl.searchParams.set("cfg", "json");
  shabbatUrl.searchParams.set("latitude", String(city.latitude));
  shabbatUrl.searchParams.set("longitude", String(city.longitude));
  shabbatUrl.searchParams.set("tzid", "Asia/Jerusalem");
  shabbatUrl.searchParams.set("b", String(city.candleMinutes));
  shabbatUrl.searchParams.set("M", "on");
  shabbatUrl.searchParams.set("leyning", "off");

  // Market quotes are requested fresh on every utilities refresh. Yahoo Finance is
  // the primary global market source; Bank of Israel remains a safety fallback.
  const usdMarketUrl = "https://query1.finance.yahoo.com/v8/finance/chart/USDILS=X?interval=1m&range=1d";
  const eurMarketUrl = "https://query1.finance.yahoo.com/v8/finance/chart/EURILS=X?interval=1m&range=1d";
  const exchangeRatesUrl = "https://boi.org.il/PublicApi/GetExchangeRates?asXML=true";
  const frankfurterUrl = "https://api.frankfurter.dev/v1/latest?base=USD&symbols=ILS,EUR";

  const [weatherResult, shabbatResult, usdMarketResult, eurMarketResult, frankfurterResult, boiResult] = await Promise.allSettled([
    fetchJsonWithTimeout(weatherUrl.toString(), 4500),
    fetchJsonWithTimeout(shabbatUrl.toString(), 4500),
    fetchJsonFreshWithTimeout(usdMarketUrl, 5000),
    fetchJsonFreshWithTimeout(eurMarketUrl, 5000),
    fetchJsonWithTimeout(frankfurterUrl, 5000),
    fetchTextWithTimeout(exchangeRatesUrl, 5000)
  ]);

  const weather = weatherResult.status === "fulfilled" ? normalizeWeather(weatherResult.value) : null;
  const shabbat = shabbatResult.status === "fulfilled" ? normalizeShabbat(shabbatResult.value) : null;
  const usdMarket = usdMarketResult.status === "fulfilled" ? normalizeYahooFx(usdMarketResult.value) : null;
  const eurMarket = eurMarketResult.status === "fulfilled" ? normalizeYahooFx(eurMarketResult.value) : null;
  const frankfurterRates = frankfurterResult.status === "fulfilled" ? normalizeFrankfurterFx(frankfurterResult.value) : null;
  const boiRates = boiResult.status === "fulfilled" ? normalizeBoiExchangeRates(boiResult.value) : null;

  let exchangeRates = null;
  if (Number.isFinite(usdMarket?.rate) || Number.isFinite(eurMarket?.rate)) {
    exchangeRates = {
      USD: Number.isFinite(usdMarket?.rate) ? usdMarket.rate : frankfurterRates?.USD ?? boiRates?.USD ?? null,
      EUR: Number.isFinite(eurMarket?.rate) ? eurMarket.rate : frankfurterRates?.EUR ?? boiRates?.EUR ?? null,
      date: usdMarket?.timestamp || eurMarket?.timestamp || new Date().toISOString(),
      source: "Yahoo Finance",
      live: true
    };
  } else if (frankfurterRates) {
    exchangeRates = { ...frankfurterRates, live: false, online: true };
  } else if (boiRates) {
    exchangeRates = { ...boiRates, live: false, online: false };
  }

  return json({
    ok: !!(weather || shabbat || exchangeRates),
    city: { key: cityKey, name: city.name },
    generatedAt: new Date().toISOString(),
    weather,
    shabbat,
    exchangeRates
  }, 200, {
    "Cache-Control": "no-store, max-age=0"
  });
}

async function fetchJsonWithTimeout(url, timeoutMs) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort("timeout"), timeoutMs);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      redirect: "follow",
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; HadashotaNews/1.0; +news-aggregator)",
        "Accept": "application/json"
      },
      cf: { cacheEverything: true, cacheTtl: 600 }
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchJsonFreshWithTimeout(url, timeoutMs) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort("timeout"), timeoutMs);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      redirect: "follow",
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; HadashotaNews/1.0; +news-aggregator)",
        "Accept": "application/json",
        "Cache-Control": "no-cache"
      },
      cf: { cacheEverything: false, cacheTtl: 0 }
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}


function normalizeFrankfurterFx(data) {
  const ilsPerUsd = Number(data?.rates?.ILS);
  const eurPerUsd = Number(data?.rates?.EUR);
  const USD = Number.isFinite(ilsPerUsd) ? ilsPerUsd : null;
  const EUR = Number.isFinite(ilsPerUsd) && Number.isFinite(eurPerUsd) && eurPerUsd > 0 ? ilsPerUsd / eurPerUsd : null;
  if (!Number.isFinite(USD) && !Number.isFinite(EUR)) return null;
  return {
    USD,
    EUR,
    date: data?.date || null,
    source: "Frankfurter"
  };
}

function normalizeYahooFx(data) {
  const result = data?.chart?.result?.[0];
  if (!result) return null;
  const meta = result.meta || {};
  let rate = Number(meta.regularMarketPrice);

  if (!Number.isFinite(rate)) {
    const closes = result.indicators?.quote?.[0]?.close;
    if (Array.isArray(closes)) {
      for (let i = closes.length - 1; i >= 0; i -= 1) {
        const value = Number(closes[i]);
        if (Number.isFinite(value)) {
          rate = value;
          break;
        }
      }
    }
  }

  if (!Number.isFinite(rate)) return null;
  const marketTime = Number(meta.regularMarketTime);
  return {
    rate,
    timestamp: Number.isFinite(marketTime) ? new Date(marketTime * 1000).toISOString() : new Date().toISOString()
  };
}

async function fetchTextWithTimeout(url, timeoutMs) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort("timeout"), timeoutMs);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      redirect: "follow",
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; HadashotaNews/1.0; +news-aggregator)",
        "Accept": "application/xml,text/xml,text/plain;q=0.9,*/*;q=0.8"
      },
      cf: { cacheEverything: true, cacheTtl: 300 }
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.text();
  } finally {
    clearTimeout(timeout);
  }
}

function normalizeWeather(data) {
  if (!data?.current) return null;
  return {
    temperature: numberOrNull(data.current.temperature_2m),
    apparentTemperature: numberOrNull(data.current.apparent_temperature),
    weatherCode: numberOrNull(data.current.weather_code),
    windSpeed: numberOrNull(data.current.wind_speed_10m),
    max: numberOrNull(data.daily?.temperature_2m_max?.[0]),
    min: numberOrNull(data.daily?.temperature_2m_min?.[0]),
    rainChance: numberOrNull(data.daily?.precipitation_probability_max?.[0])
  };
}

function normalizeShabbat(data) {
  const items = Array.isArray(data?.items) ? data.items : [];
  const candles = items.find((item) => item.category === "candles");
  const havdalah = items.find((item) => item.category === "havdalah");
  const parasha = items.find((item) => item.category === "parashat");
  return {
    candleLighting: candles?.date || null,
    havdalah: havdalah?.date || null,
    parasha: cleanText(parasha?.hebrew || parasha?.title || "")
  };
}

function normalizeBoiExchangeRates(xml) {
  const source = String(xml || "");
  if (!source) return null;

  const readRate = (code) => {
    const blocks = source.match(/<(?:ExchangeRate|ExchangeRateDTO|ExchangeRateResponseDTO|ExchangeRateResponseCollectioDTO)[^>]*>[\s\S]*?<\/(?:ExchangeRate|ExchangeRateDTO|ExchangeRateResponseDTO|ExchangeRateResponseCollectioDTO)>/gi) || [source];
    for (const block of blocks) {
      if (!new RegExp(`<Key>\\s*${code}\\s*</Key>`, "i").test(block)) continue;
      const match = block.match(/<CurrentExchangeRate>\s*([0-9.]+)\s*<\/CurrentExchangeRate>/i);
      const rate = match ? Number(match[1]) : NaN;
      if (Number.isFinite(rate)) return rate;
    }

    const aroundKey = source.match(new RegExp(`<Key>\\s*${code}\\s*</Key>[\\s\\S]{0,1200}?<CurrentExchangeRate>\\s*([0-9.]+)`, "i"));
    const beforeKey = source.match(new RegExp(`<CurrentExchangeRate>\\s*([0-9.]+)\\s*<\\/CurrentExchangeRate>[\\s\\S]{0,1200}?<Key>\\s*${code}\\s*</Key>`, "i"));
    const value = Number(aroundKey?.[1] || beforeKey?.[1]);
    return Number.isFinite(value) ? value : null;
  };

  const USD = readRate("USD");
  const EUR = readRate("EUR");
  if (!Number.isFinite(USD) && !Number.isFinite(EUR)) return null;

  const dateMatch = source.match(/<(?:LastUpdate|UpdateDate|Date)>\s*([^<]+)\s*<\/(?:LastUpdate|UpdateDate|Date)>/i);
  return { USD, EUR, date: dateMatch?.[1]?.trim() || null, source: "Bank of Israel" };
}

function numberOrNull(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function getShardSources(shard) {
  const mainstreamOrder = new Map([
    ["ynet", 120], ["walla", 118], ["n12", 116], ["kan", 114], ["israelhayom", 112],
    ["13tv", 110], ["maariv", 108], ["jpost", 102], ["timesofisrael", 100], ["globes", 96],
    ["calcalist", 92], ["srugim", 88], ["arutz7", 86], ["kikar", 84], ["now14", 82]
  ]);
  const priority = (source) => {
    if (source.kind === "telegram") {
      return (source.official ? 120 : 0)
        + (source.verified ? 35 : 0)
        + (source.independent ? -5 : 0);
    }
    return (mainstreamOrder.get(source.publisher) || 60)
      + (source.adapter === "rss" ? 8 : source.adapter === "jsonld" ? 4 : 0)
      + (source.official ? 2 : 0);
  };

  const sites = SOURCES
    .filter((source) => source.kind !== "telegram" && sourceCollectionAllowed(source))
    .sort((a, b) => priority(b) - priority(a));

  const telegram = SOURCES
    .filter((source) => source.kind === "telegram" && sourceCollectionAllowed(source))
    .sort((a, b) => priority(b) - priority(a));

  // V242: public RSS + official institutional sources + Telegram fact signals
  // participate. Commercial HTML/JSON-LD scraping stays off by default. This keeps
  // the newsroom populated while lowering both legal surface and external fetches.
  const split3 = (rows) => [0,1,2].map((bucket) => rows.filter((_,index)=>index%3===bucket));
  const [sites1,sites2,sites3]=split3(sites);
  const [telegram1,telegram2,telegram3]=split3(telegram);
  const shardMap = {
    "sites-1": sites1,
    "sites-2": sites2,
    "sites-3": sites3,
    "telegram-1": telegram1,
    "telegram-2": telegram2,
    "telegram-3": telegram3,

    // Backward-compatible aliases for diagnostics/manual inspection only.
    "sites": sites,
    "telegram": telegram
  };

  return shardMap[shard] || sites;
}


function summarizeSourceHealth(settled, now, cutoff) {
  return settled.map((result) => {
    const recentItems = result.items.filter((item) => {
      const t = Date.parse(item.publishedAt);
      return Number.isFinite(t) && t >= cutoff && t <= now + 10 * 60 * 1000;
    });
    const lastItemAt = recentItems[0]?.publishedAt || result.items[0]?.publishedAt || null;
    const freshnessMinutes = lastItemAt ? Math.max(0, (now - Date.parse(lastItemAt)) / 60000) : 9999;
    let healthScore = 100;
    if (result.error) healthScore -= 70;
    if (!recentItems.length) healthScore -= 20;
    if (result.latencyMs > 5000) healthScore -= 18;
    else if (result.latencyMs > 3000) healthScore -= 9;
    if (freshnessMinutes > 360) healthScore -= 12;
    healthScore = Math.max(0, Math.min(100, Math.round(healthScore)));
    const healthStatus = healthScore < 35 ? "offline" : healthScore < 70 ? "degraded" : "healthy";
    return {
      id: result.source.id,
      publisher: result.source.publisher,
      name: result.source.name,
      kind: result.source.kind,
      home: result.source.home,
      verified: !!result.source.verified,
      official: !!result.source.official,
      independent: !!result.source.independent,
      rightsPolicy: sourceRightsPolicy(result.source).collection,
      factsOnly: sourceRightsPolicy(result.source).factsOnly === true,
      mediaReuseAllowed: sourceRightsPolicy(result.source).media === true,
      itemCount: recentItems.length,
      latencyMs: result.latencyMs,
      lastItemAt,
      healthScore,
      healthStatus,
      error: result.error || null
    };
  }).sort((a,b) =>
    Number(b.official) - Number(a.official) ||
    b.healthScore - a.healthScore ||
    Date.parse(b.lastItemAt || 0) - Date.parse(a.lastItemAt || 0)
  );
}

const NEWS_BUNDLE_SHARDS = ["sites-1", "sites-2", "sites-3", "telegram-1", "telegram-2", "telegram-3"];

// CPU optimization: shared news snapshots are produced by this Worker with a
// stable JSON layout. On cache hits, avoid parsing and re-stringifying the full
// payload merely to flip servedFromCache and append servedAt. The slow fallback
// preserves the previous behavior for any unexpected/legacy cache entry.
function markCachedNewsPayloadText(rawText, servedAt) {
  const raw = String(rawText || "").trim();
  if (!raw.startsWith("{") || !raw.endsWith("}")) return null;
  const itemsIndex = raw.indexOf('"items":[');
  const marker = '"servedFromCache":false';
  const markerIndex = raw.indexOf(marker);
  if (itemsIndex < 0 || markerIndex < 0 || markerIndex > itemsIndex) return null;
  const marked = `${raw.slice(0, markerIndex)}"servedFromCache":true${raw.slice(markerIndex + marker.length)}`;
  return `${marked.slice(0, -1)},"servedAt":${JSON.stringify(servedAt)}}`;
}

function cachedNewsPayloadText(rawText, servedAt) {
  const fast = markCachedNewsPayloadText(rawText, servedAt);
  if (fast) return fast;
  try {
    const payload = JSON.parse(String(rawText || ""));
    if (!payload || !Array.isArray(payload.items)) return null;
    payload.servedFromCache = true;
    payload.servedAt = servedAt;
    return JSON.stringify(payload);
  } catch {
    return null;
  }
}


// V242 — COPYRIGHT-SAFE PUBLIC NEWS PROJECTION WITH FULL FACT-SIGNAL SOURCE COVERAGE.
// Raw publisher/Telegram wording is used only inside this Worker/DO for fact
// detection, clustering and ranking. Public APIs, browser snapshots and Push
// receive an independently worded factual headline and never raw preview text.
const PUBLIC_NEWS_CACHE_VERSION = "247";
const PUBLIC_NEWS_GENERIC_LABEL = Object.freeze({
  security:"עדכון ביטחוני חדש",
  politics:"התפתחות פוליטית חדשה",
  diplomatic:"התפתחות מדינית חדשה",
  other:"עדכון חדשותי חדש"
});

function internalNewsCacheKey(shard, lastGood=false){
  return new Request(`https://hadashota.internal-news.local/v249/${lastGood?"last-good":"current"}?shard=${encodeURIComponent(shard)}`,{method:"GET"});
}

function publicStripPublisherStyle(value){
  return cleanText(String(value||""))
    .replace(/^(?:פרסום ראשון|בלעדי|חשיפה|דרמה|סערה|צפו|תיעוד|תיעוד דרמטי|מתעדכן|דיווח ראשוני|ראשוני|מבזק)\s*[:\-–—]\s*/iu,"")
    .replace(/^(?:לפי דיווחים?|על פי דיווחים?|דיווח:)\s*/iu,"")
    .replace(/\s*\|\s*[^|]{2,30}$/u,"")
    .replace(/!{2,}/g,"!").replace(/\s+/g," ").trim();
}

function publicHeadlineSimilarity(a,b){
  // V242: copyright risk is about expression, not merely sharing the same factual
  // vocabulary. Compare ordered word pairs so a real syntactic rewrite is not
  // rejected just because names, places and numbers necessarily stay identical.
  const words=(value)=>normalizeHebrew(publicStripPublisherStyle(value)).split(/\s+/).filter(Boolean).slice(0,36);
  const A=words(a),B=words(b);
  if(!A.length||!B.length)return 0;
  if(A.join(" ")===B.join(" "))return 1;
  const pairs=(rows)=>new Set(rows.slice(0,-1).map((w,i)=>`${w} ${rows[i+1]}`));
  const PA=pairs(A),PB=pairs(B);
  if(!PA.size||!PB.size)return 0;
  let hit=0;for(const pair of PA)if(PB.has(pair))hit++;
  const containment=hit/Math.max(1,Math.min(PA.size,PB.size));
  const union=PA.size+PB.size-hit;
  const j=union?hit/union:0;
  return Math.max(j,containment*.9);
}


// V248 — Editorial copyright QA. This is deliberately local/deterministic:
// no Workers AI, no external API call, no Durable Object request and no storage write.
// It guards expression similarity while preserving factual anchors and legal qualifiers.
const PUBLIC_EDITORIAL_QA = Object.freeze({
  maxHeadlineSimilarity: 0.82,
  maxSourceRows: 8,
  maxRelatedReports: 12,
  maxUpdates: 18,
  maxHeadlineChars: 140
});
const PUBLIC_QA_STOP_WORDS = new Set([
  "של","את","על","עם","אל","מן","מה","כי","גם","או","אך","אם","זה","זו","אלה","הוא","היא","הם","הן","כל","עוד","כבר","רק","בין","לפי","לאחר","אחרי","לפני","היום","הלילה","הבוקר","הערב","אמש","כעת","עכשיו",
  "דיווח","דיווחים","עדכון","חדשות","חדשותי","חדש","חדשה","נמסר","פורסם","פורסמה","לפי","מטעם","הודעת","לדברי","בידי",
  "הכריז","הכריזה","הכריזו","הודיע","הודיעה","הודיעו","אמר","אמרה","אמרו","מסר","מסרה","מסרו","ציין","ציינה","ציינו","טען","טענה","טענו"
]);
function publicQaTokens(value){
  return normalizeHebrew(publicStripPublisherStyle(value||""))
    .split(/\s+/).map((x)=>x.replace(/^[^א-תa-z0-9%]+|[^א-תa-z0-9%]+$/giu,""))
    .filter((x)=>x && (x.length>=3 || /\d/.test(x)) && !PUBLIC_QA_STOP_WORDS.has(x));
}
function publicFactAnchorCoverage(sourceTitle,rewrittenTitle){
  const src=[...new Set(publicQaTokens(sourceTitle))];
  if(!src.length)return 1;
  const out=new Set(publicQaTokens(rewrittenTitle));
  let hit=0; for(const token of src)if(out.has(token))hit++;
  return hit/src.length;
}

function publicHeadlineReadability(value){
  const t=cleanText(value||"");
  if(!t)return {ok:false,score:0,reason:"empty"};
  const words=t.split(/\s+/).filter(Boolean);
  if(words.length<3||words.length>28)return {ok:false,score:0,reason:"word-count"};
  if(/[,:;\-–—]\s*$/u.test(t))return {ok:false,score:0,reason:"dangling-punctuation"};
  if(/(?:^|\s)(?:של|את|על|עם|אל|כי|אם|או|אך|לפי|בידי|מטעם|בעקבות|בשל|אחרי|לפני)$/u.test(t))return {ok:false,score:0,reason:"dangling-connector"};
  const awkward=[
    /התקבלה אצל .{2,70} החלטה ל/u,
    /החל(?:ה|ו)? בביצוע את/u,
    /^ל.{2,90} (?:נבחר|נבחרה|מונה|מונתה) .{2,70}$/u,
    /(?:^|\s)בידי (?:של|את|על|עם)(?:\s|$)/u,
    /—\s*(?:של|את|על|עם|אל|כי)(?:\s|$)/u,
    /(?:דווח על|פורסם) (?:כי )?דווח/u
  ];
  if(awkward.some((rx)=>rx.test(t)))return {ok:false,score:0,reason:"awkward-order"};
  const normalizedWords=words.map((w)=>normalizeHebrew(w.replace(/[^א-תa-z0-9%]/giu,""))).filter(Boolean);
  for(let i=1;i<normalizedWords.length;i++)if(normalizedWords[i]===normalizedWords[i-1]&&normalizedWords[i].length>1)return {ok:false,score:0,reason:"repeated-word"};
  const opens=(t.match(/\(/g)||[]).length,closes=(t.match(/\)/g)||[]).length;if(opens!==closes)return {ok:false,score:0,reason:"parentheses"};
  // V250: a public headline must contain a real finite predicate. V249 also
  // counted event nouns ("תקיפה", "ירי", "מעצר", "פגישה"...) as predicates,
  // which let attribution fragments such as "לפי הודעת צה״ל, תקיפה נוספת"
  // pass QA. Keep nouns as facts, but require an actual action/state verb.
  const predicate=/(?:^|[\s,;:–—])(?:דווח|דיווחו|פורסם|פורסמה|פרסם|פרסמה|פרסמו|הזהיר|הזהירה|הזהירו|נמסר|נמסרה|נבדק|נבדקה|נבדקים|בוצע|בוצעה|בוצעו|התקבלה|התקבל|התקבלו|נרשמה|נרשם|נרשמו|צפוי|צפויה|צפויים|צפויות|עשוי|עשויה|ייתכן|קיים|קיימת|אושר|אושרה|אושרו|נדחה|נדחתה|נדחו|בוטל|בוטלה|בוטלו|נפתח|נפתחה|נפתחו|נסגר|נסגרה|נסגרו|נעצר|נעצרה|נעצרו|נפצע|נפצעה|נפצעו|נהרג|נהרגה|נהרגו|שוחרר|שוחררה|שוחררו|הגיע|הגיעה|הגיעו|יגיע|תגיע|יגיעו|ייפגש|תיפגש|ייפגשו|נפגש|נפגשה|נפגשו|נערכה|נערך|נערכו|התפטר|התפטרה|פרש|פרשה|הופסק|הופסקה|הופסקו|הושבת|הושבתה|הושבתו|אותר|אותרה|אותרו|נמצא|נמצאה|נמצאו|זוהה|זוהתה|זוהו|פרצה|אירעה|אירעו|נשמע|נשמעה|נשמעו|הופעלו|שוגר|שוגרה|שוגרו|נחתם|נחתמה|נחתמו|נכנסה|נכנס|נכנסו|החל|החלה|החלו|חודש|חודשה|חודשו|הוטלו|תשובץ|ישובץ|ישובצו|נבחר|נבחרה|נבחרו|מונה|מונתה|מונו|עלה|עלתה|עלו|ירד|ירדה|ירדו|הותיר|הותירה|הותירו|קבע|קבעה|קבעו|החליט|החליטה|החליטו|הוגש|הוגשה|הוגשו|הותר|נאסר|נמשכת|נמשך|נמשכו|מתקיים|מתקיימת|מתקיימים|הסתיים|הסתיימה|הסתיימו|התחדש|התחדשה|התחדשו|הציב|הציבה|הציבו|דרש|דרשה|דרשו|קרא|קראה|קראו|תקף|תקפה|תקפו|עצר|עצרה|עצרו|אישר|אישרה|אישרו|פתח|פתחה|פתחו|סגר|סגרה|סגרו|הגיש|הגישה|הגישו|דחה|דחתה|דחו|ביטל|ביטלה|ביטלו|זכה|זכתה|זכו|ניצח|ניצחה|ניצחו|הפסיד|הפסידה|הפסידו|השיק|השיקה|השיקו)(?=$|[\s,.!?;:–—])/u.test(t);
  if(!predicate)return {ok:false,score:0,reason:"no-finite-predicate"};
  let score=70;
  if(/[,.–—]/u.test(t))score+=3;
  if(/^(?:לפי|לדברי|לטענת|דווח|פורסם|נרשמה|נרשם|צפויה|צפוי)/u.test(t))score+=5;
  if(/\d/u.test(t))score+=2;
  if(words.length>=6&&words.length<=18)score+=8;
  if(t.length>=32&&t.length<=118)score+=7;
  return {ok:true,score:Math.min(100,score),reason:"pass"};
}
function publicCandidateSupportScore(candidate,sourceRows=[]){
  const outTokens=new Set(publicQaTokens(candidate));
  const outNums=new Set(String(candidate||"").match(/\d+(?:[.,]\d+)?%?/g)||[]);
  let support=0;
  for(const row of sourceRows){
    const srcTokens=[...new Set(publicQaTokens(row?.text||""))];
    if(!srcTokens.length)continue;
    let hit=0;for(const token of srcTokens)if(outTokens.has(token))hit++;
    const overlap=hit/srcTokens.length;
    const srcNums=String(row?.text||"").match(/\d+(?:[.,]\d+)?%?/g)||[];
    const numbersCompatible=!srcNums.length||srcNums.every((n)=>outNums.has(n));
    if(numbersCompatible&&overlap>=0.34)support+=1;
  }
  return support;
}

function publicHeadlineQa(sourceTitle,rewrittenTitle){
  const source=publicStripPublisherStyle(sourceTitle),out=cleanText(rewrittenTitle||"");
  if(!source||!out||!publicHeadlineUseful(out))return {ok:false,reason:"not-useful",similarity:1,anchorCoverage:0};
  const readability=publicHeadlineReadability(out);
  if(!readability.ok)return {ok:false,reason:`readability-${readability.reason}`,similarity:1,anchorCoverage:0,readability:readability.score};
  if(out.length>PUBLIC_EDITORIAL_QA.maxHeadlineChars)return {ok:false,reason:"too-long",similarity:1,anchorCoverage:0,readability:readability.score};
  if(!publicHeadlinePreservesFacts(source,out))return {ok:false,reason:"fact-guard",similarity:1,anchorCoverage:0};
  const similarity=publicHeadlineSimilarity(source,out);
  if(similarity>=PUBLIC_EDITORIAL_QA.maxHeadlineSimilarity)return {ok:false,reason:"too-similar",similarity,anchorCoverage:0};
  const sourceNums=new Set(source.match(/\d+(?:[.,]\d+)?%?/g)||[]);
  const outNums=out.match(/\d+(?:[.,]\d+)?%?/g)||[];
  if(outNums.some((n)=>!sourceNums.has(n)))return {ok:false,reason:"new-number",similarity,anchorCoverage:0};
  // Never invent or drop explicit negation. This is intentionally symmetric.
  const srcNeg=/(?:^|\s)לא(?:\s|$)|טרם|ללא/u.test(source), outNeg=/(?:^|\s)לא(?:\s|$)|טרם|ללא/u.test(out);
  if(srcNeg!==outNeg)return {ok:false,reason:"negation",similarity,anchorCoverage:0};
  const anchorCoverage=publicFactAnchorCoverage(source,out);
  const minCoverage=publicQaTokens(source).length>=6?0.50:0.40;
  if(anchorCoverage<minCoverage)return {ok:false,reason:"anchor-loss",similarity,anchorCoverage};
  return {ok:true,reason:"pass",similarity,anchorCoverage,readability:readability.score};
}
function publicSourceExpressionRows(item={}){
  const reports=serverClusterReports(item).slice(0,PUBLIC_EDITORIAL_QA.maxSourceRows);
  const rows=[];
  const add=(value,kind,row)=>{
    const raw=cleanText(value||""); if(!raw)return;
    const text=kind==="preview"?publicPreviewSentence(raw):publicStripPublisherStyle(raw);
    if(!text)return;
    const key=normalizeHebrew(text); if(rows.some((r)=>r.key===key))return;
    rows.push({text,raw,kind,row:row||item,key});
  };
  add(item?.title,"title",item);
  for(const r of reports)add(r?.title,"title",r);
  add(item?.preview,"preview",item);
  for(const r of reports)add(r?.preview,"preview",r);
  return rows.slice(0,PUBLIC_EDITORIAL_QA.maxSourceRows);
}
function publicSummaryQa(summary,item={}){
  const value=cleanText(summary||"");
  if(!value)return {ok:true,summary:""};
  if(value.length>180)return {ok:false,summary:"",reason:"summary-too-long"};
  for(const row of publicSourceExpressionRows(item)){
    if(publicHeadlineSimilarity(value,row.text)>=0.72)return {ok:false,summary:"",reason:"summary-too-similar"};
  }
  return {ok:true,summary:value};
}

function publicHeadlinePreservesFacts(sourceTitle,rewrittenTitle){
  const source=publicStripPublisherStyle(sourceTitle),out=cleanText(rewrittenTitle||"");
  if(!source||!out)return false;
  const numbers=source.match(/\d+(?:[.,]\d+)?%?/g)||[];
  if(numbers.some((n)=>!out.includes(n)))return false;
  const hardGuards=[
    [/(?:^|\s)לא(?:\s|$)|טרם|ללא/u,/(?:^|\s)לא(?:\s|$)|טרם|ללא/u],
    [/לפי החשד|בחשד|חשוד|נחשד|חשד ל/u,/לפי החשד|בחשד|חשוד|נחשד|חשד ל/u],
    [/לטענת|נטען|טוען|טוענת|לדברי/u,/לטענת|נטען|טוען|טוענת|לדברי|לפי/u],
    [/לכאורה/u,/לכאורה/u],
    [/צפוי|עשוי|ייתכן|אפשרי|כנראה/u,/צפוי|עשוי|ייתכן|אפשרי|כנראה/u],
    [/דיווח(?:ים)? על|לפי דיווח/u,/דיווח|לפי/u]
  ];
  for(const [srcRx,outRx] of hardGuards)if(srcRx.test(source)&&!outRx.test(out))return false;
  return true;
}

function publicHeadlineUseful(value){
  const t=cleanText(value||"");
  // V249: allow compact breaking-news facts. Safety still comes from the
  // readability predicate, fact guards and similarity QA; this only stops the
  // old blanket four-word rule from discarding concise factual events.
  if(t.length<12)return false;
  if(/^עדכון (?:חדשותי|ביטחוני)(?: חדש)?(?:\s*[:;]|$)/u.test(t))return false;
  if(/^התפתחות (?:פוליטית|מדינית)(?: חדשה)?(?:\s*[:;]|$)/u.test(t))return false;
  if(/הפרטים בדיווח המקורי/u.test(t))return false;
  const words=t.split(/\s+/).filter(Boolean);
  return words.length>=3;
}

function publicRewriteFactClause(value){
  const fact=cleanText(value||"");
  if(!fact)return "";
  let m;
  // Numbers / casualties / arrests: preserve the exact number while changing syntax.
  m=fact.match(/^(\d+)\s+בני אדם\s+(נפצעו|נהרגו|נעצרו|פונו)\s+(.+)$/u);
  if(m)return cleanText(`${m[3]} — ${m[2]} ${m[1]} בני אדם`);
  m=fact.match(/^(נפצעו|נהרגו|נעצרו|פונו)\s+(\d+)\s+(?:בני אדם|אנשים)\s+(.+)$/u);
  if(m)return cleanText(`${m[3]} — ${m[1]} ${m[2]} בני אדם`);
  m=fact.match(/^(.{2,56}?)\s+תהיה\s+מקום\s+(\d+)\s+ברשימת\s+(.+)$/u);
  if(m)return cleanText(`${m[1]} תשובץ במקום ${m[2]} ברשימת ${m[3]}`);
  m=fact.match(/^(.{2,56}?)\s+יהיה\s+מקום\s+(\d+)\s+ברשימת\s+(.+)$/u);
  if(m)return cleanText(`${m[1]} ישובץ במקום ${m[2]} ברשימת ${m[3]}`);
  m=fact.match(/^(נעצר|נעצרה)\s+(.{2,100}?)(\s+בחשד(?:\s+ל|\s+ב).+)$/u);
  if(m)return cleanText(`${m[2]} ${m[1]}${m[3]}`);
  m=fact.match(/^(טיל|רקטה|רקטות|טילים|כטב[״"']?ם)\s+(?:שוגר|שוגרה|שוגרו)\s+מ(.+?)\s+לעבר\s+(.+)$/u);
  if(m)return cleanText(`דווח על שיגור ${m[1]} מ${m[2]} לכיוון ${m[3]}`);
  // Common incident syntax.
  m=fact.match(/^שריפה\s+פרצה\s+(.+)$/u);
  if(m)return cleanText(`דווח על שריפה שפרצה ${m[1]}`);
  m=fact.match(/^תאונה\s+אירעה\s+(.+)$/u);
  if(m)return cleanText(`דווח על תאונה שאירעה ${m[1]}`);
  m=fact.match(/^פיצוץ\s+נשמע\s+(.+)$/u);
  if(m)return cleanText(`דווח על פיצוץ שנשמע ${m[1]}`);
  m=fact.match(/^(אזעקות|התרעות)\s+(?:הופעלו|נשמעו)\s+(.+)$/u);
  if(m)return cleanText(`${m[2]} — הופעלו ${m[1]}`);
  m=fact.match(/^ירי\s+(?:בוצע\s+)?לעבר\s+(.+)$/u);
  if(m)return cleanText(`דווח על ירי לכיוון ${m[1]}`);
  // Active -> passive/nominalized transformations that preserve actor and object.
  m=fact.match(/^(.{2,55}?)\s+(תקף|תקפה|תקפו)\s+(הלילה|הבוקר|הערב|אמש|היום)\s+(.+)$/u);
  if(m)return cleanText(`${m[3]} דווח על תקיפה של ${m[4]} בידי ${m[1]}`);
  m=fact.match(/^(.{2,55}?)\s+(תקף|תקפה|תקפו)\s+(.+)$/u);
  if(m)return cleanText(`דווח על תקיפה של ${m[3]} בידי ${m[1]}`);
  m=fact.match(/^(.{2,55}?)\s+(עצר|עצרה|עצרו)\s+(.+)$/u);
  if(m)return cleanText(`דווח על מעצר ${m[3]} בידי ${m[1]}`);
  m=fact.match(/^(.{2,55}?)\s+(אישר|אישרה|אישרו)\s+(.+)$/u);
  if(m){return cleanText(`לפי ${m[1]}, התקבלה החלטה לאשר ${cleanText(m[3])}`);}
  m=fact.match(/^(.{2,55}?)\s+(דרש|דרשה|דרשו|דורש|דורשת|דורשים)\s+(.+)$/u);
  if(m)return cleanText(`${m[1]} הציב דרישה: ${m[3]}`);
  m=fact.match(/^(.{2,55}?)\s+(נפגש|נפגשה|נפגשו)\s+עם\s+(.+)$/u);
  if(m)return cleanText(`נערכה פגישה בין ${m[1]} לבין ${m[3]}`);
  m=fact.match(/^(.+?)\s+(נפצע|נפצעה|נהרג|נהרגה)\s+(.+)$/u);
  if(m)return cleanText(`דווח כי ${m[1]} ${m[2]} ${m[3]}`);
  m=fact.match(/^(.+?)\s+הופעלו\s+(.+?)\s+בעקבות\s+(.+)$/u);
  if(m)return cleanText(`בעקבות ${m[3]}, ${m[1]} הופעלו ${m[2]}`);
  m=fact.match(/^(.+?)\s+בעקבות\s+(.+)$/u);
  if(m)return cleanText(`בעקבות ${m[2]} — ${m[1]}`);
  m=fact.match(/^(.+?)\s+(?:אחרי|לאחר)\s+(.+)$/u);
  if(m)return cleanText(`לאחר ${m[2]} — ${m[1]}`);
  m=fact.match(/^(.+?)\s+בשל\s+(.+)$/u);
  if(m)return cleanText(`בשל ${m[2]} — ${m[1]}`);

  m=fact.match(/^(.{2,80}?)\s+(עלה|עלתה|עלו)\s+ב-?(\d+(?:[.,]\d+)?%)\s*(.*)$/u);
  if(m)return cleanText(`${m[4]?`${m[4]} `:""}נרשמה עלייה של ${m[3]} ${publicHebrewBetPhrase(m[1])}`);
  m=fact.match(/^(.{2,80}?)\s+(ירד|ירדה|ירדו)\s+ב-?(\d+(?:[.,]\d+)?%)\s*(.*)$/u);
  if(m)return cleanText(`${m[4]?`${m[4]} `:""}נרשמה ירידה של ${m[3]} ${publicHebrewBetPhrase(m[1])}`);
  // V248 additional high-confidence event grammars. Every rule changes sentence
  // structure but keeps the original subject/object/time clause intact.
  m=fact.match(/^(.{2,80}?)\s+(אושר|אושרה|אושרו)\s+(.+)$/u);
  if(m)return cleanText(`דווח על אישור ${m[1]} ${m[3]}`);
  m=fact.match(/^(.{2,80}?)\s+(נדחה|נדחתה|נדחו)\s+(.+)$/u);
  if(m)return cleanText(`דווח על דחיית ${m[1]} ${m[3]}`);
  m=fact.match(/^(.{2,80}?)\s+(בוטל|בוטלה|בוטלו)\s+(.+)$/u);
  if(m)return cleanText(`דווח על ביטול ${m[1]} ${m[3]}`);
  m=fact.match(/^(.{2,80}?)\s+(נפתח|נפתחה|נפתחו)\s+(.+)$/u);
  if(m)return cleanText(`דווח על פתיחת ${m[1]} ${m[3]}`);
  m=fact.match(/^(.{2,80}?)\s+(נסגר|נסגרה|נסגרו)\s+(.+)$/u);
  if(m)return cleanText(`דווח על סגירת ${m[1]} ${m[3]}`);
  m=fact.match(/^(הסכם|עסקה|הבנות)\s+(נחתם|נחתמה|נחתמו)\s+(.+)$/u);
  if(m)return cleanText(`דווח על חתימת ${m[1]} ${m[3]}`);
  m=fact.match(/^הפסקת אש\s+(נכנסה|נכנס)\s+לתוקף\s*(.*)$/u);
  if(m)return cleanText(`דווח על כניסת הפסקת האש לתוקף${m[2]?` ${m[2]}`:""}`);
  m=fact.match(/^רעידת אדמה\s+(הורגשה|הורגש)\s+(.+)$/u);
  if(m)return cleanText(`דווח על רעידת אדמה שהורגשה ${m[2]}`);
  m=fact.match(/^(החלו|נפתחו)\s+(שיחות|דיונים|מגעים)\s+(.+)$/u);
  if(m)return cleanText(`דווח על פתיחת ${m[2]} ${m[3]}`);
  m=fact.match(/^(המשא ומתן|המו[״"]מ|השיחות)\s+(חודש|חודשה|חודשו)\s+(.+)$/u);
  if(m)return cleanText(`דווח על חידוש ${m[1]} ${m[3]}`);
  m=fact.match(/^הוטלו\s+(סנקציות|מגבלות)\s+על\s+(.+)$/u);
  if(m)return cleanText(`דווח על הטלת ${m[1]} על ${m[2]}`);
  // V250: complete common noun-only breaking-news clauses instead of letting
  // them escape as sentence fragments. "דווח על" is deliberately neutral: it
  // does not invent who acted, timing, causation or outcome.
  m=fact.match(/^(תקיפה|מעצר|אישור|ביטול|דחייה|פתיחה|סגירה|חתימה|שיגור|ירי|שריפה|תאונה|פגישה|התפטרות|פרישה|הפסקה|רעידת אדמה)(?:\s+(.+))?$/u);
  if(m)return cleanText(`דווח על ${m[1]}${m[2]?` ${m[2]}`:""}`);
  return "";
}

function publicRewriteSingleTitle(title,item={}){
  const base=publicStripPublisherStyle(title);
  if(!base)return "";
  // Do not reinterpret a direct quotation. Hebrew gershayim inside abbreviations
  // (צה״ל/מד״א) are not treated as quotes.
  const quoteStripped=base.replace(/[א-ת][״”"][א-ת]/gu,"XX");
  if(/["“”«»]/.test(quoteStripped))return "";

  const colon=base.match(/^([^:]{3,72}):\s+(.+)$/u);
  if(colon){
    const left=cleanText(colon[1]),right=cleanText(colon[2]);
    if(/^הותר לפרסום$/u.test(left)){
      const rewritten=cleanText(`הותר לפרסום כי ${right}`);
      if(publicHeadlinePreservesFacts(base,rewritten)&&publicHeadlineUseful(rewritten))return rewritten;
    }
    const reportVerb=left.match(/^(.{2,52}?)\s+(הכריז|הכריזה|הכריזו|הודיע|הודיעה|הודיעו|אמר|אמרה|אמרו|מסר|מסרה|מסרו|ציין|ציינה|ציינו|טען|טענה|טענו)$/u);
    if(reportVerb){
      const who=cleanText(reportVerb[1]),verb=reportVerb[2];
      const raw=right.replace(/^כי\s+/u,"");
      const fact=publicRewriteFactClause(raw)||raw;
      let rewritten;
      if(/^על\s+/u.test(raw)&&/^(?:הודיע|הודיעה|הודיעו|הכריז|הכריזה|הכריזו)$/u.test(verb))rewritten=cleanText(`פורסם עדכון מטעם ${who} ${raw}`);
      else if(/^(?:טען|טענה|טענו)$/u.test(verb))rewritten=cleanText(`לטענת ${who}, ${fact}`);
      else if(/^(?:אמר|אמרה|אמרו|ציין|ציינה|ציינו|מסר|מסרה|מסרו)$/u.test(verb))rewritten=cleanText(`לדברי ${who}, ${fact}`);
      else rewritten=cleanText(`לפי הודעת ${who}, ${fact}`);
      if(publicHeadlinePreservesFacts(base,rewritten)&&publicHeadlineUseful(rewritten))return rewritten;
    }
    if(/^(?:צה[״"]ל|פיקוד העורף|משטרת ישראל|המשטרה|מד[״"]א|משרד הבריאות|הכנסת|הממשלה|לשכת ראש הממשלה|שב[״"]כ)$/u.test(left)){
      let officialFact="",fm;
      fm=right.match(/^תקפנו\s+(הלילה|הבוקר|הערב|אמש|היום)\s+(.+)$/u); if(fm)officialFact=`${fm[1]} בוצעה תקיפה נגד ${fm[2]}`;
      if(!officialFact){fm=right.match(/^תקפנו\s+(.+)$/u); if(fm)officialFact=`בוצעה תקיפה נגד ${fm[1]}`;}
      if(!officialFact){fm=right.match(/^יירטנו\s+(.+)$/u);if(fm)officialFact=`בוצע יירוט של ${fm[1]}`;}
      if(!officialFact){fm=right.match(/^זיהינו\s+(.+)$/u);if(fm)officialFact=`זוהה ${fm[1]}`;}
      if(!officialFact){fm=right.match(/^חיסלנו\s+(.+)$/u);if(fm)officialFact=`דווח על חיסול ${fm[1]}`;}
      if(!officialFact){fm=right.match(/^חשד\s+ל(.+)$/u);if(fm)officialFact=`קיים חשד ל${fm[1]}`;}
      if(!officialFact){fm=right.match(/^חשד\s+ש(.+)$/u);if(fm)officialFact=`קיים חשד ש${fm[1]}`;}
      const fact=officialFact||publicRewriteFactClause(right)||right;
      const rewritten=cleanText(`לפי ${left}, ${fact}`);
      if(publicHeadlinePreservesFacts(base,rewritten)&&publicHeadlineUseful(rewritten))return rewritten;
    }
    // If the prefix is contextual rather than attribution, try to rewrite the
    // factual clause alone and keep the context as a suffix, not as a verbatim title.
    const changedRight=publicRewriteFactClause(right);
    if(changedRight){
      const rewritten=cleanText(`${changedRight} — ${left}`);
      if(publicHeadlinePreservesFacts(base,rewritten)&&publicHeadlineUseful(rewritten))return rewritten;
    }
    return "";
  }

  const directFact=publicRewriteFactClause(base);
  if(directFact&&publicHeadlinePreservesFacts(base,directFact)&&publicHeadlineUseful(directFact))return directFact;
  const patterns=[
    [/^(.{2,52}?)\s+(הכריז|הכריזה|הכריזו|הודיע|הודיעה|הודיעו)\s+על\s+(.+)$/u,(m)=>`פורסם עדכון מטעם ${m[1]} על ${m[3]}`],
    [/^(.{2,52}?)\s+(הכריז|הכריזה|הכריזו|הודיע|הודיעה|הודיעו)\s+(.+)$/u,(m)=>{const clause=String(m[3]||"").replace(/^כי\s+/u,"");const fact=publicRewriteFactClause(clause)||clause;return `לפי הודעת ${m[1]}, ${fact}`;}],
    [/^(.{2,52}?)\s+(אמר|אמרה|אמרו|מסר|מסרה|מסרו|ציין|ציינה|ציינו)\s+(.+)$/u,(m)=>{const clause=String(m[3]||"").replace(/^כי\s+/u,"");const fact=publicRewriteFactClause(clause)||clause;return `לדברי ${m[1]}, ${fact}`;}],
    [/^(.{2,52}?)\s+(טען|טענה|טענו)\s+(.+)$/u,(m)=>{const clause=String(m[3]||"").replace(/^כי\s+/u,"");const fact=publicRewriteFactClause(clause)||clause;return `לטענת ${m[1]}, ${fact}`;}]
  ];
  for(const [rx,fn] of patterns){
    const m=base.match(rx);if(!m)continue;
    const rewritten=cleanText(fn(m));
    if(publicHeadlinePreservesFacts(base,rewritten)&&publicHeadlineUseful(rewritten))return rewritten;
  }
  return "";
}

function publicTitleLooksPlainFactual(value){
  const t=publicStripPublisherStyle(value);
  // V245: do not reject ordinary breaking-news facts merely because they are
  // short. The fallback remains unavailable for quotes, questions, exclamation
  // copy and promotional/expressive language.
  if(!t||t.length<10||t.length>170)return false;
  const words=t.split(/\s+/).filter(Boolean);
  if(words.length<3||words.length>30)return false;
  const quoteStripped=t.replace(/[א-ת][״”"][א-ת]/gu,"XX");
  if(/["“”«»?!]/u.test(quoteStripped))return false;
  // Reject obvious expressive/teaser copy. The fallback is reserved for short,
  // plain factual statements where the public value is the fact itself.
  if(/(?:לא תאמינו|צפו|תיעוד|דרמה|סערה|הלם|חשיפה|בלעדי|כך זה נראה|הסיבה ש|מה עומד מאחורי|התגובה ש|המסר ש|כל מה שצריך לדעת|הסיפור שמסעיר|הפרטים שלא ידעתם|מיוחד|מטורף|מדהים)/iu.test(t))return false;
  // Require at least a factual anchor: an action/state, a number, a concrete
  // time/place relation, or a known institutional/political actor.
  return /(?:\d|הודיע|הודיעה|הודיעו|אמר|אמרה|אמרו|מסר|מסרה|מסרו|טען|טענה|אישר|אישרה|אושר|אושרה|דרש|דרשה|הזהיר|הזהירה|תקף|תקפה|תקפו|נפצע|נפצעה|נפצעו|נהרג|נהרגה|נהרגו|נעצר|נעצרה|נעצרו|שוחרר|שוחררה|אותר|אותרה|נמצא|נמצאה|נחת|נחתה|המריא|המריאה|התפטר|התפטרה|פרש|פרשה|נבחר|נבחרה|מונה|מונתה|פרסם|פרסמה|הגיש|הגישה|דחה|דחתה|נדחה|נדחתה|ביטל|ביטלה|בוטל|בוטלה|פתח|פתחה|נפתח|נפתחה|סגר|סגרה|נסגר|נסגרה|קרא|קראה|ייפגש|תיפגש|נפגש|נפגשה|יגיע|תגיע|הגיע|הגיעה|שוגר|שוגרה|נורה|נורתה|פרצה|אירעה|החל|החלה|הסתיים|הסתיימה|עלה|עלתה|ירד|ירדה|דווח|פורסם|פורסמה|נרשם|נרשמה|נחשף|נחשפה|נפתח|הושק|הושקה|צפוי|צפויה|עשוי|עשויה|ייתכן|יהיה|תהיה|יהיו|נמשך|נמשכת|הותר|נאסר|הושבת|הופסק|התחדש|מתקיים|במוקד|במרכז|לקראת|בעקבות|בשל|במגעים|בשיחות|בדיונים|בכוננות|בפגישה|בישיבה|צה[״"]ל|המשטרה|הממשלה|הכנסת|משרד\s|ראש הממשלה|הנשיא|השר|איראן|ישראל|לבנון|עזה|ארה[״"]ב)/u.test(t);
}

function publicPlainFactualRestatement(value,item={}){
  const base=publicStripPublisherStyle(value);
  if(!base||!publicTitleLooksPlainFactual(base))return "";
  const quoteStripped=base.replace(/[א-ת][״”"][א-ת]/gu,"XX");
  if(/["“”«»?!]/u.test(quoteStripped))return "";
  // Negation is too position-sensitive for a generic structural fallback. Keep
  // these rows internal unless one of the specific rewrite rules handles them.
  if(/(?:^|\s)(?:לא|טרם|ללא)(?:\s|$)/u.test(base))return "";
  let m;

  // V249: deterministic, high-confidence fallback grammars for concise factual
  // headlines that V248 collected but could not independently restate. No AI,
  // no network request and no storage access is used here.
  m=base.match(/^(.{2,70}?)\s+(נעצרה|נעצרו|נעצר)\s*(.*)$/u);
  if(m){
    const rewritten=cleanText(`דווח על מעצר של ${m[1]}${m[3]?` ${m[3]}`:""}`);
    if(publicHeadlineQa(base,rewritten).ok)return rewritten;
  }
  m=base.match(/^(.{2,70}?)\s+(התפטרה|התפטר)\s*(.*)$/u);
  if(m){
    const rewritten=cleanText(`דווח על התפטרות ${m[1]}${m[3]?` ${m[3]}`:""}`);
    if(publicHeadlineQa(base,rewritten).ok)return rewritten;
  }
  m=base.match(/^(.{2,70}?)\s+(פרש|פרשה)\s*(.*)$/u);
  if(m){
    const rewritten=cleanText(`דווח על פרישת ${m[1]}${m[3]?` ${m[3]}`:""}`);
    if(publicHeadlineQa(base,rewritten).ok)return rewritten;
  }
  m=base.match(/^(.{2,80}?)\s+(נפצעו|נהרגו|נעצרו|פונו)\s+(.+)$/u);
  if(m){
    const rewritten=cleanText(`${m[3]} — ${m[2]} ${m[1]}`);
    if(publicHeadlineQa(base,rewritten).ok)return rewritten;
  }
  m=base.match(/^(.{2,70}?)\s+(הופסקה|הופסקו|הופסק)\s*(.*)$/u);
  if(m){
    const rewritten=cleanText(`דווח על הפסקת ${m[1]}${m[3]?` ${m[3]}`:""}`);
    if(publicHeadlineQa(base,rewritten).ok)return rewritten;
  }
  return "";
}

function publicPreviewSentence(value){
  const t=cleanText(value||"");
  if(!t)return "";
  const first=t.split(/(?<=[.!?])\s+/u)[0]||t;
  return first.length<=150?first:first.slice(0,147).replace(/\s+\S*$/u,"").trim();
}

function publicStripEt(value){return cleanText(value||"").replace(/^את\s+/u,"");}
function publicHebrewBetPhrase(value){
  const t=cleanText(value||"").replace(/^את\s+/u,"");
  if(!t)return "";
  if(/^ה[א-ת]/u.test(t))return `ב${t.slice(1)}`;
  return `ב${t}`;
}

function publicConservativeRestatement(title,item={}){
  const original=cleanText(title||"");
  if(/^(?:בלעדי|חשיפה|דרמה|סערה|צפו|תיעוד|לא תאמינו)\s*[:\-–—]/iu.test(original))return "";
  const base=publicStripPublisherStyle(original);
  if(!base)return "";
  const quoteStripped=base.replace(/[א-ת][״”"][א-ת]/gu,"XX");
  if(/["“”«»]/u.test(quoteStripped))return "";
  const sourceName=cleanText(item?.sourceName||item?.publisher||"המקור");
  let m;

  // Generic context:fact titles are safely reordered without changing either
  // clause. This covers a large share of Israeli breaking-news headline syntax.
  m=base.match(/^((?:אחרי|לאחר|בעקבות|בצל|לקראת|על רקע|במהלך|הותר לפרסום|פרסום ראשון|ישראל|איראן|לבנון|עזה|ארה[״"]ב|וושינגטון|ירושלים|תל אביב)[^:]{0,55}):\s+(.{12,})$/u);
  if(m){
    const rewritten=/^הותר לפרסום/u.test(m[1])
      ? cleanText(`הותר לפרסום כי ${m[2]}`)
      : cleanText(`${m[2]} — ${m[1]}`);
    if(publicHeadlinePreservesFacts(base,rewritten)&&publicHeadlineUseful(rewritten))return rewritten;
  }

  // More common active/passive and noun-phrase transformations.
  const rules=[
    [/^(.{2,55}?)\s+(פרסם|פרסמה|פרסמו)\s+(.+)$/u,(x)=>`פורסם מטעם ${x[1]}: ${String(x[3]||"").replace(/^את\s+/u,"")}`],
    [/^(.{2,55}?)\s+(הגיש|הגישה|הגישו)\s+(.+)$/u,(x)=>`דווח על הגשת ${publicStripEt(x[3])} בידי ${x[1]}`],
    [/^(.{2,55}?)\s+(דחה|דחתה|דחו)\s+(.+)$/u,(x)=>`דווח על דחיית ${publicStripEt(x[3])} בידי ${x[1]}`],
    [/^(.{2,55}?)\s+(ביטל|ביטלה|ביטלו)\s+(.+)$/u,(x)=>`דווח על ביטול ${publicStripEt(x[3])} בידי ${x[1]}`],
    [/^(.{2,55}?)\s+(פתח|פתחה|פתחו)\s+בחקירת\s+(.+)$/u,(x)=>`נפתחה חקירה של ${x[3]} בידי ${x[1]}`],
    [/^(.{2,55}?)\s+(סגר|סגרה|סגרו)\s+את\s+(.+)$/u,(x)=>`דווח על סגירת ${x[3]} בידי ${x[1]}`],
    [/^(.{2,55}?)\s+(הזהיר|הזהירה|הזהירו)\s+מפני\s+(.+)$/u,(x)=>`${x[1]} פרסם אזהרה מפני ${x[3]}`],
    [/^(.{2,55}?)\s+(קרא|קראה|קראו)\s+ל(.+)$/u,(x)=>`${x[1]} פרסם קריאה ל${x[3]}`],
    [/^(.{2,55}?)\s+(ייפגש|תיפגש|ייפגשו)\s+עם\s+(.+)$/u,(x)=>`צפויה פגישה בין ${x[1]} לבין ${x[3]}`],
    [/^(.{2,55}?)\s+(הגיע|הגיעה|הגיעו)\s+ל(.+)$/u,(x)=>`דווח על הגעת ${x[1]} ל${x[3]}`],
    [/^(.{2,55}?)\s+(יגיע|תגיע|יגיעו)\s+ל(.+)$/u,(x)=>`${x[1]} צפוי להגיע ל${x[3]}`],
    [/^(.{2,55}?)\s+(התפטר|התפטרה|פרש|פרשה)\s+מ(.+)$/u,(x)=>`דווח כי ${x[1]} ${x[2]} מ${x[3]}`],
    [/^(.{2,55}?)\s+(נבחר|נבחרה|מונה|מונתה)\s+ל(.+)$/u,(x)=>`${x[2]} ${x[1]} לתפקיד ${String(x[3]||"").replace(/^תפקיד\s+/u,"")}`]
  ];
  for(const [rx,fn] of rules){
    const hit=base.match(rx);if(!hit)continue;
    const rewritten=cleanText(fn(hit));
    if(publicHeadlinePreservesFacts(base,rewritten)&&publicHeadlineUseful(rewritten))return rewritten;
  }

  m=base.match(/^([^:]{3,64}):\s+(.{10,})$/u);
  if(m){
    const changed=publicRewriteFactClause(m[2]);
    if(changed){
      const rewritten=cleanText(`${changed} — ${m[1]}`);
      const qa=publicHeadlineQa(base,rewritten);
      if(qa.ok)return rewritten;
    }
  }
  m=base.match(/^(.{8,72}?)\s+(?:–|—|;)\s+(.{10,})$/u);
  if(m){
    const changed=publicRewriteFactClause(m[2]);
    if(changed){
      const rewritten=cleanText(`${changed} — ${m[1]}`);
      const qa=publicHeadlineQa(base,rewritten);
      if(qa.ok)return rewritten;
    }
  }

  // V248 broad factual transforms. These change sentence structure rather than
  // attaching an attribution prefix to an otherwise verbatim publisher headline.
  const broadRules=[
    [/^(.{2,58}?)\s+(בודק|בודקת|בודקים)\s+דיווחים\s+על\s+(.+)$/u,(x)=>`לפי ${x[1]}, נבדקים דיווחים על ${x[3]}`],
    [/^(.{2,58}?)\s+(בודק|בודקת|בודקים)\s+חשד\s+ל(.+)$/u,(x)=>`לפי ${x[1]}, נבדק חשד ל${x[3]}`],
    [/^(.{2,58}?)\s+(מעריך|מעריכה|מעריכים|מעריכות)\s+(?:כי|ש)\s*(.+)$/u,(x)=>`לפי הערכת ${x[1]}, ${x[3]}`],
    [/^(.{2,58}?)\s+(סגר|סגרה|סגרו)\s+שבוע\s+של\s+(.+)$/u,(x)=>`בסיכום השבוע ${publicHebrewBetPhrase(x[1])}, נרשמו ${x[3]}`],
    [/^(.{2,58}?)\s+(ננעל|ננעלה|ננעלו)\s+ב(.+)$/u,(x)=>`בסיום המסחר ${publicHebrewBetPhrase(x[1])} נרשמו ${x[3]}`],
    [/^(.{2,58}?)\s+(האריך|האריכה|האריכו)\s+את\s+(.+)$/u,(x)=>`דווח על הארכת ${x[3]} בידי ${x[1]}`],
    [/^(.{2,58}?)\s+(הטיל|הטילה|הטילו)\s+(.+)$/u,(x)=>`דווח על הטלת ${x[3]} בידי ${x[1]}`],
    [/^(.{2,58}?)\s+(חתם|חתמה|חתמו)\s+על\s+(.+)$/u,(x)=>`דווח על חתימת ${x[1]} על ${x[3]}`],
    [/^(.{2,58}?)\s+(הותיר|הותירה|הותירו)\s+(.+?)\s+ללא שינוי$/u,(x)=>`לפי החלטת ${x[1]}, לא חל שינוי ${publicHebrewBetPhrase(x[3])}`],
    [/^(.{2,58}?)\s+(החליט|החליטה|החליטו)\s+ל(.+)$/u,(x)=>`${x[1]} קיבל החלטה ל${x[3]}`],
    [/^(.{2,58}?)\s+(קבע|קבעה|קבעו)\s+כי\s+(.+)$/u,(x)=>`לפי קביעת ${x[1]}, ${x[3]}`],
    [/^(.{2,58}?)\s+(דיווח|דיווחה|דיווחו)\s+כי\s+(.+)$/u,(x)=>`לפי דיווח של ${x[1]}, ${x[3]}`],
    [/^(.{2,58}?)\s+(חשף|חשפה|חשפו)\s+(.+)$/u,(x)=>`לפי פרסום של ${x[1]}, נחשף ${x[3]}`],
    [/^(.{2,58}?)\s+(גזר|גזרה|גזרו)\s+על\s+(.+?)\s+(.+)$/u,(x)=>`על ${x[3]} נגזר ${x[4]} בידי ${x[1]}`],
    [/^(.{2,58}?)\s+(העלה|העלתה|העלו)\s+את\s+(.+)$/u,(x)=>`דווח על העלאת ${x[3]} בידי ${x[1]}`],
    [/^(.{2,58}?)\s+(הוריד|הורידה|הורידו)\s+את\s+(.+)$/u,(x)=>`דווח על הורדת ${x[3]} בידי ${x[1]}`],
    [/^(.{2,58}?)\s+(אישר|אישרה|אישרו)\s+את\s+(.+)$/u,(x)=>`דווח על אישור ${x[3]} בידי ${x[1]}`],
    [/^(.{2,58}?)\s+(דחה|דחתה|דחו)\s+את\s+(.+)$/u,(x)=>`דווח על דחיית ${x[3]} בידי ${x[1]}`],
    [/^(.{2,58}?)\s+(ביטל|ביטלה|ביטלו)\s+את\s+(.+)$/u,(x)=>`דווח על ביטול ${x[3]} בידי ${x[1]}`],
    [/^(.{2,58}?)\s+(עצר|עצרה|עצרו)\s+את\s+(.+)$/u,(x)=>`דווח על מעצר ${x[3]} בידי ${x[1]}`],
    [/^(.{2,58}?)\s+(שחרר|שחררה|שחררו)\s+את\s+(.+)$/u,(x)=>`דווח על שחרור ${x[3]} בידי ${x[1]}`],
    [/^(.{2,58}?)\s+(הודיע|הודיעה|הודיעו)\s+כי\s+(.+)$/u,(x)=>`לפי הודעת ${x[1]}, ${x[3]}`],
    [/^(.{2,58}?)\s+(מסר|מסרה|מסרו)\s+כי\s+(.+)$/u,(x)=>`לדברי ${x[1]}, ${x[3]}`]
  ];
  const naturalRules=[
    [/^(.{2,58}?)\s+(זכה|זכתה|זכו)\s+ב(.+)$/u,(x)=>`דווח על זכייה של ${x[1]} ב${x[3]}`],
    [/^(.{2,58}?)\s+(ניצח|ניצחה|ניצחו)\s+את\s+(.+)$/u,(x)=>`דווח על ניצחון של ${x[1]} על ${x[3]}`],
    [/^(.{2,58}?)\s+(הפסיד|הפסידה|הפסידו)\s+ל(.+)$/u,(x)=>`דווח על הפסד של ${x[1]} ל${x[3]}`],
    [/^(.{2,58}?)\s+(השיק|השיקה|השיקו)\s+את\s+(.+)$/u,(x)=>`דווח על השקת ${x[3]} בידי ${x[1]}`],
    [/^(.{2,58}?)\s+(פתח|פתחה|פתחו)\s+בחקירה\s+(?:נגד|בעניין)\s+(.+)$/u,(x)=>`נפתחה חקירה בעניין ${x[3]} בידי ${x[1]}`],
    [/^(.{2,58}?)\s+(הגיש|הגישה|הגישו)\s+כתב אישום\s+נגד\s+(.+)$/u,(x)=>`כתב אישום נגד ${x[3]} הוגש בידי ${x[1]}`]
  ];
  for(const [rx,fn] of naturalRules){
    const hit=base.match(rx);if(!hit)continue;
    const rewritten=cleanText(fn(hit));
    const qa=publicHeadlineQa(base,rewritten);
    if(qa.ok)return rewritten;
  }

  for(const [rx,fn] of broadRules){
    const hit=base.match(rx); if(!hit)continue;
    const rewritten=cleanText(fn(hit));
    const qa=publicHeadlineQa(base,rewritten);
    if(qa.ok)return rewritten;
  }
  // No automatic verbatim-title tier. If we cannot construct an independently
  // worded fact-preserving headline, this one source item remains internal and
  // may still corroborate a cluster, but its expression is not republished.
  return "";
}

function serverPublicHeadlineResult(item={}){
  // V251 Original Feed Mode: public and Push headlines use the source title as
  // collected. No editorial rewrite, similarity gate or sentence reconstruction.
  const sourceTitle=cleanText(item?.title||item?.displayTitle||"");
  if(sourceTitle)return {title:sourceTitle,mode:"source-original",qa:{sourceOriginal:true}};
  // Cost guardrail: generate against titles first; previews are only a fallback.
  // Cluster-wide similarity is evaluated only after candidate generation, avoiding
  // an O(candidates × source-expressions) comparison inside every candidate loop.
  const rows=publicSourceExpressionRows(item);
  const titleRows=rows.filter((r)=>r.kind==="title"&&/[א-ת]/u.test(r.text));
  const previewRows=rows.filter((r)=>r.kind==="preview"&&/[א-ת]/u.test(r.text));
  const otherRows=rows.filter((r)=>!/[א-ת]/u.test(r.text));
  const candidateRows=titleRows.length?[...titleRows.slice(0,6),...previewRows.slice(0,1)]:[...previewRows.slice(0,2),...otherRows.slice(0,2)];
  const candidates=[];
  const generateFrom=(entry)=>{
    const sourceTitle=entry.text;
    const sourceItem={...item,...entry.row,sourceName:entry.row?.sourceName||item?.sourceName,publisher:entry.row?.publisher||item?.publisher};
    const before=candidates.length;
    const addCandidate=(candidate)=>{
      if(!candidate)return;
      const qa=publicHeadlineQa(sourceTitle,candidate);
      if(!qa.ok)return;
      candidates.push({title:candidate,mode:"independent",similarity:qa.similarity,anchorCoverage:qa.anchorCoverage,readability:Number(qa.readability)||0,sourceTitle});
    };
    // Keep the V248 paths first. The new plain-factual fallback is evaluated only
    // when both existing paths fail QA, avoiding extra regex/QA work on healthy rows.
    addCandidate(publicRewriteSingleTitle(sourceTitle,sourceItem));
    addCandidate(publicConservativeRestatement(entry.raw||sourceTitle,sourceItem));
    if(candidates.length===before)addCandidate(publicPlainFactualRestatement(entry.raw||sourceTitle,sourceItem));
  };
  for(const entry of candidateRows)generateFrom(entry);
  // If no title yielded a safe headline, use at most two preview first-sentences
  // as fact input. Publisher preview prose itself is never returned publicly.
  if(!candidates.length&&titleRows.length){
    for(const entry of previewRows.slice(0,2))generateFrom(entry);
  }
  if(candidates.length){
    const detail=(v)=>(v.match(/\d|[א-ת]{4,}/gu)||[]).length;
    for(const candidate of candidates)candidate.support=publicCandidateSupportScore(candidate.title,rows);
    candidates.sort((a,b)=>Number(b.support||0)-Number(a.support||0) || Number(b.readability||0)-Number(a.readability||0) || b.anchorCoverage-a.anchorCoverage || a.similarity-b.similarity || detail(b.title)-detail(a.title) || b.title.length-a.title.length);
    // Final cluster-wide expression guard. Test each best candidate once against
    // every sampled source title/preview and take the first one below threshold.
    for(const candidate of candidates){
      let maxSimilarity=candidate.similarity,tooClose=false;
      for(const sourceRow of rows){
        const sim=publicHeadlineSimilarity(sourceRow.text,candidate.title);
        maxSimilarity=Math.max(maxSimilarity,sim);
        if(sim>=PUBLIC_EDITORIAL_QA.maxHeadlineSimilarity){tooClose=true;break;}
      }
      if(tooClose)continue;
      return {title:cleanPushTitle(candidate.title)||"",mode:"independent",qa:{similarity:maxSimilarity,anchorCoverage:candidate.anchorCoverage,readability:candidate.readability,support:candidate.support}};
    }
  }
  return {title:"",mode:"unavailable",qa:{reason:"no-independent-fact-preserving-headline"}};
}

function serverPublicHeadline(item={}){
  return serverPublicHeadlineResult(item).title;
}

function publicReusableSourceImage(row={}){
  // V251 Original Feed Mode: reuse only the exact image URL already supplied by
  // the source item/metadata. This does not fetch article pages or call a media API.
  const url=sanitizeSourceImageUrl(String(row?.imageUrl||row?.image||""));
  if(!url)return null;
  return {
    imageUrl:url,
    imageCredit:cleanText(row?.imageCredit||row?.imageCreator||""),
    imageCreator:cleanText(row?.imageCreator||row?.imageCredit||""),
    imageLicense:String(row?.imageLicense||row?.license||"").trim(),
    imageLicenseUrl:String(row?.imageLicenseUrl||"").slice(0,1800),
    imageLandingUrl:String(row?.imageLandingUrl||row?.url||"").slice(0,1800),
    rightsBasis:String(row?.rightsBasis||row?.imageRightsBasis||"source-provided").trim()||"source-provided",
    rightsApproved:row?.rightsApproved===true
  };
}

function publicNewsReport(row={}, fallbackCategory="other"){
  const base={...row,category:row?.category||fallbackCategory,related:[]};
  const headline=serverPublicHeadlineResult(base),title=headline.title;
  const media=publicReusableSourceImage(row)||{};
  return {
    id:String(row?.id||"").slice(0,220),sourceId:String(row?.sourceId||"").slice(0,120),publisher:String(row?.publisher||"").slice(0,120),
    sourceName:String(row?.sourceName||"").slice(0,160),sourceKind:String(row?.sourceKind||"").slice(0,40),verified:row?.verified===true,official:row?.official===true,independent:row?.independent===true,
    url:String(row?.url||"").slice(0,1800),publishedAt:String(row?.publishedAt||"").slice(0,64),category:String(row?.category||fallbackCategory||"other").slice(0,80),
    title,displayTitle:title,headlineMode:headline.mode,preview:"",imageUrl:media.imageUrl||null,imageCredit:media.imageCredit||"",imageCreator:media.imageCreator||"",imageLicense:media.imageLicense||"",imageLicenseUrl:media.imageLicenseUrl||"",imageLandingUrl:media.imageLandingUrl||"",rightsBasis:media.rightsBasis||"",rightsApproved:media.rightsApproved===true,
    attributionLabel:`כותרת המקור · מקור הדיווח: ${cleanText(row?.sourceName||row?.publisher||"מקור חיצוני")}`,textPolicy:"source-original-title-v251"
  };
}

function publicNewsItem(item={}){
  const category=String(item?.category||classify(item)||"other");
  const headline=serverPublicHeadlineResult({...item,category}),title=headline.title;
  const related=serverClusterReports({...item,category}).slice(0,PUBLIC_EDITORIAL_QA.maxRelatedReports).map((row)=>publicNewsReport(row,category)).filter((row)=>cleanText(row?.displayTitle||row?.title));
  const rawUpdates=Array.isArray(item?.updates)?item.updates:[];
  const updates=rawUpdates.slice(-PUBLIC_EDITORIAL_QA.maxUpdates).map((row)=>publicNewsReport(row,category)).filter((row)=>cleanText(row?.displayTitle||row?.title));
  const media=publicReusableSourceImage(item)||{};
  return {
    id:String(item?.id||"").slice(0,220),sourceId:String(item?.sourceId||"").slice(0,120),publisher:String(item?.publisher||"").slice(0,120),sourceName:String(item?.sourceName||"").slice(0,160),sourceKind:String(item?.sourceKind||"").slice(0,40),
    verified:item?.verified===true,official:item?.official===true,independent:item?.independent===true,url:String(item?.url||"").slice(0,1800),publishedAt:String(item?.publishedAt||"").slice(0,64),
    latestReportAt:String(item?.latestReportAt||item?.publishedAt||"").slice(0,64),firstReportAt:String(item?.firstReportAt||item?.publishedAt||"").slice(0,64),category,
    reportCount:Math.max(1,Math.min(100,Number(item?.reportCount)||related.length||1)),hotScore:Number.isFinite(Number(item?.hotScore))?Math.max(0,Math.min(100,Number(item.hotScore))):undefined,
    title,displayTitle:title,headlineMode:headline.mode,preview:"",imageUrl:media.imageUrl||null,imageCredit:media.imageCredit||"",imageCreator:media.imageCreator||"",imageLicense:media.imageLicense||"",imageLicenseUrl:media.imageLicenseUrl||"",imageLandingUrl:media.imageLandingUrl||"",rightsBasis:media.rightsBasis||"",rightsApproved:media.rightsApproved===true,related,updates,
    attributionLabel:`כותרת המקור · מקור הדיווח: ${cleanText(item?.sourceName||item?.publisher||"מקור חיצוני")}`,textPolicy:"source-original-title-v251"
  };
}

function publicNewsPayload(payload={}){
  const rawItems=Array.isArray(payload?.items)?payload.items:[];
  const projected=[]; let rejectedMissingTitle=0;
  for(const raw of rawItems){
    const item=publicNewsItem(raw);
    if(cleanText(item?.displayTitle||item?.title))projected.push(item);
    else rejectedMissingTitle++;
  }
  return {...payload,items:projected,publicProjection:true,rawSourceTextIncluded:false,sourceTitlesPreserved:true,version:"253.0.1",editorialQa:{policy:"v251-source-original",accepted:projected.length,rejectedMissingTitle,externalAiCalls:0,externalMediaLookup:false}};
}

async function handleNewsBundle(request, env, ctx) {
  const requestUrl = new URL(request.url);
  const presenceDeviceId = String(requestUrl.searchParams.get("presenceDeviceId") || "").replace(/[^a-zA-Z0-9._:-]/g, "").slice(0, 120);
  if (presenceDeviceId) {
    loggedWaitUntil(ctx, adminHubCall(env, "/presence", { deviceId: presenceDeviceId, page: "home" }), "presence update");
  }

  const cache = caches.default;
  const payloadTexts = await Promise.all(NEWS_BUNDLE_SHARDS.map(async (shard) => {
    const cacheKey = new Request(`${PUBLIC_SITE_ORIGIN}/api/news?shard=${encodeURIComponent(shard)}&v=250`, { method: "GET" });
    const hit = await cache.match(cacheKey);
    if (!hit) return null;
    try {
      const rawText = await hit.text();
      return cachedNewsPayloadText(rawText, new Date().toISOString());
    } catch (error) {
      console.warn(`news bundle parse ${shard} failed`, error);
      return null;
    }
  }));

  const missing = NEWS_BUNDLE_SHARDS.filter((_, index) => !payloadTexts[index]);
  // New clients recover just the missing shards. Old clients keep the original contract.
  if (missing.length && requestUrl.searchParams.get("partial")!=="1") {
    return cors(json({ ok: false, bundleMiss: true, missing }, 503, {
      "Cache-Control": "no-store",
      "X-Hadashota-Version": "253.0.1"
    }));
  }

  const generatedAt = new Date().toISOString();
  const bundleText = `{"ok":true,"generatedAt":${JSON.stringify(generatedAt)},"payloads":[${payloadTexts.map(x=>x||"null").join(",")}]}`;
  return cors(jsonText(bundleText, 200, {
    "Cache-Control": "no-store, max-age=0",
    "X-Hadashota-Version": "253.0.1",
    "X-Hadashota-Bundle": "HIT"
  }));
}

async function handleNews(request, env, ctx) {
  const requestUrl = new URL(request.url);
  const requestedShard = String(requestUrl.searchParams.get("shard") || "sites-1");
  const shard = /^(sites|telegram)(-[123])?$/.test(requestedShard) ? requestedShard : "sites-1";
  const forceRequested = requestUrl.searchParams.get("force") === "1";
  const presenceDeviceId=String(requestUrl.searchParams.get("presenceDeviceId")||"").replace(/[^a-zA-Z0-9._:-]/g,"").slice(0,120);
  const presencePage=String(requestUrl.searchParams.get("presencePage")||"home")==="escalation"?"escalation":"home";
  if(presenceDeviceId&&ctx?.waitUntil)ctx.waitUntil(adminHubCall(env,"/presence",{deviceId:presenceDeviceId,page:presencePage}).catch(()=>{}));
  const shardSources = getShardSources(shard);
  const cache = caches.default;
  // V70: an explicit refresh must always reach the configured publishers.
  // Browser-specific Sec-Fetch/Origin header differences must never silently demote it.
  const force = forceRequested;

  const cacheUrl = new URL(request.url);
  cacheUrl.pathname = "/api/news";
  cacheUrl.search = `?shard=${shard}&v=250`;
  const cacheKey = new Request(cacheUrl.toString(), { method: "GET" });

  const lastGoodUrl = new URL(request.url);
  lastGoodUrl.pathname = "/api/news-last-good";
  lastGoodUrl.search = `?shard=${shard}&v=250`;
  const lastGoodKey = new Request(lastGoodUrl.toString(), { method: "GET" });

  if (!force) {
    const cached = await cache.match(cacheKey);
    if (cached) {
      // V74 fast boot: return the shared snapshot immediately, but explicitly
      // tell the browser that this was a cache hit so it can start exactly one
      // full-source refresh in the background. This avoids a blank first paint.
      try {
        const cachedText = cachedNewsPayloadText(await cached.text(), new Date().toISOString());
        if (!cachedText) throw new Error("INVALID_CACHED_NEWS_PAYLOAD");
        return cors(jsonText(cachedText, 200, {
          "Cache-Control": "no-store, max-age=0",
          "X-Hadashota-Version": "253.0.1",
          "X-Hadashota-Shard": shard,
          "X-Hadashota-Cache": "HIT"
        }));
      } catch {
        // Corrupt cache entry: ignore it and do one real collection below.
      }
    }
  }

  const started = Date.now();
  try {
    // Keep retries deliberately small. This protects the Free-plan external-subrequest budget
    // even when an origin redirects or several sources fail at the same time.
    const retryBudget = { remaining: 2 };
    // V70: every configured source gets one real attempt on every collection.
    // Retries happen only after that first complete pass, so late-list sources
    // (especially Telegram channels) can never be starved by an early timeout.
    const backgroundDirect=request.headers.get("X-Koteret-Background-Direct")==="1";
    const collectorConcurrency=backgroundDirect?2:4;
    const settled = await fetchSourcesWithLimit(shardSources, collectorConcurrency, retryBudget, force);
    const rawItems = settled.flatMap((result) => result.items);
    const now = Date.now();
    const cutoff = now - 30 * 60 * 60 * 1000;
    const sourceHealth = summarizeSourceHealth(settled, now, cutoff);
    const failedSources = settled
      .filter((result) => result.error)
      .map((result) => ({ id: result.source.id, name: result.source.name, error: result.error }));

    if (!rawItems.length) {
      return await lastGoodOrError(cache, lastGoodKey, shard, "all_sources_failed", sourceHealth, {
        configuredSources: SOURCES.length,
        configuredShardSources: shardSources.length,
        attemptedSources: settled.length,
        activeSources: 0,
        items: 0,
        telegramSources: 0,
        failedSources: failedSources.length,
        healthySources: sourceHealth.filter((source) => source.healthStatus === "healthy").length,
        degradedSources: sourceHealth.filter((source) => source.healthStatus === "degraded").length,
        offlineSources: sourceHealth.filter((source) => source.healthStatus === "offline").length
      });
    }

    const recent = rawItems
      .filter((item) => {
        const t = Date.parse(item.publishedAt);
        return Number.isFinite(t) && t >= cutoff && t <= now + 10 * 60 * 1000;
      })
      .map((item) => ({ ...item, category: classify(item) }))
      .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));

    if (!recent.length) {
      return await lastGoodOrError(cache, lastGoodKey, shard, "no_recent_items", sourceHealth, {
        configuredSources: SOURCES.length,
        configuredShardSources: shardSources.length,
        attemptedSources: settled.length,
        activeSources: 0,
        items: 0,
        telegramSources: 0,
        failedSources: failedSources.length,
        healthySources: sourceHealth.filter((source) => source.healthStatus === "healthy").length,
        degradedSources: sourceHealth.filter((source) => source.healthStatus === "degraded").length,
        offlineSources: sourceHealth.filter((source) => source.healthStatus === "offline").length
      });
    }

    const clustered = clusterItems(recent).slice(0, shard.startsWith("telegram") ? 220 : 180);
    const activeSources = settled
      .map((result) => ({ ...result, recentItems: result.items.filter((item) => {
        const t = Date.parse(item.publishedAt);
        return Number.isFinite(t) && t >= cutoff && t <= now + 10 * 60 * 1000;
      }) }))
      .filter((result) => result.recentItems.length > 0)
      .map((result) => ({
        id: result.source.id,
        publisher: result.source.publisher,
        name: result.source.name,
        kind: result.source.kind,
        home: result.source.home,
        verified: !!result.source.verified,
        official: !!result.source.official,
        independent: !!result.source.independent,
        itemCount: result.recentItems.length,
        latencyMs: result.latencyMs,
        lastItemAt: result.recentItems[0]?.publishedAt || null
      }))
      .sort((a, b) => Date.parse(b.lastItemAt || 0) - Date.parse(a.lastItemAt || 0));


    // V70: if even one source produced current items, return the fresh partial
    // result instead of hiding it behind an older snapshot. The UI already marks
    // degraded sources and the lead-story policy still requires corroboration.

    const generatedAt = new Date().toISOString();
    const payload = {
      generatedAt,
      snapshotId: stableId(`${shard}|${generatedAt}|${clustered.slice(0, 12).map((item) => item.id).join("|")}`),
      refreshAfterSeconds: 30,
      shard,
      stale: false,
      partial: failedSources.length > 0,
      servedFromCache: false,
      tookMs: Date.now() - started,
      items: clustered,
      sources: sourceHealth,
      stats: {
        configuredSources: SOURCES.length,
        configuredShardSources: shardSources.length,
        attemptedSources: settled.length,
        activeSources: activeSources.length,
        items: clustered.length,
        officialSources: activeSources.filter((source) => source.official).length,
        telegramSources: activeSources.filter((source) => source.kind === "telegram").length,
        failedSources: failedSources.length,
        retriesUsed: 2 - retryBudget.remaining,
        healthySources: sourceHealth.filter((source) => source.healthStatus === "healthy").length,
        degradedSources: sourceHealth.filter((source) => source.healthStatus === "degraded").length,
        offlineSources: sourceHealth.filter((source) => source.healthStatus === "offline").length
      },
      failures: failedSources.slice(0, 12)
    };

    const rawPayloadText = JSON.stringify(payload);
    const publicPayloadText = JSON.stringify(publicNewsPayload(payload));
    const response = jsonText(publicPayloadText, 200, {
      "Cache-Control": "no-store, max-age=0",
      "X-Hadashota-Version": "253.0.1",
      "X-Hadashota-Shard": shard,
      "X-Hadashota-Force": force ? "1" : "0",
      "X-Koteret-Text-Policy": "source-original-title-v251"
    });
    const sharedSnapshotResponse = jsonText(publicPayloadText, 200, {
      "Cache-Control": "public, max-age=0, s-maxage=25",
      "X-Hadashota-Version": "253.0.1",
      "X-Hadashota-Shard": shard,
      "X-Koteret-Text-Policy": "source-original-title-v251"
    });
    const lastGoodResponse = jsonText(publicPayloadText, 200, {
      "Cache-Control": "public, max-age=0, s-maxage=7200",
      "X-Koteret-Text-Policy": "source-original-title-v251"
    });
    // Raw source wording never leaves the Worker. A separate unrouteable Cache API
    // key keeps it available to internal escalation/newsroom logic without exposing
    // it through /api/news or /api/news-bundle.
    const internalCurrent = jsonText(rawPayloadText, 200, { "Cache-Control": "public, max-age=0, s-maxage=7200" });

    loggedWaitUntil(ctx, Promise.all([
      cache.put(cacheKey, sharedSnapshotResponse),
      cache.put(lastGoodKey, lastGoodResponse),
      cache.put(internalNewsCacheKey(shard,false), internalCurrent)
    ]), `news cache write ${shard}`);
    return response;
  } catch (error) {
    return await lastGoodOrError(cache, lastGoodKey, shard, String(error?.message || error));
  }
}

async function lastGoodOrError(cache, lastGoodKey, shard, reason, currentSources = [], currentStats = {}) {
  const cached = await cache.match(lastGoodKey);
  if (cached) {
    try {
      const payload = await cached.json();
      const generatedMs = Date.parse(payload.generatedAt || "");
      if (!Number.isFinite(generatedMs) || Date.now() - generatedMs > 2 * 60 * 60 * 1000) {
        throw new Error("LAST_GOOD_TOO_OLD");
      }
      payload.stale = true;
      payload.staleReason = reason;
      payload.servedAt = new Date().toISOString();
      if (Array.isArray(currentSources) && currentSources.length) payload.sources = currentSources;
      payload.stats = { ...(payload.stats || {}), ...(currentStats || {}) };
      return json(payload, 200, {
        "Cache-Control": "no-store",
        "X-Hadashota-Stale": "1",
        "X-Hadashota-Version": "253.0.1"
      });
    } catch {
      // A corrupt cache entry should never prevent a proper error response.
    }
  }
  const generatedAt = new Date().toISOString();
  return json({
    generatedAt,
    snapshotId: stableId(`${shard}|empty|${generatedAt}`),
    shard,
    stale: true,
    staleReason: reason,
    partial: true,
    refreshAfterSeconds: 8,
    items: [],
    sources: Array.isArray(currentSources) ? currentSources : [],
    stats: currentStats || {},
    failures: []
  }, 200, {
    "Cache-Control": "no-store",
    "X-Hadashota-Stale": "1",
    "X-Hadashota-Version": "253.0.1"
  });
}


function enrichItemsWithPhotoCredits(items, html, source) {
  if (!Array.isArray(items) || !items.length || !html) return items;
  let creditContext = null;
  return items.map((item) => {
    if (!item?.imageUrl || item.imageCredit) return item;
    if (!creditContext) creditContext = preparePhotoCreditContext(html);
    const credit = extractPhotoCreditPrepared(creditContext, item.imageUrl);
    if (!credit) return item;
    return {
      ...item,
      imageCredit: credit,
      imageCreator: credit,
      imageCreditSource: cleanText(source?.name || item?.sourceName || "")
    };
  });
}

async function fetchSourcesWithLimit(sources, concurrency = 6, retryBudget = { remaining: 0 }, forceFresh = false) {
  const results = new Array(sources.length);
  const workerCount = Math.min(Math.max(1, concurrency), sources.length || 1);

  async function runIndexes(indexes, isRetry = false) {
    let cursor = 0;
    async function runner() {
      while (true) {
        const position = cursor++;
        if (position >= indexes.length) return;
        const index = indexes[position];
        const source = sources[index];
        const result = await fetchSource(source, { remaining: 0 }, forceFresh, Infinity);
        if (isRetry && results[index]) {
          result.attempts = Number(results[index].attempts || 1) + Number(result.attempts || 1);
        }
        // A retry only replaces the first result when it improves it.
        if (!isRetry || (result.items?.length || !results[index]?.items?.length)) results[index] = result;
      }
    }
    await Promise.all(Array.from({ length: Math.min(workerCount, indexes.length || 1) }, runner));
  }

  // PASS 1 — mandatory: every single configured source is attempted exactly once.
  await runIndexes(sources.map((_, index) => index), false);

  // PASS 2 — optional: only after the complete first pass, retry a small number
  // of failed/empty sources. This protects total subrequests without starving
  // any publisher or Telegram channel later in the list.
  const retryIndexes = results
    .map((result, index) => ({ result, index }))
    .filter(({ result }) => result?.error || !result?.items?.length)
    .slice(0, Math.max(0, Number(retryBudget.remaining || 0)))
    .map(({ index }) => index);

  if (retryIndexes.length) {
    retryBudget.remaining = Math.max(0, Number(retryBudget.remaining || 0) - retryIndexes.length);
    await runIndexes(retryIndexes, true);
  }

  return results.map((result, index) => result || ({
    source: sources[index], items: [], latencyMs: 0, error: "NOT_ATTEMPTED", attempts: 0
  }));
}

async function fetchSource(source, retryBudget = { remaining: 0 }, forceFresh = false, deadlineAt = Infinity) {
  const started = Date.now();
  let lastError = null;
  let attempt = 0;

  while (attempt < 2) {
    try {
      const baseTimeoutMs = source.adapter === "telegram" ? 2200 : source.adapter === "jsonld" || source.adapter === "htmlnews" ? 2800 : 2400;
      const remainingMs = deadlineAt - Date.now();
      if (remainingMs <= 650) throw new Error("COLLECTION_DEADLINE");
      const timeoutMs = Number.isFinite(remainingMs)
        ? Math.min(baseTimeoutMs, Math.max(500, remainingMs - 180))
        : baseTimeoutMs;
      // V233: keep the abort timer alive until the response BODY is fully read.
      // Previously fetchWithTimeout() cleared its timer as soon as response
      // headers arrived, so an origin that sent headers and then stalled its
      // RSS/HTML body could hang a shard Durable Object indefinitely. One hung
      // shard then blocked Promise.all() for the whole Cron newsroom cycle.
      const { response, body } = await fetchNewsBodyWithTimeout(source.url, timeoutMs, forceFresh);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      let items = [];
      if (source.adapter === "rss") items = parseRss(body, source);
      if (source.adapter === "telegram") items = parseTelegram(body, source);
      if (source.adapter === "jsonld") items = parseJsonLd(body, source);
      if (source.adapter === "htmlnews") items = parseOfficialHtmlNews(body, source);

      // V226: preserve explicit photographer/photo-credit metadata whenever it
      // is already present in the fetched feed/page. This adds no network calls.
      if (source.adapter !== "telegram") items = enrichItemsWithPhotoCredits(items, body, source);

      items = dedupeSameSource(items)
        .filter((item) => item.title && item.url && item.publishedAt)
        .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
        .slice(0, 80);

      return { source, items, latencyMs: Date.now() - started, error: null, attempts: attempt + 1 };
    } catch (error) {
      lastError = error;
      const retryable = isRetryableSourceError(error);
      const enoughTimeForRetry = !Number.isFinite(deadlineAt) || deadlineAt - Date.now() > 1_200;
      if (attempt === 0 && retryable && retryBudget.remaining > 0 && enoughTimeForRetry) {
        retryBudget.remaining -= 1;
        attempt += 1;
        await delay(140 + Math.floor(Math.random() * 180));
        continue;
      }
      break;
    }
  }

  return {
    source,
    items: [],
    latencyMs: Date.now() - started,
    error: String(lastError?.message || lastError || "unknown_error"),
    attempts: attempt + 1
  };
}

function isRetryableSourceError(error) {
  const message = String(error?.message || error || "").toLowerCase();
  return /timeout|abort|network|fetch|http 429|http 5\d\d|connection|econn|temporar/.test(message);
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchNewsBodyWithTimeout(url, timeoutMs, forceFresh = false) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort("timeout"), timeoutMs);
  try {
    const headers = {
      "User-Agent": "Mozilla/5.0 (compatible; HadashotaNews/77.0; +news-aggregator)",
      "Accept": "application/rss+xml, application/atom+xml, application/xml, text/xml, text/html;q=0.9, */*;q=0.8",
      "Accept-Language": "he-IL,he;q=0.9,en;q=0.7"
    };
    if (forceFresh) {
      headers["Cache-Control"] = "no-cache, no-store, max-age=0";
      headers["Pragma"] = "no-cache";
    }
    const response = await fetch(url, {
      signal: controller.signal,
      redirect: "follow",
      headers,
      cf: forceFresh
        ? { cacheEverything: false, cacheTtl: 0 }
        : { cacheEverything: true, cacheTtl: 30 }
    });
    if (response.ok) {
      const contentLength = Number(response.headers.get("content-length") || 0);
      if (contentLength > 5_500_000) throw new Error("BODY_TOO_LARGE");
    }
    // response.text() remains under the same AbortController/timer.
    const body = response.ok ? await response.text() : "";
    return { response, body };
  } finally {
    clearTimeout(timeout);
  }
}

function rssArticleCandidates(block, source) {
  const candidates = [];
  const add = (value) => {
    const absolute = absoluteUrl(cleanUrlValue(value), source.home);
    if (absolute && !candidates.includes(absolute)) candidates.push(absolute);
  };
  add(firstTag(block, ["link"]));
  for (const match of String(block || "").matchAll(/<link\b[^>]*href=["']([^"']+)["'][^>]*\/?\s*>/gi)) add(match[1]);
  add(firstTag(block, ["guid"]));
  add(firstTag(block, ["id"]));
  return candidates;
}

function chooseRssArticleUrl(block, source) {
  const candidates = rssArticleCandidates(block, source);
  if (!candidates.length) return null;
  const publisher = String(source?.publisher || "").toLowerCase();
  const rank = (value) => {
    try {
      const u = new URL(value);
      const path = u.pathname.toLowerCase();
      let score = u.protocol === "https:" ? 2 : 0;
      if (publisher === "ynet") {
        if (/(^|\.)ynet\.co\.il$/i.test(u.hostname)) score += 20;
        if (/\/news\/article\//i.test(path)) score += 60;
        else if (/\/articles\//i.test(path)) score += 45;
        else if (/\/article\//i.test(path)) score += 35;
        if (/\/integration\//i.test(path) || /storyrss/i.test(path)) score -= 80;
      } else if (publisher === "walla") {
        if (/(^|\.)walla\.co\.il$/i.test(u.hostname)) score += 20;
        if (/\/item\/\d+/i.test(path)) score += 60;
        else if (/\/break\/\d+/i.test(path)) score += 55;
        if (/\/rss/i.test(path) || /\/feed\//i.test(path)) score -= 80;
      } else if (path.length > 4) score += 10;
      return score;
    } catch { return -999; }
  };
  return [...candidates].sort((a,b) => rank(b)-rank(a))[0] || candidates[0];
}

function rssMediaRightsForImage(block,imageUrl,base){
  const raw=String(block||"");
  const selected=sanitizeImageUrl(imageUrl);
  if(!selected)return {license:"",licenseUrl:"",credit:""};
  const mediaRe=/<media:content\b([^>]*?)(?:\/\s*>|>([\s\S]*?)<\/media:content>)/gi;
  let match;
  while((match=mediaRe.exec(raw))){
    const attrs=String(match[1]||"");
    const rawUrl=attrs.match(/\burl=["']([^"']+)["']/i)?.[1]||"";
    const candidate=absoluteUrl(decodeEntities(rawUrl),base);
    if(!candidate||sanitizeImageUrl(candidate)!==selected)continue;
    const inner=String(match[2]||"");
    const licenseTag=inner.match(/<media:license\b([^>]*)>([\s\S]*?)<\/media:license>/i);
    if(!licenseTag)return {license:"",licenseUrl:"",credit:""};
    const licenseAttrs=String(licenseTag[1]||"");
    const licenseUrl=decodeEntities(licenseAttrs.match(/\bhref=["']([^"']+)["']/i)?.[1]||licenseAttrs.match(/\burl=["']([^"']+)["']/i)?.[1]||"").trim();
    let license=cleanText(licenseTag[2]||"");
    const lower=licenseUrl.toLowerCase();
    if(!license&&/creativecommons\.org\/licenses\/by-sa\//i.test(lower))license="CC BY-SA";
    else if(!license&&/creativecommons\.org\/licenses\/by\//i.test(lower))license="CC BY";
    else if(!license&&/creativecommons\.org\/publicdomain\/zero\//i.test(lower))license="CC0";
    else if(!license&&/creativecommons\.org\/publicdomain\/mark\//i.test(lower))license="Public Domain";
    const credit=normalizePhotoCreditText(firstTag(inner,["media:credit","photo:credit","image:credit"])||"");
    return {license,licenseUrl,credit};
  }
  return {license:"",licenseUrl:"",credit:""};
}

function parseRss(xml, source) {
  const blocks = xml.match(/<item\b[\s\S]*?<\/item>/gi) || xml.match(/<entry\b[\s\S]*?<\/entry>/gi) || [];
  const items = [];

  for (const block of blocks) {
    const title = cleanText(firstTag(block, ["title"]));
    const dateRaw = cleanText(firstTag(block, ["pubDate", "published", "updated", "dc:date", "date"]));
    const descriptionRaw = firstTag(block, ["description", "summary", "content:encoded", "content"]);
    const description = cleanText(descriptionRaw);
    const publishedAt = safeIso(dateRaw);
    const url = chooseRssArticleUrl(block, source);
    const imageUrl = extractRssImage(block, descriptionRaw, source.home);
    const rssRights = imageUrl ? rssMediaRightsForImage(block,imageUrl,source.home) : { license:"", licenseUrl:"", credit:"" };
    const rssPhotoCredit = rssRights.license
      ? rssRights.credit
      : normalizePhotoCreditText(
          firstTag(block, ["media:credit", "photo:credit", "image:credit"]) ||
          extractPhotoCredit(block, imageUrl || "") || ""
        );

    if (!title || !url || !publishedAt) continue;
    items.push(makeItem({
      source, title, url, publishedAt, preview: trimPreview(description), imageUrl, imageCredit: rssPhotoCredit,
      imageLicense:rssRights.license, imageLicenseUrl:rssRights.licenseUrl, imageLandingUrl:url,
      rightsBasis:rssRights.license?"open-license":""
    }));
  }
  return items;
}


function parseOfficialHtmlNews(html, source) {
  const text = String(html || "");
  const out = [];
  const anchorRe = /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match;
  while ((match = anchorRe.exec(text)) && out.length < 90) {
    const href = absoluteUrl(cleanUrlValue(match[1]), source.home);
    const title = cleanText(match[2]);
    if (!href || !title || title.length < 18 || title.length > 320) continue;
    const lower = href.toLowerCase();
    const relevant = source.publisher === "govil" ? /\/departments\/news\//.test(lower)
      : source.publisher === "boi" ? /pressreleases|press-releases/.test(lower)
      : source.publisher === "knesset" ? /\/news\/pressreleases\/pages\/press/i.test(lower)
      : source.publisher === "iaa" ? /notifications-and-updates|\/item\//.test(lower)
      : true;
    if (!relevant) continue;
    const around = text.slice(Math.max(0, match.index - 700), Math.min(text.length, anchorRe.lastIndex + 900));
    const iso = around.match(/(?:datetime|content)=["'](20\d{2}-\d{2}-\d{2}(?:T[^"']+)?)['"]/i)?.[1];
    const dmy = around.match(/\b([0-3]?\d)[\.\/-]([01]?\d)[\.\/-](20\d{2})\b/);
    const heDate = around.match(/\b(20\d{2})[-\/]([01]\d)[-\/]([0-3]\d)\b/);
    let dateRaw = iso || null;
    if (!dateRaw && dmy) dateRaw = `${dmy[3]}-${String(dmy[2]).padStart(2,"0")}-${String(dmy[1]).padStart(2,"0")}T12:00:00+03:00`;
    if (!dateRaw && heDate) dateRaw = `${heDate[1]}-${heDate[2]}-${heDate[3]}T12:00:00+03:00`;
    const publishedAt = safeIso(dateRaw || "");
    if (!publishedAt) continue;
    const preview = trimPreview(cleanText(around.replace(match[0], " ")), 220);
    out.push(makeItem({ source, title, url: href, publishedAt, preview, imageUrl: null }));
  }
  return out;
}

function parseTelegram(html, source) {
  const chunks = html.split(/<div class=["'][^"']*tgme_widget_message_wrap[^"']*["'][^>]*>/i).slice(1);
  const items = [];

  for (const chunk of chunks) {
    const dataPost = chunk.match(/data-post=["']([^"']+)["']/i)?.[1];
    const datetime = chunk.match(/<time\b[^>]*datetime=["']([^"']+)["']/i)?.[1];
    const textHtml = chunk.match(/<div class=["'][^"']*tgme_widget_message_text[^"']*["'][^>]*>([\s\S]*?)<\/div>/i)?.[1];
    const text = cleanTelegramText(cleanText(textHtml || ""));
    const publishedAt = safeIso(datetime);
    if (!dataPost || !text || !publishedAt) continue;

    const url = `https://t.me/${dataPost}`;
    const title = telegramTitle(text);
    const imageUrl = extractTelegramImage(chunk);
    const telegramPhotoCredit = imageUrl ? extractPhotoCredit(chunk, imageUrl) : "";
    items.push(makeItem({ source, title, url, publishedAt, preview: trimPreview(text, 240), imageUrl, imageCredit: telegramPhotoCredit }));
  }
  return items;
}

function parseJsonLd(html, source) {
  const scripts = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const candidates = [];

  for (const script of scripts) {
    try {
      const parsed = JSON.parse(decodeEntities(script.trim()));
      walkJsonLd(parsed, candidates);
    } catch {
      // Ignore malformed structured-data blocks. A source with no parsed items is hidden from the UI.
    }
  }

  return candidates
    .map((obj) => {
      const title = cleanText(obj.headline || obj.name || "");
      const rawUrl = typeof obj.url === "string" ? obj.url : obj.mainEntityOfPage?.['@id'] || obj.mainEntityOfPage || obj['@id'];
      const url = absoluteUrl(cleanUrlValue(rawUrl), source.home);
      const publishedAt = safeIso(obj.datePublished || obj.dateModified || obj.uploadDate);
      const preview = cleanText(obj.description || "");
      const imageUrl = jsonLdImage(obj.image, source.home);
      if (!title || !url || !publishedAt) return null;
      return makeItem({ source, title, url, publishedAt, preview: trimPreview(preview), imageUrl });
    })
    .filter(Boolean);
}

function walkJsonLd(value, out) {
  if (!value) return;
  if (Array.isArray(value)) {
    for (const child of value) walkJsonLd(child, out);
    return;
  }
  if (typeof value !== "object") return;

  const type = String(value['@type'] || "").toLowerCase();
  if ((value.headline || value.name) && (value.datePublished || value.dateModified) && (value.url || value.mainEntityOfPage || value['@id'])) {
    if (!type || /newsarticle|article|reportage|liveblogposting|creativework/.test(type)) out.push(value);
  }

  if (value['@graph']) walkJsonLd(value['@graph'], out);
  if (value.itemListElement) walkJsonLd(value.itemListElement, out);
  if (value.item) walkJsonLd(value.item, out);
}


function extractRssImage(block, descriptionRaw, base) {
  const candidates = [];
  for (const match of block.matchAll(/<(?:media:content|media:thumbnail)\b[^>]*url=["']([^"']+)["'][^>]*>/gi)) candidates.push(match[1]);
  for (const match of block.matchAll(/<enclosure\b[^>]*url=["']([^"']+)["'][^>]*>/gi)) {
    const tag = match[0];
    if (/type=["']image\//i.test(tag) || /\.(?:jpe?g|png|webp|gif)(?:\?|$)/i.test(match[1])) candidates.push(match[1]);
  }
  const html = String(descriptionRaw || "");
  const img = html.match(/<img\b[^>]*(?:src|data-src)=["']([^"']+)["'][^>]*>/i)?.[1];
  if (img) candidates.push(img);
  for (const value of candidates) {
    const url = absoluteUrl(decodeEntities(value), base);
    if (url && !/\.(?:svg)(?:\?|$)/i.test(url)) return url;
  }
  return null;
}

function extractTelegramImage(chunk) {
  const style = chunk.match(/<a\b[^>]*class=["'][^"']*tgme_widget_message_photo_wrap[^"']*["'][^>]*style=["'][^"']*background-image\s*:\s*url\(['"]?([^)'"]+)/i)?.[1]
    || chunk.match(/background-image\s*:\s*url\(['"]?([^)'"]+)/i)?.[1];
  if (style) return sanitizeImageUrl(decodeEntities(style));
  const img = chunk.match(/<img\b[^>]*(?:src|data-src)=["']([^"']+)["'][^>]*>/i)?.[1];
  return img ? sanitizeImageUrl(decodeEntities(img)) : null;
}

function jsonLdImage(image, base) {
  const values = Array.isArray(image) ? image : [image];
  for (const value of values) {
    const raw = typeof value === "string" ? value : value?.url || value?.contentUrl || value?.['@id'];
    const url = absoluteUrl(cleanUrlValue(raw), base);
    if (url) return url;
  }
  return null;
}

function sanitizeImageUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(String(value).trim());
    return /^https?:$/.test(url.protocol) ? url.toString() : null;
  } catch {
    return null;
  }
}

const COPYRIGHT_SAFE_MEDIA_MODE = true;
const LICENSED_MEDIA_HOSTS = new Set(["koteretplus.com","www.koteretplus.com","hadashota.singles-pr.workers.dev"]);
function isLicensedMediaUrl(rawUrl){try{const u=new URL(String(rawUrl||""));return /^https?:$/.test(u.protocol)&&LICENSED_MEDIA_HOSTS.has(u.hostname.toLowerCase())}catch{return false}}
function sanitizeSourceImageUrl(value) {
  const clean = sanitizeImageUrl(value);
  if (!clean) return null;
  try {
    const url = new URL(clean);
    const fingerprint = `${url.hostname}${url.pathname}${url.search}`.toLowerCase();

    // Reject assets that are overwhelmingly likely to be branding, tracking,
    // avatars or generic placeholders rather than the image of this article.
    const blocked = [
      "favicon", "logo", "sprite", "avatar", "profile", "placeholder",
      "default-image", "default_image", "noimage", "no-image", "blank.",
      "transparent", "tracking", "pixel.", "1x1", "spacer", "icon-"
    ];
    if (blocked.some((token) => fingerprint.includes(token))) return null;

    // Obvious tiny dimension hints in URLs are also not editorial photography.
    const tinyWidth = url.searchParams.get("w") || url.searchParams.get("width");
    const tinyHeight = url.searchParams.get("h") || url.searchParams.get("height");
    if (tinyWidth && Number(tinyWidth) > 0 && Number(tinyWidth) < 240) return null;
    if (tinyHeight && Number(tinyHeight) > 0 && Number(tinyHeight) < 140) return null;

    return clean;
  } catch {
    return null;
  }
}

function makeItem({ source, title, url, publishedAt, preview, imageUrl = null, imageCredit = "", imageCreator = "", imageLicense = "", imageLicenseUrl = "", imageLandingUrl = "", rightsBasis = "", rightsApproved = false }) {
  const item = {
    id: stableId(`${source.id}|${url}|${publishedAt}`),
    sourceId: source.id,
    publisher: source.publisher,
    sourceName: source.name,
    sourceKind: source.kind,
    verified: !!source.verified,
    official: !!source.official,
    independent: !!source.independent,
    language: source.language || "he",
    title: normalizeSpace(title),
    preview: normalizeSpace(preview || ""),
    // V76: Prefer an image explicitly supplied by the same source entry/page
    // (RSS enclosure/media, JSON-LD image or Telegram preview). This is much
    // more relevant than guessing from a generic media search. Junk branding
    // and placeholders are filtered by sanitizeSourceImageUrl().
    imageUrl: sanitizeSourceImageUrl(imageUrl),
    imageCredit: normalizePhotoCreditText(imageCredit || imageCreator || ""),
    imageCreator: normalizePhotoCreditText(imageCreator || imageCredit || ""),
    url,
    publishedAt,
    defaultCategory: source.defaultCategory || null
  };
  // V249 data-cost guardrail: rights metadata is sparse. Do not duplicate the
  // article URL or serialize empty licence fields on every collected row.
  const cleanLicense=cleanText(imageLicense || "");
  const cleanLicenseUrl=String(imageLicenseUrl || "").slice(0,1800);
  const cleanLanding=String(imageLandingUrl || "").slice(0,1800);
  const cleanBasis=String(rightsBasis || "").slice(0,80);
  if(cleanLicense)item.imageLicense=cleanLicense;
  if(cleanLicenseUrl)item.imageLicenseUrl=cleanLicenseUrl;
  if(cleanLanding&&(cleanLicense||cleanLicenseUrl||cleanBasis||rightsApproved===true))item.imageLandingUrl=cleanLanding;
  if(cleanBasis)item.rightsBasis=cleanBasis;
  if(rightsApproved===true)item.rightsApproved=true;
  return item;
}

function classify(item) {
  const haystack = `${item.title} ${item.preview}`.toLowerCase();
  const security = scoreWords(haystack, SECURITY_WORDS) + (item.defaultCategory === "security" ? 1.6 : 0);
  const politics = scoreWords(haystack, POLITICS_WORDS) + (item.defaultCategory === "politics" ? 1.4 : 0);
  const diplomatic = scoreWords(haystack, DIPLOMATIC_WORDS) + (item.defaultCategory === "diplomatic" ? 1.4 : 0);

  const max = Math.max(security, politics, diplomatic);
  if (max <= 0) return "other";
  if (security === max) return "security";
  if (politics === max) return "politics";
  return "diplomatic";
}

function scoreWords(text, words) {
  let score = 0;
  for (const word of words) if (text.includes(word.toLowerCase())) score += word.length > 6 ? 1.2 : 1;
  return score;
}

function imageRightsSnapshot(row={}){
  const out={};
  if(row?.imageLicense)out.imageLicense=row.imageLicense;
  if(row?.imageLicenseUrl)out.imageLicenseUrl=row.imageLicenseUrl;
  if(row?.imageLandingUrl)out.imageLandingUrl=row.imageLandingUrl;
  if(row?.rightsBasis)out.rightsBasis=row.rightsBasis;
  if(row?.rightsApproved===true)out.rightsApproved=true;
  return out;
}
function applyImageRights(target={},source={}){
  for(const key of ["imageLicense","imageLicenseUrl","imageLandingUrl","rightsBasis","rightsApproved"])delete target[key];
  Object.assign(target,imageRightsSnapshot(source));
  return target;
}

function clusterItems(items) {
  const clusters = [];
  // Invocation-local memoization only. Titles are pure inputs to the existing
  // event rules, so this removes repeated normalization/Set construction while
  // keeping every threshold, scan order and match decision unchanged.
  const profileCache = new Map();
  const timeCache = new Map();
  const timeFor = (value) => {
    const key = String(value ?? "");
    if (timeCache.has(key)) return timeCache.get(key);
    const parsed = Date.parse(value);
    timeCache.set(key, parsed);
    return parsed;
  };
  const tokenIds = new Map();
  let nextTokenId = 1;
  const profileFor = (title) => {
    const key = String(title || "");
    let profile = profileCache.get(key);
    if (!profile) {
      profile = eventProfile(key);
      profile.numericTokens = [...profile.tokens].map((token) => {
        let id = tokenIds.get(token);
        if (id === undefined) {
          id = nextTokenId++;
          tokenIds.set(token, id);
        }
        return id;
      }).sort((a, b) => a - b);
      profileCache.set(key, profile);
    }
    return profile;
  };

  for (const item of items) {
    const itemTime = timeFor(item.publishedAt);
    const itemProfile = profileFor(item.title);
    let match = null;

    for (let i = Math.max(0, clusters.length - 110); i < clusters.length; i++) {
      const cluster = clusters[i];
      const clusterTime = timeFor(cluster.latestReportAt || cluster.publishedAt);
      const timeDeltaMs = Math.abs(itemTime - clusterTime);
      if (timeDeltaMs > 8 * 60 * 60 * 1000) continue;
      const directMatch = sameEventProfiles(itemProfile, profileFor(cluster.title), timeDeltaMs);
      const relatedMatch = !directMatch && (cluster.related || []).some((report) => {
        if (!report?.title) return false;
        const reportTime = timeFor(report.publishedAt || 0);
        const reportDeltaMs = Number.isFinite(reportTime) && Number.isFinite(itemTime) ? Math.abs(itemTime - reportTime) : timeDeltaMs;
        return reportDeltaMs <= 180 * 60 * 1000 && sameEventProfiles(itemProfile, profileFor(report.title), reportDeltaMs);
      });
      if (directMatch || relatedMatch) {
        match = cluster;
        break;
      }
    }

    const relatedEntry = {
      sourceId: item.sourceId,
      publisher: item.publisher,
      sourceName: item.sourceName,
      sourceKind: item.sourceKind,
      verified: item.verified,
      official: item.official,
      independent: item.independent,
      url: item.url,
      publishedAt: item.publishedAt,
      imageUrl: item.imageUrl || null,
      imageCredit: item.imageCredit || "",
      imageCreator: item.imageCreator || "",
      ...imageRightsSnapshot(item),
      title: item.title || "",
      preview: item.preview || "",
      category: item.category || null
    };

    if (!match) {
      clusters.push({
        ...item,
        reportCount: 1,
        firstReportAt: item.publishedAt,
        latestReportAt: item.publishedAt,
        related: [relatedEntry],
        updates: [relatedEntry]
      });
      continue;
    }

    match.updates = Array.isArray(match.updates) ? match.updates : [...(match.related || [])];
    if (!match.updates.some((update) => update.url === relatedEntry.url && update.publishedAt === relatedEntry.publishedAt)) {
      match.updates.push(relatedEntry);
      match.updates.sort((a,b) => timeFor(a.publishedAt || 0) - timeFor(b.publishedAt || 0));
      if (match.updates.length > 24) match.updates = match.updates.slice(-24);
    }

    const existing = match.related.find((related) => related.publisher === item.publisher);
    if (!existing) {
      match.related.push(relatedEntry);
    } else if (itemTime > timeFor(existing.publishedAt || 0)) {
      Object.assign(existing, relatedEntry);
    }

    match.reportCount = match.related.length;
    if (!match.imageUrl && item.imageUrl) {
      match.imageUrl = item.imageUrl;
      match.imageCredit = item.imageCredit || "";
      match.imageCreator = item.imageCreator || item.imageCredit || "";
      applyImageRights(match,item);
    }
    if (itemTime > timeFor(match.latestReportAt || 0)) match.latestReportAt = item.publishedAt;
    if (itemTime < timeFor(match.firstReportAt || item.publishedAt)) match.firstReportAt = item.publishedAt;

    // A mixed cluster must stay clickable. A news-site article always represents the
    // cluster when one exists; official/verified priority is applied within the same kind.
    const representativeScore = Number(match.sourceKind === "site") * 100 + Number(match.official) * 20 + Number(match.verified) * 5;
    const candidateScore = Number(item.sourceKind === "site") * 100 + Number(item.official) * 20 + Number(item.verified) * 5;
    if (candidateScore > representativeScore || (candidateScore === representativeScore && itemTime > timeFor(match.publishedAt))) {
      const related = match.related;
      const updates = match.updates;
      const reportCount = match.reportCount;
      const latestReportAt = match.latestReportAt;
      const firstReportAt = match.firstReportAt;
      const existingImageUrl = match.imageUrl || null;
      const clusterImage = existingImageUrl || item.imageUrl || null;
      const clusterImageCredit = existingImageUrl ? (match.imageCredit || "") : (item.imageCredit || "");
      const clusterImageCreator = existingImageUrl ? (match.imageCreator || match.imageCredit || "") : (item.imageCreator || item.imageCredit || "");
      const clusterImageRights = imageRightsSnapshot(existingImageUrl ? match : item);
      Object.assign(match, item, {
        related, updates, reportCount, latestReportAt, firstReportAt, imageUrl: clusterImage,
        imageCredit: clusterImageCredit, imageCreator: clusterImageCreator
      });
      applyImageRights(match,clusterImageRights);
    }
  }

  return clusters.sort((a, b) => timeFor(b.latestReportAt || b.publishedAt) - timeFor(a.latestReportAt || a.publishedAt));
}

const EVENT_PREFIXABLE_STEMS = new Set([
  "איראן","כווית","בחריין","קטאר","ירדן","עיראק","סעודיה","תימן","ארהב","ישראל","טהרן","ביירות","דמשק","לבנון","סוריה",
  "תקיפה","מתקפה","פגיעה","פיצוץ","ירי","שיגור","מטח","טיל","רקטה","כטבמ","רחפן","יירוט","אזעקה","התרעה","בסיס"
]);
const EVENT_TOKEN_ALIASES = Object.freeze({
  "איראני":"איראן", "איראנית":"איראן", "איראנים":"איראן", "איראניות":"איראן",
  "iran":"איראן", "iranian":"איראן", "iranians":"איראן",
  "כוויתי":"כווית", "כוויתית":"כווית", "כוויתים":"כווית", "kuwait":"כווית", "kuwaiti":"כווית",
  "אמריקני":"ארהב", "אמריקנית":"ארהב", "אמריקאים":"ארהב", "american":"ארהב", "americans":"ארהב",
  "כטבמים":"כטבמ", "כטבם":"כטבמ", "מלטים":"כטבמ", "drone":"כטבמ", "drones":"כטבמ",
  "טילים":"טיל", "missile":"טיל", "missiles":"טיל", "רקטות":"רקטה", "rocket":"רקטה", "rockets":"רקטה",
  "תקיפות":"תקיפה", "התקפות":"תקיפה", "מתקפה":"תקיפה", "מתקפת":"תקיפה", "attack":"תקיפה", "attacks":"תקיפה", "attacked":"תקיפה", "strike":"תקיפה", "strikes":"תקיפה",
  "שיגורים":"שיגור", "launch":"שיגור", "launches":"שיגור", "launched":"שיגור",
  "פיצוצים":"פיצוץ", "explosion":"פיצוץ", "explosions":"פיצוץ", "blast":"פיצוץ", "blasts":"פיצוץ",
  "יורטו":"יירוט", "מיירטים":"יירוט", "יירוטים":"יירוט", "intercepted":"יירוט", "intercepts":"יירוט", "interception":"יירוט"
});
const EVENT_ENTITY_TOKENS = new Set(["איראן","כווית","בחריין","קטאר","ירדן","עיראק","סעודיה","תימן","ארהב","ישראל","טהרן","ביירות","דמשק","לבנון","סוריה"]);
const EVENT_ACTION_FAMILIES = new Map([
  ["attack", new Set(["תקיפה","תקף","תקפה","פגיעה","פגע","פיצוץ","ירי","שיגור","שיגרה","שיגר","מטח"])],
  ["missile", new Set(["טיל","רקטה","כטבמ","רחפן","מלט"])],
  ["intercept", new Set(["יירוט","יירט","הגנה","אזעקה","התרעה","התרעות"])],
  ["base", new Set(["בסיס","צבאי","כוחות","ארהב"])]
]);
const EVENT_SPECIFIC_TARGETS = new Set(["כווית","בחריין","קטאר","ירדן","עיראק","סעודיה","תימן","טהרן","ביירות","דמשק"]);
const EVENT_ENTITY_BITS = new Map([...EVENT_ENTITY_TOKENS].map((token, index) => [token, 1 << index]));
const EVENT_ACTION_BITS = new Map([...EVENT_ACTION_FAMILIES.keys()].map((family, index) => [family, 1 << index]));
const EVENT_ACTION_TOKEN_BITS = (() => {
  const map = new Map();
  for (const [family, words] of EVENT_ACTION_FAMILIES) {
    const bit = EVENT_ACTION_BITS.get(family) || 0;
    for (const word of words) map.set(word, (map.get(word) || 0) | bit);
  }
  return map;
})();
const EVENT_SPECIFIC_TARGET_MASK = [...EVENT_SPECIFIC_TARGETS].reduce((mask, token) => mask | (EVENT_ENTITY_BITS.get(token) || 0), 0);

function bitCount32(value) {
  let v = value >>> 0;
  v -= (v >>> 1) & 0x55555555;
  v = (v & 0x33333333) + ((v >>> 2) & 0x33333333);
  return (((v + (v >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24;
}

function eventEntitiesFromTokens(tokens) {
  return new Set([...tokens].filter((t) => EVENT_ENTITY_TOKENS.has(t)));
}

function eventActionsFromTokens(tokens) {
  const out = new Set();
  for (const [family, words] of EVENT_ACTION_FAMILIES) if ([...tokens].some((t) => words.has(t))) out.add(family);
  return out;
}

function eventProfile(value) {
  const tokens = titleTokens(value);
  let entityMask = 0;
  let actionMask = 0;
  for (const token of tokens) {
    entityMask |= EVENT_ENTITY_BITS.get(token) || 0;
    actionMask |= EVENT_ACTION_TOKEN_BITS.get(token) || 0;
  }
  return { tokens, numericTokens: null, entityMask, actionMask };
}

function sameEventProfiles(profileA, profileB, timeDeltaMs = Infinity) {
  const A = profileA.tokens;
  const B = profileB.tokens;
  if (!A.size || !B.size) return false;
  // V249: two reports that explicitly name different specific regional targets
  // are separate developments even when the action vocabulary is otherwise
  // nearly identical. This is invocation-local math only and adds no I/O.
  const specificA = profileA.entityMask & EVENT_SPECIFIC_TARGET_MASK;
  const specificB = profileB.entityMask & EVENT_SPECIFIC_TARGET_MASK;
  if (specificA && specificB && (specificA & specificB) === 0) return false;
  let intersection = 0;
  if (profileA.numericTokens && profileB.numericTokens) {
    const a = profileA.numericTokens;
    const b = profileB.numericTokens;
    let i = 0, j = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { intersection++; i++; j++; }
      else if (a[i] < b[j]) i++;
      else j++;
    }
  } else {
    for (const token of A) if (B.has(token)) intersection++;
  }
  const union = A.size + B.size - intersection;
  const jaccard = union ? intersection / union : 0;
  const containment = intersection / Math.max(1, Math.min(A.size, B.size));
  if (jaccard >= 0.50 || (intersection >= 3 && containment >= 0.46) || (intersection >= 4 && containment >= 0.40)) return true;
  if (timeDeltaMs <= 180 * 60 * 1000) {
    const sharedEntityMask = profileA.entityMask & profileB.entityMask;
    const sharedActionMask = profileA.actionMask & profileB.actionMask;
    const sharedEntities = bitCount32(sharedEntityMask);
    const sharedActions = bitCount32(sharedActionMask);
    if (sharedEntities >= 2 && sharedActions >= 1) return true;
    if (sharedEntities >= 1 && sharedActions >= 2 && intersection >= 2) return true;
    if (timeDeltaMs <= 150 * 60 * 1000 && sharedEntities >= 1 && sharedActions >= 1) {
      if ((sharedEntityMask & EVENT_SPECIFIC_TARGET_MASK) !== 0) return true;
    }
  }
  return false;
}

function sameEvent(a, b, timeDeltaMs = Infinity) {
  return sameEventProfiles(eventProfile(a), eventProfile(b), timeDeltaMs);
}

function canonicalEventToken(word) {
  let w = String(word || "").toLowerCase();
  // Strip a Hebrew one-letter prefix only when the remaining word is a known
  // event/location stem. The old generic rule broke words such as "כווית"
  // itself by turning it into "ווית".
  if (w.length >= 4 && /^[ובלכמהש]/.test(w)) {
    const candidate = w.slice(1);
    if (EVENT_PREFIXABLE_STEMS.has(candidate)) w = candidate;
  }
  return EVENT_TOKEN_ALIASES[w] || w;
}

function eventEntities(value) {
  return eventEntitiesFromTokens(titleTokens(value));
}

function eventActions(value) {
  return eventActionsFromTokens(titleTokens(value));
}

function titleSimilarity(a, b) {
  const A = titleTokens(a);
  const B = titleTokens(b);
  if (!A.size || !B.size) return 0;
  let intersection = 0;
  for (const token of A) if (B.has(token)) intersection++;
  const union = A.size + B.size - intersection;
  return union ? intersection / union : 0;
}

function titleTokens(value) {
  return new Set(
    normalizeHebrew(value)
      .split(/\s+/)
      .map(canonicalEventToken)
      .filter((word) => word.length >= 2 && !STOP_WORDS.has(word))
      .slice(0, 28)
  );
}

function normalizeHebrew(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[״”“'’`]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function dedupeSameSource(items) {
  const seen = new Set();
  const out = [];
  for (const item of items) {
    const key = `${item.publisher}|${normalizeHebrew(item.title).slice(0, 120)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}

function firstTag(block, tags) {
  for (const tag of tags) {
    const escaped = tag.replace(":", "\\:");
    const re = new RegExp(`<${escaped}\\b[^>]*>([\\s\\S]*?)<\\/${escaped}>`, "i");
    const match = block.match(re);
    if (match) return unwrapCdata(match[1]);
  }
  return "";
}

function unwrapCdata(value) {
  return String(value || "").replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/i, "$1");
}


function normalizePhotoCreditText(value) {
  return cleanText(String(value || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'"))
    .replace(/^(?:צילום(?:\s+ו?עריכה)?|צלם|קרדיט(?:\s+תמונה)?|photo(?:graphy)?(?:\s+by)?|photographer|image\s+credit|credit)\s*[:\-–—]?\s*/i, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 180);
}

function photoCreditIsAgency(value) {
  const text = normalizePhotoCreditText(value);
  return /^(?:מערכת|יחצ|יח"צ|יח״צ|ארכיון|shutterstock|istock|getty(?: images)?|reuters|ap|afp|epa)(?:\b|$)/i.test(text);
}

function formatPhotoSourceCredit(value, sourceName = "") {
  const credit = normalizePhotoCreditText(value);
  const source = cleanText(sourceName || "");
  if (!credit) return source ? `מקור תמונה: ${source}` : "";
  const prefix = photoCreditIsAgency(credit) ? "קרדיט תמונה" : "צילום";
  return `${prefix}: ${credit}${source ? ` · מקור: ${source}` : ""}`;
}

function photoCreditLooksUseful(value) {
  const text = normalizePhotoCreditText(value);
  if (!text || text.length < 2 || text.length > 180) return false;
  if (/^(צילום|צלם|קרדיט|photo|credit)\s*:?\s*$/i.test(text)) return false;
  if (/^(מערכת|יחצ|יח"צ|יח״צ|ארכיון|שאטרסטוק|shutterstock|istock|getty images?)$/i.test(text)) return true;
  return /[\p{L}]/u.test(text);
}

function parsePhotoCreditJsonLd(html) {
  const parsedScripts = [];
  const scripts = String(html || "").matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi);
  for (const match of scripts) {
    try { parsedScripts.push(JSON.parse(match[1].trim())); } catch {}
  }
  return parsedScripts;
}

function extractPhotoCreditFromJsonLdParsed(parsedScripts, targetImageUrl = "") {
  const target = String(targetImageUrl || "").split("?")[0];

  const scan = (node) => {
    if (!node) return "";
    if (Array.isArray(node)) {
      for (const child of node) {
        const found = scan(child);
        if (found) return found;
      }
      return "";
    }
    if (typeof node !== "object") return "";

    const type = String(node["@type"] || "").toLowerCase();
    const imageObj = node.image || node.thumbnailUrl || node.associatedMedia || null;

    const imageMatches = (() => {
      if (!target) return true;
      const urls = [];
      const collect = (v) => {
        if (!v) return;
        if (typeof v === "string") urls.push(v);
        else if (Array.isArray(v)) v.forEach(collect);
        else if (typeof v === "object") {
          collect(v.url); collect(v.contentUrl); collect(v.thumbnailUrl);
        }
      };
      collect(imageObj);
      return urls.some((u) => String(u).split("?")[0] === target);
    })();
    const imageObjectMatches = (() => {
      if (!type.includes("imageobject")) return false;
      if (!target) return true;
      const urls = [node.url, node.contentUrl, node.thumbnailUrl, node["@id"]]
        .flatMap((v) => Array.isArray(v) ? v : [v])
        .filter(Boolean)
        .map((u) => String(typeof u === "object" ? (u.url || u.contentUrl || u["@id"] || "") : u).split("?")[0]);
      return urls.includes(target);
    })();

    if (imageMatches || imageObjectMatches) {
      // Do not use an Article's author as a photo credit: that is normally the
      // journalist, not the photographer. Creator/author are accepted only on
      // an explicit ImageObject.
      const imageObject = type.includes("imageobject");
      const candidates = [
        node.creditText,
        ...(imageObject ? [node.creator?.name, node.creator, node.author?.name, node.author] : []),
        node.copyrightHolder?.name,
        node.copyrightHolder
      ];
      for (const candidate of candidates) {
        const text = normalizePhotoCreditText(candidate?.name || candidate);
        if (photoCreditLooksUseful(text)) return text;
      }

      const imageCandidates = Array.isArray(imageObj) ? imageObj : [imageObj];
      for (const img of imageCandidates) {
        if (!img || typeof img !== "object") continue;
        const candidates2 = [
          img.creditText,
          img.creator?.name,
          img.creator,
          img.author?.name,
          img.author,
          img.copyrightHolder?.name,
          img.copyrightHolder
        ];
        for (const candidate of candidates2) {
          const text = normalizePhotoCreditText(candidate?.name || candidate);
          if (photoCreditLooksUseful(text)) return text;
        }
      }
    }

    for (const value of Object.values(node)) {
      if (value && typeof value === "object") {
        const found = scan(value);
        if (found) return found;
      }
    }
    return "";
  };

  for (const parsed of parsedScripts || []) {
    const found = scan(parsed);
    if (found) return found;
  }
  return "";
}

function extractPhotoCreditFromJsonLd(html, targetImageUrl = "") {
  return extractPhotoCreditFromJsonLdParsed(parsePhotoCreditJsonLd(html), targetImageUrl);
}

function extractPhotoCreditFromMeta(html) {
  const source = String(html || "");
  const metaPatterns = [
    /<meta[^>]+(?:name|property)=["'](?:credit|photo:credit|image:credit|og:image:credit|twitter:image:credit|photographer|photo:creator|image:creator)["'][^>]+content=["']([^"']+)["'][^>]*>/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]+(?:name|property)=["'](?:credit|photo:credit|image:credit|og:image:credit|twitter:image:credit|photographer|photo:creator|image:creator)["'][^>]*>/i
  ];
  for (const rx of metaPatterns) {
    const m = source.match(rx);
    const text = normalizePhotoCreditText(m?.[1] || "");
    if (photoCreditLooksUseful(text)) return text;
  }
  return "";
}

function extractPhotoCreditFromImageMarkup(html, targetImageUrl = "") {
  const source = String(html || "");
  const target = String(targetImageUrl || "").replace(/&amp;/g, "&");
  let filename = "";
  try { filename = new URL(target).pathname.split("/").pop() || ""; } catch {}
  const needles = [target, filename].filter((v) => v && v.length >= 6);
  for (const needle of needles) {
    const idx = source.indexOf(needle);
    if (idx < 0) continue;
    const before = source.lastIndexOf("<img", idx);
    const after = source.indexOf(">", idx);
    if (before >= 0 && after > idx && after - before < 5000) {
      const tag = source.slice(before, after + 1);
      const attrPatterns = [
        { rx: /(?:data-credit|data-photo-credit|data-photographer|data-image-credit|photographer|credit)=["']([^"']+)["']/i, explicitOnly: false },
        { rx: /(?:data-caption|figcaption)=["']([^"']+)["']/i, explicitOnly: true }
      ];
      for (const { rx, explicitOnly } of attrPatterns) {
        const raw = tag.match(rx)?.[1] || "";
        const explicitMatch = raw.match(/(?:צילום|צלם|קרדיט(?:\s+תמונה)?|photo(?:graphy)?(?:\s+by)?|photographer|image\s+credit|credit)\s*[:\-–—]?\s*(.{2,140})/i);
        if (explicitOnly && !explicitMatch) continue;
        const credit = normalizePhotoCreditText(explicitMatch?.[1] || raw);
        if (photoCreditLooksUseful(credit)) return credit;
      }
    }
    const figureStart = source.lastIndexOf("<figure", idx);
    const figureEnd = source.indexOf("</figure>", idx);
    if (figureStart >= 0 && figureEnd > idx && figureEnd - figureStart < 12000) {
      const figure = source.slice(figureStart, figureEnd + 9);
      const caption = figure.match(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/i)?.[1] || "";
      const captionText = cleanText(caption);
      const m = captionText.match(/(?:צילום|צלם|קרדיט(?:\s+תמונה)?|photo(?:graphy)?(?:\s+by)?|photographer|image\s+credit|credit)\s*[:\-–—]?\s*(.{2,140})/i);
      const credit = normalizePhotoCreditText(m?.[1] || "");
      if (photoCreditLooksUseful(credit)) return credit;
    }
  }
  return "";
}

function extractPhotoCreditNearImage(html, targetImageUrl = "") {
  const source = String(html || "");
  const decodedTarget = String(targetImageUrl || "").replace(/&amp;/g, "&");
  const filename = (() => {
    try { return new URL(decodedTarget).pathname.split("/").pop() || ""; } catch { return ""; }
  })();

  const needles = [decodedTarget, filename].filter((v) => v && v.length >= 6);
  for (const needle of needles) {
    const idx = source.indexOf(needle);
    if (idx < 0) continue;
    const windowText = source.slice(Math.max(0, idx - 1200), Math.min(source.length, idx + 2200));
    const textOnly = normalizePhotoCreditText(windowText);
    const patterns = [
      /צילום(?:\s+ו?עריכה)?\s*[:\-–—]\s*([^|•<>]{2,120})/i,
      /צלם\s*[:\-–—]\s*([^|•<>]{2,120})/i,
      /קרדיט(?:\s+תמונה)?\s*[:\-–—]\s*([^|•<>]{2,120})/i,
      /Photo(?:graphy)?\s+by\s+([^|•<>]{2,120})/i,
      /Photo(?:graphy)?\s*[:\-–—]\s*([^|•<>]{2,120})/i,
      /Photographer\s*[:\-–—]\s*([^|•<>]{2,120})/i,
      /Image\s+credit\s*[:\-–—]\s*([^|•<>]{2,120})/i,
      /Credit\s*[:\-–—]\s*([^|•<>]{2,120})/i
    ];
    for (const rx of patterns) {
      const m = textOnly.match(rx);
      const credit = normalizePhotoCreditText(m?.[1] || "");
      if (photoCreditLooksUseful(credit)) return credit;
    }
  }
  return "";
}

function preparePhotoCreditContext(html) {
  const source = String(html || "");
  return { source, jsonLd: parsePhotoCreditJsonLd(source), metaCredit: undefined };
}

function extractPhotoCreditPrepared(context, targetImageUrl = "") {
  const source = String(context?.source || "");
  const jsonLdCredit = extractPhotoCreditFromJsonLdParsed(context?.jsonLd || [], targetImageUrl);
  if (jsonLdCredit) return jsonLdCredit;
  const markupCredit = extractPhotoCreditFromImageMarkup(source, targetImageUrl);
  if (markupCredit) return markupCredit;
  const nearCredit = extractPhotoCreditNearImage(source, targetImageUrl);
  if (nearCredit) return nearCredit;
  if (context && context.metaCredit === undefined) context.metaCredit = extractPhotoCreditFromMeta(source);
  return String(context?.metaCredit || "");
}

function extractPhotoCredit(html, targetImageUrl = "") {
  return (
    extractPhotoCreditFromJsonLd(html, targetImageUrl) ||
    extractPhotoCreditFromImageMarkup(html, targetImageUrl) ||
    extractPhotoCreditNearImage(html, targetImageUrl) ||
    extractPhotoCreditFromMeta(html) ||
    ""
  );
}

function cleanText(value) {
  const decoded = decodeEntities(decodeEntities(unwrapCdata(value || "")));
  return normalizeSpace(stripMarkupArtifacts(stripHtml(decoded)));
}

// URLs must never pass through prose cleanup. The legacy permissive markup
// cleanup could remove the letter "p" from https:// and corrupt article links.
function cleanUrlValue(value) {
  return decodeEntities(decodeEntities(unwrapCdata(value || "")))
    .replace(/<[^>]+>/g, " ")
    .trim()
    .replace(/^[\s"']+|[\s"']+$/g, "");
}

function stripMarkupArtifacts(value) {
  return String(value || "")
    .replace(/\bimg\s+[^<>]{0,700}?(?:\/?>|(?=\s{2,}|$))/gi, " ")
    .replace(/\b(?:height|width|align|src|class|style|alt|loading)\s*=\s*(?:["'][^"']*["']|[^\s>]+)/gi, " ")
    // Require actual/encoded angle brackets so ordinary words such as https,
    // Trump or breaking are never mistaken for HTML tags.
    .replace(/(?:<|&lt;)\s*\/?\s*br\s*\/?\s*(?:>|&gt;)/gi, " ")
    .replace(/(?:<|&lt;)\s*\/?\s*(?:p|div|span)\b[^>]*?(?:>|&gt;)/gi, " ");
}

function stripHtml(value) {
  return String(value || "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/?p\b[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, " ");
}

function decodeEntities(value) {
  const entities = {
    amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", hellip: "…", laquo: "«", raquo: "»"
  };
  const decodePass = (input) => String(input || "").replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, code) => {
    if (code[0] === "#") {
      const hex = code[1]?.toLowerCase() === "x";
      const n = parseInt(code.slice(hex ? 2 : 1), hex ? 16 : 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : match;
    }
    return entities[code.toLowerCase()] ?? match;
  });

  // A few publishers double-encode punctuation (for example &amp;#8226;).
  // Two passes clean it without fetching or parsing the article page itself.
  return decodePass(decodePass(value));
}

function normalizeSpace(value) {
  return String(value || "").replace(/\s+/g, " ").trim();
}

function trimPreview(value, max = 220) {
  const text = normalizeSpace(value);
  return text.length > max ? `${text.slice(0, max - 1).trim()}…` : text;
}

function cleanTelegramText(text) {
  return normalizeSpace(String(text || "")
    .replace(/https?:\/\/\S+/gi, " ")
    .replace(/(?:www\.)\S+/gi, " ")
    .replace(/[<>]{2,}/g, " ")
    .replace(/\s*[|•]\s*להצטרפות.*$/i, " ")
    .replace(/\s+/g, " "));
}

function telegramTitle(text) {
  const clean = cleanTelegramText(text);
  const first = clean.split(/(?<=[.!?…])\s+/)[0] || clean;
  return first.length > 150 ? `${first.slice(0, 149).trim()}…` : first;
}

function safeIso(value) {
  if (!value) return null;
  const timestamp = Date.parse(String(value).trim());
  return Number.isFinite(timestamp) ? new Date(timestamp).toISOString() : null;
}

function absoluteUrl(value, base) {
  if (!value) return null;
  try {
    const url = new URL(String(value).trim(), base);
    if (!/^https?:$/.test(url.protocol)) return null;
    return url.toString();
  } catch {
    return null;
  }
}

function stableId(value) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

function json(data, status = 200, extraHeaders = {}) {
  return cors(new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders
    }
  }));
}

function jsonText(serializedJson, status = 200, extraHeaders = {}) {
  return cors(new Response(String(serializedJson || ""), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders
    }
  }));
}

function cors(response) {
  const headers = new Headers(response.headers);
  headers.set("Access-Control-Allow-Origin", "*");
  headers.set("Access-Control-Allow-Methods", "GET, OPTIONS");
  headers.set("Access-Control-Allow-Headers", "Content-Type");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}


/* =========================================================
   V146 — KOTERET PLUS ESCALATION INDEX
   Calibrated multi-signal OSINT situational-awareness index.
   The score is 0–100 intensity, NOT a probability of war.
   ========================================================= */
const ESCALATION_MODEL_VERSION = "253.0";
const ESCALATION_WEIGHTS = Object.freeze({news:16,intlnews:4,official:14,aviation:16,military:1,notam:6,airrisk:8,oil:8,us:10,maritime:9,nuclear:3,market:3,diplomatic:2});
const ESCALATION_DOMAIN_WEIGHTS = Object.freeze({news:18,official:18,air:16,posture:14,maritime:16,market:8,nuclear:6,military:4});
const ESCALATION_LABELS = Object.freeze({news:"מודיעין חדשותי",intlnews:"הצלבת חדשות בינלאומית",official:"פיקוד העורף + רשמי",aviation:"תעופה אזרחית מעל איראן",military:"נוכחות צבאית גלויה",notam:"NOTAM ישראל ומרחב אווירי",airrisk:"אזהרות תעופה אזוריות",oil:"Brent",us:"עמדת ארה״ב",maritime:"הורמוז והמפרץ",nuclear:"איראן והגרעין",market:"שוק חיזוי",diplomatic:"אזהרות בינלאומיות"});
const ESCALATION_SOURCE_URLS = Object.freeze({
  news:"/", intlnews:"https://feeds.bbci.co.uk/news/topics/cjnwl8q4ggwt/rss.xml", official:"https://www.oref.org.il/", aviation:"https://www.adsb.lol/", military:"https://www.adsb.lol/",
  notam:"https://ext.iaa.gov.il/aeroinfo/AeroInfo.aspx?msgType=Notam",
  airrisk:"https://www.easa.europa.eu/en/domains/air-operations/czibs",
  oil:"https://fred.stlouisfed.org/series/DCOILBRENTEU",
  us:"https://www.centcom.mil/MEDIA/PUBLIC-RELEASES/",
  maritime:"https://www.ukmto.org/recent-incidents",
  nuclear:"https://www-news.iaea.org/EventList.aspx",
  market:"https://polymarket.com/",
  diplomatic:"https://www.gov.uk/foreign-travel-advice/israel"
});
const ESCALATION_EXTERNAL_TTL_MS = 15*60*1000;
const ESCALATION_PUBLIC_REFRESH_MS = 55*1000;
const ESCALATION_LOCK_MS = 40*1000;
const ESCALATION_SHARDS = ["sites-1","sites-2","sites-3","telegram-1","telegram-2","telegram-3"];
const ESCALATION_REGION_RX = /(?:ישראל|ישראלי|צה["״']?ל|איראן|איראני|טהרן|משמרות המהפכה|גרעין|כור גרעיני|הורמוז|המפרץ|כווית|בחריין|קטאר|איחוד האמירויות|אבו דאבי|דובאי|עומאן|סעודיה|עיראק|ירדן|לבנון|חיזבאללה|סוריה|דמשק|תימן|חות['’״]?ים|ארה["״']?ב|וושינגטון|CENTCOM|Israel|Israeli|IDF|iran|iranian|tehran|irgc|nuclear|hormuz|gulf|uae|united arab emirates|oman|saudi|iraq|jordan|lebanon|hezbollah|syria|yemen|houthi|centcom|united states|u\.s\.)/i;
const ESCALATION_CORE_RX = /(?:איראן|איראני|טהרן|משמרות המהפכה|נתנז|פורדו|בושהר|הורמוז|המפרץ הפרסי|מפרץ עומאן|Iran|Iranian|Tehran|IRGC|Natanz|Fordow|Bushehr|Hormuz|Persian Gulf|Gulf of Oman)/i;
const ESCALATION_HARD_RX = /(?:תקיפ|מתקפה|הפצצ|שיגור|טיל|טילים|רקט|כטב|כטב.?ם|רחפ|יירוט|אזעק|התרע|כוננות|פינוי|אולטימטום|תגובה צבאית|פעולה צבאית|היערכות|גיוס|מלחמה|מצור|סגר ימי|חסימה ימית|strike|attack|bomb|missile|rocket|drone|intercept|alert|evacuat|ultimatum|retaliat|military action|deploy|readiness|imminent|\bwar\b|blockade|mobiliz|carrier strike|bomber|airspace.{0,40}(?:closed|closure)|ordered departure)/i;
const ESCALATION_SOFT_RX = /(?:איום|מתיחות|אזהר|לחץ|סנקציות|threat|tension|warning|pressure|sanction|heightened|concern)/i;
const ESCALATION_DEESC_RX = /(?:הפסקת אש|רגיעה|הרגעה|הסכם|שיחות|מו["״']?מ|משא ומתן|דיפלומט|עסקה|הבנות|ceasefire|de-?escalat|talks|negotiat|agreement|deal|diplomac|truce)/i;
const ESCALATION_NEWS_BOILERPLATE_RX = /(?:war of words|מלחמת מילים|anniversary|live updates?|live blog|explainer|what we know)/i;
function escClamp(value,min=0,max=100){const n=Number(value);return Number.isFinite(n)?Math.max(min,Math.min(max,n)):min;}
function escMedian(values){const a=values.map(Number).filter(Number.isFinite).sort((x,y)=>x-y);if(!a.length)return null;const m=Math.floor(a.length/2);return a.length%2?a[m]:(a[m-1]+a[m])/2;}
function escQuantile(values,q=.5){const a=values.map(Number).filter(Number.isFinite).sort((x,y)=>x-y);if(!a.length)return null;const pos=(a.length-1)*Math.max(0,Math.min(1,Number(q)||0)),lo=Math.floor(pos),hi=Math.ceil(pos);return lo===hi?a[lo]:a[lo]+(a[hi]-a[lo])*(pos-lo);}
function escSignal(key,score,available,reason,extra={}){return {key,label:ESCALATION_LABELS[key]||key,weight:ESCALATION_WEIGHTS[key]||0,score:escClamp(score),available:available!==false,reason:String(reason||""),source:extra.source||"",sourceUrl:extra.sourceUrl||ESCALATION_SOURCE_URLS[key]||"/",checkedAt:extra.checkedAt||new Date().toISOString(),freshness:extra.freshness||"עדכני",...extra};}
function escLevel(score){score=Number(score)||0;if(score<30)return {label:"שגרה",key:"routine"};if(score<50)return {label:"מתיחות מוגברת",key:"elevated"};if(score<70)return {label:"מתיחות גבוהה",key:"high"};if(score<85)return {label:"הסלמה משמעותית",key:"significant"};return {label:"מצב חריג",key:"exceptional"};}
async function escFetch(url,{timeout=6500,type="text",headers={},cf}={}){
  const controller=new AbortController();const timer=setTimeout(()=>controller.abort("timeout"),timeout);
  try{const response=await fetch(url,{signal:controller.signal,redirect:"follow",headers:{"Accept-Language":"he,en-US;q=.8,en;q=.6","User-Agent":"Mozilla/5.0 (compatible; KoteretPlus-Escalation/165.0; +https://koteretplus.com/escalation)",...headers},...(cf?{cf}: {}) });if(!response.ok)throw new Error(`HTTP ${response.status}`);return type==="json"?await response.json():await response.text();}finally{clearTimeout(timer);}
}
async function readEscalationNewsCache(request){
  const cache=caches.default,items=[],sources=[];let freshest=0;
  for(const shard of ESCALATION_SHARDS){
    const hit=await cache.match(internalNewsCacheKey(shard,false));if(!hit)continue;
    try{const p=await hit.json();const g=Date.parse(p?.generatedAt||0);if(Number.isFinite(g)&&Date.now()-g>2*60*60*1000)continue;freshest=Math.max(freshest,g||0);if(Array.isArray(p?.items))items.push(...p.items);if(Array.isArray(p?.sources))sources.push(...p.sources);}catch{}
  }
  const rows=[];const seen=new Set();
  for(const item of items){
    const base={...item,related:undefined};const all=[base,...(Array.isArray(item?.related)?item.related:[])];
    for(const r of all){const key=String(r?.url||r?.id||`${r?.sourceId}|${r?.title}|${r?.publishedAt}`);if(!key||seen.has(key))continue;seen.add(key);rows.push(r);}
  }
  return {rows,sources,freshestAt:freshest?new Date(freshest).toISOString():null};
}
function escNewsSourceTrust(row){
  const src=SOURCES.find(s=>s.id===row?.sourceId);if(src?.official)return 1.25;if(src?.verified)return 1;return .58;
}
// Qualify action words before counting distinct publishers. A denial is
// neutral evidence. A broken ceasefire is not a report of de-escalation.
const ESC_DENIAL=/(?:מכחיש|הכחיש|הכחשה|דיווח שקרי|דיווחים כוזבים|אין (?:כל )?(?:אישור|עדות|ראיה|אינדיקציה)|לא (?:היה|היו|אירע|בוצע|בוצעו|שיגר|תקפ|זוה|נור|נרשמ|התרחש|שוגר)|ללא (?:תקיפ|שיגור|נפגעו מתקני)|\b(?:denies|deny|denied|refutes?|false reports?|unconfirmed|did not|no (?:evidence|reports?|signs?|attack|strike|missile|damage|airspace closure))\b)/i;
const ESC_BROKEN=/(?:הפרה? (?:של |את )?(?:ההסכם|הפסקת|הסכם)|הופר[ה]?|קרס[ה]?|ביטלה?|סיום|בוטל[ה]?|נכשל[ו]?|\b(?:violat\w*|broken|broke|collaps\w*|breach\w*|failed|ended)\b)/i;
function escHard(text){
  if(!ESCALATION_HARD_RX.test(text))return false;
  if(!ESC_DENIAL.test(text))return true;
  return text.split(/[.!?;]|(?:אבל|אולם|עם זאת|אך |\bbut\b)/i).some(part=>ESCALATION_HARD_RX.test(part)&&!ESC_DENIAL.test(part));
}
function escEasing(text){
  return ESCALATION_DEESC_RX.test(text)&&!ESC_BROKEN.test(text)&&!ESC_DENIAL.test(text);
}
function scoreKoteretNews(cacheData){
  const now=Date.now(),windowMs=12*3600000,contextMs=48*3600000,twoHours=2*3600000;
  const allRows=(cacheData?.rows||[]).filter(r=>{const t=Date.parse(r?.publishedAt||0);return Number.isFinite(t)&&now-t>=-600000&&now-t<=contextMs;});
  if(!allRows.length)return escSignal("news",0,false,"אין דיווחים עדכניים במטמון לבדיקה.",{freshness:"לא זמין"});
  const rows=allRows.filter(r=>now-Date.parse(r?.publishedAt||0)<=windowMs);
  // V194: immediate news momentum is measured over 12h, while a separate 48h
  // conflict-context memory prevents a sustained verified crisis from becoming
  // "normal" merely because the most recent few hours were quieter.
  const relevant=rows.filter(r=>ESCALATION_CORE_RX.test(`${r?.title||""} ${r?.summary||r?.description||""}`));
  const contextRelevant=allRows.filter(r=>ESCALATION_CORE_RX.test(`${r?.title||""} ${r?.summary||r?.description||""}`));
  let weightedAlerts=0,weightedDenom=0,weightedDeesc=0,currentWeight=0,olderWeight=0;const hardPublishers=new Set(),trustedHard=new Set();
  for(const r of relevant){
    const text=`${r?.title||""} ${r?.summary||r?.description||""}`,title=String(r?.title||"");
    const age=Math.max(0,now-Date.parse(r?.publishedAt||now)),decay=Math.pow(.5,age/(6*3600000)),trust=escNewsSourceTrust(r),base=trust*decay;
    const hard=escHard(text),soft=ESCALATION_SOFT_RX.test(text),deesc=escEasing(text),boiler=ESCALATION_NEWS_BOILERPLATE_RX.test(title)&&!/(?:strike|attack|missile|תקיפ|טיל|שיגור|blockade|סגר ימי)/i.test(title);
    let alertWeight=hard?(deesc ? .36 : 1):(soft?(deesc ? .18 : .38):0);if(boiler)alertWeight=Math.min(alertWeight,.18);
    weightedDenom+=base;weightedAlerts+=base*alertWeight;if(deesc)weightedDeesc+=base;
    if(!ESC_DENIAL.test(text)||hard){if(age<=twoHours)currentWeight+=base;else olderWeight+=base;}
    if(hard&&!deesc){const pub=String(r.publisher||r.sourceId||"");if(pub)hardPublishers.add(pub);const src=SOURCES.find(s=>s.id===r?.sourceId);if(pub&&(src?.verified||src?.official))trustedHard.add(pub);}
  }
  const contextTrusted=new Set(),contextHard=new Set();let contextDeesc=0;
  for(const r of contextRelevant){const text=`${r?.title||""} ${r?.summary||r?.description||""}`,hard=escHard(text),deesc=escEasing(text);if(deesc)contextDeesc++;if(!hard||deesc)continue;const pub=String(r.publisher||r.sourceId||"");if(pub)contextHard.add(pub);const src=SOURCES.find(s=>s.id===r?.sourceId);if(pub&&(src?.verified||src?.official))contextTrusted.add(pub);}
  const ratio=weightedDenom?weightedAlerts/weightedDenom:0,deRatio=weightedDenom?weightedDeesc/weightedDenom:0;
  const olderPer2h=olderWeight/5,velocity=olderPer2h>.35?currentWeight/olderPer2h:(currentWeight>=2.2?2:1);
  let score=5+Math.pow(Math.min(1,ratio),1.5)*72+Math.min(10,Math.max(0,velocity-1)*6)+Math.min(8,Math.max(0,hardPublishers.size-1)*2)-deRatio*18;
  if(relevant.length<3)score=Math.min(score,32);if(hardPublishers.size<2)score=Math.min(score,48);if(trustedHard.size<2)score=Math.min(score,60);
  // A verified 48h conflict context is only a floor, never a direct escalation bonus.
  // It requires several distinct trusted publishers and is weakened by de-escalation reporting.
  let contextFloor=0;if(contextTrusted.size>=5)contextFloor=50;else if(contextTrusted.size>=3)contextFloor=42;else if(contextTrusted.size>=2)contextFloor=34;
  if(contextDeesc>=Math.max(3,contextHard.size))contextFloor=Math.max(0,contextFloor-12);
  score=escClamp(Math.round(Math.max(score,contextFloor)));
  const reason=relevant.length?`${relevant.length} דיווחים ממוקדי איראן/הורמוז ב־12 שעות; ${hardPublishers.size} מקורות שונים דיווחו על אינדיקציות הסלמה, ${trustedHard.size} מהם מקורות מאומתים; קצב השעתיים האחרונות פי ${Number(velocity.toFixed(1))} מקו הבסיס. בהקשר 48 שעות זוהו ${contextTrusted.size} מקורות מאומתים עם דיווחי הסלמה.`:`לא זוהתה מסה מיידית מספקת ב־12 השעות האחרונות; בהקשר 48 שעות זוהו ${contextTrusted.size} מקורות מאומתים עם דיווחי הסלמה.`;
  return escSignal("news",score,true,reason,{source:"כותרת פלוס — מקורות ישראליים ורשמיים",sourceUrl:"/",freshness:cacheData?.freshestAt?`מטמון ${new Date(cacheData.freshestAt).toLocaleTimeString("he-IL",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Jerusalem"})}`:"מטמון חדשות",stats:{relevant:relevant.length,contextRelevant:contextRelevant.length,hardSources:hardPublishers.size,trustedHardSources:trustedHard.size,contextHardSources:contextHard.size,contextTrustedHardSources:contextTrusted.size,contextFloor,alertRatio:Number(ratio.toFixed(3)),deescalationRatio:Number(deRatio.toFixed(3)),velocity:Number(velocity.toFixed(2)),windowHours:12,contextHours:48}});
}
async function fetchOrefForEscalation(){
  try{const parsed=await escFetch("https://www.oref.org.il/WarningMessages/alert/alerts.json",{timeout:3500,type:"text",headers:{Accept:"application/json,text/plain,*/*",Referer:"https://www.oref.org.il/","X-Requested-With":"XMLHttpRequest","Cache-Control":"no-cache"},cf:{cacheEverything:true,cacheTtl:2}});const raw=String(parsed||"").replace(/^\uFEFF/,"").trim();const data=raw&&raw!=="null"?JSON.parse(raw):null;return {ok:true,alerts:normalizeOrefCurrentAlerts(data)};}catch(error){return {ok:false,alerts:[],error:String(error?.message||error)};}
}
async function fetchIdfOfficialForEscalation(){
  const url="https://www.idf.il/en/mini-sites/idf-press-releases-israel-at-war/";
  try{
    const html=await escFetch(url,{timeout:5500,cf:{cacheEverything:true,cacheTtl:120}});
    const recent=extractRecentDatedSnippets(html,10).filter(x=>/(?:Iran|Iranian|Israel|missile|UAV|strike|attack|Home Front|Lebanon|Hezbollah|Syria|Yemen|Houthi)/i.test(x.snippet));
    const hard=recent.filter(x=>!ESC_DENIAL.test(x.snippet)&&/(?:strike|attack|missile|UAV|combat|intercept|launch|operation|deploy|readiness)/i.test(x.snippet)).length;
    const deesc=recent.filter(x=>/(?:ceasefire|truce|agreement|de-escalat|talks)/i.test(x.snippet)).length;
    return {ok:true,url,recent:recent.length,hard,deesc};
  }catch(error){return {ok:false,url,recent:0,hard:0,deesc:0,error:String(error?.message||error)};}
}
async function fetchNscOfficialForEscalation(){
  const url="https://www.gov.il/he/departments/national-security-council/govil-landing-page";
  try{
    const html=await escFetch(url,{timeout:6000,cf:{cacheEverything:true,cacheTtl:180}});
    const recent=extractRecentDatedSnippets(html,14).filter(x=>/(?:איראן|איראני|טיסות|תעופה|ביטחון|הסלמה|מלחמה|תקיפה|חירום|אזהרת מסע|Iran|flight|security|escalat|strike)/i.test(x.snippet));
    const hard=recent.filter(x=>escHard(x.snippet)||/(?:סגירת|נסגר|להימנע|רמה 4|פינוי|עזיבה|departure|leave|withdrawn)/i.test(x.snippet)).length;
    const deesc=recent.filter(x=>escEasing(x.snippet)).length;
    return {ok:true,url,recent:recent.length,hard,deesc};
  }catch(error){return {ok:false,url,recent:0,hard:0,deesc:0,error:String(error?.message||error)};}
}
function escOfficialCounts(cacheData){
  const now=Date.now(),officialIds=new Set(["tg-idf","tg-homefront","govil-news","iaa-updates"]);const rows=(cacheData?.rows||[]).filter(r=>officialIds.has(r?.sourceId)&&Number.isFinite(Date.parse(r?.publishedAt||0))&&now-Date.parse(r.publishedAt)<=6*3600000);
  const escalation=rows.filter(r=>now>=Date.parse(r.publishedAt)&&escHard(`${r?.title||""} ${r?.summary||""}`)&&ESCALATION_REGION_RX.test(`${r?.title||""} ${r?.summary||""}`));
  const deesc=rows.filter(r=>escEasing(`${r?.title||""} ${r?.summary||""}`));
  return {count:rows.length,hardCount:escalation.length,easingCount:deesc.length,iranLinked:escalation.some(r=>now-Date.parse(r.publishedAt)<=3600000&&/(?:איראן|איראני|טהרן|משמרות המהפכה|\bIran(?:ian)?\b|Tehran|IRGC)/i.test(r.title||"")&&escHard(r.title||""))};
}
function scoreOfficialSignal(cacheData,oref,idfWeb,nscWeb){
  const localCounts=cacheData?.localCounts||escOfficialCounts(cacheData);
  const {count,hardCount,easingCount,iranLinked}=localCounts;
  const active=oref?.ok?(oref.alerts||[]).length:0;
  const directHard=Number(idfWeb?.hard)||0,directDeesc=Number(idfWeb?.deesc)||0,nscHard=Number(nscWeb?.hard)||0,nscDeesc=Number(nscWeb?.deesc)||0;
  let score=10+Math.min(40,hardCount*9)+Math.min(16,directHard*4)+Math.min(12,nscHard*4)-Math.min(20,easingCount*5+directDeesc*3+nscDeesc*3);if(active){const alertFloor=iranLinked?Math.min(96,82+active*2):Math.min(62,48+active*2);score=Math.max(score,alertFloor);}
  const available=!!(oref?.ok||count>0||idfWeb?.ok||nscWeb?.ok);const reason=active?`${active} התרעות פעילות של פיקוד העורף כעת; הזיקה לאיראן נבדקת בנפרד.`:`${oref?.ok?"אין התרעה פעילה ברגע הבדיקה":"נתוני פיקוד העורף אינם זמינים כרגע"} · ${hardCount} עדכונים רשמיים אזוריים במטמון${idfWeb?.ok?` · צה״ל: ${directHard} אינדיקציות מבצעיות`:""}${nscWeb?.ok?` · מל״ל: ${nscHard} אינדיקציות חריגות`:""}.`;
  const freshness=[oref?.ok?"פיקוד העורף חי":null,idfWeb?.ok?"אתר צה״ל ישיר":null,nscWeb?.ok?"המל״ל ישיר":null,count?"מקורות רשמיים במטמון":null].filter(Boolean).join(" · ")||"לא זמין";
  return escSignal("official",score,available,reason,{source:"פיקוד העורף + צה״ל + המל״ל + Gov.il + רשות שדות התעופה",sourceUrl:"https://www.oref.org.il/",freshness,stats:{localCounts,orefAvailable:!!oref?.ok,activeAlerts:active,officialEscalation:hardCount,deescalation:easingCount,idfDirectHard:directHard,idfDirectRecent:Number(idfWeb?.recent)||0,nscHard,nscRecent:Number(nscWeb?.recent)||0}});
}
function adsbAircraftKey(ac){return String(ac?.hex||ac?.icao||"").replace(/^~/,"").trim().toLowerCase();}
function validCruiseAircraft(ac){const alt=ac?.alt_baro,altN=Number(alt);if(String(alt).toLowerCase()==="ground")return false;if(Number.isFinite(altN)&&altN<5000)return false;return true;}
async function fetchAviationSignals(){
  const civilianPoints=[[35.6892,51.3890,210],[38.0800,46.2919,210],[32.6546,51.6680,210],[29.5918,52.5837,210]];
  const militaryPoints=[[33.0,34.7,250],[25.4,53.3,250]];
  const calls=[...civilianPoints.map(([lat,lon,r])=>({kind:"civil",url:`https://api.adsb.lol/v2/point/${lat}/${lon}/${r}`})),...militaryPoints.map(([lat,lon,r])=>({kind:"mil",url:`https://api.adsb.lol/v2/point/${lat}/${lon}/${r}`}))];
  const results=await Promise.allSettled(calls.map(c=>escFetch(c.url,{timeout:5500,type:"json",headers:{Accept:"application/json"}})));
  const civilian=new Map(),military=new Map();let civilReached=0,milReached=0;
  results.forEach((res,i)=>{if(res.status!=="fulfilled")return;const c=calls[i];if(c.kind==="civil")civilReached++;else milReached++;for(const ac of Array.isArray(res.value?.ac)?res.value.ac:[]){const key=adsbAircraftKey(ac);if(!key||!validCruiseAircraft(ac))continue;const isMil=(Number(ac?.dbFlags||0)&1)!==0;if(c.kind==="civil"&&!isMil)civilian.set(key,ac);if(c.kind==="mil"&&isMil)military.set(key,ac);}});
  const aviation=civilReached>=2?escSignal("aviation",15,true,`נמדדו ${civilian.size} מטוסים אזרחיים בגובה שיוט ב־${civilReached} מתוך ${civilianPoints.length} אזורי דגימה מעל איראן. קו הבסיס נלמד היסטורית.`,{source:"ADSB.lol (ODbL)",sourceUrl:"https://www.adsb.lol/",freshness:"עדכון חי",rawCount:civilian.size,stats:{aircraft:civilian.size,samplePoints:civilReached}}):escSignal("aviation",0,false,"לא התקבלו מספיק דגימות תעופה מעל איראן ברענון הנוכחי.",{source:"ADSB.lol",sourceUrl:"https://www.adsb.lol/",freshness:"לא זמין"});
  let milInitial=6;if(military.size>=2)milInitial=14;if(military.size>=4)milInitial=24;if(military.size>=7)milInitial=34;if(military.size>=10)milInitial=45;
  const mil=milReached>=1?escSignal("military",milInitial,true,`זוהו ${military.size} מטוסים המסומנים כצבאיים במידע ADS-B גלוי באזור מזרח הים התיכון והמפרץ. הכיסוי חלקי ואינו מייצג את כלל הפעילות הצבאית.`,{source:"ADSB.lol (military-tagged)",sourceUrl:"https://api.adsb.lol/",freshness:"עדכון חי / כיסוי חלקי",rawCount:military.size,stats:{militaryVisible:military.size,samplePoints:milReached}}):escSignal("military",0,false,"נתוני הנוכחות הצבאית הגלויה אינם זמינים כרגע.",{source:"ADSB.lol",sourceUrl:"https://www.adsb.lol/",freshness:"לא זמין"});
  return {aviation,military:mil};
}
async function fetchNotamSignal(){
  const urls=["https://ext.iaa.gov.il/aeroinfo/AeroInfo.aspx?msgType=Notam","https://www.iaa.gov.il/airports/ben-gurion/notifications-and-updates/"];
  const settled=await Promise.allSettled(urls.map(u=>escFetch(u,{timeout:6000})));
  const texts=settled.filter(x=>x.status==="fulfilled").map(x=>x.value);
  if(!texts.length)return escSignal("notam",0,false,"מקורות רשות שדות התעופה אינם זמינים כרגע.",{source:"רשות שדות התעופה",sourceUrl:urls[0],freshness:"לא זמין"});
  const text=normalizeSpace(stripHtml(texts.join(" ")));const routine=(text.match(/(?:DUE WIP|CRANE|PJE|UAS\/UAV ACT|AIR-SHOW|CAPTIVE BALLOON)/gi)||[]).length;const broad=(text.match(/(?:FIR.{0,80}(?:CLSD|CLOSED)|AIRSPACE.{0,80}(?:CLSD|CLOSED)|ALL FLT.{0,100}(?:PROHIBITED|SUSPENDED)|המרחב האווירי.{0,80}(?:נסגר|סגור)|נתב.?ג.{0,70}(?:נסגר|סגור)|פעילות.{0,50}(?:הופסקה|הושבתה))/gi)||[]).length;const route=(text.match(/(?:ATS RTE|CVFR RTE|HEL RTE).{0,70}CLSD/gi)||[]).length;const security=(text.match(/(?:SECURITY|MILITARY|EMERG|חירום|ביטחונ)/gi)||[]).length;let score=8+Math.min(30,route*4)+Math.min(45,broad*24)+Math.min(12,security*3);if(!broad&&routine>6)score=Math.min(score,25);score=escClamp(score);const reason=broad?`זוהו ${broad} ניסוחים של סגירה/הגבלה רחבה ו־${route} סגירות נתיב במסרי רשות שדות התעופה.`:`לא זוהתה סגירה רחבה; נמצאו ${route} סגירות נתיב ופעילויות NOTAM שגרתיות.`;return escSignal("notam",score,true,reason,{source:"רשות שדות התעופה / NOTAM",sourceUrl:urls[0],freshness:`${texts.length}/2 מקורות רשמיים`,stats:{broadClosures:broad,routeClosures:route,routine,security}});
}
function parseEscNumericDate(d,m,y){const ts=Date.UTC(Number(y),Number(m)-1,Number(d),12);return Number.isFinite(ts)?ts:null;}
async function fetchEasaAirRiskSignal(){
  const pageUrl="https://www.easa.europa.eu/en/domains/air-operations/czibs";
  const jsonUrl="https://www.easa.europa.eu/en/domains/air-operations/czibs/export-json?_format=json&page=";
  const relevantRx=/(?:Iran|Persian Gulf|Gulf of Oman|Jordan|Iraq|Lebanon|Middle East|Israel|Syria|Yemen)/i;
  try{
    // Prefer EASA's own JSON export. It is structurally safer than scraping the
    // rendered table and gives us status + issue/update/valid-until fields.
    const data=await escFetch(jsonUrl,{timeout:6500,type:"json",headers:{Accept:"application/json"}});
    const zones=Array.isArray(data?.conflict_zones)?data.conflict_zones:[];
    const active=zones.filter(z=>String(z?.status||"").toLowerCase()==="active"&&relevantRx.test(`${z?.name||""} ${z?.country||""}`));
    if(zones.length){
      const now=Date.now();let recentChanges=0,iranSpecific=0,gulfSpecific=0;
      for(const z of active){
        const issued=Date.parse(z?.issued_date||0);
        const updatedMatch=String(z?.updated||"").match(/datetime=["']([^"']+)/i);
        const updated=Date.parse(updatedMatch?.[1]||0);
        const newest=Math.max(Number.isFinite(issued)?issued:0,Number.isFinite(updated)?updated:0);
        if(newest&&now-newest>=-86400000&&now-newest<=10*86400000)recentChanges++;
        if(/Iran/i.test(`${z?.name||""} ${z?.country||""}`))iranSpecific++;
        if(/Persian Gulf|Gulf of Oman/i.test(z?.name||""))gulfSpecific++;
      }
      let score=8+Math.min(38,active.length*6)+Math.min(24,recentChanges*12)+(iranSpecific?8:0)+(gulfSpecific?5:0);
      if(iranSpecific&&gulfSpecific)score=Math.max(score,58);else if(iranSpecific)score=Math.max(score,48);
      if(active.length>=4)score=Math.max(score,55);
      score=escClamp(Math.min(90,score));
      const reason=active.length
        ? `EASA מציגה ${active.length} אזהרות Conflict Zone פעילות הרלוונטיות לאיראן/ישראל והמרחב האזורי${recentChanges?`, מהן ${recentChanges} עודכנו בעשרת הימים האחרונים`:""}.`
        : "לא זוהתה כרגע אזהרת Conflict Zone פעילה רלוונטית בייצוא הרשמי של EASA.";
      return escSignal("airrisk",score,true,reason,{source:"EASA Conflict Zone Advisories (JSON)",sourceUrl:pageUrl,freshness:"ייצוא JSON רשמי",stats:{activeRelevant:active.length,recentChanges,iranSpecific,gulfSpecific}});
    }
    throw new Error("empty EASA export");
  }catch(jsonError){
    // HTML fallback keeps the signal alive if EASA changes/temporarily blocks
    // its export endpoint.
    try{
      const html=await escFetch(pageUrl,{timeout:6500});const clean=normalizeSpace(stripHtml(html));const active=clean.split(/Status\s+Withdrawn/i)[0]||clean;
      const subjects=["Airspace of Iran","Persian Gulf and Gulf of Oman","Airspace of Jordan","Airspace of Iraq","Airspace of Lebanon","Middle East and Persian Gulf","Airspace of Israel"];
      let activeRelevant=0,recentChanges=0;
      for(const subject of subjects){const i=active.toLowerCase().indexOf(subject.toLowerCase());if(i<0)continue;activeRelevant++;const snippet=active.slice(Math.max(0,i-160),Math.min(active.length,i+340));let m;const rx=/(\d{2})\/(\d{2})\/(20\d{2})/g;while((m=rx.exec(snippet))){const ts=parseEscNumericDate(m[1],m[2],m[3]);if(ts&&Date.now()-ts>=-86400000&&Date.now()-ts<=10*86400000){recentChanges++;break;}}}
      let score=10+Math.min(38,activeRelevant*7)+Math.min(30,recentChanges*15);if(activeRelevant>=4)score=Math.max(score,55);score=escClamp(Math.min(88,score));
      const reason=activeRelevant?`EASA מציגה ${activeRelevant} אזהרות/הנחיות פעילות הרלוונטיות לאיראן ולמרחב האזורי${recentChanges?`, עם ${recentChanges} עדכונים מהימים האחרונים`:""}.`:`לא זוהתה כרגע אזהרת Conflict Zone פעילה רלוונטית ברשימה שנקראה.`;
      return escSignal("airrisk",score,true,reason,{source:"EASA Conflict Zone Advisories",sourceUrl:pageUrl,freshness:"HTML fallback",stats:{activeRelevant,recentChanges}});
    }catch(error){
      return escSignal("airrisk",0,false,`EASA אינו זמין כרגע: ${String(error?.message||jsonError?.message||error).slice(0,90)}`,{source:"EASA",sourceUrl:pageUrl,freshness:"לא זמין"});
    }
  }
}
async function fetchFaaAirRiskCorroboration(){
  const url="https://www.faa.gov/air_traffic/publications/us_restrictions";
  try{
    const html=await escFetch(url,{timeout:6500,cf:{cacheEverything:true,cacheTtl:600}});
    const clean=normalizeSpace(stripHtml(html));
    const relevant=(clean.match(/(?:Iran|Iraq|Persian Gulf and Gulf of Oman|Syria|Yemen)/gi)||[]).length;
    const m=clean.match(/Last updated:\s*(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)?,?\s*([A-Za-z]+\s+\d{1,2},\s+20\d{2})/i);
    const updated=m?Date.parse(`${m[1]} UTC`):NaN;
    const recent=Number.isFinite(updated)&&Date.now()-updated>=-86400000&&Date.now()-updated<=14*86400000;
    return {ok:true,url,relevant,recent,updatedAt:Number.isFinite(updated)?new Date(updated).toISOString():null};
  }catch(error){return {ok:false,url,relevant:0,recent:false,error:String(error?.message||error)};}
}
function mergeAirRiskWithFaa(base,faa){
  if(!faa?.ok)return base;
  const bonus=faa.recent?8:0;
  if(base?.available===false)return escSignal("airrisk",faa.recent?24:10,true,`EASA לא זמין ברענון זה; FAA מציגה מגבלות/אזהרות פעילות למרחבים אזוריים${faa.recent?" והעמוד עודכן ב־14 הימים האחרונים":""}.`,{source:"FAA Prohibitions & Restrictions",sourceUrl:faa.url,freshness:faa.recent?"FAA עודכן לאחרונה":"FAA זמין",stats:{faaRelevant:faa.relevant,faaRecent:faa.recent}});
  return {...base,score:escClamp(Number(base.score||0)+bonus),source:`${base.source||"EASA"} + FAA`,reason:`${base.reason} FAA משמשת מקור הצלבה נוסף למגבלות טיסה; ${faa.recent?"עמוד המגבלות עודכן לאחרונה ולכן נוסף חיזוק מתון.":"לא זוהה עדכון FAA חדש מספיק כדי לשנות את הציון."}`,stats:{...(base.stats||{}),faaRelevant:faa.relevant,faaRecent:faa.recent}};
}
async function fetchGulfAviationCorroboration(){
  // V252: two official Gulf aviation authorities only. This is a corroborator,
  // not a standalone domain. Pages are edge-cached for 30 minutes so the
  // existing ~15-minute external cycle does not repeatedly pull the same bytes.
  const sources=[
    ["QCAA","https://www.caa.gov.qa/en/qcaa-news"],
    ["UAE GCAA","https://www.gcaa.gov.ae/en/epublication/Pages/ViewAllDocuments.aspx"]
  ];
  const settled=await Promise.allSettled(sources.map(([,url])=>escFetch(url,{timeout:6000,cf:{cacheEverything:true,cacheTtl:1800}})));
  let reached=0,risk=0,relief=0;const notes=[];
  settled.forEach((res,i)=>{
    if(res.status!=="fulfilled")return;reached++;
    const label=sources[i][0],raw=String(res.value||""),recent=extractRecentDatedSnippets(raw,30,true);
    let localRisk=0,localRelief=0;
    for(const row of recent){
      const x=row.snippet;
      if(ESC_DENIAL.test(x)||/inaccurate|resumption|reopening|return to normal/i.test(x)){if(!ESC_DENIAL.test(x))localRelief++;continue;}
      if(/(?:airspace closure|closure of.{0,50}airspace|suspension of flight operations|temporary suspension|precautionary closure|heightened regional tensions|Iranian attacks|conflict zones|operational risks|missile launches|airspace restrictions)/i.test(x))localRisk++;
      if(/(?:return to normal|full resumption|resumption of operations|reopening|partial reopening|full operational control|lifting of temporary precautionary measures|information.{0,60}closure.{0,60}inaccurate)/i.test(x))localRelief++;
    }
    risk+=Number(localRisk>0);relief+=Number(localRelief>0);
    if(localRisk||localRelief)notes.push(`${label}: ${localRisk} אינדיקציות סיכון / ${localRelief} אינדיקציות חזרה לשגרה`);
  });
  if(!reached)return {ok:false,score:0,risk:0,relief:0,reached:0,reason:"רשויות התעופה במפרץ אינן זמינות כרגע."};
  let score=10+Math.min(66,risk*18)-Math.min(32,relief*10);score=escClamp(score,5,86);
  return {ok:true,score,risk,relief,reached,reason:notes.length?notes.join(" · "):"לא זוהה שינוי תעופתי רשמי חדש במפרץ ב־30 הימים האחרונים.",source:"QCAA + UAE GCAA",url:sources[0][1]};
}
function mergeAirRiskWithGulf(base,gulf){
  if(!gulf?.ok)return base;
  let delta=0;
  if(gulf.risk>gulf.relief){if(gulf.score>=70)delta=8;else if(gulf.score>=50)delta=5;else if(gulf.score>=35)delta=3;}
  else if(gulf.relief>gulf.risk&&gulf.relief>=2)delta=-3;
  if(base?.available===false){
    const fallback=gulf.risk>gulf.relief?Math.min(30,Math.round(gulf.score*.45)):10;
    return escSignal("airrisk",fallback,true,`EASA/FAA לא זמינים ברענון זה; רשויות התעופה במפרץ משמשות הצלבה מוגבלת. ${gulf.reason}`,{source:gulf.source,sourceUrl:gulf.url,freshness:`${gulf.reached}/2 רשויות מפרץ`,stats:{gulfReached:gulf.reached,gulfRisk:gulf.risk,gulfRelief:gulf.relief,gulfScore:gulf.score}});
  }
  return {...base,score:escClamp(Number(base.score||0)+delta),source:`${base.source||"EASA/FAA"} + Gulf CAA`,reason:`${base.reason} הצלבת רשויות התעופה במפרץ: ${gulf.reason}${delta>0?` נוסף חיזוק מתון של ${delta} נק׳.`:delta<0?` הופחתו ${Math.abs(delta)} נק׳ בעקבות אינדיקציות חזרה לשגרה.`:" ללא שינוי בציון."}`,stats:{...(base.stats||{}),gulfReached:gulf.reached,gulfRisk:gulf.risk,gulfRelief:gulf.relief,gulfScore:gulf.score,gulfDelta:delta}};
}
async function fetchInternationalIranNewsSignal(){
  // V252: three independent international feeds + one Iranian state cross-check.
  // IRNA can never raise the signal by itself; it only nudges an already
  // corroborated independent picture. All four feeds are cached at the edge for
  // 15 minutes to keep origin data transfer low.
  const sources=[
    {id:"esc-bbc",publisher:"bbc",name:"BBC Middle East",kind:"site",adapter:"rss",url:"https://feeds.bbci.co.uk/news/topics/cjnwl8q4ggwt/rss.xml",home:"https://www.bbc.com/news/world/middle_east",language:"en",verified:true},
    {id:"esc-aj",publisher:"aljazeera",name:"Al Jazeera",kind:"site",adapter:"rss",url:"https://www.aljazeera.com/xml/rss/all.xml",home:"https://www.aljazeera.com/",language:"en",verified:true},
    {id:"esc-dw",publisher:"dw",name:"DW English",kind:"site",adapter:"rss",url:"https://rss.dw.com/rdf/rss-en-all",home:"https://www.dw.com/en/",language:"en",verified:true}
  ];
  const iranSource={id:"esc-irna",publisher:"irna",name:"IRNA English",kind:"site",adapter:"rss",url:"https://en.irna.ir/rss",home:"https://en.irna.ir/",language:"en",verified:false};
  const [independentSettled,iranSettled]=await Promise.all([
    Promise.allSettled(sources.map(src=>escFetch(src.url,{timeout:6000,headers:{Accept:"application/rss+xml,application/xml,text/xml,*/*"},cf:{cacheEverything:true,cacheTtl:900}}))),
    Promise.allSettled([escFetch(iranSource.url,{timeout:6000,headers:{Accept:"application/rss+xml,application/xml,text/xml,*/*"},cf:{cacheEverything:true,cacheTtl:900}})])
  ]);
  const now=Date.now(),items=[];let reached=0;
  independentSettled.forEach((res,i)=>{if(res.status!=="fulfilled")return;try{const rows=parseRss(String(res.value||""),sources[i]);if(rows.length){items.push(...rows);reached++;}}catch{}});
  const iranItems=[];let iranReached=0;
  iranSettled.forEach(res=>{if(res.status!=="fulfilled")return;try{const rows=parseRss(String(res.value||""),iranSource);if(rows.length){iranItems.push(...rows);iranReached++;}}catch{}});
  if(!items.some(r=>Math.abs(now-Date.parse(r.publishedAt))<=24*3600000))reached=0;
  if(!reached)return escSignal("intlnews",0,false,"BBC, Al Jazeera ו-DW אינם זמינים כרגע להצלבת חדשות בינלאומית.",{source:"BBC + Al Jazeera + DW",sourceUrl:sources[0].home,freshness:"לא זמין",stats:{independentReached:0,iranCrossCheckReached:iranReached}});
  const relevant=items.filter(r=>{const t=Date.parse(r?.publishedAt||0),text=`${r?.title||""} ${r?.preview||""}`;return Number.isFinite(t)&&now-t>=-600000&&now-t<=24*3600000&&ESCALATION_CORE_RX.test(text);});
  const iranRelevant=iranItems.filter(r=>{const t=Date.parse(r?.publishedAt||0),text=`${r?.title||""} ${r?.preview||""}`;return Number.isFinite(t)&&now-t>=-600000&&now-t<=24*3600000&&ESCALATION_CORE_RX.test(text);});
  let denom=0,alerts=0,deescWeight=0,recentHard=0;const hardSources=new Set(),recentPublishers=new Set();
  for(const r of relevant){const text=`${r?.title||""} ${r?.preview||""}`,age=Math.max(0,now-Date.parse(r.publishedAt||now)),base=Math.pow(.5,age/(8*3600000));const hard=escHard(text),soft=ESCALATION_SOFT_RX.test(text),deesc=escEasing(text),boiler=ESCALATION_NEWS_BOILERPLATE_RX.test(String(r?.title||""));let a=hard?(deesc ? .35 : 1):(soft?(deesc ? .15 : .35):0);if(boiler)a=Math.min(a,.15);denom+=base;alerts+=base*a;if(deesc)deescWeight+=base;if(hard&&!deesc){hardSources.add(r.publisher||r.sourceId);if(age<=4*3600000){recentHard++;recentPublishers.add(r.publisher||r.sourceId);}}}
  const iranHard=iranRelevant.filter(r=>escHard(`${r?.title||""} ${r?.preview||""}`)&&!escEasing(`${r?.title||""} ${r?.preview||""}`)).length;
  const iranDeesc=iranRelevant.filter(r=>escEasing(`${r?.title||""} ${r?.preview||""}`)).length;
  const ratio=denom?alerts/denom:0,deRatio=denom?deescWeight/denom:0;let score=5+Math.pow(Math.min(1,ratio),1.55)*76+Math.min(8,hardSources.size*4)+Math.min(8,recentHard*2)-deRatio*18;
  if(relevant.length<3)score=Math.min(score,35);if(hardSources.size<2)score=Math.min(score,58);
  let iranDelta=0;if(recentPublishers.size>=2){if(iranHard>=2)iranDelta=4;else if(iranHard===1)iranDelta=2;if(iranDeesc>=2&&deRatio>.15)iranDelta=Math.min(iranDelta,-2);}
  score=escClamp(Math.round(score+iranDelta));
  const reason=relevant.length?`BBC, Al Jazeera ו-DW: ${relevant.length} פריטים ממוקדי איראן ב־24 שעות; ${hardSources.size} מערכות חדשות בינלאומיות עם דיווחי הסלמה; ${recentHard} דיווחים קשים בארבע השעות האחרונות.${iranReached?` IRNA משמשת הצלבה בלבד: ${iranHard} מסלים / ${iranDeesc} מרגיע${iranDelta?` (${iranDelta>0?"+":""}${iranDelta} נק׳ לאחר אימות עצמאי)`:" (ללא השפעה עצמאית)"}.`:""}`:"המקורות הבינלאומיים זמינים, אך לא אותרה מסה חדשה וממוקדת איראן ב־24 השעות האחרונות.";
  return escSignal("intlnews",score,true,reason,{source:"BBC World + Al Jazeera English + DW · IRNA cross-check",sourceUrl:sources[0].home,freshness:`${reached}/3 פידים עצמאיים${iranReached?" · IRNA זמין להצלבה":""}`,stats:{reached,independentReached:reached,iranCrossCheckReached:iranReached,relevant:relevant.length,hardSources:hardSources.size,recentHard,iranRelevant:iranRelevant.length,iranHard,iranDeesc,iranDelta,alertRatio:Number(ratio.toFixed(3)),deescalationRatio:Number(deRatio.toFixed(3))}});
}
function oilScoreFromContext({move24=0,move7=0,premium20=0,latest=null,source="Yahoo Finance / FRED"}={}){
  const up24=Math.max(0,Number(move24)||0),up7=Math.max(0,Number(move7)||0),premium=Math.max(0,Number(premium20)||0),price=Number(latest);
  let s24=8;if(up24>=1)s24=16;if(up24>=2)s24=28;if(up24>=4)s24=48;if(up24>=7)s24=68;if(up24>=10)s24=84;
  let s7=8;if(up7>=3)s7=20;if(up7>=6)s7=34;if(up7>=10)s7=52;if(up7>=15)s7=68;if(up7>=22)s7=82;
  let s20=8;if(premium>=4)s20=16;if(premium>=8)s20=27;if(premium>=12)s20=40;if(premium>=18)s20=56;if(premium>=25)s20=72;
  // V194: absolute Brent stress is deliberately only a partial floor. Oil can be
  // expensive for non-war reasons, so it cannot create a high index by itself;
  // it merely prevents a long-lived $90-$120 regime from normalising back to 8.
  let absolute=8;if(Number.isFinite(price)){if(price>=75)absolute=16;if(price>=80)absolute=24;if(price>=85)absolute=34;if(price>=90)absolute=46;if(price>=100)absolute=60;if(price>=115)absolute=74;if(price>=130)absolute=86;}
  const absoluteFloor=Math.round(absolute*.78),score=escClamp(Math.max(s24,s7,s20,absoluteFloor));
  return escSignal("oil",score,true,`${latest?`Brent סביב $${Number(latest).toFixed(2)}; `:""}24 שעות: ${Number(move24||0).toFixed(1)}% · 7 ימים: ${Number(move7||0).toFixed(1)}% · מול חציון כ־20 ימי מסחר: ${Number(premium20||0).toFixed(1)}%. נלקחת בחשבון גם רמת המחיר האבסולוטית במשקל מרוסן, כדי שמשבר ממושך לא יהפוך לבייסליין חדש.`,{source,sourceUrl:"https://fred.stlouisfed.org/series/DCOILBRENTEU",freshness:source.includes("Yahoo")?"שוק שעתי / גיבוי יומי":"גיבוי יומי",stats:{latest:Number(latest)||null,move24h:Number(move24)||0,move7d:Number(move7)||0,premium20d:Number(premium20)||0,absoluteStress:absolute,absoluteFloor}});
}
async function fetchOilSignal(){
  try{
    const j=await escFetch("https://query1.finance.yahoo.com/v8/finance/chart/BZ=F?interval=1h&range=1mo",{timeout:5500,type:"json",headers:{Accept:"application/json"}});
    const r=j?.chart?.result?.[0],ts=r?.timestamp||[],cl=r?.indicators?.quote?.[0]?.close||[];
    const pairs=ts.map((t,i)=>[Number(t)*1000,Number(cl[i])]).filter(x=>Number.isFinite(x[0])&&Number.isFinite(x[1]));if(pairs.length<24)throw new Error("no Brent series");
    const latest=pairs[pairs.length-1];
    const closest=(target)=>pairs.reduce((best,p)=>Math.abs(p[0]-target)<Math.abs(best[0]-target)?p:best,pairs[0]);
    const p24=closest(latest[0]-24*3600000),p7=closest(latest[0]-7*86400000);
    const move24=(latest[1]/p24[1]-1)*100,move7=(latest[1]/p7[1]-1)*100;
    const daily=new Map();for(const [t,v] of pairs)daily.set(new Date(t).toISOString().slice(0,10),v);
    const priorDaily=[...daily.values()].slice(0,-1).slice(-20),median20=escMedian(priorDaily),premium20=median20?((latest[1]/median20)-1)*100:0;
    return oilScoreFromContext({move24,move7,premium20,latest:latest[1],source:"Yahoo Finance / FRED"});
  }catch(yahooError){
    try{
      const csv=await escFetch("https://fred.stlouisfed.org/graph/fredgraph.csv?id=DCOILBRENTEU",{timeout:6000});
      const vals=String(csv).split(/\r?\n/).slice(1).map(line=>{const m=line.match(/^(\d{4}-\d{2}-\d{2}),([\d.]+)/);return m?[m[1],Number(m[2])]:null;}).filter(Boolean).slice(-35);
      if(vals.length<8)throw new Error("no FRED observations");
      const latest=vals[vals.length-1][1],prior=vals[vals.length-2][1],prior7=vals[Math.max(0,vals.length-8)][1],median20=escMedian(vals.slice(Math.max(0,vals.length-21),-1).map(x=>x[1]));
      return oilScoreFromContext({move24:(latest/prior-1)*100,move7:(latest/prior7-1)*100,premium20:median20?((latest/median20)-1)*100:0,latest,source:"FRED"});
    }catch(error){return escSignal("oil",0,false,`נתוני Brent אינם זמינים כרגע: ${String(error?.message||yahooError?.message||error).slice(0,90)}`,{source:"FRED",sourceUrl:"https://fred.stlouisfed.org/series/DCOILBRENTEU",freshness:"לא זמין"});}
  }
}
const ESC_MONTHS="January|February|March|April|May|June|July|August|September|October|November|December";
const ESC_MONTHS_SHORT="Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec";
function extractRecentDatedSnippets(text,days=10,gulf=false){
  const clean=normalizeSpace(stripHtml(text)),hits=[];
  const patterns=[
    {rx:new RegExp("("+ESC_MONTHS+")\\s+(\\d{1,2}),\\s+(20\\d{2})","gi"),date:m=>`${m[1]} ${m[2]}, ${m[3]} UTC`},
    {rx:new RegExp("(\\d{1,2})\\s+("+ESC_MONTHS+")\\s+(20\\d{2})","gi"),date:m=>`${m[2]} ${m[1]}, ${m[3]} UTC`},
    {rx:new RegExp("(\\d{1,2})\\s+("+ESC_MONTHS_SHORT+")\\s+(20\\d{2})","gi"),date:m=>`${m[2]} ${m[1]}, ${m[3]} UTC`},
    {rx:new RegExp("("+ESC_MONTHS_SHORT+")\\s+(\\d{1,2}),?\\s+(20\\d{2})","gi"),date:m=>`${m[1]} ${m[2]}, ${m[3]} UTC`},
    {rx:/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/g,date:m=>`${String(m[3]).length===2?`20${m[3]}`:m[3]}-${String(m[2]).padStart(2,"0")}-${String(m[1]).padStart(2,"0")}T12:00:00Z`}
  ];
  for(const entry of patterns){let m;while((m=entry.rx.exec(clean))&&hits.length<160){let date=Date.parse(entry.date(m));
    // Gulf feeds use DD/MM. Accept MM/DD only if DD/MM is impossible.
    if(gulf&&m[0].includes("/")&&Number(m[2])>12&&Number(m[1])<=12&&Number(m[2])<=31)date=Date.UTC(Number(m[3]),Number(m[1])-1,Number(m[2]),12);if(!Number.isFinite(date))continue;const age=Date.now()-date;if(age<=days*86400000&&age>=-86400000)hits.push({date,snippet:clean.slice(Math.max(0,m.index-80),Math.min(clean.length,m.index+500))});}}
  return hits.sort((a,b)=>b.date-a.date);
}
async function fetchUSPostureSignal(){
  const sources=[
    ["CENTCOM","https://www.centcom.mil/MEDIA/PUBLIC-RELEASES/"],
    ["State Dept Israel","https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories/israel-west-bank-and-gaza-travel-advisory.html"],
    ["State Worldwide Caution","https://travel.state.gov/en/international-travel/travel-advisories/global-events/worldwide-caution.html"],
    ["White House","https://www.whitehouse.gov/?s=Iran"],
    ["U.S. DoD","https://www.defense.gov/News/Releases/Search/Iran/"]
  ];
  const results=await Promise.allSettled(sources.map(([,u])=>escFetch(u,{timeout:6500})));let escN=0,deN=0,severe=0,persistent=0,reached=0;const notes=[];
  results.forEach((res,i)=>{
    if(res.status!=="fulfilled")return;reached++;const label=sources[i][0],text=String(res.value||""),clean=normalizeSpace(stripHtml(text)).slice(0,22000);
    const recent=extractRecentDatedSnippets(text,21),anyDated=extractRecentDatedSnippets(text,365);const windowText=recent.length?recent.map(x=>x.snippet).join(" "):(anyDated.length?"":clean);
    const relevant=(windowText.match(/.{0,90}(?:Iran|Iranian|Israel|Middle East|Hormuz).{0,190}/gi)||[]).slice(0,20);
    const e=relevant.filter(x=>/(?:strike|attack|combat operation|military action|deploy|readiness|maximum pressure|blockade|threat|escalat|evacuat|heightened tension|carrier|bomber|tanker)/i.test(x)).length;
    const sev=relevant.filter(x=>/(?:authorized departure|ordered departure|combat operations|imminent|military strike|air strike|evacuat)/i.test(x)).length;
    const d=relevant.filter(x=>/(?:agreement|deal|ceasefire|talks|diplom|de-escalat|negotiat|truce)/i.test(x)).length;
    const liveRisk=/(?:heightened tensions in the Middle East|potential for unforeseen escalation|increased regional tensions can cause airlines to cancel|ordered (?:the )?departure.{0,120}(?:armed conflict|safety risks)|ongoing threat of drone and missile attacks from Iran|reconsider travel.{0,80}armed conflict)/i.test(clean);
    escN+=e;deN+=d;severe+=sev;if(liveRisk)persistent++;if(e||d||sev||liveRisk)notes.push(`${label}: ${e} מסלים${sev?` / ${sev} חזק`:""}${liveRisk?" / אזהרה פעילה":""} / ${d} מרגיע`);
  });
  if(!reached)return escSignal("us",0,false,"מקורות ארה״ב הרשמיים אינם זמינים כרגע.",{source:"CENTCOM + DoD + State Dept",sourceUrl:sources[0][1],freshness:"לא זמין"});
  let score=10+Math.min(44,escN*5)+Math.min(24,severe*12)+Math.min(28,persistent*8)-Math.min(28,deN*6);score=escClamp(Math.min(92,score));
  return escSignal("us",score,true,notes.length?notes.join(" · "):"לא אותר שינוי חריג בעמדה הפומבית במקורות האמריקאיים שנבדקו.",{source:"CENTCOM + DoD + State Dept + White House",sourceUrl:sources[0][1],freshness:`${reached}/5 מקורות הגיעו`,stats:{escalationMentions:escN,severeMentions:severe,persistentWarnings:persistent,deescalationMentions:deN,reached}});
}
async function fetchMaritimeSignal(){
  const urls={ukmto:"https://www.ukmto.org/recent-incidents",home:"https://www.ukmto.org/",jmic:"https://www.ukmto.org/partner-products/jmic-products/jmic-advisories/"+new Date().getUTCFullYear(),advisories:"https://www.maritime.dot.gov/msci-advisories",alerts:"https://www.maritime.dot.gov/msci-alerts"};
  const [u,h,j,m,a]=await Promise.allSettled([escFetch(urls.ukmto,{timeout:6500}),escFetch(urls.home,{timeout:6500}),escFetch(urls.jmic,{timeout:6500}),escFetch(urls.advisories,{timeout:6500}),escFetch(urls.alerts,{timeout:6500})]);
  if([u,h,j,m,a].every(x=>x.status!=="fulfilled"))return escSignal("maritime",0,false,"מקורות UKMTO/JMIC ו-MARAD אינם זמינים כרגע.",{source:"UKMTO/JMIC + U.S. MARAD",sourceUrl:urls.ukmto,freshness:"לא זמין"});
  const ukTexts=[u,h,j].filter(x=>x.status==="fulfilled").map(x=>String(x.value||""));
  let focus=[];for(const text of ukTexts){const recent=extractRecentDatedSnippets(text,14);focus.push(...recent.filter(x=>/(?:Hormuz|Arabian Gulf|Persian Gulf|Gulf of Oman|Fujairah|UAE|Qatar|Bahrain|Kuwait|Iran)/i.test(x.snippet)));}
  const attackRows=focus.filter(x=>/(?:Attack|Hijack|projectile|fired|RPG|explosion|missile|drone|UAV|USV|struck)/i.test(x.snippet));
  const attackDays=new Set(attackRows.map(x=>new Date(x.date).toISOString().slice(0,10))).size;
  const suspicious=focus.filter(x=>/(?:Suspicious Activity|approached|unauthorised|interference|harassment|surveillance)/i.test(x.snippet)).length;
  const liveText=normalizeSpace(stripHtml(ukTexts.join(" "))).slice(0,50000);
  const severeLevel=/(?:Regional Threat Level\s*:?\s*SEVERE|Strait of Hormuz.{0,180}\bSEVERE\b|threat level remains SEVERE)/i.test(liveText)?1:0;
  const reducedTraffic=/(?:commercial traffic.{0,100}reduced levels|traffic through the Strait of Hormuz.{0,120}reduced|single-digit.{0,80}tankers)/i.test(liveText)?1:0;
  const blockade=/(?:blockade enforcement|naval blockade|blockade remains enforced)/i.test(liveText)?1:0;
  let advisory=0,alert=0;if(m.status==="fulfilled"){const active=normalizeSpace(stripHtml(m.value)).split(/Cancelled Advisories/i)[0];if(/Persian Gulf|Strait of Hormuz|Gulf of Oman/i.test(active)&&/Iran/i.test(active))advisory=1;}if(a.status==="fulfilled"){const active=normalizeSpace(stripHtml(a.value)).split(/Cancelled Alerts/i)[0];if(/Persian Gulf|Strait of Hormuz|Gulf of Oman|Iran/i.test(active)&&!/no active alerts at this time/i.test(active))alert=1;}
  const attackPoints=attackDays?32+Math.min(36,(attackDays-1)*18):0;
  let score=8+attackPoints+Math.min(14,suspicious*5)+(severeLevel?18:0)+(reducedTraffic?8:0)+(blockade?8:0)+(advisory?12:0)+(alert?25:0);score=escClamp(Math.min(95,score));
  const reason=`UKMTO/JMIC: ${focus.length} אירועים רלוונטיים ב־14 ימים (${attackDays} ימי תקיפה מאומתים/מדווחים, ${suspicious} אינדיקציות חשודות)${severeLevel?" · רמת איום SEVERE":""}${reducedTraffic?" · תנועת הורמוז מצומצמת":""}${blockade?" · פעילות אכיפה/חסימה ימית":""}. MARAD: ${m.status!=="fulfilled"?"נתוני אזהרות לא זמינים":advisory?"אזהרה פעילה רלוונטית":"ללא אזהרה פעילה רלוונטית שזוהתה"}${a.status!=="fulfilled"?" · נתוני התרעות לא זמינים":alert?" + התרעת חירום פעילה":""}.`;
  return escSignal("maritime",score,true,reason,{source:"UKMTO/JMIC + U.S. MARAD",sourceUrl:urls.ukmto,freshness:`${ukTexts.length}/3 מקורות UKMTO/JMIC · ${[m,a].filter(x=>x.status==="fulfilled").length}/2 MARAD`,stats:{reached:ukTexts.length+Number(m.status==="fulfilled")+Number(a.status==="fulfilled"),regionalIncidents:focus.length,attackDays,suspicious,severeLevel,reducedTraffic,blockade,maradAdvisory:advisory,maradAlert:alert}});
}
async function fetchNuclearSignal(){
  const urls=["https://www-news.iaea.org/EventList.aspx","https://www.iaea.org/newscenter/focus/iran"];
  const results=await Promise.allSettled(urls.map(u=>escFetch(u,{timeout:6500})));const texts=results.filter(x=>x.status==="fulfilled").map(x=>x.value);if(!texts.length)return escSignal("nuclear",0,false,"מקורות IAEA אינם זמינים כרגע.",{source:"IAEA",sourceUrl:urls[0],freshness:"לא זמין"});
  const snippets=[];for(const text of texts)snippets.push(...extractRecentDatedSnippets(text,21));const iran=snippets.filter(x=>/Iran|Iranian|Bushehr|Esfahan|Natanz|Fordow/i.test(x.snippet));const incidents=iran.filter(x=>!ESC_DENIAL.test(x.snippet)&&/(?:attack|strike|projectile|missile|damage|explosion)/i.test(x.snippet)).length;const concern=iran.filter(x=>/(?:safeguard|verification|inspection|enrichment|uranium|cooperation|concern)/i.test(x.snippet)).length;let score=8+Math.min(66,incidents*24)+Math.min(20,concern*5);if(!iran.length)score=8;score=escClamp(score);const reason=iran.length?`IAEA: ${iran.length} עדכונים רלוונטיים לאיראן ב־21 הימים האחרונים, מהם ${incidents} אירועי תקיפה/פגיעה ו־${concern} אזכורי גרעין/פיקוח משמעותיים.`:"לא נמצא בפרסומי IAEA שנקראו עדכון חדש ורלוונטי לאיראן בחלון 21 הימים.";return escSignal("nuclear",score,true,reason,{source:"IAEA",sourceUrl:urls[0],freshness:`${texts.length}/2 מקורות IAEA`,stats:{reached:texts.length,recentIran:iran.length,incidents,concern}});
}
function parseMaybeJson(value){if(Array.isArray(value))return value;try{return JSON.parse(String(value||""));}catch{return [];}}
async function fetchPredictionMarketSignal(){
  const base="https://gamma-api.polymarket.com/public-search",queries=["US Iran ceasefire","US strike Iran","Israel strike Iran","Iran attack Israel"];
  const settled=await Promise.allSettled(queries.map(q=>escFetch(`${base}?q=${encodeURIComponent(q)}&events_status=active&limit_per_type=12&search_profiles=false`,{timeout:5500,type:"json",headers:{Accept:"application/json"}})));
  const payloads=settled.filter(x=>x.status==="fulfilled"&&x.value).map(x=>x.value);
  if(!payloads.length)return escSignal("market",0,false,"Polymarket אינו זמין כרגע.",{source:"Polymarket",sourceUrl:"https://polymarket.com/",freshness:"לא זמין"});
  const markets=[];for(const payload of payloads){for(const e of Array.isArray(payload?.events)?payload.events:[]){for(const m of Array.isArray(e?.markets)?e.markets:[])markets.push({...m,_event:e});}if(Array.isArray(payload?.markets))markets.push(...payload.markets);}
  let best=null;
  for(const m of markets){if(m?.active===false||m?.closed===true)continue;
    const horizon=Date.parse(m.endDate||m.endDateIso||m._event?.endDate||"")-Date.now();
    if(!(horizon>0&&horizon<=7*86400000))continue;
    const text=String(m?.question||m?.title||m?._event?.title||"");if(!/iran/i.test(text))continue;const outcomes=parseMaybeJson(m?.outcomes),prices=parseMaybeJson(m?.outcomePrices),yi=outcomes.findIndex(x=>String(x).toLowerCase()==="yes"),pRaw=Number(prices[yi>=0?yi:0]);if(yi<0||prices[yi]==null||prices[yi]===""||!Number.isFinite(pRaw)||pRaw<0||pRaw>1)continue;const yes=escClamp(pRaw<=1?pRaw*100:pRaw),liq=Number(m?.liquidityNum??m?.liquidity??m?._event?.liquidity??0)||0;
    let risk=null,relevance=0,kind="";
    if(/ceasefire.{0,80}continues?\s+through/i.test(text)){risk=100-yes;relevance=100;kind="ceasefire-inverse";}
    else if(/(?:US|U\.S\.|United States|Israel).{0,70}(?:strike|attack|bomb).{0,70}Iran|Iran.{0,70}(?:strike|attack|bomb).{0,70}(?:US|U\.S\.|United States|Israel)/i.test(text)){risk=yes;relevance=88;kind="near-conflict";}
    else if(/(?:strike|attack|military|bomb)/i.test(text)){risk=yes;relevance=62;kind="generic";}
    if(risk===null)continue;
    const rank=relevance+(1-horizon/(7*86400000))*10+Math.log10(liq+1)*2;
    if(!best||rank>best.rank)best={m,risk:escClamp(risk),yes,liq,rank,kind,text};
  }
  if(!best)return escSignal("market",0,false,"לא נמצא שוק רלוונטי עם מועד סיום מאומת בשבעת הימים הקרובים.",{source:"Polymarket",sourceUrl:"https://polymarket.com/",freshness:"API ציבורי",stats:{marketsScanned:markets.length}});
  const score=escClamp(Math.round(best.risk)),explanation=best.kind==="ceasefire-inverse"?`הסיכון מחושב כהיפוך מחיר YES בשוק רלוונטי להמשך הפסקת האש: ${best.risk.toFixed(0)}%.`:`מחיר YES בשוק החיזוי הרלוונטי ביותר שנמצא: ${best.yes.toFixed(0)}%.`;
  // V242: do not republish a third-party market question verbatim in the public
  // escalation payload. The question is used internally only to classify risk.
  return escSignal("market",score,true,explanation,{source:"Polymarket",sourceUrl:"https://polymarket.com/",freshness:"שוק חיזוי חי / עדיפות לטווח קצר",stats:{risk:best.risk,yesProbability:best.yes,liquidity:best.liq,kind:best.kind,marketsScanned:markets.length}});
}
async function fetchDiplomaticRiskSignal(){
  const sources=[
    ["FCDO ישראל","https://www.gov.uk/foreign-travel-advice/israel"],["FCDO איראן","https://www.gov.uk/foreign-travel-advice/iran"],["FCDO לבנון","https://www.gov.uk/foreign-travel-advice/lebanon"],["FCDO ירדן","https://www.gov.uk/foreign-travel-advice/jordan"],
    ["State Worldwide","https://travel.state.gov/en/international-travel/travel-advisories/global-events/worldwide-caution.html"],["State Israel","https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories/israel-west-bank-and-gaza-travel-advisory.html"]
  ];
  const results=await Promise.allSettled(sources.map(([,u])=>escFetch(u,{timeout:6000,cf:{cacheEverything:true,cacheTtl:300}})));
  let reached=0,recentUpdates=0,recentStrong=0,persistentStrong=0;const notes=[];
  results.forEach((res,i)=>{
    if(res.status!=="fulfilled")return;reached++;const label=sources[i][0],clean=normalizeSpace(stripHtml(res.value)).slice(0,24000);
    const m=clean.match(/Updated:\s*(\d{1,2}\s+[A-Za-z]+\s+20\d{2})/i)||clean.match(/Date issued:\s*([A-Za-z]+\s+\d{1,2},?\s+20\d{2})/i)||clean.match(/([A-Za-z]+\s+\d{1,2})\s*-\s*Worldwide Caution/i);
    let updated=NaN;if(m){const raw=m[1]||m[0];updated=Date.parse(`${raw.replace(/Worldwide Caution/i,"")} UTC`);}
    const age=Number.isFinite(updated)?Date.now()-updated:Infinity,recent=age>=-86400000&&age<=21*86400000;
    const strong=/(?:regional tensions|recent strikes|retaliatory attacks|potential for unforeseen escalation|heightened tensions in the Middle East|ongoing threat of drone and missile attacks from Iran|commercial flight options|airspace closure|airlines to cancel|ordered departure.{0,120}(?:armed conflict|safety risks)|consider departing|consider leaving|leave immediately)/i.test(clean);
    if(recent)recentUpdates++;if(strong)persistentStrong++;if(recent&&strong)recentStrong++;if(strong||recent)notes.push(`${label}: ${strong?"אזהרת סיכון אזורית פעילה":"ללא ניסוח הסלמה חריג"}${recent?" · עודכן לאחרונה":""}`);
  });
  if(!reached)return escSignal("diplomatic",0,false,"אזהרות נסיעה בינלאומיות אינן זמינות כרגע.",{source:"UK FCDO + U.S. State Department",sourceUrl:sources[0][1],freshness:"לא זמין"});
  let score=8+Math.min(35,persistentStrong*7)+Math.min(20,recentUpdates*5)+Math.min(24,recentStrong*8);score=escClamp(Math.min(82,score));
  const reason=notes.length?notes.slice(0,6).join(" · "):"מקורות האזהרות זמינים, אך לא זוהה ניסוח אזורי משמעותי שמעלה את הסיגנל.";
  return escSignal("diplomatic",score,true,reason,{source:"UK FCDO + U.S. State Department",sourceUrl:sources[0][1],freshness:`${reached}/6 מקורות הגיעו`,stats:{reached,recentUpdates,recentStrong,persistentStrong}});
}
async function fetchPizzaExperimental(){
  const url="https://www.pizzint.watch/";try{const html=await escFetch(url,{timeout:6000});const text=normalizeSpace(stripHtml(html));const m=text.match(/DOUGHCON\s*([1-5])/i);if(!m)return {available:false,weight:0,experimental:true,reason:"PizzINT נטען אך רמת DOUGHCON לא זוהתה.",source:"PizzINT",sourceUrl:url,checkedAt:new Date().toISOString()};const level=Number(m[1]),mapping={5:10,4:30,3:55,2:78,1:94};return {available:true,weight:0,experimental:true,level:`DOUGHCON ${level}`,score:mapping[level],reason:`PizzINT מציג DOUGHCON ${level}. מוצג לניטור OSINT בלבד ואינו משפיע על דופק ההסלמה.`,source:"PizzINT",sourceUrl:url,checkedAt:new Date().toISOString()};}catch(error){return {available:false,weight:0,experimental:true,reason:`מדד הפיצה אינו זמין כרגע: ${String(error?.message||error).slice(0,80)}`,source:"PizzINT",sourceUrl:url,checkedAt:new Date().toISOString()};}
}
async function collectExternalEscalationSignals(){
  const [airBundle,notam,airriskBase,faa,gulf,oil,us,maritime,nuclear,market,diplomatic,intlnews,pizza]=await Promise.all([fetchAviationSignals(),fetchNotamSignal(),fetchEasaAirRiskSignal(),fetchFaaAirRiskCorroboration(),fetchGulfAviationCorroboration(),fetchOilSignal(),fetchUSPostureSignal(),fetchMaritimeSignal(),fetchNuclearSignal(),fetchPredictionMarketSignal(),fetchDiplomaticRiskSignal(),fetchInternationalIranNewsSignal(),fetchPizzaExperimental()]);
  const airrisk=mergeAirRiskWithGulf(mergeAirRiskWithFaa(airriskBase,faa),gulf);
  return {signals:{aviation:airBundle.aviation,military:airBundle.military,notam,airrisk,oil,us,maritime,nuclear,market,diplomatic,intlnews},experimental:{pizza},updatedAt:new Date().toISOString()};
}
// V167 background calibration refresh: split the external OSINT set into three
// independent five-minute batches. Each signal family still refreshes roughly
// every 15 minutes, but no scheduled invocation has to perform the whole set.
async function collectExternalEscalationSignalGroup(groupIndex=0){
  const group=((Number(groupIndex)||0)%3+3)%3;
  if(group===0){
    const [airBundle,notam,airriskBase,faa,gulf,oil]=await Promise.all([fetchAviationSignals(),fetchNotamSignal(),fetchEasaAirRiskSignal(),fetchFaaAirRiskCorroboration(),fetchGulfAviationCorroboration(),fetchOilSignal()]);
    const airrisk=mergeAirRiskWithGulf(mergeAirRiskWithFaa(airriskBase,faa),gulf);
    return {signals:{aviation:airBundle.aviation,military:airBundle.military,notam,airrisk,oil},experimental:{},updatedAt:new Date().toISOString(),group};
  }
  if(group===1){
    const [us,maritime,nuclear]=await Promise.all([fetchUSPostureSignal(),fetchMaritimeSignal(),fetchNuclearSignal()]);
    return {signals:{us,maritime,nuclear},experimental:{},updatedAt:new Date().toISOString(),group};
  }
  const [market,diplomatic,intlnews,pizza]=await Promise.all([fetchPredictionMarketSignal(),fetchDiplomaticRiskSignal(),fetchInternationalIranNewsSignal(),fetchPizzaExperimental()]);
  return {signals:{market,diplomatic,intlnews},experimental:{pizza},updatedAt:new Date().toISOString(),group};
}
function mergeEscalationExternal(previous,fresh){
  const now=Date.now(),out={signals:{},experimental:{},updatedAt:fresh?.updatedAt||previous?.updatedAt||new Date().toISOString()};
  for(const k of ["aviation","military","notam","airrisk","oil","us","maritime","nuclear","market","diplomatic","intlnews"]){
    const n=fresh?.signals?.[k],p=previous?.signals?.[k];
    const unchanged=n===undefined&&p?.key===k&&!p.stale&&now-Date.parse(p.checkedAt)<20*60000;
    if(unchanged||(!n&&p?.available===false)){out.signals[k]=p;continue;}
    if(n?.available===true){out.signals[k]={...n,stale:false,staleAgeMinutes:0};continue;}
    const age=p?now-Date.parse(p.checkedAt||previous?.updatedAt||0):Infinity,ageMinutes=Number.isFinite(age)?Math.max(0,age/60000):Infinity;
    if(p?.key===k&&p.available===true&&Number.isFinite(age)&&age<60*60000)out.signals[k]={...p,stale:true,staleAgeMinutes:Number(ageMinutes.toFixed(1)),freshness:`נתון שמור מלפני ${Math.max(1,Math.round(ageMinutes))} דק׳`,reason:`${String(p.reason||"").replace(/ \(המקור לא הגיב ברענון האחרון\)$/,'')} (המקור לא הגיב ברענון האחרון)`};
    else out.signals[k]=n||escSignal(k,0,false,"המקור אינו זמין כרגע.",{freshness:"לא זמין"});
  }
  out.experimental.pizza=fresh?.experimental?.pizza||previous?.experimental?.pizza||null;return out;
}
async function escalationHubCall(env,path,method="GET",body=null){const stub=pushHubStub(env);if(!stub)throw new Error("Escalation state storage is not bound");const init={method,headers:{"Content-Type":"application/json"}};if(body!==null)init.body=JSON.stringify(body);const r=await stub.fetch(new Request(`https://push.internal${path}`,init));const data=await r.json().catch(()=>null);if(!r.ok)throw new Error(data?.error||`Escalation hub ${r.status}`);return data;}
async function handleEscalation(request,env,ctx){
  try{
    const requestUrl=new URL(request.url),presenceDeviceId=String(requestUrl.searchParams.get("presenceDeviceId")||"").replace(/[^a-zA-Z0-9._:-]/g,"").slice(0,120);
    if(presenceDeviceId&&ctx?.waitUntil)ctx.waitUntil(adminHubCall(env,"/presence",{deviceId:presenceDeviceId,page:"escalation"}).catch(()=>{}));
    const claim=await escalationHubCall(env,"/escalation/claim","POST",{});
    if(!claim?.claimed&&claim?.public?.latest)return json(claim.public,200,{"Cache-Control":"no-store","X-Hadashota-Version":"253.0.1"});
    if(!claim?.claimed){const p=await escalationHubCall(env,"/escalation/public");return json(p,200,{"Cache-Control":"no-store","X-Hadashota-Version":"253.0.1"});}
    const cacheData=claim.newsContext||await readEscalationNewsCache(request);const orefPromise=fetchOrefForEscalation();const idfWebPromise=fetchIdfOfficialForEscalation();const nscWebPromise=fetchNscOfficialForEscalation();let external=claim.external||null;
    if(claim.externalDue||!external){const fresh=await collectExternalEscalationSignals();external=mergeEscalationExternal(claim.external,fresh);}else{external=mergeEscalationExternal(external,null);}
    const [oref,idfWeb,nscWeb]=await Promise.all([orefPromise,idfWebPromise,nscWebPromise]);const localSignals={news:cacheData.news||scoreKoteretNews(cacheData),official:scoreOfficialSignal(cacheData,oref,idfWeb,nscWeb)};
    const payload={signals:{...localSignals,...(external?.signals||{})},experimental:external?.experimental||{},external,externalUpdatedAt:external?.updatedAt||claim.externalUpdatedAt||null,collectedAt:new Date().toISOString()};
    const publicData=await escalationHubCall(env,"/escalation/snapshot","POST",payload);return json(publicData,200,{"Cache-Control":"no-store","X-Hadashota-Version":"253.0.1"});
  }catch(error){console.warn("Escalation refresh failed",error);try{const p=await escalationHubCall(env,"/escalation/public");return json({...p,refreshError:String(error?.message||error)},200,{"Cache-Control":"no-store","X-Hadashota-Version":"253.0.1"});}catch{return json({ok:false,error:"Escalation index temporarily unavailable"},503,{"Cache-Control":"no-store"});}}
}
// Fixed quarter-hour slots. Keep raw family values private and bounded inside
// the existing storage row. Negative denotes unavailable or expired data.
const ESC_SLOT=900000;
function escHistoryRows(history){
  const rows=[],cutoff=Date.now()-72*3600000;
  for(const item of Array.isArray(history)?history:[]){
    const row=Array.isArray(item)?item:[Date.parse(item?.at),item?.score,item?.raw,item?.modelVersion];
    if(!Number.isFinite(row[0])||row[0]<cutoff||!Number.isFinite(row[1]))continue;
    if(rows.length&&Math.floor(rows.at(-1)[0]/ESC_SLOT)===Math.floor(row[0]/ESC_SLOT))rows.pop();
    rows.push(row);
  }
  return rows.slice(-289);
}
function escChart(rows){
  return rows.map(([t,score,raw,modelVersion])=>({at:new Date(t).toISOString(),score,raw,modelVersion}));
}
function escPublicHistory(history){return escChart(escHistoryRows(history));}
function escClosestScore(history,target){let best=null,dist=Infinity;for(const row of history||[]){if(row.modelVersion!==ESCALATION_MODEL_VERSION)continue;const d=Math.abs(Date.parse(row?.at||0)-target);if(d<dist){dist=d;best=row;}}return dist<=16*60000?Number(best?.score):null;}
async function escUpdateSeriesBaseline(storage,signal,{storageKey,rawField,mode}){
  const now=Date.now();let samples=Array.isArray(await storage.get(storageKey))?await storage.get(storageKey):[];
  samples=samples.filter(x=>Number.isFinite(Number(x?.count))&&Number.isFinite(Date.parse(x?.at))&&now-Date.parse(x.at)<180*86400000);
  if(signal?.available===false||!Number.isFinite(Number(signal?.[rawField])))return;
  const current=Number(signal[rawField]),last=samples[samples.length-1];
  // V194: one hourly sample is enough for time-of-day baselines and lets us keep
  // roughly six months of history without growing the Durable Object value.
  if(!last||now-Date.parse(last.at)>55*60000){samples.push({at:new Date().toISOString(),count:current});samples=samples.slice(-4600);await storage.put(storageKey,samples);}
  const hour=new Date().getUTCHours();let comparable=samples.filter(x=>now-Date.parse(x.at)>36*3600000&&Math.min((new Date(x.at).getUTCHours()-hour+24)%24,(hour-new Date(x.at).getUTCHours()+24)%24)<=1).map(x=>Number(x.count));
  if(comparable.length<8)comparable=samples.filter(x=>now-Date.parse(x.at)>24*3600000).slice(-720).map(x=>Number(x.count));
  let candidate=mode==="aviation"?escQuantile(comparable,.65):escMedian(comparable),baseline=candidate;
  if(Number.isFinite(candidate)){
    const refKey=`${storageKey}.reference`,refs=await storage.get(refKey)||{},prev=refs?.[hour];
    if(prev&&Number.isFinite(Number(prev.value))&&Number.isFinite(Date.parse(prev.at))){const days=Math.max(1/24,(now-Date.parse(prev.at))/86400000),maxDrop=Math.pow(mode==="aviation"?.995:.97,days),guarded=Number(prev.value)*maxDrop;baseline=Math.max(candidate,guarded);}
    refs[hour]={value:Number(baseline.toFixed(2)),at:new Date().toISOString()};await storage.put(refKey,refs);
  }
  if(mode==="aviation"){
    if(Number.isFinite(baseline)&&comparable.length>=12&&baseline>3){const drop=(baseline-current)/baseline;let score=8;if(drop>.15)score=22;if(drop>.28)score=42;if(drop>.40)score=62;if(drop>.52)score=79;if(drop>.65)score=92;signal.score=score;signal.reason=`נמדדו ${current} מטוסים אזרחיים מול קו בסיס ארוך־טווח ${Math.round(baseline)} (${drop>0?"ירידה":"ללא ירידה"} ${Math.abs(drop*100).toFixed(0)}%). קו הבסיס נשמר עד 180 יום, משתמש ברמת פעילות אופיינית־גבוהה לשעת היום ואינו רשאי לצנוח במהירות בזמן משבר מתמשך.`;signal.stats={...(signal.stats||{}),baseline:Number(baseline.toFixed(1)),candidateBaseline:Number(candidate?.toFixed?.(1)??candidate),dropPercent:Number((drop*100).toFixed(1)),baselineSamples:comparable.length,baselineWindowDays:180};}
    else{signal.score=Math.min(20,Number(signal.score)||15);signal.reason=`נמדדו ${current} מטוסים אזרחיים. המערכת עדיין לומדת קו בסיס תעופתי ארוך־טווח (${comparable.length}/12 דגימות מינימום).`;}
  }
  if(mode==="military"){
    if(Number.isFinite(baseline)&&comparable.length>=12){const increase=current-baseline,ratio=baseline>=1?current/baseline:current;let score=6;if(current>=3&&increase>=2)score=20;if(current>=5&&(ratio>=1.7||increase>=3))score=34;if(current>=8&&ratio>=2)score=48;if(current>=12&&ratio>=2.2)score=62;signal.score=Math.min(62,score);signal.reason=`זוהו ${current} מטוסים צבאיים גלויים מול קו בסיס ${Number(baseline.toFixed(1))}. זהו סיגנל הצלבה במשקל נמוך: מטוסים מבצעיים רבים אינם משדרים ADS-B.`;signal.stats={...(signal.stats||{}),baseline:Number(baseline.toFixed(1)),increase:Number(increase.toFixed(1)),ratio:Number(ratio.toFixed(2)),baselineSamples:comparable.length,limitedCoverage:true};}
    else{signal.score=Math.min(34,Number(signal.score)||6);signal.reason=`זוהו ${current} מטוסים צבאיים גלויים. המערכת עדיין לומדת קו בסיס (${comparable.length}/12 דגימות מינימום); הכיסוי חלקי ולכן הסיגנל נשאר במשקל נמוך.`;}
  }
}
function escSignalQualityFactor(s){
  if(!s||s.available===false)return 0;const st=s.stats||{};let q=1;
  if(s.key==="official"&&st.orefAvailable===false)q=.55;
  else if(s.key==="maritime")q=Math.max(.3,(st.reached??5)/5);
  else if(s.key==="nuclear")q=(st.reached??2)/2;
  else if(s.key==="aviation")q=Math.max(.70,Math.min(1,Number(st.samplePoints||0)/4));
  else if(s.key==="military")q=Math.max(.45,Math.min(.75,Number(st.samplePoints||0)/2));
  else if(s.key==="us")q=Math.max(.20,Math.min(1,Number(st.reached||0)/5));
  else if(s.key==="diplomatic")q=Math.max(.60,Math.min(1,Number(st.reached||0)/6));
  else if(s.key==="intlnews")q=Math.max(.33,Math.min(1,Number(st.reached||0)/3));
  else if(s.key==="market"){const liq=Number(st.liquidity||0);q=liq>=100000?1:liq>=25000?.85:liq>=5000?.68:.55;}
  return q;
}
function escSignalSmoothingProfile(key){
  const map={official:[6*60,90*60],news:[15*60,3*3600],intlnews:[25*60,4*3600],aviation:[25*60,6*3600],military:[30*60,3*3600],notam:[15*60,4*3600],airrisk:[35*60,8*3600],oil:[40*60,8*3600],us:[25*60,6*3600],maritime:[25*60,8*3600],nuclear:[45*60,12*3600],market:[20*60,2*3600],diplomatic:[45*60,12*3600]};return map[key]||[30*60,6*3600];
}
function escSmoothSignalScore(signal,prevSignal,previousSnapshot,now){
  const raw=escClamp(signal?.score);if(!prevSignal||previousSnapshot?.modelVersion!==ESCALATION_MODEL_VERSION||signal?.available===false||prevSignal?.available===false||signal?.stale)return {...signal,rawSignalScore:raw,score:raw};
  // Active Home Front alerts are verified real-time evidence and must register immediately.
  if(signal.key==="official"&&Number(signal?.stats?.activeAlerts||0)>0)return {...signal,rawSignalScore:raw,score:raw};
  const prev=escClamp(prevSignal.score),dt=Math.max(15,Math.min(15*60,(now-Date.parse(previousSnapshot?.updatedAt||now))/1000));const [upHalf,downHalf]=escSignalSmoothingProfile(signal.key),half=raw>prev?upHalf:downHalf,alpha=1-Math.exp(-Math.LN2*dt/half);const score=prev+alpha*(raw-prev);return {...signal,rawSignalScore:raw,score:Number(escClamp(score).toFixed(1))};
}
function escWeightedDomainScore(signals,keys,field="score"){
  const rows=signals.filter(s=>keys.includes(s.key)&&s.available!==false&&!s.stale);if(!rows.length)return 0;
  const weighted=rows.map(s=>{const q=escSignalQualityFactor(s),w=Number(s.weight||0)*q,v=escClamp(field==="raw"?(s.rawSignalScore??s.score):s.score);return {w,v};}).filter(x=>x.w>0);
  const total=weighted.reduce((a,x)=>a+x.w,0);if(!total)return 0;
  const mean=weighted.reduce((a,x)=>a+x.v*x.w,0)/total;
  const rms=Math.sqrt(weighted.reduce((a,x)=>a+x.v*x.v*x.w,0)/total);
  // V194: a domain is a blend of average stress and RMS stress. RMS lets a
  // genuinely severe sub-signal register without allowing a single source to
  // become the whole domain.
  return escClamp(mean*.72+rms*.28);
}
function escDomainNowcast(signals,groups,field="score"){
  const scores={},available={};
  for(const [name,keys] of Object.entries(groups)){
    const rows=signals.filter(s=>keys.includes(s.key)&&s.available!==false&&!s.stale);
    available[name]=rows.length>0;scores[name]=Number(escWeightedDomainScore(signals,keys,field).toFixed(1));
  }
  const rows=Object.entries(ESCALATION_DOMAIN_WEIGHTS).filter(([k])=>available[k]).map(([k,w])=>({key:k,w:Number(w),v:escClamp(scores[k])}));
  const total=rows.reduce((a,x)=>a+x.w,0);if(!total)return {score:0,mean:0,rms:0,top3:0,multiplier:1,corroborating:0,strong:0,scores,available};
  const mean=rows.reduce((a,x)=>a+x.v*x.w,0)/total;
  const rms=Math.sqrt(rows.reduce((a,x)=>a+x.v*x.v*x.w,0)/total);
  const sorted=[...rows].sort((a,b)=>b.v-a.v),top=sorted.slice(0,Math.min(3,sorted.length));
  const top3=top.length?top.reduce((a,x)=>a+x.v,0)/top.length:mean;
  const corroborating=rows.filter(x=>x.v>=60).length,strong=rows.filter(x=>x.v>=75).length;
  const hardElevated=rows.some(x=>["official","air","posture","maritime","nuclear"].includes(x.key)&&x.v>=60);
  // Convergence bonus is deliberately mild. It rewards independent confirmation,
  // not repeated headlines. Without a hard domain it is essentially disabled.
  let multiplier=1+Math.max(0,corroborating-1)*.025+strong*.0125;multiplier=Math.min(1.16,multiplier);if(!hardElevated)multiplier=Math.min(multiplier,1.02);
  const blended=(mean*.58+rms*.27+top3*.15)*multiplier;
  return {score:Number(escClamp(blended).toFixed(1)),mean:Number(mean.toFixed(1)),rms:Number(rms.toFixed(1)),top3:Number(top3.toFixed(1)),multiplier:Number(multiplier.toFixed(3)),corroborating,strong,scores,available};
}
function escStrategicFlags(signals){
  const byKey=new Map((signals||[]).map(s=>[s.key,s]));const maritime=byKey.get("maritime")?.stats||{},us=byKey.get("us")?.stats||{};
  return {
    maritime:!!(maritime.severeLevel||maritime.reducedTraffic||maritime.blockade||maritime.maradAlert||maritime.maradAdvisory),
    posture:Number(us.persistentWarnings||0)>0||Number(us.severeMentions||0)>0,
    official:Number(byKey.get("official")?.score||0)>=55,
    air:Number(byKey.get("airrisk")?.score||0)>=55||Number(byKey.get("notam")?.score||0)>=55||Number(byKey.get("aviation")?.score||0)>=60,
    nuclear:Number(byKey.get("nuclear")?.score||0)>=55,
    verifiedNews:Number(byKey.get("news")?.stats?.contextTrustedHardSources||0)>=3||Number(byKey.get("intlnews")?.stats?.hardSources||0)>=2
  };
}
async function escUpdateStrategicRegime(storage,{contextNowcast,domainScores,signals,previous,now}){
  const flags=escStrategicFlags(signals),flagCount=Object.values(flags).filter(Boolean).length;
  const values=["news","official","air","posture","maritime","nuclear"].map(k=>escClamp(domainScores?.[k]||0));
  const supporting=values.filter(v=>v>=50).length,strong=values.filter(v=>v>=65).length;
  // The regime score comes from current evidence. There is no fixed "war floor".
  // Memory only slows normalization while the present sensor set still confirms
  // structural stress.
  const top4=[...values].sort((a,b)=>b-a).slice(0,4),top4Mean=top4.length?top4.reduce((a,v)=>a+v,0)/top4.length:0;
  const instant=escClamp(contextNowcast*.78+top4Mean*.22);
  const key="escalation.strategicRegime.v192";const prevState=await storage.get(key);let memory=instant;
  if(prevState&&previous?.modelVersion===ESCALATION_MODEL_VERSION&&Number.isFinite(Number(prevState.score))){
    const prevScore=escClamp(prevState.score),dt=Math.max(30,Math.min(3600,(now-Date.parse(prevState.updatedAt||now))/1000));
    const downHalf=flagCount>=4?24*3600:flagCount===3?16*3600:flagCount===2?8*3600:3*3600,half=instant>prevScore?20*60:downHalf,alpha=1-Math.exp(-Math.LN2*dt/half);memory=prevScore+alpha*(instant-prevScore);
  }
  memory=Number(escClamp(memory).toFixed(1));
  const persistence=flagCount>=5?.90:flagCount===4?.84:flagCount===3?.76:flagCount===2?.62:flagCount===1?.42:.20;
  let floor=memory*persistence;
  if(supporting<2)floor=Math.min(floor,36);if(flagCount===0)floor=Math.min(floor,24);
  floor=Number(escClamp(floor,0,78).toFixed(1));
  const out={score:memory,instant:Number(instant.toFixed(1)),floor,supportingDomains:supporting,strongDomains:strong,flagCount,flags,persistence:Number(persistence.toFixed(2)),updatedAt:new Date().toISOString()};await storage.put(key,out);return out;
}
async function buildEscalationSnapshot(storage,payload){
  const now=Date.now(),previous=await storage.get("escalation.latest"),history=escHistoryRows(await storage.get("escalation.history"));let signals=Object.values(payload?.signals||{}).filter(Boolean).map(s=>({...s,weight:ESCALATION_WEIGHTS[s.key]||Number(s.weight)||0,label:ESCALATION_LABELS[s.key]||s.label}));
  await escUpdateSeriesBaseline(storage,signals.find(s=>s.key==="aviation"),{storageKey:"escalation.aviation.samples",rawField:"rawCount",mode:"aviation"});
  await escUpdateSeriesBaseline(storage,signals.find(s=>s.key==="military"),{storageKey:"escalation.military.samples",rawField:"rawCount",mode:"military"});
  signals=Object.keys(ESCALATION_WEIGHTS).map(k=>signals.find(s=>s.key===k)||escSignal(k,0,false,"המקור אינו זמין כרגע.",{freshness:"לא זמין"}));
  const prevByKey=new Map((previous?.signals||[]).map(s=>[s.key,s]));signals=signals.map(s=>escSmoothSignalScore(s,prevByKey.get(s.key),previous,now));
  const available=signals.filter(s=>s.available!==false);
  if(!available.length){
    await storage.delete("escalation.lock");
    return {ok:false,latest:previous||null,history:escChart(history),refreshError:"No usable signals"};
  }
  const staleFactor=s=>{if(!s.stale)return 1;const age=Number(s.staleAgeMinutes??((now-Date.parse(s.checkedAt||0))/60000));if(!Number.isFinite(age))return 0;if(age<=15)return .65;if(age<=30)return .35;if(age<=60)return .15;return 0;};
  const effectiveWeight=s=>Number(s.weight||0)*staleFactor(s)*escSignalQualityFactor(s),availableWeight=available.reduce((a,s)=>a+effectiveWeight(s),0);
  const signalInstantBase=availableWeight?available.reduce((a,s)=>a+escClamp(s.rawSignalScore??s.score)*effectiveWeight(s),0)/availableWeight:0;
  const signalContextBase=availableWeight?available.reduce((a,s)=>a+escClamp(s.score)*effectiveWeight(s),0)/availableWeight:0;
  const live=available.filter(s=>!s.stale),elevated=live.filter(s=>Number(s.score)>=65).length;
  // V194 REALITY NOWCAST: raw/current evidence and persistent context are kept
  // separate. Independent domains are aggregated before they are fused, so one
  // noisy family cannot dominate and unavailable sources do not count as calm.
  const groups={news:["news","intlnews"],official:["official"],air:["aviation","notam","airrisk"],posture:["us","diplomatic"],maritime:["maritime"],market:["oil","market"],nuclear:["nuclear"],military:["military"]};
  const instantDomains=escDomainNowcast(live,groups,"raw"),contextDomains=escDomainNowcast(live,groups,"score");
  const domainInstantScores=instantDomains.scores,domainScores=contextDomains.scores;
  const corroboratingDomains=instantDomains.corroborating,strongDomains=instantDomains.strong,multiplier=instantDomains.multiplier;
  const immediateScore=escClamp(signalInstantBase*.42+instantDomains.score*.58);
  const contextualScore=escClamp(signalContextBase*.35+contextDomains.score*.65);
  let raw=escClamp(immediateScore*.72+contextualScore*.28);
  const strategicRegime=await escUpdateStrategicRegime(storage,{contextNowcast:contextualScore,domainScores,signals:live,previous,now});
  const preRegimeRaw=raw;raw=escClamp(Math.max(raw,strategicRegime.floor));
  // Low sensor coverage limits confidence, not by pretending missing sensors are zero.
  if(availableWeight<30)raw=Math.min(raw,45);else if(availableWeight<45)raw=Math.min(raw,60);else if(availableWeight<60)raw=Math.min(raw,78);
  let score=raw,calibrationReset=false;
  if(previous&&Number.isFinite(Number(previous.score))){
    const prev=Number(previous.score);
    if(previous.modelVersion!==ESCALATION_MODEL_VERSION){score=raw;calibrationReset=true;}
    else{
      // Confidence-adaptive minute nowcast: strong independent confirmation reaches
      // the public dial quickly; quiet/noisy changes are damped. Downward movement
      // is slower only while structural evidence is still present.
      const gap=raw-prev,alphaUp=corroboratingDomains>=4?.72:corroboratingDomains===3?.58:corroboratingDomains===2?.42:.28;
      const alphaDown=strategicRegime.flagCount>=4?.08:strategicRegime.flagCount===3?.12:strategicRegime.flagCount===2?.18:.30;
      const alpha=gap>=0?alphaUp:alphaDown;score=prev+gap*alpha;
      if(Math.abs(gap)<1.2)score=raw;
      const officialRaw=Number(signals.find(s=>s.key==="official")?.rawSignalScore||0);
      // A faster rise can approach the measured value but never overshoot it.
      if(gap>0&&officialRaw>=85&&corroboratingDomains>=2)score=Math.min(raw,Math.max(score,prev+Math.max(4,gap*.75)));
    }
  }
  score=Number(escClamp(score).toFixed(1));const level=escLevel(score);
  const sample=[now,score,Number(raw.toFixed(1)),ESCALATION_MODEL_VERSION,Math.round(availableWeight),
    ...signals.map(s=>s.available&&!s.stale?Math.round(s.rawSignalScore):-1)];
  if(history.length&&Math.floor(history.at(-1)[0]/ESC_SLOT)===Math.floor(now/ESC_SLOT))history.pop();
  history.push(sample);
  const newHistory=escChart(history);
  const score6=escClosestScore(newHistory,now-6*3600000),delta6h=Number.isFinite(score6)?Number((score-score6).toFixed(1)):null,coverage=Math.round(availableWeight),confidenceLabel=coverage>=88?"גבוה":coverage>=68?"בינוני":"נמוך";
  const ranked=available.map(s=>({s,delta:Number(s.score)-Number(prevByKey.get(s.key)?.score??s.score),impact:Number(s.score)*effectiveWeight(s)/100})).sort((a,b)=>Math.abs(b.delta)*.8+b.impact*.2-(Math.abs(a.delta)*.8+a.impact*.2));const changes=ranked.slice(0,3).map(({s,delta})=>`${s.label}: ${delta>3?`עלה בכ־${Math.round(delta)} נק׳ — `:delta<-3?`ירד בכ־${Math.round(Math.abs(delta))} נק׳ — `:""}${s.reason}`);
  if(strategicRegime.floor>preRegimeRaw+1)changes.unshift(`מצב בסיס אסטרטגי: כמה משפחות מידע בלתי־תלויות עדיין מאשרות לחץ מבני מתמשך; רכיב הזיכרון הנתוני מונע נרמול מהיר מדי של מצב חריג.`);
  if(calibrationReset)changes.unshift("שיטת החישוב עודכנה. המגמה תוצג כשיצטברו נתונים בני השוואה.");
  const sourceHealth={live:live.length,stale:available.filter(s=>s.stale).length,unavailable:signals.filter(s=>s.available===false).length,coverage};
  const latest={modelVersion:ESCALATION_MODEL_VERSION,score,rawScore:Number(raw.toFixed(1)),preRegimeRaw:Number(preRegimeRaw.toFixed(1)),level:level.label,levelKey:level.key,updatedAt:new Date().toISOString(),delta6h,coverage,confidenceLabel,availableSignals:available.length,totalSignals:Object.keys(ESCALATION_WEIGHTS).length,elevatedSignals:elevated,corroboratingDomains,strongDomains,multiplier,domainScores,domainInstantScores,strategicRegime,nowcast:{signalInstantBase:Number(signalInstantBase.toFixed(1)),signalContextBase:Number(signalContextBase.toFixed(1)),instantDomains:instantDomains.score,contextDomains:contextDomains.score,immediateScore:Number(immediateScore.toFixed(1)),contextualScore:Number(contextualScore.toFixed(1))},sourceHealth,calibrationReset,signals,changes:changes.slice(0,6),experimental:payload?.experimental||{},disclaimer:"מדד 0–100 של עוצמת המתיחות בזמן אמת; אינו הסתברות למלחמה ואינו תחזית מודיעינית."};
  let _pushCandidate=null;
  if(previous&&previous.modelVersion===ESCALATION_MODEL_VERSION&&Number.isFinite(Number(previous.score))){const prevScore=Number(previous.score),score1h=escClosestScore(newHistory,now-60*60000),delta1h=Number((score-(Number.isFinite(score1h)?score1h:prevScore)).toFixed(1));const threshold=[85,70,50].find(t=>prevScore<t&&score>=t)||0;const rapid=Number.isFinite(score1h)&&delta1h>=10&&score>=40&&corroboratingDomains>=2;if((threshold||rapid)&&coverage>=45&&corroboratingDomains>=2){_pushCandidate={fingerprint:`escalation:${threshold||"rapid"}:${Math.round(score)}:${Math.floor(now/(15*60000))}`,kind:"escalation",title:`📡 דופק ההסלמה עלה ל-${Math.round(score)}/100`,body:threshold?`${level.label} · המדד חצה את רף ${threshold}. כמה אינדיקציות ציבוריות מתחזקות במקביל.`:`${level.label} · עלייה של ${Math.round(delta1h)} נק׳ בשעה האחרונה.`,url:"/escalation",score,threshold:threshold||null,delta1h,at:new Date().toISOString()};}}
  await storage.put("escalation.latest",latest);await storage.put("escalation.history",history);if(payload?.external){await storage.put("escalation.external",payload.external);await storage.put("escalation.external.updatedAt",payload?.externalUpdatedAt||payload.external?.updatedAt||new Date().toISOString());}await storage.delete("escalation.lock");return {ok:true,latest,history:newHistory,experimental:latest.experimental,_pushCandidate,methodology:{modelVersion:ESCALATION_MODEL_VERSION,weights:ESCALATION_WEIGHTS,refreshSeconds:60,externalRefreshMinutes:15,scoreMeaning:"intensity-not-probability",signalFamilies:Object.keys(ESCALATION_WEIGHTS).length,sourcesConfigured:SOURCES.length+2,corroborationThreshold:60}};
}


/* =========================================================
   V123 — TRUE WEB PUSH BACKEND
   Cloudflare-only: Cron + SQLite-backed Durable Object + VAPID.
   ========================================================= */

const PUSH_HUB_NAME = "koteret-plus-global-push-v1";
const PUSH_VAPID_SUBJECT = "mailto:singles.pr@gmail.com";

function pushHubStub(env) {
  if (!env?.PUSH_HUB) return null;
  return env.PUSH_HUB.getByName(PUSH_HUB_NAME);
}

async function handlePushHubRequest(env, path, request) {
  const stub = pushHubStub(env);
  if (!stub) return json({ error: "Push infrastructure is not bound", enabled: false }, 503, { "Cache-Control": "no-store" });
  const init = { method: request.method, headers: new Headers(request.headers) };
  if (request.method !== "GET" && request.method !== "HEAD") init.body = await request.arrayBuffer();
  return stub.fetch(new Request(`https://push.internal${path}`, init));
}

function serverClusterReports(item) {
  const rows = [{
    sourceId:item?.sourceId, publisher:item?.publisher, sourceName:item?.sourceName, sourceKind:item?.sourceKind,
    verified:!!item?.verified, official:!!item?.official, independent:!!item?.independent,
    url:item?.url, publishedAt:item?.publishedAt, title:item?.title || "", category:item?.category || null
  }, ...(Array.isArray(item?.related) ? item.related : [])];
  const byPublisher = new Map();
  for (const row of rows) {
    const key = row?.publisher || row?.sourceId;
    if (!key) continue;
    const current = byPublisher.get(key);
    if (!current || Date.parse(row.publishedAt || 0) > Date.parse(current.publishedAt || 0)) byPublisher.set(key,row);
  }
  return [...byPublisher.values()].sort((a,b)=>Date.parse(b.publishedAt||0)-Date.parse(a.publishedAt||0));
}

function serverClusterLatestAt(item) {
  const times = [item?.latestReportAt,item?.publishedAt,...(item?.related||[]).map((r)=>r?.publishedAt)]
    .map((v)=>Date.parse(v||0)).filter(Number.isFinite);
  return times.length ? new Date(Math.max(...times)).toISOString() : new Date(0).toISOString();
}

function serverClusterFirstAt(item) {
  const times = [item?.firstReportAt,item?.publishedAt,...(item?.related||[]).map((r)=>r?.publishedAt)]
    .map((v)=>Date.parse(v||0)).filter(Number.isFinite);
  return times.length ? new Date(Math.min(...times)).toISOString() : new Date(0).toISOString();
}

function serverStoryHotScore(item, now=Date.now()) {
  const reports=serverClusterReports(item);
  const latestMs=Date.parse(serverClusterLatestAt(item));
  const age=Number.isFinite(latestMs)?Math.max(0,(now-latestMs)/60000):999;
  const recent=reports.filter((r)=>Math.abs(latestMs-Date.parse(r.publishedAt||0))<=120*60000);
  const count=recent.length;
  const times=recent.map((r)=>Date.parse(r.publishedAt||0)).filter(Number.isFinite);
  const spread=times.length>1?(Math.max(...times)-Math.min(...times))/60000:120;
  const official=recent.some((r)=>r.official);
  const verified=recent.filter((r)=>r.verified).length;
  const kindMix=new Set(recent.map((r)=>r.sourceKind)).size>1;
  let score=Math.min(42,count*8);
  score+=age<=5?28:age<=15?23:age<=30?17:age<=60?10:age<=120?4:0;
  score+=official?12:0;
  score+=Math.min(8,verified*2);
  score+=kindMix?5:0;
  score+=count>=3&&spread<=12?8:count>=3&&spread<=30?4:0;
  if(age>180)score-=Math.min(35,(age-180)/8);
  return Math.max(0,Math.min(100,Math.round(score)));
}

// V214 — newsroom velocity model. Fresh corroboration can outrank a story that
// was selected only minutes ago; age is a soft penalty, never a hard blanking
// rule. The same formula is mirrored in app.js so the visible hero and the
// autonomous Push selector make the same editorial choice.
function serverLeadEditorialMetrics({uniqueSources=0,ageMinutes=9999,spreadMinutes=999,hotScore=0,hasOfficial=false,hasVerified=false}={}) {
  const sources=Math.max(0,Number(uniqueSources)||0);
  const age=Math.max(0,Number(ageMinutes)||0);
  const spread=Math.max(0,Number(spreadMinutes)||0);
  const hot=Math.max(0,Math.min(100,Number(hotScore)||0));
  const sourceBoost=Math.min(sources,8)*7;
  const recencyBoost=age<=10?34:age<=25?26:age<=45?18:age<=60?12:age<=120?4:0;
  const authorityBoost=hasOfficial?13:hasVerified?5:0;
  const velocityBoost=sources>=5&&spread<=20?18:sources>=4&&spread<=15?16:sources>=3&&spread<=10?14:sources>=3&&spread<=20?12:sources>=2&&spread<=35?6:0;
  const burst3=sources>=3&&age<=10&&spread<=10;
  const burst4=sources>=4&&age<=15&&spread<=15;
  const burst5=sources>=5&&age<=25&&spread<=20;
  const officialBurst=hasOfficial&&sources>=3&&age<=15&&spread<=20;
  const breaking=hot>=64&&(burst3||burst4||burst5||officialBurst);
  const burstBoost=breaking?(sources>=5?38:sources>=4?34:hasOfficial?32:28):(sources>=3&&age<=30&&spread<=25?9:0);
  const agePenalty=age<=60?0:age<=90?(age-60)*0.65:age<=120?19.5+(age-90)*0.9:Math.min(62,46.5+(age-120)*0.26);
  const score=hot*.75+sourceBoost+recencyBoost+authorityBoost+velocityBoost+burstBoost-agePenalty;
  return {score,sourceBoost,recencyBoost,authorityBoost,velocityBoost,burstBoost,agePenalty,breaking};
}

function serverLeadFingerprint(entry) {
  const item=entry?.item;
  if(!item)return "";
  const reports=serverClusterReports(item);
  const titles=[item.title,...reports.map((r)=>r.title)].filter(Boolean);
  const sets=titles.map((title)=>titleTokens(title)).filter((set)=>set?.size);
  const freq=new Map();
  for(const set of sets)for(const token of set)freq.set(token,(freq.get(token)||0)+1);
  const threshold=Math.max(1,Math.ceil(sets.length*.45));
  const common=[...freq.entries()].filter(([,count])=>count>=threshold)
    .sort((a,b)=>b[1]-a[1]||String(a[0]).localeCompare(String(b[0]),"he"))
    .slice(0,7).map(([token])=>token);
  const fallback=[...(titleTokens(item.title)||[])].slice(0,7);
  const identity=common.length>=2?common:fallback;
  const firstAt=Date.parse(serverClusterFirstAt(item));
  const bucket=Number.isFinite(firstAt)?Math.floor(firstAt/(20*60*1000)):0;
  return [item.category||"other",bucket,...identity].join("|").toLowerCase();
}

function selectServerPushLead(items, now=Date.now()) {
  const corroborationWindowMs=150*60*1000;
  const entries=(items||[]).map((item)=>{
    const latestAt=serverClusterLatestAt(item);
    const latestMs=Date.parse(latestAt);
    const ageMinutes=Number.isFinite(latestMs)?Math.max(0,(now-latestMs)/60000):9999;
    const reports=serverClusterReports(item);
    const recentReports=reports.filter((report)=>{
      const reportMs=Date.parse(report.publishedAt||0);
      if(!Number.isFinite(reportMs)||!Number.isFinite(latestMs))return false;
      const delta=latestMs-reportMs;
      return delta>=-5*60*1000&&delta<=corroborationWindowMs;
    });
    const uniqueSources=recentReports.length;
    const hasOfficial=recentReports.some((r)=>r.official);
    const hasVerified=recentReports.some((r)=>r.verified);
    const times=recentReports.map((r)=>Date.parse(r.publishedAt||0)).filter(Number.isFinite);
    const spreadMinutes=times.length>1?Math.max(0,Math.round((Math.max(...times)-Math.min(...times))/60000)):0;
    const hotScore=serverStoryHotScore(item,now);
    const editorial=serverLeadEditorialMetrics({uniqueSources,ageMinutes,spreadMinutes,hotScore,hasOfficial,hasVerified});
    return {item,reports,recentReports,uniqueSources,ageMinutes,latestAt,score:editorial.score,hotScore,hasOfficial,spreadMinutes,breaking:editorial.breaking,velocityBoost:editorial.velocityBoost,burstBoost:editorial.burstBoost,agePenalty:editorial.agePenalty};
  });
  const sort=(a,b)=>b.score-a.score||Date.parse(b.latestAt||0)-Date.parse(a.latestAt||0)||String(a.item?.id||a.item?.url||a.item?.title||"").localeCompare(String(b.item?.id||b.item?.url||b.item?.title||""),"he");

  // Keep the background Push selector aligned with the visible newsroom hero:
  // prefer 3+ corroborating sources for the first hour, allow 2 sources only
  // when the snapshot contains a full hour with no fresh 3-source story, then
  // retain a 3+ source story for at most three hours.
  const verified=entries.filter((e)=>e.uniqueSources>=3&&e.ageMinutes<=60).sort(sort);
  // A true multi-source burst is editorially "breaking": it may replace a
  // recently selected lead immediately. This is not a timer rotation — the
  // candidate still needs real corroboration and strong velocity.
  const breakingVerified=verified.filter((e)=>e.breaking===true&&e.ageMinutes<=25).sort(sort);
  let winner=breakingVerified[0]||verified[0]||null;
  const retainedThree=entries.filter((e)=>e.uniqueSources>=3&&e.ageMinutes>60&&e.ageMinutes<=180)
    .sort(sort);
  const observed=entries.flatMap((e)=>e.reports||[]).map((r)=>Date.parse(r?.publishedAt||0)).filter(Number.isFinite);
  const oldest=observed.length?Math.min(...observed):Infinity;
  const hasFullHour=Number.isFinite(oldest)&&oldest<=now-60*60*1000;
  if(!winner&&hasFullHour&&verified.length===0){
    winner=entries.filter((e)=>e.uniqueSources>=2&&e.ageMinutes<=60).sort(sort)[0]
      ||entries.filter((e)=>e.uniqueSources>=2&&e.ageMinutes>60&&e.ageMinutes<=180)
        .sort(sort)[0]
      ||null;
  }
  if(!winner)winner=retainedThree[0]||null;
  if(!winner)return null;
  winner.fingerprint=serverLeadFingerprint(winner);
  return winner;
}
// V217 — display remains permissive, while a guarded bridge can promote a fresh multi-source hero to Push.
// The strict selector still defines high-confidence/Breaking Push. This display
// selector is more permissive during quiet hours; V217 may later bridge only a
// fresh multi-source display winner into the autonomous Push path.
const SERVER_DISPLAY_LEAD_MAX_AGE_MS=8*60*60*1000;
function selectServerDisplayLead(items,now=Date.now(),pushWinner=null){
  // A fresh strict Push-qualified winner remains authoritative. Once it is older
  // than an hour, however, a genuinely fresher display candidate may take the
  // hero; V217 can later bridge that NEW hero to Push when it has 2+ sources.
  if(pushWinner&&Number(pushWinner.ageMinutes)<=60){pushWinner.displayReason="push-qualified-fresh";return pushWinner;}
  const corroborationWindowMs=150*60*1000;
  const entries=(items||[]).map((item)=>{
    const latestAt=serverClusterLatestAt(item);
    const latestMs=Date.parse(latestAt);
    const ageMinutes=Number.isFinite(latestMs)?Math.max(0,(now-latestMs)/60000):9999;
    const reports=serverClusterReports(item);
    const recentReports=reports.filter((report)=>{
      const reportMs=Date.parse(report?.publishedAt||0);
      if(!Number.isFinite(reportMs)||!Number.isFinite(latestMs))return false;
      const delta=latestMs-reportMs;
      return delta>=-5*60*1000&&delta<=corroborationWindowMs;
    });
    const uniqueSources=recentReports.length;
    const hasOfficial=recentReports.some((r)=>r.official);
    const hasVerified=recentReports.some((r)=>r.verified);
    const times=recentReports.map((r)=>Date.parse(r.publishedAt||0)).filter(Number.isFinite);
    const spreadMinutes=times.length>1?Math.max(0,Math.round((Math.max(...times)-Math.min(...times))/60000)):0;
    const hotScore=serverStoryHotScore(item,now);
    const editorial=serverLeadEditorialMetrics({uniqueSources,ageMinutes,spreadMinutes,hotScore,hasOfficial,hasVerified});
    return {item,reports,recentReports,uniqueSources,ageMinutes,latestAt,score:editorial.score,hotScore,hasOfficial,hasVerified,spreadMinutes,breaking:editorial.breaking,velocityBoost:editorial.velocityBoost,burstBoost:editorial.burstBoost,agePenalty:editorial.agePenalty};
  });
  const sort=(a,b)=>b.score-a.score||Date.parse(b.latestAt||0)-Date.parse(a.latestAt||0)||String(a.item?.id||a.item?.url||a.item?.title||"").localeCompare(String(b.item?.id||b.item?.url||b.item?.title||""),"he");

  // Quiet-hour display policy:
  // 1) Prefer a genuinely fresh story corroborated by 2+ publishers.
  // 2) A single OFFICIAL source may lead briefly when it is fresh enough.
  // 3) If there is no fresh option, widen the display window gradually instead
  //    of falling back to a waiting placeholder. Only the guarded V217 bridge
  //    may promote a NEW multi-source display winner to Push.
  let reason="";
  let pool=entries.filter((e)=>(e.uniqueSources>=2&&e.ageMinutes<=75)||(e.hasOfficial&&e.uniqueSources>=1&&e.ageMinutes<=45&&e.hotScore>=30)).sort(sort);
  let winner=pool[0]||null;
  if(winner)reason=winner.uniqueSources>=2?"quiet-fresh-2plus":"quiet-fresh-official";
  if(!winner){
    pool=entries.filter((e)=>(e.uniqueSources>=2&&e.ageMinutes<=180)||(e.hasOfficial&&e.uniqueSources>=1&&e.ageMinutes<=120)).sort(sort);
    winner=pool[0]||null;
    if(winner)reason="quiet-expanded";
  }
  if(!winner){
    pool=entries.filter((e)=>(e.uniqueSources>=2&&e.ageMinutes<=480)||(e.hasOfficial&&e.uniqueSources>=1&&e.ageMinutes<=360)).sort(sort);
    winner=pool[0]||null;
    if(winner)reason="quiet-reserve";
  }
  if(!winner)return null;
  winner.fingerprint=serverLeadFingerprint(winner);
  winner.displayReason=reason;
  return winner;
}

function serverLeadDisplaySummary(entry,now=Date.now(),pushQualified=false){
  const base=serverLeadPayload(entry);
  if(!base)return null;
  return {...base,receivedAt:new Date(now).toISOString(),displayOnly:true,displayReason:String(entry?.displayReason||"display"),pushQualified:pushQualified===true};
}

// V217 — the public hero is an editorial decision, not just decoration. If a
// genuinely NEW hero is fresh and corroborated by multiple independent sources,
// it may become the autonomous Push candidate even when it sits just below the
// older strict selector. This keeps headline + Push aligned without turning
// quiet-hour single-source fallbacks into notifications. After 60 minutes with
// no Push, the bridge widens modestly so a credible new multi-source lead does
// not leave subscribers silent for hours. It NEVER repeats the same story simply
// because an hour passed.
function serverDisplayLeadPushBridge(entry,lastPushedState,now=Date.now()){
  if(!entry?.item||!entry?.fingerprint)return {eligible:false,reason:"no-display-lead",minutesSinceLastPush:null};
  const sources=Math.max(0,Number(entry.uniqueSources)||0);
  const age=Math.max(0,Number(entry.ageMinutes)||0);
  const score=Math.max(0,Number(entry.score)||0);
  const hot=Math.max(0,Number(entry.hotScore)||0);
  const reason=String(entry.displayReason||"");
  const lastPushedAt=Date.parse(lastPushedState?.pushedAt||0);
  const minutesSinceLastPush=Number.isFinite(lastPushedAt)?Math.max(0,(now-lastPushedAt)/60000):Infinity;
  const probe=serverLeadPayload(entry);
  if(lastPushedState?.fingerprint&&probe&&leadPushSameStory(lastPushedState,probe)){
    return {eligible:false,reason:"same-last-pushed-story",minutesSinceLastPush};
  }
  // A single official report may be useful enough to show during a quiet hour,
  // but the user explicitly wants Push to remain multi-source by default.
  if(sources<2)return {eligible:false,reason:"single-source-display",minutesSinceLastPush};
  if(age>180)return {eligible:false,reason:"display-too-old-for-push",minutesSinceLastPush};

  // Fresh multi-source hero: the newsroom has already promoted it above the
  // stream, so let that editorial promotion drive Push as well. No cooldown is
  // imposed — a real new event may replace another headline after only minutes.
  if(age<=75&&(reason==="quiet-fresh-2plus"||sources>=3)){
    return {eligible:true,reason:"fresh-main-headline",minutesSinceLastPush};
  }

  // One-hour safety net. This is NOT an hourly timer: it only applies to a NEW
  // different hero with 2+ corroborating sources. A modest quality floor keeps
  // weak reserve stories from being promoted merely because traffic is quiet.
  if(minutesSinceLastPush>=60&&age<=150&&(reason==="quiet-expanded"||reason==="quiet-fresh-2plus")&&(score>=52||hot>=28||entry.hasOfficial===true||entry.hasVerified===true)){
    return {eligible:true,reason:"hourly-credible-main-headline",minutesSinceLastPush};
  }
  return {eligible:false,reason:"display-below-push-bridge",minutesSinceLastPush};
}


// V217 — tiered quiet-hour Push safety net. This does not create an hourly
// timer and never repeats the last pushed story. It only widens the acceptable
// window after prolonged silence when a DIFFERENT story has real multi-source
// corroboration. Breaking/fresh heroes still use the faster V217 path above.
function serverPushSafetyEntry(items,lastPushedState,now=Date.now()){
  const lastPushedAt=Date.parse(lastPushedState?.pushedAt||0);
  const minutesSinceLastPush=Number.isFinite(lastPushedAt)?Math.max(0,(now-lastPushedAt)/60000):Infinity;
  if(minutesSinceLastPush<60)return {entry:null,reason:"under-60-minutes",minutesSinceLastPush};
  const corroborationWindowMs=150*60*1000;
  const entries=(items||[]).map((item)=>{
    const latestAt=serverClusterLatestAt(item);
    const latestMs=Date.parse(latestAt);
    const ageMinutes=Number.isFinite(latestMs)?Math.max(0,(now-latestMs)/60000):9999;
    const reports=serverClusterReports(item);
    const recentReports=reports.filter((report)=>{
      const reportMs=Date.parse(report?.publishedAt||0);
      if(!Number.isFinite(reportMs)||!Number.isFinite(latestMs))return false;
      const delta=latestMs-reportMs;
      return delta>=-5*60*1000&&delta<=corroborationWindowMs;
    });
    const uniqueSources=recentReports.length;
    const hasOfficial=recentReports.some((r)=>r.official);
    const hasVerified=recentReports.some((r)=>r.verified);
    const times=recentReports.map((r)=>Date.parse(r.publishedAt||0)).filter(Number.isFinite);
    const spreadMinutes=times.length>1?Math.max(0,Math.round((Math.max(...times)-Math.min(...times))/60000)):0;
    const hotScore=serverStoryHotScore(item,now);
    const editorial=serverLeadEditorialMetrics({uniqueSources,ageMinutes,spreadMinutes,hotScore,hasOfficial,hasVerified});
    const entry={item,reports,recentReports,uniqueSources,ageMinutes,latestAt,score:editorial.score,hotScore,hasOfficial,hasVerified,spreadMinutes,breaking:editorial.breaking,velocityBoost:editorial.velocityBoost,burstBoost:editorial.burstBoost,agePenalty:editorial.agePenalty};
    entry.fingerprint=serverLeadFingerprint(entry);
    return entry;
  }).filter((e)=>e.item&&e.fingerprint&&e.uniqueSources>=2);

  const isSameLast=(entry)=>{
    if(!lastPushedState?.fingerprint)return false;
    const probe=serverLeadPayload(entry);
    return !!probe&&leadPushSameStory(lastPushedState,probe);
  };
  const sort=(a,b)=>{
    // Recency matters more in the safety net than historical source volume.
    const pa=(Number(a.score)||0)+Math.min(18,Number(a.uniqueSources||0)*2)-Math.min(30,Math.max(0,Number(a.ageMinutes||0)-60)*0.12);
    const pb=(Number(b.score)||0)+Math.min(18,Number(b.uniqueSources||0)*2)-Math.min(30,Math.max(0,Number(b.ageMinutes||0)-60)*0.12);
    return pb-pa||Date.parse(b.latestAt||0)-Date.parse(a.latestAt||0);
  };
  const freshDifferent=entries.filter((e)=>!isSameLast(e)).sort(sort);
  let pool=[]; let reason="";

  // 60–120 minutes without a lead Push: require a genuinely recent new story.
  if(minutesSinceLastPush>=60){
    pool=freshDifferent.filter((e)=>e.ageMinutes<=120&&(e.uniqueSources>=3||e.hasOfficial||e.hasVerified||e.score>=28||e.hotScore>=18)).sort(sort);
    if(pool.length)reason="hourly-multisource-safety";
  }
  // 120+ minutes: widen to three hours, still requiring 2+ sources and a
  // modest credibility/importance signal.
  if(!pool.length&&minutesSinceLastPush>=120){
    pool=freshDifferent.filter((e)=>e.ageMinutes<=180&&(e.uniqueSources>=3||e.hasOfficial||e.hasVerified||e.score>=20||e.hotScore>=12)).sort(sort);
    if(pool.length)reason="extended-multisource-safety";
  }
  // 180+ minutes: do not stay silent merely because the night is quiet. A
  // different story may be up to four hours old, but must have stronger support
  // (3+ reports, or 2+ with official/verified backing). Never push a lone item.
  if(!pool.length&&minutesSinceLastPush>=180){
    pool=freshDifferent.filter((e)=>e.ageMinutes<=240&&(e.uniqueSources>=3||(e.uniqueSources>=2&&(e.hasOfficial||e.hasVerified)))).sort(sort);
    if(pool.length)reason="long-silence-credible-story";
  }
  const winner=pool[0]||null;
  if(winner)winner.displayReason=`push-${reason}`;
  return {entry:winner,reason:winner?reason:"no-credible-new-story",minutesSinceLastPush};
}

// V217 diagnostics: show the strongest candidates even when none is selected,
// so /api/push/status explains WHY the newsroom stayed silent.
function serverPushCandidateDiagnostics(items,lastPushedState,selectedEntry,strictEntry,now=Date.now()){
  const lastPushedAt=Date.parse(lastPushedState?.pushedAt||0);
  const minutesSinceLastPush=Number.isFinite(lastPushedAt)?Math.max(0,(now-lastPushedAt)/60000):Infinity;
  const corroborationWindowMs=150*60*1000;
  const entries=(items||[]).map((item)=>{
    const latestAt=serverClusterLatestAt(item);
    const latestMs=Date.parse(latestAt);
    const ageMinutes=Number.isFinite(latestMs)?Math.max(0,(now-latestMs)/60000):9999;
    const reports=serverClusterReports(item);
    const recentReports=reports.filter((report)=>{
      const reportMs=Date.parse(report?.publishedAt||0);
      if(!Number.isFinite(reportMs)||!Number.isFinite(latestMs))return false;
      const delta=latestMs-reportMs;
      return delta>=-5*60*1000&&delta<=corroborationWindowMs;
    });
    const uniqueSources=recentReports.length;
    const hasOfficial=recentReports.some((r)=>r.official);
    const hasVerified=recentReports.some((r)=>r.verified);
    const times=recentReports.map((r)=>Date.parse(r.publishedAt||0)).filter(Number.isFinite);
    const spreadMinutes=times.length>1?Math.max(0,Math.round((Math.max(...times)-Math.min(...times))/60000)):0;
    const hotScore=serverStoryHotScore(item,now);
    const editorial=serverLeadEditorialMetrics({uniqueSources,ageMinutes,spreadMinutes,hotScore,hasOfficial,hasVerified});
    const entry={item,reports,recentReports,uniqueSources,ageMinutes,latestAt,score:editorial.score,hotScore,hasOfficial,hasVerified,spreadMinutes,breaking:editorial.breaking};
    entry.fingerprint=serverLeadFingerprint(entry);
    return entry;
  }).filter((e)=>e.item&&e.fingerprint).sort((a,b)=>b.score-a.score||Date.parse(b.latestAt||0)-Date.parse(a.latestAt||0));

  return entries.slice(0,3).map((e,index)=>{
    const probe=serverLeadPayload(e);
    const sameLast=!!lastPushedState?.fingerprint&&!!probe&&leadPushSameStory(lastPushedState,probe);
    const selected=!!selectedEntry&&String(selectedEntry.fingerprint||"")===String(e.fingerprint||"");
    const strict=!!strictEntry&&String(strictEntry.fingerprint||"")===String(e.fingerprint||"");
    let reason="below-policy-threshold";
    if(selected)reason="selected-for-push";
    else if(strict)reason="strict-qualified";
    else if(sameLast)reason="same-last-pushed-story";
    else if(e.uniqueSources<2)reason="single-source";
    else if(e.ageMinutes>240)reason="older-than-4h";
    else if(minutesSinceLastPush<60&&e.ageMinutes>75)reason="waiting-for-60m-safety-window";
    else if(minutesSinceLastPush>=60&&e.ageMinutes<=120)reason="eligible-window-but-quality-lower";
    else if(minutesSinceLastPush>=120&&e.ageMinutes<=180)reason="extended-window-but-quality-lower";
    else if(minutesSinceLastPush>=180&&e.ageMinutes<=240)reason="long-silence-window-but-support-lower";
    return {rank:index+1,title:serverPublicHeadline(e.item||{})||"(לא פורסם: כותרת מקור חסרה)",fingerprint:e.fingerprint,sources:e.uniqueSources,ageMinutes:Math.max(0,Math.round(e.ageMinutes)),score:Math.max(0,Math.round(Number(e.score)||0)),hotScore:Math.max(0,Math.round(Number(e.hotScore)||0)),spreadMinutes:Math.max(0,Math.round(Number(e.spreadMinutes)||0)),official:e.hasOfficial===true,verified:e.hasVerified===true,breaking:e.breaking===true,selectedForPush:selected,strictQualified:strict,sameAsLastPushed:sameLast,reason};
  });
}

function cleanPushTitle(value) {
  return String(value||"").replace(/<[^>]*>/g," ").replace(/&quot;/g,'"').replace(/&amp;/g,'&').replace(/\s+/g," ").trim().slice(0,150);
}

function serverLeadPayload(entry) {
  if(!entry?.item||!entry.fingerprint)return null;
  const item=entry.item;
  const publicTitle=serverPublicHeadline(item);
  if(!publicHeadlineUseful(publicTitle))return null;
  const sources=entry.recentReports?.length?entry.recentReports:serverClusterReports(item);
  const target=sources.find((s)=>s.sourceKind==="site"&&s.url)||sources.find((s)=>s.url)||item;
  const hasOfficial=sources.some((s)=>s.official);
  return {
    fingerprint:entry.fingerprint,
    title:publicTitle,
    body:`${entry.uniqueSources} מקורות מדווחים${hasOfficial?" · כולל מקור רשמי":""}`,
    url:"/",
    sources:entry.uniqueSources,
    official:hasOfficial,
    at:entry.latestAt||new Date().toISOString(),
    firstAt:serverClusterFirstAt(item),
    generatedAt:new Date().toISOString(),
    origin:"background",
    textPolicy:"source-original-title-v251",
    breaking:entry.breaking===true,
    editorialScore:Math.round(Number(entry.score)||0),
    hotScore:Math.round(Number(entry.hotScore)||0),
    spreadMinutes:Math.max(0,Math.round(Number(entry.spreadMinutes)||0)),
    ageMinutes:Math.max(0,Math.round(Number(entry.ageMinutes)||0))
  };
}

// V214 — keep a compact FULL presentation snapshot beside the Push summary.
// The Push payload intentionally stays small and unchanged. This separate object
// lets a newly opened browser render the exact server-verified newsroom cluster
// (media, sources, timeline and updates) even when its live shard merge is
// temporarily incomplete or cannot reconstruct the same cluster locally.
function serverLeadDisplaySnapshot(entry){
  if(!entry?.item||!entry?.fingerprint)return null;
  const item=entry.item||{};
  const publicTitle=serverPublicHeadline(item);
  if(!publicHeadlineUseful(publicTitle))return null;
  const cleanReport=(row={})=>publicNewsReport(row,String(row?.category||item?.category||"other"));
  const reports=serverClusterReports(item).slice(0,12).map(cleanReport);
  const recent=(Array.isArray(entry.recentReports)?entry.recentReports:reports).slice(0,12).map(cleanReport);
  const updates=(Array.isArray(item?.updates)?item.updates:reports).slice(-12).map(cleanReport);
  const base=cleanReport(item);
  const displayItem={
    ...base,
    title:publicTitle,
    displayTitle:publicTitle,
    preview:"",
    imageUrl:null,imageCredit:"",imageCreator:"",imageLicense:"",imageLicenseUrl:"",imageLandingUrl:"",
    reportCount:Math.max(1,Math.min(100,Number(item?.reportCount)||reports.length||1)),
    firstReportAt:String(item?.firstReportAt||serverClusterFirstAt(item)||base.publishedAt||"").slice(0,64),
    latestReportAt:String(item?.latestReportAt||entry.latestAt||base.publishedAt||"").slice(0,64),
    hotScore:Number.isFinite(Number(item?.hotScore))?Math.max(0,Math.min(100,Number(item.hotScore))):undefined,
    related:reports,
    updates
  };
  return {
    fingerprint:String(entry.fingerprint||"").slice(0,220),
    textPolicy:"source-original-title-v251",
    item:displayItem,
    reports,
    recentReports:recent,
    uniqueSources:Math.max(1,Math.min(100,Number(entry.uniqueSources)||recent.length||reports.length||1)),
    ageMinutes:Math.max(0,Number(entry.ageMinutes)||0),
    latestAt:String(entry.latestAt||displayItem.latestReportAt||new Date().toISOString()).slice(0,64),
    score:Number(entry.score)||0,
    hotScore:Number(entry.hotScore)||0,
    hasOfficial:entry.hasOfficial===true||recent.some((r)=>r.official),
    spreadMinutes:Math.max(0,Number(entry.spreadMinutes)||0),
    leadMode:Number(entry.uniqueSources)>=3?"verified":"developing",
    savedAt:new Date().toISOString()
  };
}

// V214 — presentation-only recovery for a recently verified lead. A deploy can
// happen during a quiet-news period where no NEW <=3h winner exists, while
// lead.latest is still within its three-hour verification-retention window. In
// that case reconstruct the same story from the already collected 30h newsroom
// rows so the browser receives the complete cluster. This function never calls
// /lead and therefore cannot enqueue or replay a Push.
function serverRecoverDisplayEntryForLatest(items=[], latest=null, now=Date.now()){
  if(!latest?.fingerprint||!latest?.title)return null;
  const acceptedAt=Date.parse(latest?.receivedAt||latest?.generatedAt||latest?.at||0);
  const acceptedAge=Number.isFinite(acceptedAt)?now-acceptedAt:Infinity;
  if(acceptedAge < -5*60*1000 || acceptedAge > 3*60*60*1000)return null;
  const rows=[];
  for(const item of Array.isArray(items)?items:[]){
    const reports=serverClusterReports(item);
    const latestAt=serverClusterLatestAt(item);
    const latestMs=Date.parse(latestAt);
    const recentReports=reports.filter((report)=>{
      const reportMs=Date.parse(report?.publishedAt||0);
      if(!Number.isFinite(reportMs)||!Number.isFinite(latestMs))return false;
      const delta=latestMs-reportMs;
      return delta>=-5*60*1000&&delta<=150*60*1000;
    });
    if(recentReports.length<2)continue;
    const uniqueSources=recentReports.length;
    const hasOfficial=recentReports.some((r)=>r.official);
    const hasVerified=recentReports.some((r)=>r.verified);
    const times=recentReports.map((r)=>Date.parse(r.publishedAt||0)).filter(Number.isFinite);
    const spreadMinutes=times.length>1?Math.max(0,Math.round((Math.max(...times)-Math.min(...times))/60000)):0;
    const ageMinutes=Number.isFinite(latestMs)?Math.max(0,(now-latestMs)/60000):9999;
    const hotScore=serverStoryHotScore(item,now);
    const editorial=serverLeadEditorialMetrics({uniqueSources,ageMinutes,spreadMinutes,hotScore,hasOfficial,hasVerified});
    const entry={item,reports,recentReports,uniqueSources,ageMinutes,latestAt,score:editorial.score,hotScore,hasOfficial,spreadMinutes,breaking:editorial.breaking,velocityBoost:editorial.velocityBoost,burstBoost:editorial.burstBoost,agePenalty:editorial.agePenalty};
    entry.fingerprint=serverLeadFingerprint(entry);
    const probe={fingerprint:entry.fingerprint,title:serverPublicHeadline(item||{}),firstAt:serverClusterFirstAt(item),at:latestAt};
    if(!leadPushSameStory(latest,probe))continue;
    const exact=String(entry.fingerprint||"")===String(latest.fingerprint||"");
    const timeDistance=Math.abs((Date.parse(latest?.at||0)||0)-(latestMs||0));
    rows.push({entry,exact,timeDistance});
  }
  rows.sort((a,b)=>Number(b.exact)-Number(a.exact)||a.timeDistance-b.timeDistance||Number(b.entry.uniqueSources)-Number(a.entry.uniqueSources));
  const recovered=rows[0]?.entry||null;
  if(recovered)recovered.fingerprint=String(latest.fingerprint||recovered.fingerprint||"");
  return recovered;
}

const BACKGROUND_NEWS_ORIGIN="https://koteretplus.com";
const BACKGROUND_SHARD_GROUPS=[["sites-1","sites-3","telegram-2"],["sites-2","telegram-1","telegram-3"]];
const PUSH_SHARD_COLLECTOR_PREFIX="koteret-plus-news-shard-v233";

function flattenNewsPayloadRows(payloads=[]){
  const rows=[],seen=new Set();
  for(const payload of payloads){
    for(const item of Array.isArray(payload?.items)?payload.items:[]){
      for(const row of [{...item,related:undefined},...(Array.isArray(item?.related)?item.related:[])]){
        const key=String(row?.url||row?.id||`${row?.sourceId||""}|${row?.title||""}|${row?.publishedAt||""}`);
        if(!key||seen.has(key))continue;
        seen.add(key);rows.push(row);
      }
    }
  }
  return rows;
}

async function readBackgroundShardPayload(shard){
  try{
    const key=internalNewsCacheKey(shard,false);
    const hit=await caches.default.match(key);
    if(!hit)return null;
    const payload=await hit.json();
    const generated=Date.parse(payload?.generatedAt||0);
    if(!Number.isFinite(generated)||Date.now()-generated>2*60*60*1000)return null;
    return payload;
  }catch{return null;}
}

function pushShardCollectorStub(env,shard){
  if(!env?.PUSH_HUB)return null;
  return env.PUSH_HUB.getByName(`${PUSH_SHARD_COLLECTOR_PREFIX}:${shard}`);
}

async function collectBackgroundShardDirect(shard,env){
  if(!ESCALATION_SHARDS.includes(shard))throw new Error("INVALID_SHARD");
  const shardSources=getShardSources(shard);
  const started=Date.now();
  const retryBudget={remaining:1};
  // This function deliberately has NO Cache API dependency. It runs inside a
  // dedicated Durable Object invocation for this shard, so every shard gets its
  // own outbound-connection/subrequest budget even when no browser is open.
  const settled=await fetchSourcesWithLimit(shardSources,4,retryBudget,true);
  const rawItems=settled.flatMap((result)=>Array.isArray(result?.items)?result.items:[]);
  const now=Date.now(),cutoff=now-30*60*60*1000;
  const sourceHealth=summarizeSourceHealth(settled,now,cutoff);
  const failedSources=settled.filter((result)=>result?.error).map((result)=>({id:result.source.id,name:result.source.name,error:result.error}));
  const respondingSources=settled.filter((result)=>!result?.error).length;

  // V203: an empty shard is not the same thing as a failed shard. sites-3 is
  // mostly HTML/JSON-LD and official pages; those origins can answer HTTP 200
  // while exposing no parseable/recent article rows at that moment. V200/V201
  // collapsed that valid "fresh but empty" state into ALL_SOURCES_FAILED, which
  // made the autonomous background cycle report 5/6 even though the collector
  // had actually reached its publishers. Only a real all-request failure is a
  // collector failure. A successfully collected shard with no recent rows is
  // returned as a fresh empty payload and contributes no stories to lead choice.
  if(!respondingSources)throw new Error("ALL_SOURCE_REQUESTS_FAILED");

  const recent=rawItems.filter((item)=>{
    const t=Date.parse(item?.publishedAt||0);
    return Number.isFinite(t)&&t>=cutoff&&t<=now+10*60*1000;
  }).map((item)=>({...item,category:classify(item)})).sort((a,b)=>Date.parse(b.publishedAt)-Date.parse(a.publishedAt));
  const clustered=recent.length?clusterItems(recent).slice(0,shard.startsWith("telegram")?220:180):[];
  const generatedAt=new Date().toISOString();
  return {
    generatedAt,
    snapshotId:stableId(`${shard}|push-v233|${generatedAt}|${clustered.slice(0,12).map((item)=>item.id).join("|")}`),
    refreshAfterSeconds:30,
    shard,
    stale:false,
    partial:failedSources.length>0,
    servedFromCache:false,
    tookMs:Date.now()-started,
    items:clustered,
    sources:sourceHealth,
    stats:{configuredSources:SOURCES.length,configuredShardSources:shardSources.length,attemptedSources:settled.length,respondingSources,rawItems:rawItems.length,recentItems:recent.length,items:clustered.length,failedSources:failedSources.length,retriesUsed:1-retryBudget.remaining,healthySources:sourceHealth.filter((source)=>source.healthStatus==="healthy").length,degradedSources:sourceHealth.filter((source)=>source.healthStatus==="degraded").length,offlineSources:sourceHealth.filter((source)=>source.healthStatus==="offline").length},
    failures:failedSources.slice(0,12)
  };
}

function backgroundDeadline(promise, timeoutMs, label="BACKGROUND_TIMEOUT") {
  let timer;
  const timeoutPromise=new Promise((_,reject)=>{
    timer=setTimeout(()=>reject(new Error(label)),Math.max(1000,Number(timeoutMs)||10000));
  });
  return Promise.race([promise,timeoutPromise]).finally(()=>clearTimeout(timer));
}

function backgroundMonitorRank(state){
  return state==="complete"?3:state==="failed"?2:1;
}
async function storeBackgroundMonitor(storage,input={},existingSnapshot=undefined){
  const nowIso=new Date().toISOString();
  const row={
    state:["running","complete","failed"].includes(String(input?.state||""))?String(input.state):"running",
    phase:String(input?.phase||"unknown").slice(0,80),
    tickStartedAt:String(input?.tickStartedAt||"").slice(0,80),
    elapsedMs:Math.max(0,Number(input?.elapsedMs)||0),
    freshShards:Math.max(0,Math.min(ESCALATION_SHARDS.length,Number(input?.freshShards)||0)),
    collectorFailures:input?.collectorFailures&&typeof input.collectorFailures==="object"?input.collectorFailures:{},
    error:String(input?.error||"").slice(0,260),
    at:nowIso,
    version:"253.0.1"
  };
  // V237: callers that already read the monitor may pass that exact snapshot.
  // This preserves ordering/rank safeguards while avoiding a duplicate Storage read.
  const existing=existingSnapshot===undefined?await storage.get("push.backgroundMonitor"):existingSnapshot;
  const incomingTick=Date.parse(row.tickStartedAt||0);
  const existingTick=Date.parse(existing?.tickStartedAt||0);
  // V234: monitor writes may arrive out of order because the Cron wrapper and
  // PushHub run in different invocations. Never let an older tick overwrite a
  // newer one, and never downgrade COMPLETE to a delayed timeout/failure from
  // the same tick. A late COMPLETE is allowed to recover a prior FAILED state.
  if(Number.isFinite(incomingTick)&&Number.isFinite(existingTick)){
    if(incomingTick<existingTick)return existing;
    if(incomingTick===existingTick&&backgroundMonitorRank(row.state)<backgroundMonitorRank(existing?.state))return existing;
  }
  if(existing?.startedAt&&(!Number.isFinite(incomingTick)||!Number.isFinite(existingTick)||incomingTick===existingTick))row.startedAt=existing.startedAt;
  else row.startedAt=row.tickStartedAt||row.at;
  await storage.put("push.backgroundMonitor",row);
  if(row.state==="failed")await storage.put("push.backgroundLastError",row);
  return row;
}

async function fetchBackgroundShardIsolated(env,shard,tickStartedAt=""){
  const stub=pushShardCollectorStub(env,shard);
  if(!stub)throw new Error("PUSH_HUB_NOT_BOUND");
  // V233: a single collector is never allowed to hold the whole Cron cycle.
  // The source-level timer above should normally finish first; this is a second
  // circuit breaker for DO/runtime/network edge cases.
  const response=await backgroundDeadline(
    stub.fetch("https://push.internal/collect-news-shard",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({shard,tickStartedAt})}),
    12000,
    `SHARD_DO_TIMEOUT_${shard}`
  );
  if(!response.ok){
    let detail="";try{detail=String((await response.json())?.error||"");}catch{}
    throw new Error(`SHARD_DO_${response.status}${detail?`_${detail}`:""}`);
  }
  const data=await response.json();
  const payload=data?.payload;
  const generated=Date.parse(payload?.generatedAt||0);
  if(!payload||!Array.isArray(payload.items)||payload.stale===true||payload.servedFromCache===true||!Number.isFinite(generated)||Date.now()-generated>5*60*1000)throw new Error("INVALID_SHARD_DO_PAYLOAD");
  return payload;
}

async function fetchBackgroundShardIsolatedRaw(env,shard,tickStartedAt=""){
  const stub=pushShardCollectorStub(env,shard);
  if(!stub)throw new Error("PUSH_HUB_NOT_BOUND");
  // V236 CPU guard: keep the every-minute collector payload serialized while
  // it crosses the thin Cron orchestrator. PushHub parses it once where the
  // newsroom/lead logic already runs.
  const response=await backgroundDeadline(
    stub.fetch("https://push.internal/collect-news-shard",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({shard,tickStartedAt,rawPayload:true})}),
    12000,
    `SHARD_DO_TIMEOUT_${shard}`
  );
  if(!response.ok){
    let detail="";try{detail=String((await response.json())?.error||"");}catch{}
    throw new Error(`SHARD_DO_${response.status}${detail?`_${detail}`:""}`);
  }
  const generated=Date.parse(response.headers.get("X-KP-Generated-At")||0);
  const stale=response.headers.get("X-KP-Stale")==="1";
  const servedFromCache=response.headers.get("X-KP-Served-From-Cache")==="1";
  if(stale||servedFromCache||!Number.isFinite(generated)||Date.now()-generated>5*60*1000)throw new Error("INVALID_SHARD_DO_PAYLOAD");
  const raw=await response.text();
  if(!raw||raw[0]!=="{"||raw[raw.length-1]!=="}")throw new Error("INVALID_SHARD_DO_PAYLOAD");
  return raw;
}

async function refreshBackgroundNewsShardsRaw(env,ctx,shards=[],tickStartedAt=""){
  const fresh=new Map(),failures={};
  await Promise.all(shards.map(async(shard)=>{
    try{
      const raw=await fetchBackgroundShardIsolatedRaw(env,shard,tickStartedAt);
      fresh.set(shard,raw);
    }catch(error){
      failures[shard]=String(error?.message||error);
      console.warn(`V237 DO background shard ${shard} failed`,failures[shard]);
    }
  }));
  Object.defineProperty(fresh,"failures",{value:failures,enumerable:false});
  return fresh;
}

async function refreshBackgroundNewsShards(env,ctx,shards=[],tickStartedAt=""){
  const fresh=new Map(),failures={};
  // V200: fan out to six DIFFERENT Durable Object instances. The scheduled
  // Worker only performs six internal DO calls; publisher fetches happen inside
  // the shard DO invocations, each with an independent network budget. This is
  // fully autonomous and does not recurse through the public site/domain.
  await Promise.all(shards.map(async(shard)=>{
    try{
      const payload=await fetchBackgroundShardIsolated(env,shard,tickStartedAt);
      fresh.set(shard,payload);
    }catch(error){
      failures[shard]=String(error?.message||error);
      console.warn(`V200 DO background shard ${shard} failed`,failures[shard]);
    }
  }));
  Object.defineProperty(fresh,"failures",{value:failures,enumerable:false});
  return fresh;
}

async function collectServerRecentNewsContext(){
  // V236: escalation consumes recent rows only. This is the exact pre-cluster
  // portion of collectServerPushContext, without computing an unused lead.
  const now=Date.now(),cutoff=now-48*60*60*1000;
  const payloads=[];
  for(const shard of ESCALATION_SHARDS){
    const payload=await readBackgroundShardPayload(shard);
    if(payload)payloads.push(payload);
  }
  const recent=flattenNewsPayloadRows(payloads).filter((item)=>{
    const t=Date.parse(item?.publishedAt||0);
    return Number.isFinite(t)&&t>=cutoff&&t<=now+10*60*1000;
  });
  return {recent,now,shards:payloads.length};
}

async function collectServerPushContext(env,ctx,{refresh=true}={}) {
  const now=Date.now(),cutoff=now-30*60*60*1000;
  const minute=Math.floor(now/60000);
  // Refresh three small shards per ordinary Cron. All six source shards are
  // refreshed across two active minutes; every fifth minute is reserved for
  // escalation/official/OSINT work so the two fetch sets never stack.
  const activeTick=minute-Math.floor(minute/5);
  const group=BACKGROUND_SHARD_GROUPS[((activeTick%2)+2)%2];
  const fresh=refresh?await refreshBackgroundNewsShards(env,ctx,group):new Map();
  const payloads=[];
  for(const shard of ESCALATION_SHARDS){
    const payload=fresh.get(shard)||await readBackgroundShardPayload(shard);
    if(payload)payloads.push(payload);
  }
  const recent=flattenNewsPayloadRows(payloads).filter((item)=>{
    const t=Date.parse(item?.publishedAt||0);
    return Number.isFinite(t)&&t>=cutoff&&t<=now+10*60*1000;
  }).map((item)=>({...item,category:classify(item)})).sort((a,b)=>Date.parse(b.publishedAt)-Date.parse(a.publishedAt));
  if(!recent.length)return {entry:null,recent:[],now,shards:payloads.length,refreshed:[...fresh.keys()]};
  const clustered=clusterItems(recent);
  return {entry:selectServerPushLead(clustered,now),recent,now,shards:payloads.length,refreshed:[...fresh.keys()]};
}
async function collectServerPushLead(env,ctx) { return (await collectServerPushContext(env,ctx)).entry; }

async function runBackgroundEscalationFromNews(env,newsContext,orefSnapshot=null) {
  // Every five minutes the scheduled Worker refreshes the escalation snapshot
  // even when no browser has /escalation open. The rotating six-shard news
  // snapshots are reused from the hot-story monitor. External OSINT is rotated in
  // three five-minute groups, so each family stays on roughly a 15-minute cadence
  // without stacking the whole external set into one scheduled invocation.
  try{
    const claim=await escalationHubCall(env,"/escalation/claim","POST",{background:true});
    if(!claim?.claimed)return;
    let external=claim.external||null;
    const externalGroup=Math.floor(Date.now()/(5*60*1000))%3;
    const fresh=await collectExternalEscalationSignalGroup(externalGroup);
    external=mergeEscalationExternal(claim.external,fresh);
    const cacheData=newsContext?.news?newsContext:{rows:(await collectServerRecentNewsContext()).recent};
    const [oref,idfWeb,nscWeb]=await Promise.all([orefSnapshot?.ok?Promise.resolve(orefSnapshot):fetchOrefForEscalation(),fetchIdfOfficialForEscalation(),fetchNscOfficialForEscalation()]);
    const localSignals={news:cacheData.news||scoreKoteretNews(cacheData),official:scoreOfficialSignal(cacheData,oref,idfWeb,nscWeb)};
    const payload={signals:{...localSignals,...(external?.signals||{})},experimental:external?.experimental||{},external,externalUpdatedAt:external?.updatedAt||claim.externalUpdatedAt||null,collectedAt:new Date().toISOString(),background:true};
    await escalationHubCall(env,"/escalation/snapshot","POST",payload);
  }catch(error){console.warn("V167 scheduled escalation monitor failed",error);}
}

async function runBackgroundPushMonitor(env, ctx) {
  const stub=pushHubStub(env);
  if(!stub)return;
  const tickStartedAt=new Date().toISOString();
  const startedMs=Date.now();
  let phase="heartbeat";
  const report=async(state,extra={})=>{
    try{
      await backgroundDeadline(stub.fetch("https://push.internal/background-monitor",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({tickStartedAt,state,phase,elapsedMs:Date.now()-startedMs,...extra})
      }),2500,"BACKGROUND_MONITOR_TIMEOUT");
    }catch{}
  };
  try {
    const minute=Math.floor(Date.now()/60000);
    await backgroundDeadline(stub.fetch("https://push.internal/background-heartbeat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({tickStartedAt})}),2500,"BACKGROUND_HEARTBEAT_TIMEOUT").catch(()=>{});

    phase="collectors";
    const fresh=await refreshBackgroundNewsShardsRaw(env,ctx,ESCALATION_SHARDS,tickStartedAt);
    // V237: heartbeat already marks this tick RUNNING, and any later failure is
    // persisted by report("failed"). Avoid a second diagnostics-only DO request
    // after collectors; /background-news records the full shard/failure status.

    // V236: assemble the PushHub request from already serialized collector JSON.
    // This removes six large JSON.parse operations and one large JSON.stringify
    // from the 10ms scheduled Worker, without changing the object PushHub sees.
    const shardJson=[...fresh.entries()].map(([shard,raw])=>`${JSON.stringify(shard)}:${raw}`).join(",");
    const backgroundBody=`{"withEscalation":${minute%5===0},"shards":{${shardJson}},"collectorFailures":${JSON.stringify(fresh.failures||{})},"generatedAt":${JSON.stringify(new Date().toISOString())},"tickStartedAt":${JSON.stringify(tickStartedAt)},"expectedShards":${ESCALATION_SHARDS.length}}`;
    phase="background-news";
    const backgroundResponse=await backgroundDeadline(
      stub.fetch("https://push.internal/background-news",{method:"POST",headers:{"Content-Type":"application/json"},body:backgroundBody}),
      15000,
      "BACKGROUND_NEWS_TIMEOUT"
    );
    if(!backgroundResponse.ok)throw new Error(`BACKGROUND_NEWS_HTTP_${backgroundResponse.status}`);
    // On escalation ticks, reuse the newsroom analysis from this response.

    // V237: /background-news already persists the COMPLETE monitor state inside
    // PushHub after the lead decision. Do not send a second identical DO request
    // from the Cron wrapper. This removes one DO request + monitor read/write per
    // minute while preserving the exact newsroom success signal.
    phase="complete";

    // OREF remains independent. A successful result is reused by the five-minute
    // escalation pass in this SAME Cron invocation; on OREF failure escalation
    // keeps its original independent fallback fetch.
    let orefSnapshot=null;
    try{
      const controller=new AbortController();
      const timer=setTimeout(()=>controller.abort("oref_timeout"),3500);
      try{
        const r=await fetch("https://www.oref.org.il/WarningMessages/alert/alerts.json",{signal:controller.signal,headers:{"Accept":"application/json,text/plain,*/*","Referer":"https://www.oref.org.il/","X-Requested-With":"XMLHttpRequest","User-Agent":"Mozilla/5.0 (compatible; KoteretPlus/234.0; +https://www.oref.org.il/)"},cf:{cacheEverything:true,cacheTtl:4}});
        if(r.ok){const raw=(await r.text()).replace(/^\uFEFF/,"").trim(),parsed=raw&&raw!=="null"?JSON.parse(raw):null,alerts=normalizeOrefCurrentAlerts(parsed);orefSnapshot={ok:true,alerts};if(alerts.length)await queueOrefAlerts(env,alerts);}
      }finally{clearTimeout(timer);}
    }catch(error){console.warn("Scheduled OREF push monitor failed",error);}

    if(minute%5===0){
      try{const result=await backgroundResponse.json().catch(()=>null);await runBackgroundEscalationFromNews(env,result?.newsContext,orefSnapshot);}
      catch(error){console.warn("Scheduled escalation monitor failed",error);}
    }
  } catch(error) {
    const message=String(error?.message||error);
    console.warn("V237 scheduled push monitor failed",phase,message);
    await report("failed",{error:message});
  }
}

function bytesToBase64Url(bytes) {
  let binary="";
  const arr=bytes instanceof Uint8Array?bytes:new Uint8Array(bytes);
  for(let i=0;i<arr.length;i++)binary+=String.fromCharCode(arr[i]);
  return btoa(binary).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"");
}

function stringToBase64Url(value) {
  return bytesToBase64Url(new TextEncoder().encode(String(value)));
}

function base64UrlToBytes(value) {
  const padded=String(value).replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-String(value).length%4)%4);
  const binary=atob(padded);
  return Uint8Array.from(binary,(c)=>c.charCodeAt(0));
}

async function sha256Base64Url(value) {
  return bytesToBase64Url(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(String(value))));
}

async function ensureVapidKeys(storage) {
  let stored=await storage.get("vapid.keys");
  if(stored?.privateJwk&&stored?.publicKey)return stored;
  const pair=await crypto.subtle.generateKey({name:"ECDSA",namedCurve:"P-256"},true,["sign","verify"]);
  const privateJwk=await crypto.subtle.exportKey("jwk",pair.privateKey);
  const publicJwk=await crypto.subtle.exportKey("jwk",pair.publicKey);
  const publicKey=bytesToBase64Url(new Uint8Array([4,...base64UrlToBytes(publicJwk.x),...base64UrlToBytes(publicJwk.y)]));
  stored={privateJwk,publicKey,createdAt:new Date().toISOString()};
  await storage.put("vapid.keys",stored);
  return stored;
}

async function vapidAuthorization(endpoint,keys) {
  const audience=new URL(endpoint).origin;
  const now=Math.floor(Date.now()/1000);
  const header=stringToBase64Url(JSON.stringify({typ:"JWT",alg:"ES256"}));
  const payload=stringToBase64Url(JSON.stringify({aud:audience,exp:now+12*60*60,sub:PUSH_VAPID_SUBJECT}));
  const unsigned=`${header}.${payload}`;
  const privateKey=await crypto.subtle.importKey("jwk",keys.privateJwk,{name:"ECDSA",namedCurve:"P-256"},false,["sign"]);
  const signature=await crypto.subtle.sign({name:"ECDSA",hash:"SHA-256"},privateKey,new TextEncoder().encode(unsigned));
  return `vapid t=${unsigned}.${bytesToBase64Url(signature)}, k=${keys.publicKey}`;
}

function concatPushBytes(...parts) {
  const arrays=parts.map((part)=>part instanceof Uint8Array?part:new Uint8Array(part));
  const size=arrays.reduce((sum,part)=>sum+part.byteLength,0);
  const out=new Uint8Array(size);let offset=0;
  for(const part of arrays){out.set(part,offset);offset+=part.byteLength;}
  return out;
}

async function pushHkdf(ikm,salt,info,length) {
  const key=await crypto.subtle.importKey("raw",ikm,"HKDF",false,["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({name:"HKDF",hash:"SHA-256",salt,info},key,length*8));
}

async function encryptWebPushPayload(subscription,payloadText) {
  const uaPublic=base64UrlToBytes(subscription?.keys?.p256dh||"");
  const authSecret=base64UrlToBytes(subscription?.keys?.auth||"");
  if(uaPublic.byteLength!==65||authSecret.byteLength<16)throw new Error("push_subscription_keys_missing");

  const uaKey=await crypto.subtle.importKey("raw",uaPublic,{name:"ECDH",namedCurve:"P-256"},false,[]);
  const asPair=await crypto.subtle.generateKey({name:"ECDH",namedCurve:"P-256"},true,["deriveBits"]);
  const asPublic=new Uint8Array(await crypto.subtle.exportKey("raw",asPair.publicKey));
  const shared=new Uint8Array(await crypto.subtle.deriveBits({name:"ECDH",public:uaKey},asPair.privateKey,256));
  const encoder=new TextEncoder();
  const keyInfo=concatPushBytes(encoder.encode("WebPush: info"),new Uint8Array([0]),uaPublic,asPublic);
  const ikm=await pushHkdf(shared,authSecret,keyInfo,32);
  const salt=crypto.getRandomValues(new Uint8Array(16));
  const cek=await pushHkdf(ikm,salt,encoder.encode("Content-Encoding: aes128gcm\0"),16);
  const nonce=await pushHkdf(ikm,salt,encoder.encode("Content-Encoding: nonce\0"),12);
  const plaintext=encoder.encode(String(payloadText||""));
  if(plaintext.byteLength>3800)throw new Error("push_payload_too_large");
  const padded=concatPushBytes(plaintext,new Uint8Array([2]));
  const aesKey=await crypto.subtle.importKey("raw",cek,{name:"AES-GCM"},false,["encrypt"]);
  const cipher=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:nonce,tagLength:128},aesKey,padded));
  const rs=new Uint8Array(4);new DataView(rs.buffer).setUint32(0,4096,false);
  const header=concatPushBytes(salt,rs,new Uint8Array([asPublic.byteLength]),asPublic);
  return concatPushBytes(header,cipher);
}

function compactPushPayload(notification={}) {
  // V200: use the Declarative Web Push standard envelope. Safari/iOS 18.4+
  // can display this notification even if Service Worker JavaScript is unable
  // to run in time. Older browsers still receive the same encrypted JSON and
  // sw.js reads the koteret metadata below, so this remains backwards compatible.
  const fingerprint=String(notification?.fingerprint||"").slice(0,220);
  const kind=String(notification?.kind||"push").slice(0,30);
  const title=cleanPushTitle(notification?.title||"")||"כותרת פלוס";
  const body=cleanPushBody(notification?.body||"")||"עדכון חדש מכותרת פלוס";
  const url=safePushPath(notification?.url||"/");
  const at=notification?.at||notification?.createdAt||new Date().toISOString();
  let navigate=PUBLIC_SITE_ORIGIN+url;
  try{navigate=new URL(url,PUBLIC_SITE_ORIGIN).toString();}catch{}
  return JSON.stringify({
    web_push:8030,
    notification:{title,lang:"he",dir:"rtl",body,navigate,silent:false,app_badge:"1",tag:pushTopicHeader(notification),renotify:false},
    koteret:{fingerprint,kind,url,at}
  });
}

function pushTopicHeader(notification={}) {
  // RFC 8030 Topic lets the push service collapse retries of THIS exact event,
  // without collapsing different newsroom stories.
  return `kp-${pushIdentityHash(String(notification?.fingerprint||"push"))}`.slice(0,32);
}
function isTransientPushStatus(status){
  const n=Number(status||0);
  return !n||n===408||n===425||n===429||n>=500;
}

async function sendEmptyWebPush(subscription,keys,notification={}) {
  const endpoint=String(subscription?.endpoint||"");
  if(!/^https:\/\//i.test(endpoint))return {ok:false,status:400,mode:"empty"};
  const authorization=await vapidAuthorization(endpoint,keys);
  const response=await fetch(endpoint,{method:"POST",headers:{Authorization:authorization,TTL:"900",Urgency:"high",Topic:pushTopicHeader(notification)},body:null});
  return {ok:response.ok,status:response.status,mode:"empty"};
}

function isAppleWebPushEndpoint(endpoint="") {
  try{return /(^|\.)push\.apple\.com$/i.test(new URL(String(endpoint||"")).hostname);}catch{return false;}
}
async function pushProviderError(response) {
  if(!response||response.ok)return {reason:"",detail:"",apnsId:""};
  let detail="",reason="";
  try{detail=(await response.clone().text()).slice(0,500);}catch{}
  try{const parsed=detail?JSON.parse(detail):null;reason=String(parsed?.reason||parsed?.error||"").slice(0,120);}catch{}
  return {reason,detail,apnsId:String(response.headers?.get?.("apns-id")||"").slice(0,120)};
}
async function sendWebPush(subscription,keys,notification) {
  const endpoint=String(subscription?.endpoint||"");
  if(!/^https:\/\//i.test(endpoint))return {ok:false,status:400,mode:"payload",reason:"InvalidEndpoint"};
  try{
    const authorization=await vapidAuthorization(endpoint,keys);
    const body=await encryptWebPushPayload(subscription,compactPushPayload(notification));
    const apple=isAppleWebPushEndpoint(endpoint);
    // Apple APNs validates every optional Web Push header strictly. V197 — the
    // last sender known to be accepted by Apple — did not send Topic. V198+
    // added Topic and all three iOS subscriptions began returning HTTP 400 while
    // Chrome/Android continued to accept the exact same payload. Keep Apple on
    // the minimal RFC 8030/8291 request; server/device fingerprints already give
    // us stronger duplicate protection without relying on provider-side Topic.
    const headers={Authorization:authorization,TTL:"900","Content-Encoding":"aes128gcm","Content-Type":"application/octet-stream"};
    if(!apple){headers.Urgency="high";headers.Topic=pushTopicHeader(notification);}
    const response=await fetch(endpoint,{method:"POST",headers,body});
    const provider=response.ok?{reason:"",detail:"",apnsId:String(response.headers?.get?.("apns-id")||"").slice(0,120)}:await pushProviderError(response);
    return {ok:response.ok,status:response.status,mode:"payload",provider:apple?"apple":"webpush",...provider};
  }catch(error){
    console.warn("Encrypted Web Push failed",String(error?.message||error));
    return {ok:false,status:0,mode:"payload",error:String(error?.message||error)};
  }
}

async function sendWebPushReliable(subscription,keys,notification) {
  // One short retry for transient push-service failures. A successful first
  // request is never retried. If the provider accepted a request but the reply
  // was lost, the Service Worker fingerprint/content guards still prevent a
  // second visible notification on the device.
  let first;
  try{first=await sendWebPush(subscription,keys,notification);}
  catch(error){first={ok:false,status:0,mode:"network",error:String(error?.message||error)};}
  if(first?.ok||[400,401,403,404,410].includes(Number(first?.status||0)))return first;
  const status=Number(first?.status||0);
  const transient=!status||status===408||status===425||status===429||status>=500;
  if(!transient)return first;
  await new Promise((resolve)=>setTimeout(resolve,status===429?180:70));
  try{
    const second=await sendWebPush(subscription,keys,notification);
    return {...second,retried:true,firstStatus:status||null};
  }catch(error){
    return {...first,retried:true,error:String(error?.message||error)};
  }
}

function pushPlatformFromUserAgent(value="") {
  const ua=String(value||"").toLowerCase();
  if(/iphone|ipad|ipod/.test(ua))return "ios";
  if(/android/.test(ua))return "android";
  if(/windows/.test(ua))return "windows";
  if(/macintosh|mac os x/.test(ua))return "mac";
  if(/linux/.test(ua))return "linux";
  return "other";
}
async function ensurePushStats(storage) {
  let stats=await storage.get("subscription.stats");
  if(stats?.schema==="v184"&&Number.isFinite(Number(stats.count)))return stats;
  const rows=await storage.list({prefix:"sub:"});
  // V186 repair: rebuild device -> subscription mappings from the actual rows.
  // This fixes stale pointers left after an endpoint expired and keeps only the
  // newest endpoint for the same installation/device id.
  const byDevice=new Map(),remove=[];
  for(const [key,row] of rows.entries()){
    const endpoint=String(row?.subscription?.endpoint||"");
    if(!/^https:\/\//i.test(endpoint)){remove.push(key);continue;}
    const deviceId=String(row?.deviceId||"");
    if(!deviceId)continue;
    const previous=byDevice.get(deviceId);
    if(!previous){byDevice.set(deviceId,{key,row});continue;}
    const prevTime=Date.parse(previous.row?.lastSeenAt||previous.row?.createdAt||0)||0;
    const nextTime=Date.parse(row?.lastSeenAt||row?.createdAt||0)||0;
    if(nextTime>=prevTime){remove.push(previous.key);byDevice.set(deviceId,{key,row});}
    else remove.push(key);
  }
  for(const key of [...new Set(remove)])await storage.delete(key);
  const oldMappings=await storage.list({prefix:"device:"});
  for(const key of oldMappings.keys())await storage.delete(key);
  const cleanRows=await storage.list({prefix:"sub:"});
  for(const [key,row] of cleanRows.entries()){
    const deviceId=String(row?.deviceId||"");
    if(deviceId)await storage.put(`device:${deviceId}`,key);
  }
  const platforms={ios:0,android:0,windows:0,mac:0,linux:0,other:0};
  for(const row of cleanRows.values()){
    const p=String(row?.platform||pushPlatformFromUserAgent(row?.userAgent)||"other");
    platforms[p]=(platforms[p]||0)+1;
  }
  stats={schema:"v184",count:cleanRows.size,platforms,updatedAt:new Date().toISOString(),deduplicated:[...new Set(remove)].length,mappingsRebuilt:true};
  await storage.put("subscription.stats",stats);
  return stats;
}
async function updatePushStats(storage,delta,platform="other") {
  const current=await ensurePushStats(storage);
  const stats={...current,platforms:{...(current.platforms||{})}};
  stats.count=Math.max(0,Number(stats.count||0)+Number(delta||0));
  const p=String(platform||"other");
  stats.platforms[p]=Math.max(0,Number(stats.platforms[p]||0)+Number(delta||0));
  stats.updatedAt=new Date().toISOString();
  await storage.put("subscription.stats",stats);
  return stats;
}


function normalizePushPreferences(value, fallback={news:true,escalation:true,alerts:false,alertAllIsrael:true,alertCities:[]}) {
  const source=value&&typeof value==="object"?value:{};
  const cities=Array.isArray(source.alertCities)?source.alertCities:Array.isArray(fallback.alertCities)?fallback.alertCities:[];
  return {
    news: source.news === undefined ? fallback.news !== false : source.news !== false,
    escalation: source.escalation === undefined ? fallback.escalation !== false : source.escalation !== false,
    alerts: source.alerts === undefined ? fallback.alerts === true : source.alerts === true,
    alertAllIsrael: source.alertAllIsrael === undefined ? fallback.alertAllIsrael !== false : source.alertAllIsrael !== false,
    alertCities: cities.map((x)=>String(x||"").trim()).filter(Boolean).slice(0,30)
  };
}
function normalizePushArea(value){return String(value||"").normalize("NFKD").replace(/[־–—-]/g," ").replace(/[״׳'\"]/g,"").replace(/\s+/g," ").trim().toLowerCase();}
function pushPreferenceAllows(row, kind="manual", notification=null) {
  const prefs=normalizePushPreferences(row?.preferences);
  if(kind==="hot-story")return prefs.news!==false;
  if(kind==="escalation")return prefs.escalation!==false;
  if(kind==="oref"){
    if(prefs.alerts!==true)return false;
    if(prefs.alertAllIsrael!==false)return true;
    const selected=prefs.alertCities.map(normalizePushArea).filter(Boolean);if(!selected.length)return false;
    const areas=(Array.isArray(notification?.areas)?notification.areas:[]).map(normalizePushArea).filter(Boolean);
    return areas.some((area)=>selected.some((city)=>area===city||area.startsWith(`${city} `)||city.startsWith(`${area} `)));
  }
  return true;
}
function safePushPath(value="/") {
  try {
    const u=new URL(String(value||"/"),"https://push.internal");
    if(u.origin!=="https://push.internal")return "/";
    return `${u.pathname}${u.search}${u.hash}`;
  } catch { return "/"; }
}
function cleanPushBody(value) {
  return String(value||"").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim().slice(0,220);
}
function analyticsJerusalemParts(ts=Date.now()) {
  const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Jerusalem",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",hourCycle:"h23",weekday:"short"}).formatToParts(new Date(ts));
  const get=(type)=>parts.find((p)=>p.type===type)?.value||"";
  return {date:`${get("year")}-${get("month")}-${get("day")}`,hour:Number(get("hour")||0),weekday:get("weekday")};
}
function analyticsDeviceType(ua="") {
  const x=String(ua||"").toLowerCase();
  if(/ipad|tablet/.test(x))return "tablet";
  if(/iphone|ipod|android|mobile/.test(x))return "mobile";
  return "desktop";
}
function analyticsSourceHintGroup(value="") {
  const x=String(value||"").trim().toLowerCase();
  if(["google","meta","x","whatsapp","share"].includes(x))return x;
  return "";
}
function analyticsReferrerDomain(value="") {
  if(!value)return "";
  try {
    const host=new URL(value).hostname.toLowerCase().replace(/^www\./,"");
    return /^[a-z0-9.-]{1,120}$/.test(host)?host:"";
  } catch { return ""; }
}
function analyticsTrimCounts(value={},limit=30) {
  return Object.fromEntries(Object.entries(value||{}).filter(([k,v])=>k&&Number(v)>0).sort((a,b)=>Number(b[1])-Number(a[1])).slice(0,limit));
}
function analyticsReferrerGroup(value="",hint="") {
  const sourceHint=analyticsSourceHintGroup(hint);
  if(value){
    try {
      const host=new URL(value).hostname.toLowerCase();
      if(/google\./.test(host))return "google";
      if(/facebook\.|fb\.|instagram\./.test(host))return "meta";
      if(/t\.co|x\.com|twitter\./.test(host))return "x";
      if(/whatsapp/.test(host))return "whatsapp";
      if(/koteretplus|singles-pr\.workers\.dev/.test(host))return "internal";
      if(sourceHint)return sourceHint;
      return "other";
    } catch {}
  }
  return sourceHint||"direct";
}
function stripAnalyticsDay(row={}) {
  const {uniqueHashes,homeUniqueHashes,escalationUniqueHashes,...safe}=row||{};
  return safe;
}
function pushTitleIdentity(value){return cleanPushTitle(value).toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").replace(/\s+/g," ").trim().slice(0,140);}
function pushIdentityHash(value=""){let hash=2166136261;const text=String(value||"");for(let i=0;i<text.length;i++){hash^=text.charCodeAt(i);hash=Math.imul(hash,16777619);}return (hash>>>0).toString(36);}
function leadPushNumbers(value){return [...String(value||"").matchAll(/\d+(?:[.,]\d+)?/g)].map((m)=>m[0]).join("|");}
function leadPushTitleDelta(previousTitle,currentTitle){
  const aKey=pushTitleIdentity(previousTitle||""),bKey=pushTitleIdentity(currentTitle||"");
  if(!aKey||!bKey||aKey===bKey)return {changed:false,material:false,major:false,jaccard:1,added:0,removed:0,numbersChanged:false};
  const a=titleTokens(aKey)||new Set(),b=titleTokens(bKey)||new Set();
  const common=[...a].filter((token)=>b.has(token)).length;
  const union=Math.max(1,new Set([...a,...b]).size);
  const jaccard=common/union;
  const added=[...b].filter((token)=>!a.has(token)).length;
  const removed=[...a].filter((token)=>!b.has(token)).length;
  const aNumbers=leadPushNumbers(aKey),bNumbers=leadPushNumbers(bKey);
  const numbersChanged=!!(aNumbers||bNumbers)&&aNumbers!==bNumbers;
  const material=numbersChanged||added>=2||removed>=2||jaccard<0.52||(Math.abs(aKey.length-bKey.length)>=18&&added+removed>=2);
  const major=numbersChanged||added>=3||removed>=3||jaccard<0.38;
  return {changed:true,material,major,jaccard:Number(jaccard.toFixed(3)),added,removed,numbersChanged};
}
function leadPushSameStory(a={},b={}){
  if(!a||!b)return false;
  if(String(a.fingerprint||"")&&String(a.fingerprint||"")===String(b.fingerprint||""))return true;
  const aFirst=Date.parse(a.firstAt||0),bFirst=Date.parse(b.firstAt||0);
  const closeStart=Number.isFinite(aFirst)&&Number.isFinite(bFirst)&&Math.abs(aFirst-bFirst)<=35*60*1000;
  return closeStart&&sameEvent(a.title||"",b.title||"",180*60*1000);
}
function leadPushAgeMinutes(payload={},now=Date.now()){
  const at=Date.parse(payload?.at||0);
  if(!Number.isFinite(at))return Infinity;
  return Math.max(0,(now-at)/60000);
}
// V220 — source growth is NOT a material update. A story may gain 5, 10 or 20
// publishers while remaining the very same event; that must never fan out a
// second Push by itself. Only a concrete factual development (changed casualty
// number/severity, death, arrest/capture, neutralisation, official terror-event
// classification, release/rescue, etc.) can unlock another Push for the same
// event. The signature is intentionally based on facts, not wording or sources.
function leadPushMaterialFacts(value=""){
  const text=normalizeHebrew(value||"");
  const tokens=new Set(text.split(/\s+/).filter(Boolean));
  // Count only event-impact numbers (casualties / launches / hostages etc.).
  // Incidental numbers such as an age, road number or time must not create a
  // second Push for the same event.
  const numberFacts=[];
  const countWord="הרוג(?:ים|ות)?|פצוע(?:ים|ות)?|נפגע(?:ים|ות)?|נעדר(?:ים|ות)?|חטופ(?:ים|ות)?|טיל(?:ים)?|רקט(?:ה|ות)|שיגור(?:ים)?";
  for(const match of text.matchAll(new RegExp(`(\\d+(?:[.,]\\d+)?)\\s+(${countWord})|(${countWord})\\s+(\\d+(?:[.,]\\d+)?)`,`g`))){
    const n=match[1]||match[4]||"";const label=match[2]||match[3]||"";if(n&&label)numberFacts.push(`${label}:${n}`);
  }
  if(/(?:פצוע|נפגע|הרוג|נהרג|נרצח|נעדר|חטופ)/.test(text)){
    for(const match of text.matchAll(/(?:עלה|עלתה|עומד|עומדת)\s+ל\s+(\d+(?:[.,]\d+)?)/g))numberFacts.push(`impact:${match[1]}`);
  }
  const numbers=[...new Set(numberFacts)].sort().join("|");
  const families=[];
  const hasAny=(words)=>words.some((w)=>tokens.has(w)||text.includes(w));
  const groups=[
    ["death",["נהרג","נהרגה","נהרגו","נרצח","נרצחה","נרצחו","נפטר","נפטרה","נפטרו","מותו","מותה","מת מפצעיו","מתה מפצעיה","נקבע מותו","נקבע מותה"]],
    ["critical",["אנוש","אנושה","קריטי","קריטית","סכנה לחייו","סכנה לחייה"]],
    ["severe",["קשה","קשים","קשות"]],
    ["moderate",["בינוני","בינונית","בינוניים","בינוניות"]],
    ["arrest",["נעצר","נעצרה","נעצרו","נתפס","נתפסה","נתפסו","נלכד","נלכדה","נלכדו","הסגיר","הסגירה"]],
    ["neutralized",["חוסל","חוסלה","חוסלו","נוטרל","נוטרלה","נוטרלו","נורה למוות"]],
    ["terror-classified",["פיגוע","טרור","לאומני","לאומנית"]],
    ["released",["שוחרר","שוחררה","שוחררו","חולץ","חולצה","חולצו","אותו בחיים","אותרה בחיים"]],
    ["hostage",["חטוף","חטופה","חטופים","חטופות"]],
    ["ceasefire",["הפסקת אש","הפסקת האש","הסכם הפסקת אש"]]
  ];
  for(const [name,words] of groups)if(hasAny(words))families.push(name);
  return {numbers,families:[...new Set(families)].sort()};
}
function leadPushMaterialDevelopment(previousState={},payload={}){
  const titleDelta=leadPushTitleDelta(previousState?.title||"",payload?.title||"");
  const before=leadPushMaterialFacts(previousState?.title||"");
  const after=leadPushMaterialFacts(payload?.title||"");
  const addedFamilies=after.families.filter((x)=>!before.families.includes(x));
  const numbersChanged=!!(before.numbers||after.numbers)&&before.numbers!==after.numbers;
  // A factual update must ADD a concrete development, or change a reported
  // number. Merely removing/rephrasing words never qualifies.
  const material=titleDelta.changed&&(numbersChanged||addedFamilies.length>0);
  const signature=`n:${after.numbers||"-"}|f:${after.families.join(",")||"-"}`;
  return {material,numbersChanged,addedFamilies,signature,titleDelta};
}
function leadPushEventId(payload={},priorState=null){
  if(priorState?.eventId&&leadPushSameStory(priorState,payload))return String(priorState.eventId);
  const first=Date.parse(payload?.firstAt||payload?.at||0);
  const bucket=Number.isFinite(first)?Math.floor(first/(20*60*1000)):0;
  return pushIdentityHash(`${bucket}|${String(payload?.fingerprint||"")}`);
}
function leadPushObservationKey(payload={},kind="new-story",basisFingerprint=""){
  const basis=String(basisFingerprint||payload?.fingerprint||"");
  return `${kind}:${basis}`;
}
function leadPushQuality(payload={}){
  const sources=Number(payload?.sources||0);
  return sources>=3||(sources>=2&&payload?.official===true);
}
function leadPushDecision(payload={},lastState=null,now=Date.now()){
  const ageMinutes=leadPushAgeMinutes(payload,now);
  const quality=leadPushQuality(payload);
  if(!quality)return {eligible:false,reason:"insufficient-corroboration",ageMinutes,quality};
  if(!lastState)return {eligible:false,reason:"prime",ageMinutes,quality};
  const sameStory=leadPushSameStory(lastState,payload);
  const freshnessLimit=sameStory?(payload?.official?15:12):(payload?.official?25:20);
  if(!Number.isFinite(ageMinutes)||ageMinutes>freshnessLimit)return {eligible:false,reason:"stale",ageMinutes,quality,sameStory,freshnessLimit};
  if(!sameStory)return {eligible:true,reason:"new-story",kind:"new-story",ageMinutes,quality,sameStory:false};
  const titleDelta=leadPushTitleDelta(lastState.title||"",payload.title||"");
  if(!titleDelta.changed)return {eligible:false,reason:"same-headline",ageMinutes,quality,sameStory:true,titleDelta};
  const previousLatest=Date.parse(lastState.latestAt||lastState.at||0),currentLatest=Date.parse(payload.at||0);
  if(!Number.isFinite(currentLatest)||!Number.isFinite(previousLatest)||currentLatest<=previousLatest+60*1000){
    return {eligible:false,reason:"no-new-report",ageMinutes,quality,sameStory:true,titleDelta};
  }
  if(!titleDelta.material)return {eligible:false,reason:"minor-rewrite",ageMinutes,quality,sameStory:true,titleDelta};
  const pushedAt=Date.parse(lastState.pushedAt||0),sincePush=Number.isFinite(pushedAt)?now-pushedAt:Infinity;
  const minGap=titleDelta.major?90*1000:3*60*1000;
  if(sincePush<minGap)return {eligible:false,reason:"update-cooldown",waitMs:minGap-sincePush,ageMinutes,quality,sameStory:true,titleDelta};
  return {eligible:true,reason:"story-update",kind:"story-update",ageMinutes,quality,sameStory:true,titleDelta};
}
function recentLeadPushes(value){
  const now=Date.now();
  return (Array.isArray(value)?value:[]).filter((row)=>{
    const at=Date.parse(row?.pushedAt||row?.at||0);
    return Number.isFinite(at)&&now-at<12*60*60*1000;
  }).slice(-40);
}
function leadPushRowsMatch(row,payload){
  if(!row||!payload)return false;
  const aKey=String(row.titleKey||pushTitleIdentity(row.title||""));
  const bKey=pushTitleIdentity(payload.title||"");
  const rowLatest=Date.parse(row.latestAt||row.storyAt||0),payloadLatest=Date.parse(payload.at||0);
  const sameMoment=Number.isFinite(rowLatest)&&Number.isFinite(payloadLatest)&&Math.abs(rowLatest-payloadLatest)<=90*1000;
  if(String(row.fingerprint||"")===String(payload.fingerprint||"")&&aKey&&bKey&&aKey===bKey&&sameMoment)return true;
  if(aKey&&bKey&&aKey===bKey&&sameMoment)return true;
  const pushedAt=Date.parse(row.pushedAt||row.at||0),fresh=Number.isFinite(pushedAt)&&Date.now()-pushedAt<15*60*1000;
  return fresh&&sameMoment&&sameEvent(row.title||"",payload.title||"",15*60*1000);
}
async function recentLeadPushDuplicate(storage,payload){
  const rows=recentLeadPushes(await storage.get("lead.recentPushedStories"));
  return rows.some((row)=>leadPushRowsMatch(row,payload));
}
async function rememberLeadPush(storage,payload,state={}){
  const rows=recentLeadPushes(await storage.get("lead.recentPushedStories"));
  rows.push({
    fingerprint:String(payload?.fingerprint||""),
    title:cleanPushTitle(payload?.title||""),
    titleKey:pushTitleIdentity(payload?.title||""),
    latestAt:payload?.at||null,
    firstAt:payload?.firstAt||null,
    kind:state?.kind||"new-story",
    eventId:String(state?.eventId||leadPushEventId(payload,state)||""),
    materialSignature:String(state?.materialSignature||leadPushMaterialFacts(payload?.title||"").families.join(",")||""),
    pushedAt:new Date().toISOString()
  });
  await storage.put("lead.recentPushedStories",rows.slice(-40));
}
function safeStoredNotificationForDelivery(notification){
  if(!notification)return notification;
  if(notification?.kind==="hot-story"&&notification?.textPolicy!=="source-original-title-v251"){
    return {...notification,title:"הסיפור המרכזי · כותרת פלוס",body:"🔥 סיפור מרכזי חדש בכותרת פלוס",textPolicy:"legacy-hidden-after-v241"};
  }
  return notification;
}
function pushVisibleIdentity(notification={}){
  const kind=String(notification?.kind||"manual");
  let body=cleanPushBody(notification?.body||"").toLowerCase();
  body=body.replace(/^[^\p{L}\p{N}]+/u,"").replace(/[^\p{L}\p{N}]+/gu," ").replace(/\s+/g," ").trim();
  if(kind==="hot-story")return `hot:${body.slice(0,180)}`;
  const title=cleanPushTitle(notification?.title||"").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").replace(/\s+/g," ").trim();
  return `${kind}:${title.slice(0,100)}:${body.slice(0,140)}:${safePushPath(notification?.url||"/")}`;
}
async function queuePushJob(storage,notification,targetDeviceId="") {
  const now=new Date().toISOString();
  const fingerprint=String(notification?.fingerprint||`manual:${crypto.randomUUID()}`).slice(0,220);
  const normalized={
    fingerprint,
    kind:String(notification?.kind||"manual").slice(0,30),
    title:cleanPushTitle(notification?.title)||"כותרת פלוס",
    body:cleanPushBody(notification?.body)||"עדכון חדש מכותרת פלוס",
    url:safePushPath(notification?.url||"/"),
    at:notification?.at||now,
    createdAt:now,
    score:Number.isFinite(Number(notification?.score))?Number(notification.score):undefined,
    sources:Number.isFinite(Number(notification?.sources))?Number(notification.sources):undefined,
    areas:Array.isArray(notification?.areas)?notification.areas.map((x)=>String(x||"").trim()).filter(Boolean).slice(0,80):[],
    textPolicy:String(notification?.textPolicy||"").slice(0,60)
  };
  const activeBefore=await storage.get("push.job");
  const queueBefore=Array.isArray(await storage.get("push.queue"))?await storage.get("push.queue"):[];
  const recent=Array.isArray(await storage.get("push.recentFingerprints"))?await storage.get("push.recentFingerprints"):[];
  const duplicate=activeBefore?.notificationFingerprint===fingerprint||queueBefore.some((x)=>x?.notificationFingerprint===fingerprint)||recent.some((x)=>x?.fingerprint===fingerprint&&Date.now()-Date.parse(x.at||0)<12*3600000);
  if(duplicate)return {ok:true,queued:false,duplicate:true,fingerprint,target:targetDeviceId?"device":"all"};
  const visibleIdentity=pushVisibleIdentity(normalized);
  const recentVisible=Array.isArray(await storage.get("push.recentVisible"))?await storage.get("push.recentVisible"):[];
  const visibleWindow=normalized.kind==="hot-story"?10*60*1000:3*60*1000;
  const visibleDuplicate=recentVisible.some((x)=>x?.identity===visibleIdentity&&Date.now()-Date.parse(x?.at||0)<visibleWindow);
  if(visibleDuplicate)return {ok:true,queued:false,duplicate:true,duplicateBy:"visible-content",fingerprint,target:targetDeviceId?"device":"all"};
  await storage.put(`notification:${fingerprint}`,normalized);

  let targetKey="";
  const safeDevice=String(targetDeviceId||"").slice(0,120);
  if(safeDevice){
    targetKey=String(await storage.get(`device:${safeDevice}`)||"");
    if(!targetKey){
      const rows=await storage.list({prefix:"sub:"});
      for(const [key,row] of rows.entries())if(String(row?.deviceId||"")===safeDevice){targetKey=key;break;}
    }
    if(!targetKey)return {ok:false,error:"המכשיר הזה עדיין לא רשום לקבלת Push"};
  }

  if(!safeDevice)await storage.put("notification.latest",normalized);

  const queued={notificationFingerprint:fingerprint,targetKey,targetDeviceId:safeDevice,queuedAt:now};
  const active=activeBefore;
  if(active){
    const list=Array.isArray(await storage.get("push.queue"))?await storage.get("push.queue"):[];
    list.push(queued);
    await storage.put("push.queue",list.slice(-200));
  } else {
    const stats=await ensurePushStats(storage);
    await storage.put("push.job",{...queued,startedAt:now,cursor:"",processed:0,pushed:0,removed:0,failed:0,skipped:0,expected:targetKey?1:Number(stats.count||0)});
    await storage.setAlarm(Date.now()+100);
  }
  const freshRecent=recent.filter((x)=>Date.now()-Date.parse(x?.at||0)<12*3600000);freshRecent.push({fingerprint,at:now});await storage.put("push.recentFingerprints",freshRecent.slice(-80));
  const freshVisible=recentVisible.filter((x)=>Date.now()-Date.parse(x?.at||0)<12*3600000);freshVisible.push({identity:visibleIdentity,at:now});await storage.put("push.recentVisible",freshVisible.slice(-100));
  const history=Array.isArray(await storage.get("push.history"))?await storage.get("push.history"):[];
  history.push({fingerprint,kind:normalized.kind,title:normalized.title,body:normalized.body,url:normalized.url,queuedAt:now,target:safeDevice?(normalized.kind==="admin-contact"?"admin-device":"device"):"all",status:active?"queued":"sending",delivered:0,clicks:0});
  await storage.put("push.history",history.slice(-50));
  return {ok:true,queued:true,fingerprint,target:safeDevice?"device":"all"};
}
async function queueTargetPushRetry(storage,job,targetKey,retryCount=1){
  const key=String(targetKey||"");
  if(!key||!job?.notificationFingerprint)return false;
  const list=Array.isArray(await storage.get("push.queue"))?await storage.get("push.queue"):[];
  const exists=list.some((x)=>x?.notificationFingerprint===job.notificationFingerprint&&x?.targetKey===key);
  if(exists)return false;
  list.push({notificationFingerprint:job.notificationFingerprint,targetKey:key,targetDeviceId:"",queuedAt:new Date().toISOString(),retryCount:Math.max(1,Number(retryCount)||1),retryOf:"fanout"});
  await storage.put("push.queue",list.slice(-200));
  return true;
}

async function recordPushFailureDiagnostic(storage,job,row,result={}){
  try{
    const key=`push.failureScratch:${String(job?.notificationFingerprint||"unknown")}`;
    const rows=Array.isArray(await storage.get(key))?await storage.get(key):[];
    rows.push({at:new Date().toISOString(),platform:String(row?.platform||pushPlatformFromUserAgent(row?.userAgent||"")),status:Number(result?.status||0)||0,mode:String(result?.mode||""),provider:String(result?.provider||""),reason:String(result?.reason||"").slice(0,120),transient:isTransientPushStatus(result?.status),error:String(result?.error||result?.detail||"").slice(0,220),apnsId:String(result?.apnsId||"").slice(0,120)});
    await storage.put(key,rows.slice(-30));
  }catch{}
}

async function startNextPushJob(storage) {
  const list=Array.isArray(await storage.get("push.queue"))?await storage.get("push.queue"):[];
  if(!list.length){await storage.delete("push.queue");return false;}
  const next=list.shift();
  if(list.length)await storage.put("push.queue",list);else await storage.delete("push.queue");
  const stats=await ensurePushStats(storage);
  await storage.put("push.job",{...next,startedAt:new Date().toISOString(),cursor:"",processed:0,pushed:0,removed:0,failed:0,skipped:0,expected:next.targetKey?1:Number(stats.count||0)});
  await storage.setAlarm(Date.now()+120);
  return true;
}
async function finalizePushJob(storage,job) {
  const failureKey=`push.failureScratch:${String(job?.notificationFingerprint||"unknown")}`;
  const failureDetails=Array.isArray(await storage.get(failureKey))?await storage.get(failureKey):[];
  const result={...job,finishedAt:new Date().toISOString(),active:false,failureDetails:failureDetails.slice(-20)};
  delete result.cursor;
  await storage.put("push.lastResult",result);
  if(failureDetails.length)await storage.put("push.lastFailureDetails",{notificationFingerprint:job.notificationFingerprint,at:result.finishedAt,failures:failureDetails.slice(-20)});
  await storage.delete(failureKey);
  const history=Array.isArray(await storage.get("push.history"))?await storage.get("push.history"):[];
  const i=history.map((x)=>x.fingerprint).lastIndexOf(job.notificationFingerprint);
  if(i>=0)history[i]={...history[i],status:"done",finishedAt:result.finishedAt,pushed:result.pushed,failed:result.failed,removed:result.removed,skipped:Number(result.skipped||0)};
  await storage.put("push.history",history.slice(-50));
  await storage.delete("push.job");
  await startNextPushJob(storage);
}



// V248 — bounded Durable Object retention without another Cron or another DO request.
// News articles themselves are NOT archived persistently: the six newsroom shard
// snapshots overwrite their previous value and Cache API snapshots expire quickly.
// This housekeeping only bounds ancillary metadata that can otherwise accumulate
// over months. It runs inside the already-existing main PushHub heartbeat once/day.
const STORAGE_RETENTION_V248 = Object.freeze({
  notificationDays:14,
  pushEventDays:30,
  invalidSubscriptionDays:30,
  presenceDays:1,
  contactRateDays:2,
  pushFailureScratchDays:3,
  analyticsHourDays:14,
  analyticsDayDays:365,
  analyticsUniqueHashDays:31,
  maxPrefixRowsPerRun:2000
});
function retentionRowTime(row={},fallback=0){
  for(const key of ["updatedAt","lastSeenAt","createdAt","finishedAt","queuedAt","at","receivedAt"]){
    const raw=row?.[key]; if(!raw)continue;
    const t=Date.parse(raw); if(Number.isFinite(t))return t;
  }
  if(Array.isArray(row)&&row.length){
    for(let i=row.length-1;i>=0;i--){const t=retentionRowTime(row[i],0);if(t)return t;}
  }
  return Number(fallback)||0;
}
async function retentionDeleteBatches(storage,keys=[]){
  let deleted=0;
  for(let i=0;i<keys.length;i+=128){
    const batch=keys.slice(i,i+128); if(!batch.length)continue;
    try{deleted+=Number(await storage.delete(batch))||0;}
    catch{for(const key of batch)try{if(await storage.delete(key))deleted+=1;}catch{}}
  }
  return deleted;
}
async function retentionDeletePrefix(storage,prefix,cutoff,selector){
  const rows=await storage.list({prefix,limit:STORAGE_RETENTION_V248.maxPrefixRowsPerRun});
  const remove=[];
  for(const [key,row] of rows.entries()){
    const at=selector?selector(key,row):retentionRowTime(row,0);
    if(Number.isFinite(at)&&at>0&&at<cutoff)remove.push(key);
  }
  return {scanned:rows.size,deleted:await retentionDeleteBatches(storage,remove)};
}
function retentionDateFromKey(key,prefix){
  const rest=String(key||"").slice(prefix.length);
  const m=rest.match(/^(\d{4}-\d{2}-\d{2})/); if(!m)return 0;
  const t=Date.parse(`${m[1]}T12:00:00Z`); return Number.isFinite(t)?t:0;
}
async function compactOldAnalyticsDays(storage,now){
  const prefix="analytics.day:",rows=await storage.list({prefix,limit:420});
  const deleteBefore=now-STORAGE_RETENTION_V248.analyticsDayDays*86400000;
  const compactBefore=now-STORAGE_RETENTION_V248.analyticsUniqueHashDays*86400000;
  const remove=[],updates={}; let compacted=0;
  for(const [key,row] of rows.entries()){
    const at=retentionDateFromKey(key,prefix)||retentionRowTime(row,0);
    if(at&&at<deleteBefore){remove.push(key);continue;}
    if(at&&at<compactBefore&&row&&typeof row==="object"){
      const hasHashes=(Array.isArray(row.uniqueHashes)&&row.uniqueHashes.length)||(Array.isArray(row.homeUniqueHashes)&&row.homeUniqueHashes.length)||(Array.isArray(row.escalationUniqueHashes)&&row.escalationUniqueHashes.length);
      if(hasHashes){updates[key]={...row,uniqueHashes:[],homeUniqueHashes:[],escalationUniqueHashes:[],hashesCompactedAt:new Date(now).toISOString()};compacted+=1;}
    }
  }
  const updateEntries=Object.entries(updates);
  for(let i=0;i<updateEntries.length;i+=128){const batch=Object.fromEntries(updateEntries.slice(i,i+128));if(Object.keys(batch).length)await storage.put(batch);}
  return {scanned:rows.size,deleted:await retentionDeleteBatches(storage,remove),compacted};
}
async function runDailyStorageRetentionV248(storage,now=Date.now()){
  const day=new Date(now).toISOString().slice(0,10),result={day,at:new Date(now).toISOString(),version:"253.0.1",newsArchivePersistent:false};
  const days=(n)=>now-n*86400000;
  result.notifications=await retentionDeletePrefix(storage,"notification:",days(STORAGE_RETENTION_V248.notificationDays));
  result.pushEvents=await retentionDeletePrefix(storage,"push.event:",days(STORAGE_RETENTION_V248.pushEventDays));
  result.invalidSubscriptions=await retentionDeletePrefix(storage,"push.invalid:",days(STORAGE_RETENTION_V248.invalidSubscriptionDays));
  result.presence=await retentionDeletePrefix(storage,"presence:",days(STORAGE_RETENTION_V248.presenceDays));
  result.contactRate=await retentionDeletePrefix(storage,"contact.rate:",days(STORAGE_RETENTION_V248.contactRateDays));
  result.pushFailureScratch=await retentionDeletePrefix(storage,"push.failureScratch:",days(STORAGE_RETENTION_V248.pushFailureScratchDays));
  result.analyticsHours=await retentionDeletePrefix(storage,"analytics.hour:",days(STORAGE_RETENTION_V248.analyticsHourDays),(key,row)=>retentionDateFromKey(key,"analytics.hour:")||retentionRowTime(row,0));
  result.analyticsDays=await compactOldAnalyticsDays(storage,now);
  // Expired admin sessions are housekeeping metadata, not user/news content.
  result.adminSessions=await retentionDeletePrefix(storage,"admin.session:",now,(key,row)=>{const t=Date.parse(row?.expiresAt||0);return Number.isFinite(t)?t:0;});
  await storage.put("maintenance.retention.lastDay",day);
  await storage.put("maintenance.retention.lastResult",result);
  return result;
}
async function maybeRunDailyStorageRetentionV248(storage,now=Date.now()){
  const d=new Date(now);
  // Only the main PushHub receives /background-heartbeat. This branch is true
  // one minute/day, so normal minute-by-minute Storage Operations do not grow.
  if(d.getUTCHours()!==3||d.getUTCMinutes()!==17)return null;
  const day=d.toISOString().slice(0,10);
  if(String(await storage.get("maintenance.retention.lastDay")||"")===day)return null;
  try{return await runDailyStorageRetentionV248(storage,now);}catch(error){
    const row={day,at:new Date(now).toISOString(),version:"253.0.1",error:String(error?.message||error).slice(0,260)};
    await storage.put("maintenance.retention.lastError",row);return row;
  }
}

export class PushHub {
  constructor(ctx,env){this.ctx=ctx;this.env=env;}

  async fetch(request){
    const url=new URL(request.url);
    const storage=this.ctx.storage;

    if(url.pathname==="/collect-news-shard"&&request.method==="POST"){
      const data=await request.json().catch(()=>({}));
      const shard=String(data?.shard||"");
      if(!ESCALATION_SHARDS.includes(shard))return json({error:"Invalid shard"},400,{"Cache-Control":"no-store"});
      try{
        const payload=await collectBackgroundShardDirect(shard,this.env);
        // V237: successful collector.last was never read by runtime/admin code and
        // wrote six diagnostic rows every minute. Keep failure diagnostics below,
        // but avoid the success-only Storage write on the hot path.
        if(data?.rawPayload===true){
          return new Response(JSON.stringify(payload),{status:200,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-KP-Generated-At":String(payload.generatedAt||""),"X-KP-Items":String(Array.isArray(payload.items)?payload.items.length:0),"X-KP-Stale":payload.stale===true?"1":"0","X-KP-Served-From-Cache":payload.servedFromCache===true?"1":"0"}});
        }
        return json({ok:true,payload},200,{"Cache-Control":"no-store"});
      }catch(error){
        const message=String(error?.message||error);
        await storage.put("collector.last",{at:new Date().toISOString(),shard,tickStartedAt:String(data?.tickStartedAt||""),error:message});
        return json({ok:false,error:message},503,{"Cache-Control":"no-store"});
      }
    }

    if(url.pathname==="/config"){
      const keys=await ensureVapidKeys(storage);
      const stats=await ensurePushStats(storage);
      return json({enabled:true,publicKey:keys.publicKey,subscriptions:Number(stats.count||0),platforms:stats.platforms||{},fanout:"paged-alarm",mode:"true-web-push",version:"253.0.1"},200,{"Cache-Control":"no-store"});
    }

    if(url.pathname==="/subscribe"&&request.method==="POST"){
      const data=await request.json().catch(()=>({}));
      const subscription=data?.subscription;
      const endpoint=String(subscription?.endpoint||"");
      if(!/^https:\/\//i.test(endpoint))return json({error:"Invalid push subscription"},400);
      await ensureVapidKeys(storage);
      const id=await sha256Base64Url(endpoint);
      const key=`sub:${id}`;
      const invalidKey=`push.invalid:${id}`;
      const invalid=await storage.get(invalidKey);
      if(invalid&&!data?.forceRefresh){
        const invalidAt=Date.parse(invalid?.at||0)||0;
        if(!invalidAt||Date.now()-invalidAt<7*24*3600000)return json({error:"Push subscription expired",refreshRequired:true},409,{"Cache-Control":"no-store"});
        await storage.delete(invalidKey);
      }
      const existing=await storage.get(key);
      const userAgent=String(data?.userAgent||"").slice(0,240);
      const platform=pushPlatformFromUserAgent(userAgent);
      const now=new Date().toISOString();
      const deviceId=String(data?.deviceId||"").replace(/[^a-zA-Z0-9._:-]/g,"").slice(0,120);
      let stats=await ensurePushStats(storage),migratedPreferences=null;
      if(deviceId){
        const previousKey=String(await storage.get(`device:${deviceId}`)||"");
        if(previousKey&&previousKey!==key){
          const previousRow=await storage.get(previousKey);
          if(previousRow){migratedPreferences=previousRow.preferences||null;await storage.delete(previousKey);stats=await updatePushStats(storage,-1,previousRow.platform||pushPlatformFromUserAgent(previousRow.userAgent));}
        }
      }
      if(existing?.deviceId&&existing.deviceId!==deviceId){
        const oldMapping=await storage.get(`device:${existing.deviceId}`);
        if(oldMapping===key)await storage.delete(`device:${existing.deviceId}`);
      }
      const preferences=normalizePushPreferences(data?.preferences,normalizePushPreferences(existing?.preferences||migratedPreferences));
      await storage.put(key,{subscription,deviceId,platform,userAgent,preferences,createdAt:existing?.createdAt||now,lastSeenAt:now,pendingFingerprint:existing?.pendingFingerprint||"",lastDeliveredFingerprint:existing?.lastDeliveredFingerprint||"",lastDeliveredAt:existing?.lastDeliveredAt||""});
      if(deviceId)await storage.put(`device:${deviceId}`,key);
      if(!existing)stats=await updatePushStats(storage,1,platform);
      else if(existing?.platform&&existing.platform!==platform){await updatePushStats(storage,-1,existing.platform);stats=await updatePushStats(storage,1,platform);}
      // V186: both / and /escalation share hadashota.pushDeviceId.  Older
      // releases could nevertheless leave more than one stored subscription for
      // that same browser.  Remove every stale row now, not only the row pointed
      // to by device:<id>, so enabling Push on both pages can never double-send.
      if(deviceId){
        const sameDeviceRows=await storage.list({prefix:"sub:"});
        for(const [otherKey,otherRow] of sameDeviceRows.entries()){
          if(otherKey===key||String(otherRow?.deviceId||"")!==deviceId)continue;
          await storage.delete(otherKey);
          stats=await updatePushStats(storage,-1,otherRow?.platform||pushPlatformFromUserAgent(otherRow?.userAgent));
        }
        await storage.put(`device:${deviceId}`,key);
      }
      await storage.delete(invalidKey);
      return json({ok:true,id,subscriptions:Number(stats.count||0),platform,preferences},200,{"Cache-Control":"no-store"});
    }

    if(url.pathname==="/unsubscribe"&&request.method==="POST"){
      const data=await request.json().catch(()=>({}));
      const endpoint=String(data?.endpoint||"");
      let stats=await ensurePushStats(storage);
      if(endpoint){
        const id=await sha256Base64Url(endpoint), key=`sub:${id}`;
        const existing=await storage.get(key);
        if(existing){
          await storage.delete(key);
          if(existing?.deviceId){const mapped=await storage.get(`device:${existing.deviceId}`);if(mapped===key)await storage.delete(`device:${existing.deviceId}`);}
          stats=await updatePushStats(storage,-1,existing?.platform||pushPlatformFromUserAgent(existing?.userAgent));
        }
      }
      return json({ok:true,subscriptions:Number(stats.count||0)},200,{"Cache-Control":"no-store"});
    }

    if(url.pathname==="/hot-story/display"&&request.method==="POST"){
      const data=await request.json().catch(()=>({}));
      const cleanHotUrl=(value)=>{try{const u=new URL(String(value||""),PUBLIC_SITE_ORIGIN);return /^https?:$/.test(u.protocol)?u.toString():""}catch{return""}};
      const row={fingerprint:String(data?.fingerprint||"").slice(0,220),title:cleanPushTitle(data?.title||""),sources:Math.max(0,Math.min(100,Number(data?.sources)||0)),at:data?.at||new Date().toISOString(),link:cleanHotUrl(data?.link),image:cleanHotUrl(data?.image),receivedAt:new Date().toISOString(),source:"live-site",textPolicy:"source-original-title-v251"};
      if(!row.fingerprint||row.title.length<6)return json({error:"Invalid hot story"},400,{"Cache-Control":"no-store"});
      await storage.put("lead.display",row);
      return json({ok:true,receivedAt:row.receivedAt},200,{"Cache-Control":"no-store"});
    }

    if(url.pathname==="/hot-story"){
      const now=Date.now();
      const display=await storage.get("lead.display");
      const displayAge=display?now-Date.parse(display.receivedAt||0):Infinity;
      if(display&&Number.isFinite(displayAge)&&displayAge<=3*60*1000){
        const safeDisplay=display?.textPolicy==="source-original-title-v251"?display:{...display,title:"סיפור מרכזי חדש בכותרת פלוס",image:"",textPolicy:"legacy-hidden-after-v241"};
        return json({...safeDisplay,syncedAt:display.receivedAt},200,{"Cache-Control":"no-store","X-Koteret-Text-Policy":"source-original-title-v251"});
      }
      const latest=await storage.get("lead.latest");
      const generated=latest?Date.parse(latest.generatedAt||latest.receivedAt||0):NaN;
      const age=Number.isFinite(generated)?now-generated:Infinity;
      if(latest&&age<=10*60*1000){
        const safeLatest=latest?.textPolicy==="source-original-title-v251"?latest:{...latest,title:"סיפור מרכזי חדש בכותרת פלוס",image:"",textPolicy:"legacy-hidden-after-v241"};
        return json({...safeLatest,syncedAt:latest.generatedAt||latest.receivedAt||latest.at,source:"background"},200,{"Cache-Control":"no-store","X-Koteret-Text-Policy":"source-original-title-v251"});
      }
      return json({error:"No fresh hot story"},404,{"Cache-Control":"no-store"});
    }

    if(url.pathname==="/latest"){
      const latest=await storage.get("lead.latest");
      const displayLatest=await storage.get("lead.displayLatest");
      const primary=displayLatest||latest;
      if(!primary)return json({error:"No lead yet"},404,{"Cache-Control":"no-store"});
      const full=await storage.get("lead.fullDisplay");
      const fullAge=full?Date.now()-Date.parse(full.savedAt||full.latestAt||0):Infinity;
      const fullIsPublicSafe=full?.textPolicy==="source-original-title-v251";
      const matchingFull=fullIsPublicSafe&&String(full.fingerprint||"")===String(primary.fingerprint||"")&&Number.isFinite(fullAge)&&fullAge>=-5*60*1000&&fullAge<=SERVER_DISPLAY_LEAD_MAX_AGE_MS?full:null;
      const safePrimary=primary?.textPolicy==="source-original-title-v251"?primary:{...primary,title:"סיפור מרכזי חדש בכותרת פלוס",textPolicy:"legacy-hidden-after-v241"};
      const safeLatest=latest?.textPolicy==="source-original-title-v251"?latest:(latest?{...latest,title:"סיפור מרכזי חדש בכותרת פלוס",textPolicy:"legacy-hidden-after-v241"}:null);
      return json({...safePrimary,displayEntry:matchingFull,pushLatest:safeLatest},200,{"Cache-Control":"no-store","X-Koteret-Text-Policy":"source-original-title-v251"});
    }

    if(url.pathname==="/queue"&&request.method==="POST"){
      const data=await request.json().catch(()=>({}));
      const result=await queuePushJob(storage,data);
      return json(result,result.ok?200:400,{"Cache-Control":"no-store"});
    }

    if(url.pathname==="/notification"){
      const deviceId=String(url.searchParams.get("deviceId")||"").slice(0,120);
      let notification=null;
      if(deviceId){
        const key=await storage.get(`device:${deviceId}`);
        const row=key?await storage.get(String(key)):null;
        if(row?.pendingFingerprint)notification=await storage.get(`notification:${row.pendingFingerprint}`);
      }
      if(!notification)notification=await storage.get("notification.latest");
      notification=safeStoredNotificationForDelivery(notification);
      return notification?json(notification,200,{"Cache-Control":"no-store","X-Koteret-Text-Policy":"source-original-title-v251"}):json({error:"No notification yet"},404,{"Cache-Control":"no-store"});
    }

    if(url.pathname==="/event"&&request.method==="POST"){
      const data=await request.json().catch(()=>({}));const fingerprint=String(data?.fingerprint||"").slice(0,220),type=String(data?.type||"");
      const deviceId=String(data?.deviceId||"anonymous").replace(/[^a-zA-Z0-9._:-]/g,"").slice(0,120)||"anonymous";
      if(!fingerprint||!["display","click"].includes(type))return json({error:"Invalid push event"},400,{"Cache-Control":"no-store"});
      const eventKey=`push.event:${fingerprint}`,events=await storage.get(eventKey)||{display:[],click:[]};const list=Array.isArray(events[type])?events[type]:[];
      if(!list.includes(deviceId)){list.push(deviceId);events[type]=list.slice(-5000);events.updatedAt=new Date().toISOString();await storage.put(eventKey,events);const history=Array.isArray(await storage.get("push.history"))?await storage.get("push.history"):[];const i=history.map((x)=>x.fingerprint).lastIndexOf(fingerprint);if(i>=0){history[i]={...history[i],delivered:(events.display||[]).length,clicks:(events.click||[]).length};await storage.put("push.history",history.slice(-50));}}
      return json({ok:true,delivered:(events.display||[]).length,clicks:(events.click||[]).length},200,{"Cache-Control":"no-store"});
    }

    if(url.pathname==="/ad/event"&&request.method==="POST"){
      const data=await request.json().catch(()=>({}));const slot=["top","feed"].includes(String(data?.slot))?String(data.slot):"",id=String(data?.id||"").replace(/[^a-zA-Z0-9._:-]/g,"").slice(0,120),type=String(data?.type||"");
      if(!slot||!id||!["view","click"].includes(type))return json({error:"Invalid ad event"},400,{"Cache-Control":"no-store"});
      const key=`ad.stats:${slot}:${id}`,stats=await storage.get(key)||{slot,id,views:0,clicks:0,createdAt:new Date().toISOString()};if(type==="view")stats.views=Number(stats.views||0)+1;else stats.clicks=Number(stats.clicks||0)+1;stats.updatedAt=new Date().toISOString();await storage.put(key,stats);return json({ok:true},200,{"Cache-Control":"no-store"});
    }
    if(url.pathname==="/ad/stats"&&request.method==="POST"){const data=await request.json().catch(()=>({}));const slot=String(data?.slot||""),id=String(data?.id||"");const stats=slot&&id?await storage.get(`ad.stats:${slot}:${id}`):null;return json({ok:true,stats:stats||{slot,id,views:0,clicks:0}},200,{"Cache-Control":"no-store"});}
    if(url.pathname==="/ad/delete"&&request.method==="POST"){const data=await request.json().catch(()=>({}));const slot=String(data?.slot||""),id=String(data?.id||"");if(slot&&id)await storage.delete(`ad.stats:${slot}:${id}`);return json({ok:true},200,{"Cache-Control":"no-store"});}

    if(url.pathname==="/presence"&&request.method==="POST"){const data=await request.json().catch(()=>({}));const deviceId=String(data?.deviceId||"").replace(/[^a-zA-Z0-9._:-]/g,"").slice(0,120),page=String(data?.page||"home")==="escalation"?"escalation":"home";if(deviceId)await storage.put(`presence:${deviceId}`,{deviceId,page,lastSeenAt:new Date().toISOString()});return json({ok:true},200,{"Cache-Control":"no-store"});}

    if(url.pathname==="/contact"&&request.method==="POST"){
      const data=await request.json().catch(()=>({}));
      const now=Date.now(),clientKey=String(data?.clientKey||"").slice(0,40);
      if(clientKey){
        const rateKey=`contact.rate:${clientKey}`,row=await storage.get(rateKey)||{times:[]};
        const times=(Array.isArray(row.times)?row.times:[]).filter((t)=>now-Number(t)<15*60*1000);
        if(times.length>=3)return json({error:"נשלחו מספר פניות בזמן קצר. נסו שוב בעוד כמה דקות."},429,{"Cache-Control":"no-store"});
        times.push(now);await storage.put(rateKey,{times,updatedAt:new Date(now).toISOString()});
      }
      const id=crypto.randomUUID(),createdAt=new Date(now).toISOString();
      const item={id,name:cleanText(data?.name||"").slice(0,80),phone:String(data?.phone||"").slice(0,30),email:String(data?.email||"").trim().toLowerCase().replace(/[<>\r\n]/g,"").slice(0,160),topic:cleanText(data?.topic||"כללי").slice(0,60),message:cleanText(data?.message||"").slice(0,1200),source:String(data?.source||"site").slice(0,30),status:"new",createdAt};
      if(item.name.length<2||item.phone.replace(/\D/g,"").length<5||!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(item.email)||item.message.length<2)return json({error:"פרטי הפנייה חסרים"},400,{"Cache-Control":"no-store"});
      await storage.put(`contact.item:${String(now).padStart(13,"0")}:${id}`,item);
      const summary=await storage.get("contact.summary")||{total:0,newCount:0};summary.total=Number(summary.total||0)+1;summary.newCount=Number(summary.newCount||0)+1;summary.lastAt=createdAt;await storage.put("contact.summary",summary);
      const adminRows=await storage.list({prefix:"admin.device:",limit:12});let adminPushQueued=0;
      for(const row of adminRows.values()){
        if(row?.notificationsEnabled===false)continue;
        const deviceId=String(row?.deviceId||"");if(!deviceId)continue;
        const mapped=String(await storage.get(`device:${deviceId}`)||"");if(!mapped)continue;
        const queued=await queuePushJob(storage,{fingerprint:`admin-contact:${id}:${deviceId}`,kind:"admin-contact",title:"✉️ פנייה חדשה בכותרת פלוס",body:`${item.name} · ${item.topic||"כללי"}`,url:"/manage-kp-7538#contactInboxPanel",at:createdAt},deviceId);
        if(queued.ok)adminPushQueued+=1;
      }
      return json({ok:true,id,adminPushQueued},200,{"Cache-Control":"no-store"});
    }

    if(url.pathname==="/analytics/visit"&&request.method==="POST"){
      const data=await request.json().catch(()=>({}));
      const page=["home","escalation","info"].includes(String(data?.page))?String(data.page):"other";
      const now=Date.now(),parts=analyticsJerusalemParts(now),dayKey=`analytics.day:${parts.date}`,hourKey=`analytics.hour:${parts.date}:${String(parts.hour).padStart(2,"0")}`;
      const deviceId=String(data?.deviceId||"").slice(0,160);
      const deviceHash=deviceId?(await sha256Base64Url(deviceId)).slice(0,18):"";
      const summary=await storage.get("analytics.summary")||{totalViews:0,pages:{home:0,escalation:0,info:0,other:0},firstSeenAt:new Date().toISOString()};
      summary.totalViews=Number(summary.totalViews||0)+1;summary.pages={home:0,escalation:0,info:0,other:0,...(summary.pages||{})};summary.pages[page]=Number(summary.pages[page]||0)+1;summary.lastSeenAt=new Date().toISOString();
      await storage.put("analytics.summary",summary);
      const day=await storage.get(dayKey)||{date:parts.date,views:0,pages:{home:0,escalation:0,info:0,other:0},unique:0,uniqueHome:0,uniqueEscalation:0,uniqueHashes:[],homeUniqueHashes:[],escalationUniqueHashes:[],devices:{mobile:0,tablet:0,desktop:0},sources:{direct:0,google:0,meta:0,x:0,whatsapp:0,share:0,internal:0,other:0},referrerDomains:{}};
      day.views=Number(day.views||0)+1;day.pages={home:0,escalation:0,info:0,other:0,...(day.pages||{})};day.pages[page]=Number(day.pages[page]||0)+1;
      const all=new Set(day.uniqueHashes||[]),home=new Set(day.homeUniqueHashes||[]),escSet=new Set(day.escalationUniqueHashes||[]);
      if(deviceHash){all.add(deviceHash);if(page==="home")home.add(deviceHash);if(page==="escalation")escSet.add(deviceHash);}
      day.uniqueHashes=[...all].slice(-8000);day.homeUniqueHashes=[...home].slice(-8000);day.escalationUniqueHashes=[...escSet].slice(-8000);day.unique=all.size;day.uniqueHome=home.size;day.uniqueEscalation=escSet.size;
      const device=analyticsDeviceType(data?.userAgent||request.headers.get("user-agent")||"");day.devices={mobile:0,tablet:0,desktop:0,...(day.devices||{})};day.devices[device]=Number(day.devices[device]||0)+1;
      const source=analyticsReferrerGroup(data?.referrer||"",data?.sourceHint||"");day.sources={direct:0,google:0,meta:0,x:0,whatsapp:0,share:0,internal:0,other:0,...(day.sources||{})};day.sources[source]=Number(day.sources[source]||0)+1;
      const refDomain=analyticsReferrerDomain(data?.referrer||"");if(refDomain&&!/koteretplus|singles-pr\.workers\.dev/.test(refDomain)){day.referrerDomains={...(day.referrerDomains||{})};day.referrerDomains[refDomain]=Number(day.referrerDomains[refDomain]||0)+1;day.referrerDomains=analyticsTrimCounts(day.referrerDomains,30);}
      day.updatedAt=new Date().toISOString();
      await storage.put(dayKey,day);
      const hour=await storage.get(hourKey)||{date:parts.date,hour:parts.hour,views:0,pages:{home:0,escalation:0,info:0,other:0}};hour.views=Number(hour.views||0)+1;hour.pages={home:0,escalation:0,info:0,other:0,...(hour.pages||{})};hour.pages[page]=Number(hour.pages[page]||0)+1;hour.updatedAt=new Date().toISOString();await storage.put(hourKey,hour);
      const byHour=await storage.get("analytics.hourOfDay")||Array.from({length:24},(_,h)=>({hour:h,views:0}));if(!byHour[parts.hour])byHour[parts.hour]={hour:parts.hour,views:0};byHour[parts.hour].views=Number(byHour[parts.hour].views||0)+1;await storage.put("analytics.hourOfDay",byHour);
      return json({ok:true,total:Number(summary.totalViews||0),pageTotal:Number(summary.pages?.[page]||0),today:Number(day.views||0),uniqueToday:Number(day.unique||0)},200,{"Cache-Control":"no-store"});
    }

    if(url.pathname==="/analytics/public"){
      const page=String(url.searchParams.get("page")||"home");const summary=await storage.get("analytics.summary")||{totalViews:0,pages:{}};const parts=analyticsJerusalemParts();const day=await storage.get(`analytics.day:${parts.date}`)||{};
      return json({ok:true,total:Number(summary.totalViews||0),pageTotal:Number(summary.pages?.[page]||0),today:Number(day.views||0),pageToday:Number(day.pages?.[page]||0)},200,{"Cache-Control":"no-store"});
    }

    if(url.pathname==="/admin/session/create"&&request.method==="POST"){
      const data=await request.json().catch(()=>({}));
      const tokenHash=String(data?.tokenHash||"").replace(/[^a-zA-Z0-9_-]/g,"").slice(0,120);
      if(tokenHash.length<20)return json({error:"Invalid admin session"},400,{"Cache-Control":"no-store"});
      const now=Date.now(),maxAge=Math.max(86400,Math.min(Number(data?.maxAge)||ADMIN_SESSION_MAX_AGE,ADMIN_SESSION_MAX_AGE));
      const deviceId=String(data?.deviceId||"").replace(/[^a-zA-Z0-9._:-]/g,"").slice(0,120);
      await storage.put(`admin.session:${tokenHash}`,{tokenHash,deviceId,createdAt:new Date(now).toISOString(),lastSeenAt:new Date(now).toISOString(),expiresAt:new Date(now+maxAge*1000).toISOString(),userAgent:String(data?.userAgent||"").slice(0,220)});
      return json({ok:true},200,{"Cache-Control":"no-store"});
    }
    if(url.pathname==="/admin/session/verify"&&request.method==="POST"){
      const data=await request.json().catch(()=>({})),tokenHash=String(data?.tokenHash||"").replace(/[^a-zA-Z0-9_-]/g,"").slice(0,120);
      if(!tokenHash)return json({ok:false},401,{"Cache-Control":"no-store"});
      const key=`admin.session:${tokenHash}`,row=await storage.get(key);
      if(!row)return json({ok:false},401,{"Cache-Control":"no-store"});
      const expiresAt=Date.parse(row.expiresAt||0);if(!Number.isFinite(expiresAt)||expiresAt<=Date.now()){await storage.delete(key);return json({ok:false},401,{"Cache-Control":"no-store"})}
      const lastSeenAt=Date.parse(row.lastSeenAt||0);if(!Number.isFinite(lastSeenAt)||Date.now()-lastSeenAt>60*60*1000)await storage.put(key,{...row,lastSeenAt:new Date().toISOString()});
      return json({ok:true},200,{"Cache-Control":"no-store"});
    }
    if(url.pathname==="/admin/session/delete"&&request.method==="POST"){
      const data=await request.json().catch(()=>({})),tokenHash=String(data?.tokenHash||"").replace(/[^a-zA-Z0-9_-]/g,"").slice(0,120);
      if(tokenHash)await storage.delete(`admin.session:${tokenHash}`);
      return json({ok:true},200,{"Cache-Control":"no-store"});
    }

    if(url.pathname==="/admin/register-device"&&request.method==="POST"){
      const data=await request.json().catch(()=>({}));
      const deviceId=String(data?.deviceId||"").replace(/[^a-zA-Z0-9._:-]/g,"").slice(0,120);
      if(!deviceId)return json({error:"מזהה מכשיר חסר"},400,{"Cache-Control":"no-store"});
      const key=`admin.device:${deviceId}`,existing=await storage.get(key),now=new Date().toISOString();
      const notificationsEnabled=data?.notificationsEnabled===true?true:(existing?.notificationsEnabled!==false);
      await storage.put(key,{deviceId,userAgent:String(data?.userAgent||existing?.userAgent||"").slice(0,220),registeredAt:existing?.registeredAt||now,lastSeenAt:now,notificationsEnabled});
      const currentSessionHash=String(data?.currentSessionHash||"").replace(/[^a-zA-Z0-9_-]/g,"").slice(0,120);
      if(currentSessionHash){const sessionKey=`admin.session:${currentSessionHash}`,session=await storage.get(sessionKey);if(session)await storage.put(sessionKey,{...session,deviceId,lastSeenAt:now,userAgent:String(data?.userAgent||session?.userAgent||"").slice(0,220)});}
      return json({ok:true,deviceId,pushReady:!!(await storage.get(`device:${deviceId}`)),notificationsEnabled},200,{"Cache-Control":"no-store"});
    }

    if(url.pathname==="/admin/device"&&request.method==="POST"){
      const data=await request.json().catch(()=>({})),action=String(data?.action||"");
      const deviceId=String(data?.deviceId||"").replace(/[^a-zA-Z0-9._:-]/g,"").slice(0,120);
      const sessionHash=String(data?.sessionHash||"").replace(/[^a-zA-Z0-9_-]/g,"").slice(0,120);
      const currentSessionHash=String(data?.currentSessionHash||"").replace(/[^a-zA-Z0-9_-]/g,"").slice(0,120);
      let affected=0;
      if(action==="disconnect-device"){
        if(!deviceId)return json({error:"מזהה מכשיר חסר"},400,{"Cache-Control":"no-store"});
        const sessions=await storage.list({prefix:"admin.session:",limit:200});for(const [key,row] of sessions.entries()){if(String(row?.deviceId||"")===deviceId){await storage.delete(key);affected+=1;}}
        return json({ok:true,affected,pushPreserved:true},200,{"Cache-Control":"no-store"});
      }
      if(action==="disconnect-session"){
        if(!sessionHash)return json({error:"מזהה חיבור חסר"},400,{"Cache-Control":"no-store"});
        const key=`admin.session:${sessionHash}`;if(await storage.get(key)){await storage.delete(key);affected=1;}
        return json({ok:true,affected,pushPreserved:true},200,{"Cache-Control":"no-store"});
      }
      if(action==="disconnect-others"){
        if(!currentSessionHash)return json({error:"החיבור הנוכחי לא זוהה"},400,{"Cache-Control":"no-store"});
        const sessions=await storage.list({prefix:"admin.session:",limit:200});for(const [key,row] of sessions.entries()){if(String(row?.tokenHash||"")!==currentSessionHash){await storage.delete(key);affected+=1;}}
        return json({ok:true,affected,pushPreserved:true},200,{"Cache-Control":"no-store"});
      }
      if(action==="disable-admin-push"||action==="enable-admin-push"){
        if(!deviceId)return json({error:"מזהה מכשיר חסר"},400,{"Cache-Control":"no-store"});
        const key=`admin.device:${deviceId}`,row=await storage.get(key);if(!row)return json({error:"המכשיר לא נמצא"},404,{"Cache-Control":"no-store"});
        const notificationsEnabled=action==="enable-admin-push";await storage.put(key,{...row,notificationsEnabled,lastSeenAt:row.lastSeenAt||new Date().toISOString()});
        return json({ok:true,notificationsEnabled,pushSubscriptionPreserved:true},200,{"Cache-Control":"no-store"});
      }
      return json({error:"Unknown device action"},400,{"Cache-Control":"no-store"});
    }

    if(url.pathname==="/admin/dashboard"&&request.method==="POST"){
      const summary=await storage.get("analytics.summary")||{totalViews:0,pages:{}};
      const dayRows=[...(await storage.list({prefix:"analytics.day:"})).values()].map(stripAnalyticsDay).sort((a,b)=>String(a.date).localeCompare(String(b.date))).slice(-14);
      const hourRows=[...(await storage.list({prefix:"analytics.hour:"})).values()].sort((a,b)=>`${a.date}-${String(a.hour).padStart(2,"0")}`.localeCompare(`${b.date}-${String(b.hour).padStart(2,"0")}`)).slice(-48);
      const hourOfDay=await storage.get("analytics.hourOfDay")||Array.from({length:24},(_,hour)=>({hour,views:0}));
      const stats=await ensurePushStats(storage),lastResult=await storage.get("push.lastResult"),activeJob=await storage.get("push.job"),latestNotification=await storage.get("notification.latest"),latestLead=await storage.get("lead.latest"),leadCandidate=await storage.get("lead.candidate"),lastPushedFingerprint=await storage.get("lead.lastPushedFingerprint"),backgroundNews=await storage.get("push.backgroundNews.status"),backgroundHeartbeat=await storage.get("push.backgroundHeartbeat"),lastDecision=await storage.get("lead.lastDecision"),history=Array.isArray(await storage.get("push.history"))?await storage.get("push.history"):[],escalation=await storage.get("escalation.latest");
      const contactSummary=await storage.get("contact.summary")||{total:0,newCount:0};const contactRows=[...(await storage.list({prefix:"contact.item:"})).values()].sort((a,b)=>Date.parse(b.createdAt||0)-Date.parse(a.createdAt||0)).slice(0,30);
      const requestData=await request.json().catch(()=>({})),currentDeviceId=String(requestData?.currentDeviceId||"").replace(/[^a-zA-Z0-9._:-]/g,"").slice(0,120),currentSessionHash=String(requestData?.currentSessionHash||"").replace(/[^a-zA-Z0-9_-]/g,"").slice(0,120),nowIso=new Date().toISOString();
      if(currentSessionHash){const currentKey=`admin.session:${currentSessionHash}`,currentSession=await storage.get(currentKey);if(currentSession)await storage.put(currentKey,{...currentSession,deviceId:currentDeviceId||currentSession.deviceId||"",lastSeenAt:nowIso});}
      const sessionEntries=[...(await storage.list({prefix:"admin.session:",limit:200})).entries()],activeSessions=[];for(const [key,row] of sessionEntries){const expiresAt=Date.parse(row?.expiresAt||0);if(!Number.isFinite(expiresAt)||expiresAt<=Date.now()){await storage.delete(key);continue;}activeSessions.push({...row,sessionHash:String(row?.tokenHash||key.slice("admin.session:".length))});}
      const adminDeviceRows=[...(await storage.list({prefix:"admin.device:",limit:100})).values()];const deviceMap=new Map();let adminPushReady=0;
      for(const row of adminDeviceRows){const deviceId=String(row?.deviceId||"");if(!deviceId)continue;const mapped=String(await storage.get(`device:${deviceId}`)||""),notificationsEnabled=row?.notificationsEnabled!==false,pushReady=!!mapped&&notificationsEnabled;if(pushReady)adminPushReady+=1;deviceMap.set(deviceId,{deviceId,userAgent:String(row?.userAgent||""),registeredAt:row?.registeredAt||null,lastSeenAt:row?.lastSeenAt||null,notificationsEnabled,pushSubscription:!!mapped,pushReady,sessionActive:false,sessionCount:0,sessionCreatedAt:null,sessionLastSeenAt:null,current:deviceId===currentDeviceId});}
      const orphanSessions=[];for(const row of activeSessions){const deviceId=String(row?.deviceId||"");if(deviceId){let item=deviceMap.get(deviceId);if(!item){const mapped=String(await storage.get(`device:${deviceId}`)||"");item={deviceId,userAgent:String(row?.userAgent||""),registeredAt:row?.createdAt||null,lastSeenAt:row?.lastSeenAt||null,notificationsEnabled:true,pushSubscription:!!mapped,pushReady:!!mapped,sessionActive:false,sessionCount:0,sessionCreatedAt:null,sessionLastSeenAt:null,current:deviceId===currentDeviceId};deviceMap.set(deviceId,item);}item.sessionActive=true;item.sessionCount+=1;if(!item.userAgent)item.userAgent=String(row?.userAgent||"");if(!item.sessionCreatedAt||Date.parse(row?.createdAt||0)<Date.parse(item.sessionCreatedAt||0))item.sessionCreatedAt=row?.createdAt||item.sessionCreatedAt;if(!item.sessionLastSeenAt||Date.parse(row?.lastSeenAt||0)>Date.parse(item.sessionLastSeenAt||0))item.sessionLastSeenAt=row?.lastSeenAt||item.sessionLastSeenAt;}else orphanSessions.push({deviceId:"",sessionHash:row.sessionHash,userAgent:String(row?.userAgent||""),registeredAt:row?.createdAt||null,lastSeenAt:row?.lastSeenAt||null,notificationsEnabled:false,pushSubscription:false,pushReady:false,sessionActive:true,sessionCount:1,sessionCreatedAt:row?.createdAt||null,sessionLastSeenAt:row?.lastSeenAt||null,current:row.sessionHash===currentSessionHash,legacySession:true});}
      const adminDeviceItems=[...deviceMap.values(),...orphanSessions].sort((a,b)=>Number(b.current)-Number(a.current)||Date.parse(b.sessionLastSeenAt||b.lastSeenAt||0)-Date.parse(a.sessionLastSeenAt||a.lastSeenAt||0));
      const presenceRows=[...(await storage.list({prefix:"presence:",limit:5000})).entries()],onlineCutoff=Date.now()-150000;let onlineTotal=0,onlineHome=0,onlineEscalation=0;for(const [key,row] of presenceRows){const seen=Date.parse(row?.lastSeenAt||0);if(Number.isFinite(seen)&&seen>=onlineCutoff){onlineTotal+=1;if(row?.page==="escalation")onlineEscalation+=1;else onlineHome+=1;}else if(Number.isFinite(seen)&&Date.now()-seen>24*3600000)await storage.delete(key);}
      const peakHour=[...hourOfDay].sort((a,b)=>Number(b.views||0)-Number(a.views||0))[0]||{hour:0,views:0};
      const peakDay=[...dayRows].sort((a,b)=>Number(b.views||0)-Number(a.views||0))[0]||null;const todayParts=analyticsJerusalemParts();const today=stripAnalyticsDay(await storage.get(`analytics.day:${todayParts.date}`)||{date:todayParts.date,views:0,pages:{},unique:0,uniqueHome:0,uniqueEscalation:0,devices:{mobile:0,tablet:0,desktop:0},sources:{direct:0,google:0,meta:0,x:0,whatsapp:0,share:0,internal:0,other:0},referrerDomains:{}});
      return json({ok:true,version:"253.0.1",analytics:{summary,days:dayRows,hours:hourRows,hourOfDay,peakHour,peakDay,today},push:{subscriptions:Number(stats.count||0),platforms:stats.platforms||{},lastResult:lastResult||null,activeJob:activeJob||null,latestNotification:latestNotification||null,latestLead:latestLead||null,leadCandidate:leadCandidate||null,lastPushedFingerprint:lastPushedFingerprint||null,backgroundNews:backgroundNews||null,backgroundHeartbeat:backgroundHeartbeat||null,lastDecision:lastDecision||null,history:history.slice(-50).reverse(),adminDevices:{registered:adminDeviceRows.length,pushReady:adminPushReady,activeSessions:activeSessions.length,items:adminDeviceItems},online:{total:onlineTotal,home:onlineHome,escalation:onlineEscalation}},escalation:escalation?{score:escalation.score,level:escalation.level,updatedAt:escalation.updatedAt,delta6h:escalation.delta6h,sourceHealth:escalation.sourceHealth,coverage:escalation.coverage}:null,contacts:{total:Number(contactSummary.total||0),newCount:Number(contactSummary.newCount||0),items:contactRows}},200,{"Cache-Control":"no-store"});
    }

    if(url.pathname==="/admin/contact"&&request.method==="POST"){
      const data=await request.json().catch(()=>({}));const action=String(data?.action||""),id=String(data?.id||"");
      const rows=await storage.list({prefix:"contact.item:"});let foundKey="",item=null;for(const [key,row] of rows.entries()){if(String(row?.id||"")===id){foundKey=key;item=row;break;}}
      if(!foundKey||!item)return json({error:"הפנייה לא נמצאה"},404,{"Cache-Control":"no-store"});
      const summary=await storage.get("contact.summary")||{total:0,newCount:0};
      if(action==="read"){if(item.status==="new")summary.newCount=Math.max(0,Number(summary.newCount||0)-1);item={...item,status:"read",handledAt:new Date().toISOString()};await storage.put(foundKey,item);await storage.put("contact.summary",summary);return json({ok:true},200,{"Cache-Control":"no-store"});}
      if(action==="delete"){if(item.status==="new")summary.newCount=Math.max(0,Number(summary.newCount||0)-1);summary.total=Math.max(0,Number(summary.total||0)-1);await storage.delete(foundKey);await storage.put("contact.summary",summary);return json({ok:true},200,{"Cache-Control":"no-store"});}
      return json({error:"Unknown contact action"},400,{"Cache-Control":"no-store"});
    }

    if(url.pathname==="/admin/push"&&request.method==="POST"){
      const data=await request.json().catch(()=>({}));const action=String(data?.action||"");
      if(action==="test"){
        const result=await queuePushJob(storage,{fingerprint:`test:${Date.now()}:${crypto.randomUUID()}`,kind:"test",title:data?.title||"בדיקת Push — כותרת פלוס",body:data?.body||"אם קיבלת את ההתראה הזאת, מערכת ה-Push פועלת תקין במכשיר הזה.",url:data?.url||"/"},data?.deviceId||"");
        return json(result,result.ok?200:400,{"Cache-Control":"no-store"});
      }
      if(action==="send"){
        if(!String(data?.title||"").trim())return json({error:"יש להזין כותרת ל-Push"},400,{"Cache-Control":"no-store"});
        const result=await queuePushJob(storage,{fingerprint:`manual:${Date.now()}:${crypto.randomUUID()}`,kind:"manual",title:data.title,body:data.body||"עדכון חדש מכותרת פלוס",url:data.url||"/"});
        return json(result,200,{"Cache-Control":"no-store"});
      }
      return json({error:"Unknown push action"},400,{"Cache-Control":"no-store"});
    }

    if(url.pathname==="/status"){
      const latest=await storage.get("lead.latest");
      const previous=await storage.get("lead.lastPushedFingerprint");
      const stats=await ensurePushStats(storage);
      const lastResult=await storage.get("push.lastResult");
      const activeJob=await storage.get("push.job");
      const background=await storage.get("push.backgroundNews.status");
      const heartbeat=await storage.get("push.backgroundHeartbeat");
      const backgroundMonitor=await storage.get("push.backgroundMonitor");
      const backgroundLastError=await storage.get("push.backgroundLastError");
      const lastDecision=await storage.get("lead.lastDecision");
      const lastFailureDetails=await storage.get("push.lastFailureDetails");
      const fullDisplay=await storage.get("lead.fullDisplay");
      const displayLatest=await storage.get("lead.displayLatest");
      const displayDiagnostic=fullDisplay?{fingerprint:String(fullDisplay.fingerprint||""),savedAt:fullDisplay.savedAt||null,sources:Number(fullDisplay.uniqueSources||0),reports:Array.isArray(fullDisplay.reports)?fullDisplay.reports.length:0,hasImage:!!String(fullDisplay?.item?.imageUrl||"").trim(),title:String(displayLatest?.title||fullDisplay?.item?.title||""),mode:String(displayLatest?.displayReason||""),pushQualified:displayLatest?.pushQualified===true}:null;
      return json({enabled:true,subscriptions:Number(stats.count||0),platforms:stats.platforms||{},lastPushedFingerprint:previous||null,latest:latest||null,leadDisplay:displayDiagnostic,background:background||null,backgroundHeartbeat:heartbeat||null,backgroundMonitor:backgroundMonitor||null,backgroundLastError:backgroundLastError||null,lastDecision:lastDecision||null,fanoutActive:!!activeJob,lastResult:lastResult||null,lastFailureDetails:lastFailureDetails||null,version:"253.0.1"},200,{"Cache-Control":"no-store"});
    }

    if(url.pathname==="/escalation/summary"&&request.method==="GET"){
      const last=await storage.get("escalation.latest");
      const fresh=last?.modelVersion===ESCALATION_MODEL_VERSION&&Date.now()-Date.parse(last.updatedAt)<12*60000;
      if(!fresh)return json({ok:false,latest:null});
      const {score,level,levelKey,updatedAt,delta6h,availableSignals,totalSignals,coverage}=last;
      return json({ok:true,latest:{score,level,levelKey,updatedAt,delta6h,availableSignals,totalSignals,coverage}});
    }
    if(url.pathname==="/escalation/public"&&request.method==="GET") {
      const latest=await storage.get("escalation.latest");
      const history=escPublicHistory(await storage.get("escalation.history"));
      if(!latest)return json({ok:false,latest:null,history,methodology:{modelVersion:ESCALATION_MODEL_VERSION,weights:ESCALATION_WEIGHTS,refreshSeconds:60,externalRefreshMinutes:15,scoreMeaning:"intensity-not-probability",signalFamilies:Object.keys(ESCALATION_WEIGHTS).length,sourcesConfigured:SOURCES.length+2,corroborationThreshold:60}},200,{"Cache-Control":"no-store"});
      return json({ok:true,latest,history,experimental:latest.experimental||{},methodology:{modelVersion:ESCALATION_MODEL_VERSION,weights:ESCALATION_WEIGHTS,refreshSeconds:60,externalRefreshMinutes:15,scoreMeaning:"intensity-not-probability",signalFamilies:Object.keys(ESCALATION_WEIGHTS).length,sourcesConfigured:SOURCES.length+2,corroborationThreshold:60}},200,{"Cache-Control":"no-store"});
    }

    if(url.pathname==="/escalation/claim"&&request.method==="POST") {
      const latest=await storage.get("escalation.latest");
      const background=(await request.json().catch(()=>null))?.background===true;
      const external=await storage.get("escalation.external");
      const externalUpdatedAt=await storage.get("escalation.external.updatedAt");
      const lock=await storage.get("escalation.lock");
      const now=Date.now();
      const latestAge=latest?now-Date.parse(latest.updatedAt||0):Infinity;
      const lockAge=lock?now-Date.parse(lock.at||0):Infinity;
      // Reserve the scheduled collector's slot so a viewer cannot block the rotation.
      const phase=now%300000;
      const ttl=!background&&(phase>=240000||phase<45000)?390000:ESCALATION_PUBLIC_REFRESH_MS;
      const needsPublic=!background&&((latest&&latestAge<ttl)||(lock&&lockAge<ESCALATION_LOCK_MS));
      const history=needsPublic?escPublicHistory(await storage.get("escalation.history")):[];
      const publicState={ok:!!latest,latest:latest||null,history,experimental:latest?.experimental||{},methodology:{modelVersion:ESCALATION_MODEL_VERSION,weights:ESCALATION_WEIGHTS,refreshSeconds:60,externalRefreshMinutes:15,scoreMeaning:"intensity-not-probability",signalFamilies:Object.keys(ESCALATION_WEIGHTS).length,sourcesConfigured:SOURCES.length+2,corroborationThreshold:60}};
      if(latest&&Number.isFinite(latestAge)&&latestAge<ttl)return json({claimed:false,reason:"fresh",public:publicState},200,{"Cache-Control":"no-store"});
      if(lock&&Number.isFinite(lockAge)&&lockAge<ESCALATION_LOCK_MS)return json({claimed:false,reason:"locked",public:publicState},200,{"Cache-Control":"no-store"});
      const token=crypto.randomUUID();
      await storage.put("escalation.lock",{token,at:new Date().toISOString()});
      const externalAge=externalUpdatedAt?now-Date.parse(externalUpdatedAt):Infinity;
      const priorNews=!background&&latest?.signals?.find(s=>s.key==="news");
      const priorCounts=priorNews&&latest.signals.find(s=>s.key==="official")?.stats?.localCounts;
      const newsContext=priorNews?.available&&priorCounts&&now-Date.parse(priorNews.checkedAt)<390000
        ? {news:{...priorNews,score:priorNews.rawSignalScore},localCounts:priorCounts}:null;
      return json({claimed:true,token,newsContext,external:external||null,externalUpdatedAt:externalUpdatedAt||null,externalDue:!external||!Number.isFinite(externalAge)||externalAge>ESCALATION_EXTERNAL_TTL_MS},200,{"Cache-Control":"no-store"});
    }

    if(url.pathname==="/escalation/snapshot"&&request.method==="POST") {
      try{
        const payload=await request.json().catch(()=>({}));const result=await buildEscalationSnapshot(storage,payload);const candidate=result?._pushCandidate||null;delete result._pushCandidate;
        if(candidate){
          const state=await storage.get("escalation.push.state")||{lastAt:null,lastScore:0,thresholds:{}};const now=Date.now();const since=state.lastAt?now-Date.parse(state.lastAt):Infinity;const threshold=candidate.threshold?String(candidate.threshold):"";const lastThreshold=threshold&&state.thresholds?.[threshold]?Date.parse(state.thresholds[threshold]):0;
          const allowed=threshold?(now-lastThreshold>12*3600000):(since>2*3600000);
          if(allowed){const queued=await queuePushJob(storage,candidate);if(queued.ok){state.lastAt=new Date().toISOString();state.lastScore=candidate.score;state.thresholds={...(state.thresholds||{})};if(threshold)state.thresholds[threshold]=state.lastAt;await storage.put("escalation.push.state",state);}}
        }
        return json(result,200,{"Cache-Control":"no-store"});
      }
      catch(error){await storage.delete("escalation.lock");return json({error:String(error?.message||error)},500,{"Cache-Control":"no-store"});}
    }

    if(url.pathname==="/background-heartbeat"&&request.method==="POST"){
      const data=await request.json().catch(()=>({}));
      const nowIso=new Date().toISOString();
      const previousMonitor=await storage.get("push.backgroundMonitor");
      const previousStarted=Date.parse(previousMonitor?.startedAt||previousMonitor?.at||0);
      if(previousMonitor?.state==="running"&&Number.isFinite(previousStarted)&&Date.now()-previousStarted>45000){
        await storage.put("push.backgroundLastError",{
          at:nowIso,tickStartedAt:String(previousMonitor?.tickStartedAt||""),phase:String(previousMonitor?.phase||"unknown"),
          error:"PREVIOUS_RUN_INCOMPLETE_OR_TIMED_OUT",elapsedMs:Date.now()-previousStarted,version:"253.0.1"
        });
      }
      const heartbeat={at:nowIso,tickStartedAt:String(data?.tickStartedAt||""),version:"253.0.1"};
      await storage.put("push.backgroundHeartbeat",heartbeat);
      // V248: piggyback bounded housekeeping on the existing heartbeat. The helper
      // is a no-op on 1,439 of 1,440 daily ticks and creates no extra DO request.
      await maybeRunDailyStorageRetentionV248(storage);
      // Reuse the monitor snapshot already read above; storeBackgroundMonitor
      // still applies all V234 ordering/rank protections before writing.
      await storeBackgroundMonitor(storage,{state:"running",phase:"heartbeat",tickStartedAt:heartbeat.tickStartedAt,elapsedMs:0},previousMonitor);
      return json({ok:true,...heartbeat},200,{"Cache-Control":"no-store"});
    }

    if(url.pathname==="/background-monitor"&&request.method==="POST"){
      const data=await request.json().catch(()=>({}));
      const row=await storeBackgroundMonitor(storage,data);
      return json({ok:true,...row},200,{"Cache-Control":"no-store"});
    }

    if(url.pathname==="/background-news"&&request.method==="POST"){
      const data=await request.json().catch(()=>({}));
      const incoming=data?.shards&&typeof data.shards==="object"?data.shards:{};
      const collectorFailures=data?.collectorFailures&&typeof data.collectorFailures==="object"?data.collectorFailures:{};
      const now=Date.now();
      let storedCount=0;
      const incomingRows=new Map();
      for(const shard of ESCALATION_SHARDS){
        const payload=incoming?.[shard];
        if(!payload||!Array.isArray(payload?.items))continue;
        const generated=Date.parse(payload?.generatedAt||0);
        if(!Number.isFinite(generated)||generated>now+10*60*1000)continue;
        const row={payload,storedAt:new Date(now).toISOString()};
        await storage.put(`push.newsShard:${shard}`,row);
        incomingRows.set(shard,row);
        storedCount++;
      }

      const payloads=[];
      const shardAges={};
      for(const shard of ESCALATION_SHARDS){
        // V237: a shard successfully PUT above is already available in this same
        // invocation. Reuse it directly and only hit Storage for missing shards,
        // preserving the existing fallback/stale-delete behavior byte-for-byte.
        const row=incomingRows.has(shard)?incomingRows.get(shard):await storage.get(`push.newsShard:${shard}`);
        const payload=row?.payload;
        const generated=Date.parse(payload?.generatedAt||0);
        if(!payload||!Array.isArray(payload?.items)||!Number.isFinite(generated)||now-generated>2*60*60*1000){
          if(row)await storage.delete(`push.newsShard:${shard}`);
          continue;
        }
        shardAges[shard]=Math.max(0,Math.round((now-generated)/1000));
        payloads.push(payload);
      }

      const cutoff=now-30*60*60*1000;
      // The scheduled collector and the reader may run in different edge locations.
      // Analyze the already flattened private feed here, never send article text.
      const rows=flattenNewsPayloadRows(payloads);
      const recent=rows.filter((item)=>{
        const t=Date.parse(item?.publishedAt||0);
        return Number.isFinite(t)&&t>=cutoff&&t<=now+10*60*1000;
      }).map((item)=>({...item,category:classify(item)})).sort((a,b)=>Date.parse(b.publishedAt)-Date.parse(a.publishedAt));
      const clustered=recent.length?clusterItems(recent):[];
      // V217: keep the strict V214 selector, but align autonomous Push with the
      // actual public hero when the hero is a NEW, fresh, multi-source editorial
      // choice. This avoids the contradictory state where the site declares a
      // story "the main story now" yet subscribers remain silent for hours.
      const strictPushEntry=clustered.length?selectServerPushLead(clustered,now):null;
      let displayEntry=clustered.length?selectServerDisplayLead(clustered,now,strictPushEntry):null;
      const lastPushedStateForBridge=await storage.get("lead.lastPushedState");
      const displayPushBridge=serverDisplayLeadPushBridge(displayEntry,lastPushedStateForBridge,now);
      const displayDiffersFromStrict=!!displayEntry&&(!strictPushEntry||String(displayEntry.fingerprint||"")!==String(strictPushEntry.fingerprint||""));
      const safetyNet=clustered.length?serverPushSafetyEntry(clustered,lastPushedStateForBridge,now):{entry:null,reason:"no-news",minutesSinceLastPush:displayPushBridge?.minutesSinceLastPush};
      const strictProbe=strictPushEntry?serverLeadPayload(strictPushEntry):null;
      const strictSameAsLast=!!strictProbe&&!!lastPushedStateForBridge?.fingerprint&&leadPushSameStory(lastPushedStateForBridge,strictProbe);
      let notificationEntry=displayDiffersFromStrict&&displayPushBridge.eligible?displayEntry:(strictPushEntry&&!strictSameAsLast?strictPushEntry:null);
      let pushSelectionMode=displayDiffersFromStrict&&displayPushBridge.eligible?"display-main-headline":notificationEntry?"strict":"";
      let pushSelectionReason=displayDiffersFromStrict&&displayPushBridge.eligible?displayPushBridge.reason:notificationEntry?"strict-qualified":"";
      // V217 safety net: after prolonged silence, a DIFFERENT credible 2+ source
      // story may become both the public hero and Push candidate. An old strict
      // winner that is merely the SAME already-pushed story must not block it.
      if(!notificationEntry&&safetyNet.entry){
        notificationEntry=safetyNet.entry;
        displayEntry=safetyNet.entry;
        pushSelectionMode="silence-safety-net";
        pushSelectionReason=safetyNet.reason;
      }
      // If there is no different eligible story, continue feeding the strict
      // current story to /lead so legitimate material updates can still trigger
      // the existing story-update path. Dedupe prevents a repeat otherwise.
      if(!notificationEntry&&strictPushEntry){
        notificationEntry=strictPushEntry;
        pushSelectionMode="strict-existing-story";
        pushSelectionReason="same-strict-story-update-check";
      }
      const payload=serverLeadPayload(notificationEntry);
      if(payload){
        payload.pushSelectionMode=pushSelectionMode||"strict";
        payload.pushSelectionReason=pushSelectionReason||"strict-qualified";
      }
      const topCandidates=serverPushCandidateDiagnostics(clustered,lastPushedStateForBridge,notificationEntry,strictPushEntry,now);
      let displaySnapshot=serverLeadDisplaySnapshot(displayEntry);
      let displaySummary=displayEntry?serverLeadDisplaySummary(displayEntry,now,!!notificationEntry&&String(displayEntry.fingerprint||"")===String(notificationEntry.fingerprint||"")):null;
      let displayRecovered=false;
      if(!displaySnapshot){
        const latestForDisplay=await storage.get("lead.latest");
        const recoveredEntry=serverRecoverDisplayEntryForLatest(clustered,latestForDisplay,now);
        if(recoveredEntry){
          recoveredEntry.displayReason="verified-recovery";
          displayEntry=recoveredEntry;
          displaySnapshot=serverLeadDisplaySnapshot(recoveredEntry);
          displaySummary=serverLeadDisplaySummary(recoveredEntry,now,false);
          displayRecovered=!!displaySnapshot;
        }
      }
      if(displaySnapshot){
        await storage.put("lead.fullDisplay",displaySnapshot);
        if(displaySummary)await storage.put("lead.displayLatest",displaySummary);
      }
      const incomingShardNames=ESCALATION_SHARDS.filter((shard)=>incoming?.[shard]&&Array.isArray(incoming[shard]?.items));
      const expectedShards=Math.max(1,Math.min(ESCALATION_SHARDS.length,Number(data?.expectedShards)||ESCALATION_SHARDS.length));
      const completeFresh=storedCount>=expectedShards&&incomingShardNames.length>=expectedShards;
      // sites-3 contains the lowest-priority/official HTML fallbacks and can be
      // blocked as a group by upstream anti-bot rules. Do not make one failed
      // auxiliary shard turn the otherwise autonomous 5-shard newsroom snapshot
      // back into a browser-dependent 45-second candidate. Keep completeFresh
      // truthful, but expose a strict core quorum for Push decisions.
      const corePushShards=["sites-1","sites-2","telegram-1","telegram-2","telegram-3"];
      const quorumReady=corePushShards.every((shard)=>incomingShardNames.includes(shard))&&recent.length>=20;
      const status={at:new Date(now).toISOString(),tickStartedAt:String(data?.tickStartedAt||""),storedThisRun:storedCount,expectedShards,completeFresh,quorumReady,incomingShards:incomingShardNames,availableShards:payloads.length,shardAges,collectorFailures,recentItems:recent.length,leadFingerprint:payload?.fingerprint||"",leadTitle:payload?.title||"",leadBreaking:payload?.breaking===true,leadEditorialScore:Number(payload?.editorialScore)||0,leadHotScore:Number(payload?.hotScore)||0,leadAgeMinutes:Number(payload?.ageMinutes)||0,leadSpreadMinutes:Number(payload?.spreadMinutes)||0,pushSelectionMode:String(payload?.pushSelectionMode||""),pushSelectionReason:String(payload?.pushSelectionReason||""),minutesSinceLastPush:Number.isFinite(safetyNet?.minutesSinceLastPush)?Math.max(0,Math.round(safetyNet.minutesSinceLastPush)):Number.isFinite(displayPushBridge?.minutesSinceLastPush)?Math.max(0,Math.round(displayPushBridge.minutesSinceLastPush)):null,strictLeadFingerprint:strictPushEntry?.fingerprint||"",topCandidates,displayRecovered,displayFingerprint:displaySnapshot?.fingerprint||"",displayTitle:displaySummary?.title||"",displaySources:Number(displaySummary?.sources)||0,displayOfficial:displaySummary?.official===true,displayAgeMinutes:Math.max(0,Math.round(Number(displayEntry?.ageMinutes)||0)),displayMode:String(displayEntry?.displayReason||""),displayPushQualified:displaySummary?.pushQualified===true};
      await storage.put("push.backgroundNews.status",status);

      // V234: process the selected lead inside the PushHub Durable Object. This
      // makes the decisive Push step independent of the Cron -> DO response
      // round trip. Even if the caller-side watchdog times out while the DO is
      // finishing, the lead decision and queueing continue here.
      let leadResult=null;
      if(payload){
        payload.backgroundComplete=completeFresh===true||quorumReady===true;
        payload.backgroundFreshShards=Number(storedCount||0);
        try{
          const localLeadResponse=await this.fetch(new Request("https://push.internal/lead",{
            method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)
          }));
          leadResult=await localLeadResponse.json().catch(()=>null);
          if(!localLeadResponse.ok)throw new Error(`BACKGROUND_LEAD_HTTP_${localLeadResponse.status}`);
        }catch(error){
          const message=String(error?.message||error);
          await storeBackgroundMonitor(storage,{state:"failed",phase:"lead",tickStartedAt:String(data?.tickStartedAt||""),elapsedMs:Math.max(0,Date.now()-Date.parse(data?.tickStartedAt||Date.now())),freshShards:storedCount,collectorFailures,error:message});
          return json({ok:false,error:message,payload,leadResult,...status},500,{"Cache-Control":"no-store"});
        }
      }
      await storeBackgroundMonitor(storage,{state:"complete",phase:"complete",tickStartedAt:String(data?.tickStartedAt||""),elapsedMs:Math.max(0,Date.now()-Date.parse(data?.tickStartedAt||Date.now())),freshShards:storedCount,collectorFailures});
      if(data.withEscalation===true){
        const cacheData={rows,freshestAt:payloads.map(p=>p.generatedAt).sort().at(-1)};
        return json({ok:true,newsContext:{news:scoreKoteretNews(cacheData),localCounts:escOfficialCounts(cacheData)}},200,{"Cache-Control":"no-store"});
      }
      return json({ok:true,payload,leadResult,...status},200,{"Cache-Control":"no-store"});
    }

    if(url.pathname==="/lead"&&request.method==="POST"){
      let payload=await request.json().catch(()=>null);
      if(!payload?.fingerprint||!payload?.title)return json({error:"Invalid lead"},400);
      const now=Date.now();
      payload={
        ...payload,
        fingerprint:String(payload.fingerprint||"").slice(0,220),
        title:cleanPushTitle(payload.title||""),
        sources:Math.max(0,Math.min(100,Number(payload.sources)||0)),
        official:payload.official===true,
        at:Number.isFinite(Date.parse(payload.at||0))?new Date(Date.parse(payload.at)).toISOString():new Date(now).toISOString(),
        firstAt:Number.isFinite(Date.parse(payload.firstAt||0))?new Date(Date.parse(payload.firstAt)).toISOString():"",
        origin:String(payload.origin||"background")==="site"?"site":"background",
        backgroundComplete:payload.backgroundComplete===true,
        backgroundFreshShards:Math.max(0,Math.min(ESCALATION_SHARDS.length,Number(payload.backgroundFreshShards)||0)),
        receivedAt:new Date(now).toISOString()
      };

      // V200 — the newsroom lead is the Push hook.  Once the same editorial
      // selector that powers "הסיפור המרכזי עכשיו" replaces the lead, Push is
      // no longer allowed to veto that replacement with a second set of quality,
      // age or stability rules.  A browser render can trigger this immediately;
      // the scheduled Worker feeds the very same endpoint when every tab/PWA is
      // closed, so delivery never depends on a visitor being online.
      const previousLatest=await storage.get("lead.latest");
      let observed=await storage.get("lead.observed.v200")||await storage.get("lead.observed.v199")||await storage.get("lead.observed.v198")||await storage.get("lead.observed.v197");
      if(!observed&&previousLatest?.fingerprint)observed=previousLatest;
      let lastState=await storage.get("lead.lastPushedState");
      await storage.put("lead.latest",payload);

      // First ever observation only establishes a baseline. The previous-release
      // lead.latest is reused during upgrade, preventing a deploy from replaying
      // a headline that was already on screen before V200 became active.
      if(!observed?.fingerprint){
        await storage.put("lead.observed.v200",payload);
        await storage.delete("lead.candidate");
        return json({ok:true,primed:true,pushed:0,reason:"first-observation"});
      }

      const recentPushedRows=recentLeadPushes(await storage.get("lead.recentPushedStories"));
      const recentSameEvent=[...recentPushedRows].reverse().find((row)=>leadPushSameStory(row,payload))||null;
      const samePushedStory=!!lastState&&leadPushSameStory(lastState,payload);
      const sameObservedOnly=leadPushSameStory(observed,payload);
      // V220: if the current cluster drifts in wording/fingerprint while sources
      // accumulate, the last delivered event ledger remains authoritative. This
      // prevents the same real-world event from being mistaken for a new story.
      const sameObservedStory=sameObservedOnly||samePushedStory||!!recentSameEvent;
      // Only a state that actually belongs to THIS event may authorize an update
      // Push. Never compare against an unrelated globally-last pushed story.
      const sameEventState=samePushedStory?lastState:(recentSameEvent||null);
      const observedFingerprintChanged=String(observed.fingerprint||"")!==String(payload.fingerprint||"");
      let changeKind="";
      let changeReason="";
      let titleDelta=null;
      let materialDevelopment=null;

      if(!sameObservedStory){
        // A browser render is the strongest possible signal: the hero actually
        // changed on the public site, so broadcast immediately. When nobody has
        // the site open the Cron is the fallback editor; require the same server
        // winner on two consecutive scheduled observations (~1 minute) so a
        // half-refreshed shard can never create a false Push. No quality/freshness
        // veto is applied after that confirmation.
        if(payload.origin==="background"&&payload.backgroundComplete!==true){
          // Partial scheduled snapshots keep the safety gate. A complete V200
          // six-shard snapshot is already deterministic and may fire immediately.
          const candidateKey=pushIdentityHash(payload.fingerprint);
          let candidate=await storage.get("lead.backgroundCandidate.v200")||await storage.get("lead.backgroundCandidate.v199")||await storage.get("lead.backgroundCandidate.v198")||await storage.get("lead.backgroundCandidate.v197");
          if(candidate?.payload&&leadPushSameStory(candidate.payload,payload)){
            candidate={...candidate,key:candidateKey,observations:Number(candidate.observations||1)+1,lastSeenAt:new Date(now).toISOString(),payload};
          }else{
            candidate={key:candidateKey,observations:1,firstSeenAt:new Date(now).toISOString(),lastSeenAt:new Date(now).toISOString(),payload};
          }
          await storage.put("lead.backgroundCandidate.v200",candidate);
          const stableMs=now-Date.parse(candidate.firstSeenAt||now);
          if(candidate.observations<2||stableMs<45000){
            await storage.put("lead.lastDecision",{at:new Date().toISOString(),origin:payload.origin,fingerprint:payload.fingerprint,title:payload.title,changeKind:null,reason:"background-partial-confirmation",queued:false,observations:candidate.observations,stableSeconds:Math.round(stableMs/1000),backgroundFreshShards:payload.backgroundFreshShards});
            return json({ok:true,changed:true,pending:true,queued:false,reason:"background-partial-confirmation",observations:candidate.observations,stableSeconds:Math.round(stableMs/1000),backgroundFreshShards:payload.backgroundFreshShards,subscriptions:Number((await ensurePushStats(storage)).count||0)});
          }
        }
        changeKind="new-story";
        changeReason=payload.origin==="site"?"lead-replaced":payload.backgroundComplete===true?"background-complete-lead":"background-partial-confirmed";
      }else if(sameEventState){
        // V220: SAME EVENT = one Push. Growing source count, a new representative
        // headline, image change or ordinary rewrite do not qualify. A second
        // Push is reserved for a concrete factual development only.
        materialDevelopment=leadPushMaterialDevelopment(sameEventState,payload);
        titleDelta=materialDevelopment.titleDelta;
        const lastAt=Date.parse(sameEventState.latestAt||sameEventState.at||0);
        const nextAt=Date.parse(payload.at||0);
        const newReport=Number.isFinite(nextAt)&&(!Number.isFinite(lastAt)||nextAt>lastAt+30*1000);
        const sameMaterialSignature=String(sameEventState.materialSignature||"")&&String(sameEventState.materialSignature||"")===String(materialDevelopment.signature||"");
        if(materialDevelopment.material&&newReport&&!sameMaterialSignature){
          const pushedAt=Date.parse(sameEventState.pushedAt||0);
          const sincePush=Number.isFinite(pushedAt)?now-pushedAt:Infinity;
          const minGap=60*1000;
          if(sincePush>=minGap){changeKind="story-update";changeReason="factual-development";}
          else changeReason="update-cooldown";
        }else if(!newReport&&materialDevelopment.material)changeReason="no-new-report";
        else if(sameMaterialSignature)changeReason="same-material-development";
        else if(titleDelta.changed)changeReason="same-event-rewrite-or-source-growth";
        else changeReason="same-headline";
      }else{
        // Legacy safety: if the current story is the same but no historical
        // sent-state exists, do not manufacture an update Push.
        changeReason=observedFingerprintChanged?"same-story-fingerprint-change":"same-headline";
      }

      let queued=null;
      if(changeKind){
        // Cross-origin/server-client dedupe: the page and Cron can observe the
        // same replacement within seconds and their raw fingerprints may differ
        // slightly. The recent editorial ledger compares story/title/time before
        // a second fan-out is allowed.
        const duplicate=await recentLeadPushDuplicate(storage,payload);
        if(!duplicate){
          const sourceCount=Math.max(2,Number(payload.sources||0));
          const basisState=sameObservedStory?(sameEventState||lastState):null;
          const eventId=leadPushEventId(payload,basisState);
          const currentMaterial=materialDevelopment||leadPushMaterialDevelopment(basisState||{},payload);
          const updateSuffix=changeKind==="story-update"?`:${pushIdentityHash(currentMaterial.signature||pushTitleIdentity(payload.title))}`:"";
          // V220 uses the stable event id for a new-story Push and a factual
          // development signature for updates. Source-count growth cannot create
          // a new notification identity anymore.
          const notificationFingerprint=`lead:${changeKind}:${eventId}${updateSuffix}`;
          queued=await queuePushJob(storage,{fingerprint:notificationFingerprint,kind:"hot-story",title:`הסיפור המרכזי · ${sourceCount} מקורות`,body:`🔥 ${cleanPushTitle(payload.title)}`,url:"/",at:payload.at,sources:sourceCount,changeKind,textPolicy:"source-original-title-v251"});
          if(queued.ok){
            const pushedState={fingerprint:payload.fingerprint,eventId,title:payload.title,titleKey:pushTitleIdentity(payload.title),materialSignature:currentMaterial.signature,latestAt:payload.at,firstAt:payload.firstAt,pushedAt:new Date().toISOString(),kind:changeKind,sources:sourceCount,official:!!payload.official};
            await storage.put("lead.lastPushedFingerprint",payload.fingerprint);
            await storage.put("lead.lastPushedTitleKey",pushedState.titleKey);
            await storage.put("lead.lastPushedTitle",payload.title);
            await storage.put("lead.lastPushedState",pushedState);
            if(!queued.duplicate)await rememberLeadPush(storage,payload,pushedState);
          }
        }else{
          queued={ok:true,queued:false,duplicate:true,reason:"recent-editorial-duplicate"};
        }
      }

      // Always remember what the newsroom currently shows. This state is about
      // detecting the NEXT replacement, not about deciding whether a prior Push
      // was delivered.
      await storage.put("lead.observed.v200",payload);
      await storage.delete("lead.candidate");
      await storage.delete("lead.backgroundCandidate.v200");await storage.delete("lead.backgroundCandidate.v199");await storage.delete("lead.backgroundCandidate.v198");await storage.delete("lead.backgroundCandidate.v197");
      await storage.put("lead.lastDecision",{at:new Date().toISOString(),origin:payload.origin,fingerprint:payload.fingerprint,title:payload.title,changeKind:changeKind||null,reason:changeReason||(!changeKind?"same-story":"queued"),queued:!!queued?.queued,duplicate:!!queued?.duplicate,materialUpdate:materialDevelopment?{material:materialDevelopment.material,numbersChanged:materialDevelopment.numbersChanged,addedFamilies:materialDevelopment.addedFamilies}:null});
      return json({ok:queued?queued.ok:true,changed:!!changeKind,queued:!!queued?.queued,duplicate:!!queued?.duplicate,changeKind:changeKind||null,reason:changeReason||null,origin:payload.origin,subscriptions:Number((await ensurePushStats(storage)).count||0)});
    }

    return json({error:"Not found"},404);
  }

  async alarm(){
    const storage=this.ctx.storage;
    const job=await storage.get("push.job");
    if(!job)return;
    const keys=await ensureVapidKeys(storage);

    if(job.targetKey){
      const row=await storage.get(job.targetKey);
      if(row){
        try{
          if(String(row?.lastDeliveredFingerprint||"")===String(job.notificationFingerprint||"")){job.processed=1;job.skipped=Number(job.skipped||0)+1;await finalizePushJob(storage,job);return;}
          const updated={...row,pendingFingerprint:job.notificationFingerprint,pendingAt:new Date().toISOString()};await storage.put(job.targetKey,updated);
          const notification=safeStoredNotificationForDelivery(await storage.get(`notification:${job.notificationFingerprint}`));
          const result=await sendWebPushReliable(updated.subscription,keys,notification);job.processed=1;
          if(!result.ok){
            await recordPushFailureDiagnostic(storage,job,updated,result);
            if(String(result?.reason||"")==="VapidPkHashMismatch"){
              const invalidId=String(job.targetKey||"").replace(/^sub:/,"");
              if(invalidId)await storage.put(`push.invalid:${invalidId}`,{at:new Date().toISOString(),status:400,reason:"VapidPkHashMismatch"});
            }
          }
          if(result.ok){
            job.pushed=1;
            await storage.put(job.targetKey,{...updated,lastDeliveredFingerprint:job.notificationFingerprint,lastDeliveredAt:new Date().toISOString(),pendingFingerprint:""});
          }
          else if([404,410].includes(Number(result.status||0))){
            const invalidId=String(job.targetKey||"").replace(/^sub:/,"");
            if(invalidId)await storage.put(`push.invalid:${invalidId}`,{at:new Date().toISOString(),status:result.status});
            await storage.delete(job.targetKey);
            if(updated.deviceId){const mapped=await storage.get(`device:${updated.deviceId}`);if(mapped===job.targetKey)await storage.delete(`device:${updated.deviceId}`);}
            await updatePushStats(storage,-1,updated.platform||pushPlatformFromUserAgent(updated.userAgent));job.removed=1;
          }else if(isTransientPushStatus(result?.status)&&Number(job.retryCount||0)<3){
            // V200: a provider/network hiccup must not be lost just because the
            // first alarm finished. Keep this exact subscriber/event as the
            // active job and retry later. Topic + device fingerprint dedupe make
            // retries safe if the provider actually accepted an earlier attempt.
            job.retryCount=Number(job.retryCount||0)+1;
            job.lastStatus=Number(result?.status||0)||null;
            job.updatedAt=new Date().toISOString();
            await storage.put("push.job",job);
            const delays=[1200,5000,20000];
            await storage.setAlarm(Date.now()+delays[Math.min(delays.length-1,job.retryCount-1)]);
            return;
          }else job.failed=1;
        }catch(error){
          if(Number(job.retryCount||0)<3){
            job.retryCount=Number(job.retryCount||0)+1;job.lastError=String(error?.message||error);job.updatedAt=new Date().toISOString();await storage.put("push.job",job);const delays=[1200,5000,20000];await storage.setAlarm(Date.now()+delays[Math.min(delays.length-1,job.retryCount-1)]);return;
          }
          job.processed=1;job.failed=1;
        }
      } else {job.processed=1;job.failed=1;}
      await finalizePushJob(storage,job);return;
    }

    const options={prefix:"sub:",limit:40};
    if(job.cursor)options.startAfter=job.cursor;
    const entries=await storage.list(options);
    const rows=[...entries.entries()];
    if(!rows.length){await finalizePushJob(storage,job);return;}

    for(let i=0;i<rows.length;i+=5){
      const batch=rows.slice(i,i+5);
      const notification=safeStoredNotificationForDelivery(await storage.get(`notification:${job.notificationFingerprint}`));
      const eligible=[],skipped=[];
      for(const [key,row] of batch){
        // V186: repair stale device mappings instead of blindly deleting the
        // current subscription. A stale device:<id> pointer could previously
        // remove the only valid iPhone endpoint during fanout.
        const rowDeviceId=String(row?.deviceId||"");
        if(rowDeviceId){
          const mapped=String(await storage.get(`device:${rowDeviceId}`)||"");
          if(mapped&&mapped!==key){
            const mappedRow=await storage.get(mapped);
            if(mappedRow&&String(mappedRow?.deviceId||"")===rowDeviceId){
              const mappedTime=Date.parse(mappedRow?.lastSeenAt||mappedRow?.createdAt||0)||0;
              const rowTime=Date.parse(row?.lastSeenAt||row?.createdAt||0)||0;
              if(rowTime>mappedTime){
                await storage.delete(mapped);
                await updatePushStats(storage,-1,mappedRow?.platform||pushPlatformFromUserAgent(mappedRow?.userAgent));
                await storage.put(`device:${rowDeviceId}`,key);
                job.removed+=1;
              }else{
                await storage.delete(key);
                await updatePushStats(storage,-1,row?.platform||pushPlatformFromUserAgent(row?.userAgent));
                job.processed+=1;job.removed+=1;
                continue;
              }
            }else{
              await storage.put(`device:${rowDeviceId}`,key);
            }
          }else if(!mapped)await storage.put(`device:${rowDeviceId}`,key);
        }
        if(!pushPreferenceAllows(row,notification?.kind,notification)){skipped.push([key,row]);continue;}
        if(String(row?.lastDeliveredFingerprint||"")===String(job.notificationFingerprint||"")){skipped.push([key,row]);continue;}
        const updated={...row,pendingFingerprint:job.notificationFingerprint,pendingAt:new Date().toISOString()};
        await storage.put(key,updated);eligible.push([key,updated]);
      }
      job.processed+=skipped.length;job.skipped=Number(job.skipped||0)+skipped.length;
      const results=await Promise.all(eligible.map(async([key,row])=>{
        try{const result=await sendWebPushReliable(row?.subscription,keys,notification);if(result.ok)return {key,row,ok:true,mode:result.mode,retried:!!result.retried,provider:result.provider||""};if([404,410].includes(result.status))return {key,remove:true,row,status:result.status,provider:result.provider||"",reason:result.reason||""};return {key,row,ok:false,status:result.status,mode:result.mode,provider:result.provider||"",reason:result.reason||"",detail:result.detail||"",error:result.error||"",apnsId:result.apnsId||""};}
        catch(error){return {key,row,ok:false,error:String(error?.message||error)};}
      }));
      for(const result of results){
        job.processed+=1;
        if(result.ok){
          job.pushed+=1;
          await storage.put(result.key,{...result.row,lastDeliveredFingerprint:job.notificationFingerprint,lastDeliveredAt:new Date().toISOString(),pendingFingerprint:""});
        }
        else if(result.remove){const invalidId=String(result.key||"").replace(/^sub:/,"");if(invalidId)await storage.put(`push.invalid:${invalidId}`,{at:new Date().toISOString(),status:result.status||410});await storage.delete(result.key);if(result.row?.deviceId){const mapped=await storage.get(`device:${result.row.deviceId}`);if(mapped===result.key)await storage.delete(`device:${result.row.deviceId}`);}await updatePushStats(storage,-1,result.row?.platform||pushPlatformFromUserAgent(result.row?.userAgent));job.removed+=1;}
        else {
          job.failed+=1;
          await recordPushFailureDiagnostic(storage,job,result.row,result);
          if(String(result?.reason||"")==="VapidPkHashMismatch"){
            const invalidId=String(result.key||"").replace(/^sub:/,"");
            if(invalidId)await storage.put(`push.invalid:${invalidId}`,{at:new Date().toISOString(),status:400,reason:"VapidPkHashMismatch"});
          }
          // V201: do not lose a subscriber on a temporary Apple/Chrome push
          // service/network failure. The initial fan-out continues for everyone
          // else and a targeted alarm retries this exact endpoint afterwards.
          if(isTransientPushStatus(result?.status))await queueTargetPushRetry(storage,job,result.key,1);
        }
      }
    }

    job.cursor=rows[rows.length-1][0];job.updatedAt=new Date().toISOString();await storage.put("push.job",job);
    if(rows.length<40){await finalizePushJob(storage,job);return;}
    await storage.setAlarm(Date.now()+250);
  }
}
