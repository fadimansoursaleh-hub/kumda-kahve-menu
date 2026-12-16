(function () {
  "use strict";
  var C = window.CAFE_CONFIG;

  var I18N = {
    en: {
      tagline: "Turkish coffee, brewed slowly on hot sand",
      reviews: "reviews", call: "Call", directions: "Directions",
      openNow: "Open now · until 00:30", closedNow: "Closed · opens 08:00",
      visit: "Visit us", hours: "Open daily", popular: "Popular",
      oldTown: "Old Town", seeMenu: "See menu", findUs: "Find us",
      findUsSub: "In the walled old town, a few steps from Selimiye Mosque",
      openMaps: "Open in Google Maps", readReviews: "Read reviews",
      priceNote: "Prices from the café's menu photos — may change; please confirm in café."
    },
    tr: {
      tagline: "Kızgın kumda, yavaş yavaş pişen Türk kahvesi",
      reviews: "yorum", call: "Ara", directions: "Yol Tarifi",
      openNow: "Şu an açık · 00:30'a kadar", closedNow: "Kapalı · 08:00'de açılır",
      visit: "Bizi ziyaret edin", hours: "Her gün açık", popular: "Popüler",
      oldTown: "Eski Şehir", seeMenu: "Menüyü gör", findUs: "Bizi bulun",
      findUsSub: "Sur içindeki eski şehirde, Selimiye Camii'ne birkaç adım",
      openMaps: "Google Maps'te aç", readReviews: "Yorumları oku",
      priceNote: "Fiyatlar kafenin menü fotoğraflarındandır — değişebilir; lütfen kafede teyit edin."
    },
    ar: {
      tagline: "قهوة تركية تُحضّر ببطء على رمل ساخن",
      reviews: "تقييم", call: "اتصال", directions: "الاتجاهات",
      openNow: "مفتوح الآن · حتى 00:30", closedNow: "مغلق · يفتح 08:00",
      visit: "زورونا", hours: "مفتوح يوميًا", popular: "الأكثر طلبًا",
      oldTown: "البلدة القديمة", seeMenu: "شوف المنيو", findUs: "موقعنا",
      findUsSub: "داخل أسوار البلدة القديمة، على بعد خطوات من جامع السليمية",
      openMaps: "افتح في خرائط قوقل", readReviews: "اقرأ التقييمات",
      priceNote: "الأسعار من صور منيو الكافيه — قد تتغير؛ يُرجى التأكد في الكافيه."
    }
  };

  function pickLang() {
    try {
      var saved = localStorage.getItem("kumda_lang");
      if (saved && I18N[saved]) return saved;
    } catch (e) {}
    var nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return I18N[nav] ? nav : "en";
  }
  var lang = pickLang();

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function isOpenNow(d) {
    // Open 08:00 -> 00:30 next day. Open if hour>=8, or before 00:30.
    var mins = d.getHours() * 60 + d.getMinutes();
    var openM = C.openHour * 60;
    var closeM = C.closeHour * 60 + C.closeMinute; // 30
    return mins >= openM || mins < closeM;
  }

  function render() {
    var t = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (t[k]) el.textContent = t[k];
    });
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.classList.toggle("active", b.dataset.lang === lang);
    });

    // Open status
    var open = isOpenNow(new Date());
    document.getElementById("openText").textContent = open ? t.openNow : t.closedNow;
    document.querySelector("#openPill .dot").className = "dot " + (open ? "open" : "closed");

    // Demo note
    var note = document.getElementById("demoNote");
    note.hidden = !C.priceNote;
    note.textContent = t.priceNote;

    // Chips
    document.getElementById("chips").innerHTML = C.categories.map(function (c) {
      return '<button type="button" class="chip" data-cat="' + c.id + '">' +
        c.icon + " " + esc(c[lang]) + "</button>";
    }).join("");

    // Menu sections
    document.getElementById("menu").innerHTML = C.categories.map(function (c) {
      var items = C.items.filter(function (i) { return i.cat === c.id; }).map(function (i) {
        var name = i[lang], desc = i["d" + lang] || "";
        var trName = lang !== "tr" ? '<div class="item-tr">' + esc(i.tr) + "</div>" : "";
        return '<article class="item"><div class="item-top"><div>' +
          '<div class="item-name">' + esc(name) + "</div>" + trName + "</div>" +
          '<div class="price">' + esc(i.price) + "</div></div>" +
          (desc ? '<p class="item-desc">' + esc(desc) + "</p>" : "") +
          (i.popular ? '<span class="badge">★ ' + esc(t.popular) + "</span>" : "") +
          "</article>";
      }).join("");
      return '<section class="cat" id="cat-' + c.id + '">' +
        '<h2 class="cat-title">' + c.icon + " " + esc(c[lang]) + "</h2>" +
        '<div class="items">' + items + "</div></section>";
    }).join("");

    // Chip click -> scroll
    document.querySelectorAll(".chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var el = document.getElementById("cat-" + chip.dataset.cat);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      });
    });
    spyChips();
  }

  var spyObserver = null;
  function spyChips() {
    if (spyObserver) spyObserver.disconnect();
    spyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var id = e.target.id.replace("cat-", "");
          document.querySelectorAll(".chip").forEach(function (ch) {
            var on = ch.dataset.cat === id;
            ch.classList.toggle("active", on);
            if (on) ch.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
          });
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    document.querySelectorAll(".cat").forEach(function (s) { spyObserver.observe(s); });
  }

  // Static links from config
  document.getElementById("ratingVal").textContent = C.rating;
  document.getElementById("reviewVal").textContent = C.reviewCount;
  document.getElementById("callBtn").href = "tel:" + C.phoneHref;
  document.getElementById("waBtn").href = "https://wa.me/" + C.whatsappNumber;
  var coords = C.lat + "," + C.lng;
  var dirUrl = "https://www.google.com/maps/dir/?api=1&destination=" + coords;
  var placeUrl = "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(C.mapsQuery + " " + coords);
  document.getElementById("dirBtn").href = dirUrl;
  document.getElementById("dirBtn2").href = dirUrl;
  document.getElementById("openMapsBtn").href = placeUrl;
  document.getElementById("reviewsBtn").href = placeUrl;
  document.getElementById("ratingPill").href = placeUrl;
  document.getElementById("mapsLink").href = placeUrl;
  document.getElementById("mapFrame").src =
    "https://www.google.com/maps?q=" + coords + "&z=17&output=embed";
  document.querySelector(".ratingVal2").textContent = C.rating;
  document.querySelector(".reviewVal2").textContent = C.reviewCount;
  document.getElementById("igLink").href = "https://instagram.com/" + C.instagram;
  document.getElementById("fbLink").href = "https://facebook.com/" + C.facebook;
  document.getElementById("addrLine").textContent = C.address;
  document.getElementById("phoneLine").textContent = C.phoneDisplay;

  // Language switch
  document.querySelectorAll(".lang-switch button").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.dataset.lang;
      try { localStorage.setItem("kumda_lang", lang); } catch (e) {}
      render();
    });
  });

  // Theme toggle
  var themeBtn = document.getElementById("themeBtn");
  function syncThemeIcon() {
    themeBtn.textContent = document.documentElement.dataset.theme === "dark" ? "☀️" : "🌙";
  }
  themeBtn.addEventListener("click", function () {
    var dark = document.documentElement.dataset.theme === "dark";
    if (dark) delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = "dark";
    try { localStorage.setItem("kumda_theme", dark ? "light" : "dark"); } catch (e) {}
    syncThemeIcon();
  });
  syncThemeIcon();

  render();
  setInterval(render, 60000); // keep open/closed status fresh
})();
