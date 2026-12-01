/* =========================================================
   الورطة الثنائية / app.js
   Reads window.WARTA_CONFIG (config.js). No dependencies.
   ========================================================= */
(function () {
  "use strict";

  var C = window.WARTA_CONFIG || {};
  var IMG = "/assets/img/";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var GOVERNORATES = [
    "القاهرة", "الجيزة", "الإسكندرية", "القليوبية", "الدقهلية", "الشرقية", "الغربية",
    "المنوفية", "البحيرة", "كفر الشيخ", "دمياط", "بورسعيد", "الإسماعيلية", "السويس",
    "الفيوم", "بني سويف", "المنيا", "أسيوط", "سوهاج", "قنا", "الأقصر", "أسوان",
    "البحر الأحمر", "الوادي الجديد", "مطروح", "شمال سيناء", "جنوب سيناء"
  ];

  var ICONS = {
    cards: '<path d="M7 3h9a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M19 6.5l1.3.4a1.5 1.5 0 0 1 1 1.9l-3.1 10.6"/>',
    characters: '<circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.6"/><path d="M2.5 20c.6-3.4 2.8-5.5 5.5-5.5s4.9 2.1 5.5 5.5"/><path d="M14 15c.8-.4 1.6-.6 2.5-.6 2.4 0 4.3 1.9 4.9 5.1"/>',
    players: '<path d="M8 4v16"/><path d="M16 4v16"/><path d="M4 12h16"/>',
    couple: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    friends: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="8" r="2.5"/><path d="M3 20c.5-3.5 3-5.5 6-5.5s5.5 2 6 5.5"/><path d="M15.5 14.5c2.6.2 4.5 2.1 5 5.5"/>',
    rules: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h7M9 7h3"/>',
    gift: '<path d="M4 10h16v10H4z"/><path d="M3 7h18v3H3z"/><path d="M12 7v13"/><path d="M12 7c-2-3.5-5.5-3-5-.5.3 1.2 2.8.5 5 .5zM12 7c2-3.5 5.5-3 5-.5-.3 1.2-2.8.5-5 .5z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
  };

  var CHAR = {
    baraey: { name: "برعي", emoji: "🔥", mod: "" },
    basyouni: { name: "بسيوني", emoji: "🧊", mod: "game-card--ice" }
  };
  var TYPE = { truth: "صراحة", dare: "تحدي" };

  /* ---------------- helpers ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function money(n) { return n.toLocaleString("en-US") + " " + (C.currency || "ج.م"); }
  function fill(text) {
    return String(text || "")
      .replace(/\{DELIVERY_TIME\}/g, C.deliveryTime || "")
      .replace(/\{DELIVERY_AREAS\}/g, C.deliveryAreas || "");
  }
  function waLink(message) {
    var number = String(C.whatsappNumber || "").replace(/\D/g, "");
    if (!number) return "";
    return "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
  }
  // Arabic-Indic (٠-٩) and Persian (۰-۹) digits to ASCII
  function toLatinDigits(str) {
    return String(str || "")
      .replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); });
  }
  // Returns a normalized 11-digit Egyptian mobile (01xxxxxxxxx) or "" if invalid
  function normalizePhone(raw) {
    var digits = toLatinDigits(raw).replace(/[^\d+]/g, "");
    digits = digits.replace(/^\+?0{0,2}20(?=1)/, "0");
    return /^01[0125]\d{8}$/.test(digits) ? digits : "";
  }

  /* ---------------- static config text ---------------- */
  $all("[data-config]").forEach(function (el) {
    var key = el.getAttribute("data-config");
    if (C[key]) el.textContent = C[key]; else el.hidden = true;
  });

  var price = num(C.price);
  $all('[data-price="now"]').forEach(function (el) { el.textContent = money(price); });
  var oldEl = $('[data-price="old"]');
  if (oldEl && C.oldPrice && num(C.oldPrice) > price) {
    oldEl.textContent = money(num(C.oldPrice));
    oldEl.setAttribute("aria-label", "بدل " + money(num(C.oldPrice)));
    oldEl.hidden = false;
  }

  /* ---------------- what's in the box ---------------- */
  var boxList = $("#box-list");
  if (boxList && Array.isArray(C.boxItems)) {
    boxList.innerHTML = C.boxItems.map(function (item) {
      var icon = ICONS[item.icon] || ICONS.cards;
      return '<li><span class="icon"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        icon + '</svg></span><div><h3>' + esc(item.title) + "</h3><p>" + esc(item.text) + "</p></div></li>";
    }).join("");
  }

  /* ---------------- FAQ ---------------- */
  var faqList = $("#faq-list");
  if (faqList && Array.isArray(C.faq)) {
    faqList.innerHTML = C.faq.map(function (item) {
      return "<details><summary>" + esc(item.q) + "</summary><p>" + esc(fill(item.a)) + "</p></details>";
    }).join("");
  }

  /* ---------------- reviews (only when present) ---------------- */
  var reviews = Array.isArray(C.reviews) ? C.reviews.filter(function (r) { return r && (r.image || r.quote); }) : [];
  if (reviews.length) {
    var slot = $("#reviews-slot");
    var items = reviews.map(function (r) {
      var html = '<figure class="review">';
      if (r.image) html += '<img src="' + IMG + esc(r.image) + '" alt="رسالة من عميل' + (r.name ? " (" + esc(r.name) + ")" : "") + '" width="540" height="960" loading="lazy" decoding="async">';
      if (r.quote) html += '<blockquote class="paper"><p>' + esc(r.quote) + "</p></blockquote>";
      if (r.name) html += "<figcaption>" + esc(r.name) + "</figcaption>";
      return html + "</figure>";
    }).join("");
    var section = document.createElement("section");
    section.className = "section";
    section.id = "reviews";
    section.setAttribute("aria-labelledby", "reviews-title");
    section.innerHTML = '<div class="wrap"><div class="section__head"><p class="eyebrow">آراء</p><h2 id="reviews-title">قالوا إيه بعد ما اتورطوا</h2></div></div><div class="reviews">' + items + "</div>";
    slot.replaceWith(section);

    var navGallery = $('#nav-list a[href="#gallery"]');
    if (navGallery) {
      var li = document.createElement("li");
      li.innerHTML = '<a href="#reviews">آراء</a>';
      navGallery.parentNode.after(li);
    }
  }

  /* ---------------- footer socials ---------------- */
  var socials = $("#socials");
  if (socials) {
    var links = [];
    var s = C.social || {};
    if (s.instagram) links.push(["Instagram", s.instagram]);
    if (s.tiktok) links.push(["TikTok", s.tiktok]);
    if (s.facebook) links.push(["Facebook", s.facebook]);
    var wa = waLink("أهلاً، عندي سؤال عن لعبة الورطة الثنائية");
    if (wa) links.push(["WhatsApp", wa]);
    if (links.length) {
      socials.innerHTML = links.map(function (l) {
        return '<li><a href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + l[0] + "</a></li>";
      }).join("");
    } else {
      socials.hidden = true;
    }
  }

  /* ---------------- pixels (load only when IDs are set) ---------------- */
  if (C.metaPixelId) {
    /* eslint-disable */
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    /* eslint-enable */
    window.fbq("init", String(C.metaPixelId));
    window.fbq("track", "PageView");
  }
  if (C.tiktokPixelId) {
    /* eslint-disable */
    !function (w, d, t) { w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || []; ttq.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie", "holdConsent", "revokeConsent", "grantConsent"], ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))) } }; for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]); ttq.instance = function (t) { for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]); return e }, ttq.load = function (e, n) { var r = "https://analytics.tiktok.com/i18n/pixel/events.js"; ttq._i = ttq._i || {}, ttq._i[e] = [], ttq._i[e]._u = r, ttq._t = ttq._t || {}, ttq._t[e] = +new Date, ttq._o = ttq._o || {}, ttq._o[e] = n || {}; var s = d.createElement("script"); s.type = "text/javascript", s.async = !0, s.src = r + "?sdkid=" + e + "&lib=" + t; var a = d.getElementsByTagName("script")[0]; a.parentNode.insertBefore(s, a) }; }(window, document, "ttq");
    /* eslint-enable */
    window.ttq.load(String(C.tiktokPixelId));
    window.ttq.page();
  }
  function trackOrder(value, qty) {
    var data = { value: value, currency: "EGP", num_items: qty, content_name: "الورطة الثنائية" };
    if (C.metaPixelId && window.fbq) {
      window.fbq("track", "InitiateCheckout", data);
      window.fbq("track", "Lead", data);
    }
    if (C.tiktokPixelId && window.ttq) {
      window.ttq.track("InitiateCheckout", { value: value, currency: "EGP", quantity: qty, content_name: "الورطة الثنائية" });
      window.ttq.track("Lead", { value: value, currency: "EGP" });
    }
  }

  /* ---------------- character tilt (pointer) + tap glow ---------------- */
  $all(".tilt").forEach(function (card) {
    if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--ry", (x * 8).toFixed(2) + "deg");
        card.style.setProperty("--rx", (-y * 8).toFixed(2) + "deg");
      });
      card.addEventListener("pointerleave", function () {
        card.style.setProperty("--ry", "0deg");
        card.style.setProperty("--rx", "0deg");
      });
    }
    function toggle() {
      var lit = !card.classList.contains("is-lit");
      card.classList.toggle("is-lit", lit);
      if (!reduceMotion) {
        card.style.setProperty("--ry", lit ? (card.classList.contains("char--fire") ? "-5deg" : "5deg") : "0deg");
        card.style.setProperty("--rx", lit ? "3deg" : "0deg");
      }
    }
    card.addEventListener("click", toggle);
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
  });

  /* ---------------- sample deck ---------------- */
  var deck = $("#deck");
  var flip = $("#flip");
  var gameCard = $("#game-card");
  var upsell = $("#upsell");
  var hint = $("#deck-hint");
  var samples = Array.isArray(C.sampleCards) ? C.sampleCards.slice() : [];
  var pile = [];
  var draws = 0;
  var lastNumber = null;
  var busy = false;

  function nextSample() {
    if (!pile.length) {
      pile = samples.slice();
      for (var i = pile.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = pile[i]; pile[i] = pile[j]; pile[j] = t;
      }
      // avoid showing the same card twice in a row across reshuffles
      if (pile.length > 1 && pile[pile.length - 1].number === lastNumber) pile.unshift(pile.pop());
    }
    return pile.pop();
  }

  function renderCard(card) {
    var ch = CHAR[card.character] || CHAR.baraey;
    gameCard.className = "flip__face flip__front game-card " + ch.mod;
    gameCard.innerHTML =
      '<p class="game-card__num">[الكارت ' + esc(card.number) + "]</p>" +
      '<p class="game-card__who">(' + ch.emoji + " " + ch.name + "):</p>" +
      '<p class="game-card__type">(' + (TYPE[card.type] || "") + ")</p>" +
      '<p class="game-card__text">' + esc(card.text) + "</p>" +
      '<p class="game-card__brand">ع البلاطة</p>';
  }

  function draw() {
    if (busy || !samples.length) return;
    busy = true;
    var card = nextSample();
    lastNumber = card.number;
    draws += 1;

    var show = function () {
      renderCard(card);
      flip.classList.add("is-shown");
      // force a frame with the back facing up, then flip
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          flip.classList.add("is-flipped");
          window.setTimeout(function () { busy = false; }, reduceMotion ? 200 : 620);
        });
      });
      hint.textContent = draws < 3 ? "اسحب كمان" : "اسحب تاني لو عاوز";
      if (draws >= 3 && upsell.hidden) upsell.hidden = false;
    };

    if (flip.classList.contains("is-flipped")) {
      flip.classList.remove("is-flipped");
      window.setTimeout(show, reduceMotion ? 200 : 380);
    } else {
      show();
    }
  }
  if (deck) deck.addEventListener("click", draw);

  /* ---------------- order form ---------------- */
  var form = $("#order-form");
  var govSelect = $("#f-gov");
  var qtyOut = $("#f-qty");
  var qty = 1;
  var QTY_MIN = 1;
  var QTY_MAX = 20;
  var notice = $("#form-notice");
  var submitBtn = $("#submit-btn");

  GOVERNORATES.forEach(function (g) {
    var opt = document.createElement("option");
    opt.value = g;
    opt.textContent = g;
    govSelect.appendChild(opt);
  });

  function deliveryFor(gov) {
    var o = C.deliveryFeeOverrides || {};
    if (gov && Object.prototype.hasOwnProperty.call(o, gov)) return num(o[gov]);
    return num(C.deliveryFee);
  }

  function totals() {
    var gov = govSelect.value;
    var items = price * qty;
    var delivery = deliveryFor(gov);
    return { gov: gov, items: items, delivery: delivery, total: items + delivery };
  }

  function updateSummary() {
    var t = totals();
    qtyOut.textContent = String(qty);
    $('[data-sum="qty"]').textContent = String(qty);
    $('[data-sum="items"]').textContent = money(t.items);
    $('[data-sum="delivery"]').textContent = money(t.delivery);
    $('[data-sum="gov"]').textContent = t.gov ? "(" + t.gov + ")" : "";
    $('[data-sum="total"]').textContent = money(t.total);
    $all(".qty__btn").forEach(function (b) {
      var step = Number(b.getAttribute("data-qty"));
      b.disabled = (step < 0 && qty <= QTY_MIN) || (step > 0 && qty >= QTY_MAX);
    });
  }

  $all(".qty__btn").forEach(function (b) {
    b.addEventListener("click", function () {
      qty = Math.min(QTY_MAX, Math.max(QTY_MIN, qty + Number(b.getAttribute("data-qty"))));
      updateSummary();
    });
  });
  govSelect.addEventListener("change", function () { setError("gov", false); updateSummary(); });

  function setError(key, on) {
    var err = $("#e-" + key);
    if (!err) return;
    err.hidden = !on;
    var field = err.closest(".field");
    field.classList.toggle("has-error", on);
    var input = field.querySelector("input, select, textarea");
    if (input) {
      input.setAttribute("aria-invalid", on ? "true" : "false");
      if (on) input.setAttribute("aria-describedby", err.id); else input.removeAttribute("aria-describedby");
    }
  }

  ["name", "phone", "address"].forEach(function (k) {
    var input = form.elements[k];
    input.addEventListener("input", function () { setError(k, false); });
  });
  form.elements.phone.addEventListener("blur", function () {
    var v = form.elements.phone.value.trim();
    if (v) setError("phone", !normalizePhone(v));
  });

  function showNotice(msg) {
    notice.textContent = msg;
    notice.hidden = !msg;
  }

  function openWhatsApp(url) {
    var w = window.open(url, "_blank", "noopener");
    if (!w) window.location.href = url;
  }

  var noNumberMsg = "الطلب على واتساب مش متاح لسه. جرّب تاني بعد شوية.";

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    showNotice("");

    var name = form.elements.name.value.trim();
    var phone = normalizePhone(form.elements.phone.value);
    var gov = govSelect.value;
    var address = form.elements.address.value.trim();
    var notes = form.elements.notes.value.trim();

    var bad = [];
    setError("name", !name); if (!name) bad.push("name");
    setError("phone", !phone); if (!phone) bad.push("phone");
    setError("gov", !gov); if (!gov) bad.push("gov");
    setError("address", !address); if (!address) bad.push("address");

    if (bad.length) {
      var first = bad[0] === "gov" ? govSelect : form.elements[bad[0]];
      first.focus();
      return;
    }

    var t = totals();
    var lines = [
      "*طلب جديد: الورطة الثنائية*",
      "",
      "الاسم: " + name,
      "الموبايل: " + phone,
      "المحافظة: " + gov,
      "العنوان: " + address,
      "",
      "الكمية: " + qty + " × " + money(price) + " = " + money(t.items),
      "التوصيل: " + money(t.delivery),
      "*الإجمالي: " + money(t.total) + "*",
      "الدفع: كاش عند الاستلام"
    ];
    if (notes) lines.push("", "ملاحظات: " + notes);
    var url = waLink(lines.join("\n"));

    if (!url) { showNotice(noNumberMsg); return; }

    submitBtn.setAttribute("aria-busy", "true");
    submitBtn.disabled = true;
    trackOrder(t.total, qty);
    openWhatsApp(url);
    window.setTimeout(function () {
      submitBtn.removeAttribute("aria-busy");
      submitBtn.disabled = false;
    }, 2500);
  });

  var quick = $("#wa-quick");
  if (quick) {
    var quickUrl = waLink("أهلاً، عاوز أطلب لعبة الورطة الثنائية");
    if (quickUrl) {
      quick.href = quickUrl;
      quick.target = "_blank";
    } else {
      quick.addEventListener("click", function (e) { e.preventDefault(); showNotice(noNumberMsg); });
    }
  }

  updateSummary();

  /* ---------------- sticky CTA visibility ---------------- */
  var sticky = $("#sticky-cta");
  var hero = $(".hero .btn--big");
  var orderSection = $("#order");
  if (sticky && "IntersectionObserver" in window) {
    var heroVisible = true;
    var orderVisible = false;
    var apply = function () { sticky.classList.toggle("is-hidden", heroVisible || orderVisible); };
    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.target === hero) heroVisible = en.isIntersecting;
        if (en.target === orderSection) orderVisible = en.isIntersecting;
      });
      apply();
    }, { threshold: 0 }).observe(hero);
    new IntersectionObserver(function (entries) {
      orderVisible = entries[0].isIntersecting;
      apply();
    }, { threshold: 0 }).observe(orderSection);
    apply();
  }

  /* ---------------- reveal on scroll ---------------- */
  var revealTargets = $all(".section__head, .chars, .paper, .box-list li, .gallery figure, .sample");
  if (!reduceMotion && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    revealTargets.forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }
})();
