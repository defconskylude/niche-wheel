/* AI Search Buyer Map (lead magnet) widget, by Alvin Reyes (Traffic & Targeting).
   GHL snippet (use on the page people land on after opting in):
     <div id="tt-buyer-map"></div>
     <script src="https://defconskylude.github.io/niche-wheel/buyer-map.js" async></script>
   Optional overrides BEFORE the script tag:
     <script>window.TT_MAP_CONFIG = { ctaUrl: "https://financialtargetedads.com/meet-alvin" };</script> */
(function () {
  if (window.__ttMap) return; window.__ttMap = true;

  var CONFIG = {
    theme: {
      bg: "oklch(0.965 0.017 198)", ink: "oklch(0.215 0.055 257)", muted: "oklch(0.45 0.04 250)",
      navy: "oklch(0.2 0.045 257)", navyInk: "oklch(0.984 0.003 247.858)", card: "oklch(1 0 0)",
      border: "oklch(0.9 0.018 213)", teal: "oklch(0.64 0.112 196)", tealLight: "oklch(0.72 0.13 196)",
      tealDark: "oklch(0.45 0.1 196)", gold: "oklch(0.79 0.16 83)",
      goldGrad: "linear-gradient(135deg, oklch(0.83 0.15 86), oklch(0.76 0.17 75), oklch(0.88 0.12 90))",
      font: "Montserrat",
      fontUrl: "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap",
      radius: "18px", maxWidth: "1120px"
    },
    ctaUrl: "https://financialtargetedads.com/meet-alvin",
    cta: "Get The Segments For My Brand"
  };

  // [vertical, [segment, who it fits]]  (12 verticals, 74 ready-made segments)
  var DATA = [
    ["Health", [
      ["Obesity & Weight Management", "GLP-1 and medical weight loss programs, telehealth clinics, meal and coaching brands"],
      ["Hormonal & Specialty Treatments", "Hormone therapy, TRT and HRT clinics, specialty telehealth"],
      ["Women's Health", "Perimenopause and menopause care, fertility, women's wellness brands"],
      ["Supplements", "Supplement, peptide-adjacent and wellness product brands"],
      ["Men's Grooming", "Men's skincare, hair loss and grooming brands"],
      ["Mental Health & ADHD Medications", "Mental health telehealth and therapy platforms"],
      ["Diabetes & Insulin Medications", "Diabetes care, glucose monitoring and nutrition programs"],
      ["Cholesterol & Cardiovascular Drugs", "Heart health programs, cardio clinics, related supplements"],
      ["Vaccines & Immunology", "Pharmacies, clinics and immunology brands"],
      ["OTC Medications", "Over-the-counter health and pharmacy brands"],
      ["Oral Care", "Dental groups, clear aligners, oral care products"],
      ["Health & Fitness Trackers", "Wearables, fitness apps, connected health devices"],
      ["Baby Care", "Baby products, pediatric telehealth, parenting brands"],
      ["Retail Pharmacies", "Pharmacies, prescription delivery, online drugstores"]
    ]],
    ["Finance", [
      ["Retirement & Wealth Planning", "Financial advisors, wealth managers, annuity and retirement firms"],
      ["Insurance", "Life, health, auto, home and Medicare insurance brands"],
      ["Loans & Mortgages", "Mortgage lenders, refinance, personal and business loans"],
      ["Credit Cards", "Card issuers, credit repair and credit-building products"],
      ["Savings & Investment Accounts", "Brokerages, investing apps, high-yield savings"],
      ["Bank Accounts", "Banks, credit unions, digital banking apps"],
      ["Financial Software & Tax", "Tax prep, accounting and bookkeeping software, CPAs"],
      ["Crypto Exchanges", "Crypto platforms and digital asset services"]
    ]],
    ["Automotive", [
      ["Electric Vehicles", "EV brands and dealers, chargers, EV insurance"],
      ["Hybrid Vehicles", "Hybrid models and dealers"],
      ["SUVs", "SUV brands and dealer groups"],
      ["Luxury SUVs", "Luxury dealers, premium auto brands, high-end detailing"],
      ["Pickup Trucks", "Truck brands, dealers, aftermarket parts"],
      ["Sedans", "Sedan brands and dealer groups"],
      ["Performance & Sports Cars", "Performance brands, track days, upgrades"],
      ["Motorcycles & Recreational Vehicles", "Motorcycle, powersports and RV dealers"],
      ["Commercial Vehicles", "Fleet sales, upfitters, commercial dealers"]
    ]],
    ["Travel", [
      ["Cruises", "Cruise lines and cruise travel agencies"],
      ["Luxury Hotels", "Luxury hotels, resorts, premium travel advisors"],
      ["Budget Hotels & Short-Term Rentals", "Hotels, vacation rentals, booking brands"],
      ["Air Travel", "Airlines, travel cards, airport services"],
      ["Car Rentals", "Rental brands, travel insurance"],
      ["Ride-Sharing Services", "Ride and mobility apps"],
      ["RV Rentals", "RV rental and camping brands"]
    ]],
    ["Tech & Electronics", [
      ["Business & Productivity Software", "B2B SaaS, CRMs, project and workflow tools"],
      ["Cybersecurity", "Security software, MSPs, identity and endpoint products"],
      ["Enterprise IT Infrastructure", "Cloud, data center, networking and IT services"],
      ["Computers & Accessories", "PC, laptop and accessory brands"],
      ["Mobile Devices", "Phone brands, carriers, phone repair"],
      ["Phone Plans", "Wireless carriers and MVNOs"],
      ["TVs & Streaming Devices", "TV and streaming hardware brands"],
      ["Audio Equipment", "Headphones, speakers, audio retailers"],
      ["Home Appliances", "Appliance brands and dealers"],
      ["Smart Home & IoT", "Smart home, security and connected device brands"],
      ["Consumer Electronics", "Electronics retailers and brands"]
    ]],
    ["Lifestyle", [
      ["Beauty & Skincare", "Skincare, med spa retail, beauty brands"],
      ["Haircare", "Haircare products, salons, hair restoration"],
      ["Fragrances & Cologne", "Fragrance brands and retailers"],
      ["Jewelry & Accessories", "Fine jewelry, watches, luxury accessories"],
      ["Apparel", "Clothing brands and retailers"],
      ["Footwear", "Shoe brands and retailers"],
      ["Activewear & Sporting Goods", "Activewear, fitness gear, sporting goods"],
      ["Gifts & Flowers", "Gifting, florists, subscription boxes"],
      ["Baby & Parenting", "Parenting products and services"],
      ["Childcare Services", "Daycare, nannies, kids' programs"]
    ]],
    ["Home & Garden", [
      ["Home Improvement", "Remodelers, roofing, solar, HVAC, home services"],
      ["Home Furnishing & Decor", "Furniture, decor and mattress brands"]
    ]],
    ["Food & Drink", [
      ["Food Delivery & Grocery", "Delivery apps, meal kits, grocery brands"],
      ["Food & Snack Products", "CPG food and snack brands"],
      ["Fast Food Restaurants", "QSR and restaurant chains"],
      ["Non-Alcoholic Beverages", "Beverage, functional drink and hydration brands"],
      ["Beer", "Breweries and beer brands"],
      ["Wine", "Wineries, wine clubs and retailers"],
      ["Spirits", "Spirits brands and distilleries"]
    ]],
    ["E-commerce & Shopping", [["Household Products", "Household and cleaning product brands, DTC home goods"]]],
    ["Pets & Animals", [["Pet Supply Brands", "Pet food, supplies, pet insurance and vet telehealth"]]],
    ["Games", [
      ["Console Gaming", "Console games, accessories, gaming retailers"],
      ["PC Gaming", "PC games, gaming hardware"],
      ["Mobile Gaming", "Mobile game studios and apps"]
    ]],
    ["Arts & Entertainment", [["Streaming Platforms", "Streaming services and entertainment apps"]]]
  ];

  function merge(a, b) { var o = {}; Object.keys(a || {}).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { o[k] = (a && typeof a[k] === "object" && !Array.isArray(a[k])) ? merge(a[k], b[k]) : b[k]; }); return o; }
  var C = merge(CONFIG, window.TT_MAP_CONFIG || {}), T = C.theme;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var TOTAL = DATA.reduce(function (n, v) { return n + v[1].length; }, 0);

  var css =
  ":host { all: initial; display: block; }\n" +
  ".bm { --bg:" + T.bg + "; --ink:" + T.ink + "; --muted:" + T.muted + "; --navy:" + T.navy + "; --navy-ink:" + T.navyInk + "; --card:" + T.card + "; --border:" + T.border + "; --teal:" + T.teal + "; --teal-l:" + T.tealLight + "; --teal-d:" + T.tealDark + "; --gold:" + T.gold + "; --gold-grad:" + T.goldGrad + "; --r:" + T.radius + ";" +
  " font-family: '" + T.font + "', system-ui, -apple-system, 'Segoe UI', sans-serif; color: var(--ink); background: var(--bg); font-size: 16px; line-height: 1.55; -webkit-font-smoothing: antialiased; }\n" +
  ".bm *, .bm *::before, .bm *::after { box-sizing: border-box; }\n" +
  ".bm p, .bm ul { margin: 0; }\n" +
  "h1, h2, h3 { margin: 0; font-weight: 800; letter-spacing: -0.02em; text-wrap: balance; }\n" +
  ".grad { background: linear-gradient(90deg, var(--teal-l), oklch(0.85 0.1 190)); -webkit-background-clip: text; background-clip: text; color: transparent; }\n" +
  ".wrap { max-width: " + T.maxWidth + "; margin: 0 auto; padding: 0 20px; }\n" +
  ".top { background: var(--navy); color: var(--navy-ink); padding: clamp(40px, 6vw, 72px) 0 clamp(36px, 5vw, 56px); }\n" +
  ".top .wrap { display: grid; gap: 18px; justify-items: start; }\n" +
  ".tag { display: inline-block; font-size: 12px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; padding: 6px 16px; border-radius: 999px; background: oklch(1 0 0 / .08); border: 1px solid oklch(1 0 0 / .14); color: var(--gold); }\n" +
  "h1 { font-size: clamp(30px, 4.8vw, 50px); line-height: 1.08; }\n" +
  ".top .sub { font-size: clamp(16px, 1.9vw, 19px); color: oklch(0.85 0.02 250); max-width: 70ch; }\n" +
  ".howto { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; width: 100%; margin-top: 6px; }\n" +
  ".howto div { padding: 14px 16px; border-radius: 12px; background: oklch(0.13 0.04 257 / .55); border: 1px solid oklch(1 0 0 / .1); font-size: 14px; color: oklch(0.85 0.02 250); }\n" +
  ".howto b { display: block; color: var(--navy-ink); font-size: 15px; margin-bottom: 2px; }\n" +
  ".cta { display: inline-flex; align-items: center; gap: 12px; border: 0; cursor: pointer; font-family: inherit; font-weight: 800; font-size: 15px; line-height: 1.2; letter-spacing: .08em; text-transform: uppercase; color: var(--navy); background: var(--gold-grad); padding: 16px 30px; border-radius: 999px; text-decoration: none; box-shadow: 0 10px 28px oklch(0.76 0.17 75 / .35), inset 0 1px 0 oklch(1 0 0 / .5); transition: transform .15s; }\n" +
  ".cta:hover { transform: translateY(-2px); }\n" +
  ".cta:focus-visible { outline: 3px solid var(--teal); outline-offset: 4px; }\n" +
  ".cta .arr { display: inline-grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: var(--navy); color: var(--gold); letter-spacing: 0; }\n" +
  ".tools { position: sticky; top: 0; z-index: 3; background: var(--bg); border-bottom: 1px solid var(--border); padding: 14px 0; }\n" +
  ".tools .wrap { display: grid; gap: 12px; }\n" +
  ".row { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }\n" +
  ".q { flex: 1 1 260px; font: inherit; font-size: 16px; padding: 12px 16px; border-radius: 12px; border: 1px solid var(--border); background: var(--card); color: var(--ink); }\n" +
  ".q:focus { outline: 2px solid var(--teal); outline-offset: 1px; }\n" +
  ".btn { font-family: inherit; font-weight: 700; font-size: 14px; padding: 11px 16px; border-radius: 12px; border: 1px solid var(--border); background: var(--card); color: var(--ink); cursor: pointer; }\n" +
  ".chips { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 2px; scrollbar-width: thin; }\n" +
  ".chip { flex: none; font-family: inherit; font-weight: 700; font-size: 13px; padding: 8px 14px; border-radius: 999px; border: 1px solid var(--border); background: var(--card); color: var(--ink); cursor: pointer; white-space: nowrap; }\n" +
  ".chip[aria-pressed=true] { background: var(--navy); border-color: var(--navy); color: var(--gold); }\n" +
  ".count { font-size: 14px; font-weight: 600; color: var(--muted); }\n" +
  ".list { padding: 28px 0 40px; display: grid; gap: 26px; }\n" +
  ".vert { border-radius: var(--r); background: var(--card); border: 1px solid var(--border); overflow: hidden; box-shadow: 0 12px 30px oklch(0.215 0.055 257 / .05); }\n" +
  ".vert header { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 16px 22px; border-bottom: 1px solid var(--border); background: oklch(0.975 0.01 198); }\n" +
  ".vert h2 { font-size: 16px; letter-spacing: .06em; text-transform: uppercase; color: var(--teal-d); }\n" +
  ".vert header span { font-size: 13px; font-weight: 700; color: var(--muted); }\n" +
  ".segs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }\n" +
  ".seg { padding: 16px 22px; border-bottom: 1px solid var(--border); display: grid; gap: 4px; }\n" +
  ".seg:nth-child(odd) { border-right: 1px solid var(--border); }\n" +
  ".seg b { font-size: 16px; line-height: 1.3; }\n" +
  ".seg p { font-size: 14px; color: var(--muted); }\n" +
  ".seg .path { font-size: 11px; font-weight: 700; letter-spacing: .04em; color: var(--teal-d); text-transform: uppercase; }\n" +
  ".empty { text-align: center; color: var(--muted); padding: 30px 0; }\n" +
  ".end { background: var(--navy); color: var(--navy-ink); padding: clamp(44px, 6vw, 72px) 0; text-align: center; }\n" +
  ".end .wrap { display: grid; gap: 16px; justify-items: center; max-width: 780px; }\n" +
  ".end h2 { font-size: clamp(24px, 3.4vw, 36px); line-height: 1.15; }\n" +
  ".end p { color: oklch(0.85 0.02 250); font-size: 17px; }\n" +
  ".fine { font-size: 12px; color: oklch(0.7 0.02 250); }\n" +
  "@media (max-width: 760px) { .tools { position: static; } .howto, .segs { grid-template-columns: minmax(0, 1fr); } .seg:nth-child(odd) { border-right: 0; } .cta { font-size: 13px; padding: 14px 20px; letter-spacing: .05em; } }\n" +
  "@media print { .tools, .cta, .btn { display: none !important; } .top, .end { background: #fff; color: #000; } .top .sub, .end p, .howto div { color: #333; } .grad { color: #000; background: none; } .vert { break-inside: avoid; box-shadow: none; } }\n";

  var verts = DATA.map(function (v) { return v[0]; });
  var html =
  '<div class="bm">' +
  '<div class="top"><div class="wrap">' +
    '<span class="tag">FREE · THE AI SEARCH BUYER MAP</span>' +
    "<h1>Every Ready-Made AI Search Audience <span class=\"grad\">You Can Run Ads To Today</span></h1>" +
    '<p class="sub">These are ' + TOTAL + " segments of people who asked ChatGPT, Gemini, Claude or Copilot about a category, then clicked a source the AI cited to read more. With AI Answer Ads, your ad runs on those cited pages and then follows those people across the open web, video and streaming TV while they decide. Find the segments closest to what you sell, then book a call and I'll show you the 2–4 I'd test first for your brand in a 90-day pilot.</p>" +
    '<div class="howto"><div><b>1. Find your category</b>Search or tap a category below.</div><div><b>2. Pick 2–4 segments</b>Choose the ones closest to what you sell.</div><div><b>3. Book a quick call</b>I\'ll confirm the fit and a ballpark ad budget.</div></div>' +
    '<a class="cta" href="' + esc(C.ctaUrl) + '" target="_top">' + esc(C.cta) + ' <span class="arr" aria-hidden="true">→</span></a>' +
  "</div></div>" +
  '<div class="tools"><div class="wrap">' +
    '<div class="row"><input class="q" type="search" placeholder="Search a segment or business type (e.g. weight loss, mortgage, SUV)" aria-label="Search segments"><button class="btn" type="button" data-print>Print / Save PDF</button></div>' +
    '<div class="chips" role="group" aria-label="Filter by category"><button class="chip" type="button" aria-pressed="true" data-v="">All (' + TOTAL + ")</button>" + DATA.map(function (v) { return '<button class="chip" type="button" aria-pressed="false" data-v="' + esc(v[0]) + '">' + esc(v[0]) + " (" + v[1].length + ")</button>"; }).join("") + "</div>" +
    '<p class="count" aria-live="polite"></p>' +
  "</div></div>" +
  '<div class="wrap"><div class="list"></div></div>' +
  '<div class="end"><div class="wrap">' +
    '<span class="tag">NEXT STEP</span>' +
    "<h2>Found Your Category? <span class=\"grad\">Be The First Brand In It.</span></h2>" +
    "<p>AI Answer Ads run as a 90-day First-Mover Pilot: $5,000 a month for management plus $5,000 to $20,000 a month in ad spend. Book a quick call and I'll show you which segments I'd test first for your brand.</p>" +
    '<a class="cta" href="' + esc(C.ctaUrl) + '" target="_top">' + esc(C.cta) + ' <span class="arr" aria-hidden="true">→</span></a>' +
    '<p class="fine">Segment availability can change. Not on the list? A custom segment can be built from the questions people ask about your brand and competitors. No specific results are promised.</p>' +
  "</div></div></div>";

  function boot() {
    var host = document.getElementById("tt-buyer-map");
    if (!host) return;
    if (T.fontUrl && !document.querySelector('link[href="' + T.fontUrl + '"]')) { var l = document.createElement("link"); l.rel = "stylesheet"; l.href = T.fontUrl; document.head.appendChild(l); }
    var root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
    root.innerHTML = "<style>" + css + "</style>" + html;
    var st = { q: "", v: "" }, list = root.querySelector(".list"), count = root.querySelector(".count"), tmr;
    function render() {
      var words = st.q.toLowerCase().split(/\s+/).filter(Boolean), shown = 0;
      var out = DATA.filter(function (v) { return !st.v || v[0] === st.v; }).map(function (v) {
        var rows = v[1].filter(function (s) { var hay = (v[0] + " " + s[0] + " " + s[1]).toLowerCase(); return words.every(function (w) { return hay.indexOf(w) > -1; }); });
        if (!rows.length) return "";
        shown += rows.length;
        return '<section class="vert"><header><h2>' + esc(v[0]) + "</h2><span>" + rows.length + " segment" + (rows.length > 1 ? "s" : "") + '</span></header><div class="segs">' +
          rows.map(function (s) { return '<div class="seg"><span class="path">AI Search › ' + esc(v[0]) + "</span><b>" + esc(s[0]) + "</b><p>Fits: " + esc(s[1]) + "</p></div>"; }).join("") + "</div></section>";
      }).join("");
      list.innerHTML = out || '<p class="empty">No segment matches that yet. A custom segment can be built for it. Book a call and ask.</p>';
      count.textContent = "Showing " + shown + " of " + TOTAL + " AI search segments";
    }
    root.querySelector(".q").addEventListener("input", function () { var v = this.value; clearTimeout(tmr); tmr = setTimeout(function () { st.q = v.trim(); render(); }, 120); });
    root.querySelector(".chips").addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest(".chip"); if (!b) return;
      st.v = b.getAttribute("data-v");
      root.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", c === b ? "true" : "false"); });
      render();
    });
    root.querySelector("[data-print]").addEventListener("click", function () { window.print(); });
    render();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
