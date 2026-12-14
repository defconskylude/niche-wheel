/* AI Answer Ads landing page widget, by Alvin Reyes (Traffic & Targeting).
   GHL snippet:
     <div id="tt-aiads"></div>
     <script src="https://defconskylude.github.io/niche-wheel/ai-answer-ads.js" async></script>
   Optional overrides BEFORE the script tag:
     <script>window.TT_AIADS_CONFIG = { form: { id: "YOUR_GHL_FORM_ID", name: "AI Answer Ads" }, mapUrl: "/ai-buyer-map" };</script>
   Write [[words]] in a headline to give them the teal gradient. */
(function () {
  if (window.__ttAiAds) return; window.__ttAiAds = true;

  var CONFIG = {
    theme: {
      bg: "oklch(0.965 0.017 198)", ink: "oklch(0.215 0.055 257)", muted: "oklch(0.45 0.04 250)",
      navy: "oklch(0.2 0.045 257)", navyInk: "oklch(0.984 0.003 247.858)", card: "oklch(1 0 0)",
      border: "oklch(0.9 0.018 213)", teal: "oklch(0.64 0.112 196)", tealLight: "oklch(0.72 0.13 196)",
      tealDark: "oklch(0.45 0.1 196)", gold: "oklch(0.79 0.16 83)",
      goldGrad: "linear-gradient(135deg, oklch(0.83 0.15 86), oklch(0.76 0.17 75), oklch(0.88 0.12 90))",
      chipGrad: "linear-gradient(135deg, oklch(0.65 0.18 245), oklch(0.55 0.22 270) 50%, oklch(0.72 0.14 195) 100%)",
      font: "Montserrat",
      fontUrl: "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap",
      radius: "18px", maxWidth: "1120px"
    },
    // Swap in a dedicated GHL form for this offer when it exists (role, monthly ad spend, category, website).
    form: {
      id: "Ai87WFHKNOkLHD90infS", name: "AI Answer Ads", height: 595,
      title: "See The AI Segments For Your Category",
      sub: "Answer 4 quick questions. I'll send you the AI segments that fit your brand and how a 90-day pilot would run."
    },
    cta: "See My Category's AI Segments",
    mapUrl: "",   // link to the AI Search Buyer Map page, e.g. "/ai-buyer-map" (leave empty to hide the link)
    hero: {
      eyebrow: "FOR BRANDS SPENDING $20K+ A MONTH ON META & GOOGLE",
      headline: "You Have Meta And Google. [[Here's What's Next.]]",
      sub: "AI Answer Ads reach the people who just asked ChatGPT, Gemini, Claude or Copilot about your category. Your ad runs on the page the AI sent them to, then follows them across the open web, video and streaming TV while they decide.",
      price: "90-day First-Mover Pilot · $5,000/month management + $5,000–$20,000/month ad spend",
      note: "I don't touch your Meta or Google ads. I add the channel they can't see.",
      proof: ["Live on the major ad platforms since Oct 29, 2026", "70+ AI search segments", "Display · Mobile · Video · Streaming TV", "Works even when AI names a competitor"]
    }
  };

  /* ---------- helpers ---------- */
  function merge(a, b) { var o = {}; Object.keys(a || {}).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { o[k] = (a && typeof a[k] === "object" && !Array.isArray(a[k])) ? merge(a[k], b[k]) : b[k]; }); return o; }
  var C = merge(CONFIG, window.TT_AIADS_CONFIG || {}), T = C.theme;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function hl(s) { return esc(s).replace(/\[\[(.+?)\]\]/g, '<span class="grad">$1</span>'); }
  function cta(label, src) { return '<button class="cta" type="button" data-src="' + esc(src) + '">' + esc(label || C.cta) + ' <span class="arr" aria-hidden="true">→</span></button>'; }
  function tag(t, dark) { return '<p class="tag' + (dark ? " on-dark" : "") + '">' + esc(t) + "</p>"; }
  function head(t, h, sub, dark) { return '<div class="head">' + tag(t, dark) + "<h2>" + hl(h) + "</h2>" + (sub ? '<p class="sub">' + esc(sub) + "</p>" : "") + "</div>"; }
  function check() { return '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="currentColor" opacity=".16"/><path d="M5.5 10.4l3 3 6-6.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  function xmark() { return '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="currentColor" opacity=".14"/><path d="M6.8 6.8l6.4 6.4M13.2 6.8l-6.4 6.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'; }
  function pts(list, icon) { return '<ul class="pts">' + list.map(function (p) { return "<li>" + (icon || check()) + "<span>" + esc(p) + "</span></li>"; }).join("") + "</ul>"; }

  /* ---------- styles ---------- */
  var css =
  ":host { all: initial; display: block; }\n" +
  ".tt { --bg:" + T.bg + "; --ink:" + T.ink + "; --muted:" + T.muted + "; --navy:" + T.navy + "; --navy-ink:" + T.navyInk + "; --card:" + T.card + "; --border:" + T.border + "; --teal:" + T.teal + "; --teal-l:" + T.tealLight + "; --teal-d:" + T.tealDark + "; --gold:" + T.gold + "; --gold-grad:" + T.goldGrad + "; --chip-grad:" + T.chipGrad + "; --r:" + T.radius + ";" +
  " font-family: '" + T.font + "', system-ui, -apple-system, 'Segoe UI', sans-serif; color: var(--ink); background: var(--bg); font-size: 16px; line-height: 1.6; -webkit-font-smoothing: antialiased; }\n" +
  ".tt *, .tt *::before, .tt *::after { box-sizing: border-box; }\n" +
  ".tt p, .tt ul, .tt ol { margin: 0; }\n" +
  "h1, h2, h3 { margin: 0; font-weight: 800; text-wrap: balance; letter-spacing: -0.02em; }\n" +
  "h1 { font-size: clamp(32px, 5.2vw, 56px); line-height: 1.05; }\n" +
  "h2 { font-size: clamp(26px, 3.6vw, 38px); line-height: 1.18; }\n" +
  "h3 { font-size: 20px; line-height: 1.3; }\n" +
  ".grad { background: linear-gradient(90deg, var(--teal-d), var(--teal) 60%, var(--teal-l)); -webkit-background-clip: text; background-clip: text; color: transparent; }\n" +
  ".dark .grad { background: linear-gradient(90deg, var(--teal-l), oklch(0.85 0.1 190)); -webkit-background-clip: text; background-clip: text; }\n" +
  "section { padding: clamp(56px, 8vw, 96px) 20px; }\n" +
  ".wrap { max-width: " + T.maxWidth + "; margin: 0 auto; }\n" +
  ".dark { background: var(--navy); color: var(--navy-ink); }\n" +
  ".head { display: grid; gap: 14px; justify-items: center; text-align: center; margin-bottom: 40px; }\n" +
  ".head .sub { color: var(--muted); font-size: 18px; max-width: 64ch; }\n" +
  ".dark .head .sub { color: oklch(0.82 0.02 250); }\n" +
  ".tag { display: inline-block; font-size: 12px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; padding: 6px 16px; border-radius: 999px; background: var(--navy); color: var(--gold); }\n" +
  ".tag.on-dark { background: oklch(1 0 0 / .08); border: 1px solid oklch(1 0 0 / .14); }\n" +
  ".cta { display: inline-flex; align-items: center; gap: 12px; border: 0; cursor: pointer; font-family: inherit; font-weight: 800; font-size: 16px; line-height: 1.2; letter-spacing: .1em; text-transform: uppercase; color: var(--navy); background: var(--gold-grad); padding: 18px 36px; border-radius: 999px; box-shadow: 0 10px 28px oklch(0.76 0.17 75 / .35), inset 0 1px 0 oklch(1 0 0 / .5); transition: transform .15s, box-shadow .15s; text-align: left; }\n" +
  ".cta:hover { transform: translateY(-2px); box-shadow: 0 16px 36px oklch(0.76 0.17 75 / .45), inset 0 1px 0 oklch(1 0 0 / .5); }\n" +
  ".cta:focus-visible { outline: 3px solid var(--teal); outline-offset: 4px; }\n" +
  ".cta .arr { display: inline-grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--navy); color: var(--gold); font-size: 15px; letter-spacing: 0; flex: none; }\n" +
  ".center { display: flex; justify-content: center; margin-top: 36px; }\n" +
  /* hero */
  ".hero { padding-top: clamp(40px, 6vw, 72px); }\n" +
  ".hero .inner { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr); gap: 48px; align-items: center; }\n" +
  ".hero .copy { display: grid; gap: 20px; justify-items: start; }\n" +
  ".eyebrow { display: inline-block; font-weight: 700; font-size: 14px; letter-spacing: .04em; padding: 8px 22px; border-radius: 999px; background: var(--gold); color: var(--navy); }\n" +
  ".hero .sub { font-size: clamp(17px, 2vw, 20px); color: var(--muted); max-width: 62ch; }\n" +
  ".price { font-weight: 700; font-size: 15px; padding: 12px 16px; border-radius: 12px; background: var(--card); border: 1px solid var(--border); border-left: 4px solid var(--teal); }\n" +
  ".hero .note { font-weight: 700; color: var(--teal-d); }\n" +
  ".proof { display: flex; flex-wrap: wrap; gap: 10px; }\n" +
  ".proof span { display: inline-flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 600; padding: 8px 14px; border-radius: 999px; background: var(--card); border: 1px solid var(--border); }\n" +
  ".proof svg { width: 18px; height: 18px; color: var(--teal-d); flex: none; }\n" +
  /* flow visual */
  ".flow { display: grid; gap: 12px; padding: 22px; border-radius: 22px; background: var(--navy); color: var(--navy-ink); box-shadow: 0 24px 60px oklch(0.215 0.055 257 / .22); }\n" +
  ".fl { display: grid; grid-template-columns: 34px minmax(0, 1fr); gap: 12px; align-items: start; padding: 14px; border-radius: 14px; background: oklch(0.13 0.04 257 / .55); border: 1px solid oklch(1 0 0 / .1); }\n" +
  ".fl .n { width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; font-weight: 800; font-size: 14px; background: var(--gold-grad); color: var(--navy); }\n" +
  ".fl b { display: block; font-size: 15px; line-height: 1.3; }\n" +
  ".fl p { font-size: 13px; color: oklch(0.82 0.02 250); line-height: 1.45; margin-top: 2px; }\n" +
  ".bubble { margin-top: 8px; font-size: 13px; padding: 9px 12px; border-radius: 12px 12px 12px 4px; background: oklch(1 0 0 / .1); color: var(--navy-ink); }\n" +
  ".mini { margin-top: 8px; display: grid; grid-template-columns: 1fr 74px; gap: 8px; padding: 8px; border-radius: 10px; background: #fff; }\n" +
  ".mini i { display: block; height: 6px; border-radius: 3px; background: oklch(0.9 0.01 250); margin: 4px 0; }\n" +
  ".mini .ad { border-radius: 6px; background: var(--gold-grad); display: grid; place-items: center; font-size: 10px; font-weight: 800; color: var(--navy); letter-spacing: .06em; text-align: center; line-height: 1.15; padding: 4px; }\n" +
  ".screens { margin-top: 8px; display: flex; gap: 6px; flex-wrap: wrap; }\n" +
  ".screens span { font-size: 11px; font-weight: 700; padding: 5px 10px; border-radius: 999px; background: oklch(0.72 0.13 196 / .18); color: var(--teal-l); }\n" +
  /* cards */
  ".grid3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }\n" +
  ".grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }\n" +
  ".card { padding: 28px; border-radius: var(--r); background: var(--card); border: 1px solid var(--border); display: grid; gap: 12px; align-content: start; box-shadow: 0 12px 30px oklch(0.215 0.055 257 / .06); }\n" +
  ".card p { color: var(--muted); font-size: 15px; }\n" +
  ".dcard { padding: 28px; border-radius: var(--r); background: oklch(0.13 0.04 257 / .55); border: 1px solid oklch(1 0 0 / .1); display: grid; gap: 12px; align-content: start; }\n" +
  ".dcard p { color: oklch(0.82 0.02 250); font-size: 15px; }\n" +
  ".chip { justify-self: start; font-size: 12px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: #fff; background: var(--chip-grad); padding: 7px 16px; border-radius: 999px; }\n" +
  ".pts { list-style: none; padding: 0; display: grid; gap: 10px; }\n" +
  ".pts li { display: grid; grid-template-columns: 20px minmax(0, 1fr); gap: 10px; align-items: start; font-size: 15px; line-height: 1.45; }\n" +
  ".pts svg { width: 20px; height: 20px; color: var(--teal-d); margin-top: 1px; }\n" +
  ".dark .pts svg { color: var(--teal-l); }\n" +
  ".no .pts svg { color: oklch(0.6 0.15 25); }\n" +
  ".step .n { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; font-weight: 800; background: var(--navy); color: var(--gold); }\n" +
  /* stats */
  ".stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }\n" +
  ".stat { padding: 20px 16px; border-radius: 12px; text-align: center; background: oklch(0.129 0.04 257 / .4); border: 1px solid oklch(1 0 0 / .1); display: grid; gap: 6px; }\n" +
  ".stat b { display: block; font-size: 32px; line-height: 1.1; color: var(--teal-l); font-variant-numeric: tabular-nums; }\n" +
  ".stat span { font-size: 13px; color: oklch(0.82 0.02 250); line-height: 1.4; }\n" +
  ".stats-note { text-align: center; font-size: 12px; color: oklch(0.7 0.02 250); margin-top: 14px; }\n" +
  /* compare table */
  ".cmp { width: 100%; border-collapse: separate; border-spacing: 0; border-radius: var(--r); overflow: hidden; border: 1px solid var(--border); background: var(--card); }\n" +
  ".cmp th, .cmp td { padding: 16px 20px; text-align: left; vertical-align: top; font-size: 15px; border-bottom: 1px solid var(--border); }\n" +
  ".cmp tr:last-child td { border-bottom: 0; }\n" +
  ".cmp th { font-size: 12px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; background: oklch(0.975 0.01 198); color: var(--muted); }\n" +
  ".cmp th.new { background: var(--navy); color: var(--gold); }\n" +
  ".cmp td.new { font-weight: 700; background: oklch(0.97 0.02 198); }\n" +
  /* segments */
  ".segs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }\n" +
  ".seg h3 { font-size: 13px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--teal-d); margin-bottom: 10px; }\n" +
  ".seg .niches { display: flex; flex-wrap: wrap; gap: 8px; }\n" +
  ".seg .niches span { font-weight: 600; font-size: 14px; padding: 7px 13px; border-radius: 999px; background: var(--bg); border: 1px solid var(--border); }\n" +
  ".maplink { text-align: center; margin-top: 26px; font-weight: 600; color: var(--muted); }\n" +
  ".maplink a { font-weight: 700; color: var(--teal-d); text-decoration: underline; text-underline-offset: 4px; }\n" +
  /* pricing */
  ".pricecard { padding: 32px; border-radius: var(--r); background: var(--navy); color: var(--navy-ink); display: grid; gap: 14px; text-align: center; justify-items: center; box-shadow: 0 24px 60px oklch(0.215 0.055 257 / .2); }\n" +
  ".pricecard .big { font-size: clamp(30px, 4vw, 42px); font-weight: 800; line-height: 1.1; }\n" +
  ".pricecard .big small { font-size: 16px; font-weight: 600; color: oklch(0.82 0.02 250); }\n" +
  ".pricecard p { color: oklch(0.82 0.02 250); max-width: 56ch; }\n" +
  /* faq */
  ".faq { display: grid; gap: 12px; max-width: 820px; margin: 0 auto; }\n" +
  ".faq details { border-radius: 14px; background: var(--card); border: 1px solid var(--border); }\n" +
  ".faq summary { cursor: pointer; list-style: none; padding: 18px 22px; font-weight: 700; font-size: 17px; display: flex; justify-content: space-between; gap: 16px; }\n" +
  ".faq summary::-webkit-details-marker { display: none; }\n" +
  ".faq summary::after { content: '+'; font-size: 22px; line-height: 1; color: var(--teal-d); }\n" +
  ".faq details[open] summary::after { content: '–'; }\n" +
  ".faq details p { padding: 0 22px 20px; color: var(--muted); }\n" +
  /* final */
  ".final { text-align: center; }\n" +
  ".final .inner { display: grid; gap: 20px; justify-items: center; max-width: 760px; margin: 0 auto; }\n" +
  ".final p { color: oklch(0.82 0.02 250); font-size: 18px; }\n" +
  ".fine { font-size: 12px; color: oklch(0.7 0.02 250); }\n" +
  /* sticky */
  ".sticky { position: fixed; left: 0; right: 0; bottom: 0; z-index: 50; display: flex; justify-content: center; padding: 12px max(16px, env(safe-area-inset-right, 0px)) calc(12px + env(safe-area-inset-bottom, 0px)) max(16px, env(safe-area-inset-left, 0px)); background: oklch(0.2 0.045 257 / .92); backdrop-filter: blur(8px); transform: translateY(110%); transition: transform .25s ease; }\n" +
  ".sticky.show { transform: none; }\n" +
  ".sticky .cta { padding: 14px 24px; font-size: 14px; }\n" +
  "@media (max-width: 900px) { .hero .inner, .grid3, .grid2, .segs { grid-template-columns: minmax(0, 1fr); } .stats { grid-template-columns: repeat(2, minmax(0, 1fr)); } }\n" +
  "@media (max-width: 640px) { section { padding-inline: 16px; } .cta { padding: 16px 22px; font-size: 14px; letter-spacing: .06em; } .eyebrow { font-size: 12px; padding: 6px 14px; } .cmp th, .cmp td { padding: 12px; font-size: 14px; } .card, .dcard { padding: 22px; } }\n" +
  "@media (prefers-reduced-motion: reduce) { .cta, .sticky { transition: none; } }\n";

  /* ---------- page ---------- */
  var H = C.hero;
  var segs = [
    ["Health", ["Obesity & Weight Management", "Hormonal & Specialty Treatments", "Women's Health", "Supplements", "Men's Grooming", "Mental Health & ADHD Medications", "Diabetes & Insulin Medications", "Oral Care", "Health & Fitness Trackers", "Retail Pharmacies"]],
    ["Finance", ["Retirement & Wealth Planning", "Insurance", "Loans & Mortgages", "Credit Cards", "Savings & Investment Accounts", "Bank Accounts", "Financial Software & Tax", "Crypto Exchanges"]],
    ["And more", ["Luxury SUVs", "Electric Vehicles", "Cruises", "Luxury Hotels", "Cybersecurity", "Business & Productivity Software", "Beauty & Skincare", "Home Improvement", "Jewelry & Accessories"]]
  ];
  var faqs = [
    ["Do I need to stop running Meta or Google?", "No. AI Answer Ads are a third channel that runs next to them. I don't touch your Meta or Google ads."],
    ["We already do SEO for AI. Do we still need this?", "SEO for AI earns a spot in the answer over months. AI Answer Ads put you on the cited page and in front of the person this month. They work together."],
    ["What if the AI recommended my competitor?", "You still reach that buyer. They click a source to check the answer, your ad is on that page, and then it follows them while they compare."],
    ["Do the ads mention what people asked AI?", "Never. People are reached by category, like any other audience. Your ads talk about your brand and your offer."],
    ["How is it tracked?", "Through your normal conversion tracking. We also set a baseline for your Direct and branded search traffic in week one and report the change."],
    ["What does it cost?", "$5,000 a month for management plus $5,000 to $20,000 a month in ad spend, set by your category size. It starts as a 90-day First-Mover Pilot, then month to month."],
    ["What if my category isn't on the list?", "A custom AI segment can be built from the questions people ask about your brand and your competitors. Ask about it on the call."],
    ["Can my agency keep managing everything else?", "Yes. I work alongside your agency, or I can run this under your agency's name."]
  ];
  var html =
  '<div class="tt">' +
  /* HERO: commercial block (buyer, offer, how, price, action) */
  '<section class="hero"><div class="wrap inner"><div class="copy">' +
    '<span class="eyebrow">' + esc(H.eyebrow) + "</span>" +
    "<h1>" + hl(H.headline) + "</h1>" +
    '<p class="sub">' + esc(H.sub) + "</p>" +
    '<p class="price">' + esc(H.price) + "</p>" +
    cta(C.cta, "hero") +
    '<p class="note">' + esc(H.note) + "</p>" +
    '<div class="proof">' + H.proof.map(function (p) { return "<span>" + check() + esc(p) + "</span>"; }).join("") + "</div>" +
  '</div><div class="flow" role="img" aria-label="How AI Answer Ads work: a buyer asks AI, clicks a cited source, sees your ad, then sees it again across the web and streaming TV">' +
    '<div class="fl"><span class="n">1</span><div><b>They ask AI about your category</b><div class="bubble">"What\'s the best option for someone like me, and what does it cost?"</div></div></div>' +
    '<div class="fl"><span class="n">2</span><div><b>They click a source the AI cites</b><p>About 1 in 8 people do, to check the answer (one study).</p></div></div>' +
    '<div class="fl"><span class="n">3</span><div><b>Your ad is on that page</b><div class="mini"><div><i style="width:90%"></i><i></i><i style="width:70%"></i><i style="width:84%"></i></div><div class="ad">YOUR<br>BRAND</div></div></div></div>' +
    '<div class="fl"><span class="n">4</span><div><b>Then it follows them while they decide</b><div class="screens"><span>News sites</span><span>Mobile</span><span>Video</span><span>Streaming TV</span></div></div></div>' +
  "</div></div></section>" +
  /* HOW IT WORKS */
  '<section><div class="wrap">' + head("HOW IT WORKS", "One Targets The Page. [[The Other Targets The Person.]]", "AI Answer Ads come in two parts. Most brands run both.") +
  '<div class="grid2">' +
    '<div class="card"><span class="chip">Cited-Page Ads</span><h3>Your ad on the page AI sends them to</h3><p>Your display, mobile and native ads run on the exact pages AI answers cite for your category. The page list refreshes every day.</p>' + pts(["Reach buyers mid-decision, right after the AI answer", "Built from what people ask AI, not keywords", "Ready-made segments across 12 industries"]) + "</div>" +
    '<div class="card"><span class="chip">AI Researcher Retargeting</span><h3>Then your ad follows them</h3><p>The people who clicked those AI-cited pages become an audience. Your ads follow them across the open web while they compare options.</p>' + pts(["Display, mobile, video and streaming TV", "Stay in front of them through the whole decision", "Sends warmer visitors back to your funnel and your Meta pixel"]) + "</div>" +
  '</div><div class="center">' + cta(C.cta, "how") + "</div></div></section>" +
  /* WHY META & GOOGLE MISS IT */
  '<section class="dark"><div class="wrap">' + head("THE BLIND SPOT", "Why Meta And Google [[Can't See This Buyer]]", "Your buyers now start in AI. The channels you already pay for can't see what they ask, and your reports hide how big this audience is.", true) +
  '<div class="stats">' +
    '<div class="stat"><b>1 in 8</b><span>people click a source the AI cites to check the answer</span></div>' +
    '<div class="stat"><b>~20</b><span>words in an average AI question, vs 3–4 in a search. Keywords can\'t match it.</span></div>' +
    '<div class="stat"><b>83%</b><span>of AI use happens in mobile apps, where clicks often show up as "Direct" traffic</span></div>' +
    '<div class="stat"><b>60%</b><span>of ChatGPT users also visit health sites, up from 32% in under two years. Finance is near 70%.</span></div>' +
  '</div><p class="stats-note">Sources: Gener8 study (click-through); industry panel and published AI search research, 2025–2026. Not Traffic &amp; Targeting client results.</p>' +
  "</div></section>" +
  /* COMPETITOR */
  '<section><div class="wrap">' + head("EVEN WHEN AI PICKS SOMEONE ELSE", "AI Recommended Your Competitor? [[You Can Still Reach That Buyer.]]", "AI answers name fewer brands than they used to. If yours isn't named, the buyer still clicks a source to read more. Your ad is there, and then it stays in front of them while they decide.") +
  '<table class="cmp"><thead><tr><th>Old way</th><th class="new">With AI Answer Ads</th></tr></thead><tbody>' +
    '<tr><td>Meta interests and Google keywords every competitor buys</td><td class="new">The people who just asked AI about your category</td></tr>' +
    '<tr><td>Wait months for SEO to get you into the AI answer</td><td class="new">Be on the cited page and in front of the person this month</td></tr>' +
    '<tr><td>Lose the buyer when AI names a competitor</td><td class="new">Reach them anyway, on the page and after it</td></tr>' +
    '<tr><td>"Direct" traffic nobody can explain</td><td class="new">A planned way to reach the AI researchers behind it</td></tr>' +
  "</tbody></table></div></section>" +
  /* SEGMENTS */
  '<section style="padding-top:0"><div class="wrap">' + head("READY-MADE AI SEGMENTS", "70+ AI Search Segments [[Ready To Launch]]", "Pick the segments closest to what you sell. Not on the list? A custom segment can be built from the questions people ask about your brand and your competitors.") +
  '<div class="segs">' + segs.map(function (g) { return '<div class="card seg"><h3>' + esc(g[0]) + '</h3><div class="niches">' + g[1].map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("") + "</div></div>"; }).join("") + "</div>" +
  (C.mapUrl ? '<p class="maplink">Want the full list? <a href="' + esc(C.mapUrl) + '">Open the free AI Search Buyer Map</a></p>' : "") +
  '<div class="center">' + cta(C.cta, "segments") + "</div></div></section>" +
  /* WHY FIRST */
  '<section class="dark"><div class="wrap">' + head("WHY MOVE FIRST", "It Went Live October 29. [[Most Brands Haven't Started.]]", "New channels are cheapest and least crowded at the start. The first brands in each category learn what works while it's quiet.", true) +
  '<div class="grid3">' +
    '<div class="dcard"><h3>It\'s brand new</h3><p>Retargeting people after they leave the AI chat reached the major ad-buying platforms on October 29, 2026. Most brands and most agencies don\'t know it exists yet.</p></div>' +
    '<div class="dcard"><h3>AI names fewer brands</h3><p>A newer ChatGPT model recommends 37% fewer brands, and Google\'s AI Mode cut cited sources per answer from about 21 to about 4. If you\'re not in the answer, this is how you reach the buyer anyway.</p></div>' +
    '<div class="dcard"><h3>The learning is the edge</h3><p>Ninety days of data on which message wins AI researchers in your category is a head start your competitors can\'t buy later.</p></div>' +
  '</div><div class="center">' + cta(C.cta, "first") + "</div></div></section>" +
  /* PILOT */
  '<section><div class="wrap">' + head("THE 90-DAY FIRST-MOVER PILOT", "What Happens [[In 90 Days]]", "A clear plan, a clear budget and a full report. No results promised, every number reported.") +
  '<div class="grid3">' +
    '<div class="card step"><span class="n">1</span><h3>Month 1: Launch</h3><p>Pick 2–4 AI segments for your category, build the creative and launch on the cited pages. Set a baseline for your Direct and branded search traffic.</p></div>' +
    '<div class="card step"><span class="n">2</span><h3>Month 2: Follow</h3><p>Add AI Researcher Retargeting across display, mobile, video and streaming TV. Test 3 messages and cut what\'s weak.</p></div>' +
    '<div class="card step"><span class="n">3</span><h3>Month 3: Scale</h3><p>Put more behind what works. Full report: cost per visit, cost per lead or sale, assisted conversions and lift against your baseline.</p></div>' +
  '</div><div style="height:24px"></div><div class="pricecard"><span class="tag on-dark">PILOT PRICING</span><div class="big">$5,000<small>/month management</small></div><p>Plus $5,000 to $20,000 a month in ad spend, set by your category size. 90 days to start, then month to month. Tracked in your normal conversion tracking.</p>' + cta(C.cta, "pricing") + "</div></div></section>" +
  /* WHO */
  '<section style="padding-top:0"><div class="wrap">' + head("WHO IT'S FOR", "Built For Brands [[Ready For A Third Channel]]") +
  '<div class="grid2">' +
    '<div class="card"><h3>A fit if you…</h3>' + pts(["Spend $20K+ a month on Meta and Google", "Sell in health, finance, auto, travel, tech, beauty or home", "Have working conversion tracking and a funnel that converts", "Can fund $10K+ a month total for 90 days", "Want to be first in your category"]) + "</div>" +
    '<div class="card no"><h3>Not a fit if you…</h3>' + pts(["Are a single-location local business", "Need results this week, not a 90-day test", "Don't have conversion tracking set up", "Want someone to take over your Meta or Google ads"], xmark()) + "</div>" +
  "</div></div></section>" +
  /* FAQ */
  '<section style="padding-top:0"><div class="wrap">' + head("QUESTIONS", "Before You [[Book]]") +
  '<div class="faq">' + faqs.map(function (f) { return "<details><summary>" + esc(f[0]) + "</summary><p>" + esc(f[1]) + "</p></details>"; }).join("") + "</div></div></section>" +
  /* FINAL */
  '<section class="dark final"><div class="inner">' + tag("FIRST IN YOUR CATEGORY", true) +
    "<h2>" + hl("See The AI Segments [[For Your Category]]") + "</h2>" +
    "<p>Answer 4 quick questions. I'll send you the AI segments that fit your brand, a ballpark ad budget and how a 90-day pilot would run.</p>" +
    cta(C.cta, "final") +
    '<p class="fine">AI Answer Ads by Traffic &amp; Targeting. Statistics are from third-party research, not client results. No specific results are promised.</p>' +
  "</div></section>" +
  '<div class="sticky" aria-hidden="true">' + cta(C.cta, "sticky") + "</div>" +
  "</div>";

  /* ---------- modal form (light DOM so GHL's form_embed.js can pass UTMs) ---------- */
  var modalCss =
  "#tt-ai-modal { position: fixed; inset: 0; z-index: 2147483000; display: none; align-items: center; justify-content: center; padding: 16px; background: rgba(9,14,30,.72); font-family: '" + T.font + "', system-ui, sans-serif; }\n" +
  "#tt-ai-modal.open { display: flex; }\n" +
  "#tt-ai-modal .dlg { position: relative; width: min(560px, 100%); max-height: calc(100dvh - 32px); overflow: auto; background: #fff; border-radius: 18px; box-shadow: 0 30px 80px rgba(0,0,0,.4); }\n" +
  "#tt-ai-modal header { padding: 22px 56px 16px 24px; background: " + T.navy + "; color: " + T.navyInk + "; }\n" +
  "#tt-ai-modal header .k { font-size: 11px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: " + T.gold + "; }\n" +
  "#tt-ai-modal h2 { margin: 6px 0 6px; font-size: 22px; line-height: 1.2; font-weight: 800; }\n" +
  "#tt-ai-modal header p { margin: 0; font-size: 14px; line-height: 1.45; opacity: .85; }\n" +
  "#tt-ai-modal .x { position: absolute; top: 14px; right: 14px; width: 36px; height: 36px; border-radius: 50%; border: 0; cursor: pointer; font-size: 16px; background: rgba(255,255,255,.12); color: #fff; }\n" +
  "#tt-ai-modal .fw { padding: 8px 10px 4px; min-height: " + C.form.height + "px; }\n" +
  "#tt-ai-modal iframe { display: block; width: 100%; height: " + C.form.height + "px; border: none; border-radius: 4px; }\n";

  function boot() {
    var host = document.getElementById("tt-aiads");
    if (!host) return;
    if (T.fontUrl && !document.querySelector('link[href="' + T.fontUrl + '"]')) { var l = document.createElement("link"); l.rel = "stylesheet"; l.href = T.fontUrl; document.head.appendChild(l); }
    var root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
    root.innerHTML = "<style>" + css + "</style>" + html;

    var st = document.createElement("style"); st.textContent = modalCss; document.head.appendChild(st);
    var modal = document.createElement("div"); modal.id = "tt-ai-modal"; modal.setAttribute("role", "dialog"); modal.setAttribute("aria-modal", "true"); modal.setAttribute("aria-labelledby", "tt-ai-modal-title");
    modal.innerHTML = '<div class="dlg"><header><div class="k">AI Answer Ads · 90-day pilot</div><h2 id="tt-ai-modal-title">' + esc(C.form.title) + "</h2><p>" + esc(C.form.sub) + '</p></header><button class="x" type="button" aria-label="Close form">✕</button><div class="fw"></div></div>';
    document.body.appendChild(modal);
    var loaded = false, lastFocus = null;
    function open(src) {
      lastFocus = document.activeElement;
      if (!loaded) {
        loaded = true;
        var id = C.form.id, fid = "tt-ai-" + id;
        modal.querySelector(".fw").innerHTML = '<iframe src="https://api.leadconnectorhq.com/widget/form/' + id + '" id="' + fid + '" data-layout="{\'id\':\'INLINE\'}" data-trigger-type="alwaysShow" data-trigger-value="" data-activation-type="alwaysActivated" data-activation-value="" data-deactivation-type="neverDeactivate" data-deactivation-value="" data-form-name="' + esc(C.form.name) + '" data-height="' + C.form.height + '" data-layout-iframe-id="' + fid + '" data-form-id="' + id + '" title="' + esc(C.form.name) + '"></iframe>';
        if (!document.querySelector('script[src*="form_embed.js"]')) { var sc = document.createElement("script"); sc.src = "https://link.msgsndr.com/js/form_embed.js"; document.body.appendChild(sc); }
      }
      modal.classList.add("open"); document.documentElement.style.overflow = "hidden";
      modal.querySelector(".x").focus();
      try { if (window.fbq) window.fbq("trackCustom", "AIAdsFormOpen", { src: src }); } catch (e) {}
    }
    function close() { modal.classList.remove("open"); document.documentElement.style.overflow = ""; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
    modal.querySelector(".x").addEventListener("click", close);
    modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && modal.classList.contains("open")) close(); });
    root.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest(".cta"); if (b) open(b.getAttribute("data-src")); });

    var sticky = root.querySelector(".sticky"), heroBtn = root.querySelector(".hero .cta");
    if (sticky && heroBtn && "IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { var vis = es[0].isIntersecting; sticky.classList.toggle("show", !vis); sticky.setAttribute("aria-hidden", vis ? "true" : "false"); }).observe(heroBtn);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
