/* =========================================================
   ورطة (الورطة الثنائية) / app.js
   Shared logic for all pages. Reads window.WARTA_CONFIG (config.js).
   Each page sets <body data-page="..."> and only its part runs.
   No dependencies.
   ========================================================= */
(function () {
  "use strict";

  var C = window.WARTA_CONFIG || {};
  var IMG = "assets/img/";
  var GAME = "ورطة (الورطة الثنائية)";
  var page = document.body.getAttribute("data-page");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var GOVERNORATES = [
    "القاهرة", "الجيزة", "الإسكندرية", "القليوبية", "الدقهلية", "الشرقية", "الغربية",
    "المنوفية", "البحيرة", "كفر الشيخ", "دمياط", "بورسعيد", "الإسماعيلية", "السويس",
    "الفيوم", "بني سويف", "المنيا", "أسيوط", "سوهاج", "قنا", "الأقصر", "أسوان",
    "البحر الأحمر", "الوادي الجديد", "مطروح", "شمال سيناء", "جنوب سيناء"
  ];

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
  function toLatinDigits(str) {
    return String(str || "")
      .replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); });
  }
  // Returns a normalized Egyptian mobile (01xxxxxxxxx) or "" if invalid
  function normalizePhone(raw) {
    var digits = toLatinDigits(raw).replace(/[^\d+]/g, "");
    digits = digits.replace(/^\+?0{0,2}20(?=1)/, "0");
    return /^01[0125]\d{8}$/.test(digits) ? digits : "";
  }
  var NO_NUMBER_MSG = "الطلب على واتساب مش متاح لسه. جرّب تاني بعد شوية.";

  /* ---------------- shared: prices + config text ---------------- */
  var price = num(C.price);
  var oldPrice = num(C.oldPrice) > price ? num(C.oldPrice) : 0;

  $all("[data-price]").forEach(function (el) {
    var kind = el.getAttribute("data-price");
    if (kind === "now") el.textContent = money(price);
    if (kind === "old") {
      if (oldPrice) { el.textContent = money(oldPrice); el.hidden = false; } else { el.hidden = true; }
    }
    if (kind === "delivery") el.textContent = money(num(C.deliveryFee));
  });
  $all("[data-config]").forEach(function (el) {
    var value = C[el.getAttribute("data-config")];
    if (value) el.textContent = value; else el.hidden = true;
  });

  /* ---------------- shared: footer socials ---------------- */
  var socials = $("#socials");
  if (socials) {
    var s = C.social || {};
    var links = [];
    if (s.instagram) links.push(["Instagram", s.instagram]);
    if (s.tiktok) links.push(["TikTok", s.tiktok]);
    if (s.facebook) links.push(["Facebook", s.facebook]);
    var waHello = waLink("أهلاً، عندي سؤال عن لعبة " + GAME);
    if (waHello) links.push(["WhatsApp", waHello]);
    socials.innerHTML = links.map(function (l) {
      return '<li><a href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + l[0] + "</a></li>";
    }).join("");
    if (!links.length) socials.hidden = true;
  }

  /* ---------------- shared: pixels (load only when IDs are set) ---------------- */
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
    if (C.metaPixelId && window.fbq) {
      var data = { value: value, currency: "EGP", num_items: qty, content_name: GAME };
      window.fbq("track", "InitiateCheckout", data);
      window.fbq("track", "Lead", data);
    }
    if (C.tiktokPixelId && window.ttq) {
      window.ttq.track("InitiateCheckout", { value: value, currency: "EGP", quantity: qty, content_name: GAME });
      window.ttq.track("Lead", { value: value, currency: "EGP" });
    }
  }

  /* =========================================================
     HOME (عن اللعبة)
     ========================================================= */
  function initHome() {
    // Marquee from config.boxItems (two identical groups for a seamless loop)
    var track = $("#marquee-track");
    if (track && Array.isArray(C.boxItems) && C.boxItems.length) {
      var group = C.boxItems.map(function (item) {
        return '<span class="marquee__item"><b>' + esc(item.title) + "</b><span>" + esc(item.text) + '</span></span><i class="marquee__sep"></i>';
      }).join("");
      track.innerHTML =
        '<div class="marquee__group">' + group + "</div>" +
        '<div class="marquee__group" aria-hidden="true">' + group + "</div>";
    } else if (track) {
      track.closest(".marquee").hidden = true;
    }

    // Split the reading paragraph into words for the scroll-scrubbed reveal
    var text = $("[data-split]");
    if (text) {
      var plain = text.textContent.trim().replace(/\s+/g, " ");
      var words = plain.split(" ");
      var step = 90 / Math.max(words.length, 1);
      text.setAttribute("aria-label", plain);
      text.innerHTML = words.map(function (w, i) {
        return '<span class="w" aria-hidden="true" style="--p:' + (i * step).toFixed(2) + '">' + esc(w) + "</span>";
      }).join(" ");
    }
  }

  /* =========================================================
     CARDS (الكروت)
     ========================================================= */
  function initCards() {
    var stage = $("#stage");
    var deck = $("#deck");
    var countEl = $("#count");
    var hintEl = $("#hint");
    var upsell = $("#upsell");
    var done = $("#done");
    var reshuffle = $("#reshuffle");
    var samples = Array.isArray(C.sampleCards) ? C.sampleCards.slice() : [];
    var total = samples.length;
    var pile = [];
    var drawn = 0;
    var current = null;
    var busy = false;
    var EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

    function shuffle() {
      pile = samples.slice();
      for (var i = pile.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = pile[i]; pile[i] = pile[j]; pile[j] = t;
      }
    }

    function updateMeta() {
      var left = total - drawn;
      countEl.textContent = "اتسحب " + drawn + " من " + total;
      hintEl.textContent = left ? "اسحب الكارت بإيدك يمين أو شمال، أو دوس على الكوتشينة" : "خلصت كروت التجربة";
      deck.disabled = !left;
      deck.setAttribute("aria-label", left ? "اسحب كارت، فاضل " + left : "مفيش كروت تانية");
    }

    function buildCard(card) {
      var fig = document.createElement("figure");
      fig.className = "pcard " + (card.character === "basyouni" ? "pcard--ice" : "pcard--fire");
      fig.innerHTML =
        '<div class="pcard__inner">' +
          '<div class="pcard__face pcard__front"><img src="' + IMG + esc(card.image) + '" alt="' + esc("الكارت " + card.number + ": " + card.text) + '" width="500" height="700" draggable="false"></div>' +
          '<div class="pcard__face pcard__back"><img src="' + IMG + 'card-back.jpg" alt="" width="500" height="700" draggable="false"></div>' +
        "</div>";
      return fig;
    }

    // Throw the current card off the table (dir: -1 left, 1 right)
    function discard(dir, fromX) {
      if (!current) return;
      var el = current;
      current = null;
      el.style.pointerEvents = "none";
      if (reduceMotion) { el.remove(); return; }
      var x = fromX || 0;
      var anim = el.animate([
        { transform: "translateX(" + x + "px) rotate(" + (x / 20) + "deg)", opacity: 1 },
        { transform: "translateX(" + (dir * 130) + "vw) rotate(" + (dir * 24) + "deg)", opacity: 0.4 }
      ], { duration: 420, easing: EASE, fill: "forwards" });
      anim.onfinish = function () { el.remove(); };
    }

    function draw(dir, fromX) {
      if (busy || drawn >= total) return;
      busy = true;
      if (!pile.length) shuffle();
      var card = pile.pop();
      discard(dir || -1, fromX);

      var slot = $(".stage__slot", stage);
      if (slot) slot.hidden = true;

      var el = buildCard(card);
      stage.appendChild(el);
      current = el;
      drawn += 1;
      updateMeta();
      bindSwipe(el);

      var finish = function () {
        busy = false;
        if (drawn >= 3 && drawn < total && upsell.hidden) { upsell.hidden = false; upsell.classList.add("enter"); }
        if (drawn >= total) { upsell.hidden = true; done.hidden = false; done.classList.add("enter"); }
      };

      if (reduceMotion) {
        el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "linear" }).onfinish = finish;
        return;
      }
      // Fly from the deck to the stage while flipping face up
      var d = deck.getBoundingClientRect();
      var s = stage.getBoundingClientRect();
      var dx = (d.left + d.width / 2) - (s.left + s.width / 2);
      var dy = (d.top + d.height / 2) - (s.top + s.height / 2);
      var scale = d.width / s.width;
      el.animate([
        { transform: "translate(" + dx + "px," + dy + "px) scale(" + scale + ") rotate(-8deg)" },
        { transform: "translate(0,0) scale(1) rotate(0deg)" }
      ], { duration: 700, easing: EASE });
      $(".pcard__inner", el).animate([
        { transform: "rotateY(-180deg)" },
        { transform: "rotateY(0deg)" }
      ], { duration: 700, easing: EASE }).onfinish = finish;
    }

    // Drag the face-up card; throw it (distance or velocity) to draw the next one
    function bindSwipe(el) {
      var startX = 0, x = 0, lastX = 0, lastT = 0, velocity = 0, dragging = false, id = null;
      el.addEventListener("pointerdown", function (e) {
        if (busy) return;
        dragging = true; id = e.pointerId; startX = e.clientX; x = 0;
        lastX = e.clientX; lastT = e.timeStamp; velocity = 0;
        el.setPointerCapture(id);
        el.style.transition = "none";
      });
      el.addEventListener("pointermove", function (e) {
        if (!dragging || e.pointerId !== id) return;
        x = e.clientX - startX;
        var dt = Math.max(e.timeStamp - lastT, 1);
        velocity = (e.clientX - lastX) / dt;
        lastX = e.clientX; lastT = e.timeStamp;
        el.style.transform = "translateX(" + x + "px) rotate(" + (x / 20) + "deg)";
      });
      function release(e) {
        if (!dragging || e.pointerId !== id) return;
        dragging = false;
        var thrown = Math.abs(x) > 90 || Math.abs(velocity) > 0.5;
        if (thrown && drawn < total) {
          el.style.transform = "";
          draw(x < 0 ? -1 : 1, x);
        } else if (Math.abs(x) < 6 && drawn < total) {
          el.style.transform = "";
          draw(-1, 0); // a tap on the card also draws the next one
        } else {
          el.style.transition = "transform 320ms " + EASE;
          el.style.transform = "";
        }
      }
      el.addEventListener("pointerup", release);
      el.addEventListener("pointercancel", release);
    }

    deck.addEventListener("click", function () { draw(-1, 0); });
    reshuffle.addEventListener("click", function () {
      discard(1, 0);
      drawn = 0; pile = []; busy = false;
      done.hidden = true; upsell.hidden = true;
      var slot = $(".stage__slot", stage);
      if (slot) slot.hidden = false;
      shuffle();
      updateMeta();
      deck.focus();
    });

    shuffle();
    updateMeta();
  }

  /* =========================================================
     FEEDBACK (آراء)
     ========================================================= */
  function initFeedback() {
    var list = $("#reviews");
    var empty = $("#empty");
    var reviews = Array.isArray(C.reviews) ? C.reviews.filter(function (r) { return r && (r.image || r.quote); }) : [];
    if (reviews.length) {
      list.innerHTML = reviews.map(function (r) {
        var html = '<figure class="review">';
        if (r.image) html += '<img src="' + IMG + esc(r.image) + '" alt="رسالة من عميل' + (r.name ? " (" + esc(r.name) + ")" : "") + '" width="540" height="960" loading="lazy" decoding="async">';
        if (r.quote) html += "<blockquote><p>" + esc(r.quote) + "</p></blockquote>";
        if (r.name) html += "<figcaption>" + esc(r.name) + "</figcaption>";
        return html + "</figure>";
      }).join("");
      list.hidden = false;
      empty.hidden = true;
    }
    var send = $("#send-feedback");
    var note = $("#feedback-notice");
    var url = waLink("أهلاً، لعبت " + GAME + " وعاوز أقول رأيي:");
    if (url) { send.href = url; send.target = "_blank"; send.rel = "noopener"; }
    else send.addEventListener("click", function (e) { e.preventDefault(); note.textContent = NO_NUMBER_MSG; note.hidden = false; });
  }

  /* =========================================================
     CONTACT (اطلب)
     ========================================================= */
  function initContact() {
    var faqList = $("#faq-list");
    if (faqList && Array.isArray(C.faq)) {
      faqList.innerHTML = C.faq.map(function (item) {
        return "<details><summary>" + esc(item.q) + "</summary><p>" + esc(fill(item.a)) + "</p></details>";
      }).join("");
    }

    var form = $("#order-form");
    var govSelect = $("#f-gov");
    var qtyOut = $("#f-qty");
    var notice = $("#form-notice");
    var submitBtn = $("#submit-btn");
    var qty = 1, QTY_MIN = 1, QTY_MAX = 20;

    GOVERNORATES.forEach(function (g) {
      var opt = document.createElement("option");
      opt.value = g; opt.textContent = g;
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

    function setError(key, on) {
      var err = $("#e-" + key);
      if (!err) return;
      err.hidden = !on;
      var field = err.closest(".field");
      field.classList.toggle("has-error", on);
      var input = field.querySelector("input, select, textarea");
      input.setAttribute("aria-invalid", on ? "true" : "false");
      if (on) input.setAttribute("aria-describedby", err.id); else input.removeAttribute("aria-describedby");
    }
    govSelect.addEventListener("change", function () { setError("gov", false); updateSummary(); });
    ["name", "phone", "address"].forEach(function (k) {
      form.elements[k].addEventListener("input", function () { setError(k, false); });
    });
    form.elements.phone.addEventListener("blur", function () {
      var v = form.elements.phone.value.trim();
      if (v) setError("phone", !normalizePhone(v));
    });

    function showNotice(msg) { notice.textContent = msg; notice.hidden = !msg; }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      showNotice("");
      var name = form.elements.name.value.trim();
      var phone = normalizePhone(form.elements.phone.value);
      var gov = govSelect.value;
      var address = form.elements.address.value.trim();
      var notes = form.elements.notes.value.trim();

      var bad = [];
      setError("name", !name); if (!name) bad.push(form.elements.name);
      setError("phone", !phone); if (!phone) bad.push(form.elements.phone);
      setError("gov", !gov); if (!gov) bad.push(govSelect);
      setError("address", !address); if (!address) bad.push(form.elements.address);
      if (bad.length) { bad[0].focus(); return; }

      var t = totals();
      var lines = [
        "*طلب جديد: " + GAME + "*",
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
      if (!url) { showNotice(NO_NUMBER_MSG); return; }

      submitBtn.setAttribute("aria-busy", "true");
      submitBtn.disabled = true;
      trackOrder(t.total, qty);
      // Not using the "noopener" feature string: it makes window.open return null,
      // which would trigger the fallback and open WhatsApp twice.
      var w = window.open(url, "_blank");
      if (w) { try { w.opener = null; } catch (err) { /* cross-origin, ignore */ } }
      else window.location.href = url;
      window.setTimeout(function () {
        submitBtn.removeAttribute("aria-busy");
        submitBtn.disabled = false;
      }, 2500);
    });

    var quick = $("#wa-quick");
    var quickUrl = waLink("أهلاً، عاوز أطلب لعبة " + GAME);
    if (quickUrl) { quick.href = quickUrl; quick.target = "_blank"; quick.rel = "noopener"; }
    else quick.addEventListener("click", function (e) { e.preventDefault(); showNotice(NO_NUMBER_MSG); });

    updateSummary();
  }

  if (page === "home") initHome();
  if (page === "cards") initCards();
  if (page === "feedback") initFeedback();
  if (page === "contact") initContact();
})();
