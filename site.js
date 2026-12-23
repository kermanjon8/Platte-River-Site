/* =============================================================
   PLATTE RIVER MARKETING: behavior for every page.
   You should not need to edit this. The things you change live in
   data/rounds.js (cards, booking) and data/board.js (ads, deals).
   ============================================================= */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); };
  var PREVIEW = !!window.PREVIEW;
  var src = function (p) { return PREVIEW ? String(p).replace(/^\//, "") : p; };
  var PHONE = "+19083704160";
  var first = !window.PRM; window.PRM = true;
  var ROUNDS = window.ROUNDS || [], NEXT = window.NEXT_ROUND || { label: "", taken: [] };

  function sms(text) { return "sms:" + PHONE + "?&body=" + encodeURIComponent(text); }
  function track(ga, fb) {
    try { if (window.gtag) gtag("event", ga); } catch (e) {}
    try { if (window.fbq && fb) fbq("track", fb); } catch (e) {}
  }
  function store(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---------- menu, year, booking label, call and text counts ---------- */
  var burger = $(".burger"), menu = $(".menu");
  if (burger) burger.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
    burger.textContent = open ? "Close" : "Menu";
  });
  $$("[data-year]").forEach(function (e) { e.textContent = new Date().getFullYear(); });
  $$("[data-next]").forEach(function (e) { e.textContent = NEXT.label; });
  if (first) document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a[href^='tel:'],a[href^='sms:']");
    if (a) track(a.href.indexOf("tel:") === 0 ? "call_click" : "text_click", "Contact");
  });

  /* ---------- numbers worked out from data/rounds.js ---------- */
  var people = {};
  ROUNDS.forEach(function (r, i) {
    r.advertisers.forEach(function (a) {
      var n = a.name === "Kearney Dog Bar" ? "Kearney Dog Bar Training" : a.name;
      (people[n] = people[n] || { name: n, category: a.category, on: [] }).on.push(i);
    });
  });
  var everyone = Object.keys(people).map(function (k) { return people[k]; });
  var again = everyone.filter(function (p) { return p.on.length > 1; })
    .sort(function (a, b) { return b.on.length - a.on.length || a.on[0] - b.on[0] || (a.name < b.name ? -1 : 1); });
  var figures = { cards: ROUNDS.length, businesses: everyone.length, again: again.length };
  $$("[data-fig]").forEach(function (e) { e.textContent = figures[e.dataset.fig]; });

  /* ---------- flip the card ---------- */
  var flip = $(".flip");
  if (flip) {
    var turn = function () {
      var on = flip.getAttribute("aria-pressed") !== "true";
      flip.setAttribute("aria-pressed", on);
      $(".flip-btn").textContent = on ? "Flip it back" : "Flip the card over";
    };
    flip.addEventListener("click", turn);
    $(".flip-btn").addEventListener("click", turn);
  }

  /* ---------- category checker ---------- */
  var GROUPS = [
    ["Roofing", ["Roofing", "Roofing & Siding"], "roof siding gutter shingle"],
    ["Concrete", ["Concrete", "Concrete & Epoxy"], "concrete epoxy driveway patio cement foundation"],
    ["Junk removal", ["Junk Removal"], "junk haul dumpster trash"],
    ["Real estate", ["Real Estate"], "realtor realty real estate homes agent broker"],
    ["Insurance", ["Insurance"], "insurance"],
    ["Bookkeeping", ["Bookkeeping"], "bookkeep accounting accountant tax payroll cpa"],
    ["Lighting", ["Lighting"], "lighting lights christmas lights"],
    ["Electrician", ["Electrician"], "electrician electrical electric wiring"],
    ["Moving", ["Moving"], "moving movers mover"],
    ["Restaurant", ["Restaurant"], "restaurant food dining wings pizza cafe"],
    ["Quilting and fabric", ["Quilting & Fabric"], "quilt fabric yarn sewing craft"],
    ["Heating and cooling", ["HVAC & Refrigeration"], "hvac heating cooling furnace air conditioning refrigeration"],
    ["Sewer and drain", ["Septic & Drain", "Sewer & Drain"], "sewer drain septic"],
    ["House and office cleaning", ["Cleaning"], "house cleaning office cleaning maid janitorial cleaner cleaning"],
    ["Pressure washing", ["Exterior Cleaning"], "pressure wash power wash soft wash exterior cleaning"],
    ["Window cleaning", ["Window Cleaning"], "window cleaning window washing"],
    ["Remodeling", ["Remodeling", "Home Renovation", "Construction"], "remodel renovation construction contractor builder kitchen bath"],
    ["Handyman", ["Handyman"], "handyman repairs"],
    ["Drywall", ["Drywall"], "drywall sheetrock"],
    ["Cabinetry", ["Cabinetry"], "cabinet woodwork"],
    ["Pest control", ["Pest Control"], "pest exterminator bug termite"],
    ["Tree service", ["Tree Service"], "tree stump arborist"],
    ["Lawn and landscaping", ["Lawn Care", "Landscaping"], "lawn landscap mowing yard"],
    ["Excavating", ["Excavating"], "excavat earth dirt work"],
    ["Screen printing", ["Screen Printing"], "screen print shirts embroidery apparel"],
    ["Travel", ["Travel"], "travel vacation cruise"],
    ["Supplements", ["Supplements"], "supplement nutrition vitamins"],
    ["Activewear and wellness", ["Activewear & Wellness"], "activewear wellness"],
    ["Salon", ["Salon", "Nail Salon"], "salon hair nails barber beauty stylist"],
    ["Chiropractic", ["Chiropractic"], "chiropract"],
    ["Coaching", ["Life Coaching"], "coaching coach"],
    ["Myofunctional therapy", ["Therapy"], "myofunctional therapy"],
    ["Doula services", ["Doula Services"], "doula birth"],
    ["Dog training", ["Dog Training"], "dog pet"],
    ["Bar", ["Bar & Lounge", "Sports Bar"], "bar lounge pub"],
    ["Bakery", ["Bakery"], "bakery cookies cake"],
    ["Pretzels and lemonade", ["Food & Drink"], "pretzel lemonade snack"],
    ["Towing", ["Towing"], "towing tow truck"],
    ["Auto detailing", ["Auto Detailing"], "detailing car wash"],
    ["Welding", ["Welding"], "weld"],
    ["Hydraulic repair", ["Hydraulic Repair"], "hydraulic hose"],
    ["Firearms", ["Firearms"], "firearm gun"],
    ["Storage", ["Storage"], "storage"],
    ["Rent to own", ["Rent to Own"], "rent to own furniture rental"],
    ["Estate sales", ["Estate Sales"], "estate sale auction"],
    ["Lodging", ["Lodging"], "lodging airbnb rental hotel"],
    ["Bookstore", ["Bookstore"], "book bookstore gifts"],
    ["Marketplace and retail", ["Retail", "Antiques"], "retail market boutique antique vintage"],
    ["Events", ["Events"], "event festival gala"]
  ].map(function (g) { return { label: g[0], cats: g[1], words: g[2] }; });
  /* a category you add later that is not in the list above still works */
  ROUNDS.forEach(function (r) { r.advertisers.forEach(function (a) {
    if (!GROUPS.some(function (g) { return g.cats.indexOf(a.category) > -1; })) GROUPS.push({ label: a.category, cats: [a.category], words: a.category.toLowerCase() });
  }); });

  function findGroup(q) {
    q = q.toLowerCase().trim().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ");
    if (q.length < 3) return null;
    var exact = GROUPS.filter(function (g) { return g.label.toLowerCase() === q; })[0];
    if (exact) return exact;
    var best = null, score = 0, qs = q.split(" ").filter(function (w) { return w.length > 2 && " car auto home house and the service services company shop work kearney nebraska local business ".indexOf(" " + w + " ") < 0; });
    GROUPS.forEach(function (g) {
      var hay = (g.label + " " + g.words).toLowerCase().split(" "), s = 0;
      if ((" " + g.words).indexOf(" " + q) > -1) s += 3;
      qs.forEach(function (w) { if (hay.some(function (h) { return h.length > 2 && (h.indexOf(w) === 0 || (h.length > 3 && w.indexOf(h) === 0)); })) s++; });
      if (s > score) { score = s; best = g; }
    });
    return best;
  }
  var ask = $("#line");
  if (ask) {
    var out = $("#answer"), empty = out.innerHTML;
    $("#lines").innerHTML = GROUPS.map(function (g) { return '<option value="' + esc(g.label) + '">'; }).join("");
    var show = function () {
      var q = ask.value.trim();
      if (q.length < 3) { out.innerHTML = empty; bindNext(out); return; }
      var g = findGroup(q), label = g ? g.label : q, low = label.toLowerCase(), ran = [], on = {};
      if (g) ROUNDS.forEach(function (r) { r.advertisers.forEach(function (a) { if (g.cats.indexOf(a.category) > -1) { ran.push([a.name, r.date || r.number]); on[r.number] = 1; } }); });
      var taken = (NEXT.taken || []).some(function (t) { return t.toLowerCase() === low; });
      var html = "<h3>" + (taken ? esc(label) + " is taken for " + esc(NEXT.label) + "."
        : ran.length ? esc(label) + " is on " + Object.keys(on).length + " of the " + ROUNDS.length + " cards in my archive."
        : "Nobody in your line of work is on the " + ROUNDS.length + " cards in my archive.") + "</h3>";
      if (ran.length) html += '<ul class="ran">' + ran.map(function (x) { return "<li><b>" + esc(x[0]) + "</b><span>" + esc(x[1]) + "</span></li>"; }).join("") + "</ul>";
      html += "<p>" + (taken ? "One business per category, so that spot is closed. Ask me about the card after it."
        : "Text me and I'll tell you if it's open for " + esc(NEXT.label) + ". If it is, you'd be the only one on the card.") + "</p>";
      var msg = taken ? "Hi Jonathan, I saw " + low + " is taken for the " + NEXT.label + " Kearney Insider. Can I get on the one after?"
        : "Hi Jonathan, is " + low + " open for the " + NEXT.label + " Kearney Insider? My business is ";
      html += '<div class="acts"><a class="btn go" href="' + esc(sms(msg)) + '">Text me about it</a><a class="btn line" href="/claim?service=insider&category=' + encodeURIComponent(label) + '">Use the form</a></div>';
      out.innerHTML = html;
    };
    ask.addEventListener("input", show);
    $$(".quick button").forEach(function (b) { b.addEventListener("click", function () { ask.value = b.textContent; show(); }); });
  }
  function bindNext(r) { $$("[data-next]", r).forEach(function (e) { e.textContent = NEXT.label; }); }

  /* ---------- businesses on more than one card ---------- */
  var bg = $("#came-back");
  if (bg) {
    var order = ROUNDS.map(function (_, i) { return i; }).reverse();
    bg.innerHTML = '<li class="bk head"><span>Business</span><span class="cat">What they do</span><span class="dots" aria-label="Card number">' +
      order.map(function (i) { return "<span>" + esc(ROUNDS[i].number.replace(/\D/g, "")) + "</span>"; }).join("") + "</span></li>" +
      again.map(function (p) {
        return '<li class="bk"><b>' + esc(p.name) + '</b><span class="cat">' + esc(p.category) + '</span><span class="dots" role="img" aria-label="On ' + p.on.length + ' cards">' +
          order.map(function (i) { return '<i class="' + (p.on.indexOf(i) > -1 ? "on" : "") + '"></i>'; }).join("") + "</span></li>";
      }).join("");
  }

  var mb = $("#more-back");
  if (mb) mb.addEventListener("click", function () { bg.classList.remove("short"); mb.remove(); });

  /* ---------- past cards ---------- */
  var box = $("#rounds");
  if (box) {
    var side = function (r, p, what) {
      if (!p) return "";
      var small = p.replace(/\.(jpe?g|png)$/i, "-900.webp");
      return '<figure><button type="button" data-big="' + esc(src(p)) + '" data-name="' + esc(r.number + ", " + what) + '"><img src="' + esc(src(small)) + '" onerror="this.onerror=null;this.src=\'' + esc(src(p)) + '\'" width="900" height="495" loading="lazy" alt="' + esc("The Kearney Insider, " + r.number + ", " + what) + '"></button></figure>';
    };
    box.innerHTML = ROUNDS.map(function (r) {
      return '<section class="round" id="' + esc(r.number.toLowerCase().replace(/\s+/g, "-")) + '"><div class="wrap"><div class="round-top"><h2>' + esc(r.date || r.number) + "</h2><span>" +
        esc([r.date ? r.number : "", r.reach].filter(Boolean).join(", mailed to ").replace(/^(\d)/, "Mailed to $1")) + '</span></div><div class="cards">' + side(r, r.front, "front") + side(r, r.back, "address side") +
        '</div><ul class="names">' + r.advertisers.map(function (a) { return "<li><b>" + esc(a.name) + "</b><span>" + esc(a.category) + "</span></li>"; }).join("") + "</ul></div></section>";
    }).join("");
    $("#jump").innerHTML = ROUNDS.map(function (r) { return '<a href="#' + esc(r.number.toLowerCase().replace(/\s+/g, "-")) + '">' + esc(r.date || r.number) + "</a>"; }).join("");
  }

  /* ---------- full-size viewer for any card picture ---------- */
  if (first) document.addEventListener("click", function (ev) {
    var b = ev.target.closest && ev.target.closest("[data-big]");
    if (!b) return;
    var d = document.createElement("dialog");
    d.className = "big";
    d.innerHTML = '<div class="bar"><b></b><button class="btn line z" type="button">Zoom in</button><button class="btn go x" type="button">Close</button></div><div class="pan"><img alt=""></div>';
    $("b", d).textContent = b.dataset.name; $("img", d).src = b.dataset.big; $("img", d).alt = b.dataset.name;
    document.body.appendChild(d); document.body.style.overflow = "hidden";
    var zoom = function () { $(".z", d).textContent = d.classList.toggle("zoom") ? "Fit to screen" : "Zoom in"; };
    $(".z", d).addEventListener("click", zoom); $("img", d).addEventListener("click", zoom);
    $(".x", d).addEventListener("click", function () { d.close(); });
    d.addEventListener("close", function () { d.remove(); document.body.style.overflow = ""; b.focus(); });
    d.showModal();
  });

  /* ---------- online board ---------- */
  function today() { var n = new Date(); return n.getFullYear() + "-" + ("0" + (n.getMonth() + 1)).slice(-2) + "-" + ("0" + n.getDate()).slice(-2); }
  function live(s, e) { var t = today(); return (!s || t >= s) && (!e || t <= e); }
  var grid = $("#grid");
  if (grid) {
    var ads = (window.ADS || []).filter(function (a) { return live(a.start, a.end); });
    var NAMES = { spotlight: "Spotlight", promo: "Promo", logo: "Logo" }, tiles = "";
    ["spotlight", "promo", "logo"].forEach(function (t) {
      var mine = ads.filter(function (a) { return a.tier === t; });
      mine.forEach(function (a) {
        var tag = a.link ? "a" : "div";
        tiles += "<" + tag + ' class="tile ' + t + (a.img ? "" : " name") + '"' + (a.link ? ' href="' + esc(a.link) + '" target="_blank" rel="noopener"' : "") + ' data-name="' + esc(a.name) + '">' +
          (a.img ? '<img src="' + esc(src(a.img)) + '" alt="Ad for ' + esc(a.name) + '">' : esc(a.name)) + "</" + tag + ">";
      });
      for (var i = mine.length; i < (window.OPEN_SLOTS[t] || 0); i++)
        tiles += '<a class="tile free ' + t + '" href="/claim?service=board&tier=' + t + '"><span><b>' + NAMES[t] + ", " + esc(window.PRICE[t]) + ' a month</b><span>' + esc(window.SIZE[t]) + " pixels</span><u>Claim this spot</u></span></a>";
    });
    grid.innerHTML = tiles;
    $$("img", grid).forEach(function (im) {
      var bad = function () { var p = im.parentNode; if (!p) return; p.classList.add("name"); p.textContent = p.dataset.name; };
      if (im.complete && !im.naturalWidth) bad(); else im.addEventListener("error", bad);
    });
  }

  /* ---------- deals ---------- */
  var deals = $("#deals");
  if (deals) {
    var ok = (window.DEALS || []).filter(function (d) { return live("", d.ends); });
    deals.innerHTML = ok.length ? ok.map(function (d) {
      var p = (d.ends || "").split("-");
      return '<article class="deal">' + (d.image ? '<img src="' + esc(src(d.image)) + '" alt="">' : "") + "<h3>" + esc(d.offer) + "</h3><b>" + esc(d.business) + "</b><p>" + esc(d.details) + "</p>" +
        (d.code ? '<button type="button" data-code="' + esc(d.code) + '">Copy code: ' + esc(d.code) + "</button>" : "") +
        (d.ends && d.showEnds ? "<p>Ends " + esc(new Date(+p[0], p[1] - 1, +p[2]).toLocaleDateString("en-US", { month: "long", day: "numeric" })) + "</p>" : "") +
        (d.link ? '<a class="more" href="' + esc(d.link) + '" target="_blank" rel="noopener">Go to ' + esc(d.business) + "</a>" : "") + "</article>";
    }).join("") : '<p>No deals are running right now. New ones go up here as businesses send them.</p>';
    deals.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-code]"); if (!b) return;
      var c = b.dataset.code, done = function (t) { b.textContent = t; };
      try { navigator.clipboard.writeText(c).then(function () { done("Copied: " + c); }, function () { done("Code: " + c); }); } catch (e) { done("Code: " + c); }
    });
  }

  /* ---------- contact form: three short steps ----------
     Step 2 sends name and phone to Netlify right away, so a person who
     stops there is still a lead. Step 3 sends the rest. */
  var form = $("form.ask");
  if (form) {
    var steps = $$(".step", form), cur = 0, saved = false, err = $("#err");
    var chosen = function () { return $("input[name='Interested in']:checked", form); };
    var TITLES = { "s-insider": "Where can I reach you about the card?", "s-board": "Where can I reach you about your spot?", "s-mailers": "Where should I send your mailer quote?", "s-websites": "Where should I send your website quote?", "s-marketing": "Where can I reach you about ads or design?" };
    var go = function (n, quiet) {
      cur = n;
      steps.forEach(function (s, i) { s.classList.toggle("now", i === n); });
      $(".prog i").style.width = (n + 1) * 33.4 + "%";
      var c = chosen();
      $("#t2").textContent = (c && TITLES[c.id]) || "Where can I reach you?";
      var isBoard = c && c.id === "s-board";
      $("#board-only").hidden = !isBoard;
      $$("#board-only input,#board-only select,#board-only textarea").forEach(function (e) { e.disabled = !isBoard; });
      if (!quiet) { var h = $("h2", steps[n]); h.focus({ preventScroll: true }); form.scrollIntoView({ block: "start" }); }
    };
    var start = function () {
      var q = new URLSearchParams(PREVIEW ? (window.PREVIEW_QS || "") : location.search);
      var s = q.get("service"), t = q.get("tier"), cat = q.get("category");
      var size = { logo: "t-logo", promo: "t-promo", spotlight: "t-spot" }[t];
      if (size) { $("#" + size).checked = true; s = "board"; }
      if (cat) $("#category").value = cat;
      var pick = s && document.getElementById("s-" + s);
      if (pick) pick.checked = true;
      go(pick && s !== "unsure" ? 1 : 0, true);
    };
    window.startForm = start;
    $$(".pick label", form).forEach(function (l) {
      l.addEventListener("click", function (ev) { if (ev.target.tagName !== "INPUT" && ev.detail) setTimeout(function () { go(1); }, 160); });
    });
    $("#next1").addEventListener("click", function () { go(1); });
    $("#back2").addEventListener("click", function () { go(0); });
    var fail = function (m, el) { err.textContent = m; err.hidden = false; if (el) el.focus(); };
    $("#send2").addEventListener("click", function () {
      var name = $("#contact"), phone = $("#phone"), mail = $("#email"), b = this;
      err.hidden = true;
      if (!name.value.trim()) return fail("Add your name so I know who I'm calling.", name);
      if (phone.value.replace(/\D/g, "").length < 10) return fail("Add a 10-digit phone number, area code first.", phone);
      if (mail.value && !mail.checkValidity()) return fail("That email doesn't look complete. Fix it or leave it blank.", mail);
      var done = function () {
        saved = true; b.disabled = false; b.textContent = "Send it";
        if (!store("lead")) { track("generate_lead", "Lead"); store("lead", "1"); }
        $("#stage").value = "Complete (adds to the first email)";
        go(2);
      };
      if (PREVIEW || saved) return done();
      b.disabled = true; b.textContent = "Sending";
      var data = new URLSearchParams();
      new FormData(form).forEach(function (v, k) { if (typeof v === "string") data.append(k, v); });
      data.set("Stage", "Contact saved");
      fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: data.toString() })
        .then(function (r) { if (!r.ok) throw 0; done(); })
        .catch(function () { b.disabled = false; b.textContent = "Send it"; fail("That didn't send. Try again, or text me at 908-370-4160."); });
    });
    form.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.tagName === "INPUT" && cur < 2) { e.preventDefault(); (cur ? $("#send2") : $("#next1")).click(); } });
    form.addEventListener("submit", function (e) { if (PREVIEW) { e.preventDefault(); location.hash = "thanks"; } });
    start();
  }

  /* ---------- thank-you page: count the lead once ---------- */
  if ($("#thanks-page") && !PREVIEW && !store("lead")) { track("generate_lead", "Lead"); store("lead", "1"); }
})();
