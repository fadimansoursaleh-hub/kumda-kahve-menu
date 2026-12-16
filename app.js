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
      priceNote: "Prices from the café's menu photos — may change; please confirm in café.",
      add: "Add", viewCart: "View cart", yourOrder: "Your order",
      emptyCart: "Your cart is empty — add something tasty from the menu ☕",
      total: "Total", name: "Your name", namePh: "e.g. Fadi",
      table: "Table number", tablePh: "e.g. 5",
      note: "Note (optional)", notePh: "Sugar / no sugar...",
      sendWhatsApp: "Send order via WhatsApp", copyOrder: "Copy order",
      copied: "Copied ✓", clearCart: "Clear cart",
      orderSent: "Order ready!", orderSentSub: "Send it in WhatsApp to complete your order.",
      required: "Please enter your name and table number.",
      waNote: "Your order is sent via WhatsApp to the café.",
      backTop: "Back to top", msgOrder: "New order"
    },
    tr: {
      tagline: "Kızgın kumda, yavaş yavaş pişen Türk kahvesi",
      reviews: "yorum", call: "Ara", directions: "Yol Tarifi",
      openNow: "Şu an açık · 00:30'a kadar", closedNow: "Kapalı · 08:00'de açılır",
      visit: "Bizi ziyaret edin", hours: "Her gün açık", popular: "Popüler",
      oldTown: "Eski Şehir", seeMenu: "Menüyü gör", findUs: "Bizi bulun",
      findUsSub: "Sur içindeki eski şehirde, Selimiye Camii'ne birkaç adım",
      openMaps: "Google Maps'te aç", readReviews: "Yorumları oku",
      priceNote: "Fiyatlar kafenin menü fotoğraflarındandır — değişebilir; lütfen kafede teyit edin.",
      add: "Ekle", viewCart: "Sepeti gör", yourOrder: "Siparişiniz",
      emptyCart: "Sepetiniz boş — menüden lezzetli bir şey ekleyin ☕",
      total: "Toplam", name: "Adınız", namePh: "örn. Fadi",
      table: "Masa numarası", tablePh: "örn. 5",
      note: "Not (isteğe bağlı)", notePh: "Şekerli / şekersiz...",
      sendWhatsApp: "Siparişi WhatsApp ile gönder", copyOrder: "Siparişi kopyala",
      copied: "Kopyalandı ✓", clearCart: "Sepeti temizle",
      orderSent: "Sipariş hazır!", orderSentSub: "Tamamlamak için WhatsApp'ta gönderin.",
      required: "Lütfen adınızı ve masa numaranızı girin.",
      waNote: "Siparişiniz kafeye WhatsApp üzerinden gönderilir.",
      backTop: "Yukarı çık", msgOrder: "Yeni sipariş"
    },
    ar: {
      tagline: "قهوة تركية تُحضّر ببطء على رمل ساخن",
      reviews: "تقييم", call: "اتصال", directions: "الاتجاهات",
      openNow: "مفتوح الآن · حتى 00:30", closedNow: "مغلق · يفتح 08:00",
      visit: "زورونا", hours: "مفتوح يوميًا", popular: "الأكثر طلبًا",
      oldTown: "البلدة القديمة", seeMenu: "شوف المنيو", findUs: "موقعنا",
      findUsSub: "داخل أسوار البلدة القديمة، على بعد خطوات من جامع السليمية",
      openMaps: "افتح في خرائط قوقل", readReviews: "اقرأ التقييمات",
      priceNote: "الأسعار من صور منيو الكافيه — قد تتغير؛ يُرجى التأكد في الكافيه.",
      add: "أضف", viewCart: "شوف السلة", yourOrder: "طلبك",
      emptyCart: "سلتك فارغة — أضف شيء لذيذ من المنيو ☕",
      total: "المجموع", name: "اسمك", namePh: "مثال: فادي",
      table: "رقم الطاولة", tablePh: "مثال: 5",
      note: "ملاحظة (اختياري)", notePh: "بسكر / بدون سكر...",
      sendWhatsApp: "أرسل الطلب عبر واتساب", copyOrder: "انسخ الطلب",
      copied: "تم النسخ ✓", clearCart: "امسح السلة",
      orderSent: "الطلب جاهز!", orderSentSub: "أرسله في واتساب لإتمام طلبك.",
      required: "اكتب اسمك ورقم طاولتك.",
      waNote: "يُرسل طلبك عبر واتساب إلى الكافيه.",
      backTop: "ارجع للأعلى", msgOrder: "طلب جديد"
    },
    el: {
      tagline: "Τουρκικός καφές, αργά ψημένος σε καυτή άμμο",
      reviews: "αξιολογήσεις", call: "Κλήση", directions: "Οδηγίες",
      openNow: "Ανοιχτά τώρα · έως 00:30", closedNow: "Κλειστά · ανοίγει 08:00",
      visit: "Επισκεφθείτε μας", hours: "Ανοιχτά καθημερινά", popular: "Δημοφιλές",
      oldTown: "Παλιά Πόλη", seeMenu: "Δείτε το μενού", findUs: "Βρείτε μας",
      findUsSub: "Μέσα στα τείχη της παλιάς πόλης, λίγα βήματα από το τέμενος Σελιμιγιέ",
      openMaps: "Άνοιγμα στους Χάρτες Google", readReviews: "Διαβάστε αξιολογήσεις",
      priceNote: "Οι τιμές είναι από φωτογραφίες του μενού του καφέ — μπορεί να αλλάξουν· επιβεβαιώστε στο καφέ.",
      add: "Προσθήκη", viewCart: "Δείτε το καλάθι", yourOrder: "Η παραγγελία σας",
      emptyCart: "Το καλάθι σας είναι άδειο — προσθέστε κάτι νόστιμο από το μενού ☕",
      total: "Σύνολο", name: "Το όνομά σας", namePh: "π.χ. Fadi",
      table: "Αριθμός τραπεζιού", tablePh: "π.χ. 5",
      note: "Σημείωση (προαιρετικά)", notePh: "Με ζάχαρη / χωρίς ζάχαρη...",
      sendWhatsApp: "Αποστολή παραγγελίας μέσω WhatsApp", copyOrder: "Αντιγραφή παραγγελίας",
      copied: "Αντιγράφηκε ✓", clearCart: "Άδειασμα καλαθιού",
      orderSent: "Η παραγγελία είναι έτοιμη!", orderSentSub: "Στείλτε την στο WhatsApp για ολοκλήρωση.",
      required: "Γράψτε το όνομά σας και τον αριθμό τραπεζιού.",
      waNote: "Η παραγγελία σας στέλνεται μέσω WhatsApp στο καφέ.",
      backTop: "Επιστροφή επάνω", msgOrder: "Νέα παραγγελία"
    },
    ru: {
      tagline: "Турецкий кофе, медленно сваренный на горячем песке",
      reviews: "отзывов", call: "Позвонить", directions: "Как добраться",
      openNow: "Открыто сейчас · до 00:30", closedNow: "Закрыто · открывается в 08:00",
      visit: "Заходите к нам", hours: "Открыто ежедневно", popular: "Популярное",
      oldTown: "Старый город", seeMenu: "Смотреть меню", findUs: "Мы здесь",
      findUsSub: "В старом городе за стенами, в нескольких шагах от мечети Селимие",
      openMaps: "Открыть в Google Картах", readReviews: "Читать отзывы",
      priceNote: "Цены взяты с фотографий меню кафе — могут меняться; уточняйте в кафе.",
      add: "Добавить", viewCart: "Посмотреть корзину", yourOrder: "Ваш заказ",
      emptyCart: "Корзина пуста — добавьте что-нибудь вкусное из меню ☕",
      total: "Итого", name: "Ваше имя", namePh: "напр. Fadi",
      table: "Номер столика", tablePh: "напр. 5",
      note: "Примечание (необязательно)", notePh: "С сахаром / без сахара...",
      sendWhatsApp: "Отправить заказ через WhatsApp", copyOrder: "Скопировать заказ",
      copied: "Скопировано ✓", clearCart: "Очистить корзину",
      orderSent: "Заказ готов!", orderSentSub: "Отправьте его в WhatsApp, чтобы завершить заказ.",
      required: "Укажите имя и номер столика.",
      waNote: "Ваш заказ отправляется в кафе через WhatsApp.",
      backTop: "Наверх", msgOrder: "Новый заказ"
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
  function t() { return I18N[lang]; }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // ---------- Cart ----------
  // cart: { itemIndex: qty }, persisted in localStorage.
  var cart = {};
  try {
    var raw = JSON.parse(localStorage.getItem("kumda_cart") || "{}");
    Object.keys(raw).forEach(function (k) {
      var i = parseInt(k, 10), q = parseInt(raw[k], 10);
      if (C.items[i] && q > 0) cart[i] = Math.min(q, 99);
    });
  } catch (e) { cart = {}; }

  function saveCart() {
    try { localStorage.setItem("kumda_cart", JSON.stringify(cart)); } catch (e) {}
  }
  function cartCount() {
    return Object.keys(cart).reduce(function (n, k) { return n + cart[k]; }, 0);
  }
  // Price strings: "€2.20" or "195 ₺". Totals kept separate per currency.
  function parsePrice(p) {
    var num = parseFloat(String(p).replace(/[^0-9.]/g, ""));
    return { amount: isNaN(num) ? 0 : num, cur: String(p).indexOf("₺") >= 0 ? "TRY" : "EUR" };
  }
  function fmt(amount, cur) {
    return cur === "TRY" ? Math.round(amount) + " ₺" : "€" + amount.toFixed(2);
  }
  function cartTotals() {
    var totals = { EUR: 0, TRY: 0 };
    Object.keys(cart).forEach(function (k) {
      var pp = parsePrice(C.items[k].price);
      totals[pp.cur] += pp.amount * cart[k];
    });
    return totals;
  }
  function totalsText(totals) {
    var parts = [];
    if (totals.EUR > 0) parts.push(fmt(totals.EUR, "EUR"));
    if (totals.TRY > 0) parts.push(fmt(totals.TRY, "TRY"));
    return parts.join(" + ");
  }
  function setQty(i, q) {
    if (q <= 0) delete cart[i]; else cart[i] = Math.min(q, 99);
    saveCart();
    renderMenuControls();
    renderCart();
  }

  function isOpenNow(d) {
    var mins = d.getHours() * 60 + d.getMinutes();
    var openM = C.openHour * 60;
    var closeM = C.closeHour * 60 + C.closeMinute;
    return mins >= openM || mins < closeM;
  }
  function renderOpen() {
    var open = isOpenNow(new Date());
    document.getElementById("openText").textContent = open ? t().openNow : t().closedNow;
    document.querySelector("#openPill .dot").className = "dot " + (open ? "open" : "closed");
  }

  function stepperHtml(i) {
    var q = cart[i] || 0;
    if (!q) return '<button type="button" class="add-btn" data-add="' + i + '">＋ ' + esc(t().add) + "</button>";
    return '<div class="stepper"><button type="button" data-dec="' + i + '" aria-label="-">−</button>' +
      '<span class="stepper-qty">' + q + "</span>" +
      '<button type="button" data-inc="' + i + '" aria-label="+">＋</button></div>';
  }
  function renderMenuControls() {
    document.querySelectorAll("[data-controls]").forEach(function (el) {
      el.innerHTML = stepperHtml(parseInt(el.dataset.controls, 10));
    });
  }

  function render() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (t()[k]) el.textContent = t()[k];
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-ph");
      if (t()[k]) el.placeholder = t()[k];
    });
    document.querySelectorAll(".lang-select").forEach(function (sel) { sel.value = lang; });
    document.getElementById("backTop").setAttribute("aria-label", t().backTop);
    renderOpen();

    var note = document.getElementById("demoNote");
    note.hidden = !C.priceNote;
    note.textContent = t().priceNote;

    document.getElementById("chips").innerHTML = C.categories.map(function (c) {
      return '<button type="button" class="chip" data-cat="' + c.id + '">' +
        c.icon + " " + esc(c[lang] || c.en) + "</button>";
    }).join("");

    document.getElementById("menu").innerHTML = C.categories.map(function (c) {
      var items = C.items.map(function (i, idx) { return { i: i, idx: idx }; })
        .filter(function (x) { return x.i.cat === c.id; }).map(function (x) {
          var i = x.i;
          var name = i[lang] || i.en, desc = i["d" + lang] || "";
          var trName = lang !== "tr" ? '<div class="item-tr">' + esc(i.tr) + "</div>" : "";
          return '<article class="item"><div class="item-top"><div>' +
            '<div class="item-name">' + esc(name) + "</div>" + trName + "</div>" +
            '<div class="price">' + esc(i.price) + "</div></div>" +
            (desc ? '<p class="item-desc">' + esc(desc) + "</p>" : "") +
            '<div class="item-foot">' +
            (i.popular ? '<span class="badge">★ ' + esc(t().popular) + "</span>" : "<span></span>") +
            '<div class="item-controls" data-controls="' + x.idx + '">' + stepperHtml(x.idx) + "</div>" +
            "</div></article>";
        }).join("");
      return '<section class="cat" id="cat-' + c.id + '">' +
        '<h2 class="cat-title">' + c.icon + " " + esc(c[lang] || c.en) + "</h2>" +
        '<div class="items">' + items + "</div></section>";
    }).join("");

    document.querySelectorAll(".chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var el = document.getElementById("cat-" + chip.dataset.cat);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      });
    });
    spyChips();
    renderCart();
  }

  // ---------- Cart drawer ----------
  var drawer = document.getElementById("cartDrawer");
  var backdrop = document.getElementById("drawerBackdrop");
  function openDrawer() {
    drawer.hidden = false; backdrop.hidden = false;
    document.body.classList.add("drawer-open");
    renderCart();
  }
  function closeDrawer() {
    drawer.hidden = true; backdrop.hidden = true;
    document.body.classList.remove("drawer-open");
  }
  function renderCart() {
    var count = cartCount(), totals = cartTotals();
    var fab = document.getElementById("cartFab");
    fab.hidden = count === 0;
    document.getElementById("cartFabCount").textContent = count;
    document.getElementById("cartFabTotal").textContent = totalsText(totals);
    document.body.classList.toggle("has-cart", count > 0);

    var keys = Object.keys(cart).map(Number).sort(function (a, b) { return a - b; });
    document.getElementById("cartEmpty").hidden = keys.length > 0;
    document.getElementById("orderForm").hidden = keys.length === 0;
    document.getElementById("cartList").innerHTML = keys.map(function (idx) {
      var i = C.items[idx], pp = parsePrice(i.price);
      return '<div class="cart-row"><div class="cart-row-main">' +
        '<div class="cart-row-name">' + esc(i[lang] || i.en) + "</div>" +
        '<div class="cart-row-unit">' + esc(i.price) + "</div></div>" +
        '<div class="stepper stepper-sm"><button type="button" data-dec="' + idx + '" aria-label="-">−</button>' +
        '<span class="stepper-qty">' + cart[idx] + "</span>" +
        '<button type="button" data-inc="' + idx + '" aria-label="+">＋</button></div>' +
        '<div class="cart-row-sum">' + fmt(pp.amount * cart[idx], pp.cur) + "</div>" +
        '<button type="button" class="cart-remove" data-remove="' + idx + '" aria-label="✕">✕</button></div>';
    }).join("");
    document.getElementById("cartTotals").innerHTML = keys.length ?
      '<div class="total-row"><span>' + esc(t().total) + "</span><b>" +
      esc(totalsText(totals)) + "</b></div>" : "";
  }

  document.addEventListener("click", function (e) {
    var add = e.target.closest("[data-add]"), inc = e.target.closest("[data-inc]"),
        dec = e.target.closest("[data-dec]"), rem = e.target.closest("[data-remove]");
    if (add) setQty(parseInt(add.dataset.add, 10), 1);
    else if (inc) { var i1 = parseInt(inc.dataset.inc, 10); setQty(i1, (cart[i1] || 0) + 1); }
    else if (dec) { var i2 = parseInt(dec.dataset.dec, 10); setQty(i2, (cart[i2] || 0) - 1); }
    else if (rem) setQty(parseInt(rem.dataset.remove, 10), 0);
  });

  document.getElementById("cartFab").addEventListener("click", openDrawer);
  document.getElementById("drawerClose").addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);

  function buildOrderMessage() {
    var name = document.getElementById("ordName").value.trim();
    var table = document.getElementById("ordTable").value.trim();
    var note = document.getElementById("ordNote").value.trim();
    var lines = ["🧾 " + C.name + " — " + t().msgOrder,
      "👤 " + t().name + ": " + name,
      "🪑 " + t().table + ": " + table, ""];
    Object.keys(cart).map(Number).sort(function (a, b) { return a - b; }).forEach(function (idx) {
      var i = C.items[idx], pp = parsePrice(i.price);
      lines.push(cart[idx] + " × " + (i[lang] || i.en) + " — " + fmt(pp.amount * cart[idx], pp.cur));
    });
    lines.push("", "💰 " + t().total + ": " + totalsText(cartTotals()));
    if (note) lines.push("📝 " + t().note + ": " + note);
    return lines.join("\n");
  }
  function validateOrder() {
    var ok = document.getElementById("ordName").value.trim() &&
             document.getElementById("ordTable").value.trim() && cartCount() > 0;
    var err = document.getElementById("formError");
    err.hidden = !!ok;
    err.textContent = t().required;
    return !!ok;
  }
  function showSent() {
    document.getElementById("orderSent").hidden = false;
    document.getElementById("orderSent").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  document.getElementById("orderForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validateOrder()) return;
    window.open("https://wa.me/" + C.whatsappNumber + "?text=" +
      encodeURIComponent(buildOrderMessage()), "_blank");
    showSent();
  });
  document.getElementById("copyOrderBtn").addEventListener("click", function () {
    if (!validateOrder()) return;
    var msg = buildOrderMessage(), btn = this;
    function done() {
      var span = btn.querySelector("span");
      span.textContent = t().copied;
      setTimeout(function () { span.textContent = t().copyOrder; }, 2000);
      showSent();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(msg).then(done, function () { fallbackCopy(msg); done(); });
    } else { fallbackCopy(msg); done(); }
  });
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }
  document.getElementById("clearCartBtn").addEventListener("click", function () {
    cart = {}; saveCart();
    document.getElementById("orderSent").hidden = true;
    renderMenuControls(); renderCart(); closeDrawer();
  });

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

  // Language selects (hero + topbar, synced)
  document.querySelectorAll(".lang-select").forEach(function (sel) {
    sel.addEventListener("change", function () {
      lang = sel.value;
      try { localStorage.setItem("kumda_lang", lang); } catch (e) {}
      render();
    });
  });

  // Theme toggles (hero + topbar, synced)
  function syncThemeIcons() {
    var dark = document.documentElement.dataset.theme === "dark";
    document.querySelectorAll(".theme-btn").forEach(function (b) {
      b.textContent = dark ? "☀️" : "🌙";
    });
  }
  document.querySelectorAll(".theme-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      var dark = document.documentElement.dataset.theme === "dark";
      if (dark) delete document.documentElement.dataset.theme;
      else document.documentElement.dataset.theme = "dark";
      try { localStorage.setItem("kumda_theme", dark ? "light" : "dark"); } catch (e) {}
      syncThemeIcons();
    });
  });
  syncThemeIcons();

  // Sticky topbar + back-to-top on scroll
  var topbar = document.getElementById("topbar");
  var backTop = document.getElementById("backTop");
  function onScroll() {
    var y = window.scrollY || 0;
    topbar.classList.toggle("show", y > 420);
    backTop.classList.toggle("show", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  function toTop() { window.scrollTo({ top: 0, behavior: "smooth" }); }
  backTop.addEventListener("click", toTop);
  document.getElementById("topbarBrand").addEventListener("click", toTop);

  render();
  setInterval(renderOpen, 60000);
})();
