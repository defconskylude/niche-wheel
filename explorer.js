/* Audience Explorer — embeddable dashboard for GHL.
   GHL snippet (Custom JS/HTML element):
     <div id="tt-audiences"></div>
     <script src="https://defconskylude.github.io/niche-wheel/explorer.js" async></script>
   Data: audiences.json next to this file (or set data-src on the div).
   Optional: data-cat="Health & wellness" on the div to open on one category; data-header="off" hides the title.
   Colors/font can be themed from the page with --ax-accent, --ax-bg, --ax-ink, --ax-font, etc. */
(function () {
  var SCRIPT = document.currentScript;
  var BASE = SCRIPT && SCRIPT.src ? SCRIPT.src.replace(/[^\/]*$/, "") : "https://defconskylude.github.io/niche-wheel/";
  var PAGE = 50;

  // mount(el, { dataUrl, cat, header }) — used by optin.js to place the dashboard inside its own page.
  function mount(host, o) {
    o = o || {};
    if (!host || host.__ttAud) return;
    host.__ttAud = true;
    var src = o.dataUrl || host.getAttribute("data-src") || BASE + "audiences.json";
    var startCat = o.cat || host.getAttribute("data-cat") || "";
    var root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
    root.innerHTML = "<style>" + CSS + "</style>" + SHELL;
    var $ = function (s) { return root.querySelector(s); };
    if (o.header === false || host.getAttribute("data-header") === "off") { $(".hd").hidden = true; $(".aex").classList.add("embed"); }
    $(".status").textContent = "Loading audiences…";
    fetch(src).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { init(root, $, d, startCat); })
      .catch(function () { $(".status").textContent = "Couldn't load the audience list. Refresh the page to try again."; });
  }
  function boot() { mount(document.getElementById("tt-audiences")); }
  window.TTAudienceExplorer = { mount: mount };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fmt(n) {
    if (!n) return "—";
    if (n >= 1e9) return (n / 1e9).toFixed(n >= 1e10 ? 0 : 1).replace(/\.0$/, "") + "B";
    if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, "") + "M";
    if (n >= 1e3) return (n / 1e3).toFixed(n >= 1e4 ? 0 : 1).replace(/\.0$/, "") + "K";
    return String(n);
  }

  function init(root, $, d, startCat) {
    var cats = d.cats, tabs = d.tabs, descs = d.descs;
    var rows = d.rows.map(function (r, i) {
      var parts = r[2].split(">").map(function (p) { return p.trim().replace(/^\*+/, ""); }).filter(Boolean);
      var t = tabs[r[0]], c = cats[t[1]];
      var desc = r[7] >= 0 ? descs[r[7]] : "";
      var name = parts[parts.length - 1] || r[2];
      var trail = parts.slice(1, -1).join(" › ");
      var prov = r[1].replace(/^\*+/, "");
      var reach = r[4];
      return { i: i, tab: r[0], cat: t[1], type: t[2], niche: t[0], catName: c[1], prov: prov, name: name, trail: trail,
        path: parts.join(" › "), ids: r[3], people: r[4], hh: r[5], ctv: r[6], reach: reach, desc: desc,
        hay: (r[2] + " " + prov + " " + t[0] + " " + c[1] + " " + desc).toLowerCase() };
    });

    var st = { q: "", type: "", cat: "", tab: "", prov: "", sort: "reach", shown: PAGE, open: {} };
    if (startCat) cats.forEach(function (c, i) { if (c[1].toLowerCase() === startCat.toLowerCase()) st.cat = String(i); });

    // provider list (top 60 by count, rest still searchable)
    var pc = {};
    rows.forEach(function (r) { pc[r.prov] = (pc[r.prov] || 0) + 1; });
    var provs = Object.keys(pc).sort(function (a, b) { return a.localeCompare(b); });
    $("#prov").innerHTML = '<option value="">All data providers (' + provs.length + ')</option>' +
      provs.map(function (p) { return '<option value="' + esc(p) + '">' + esc(p) + " (" + pc[p] + ")</option>"; }).join("");

    $("#total").textContent = rows.length.toLocaleString();
    $("#nniche").textContent = tabs.length;
    $("#nprov").textContent = provs.length;

    function catChips() {
      var html = '<button type="button" class="chip" data-cat="" aria-pressed="' + (st.cat === "") + '">All categories</button>';
      cats.forEach(function (c, i) {
        if (st.type && st.type !== c[0]) return;
        var n = rows.filter(function (r) { return r.cat === i; }).length;
        html += '<button type="button" class="chip" data-cat="' + i + '" aria-pressed="' + (st.cat === String(i)) + '"><span class="tag ' + c[0].toLowerCase() + '">' + c[0] + "</span>" + esc(c[1]) + ' <span class="n">' + n.toLocaleString() + "</span></button>";
      });
      $("#cats").innerHTML = html;
    }
    function nicheSelect() {
      var opts = '<option value="">All niches</option>';
      tabs.forEach(function (t, i) {
        if (st.cat !== "" && t[1] !== +st.cat) return;
        if (st.type && cats[t[1]][0] !== st.type) return;
        opts += '<option value="' + i + '"' + (st.tab === String(i) ? " selected" : "") + ">" + esc(t[0]) + " (" + t[3] + ")</option>";
      });
      $("#tab").innerHTML = opts;
    }

    function filtered() {
      var words = st.q.toLowerCase().split(/\s+/).filter(Boolean);
      var out = rows.filter(function (r) {
        if (st.type && cats[r.cat][0] !== st.type) return false;
        if (st.cat !== "" && r.cat !== +st.cat) return false;
        if (st.tab !== "" && r.tab !== +st.tab) return false;
        if (st.prov && r.prov !== st.prov) return false;
        for (var k = 0; k < words.length; k++) if (r.hay.indexOf(words[k]) < 0) return false;
        return true;
      });
      var s = st.sort;
      out.sort(function (a, b) {
        if (s === "az") return a.name.localeCompare(b.name);
        if (s === "small") return (a.reach || Infinity) - (b.reach || Infinity);
        if (s === "ctv") return b.ctv - a.ctv;
        return b.reach - a.reach;
      });
      return out;
    }

    function render() {
      var list = filtered();
      var n = list.length, shown = Math.min(st.shown, n);
      $(".status").innerHTML = n
        ? "Showing <b>" + shown.toLocaleString() + "</b> of <b>" + n.toLocaleString() + "</b> audiences"
        : "No audiences match. Try fewer words or clear the filters.";
      var body = "";
      for (var k = 0; k < shown; k++) {
        var r = list[k], open = st.open[r.i];
        body += '<tr class="row' + (open ? " open" : "") + '" data-i="' + r.i + '">' +
          '<td class="aud"><button type="button" class="nm" aria-expanded="' + !!open + '">' + esc(r.name) + "</button>" +
          (r.trail ? '<div class="trail">' + esc(r.trail) + "</div>" : "") + "</td>" +
          '<td class="nic"><span class="tag ' + cats[r.cat][0].toLowerCase() + '">' + cats[r.cat][0] + "</span> " + esc(r.niche) + '<div class="trail">' + esc(r.catName) + "</div></td>" +
          '<td class="prv">' + esc(r.prov) + "</td>" +
          '<td class="num" data-l="People">' + (r.people ? fmt(r.people) : (r.ids ? '<span class="dev">' + fmt(r.ids) + " devices</span>" : "—")) + "</td>" +
          '<td class="num" data-l="Households">' + fmt(r.hh) + "</td>" +
          '<td class="num" data-l="Streaming TV">' + fmt(r.ctv) + "</td></tr>";
        if (open) {
          body += '<tr class="det"><td colspan="6"><div class="detbox">' +
            (r.desc ? '<p class="desc">' + esc(r.desc) + "</p>" : '<p class="desc muted">No description from the data provider.</p>') +
            '<div class="full"><span>Full audience path</span><code>' + esc(r.path) + "</code>" +
            '<button type="button" class="copy" data-copy="' + r.i + '">Copy name</button></div></div></td></tr>';
        }
      }
      $("tbody").innerHTML = body;
      $(".more").hidden = shown >= n;
      $(".more").textContent = "Show " + Math.min(PAGE, n - shown) + " more";
      $(".reset").hidden = !(st.q || st.type || st.cat !== "" || st.tab !== "" || st.prov);
    }

    function refresh(keepShown) { if (!keepShown) st.shown = PAGE; catChips(); nicheSelect(); render(); }

    var tmr;
    $("#q").addEventListener("input", function () { var v = this.value; clearTimeout(tmr); tmr = setTimeout(function () { st.q = v.trim(); refresh(); }, 160); });
    root.querySelectorAll(".seg button").forEach(function (b) {
      b.addEventListener("click", function () {
        st.type = b.getAttribute("data-type"); st.cat = ""; st.tab = "";
        root.querySelectorAll(".seg button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        refresh();
      });
    });
    $("#cats").addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      st.cat = b.getAttribute("data-cat"); st.tab = ""; refresh();
    });
    $("#tab").addEventListener("change", function (e) { st.tab = e.target.value; refresh(); });
    $("#prov").addEventListener("change", function (e) { st.prov = e.target.value; refresh(); });
    $("#sort").addEventListener("change", function (e) { st.sort = e.target.value; refresh(); });
    $(".more").addEventListener("click", function () { st.shown += PAGE; render(); });
    $(".reset").addEventListener("click", function () {
      st.q = ""; st.type = ""; st.cat = ""; st.tab = ""; st.prov = ""; $("#q").value = ""; $("#prov").value = "";
      root.querySelectorAll(".seg button").forEach(function (x) { x.setAttribute("aria-pressed", x.getAttribute("data-type") === ""); });
      refresh();
    });
    $("tbody").addEventListener("click", function (e) {
      var c = e.target.closest(".copy");
      if (c) {
        var r = rows[+c.getAttribute("data-copy")];
        var done = function () { c.textContent = "Copied ✓"; setTimeout(function () { c.textContent = "Copy name"; }, 1500); };
        if (navigator.clipboard) navigator.clipboard.writeText(r.path).then(done, done); else done();
        return;
      }
      var tr = e.target.closest("tr.row"); if (!tr) return;
      var i = +tr.getAttribute("data-i"); st.open[i] = !st.open[i]; render();
    });
    refresh();
  }

  var SHELL =
    '<div class="aex"><div class="wrap">' +
    '<header class="hd"><h2>Audience Explorer</h2>' +
    '<p class="sub">Search <b id="total">5,326</b> ready-made buyer audiences across <b id="nniche">83</b> niches from <b id="nprov">—</b> data providers. Click any audience to see what it is.</p></header>' +
    '<div class="controls">' +
    '<label class="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>' +
    '<input id="q" type="search" placeholder="Search anything: GLP-1, homeowners, Medicare, net worth, Experian…" autocomplete="off" aria-label="Search audiences"></label>' +
    '<div class="seg" role="group" aria-label="Audience type"><button type="button" data-type="" aria-pressed="true">All</button><button type="button" data-type="B2C" aria-pressed="false">Consumers (B2C)</button><button type="button" data-type="B2B" aria-pressed="false">Businesses (B2B)</button></div>' +
    '</div>' +
    '<div class="cats" id="cats"></div>' +
    '<div class="selects">' +
    '<label>Niche<select id="tab"></select></label>' +
    '<label>Data provider<select id="prov"></select></label>' +
    '<label>Sort by<select id="sort"><option value="reach">Biggest reach first</option><option value="small">Smallest reach first</option><option value="ctv">Most streaming TV reach</option><option value="az">Name A–Z</option></select></label>' +
    '<button type="button" class="reset" hidden>Clear filters</button>' +
    '</div>' +
    '<p class="status" aria-live="polite"></p>' +
    '<div class="tablewrap"><table><thead><tr><th>Audience</th><th>Niche</th><th>Data provider</th><th class="num">People</th><th class="num">Households</th><th class="num">Streaming TV</th></tr></thead><tbody></tbody></table></div>' +
    '<button type="button" class="more" hidden>Show more</button>' +
    '<p class="foot">Reach numbers are estimates from each data provider and change monthly. "—" means the provider doesn\'t report that number. When a provider only reports devices, the People column shows the device count instead.</p>' +
    '</div></div>';

  var CSS = [
    ":host{display:block}",
    "*,*::before,*::after{box-sizing:border-box}[hidden]{display:none!important}",
    ".aex{--bg:var(--ax-bg,#F6F7FB);--card:#FFFFFF;--ink:var(--ax-ink,#0F1B2D);--muted:#5B6478;--line:var(--ax-line,#E2E6EF);--accent:var(--ax-accent,#FF5A00);--accent-soft:var(--ax-accent-soft,#FFF1E8);--accent-ink:var(--ax-accent-ink,#9A3400);--accent-deep:var(--ax-accent-deep,#B33F00);--accent-line:var(--ax-accent-line,#FFD3B8);--font:var(--ax-font,Inter,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif);--b2b:#2563EB;--b2c:#0E9F6E;",
    "background:var(--bg);color:var(--ink);font-size:15px;line-height:1.5;font-family:var(--font);padding:28px 16px 36px}",
    ".wrap{max-width:1200px;margin:0 auto;display:grid;gap:16px}",
    ".aex.embed{background:transparent;padding:0}",
    ".hd h2{margin:0;font-size:clamp(26px,3.6vw,38px);line-height:1.1;letter-spacing:-.01em}",
    ".sub{margin:6px 0 0;color:var(--muted);max-width:70ch}.sub b{color:var(--ink)}",
    ".controls{display:flex;gap:12px;flex-wrap:wrap;align-items:center}",
    ".search{flex:1 1 380px;display:flex;align-items:center;gap:10px;background:var(--card);border:2px solid var(--line);border-radius:12px;padding:0 14px;transition:border-color .15s}",
    ".search:focus-within{border-color:var(--accent)}",
    ".search svg{width:20px;height:20px;fill:none;stroke:var(--muted);stroke-width:2;stroke-linecap:round;flex:none}",
    ".search input{border:0;outline:0;background:transparent;font:inherit;font-size:16px;color:var(--ink);padding:13px 0;width:100%}",
    ".seg{display:inline-flex;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:4px;gap:4px;flex-wrap:wrap}",
    ".seg button{font-weight:600;font-size:14px;line-height:1;font-family:inherit;border:0;background:transparent;color:var(--muted);padding:10px 14px;border-radius:9px;cursor:pointer}",
    ".seg button[aria-pressed=true]{background:var(--ink);color:#fff}",
    ".cats{display:flex;flex-wrap:wrap;gap:8px}",
    ".chip{display:inline-flex;align-items:center;gap:7px;font-weight:600;font-size:13.5px;line-height:1;font-family:inherit;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:999px;padding:8px 12px;cursor:pointer}",
    ".chip:hover{border-color:var(--muted)}",
    ".chip[aria-pressed=true]{background:var(--accent-soft);border-color:var(--accent);color:var(--accent-ink)}",
    ".chip .n{color:var(--muted);font-weight:500;font-size:12px}",
    ".tag{display:inline-block;font-weight:700;font-size:10px;line-height:1;font-family:inherit;letter-spacing:.06em;padding:3px 6px;border-radius:5px;color:#fff;vertical-align:1px}",
    ".tag.b2b{background:var(--b2b)}.tag.b2c{background:var(--b2c)}.tag.b2b\\+b2c{background:#7C3AED}",
    ".selects{display:flex;gap:12px;flex-wrap:wrap;align-items:end}",
    ".selects label{display:grid;gap:4px;font-size:12px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.06em;flex:1 1 200px;max-width:320px}",
    ".selects select{font:inherit;font-size:14px;text-transform:none;letter-spacing:0;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px 12px;width:100%}",
    ".reset{font-weight:600;font-size:14px;line-height:1;font-family:inherit;border:1px solid var(--line);background:var(--card);color:var(--accent);border-radius:10px;padding:11px 14px;cursor:pointer}",
    ".status{margin:0;color:var(--muted);font-size:14px}.status b{color:var(--ink)}",
    ".tablewrap{background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden}",
    "table{width:100%;border-collapse:collapse}",
    "th{position:sticky;top:0;background:#EEF1F7;text-align:left;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);padding:11px 14px;font-weight:700}",
    "td{padding:12px 14px;border-top:1px solid var(--line);vertical-align:top}",
    "tr.row{cursor:pointer}tr.row:hover td{background:#FAFBFE}tr.row.open td{background:var(--accent-soft)}",
    ".num{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}td.num{font-weight:600}",
    ".nm{all:unset;cursor:pointer;font-weight:700;color:var(--ink)}.nm::after{content:' ▸';color:var(--muted);font-size:12px}",
    "tr.open .nm::after{content:' ▾'}",
    ".nm:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:4px}",
    ".trail{font-size:12.5px;color:var(--muted);margin-top:2px}",
    ".aud{min-width:260px}.nic{min-width:150px}.prv{color:var(--muted);font-size:14px;min-width:120px}",
    "tr.det td{background:var(--accent-soft);border-top:0;padding-top:0}",
    ".detbox{background:var(--card);border:1px solid var(--accent-line);border-radius:10px;padding:14px 16px;display:grid;gap:10px}",
    ".desc{margin:0;max-width:90ch;white-space:pre-line}.muted{color:var(--muted)}",
    ".full{display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:12px}.full span{color:var(--muted);text-transform:uppercase;letter-spacing:.06em;font-weight:700}",
    ".full code{font:12.5px/1.4 ui-monospace,Menlo,monospace;background:#F1F3F8;padding:5px 8px;border-radius:6px;word-break:break-word}",
    ".copy{font-weight:600;font-size:13px;line-height:1;font-family:inherit;background:var(--ink);color:#fff;border:0;border-radius:8px;padding:8px 12px;cursor:pointer}",
    ".more{justify-self:center;font-weight:700;font-size:15px;line-height:1;font-family:inherit;background:var(--accent);color:#fff;border:0;border-radius:12px;padding:14px 26px;cursor:pointer;box-shadow:0 4px 0 var(--accent-deep)}",
    ".more:active{transform:translateY(3px);box-shadow:0 1px 0 var(--accent-deep)}",
    ".foot{margin:0;font-size:12px;color:var(--muted)}",
    ".dev{font-weight:500;color:var(--muted);font-size:13px}",
    "button:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:2px}",
    "@media (max-width:760px){",
    " thead{display:none} table,tbody,tr,td{display:block;width:100%}",
    " tr.row{padding:12px 14px;border-top:1px solid var(--line);display:grid;grid-template-columns:repeat(3,1fr);gap:6px 10px}",
    " tr.row td{border:0;padding:0;background:transparent!important;min-width:0}",
    " tr.row td.aud,tr.row td.nic,tr.row td.prv{grid-column:1/-1}",
    " tr.row td.num{text-align:left;font-size:15px}",
    " tr.row td.num::before{content:attr(data-l);display:block;font-size:10.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}",
    " tr.row.open{background:var(--accent-soft)} tr.det td{padding:0 14px 14px}",
    "}"
  ].join("\n");

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
  setTimeout(boot, 1500); // GHL sometimes renders the element after the script runs
})();
