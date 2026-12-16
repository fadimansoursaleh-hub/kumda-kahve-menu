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
      backTop: "Back to top", msgOrder: "New order",
      searchPh: "Search the menu…", clearSearch: "Clear search",
      noResults: "No items match your search.", soldOut: "Sold out",
      orderingClosed: "Ordering is temporarily closed — please order in the café."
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
      backTop: "Yukarı çık", msgOrder: "Yeni sipariş",
      searchPh: "Menüde ara…", clearSearch: "Aramayı temizle",
      noResults: "Aramanızla eşleşen ürün yok.", soldOut: "Tükendi",
      orderingClosed: "Sipariş geçici olarak kapalı — lütfen kafede sipariş verin."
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
      backTop: "ارجع للأعلى", msgOrder: "طلب جديد",
      searchPh: "ابحث في المنيو…", clearSearch: "امسح البحث",
      noResults: "ما فيه أصناف تطابق بحثك.", soldOut: "نفدت الكمية",
      orderingClosed: "الطلب مغلق مؤقتًا — اطلب من الكافيه مباشرة."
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
      backTop: "Επιστροφή επάνω", msgOrder: "Νέα παραγγελία",
      searchPh: "Αναζήτηση στο μενού…", clearSearch: "Καθαρισμός αναζήτησης",
      noResults: "Κανένα είδος δεν ταιριάζει με την αναζήτησή σας.", soldOut: "Εξαντλήθηκε",
      orderingClosed: "Οι παραγγελίες είναι προσωρινά κλειστές — παραγγείλτε στο καφέ."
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
      backTop: "Наверх", msgOrder: "Новый заказ",
      searchPh: "Поиск по меню…", clearSearch: "Очистить поиск",
      noResults: "Ничего не найдено по вашему запросу.", soldOut: "Закончилось",
      orderingClosed: "Заказы временно закрыты — закажите в кафе."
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

  // ---------- Owner overrides (localStorage, layered over config.js) ----------
  var overrides = { prices: {}, unavailable: {}, popular: {}, orderingOpen: true };
  try {
    var ov = JSON.parse(localStorage.getItem("kumda_owner_overrides") || "{}");
    if (ov && typeof ov === "object") {
      overrides.prices = ov.prices || {};
      overrides.unavailable = ov.unavailable || {};
      overrides.popular = ov.popular || {};
      overrides.orderingOpen = ov.orderingOpen !== false;
    }
  } catch (e) {}
  function saveOverrides() {
    try { localStorage.setItem("kumda_owner_overrides", JSON.stringify(overrides)); } catch (e) {}
  }
  function effPrice(idx) {
    return overrides.prices[idx] != null && String(overrides.prices[idx]).trim()
      ? String(overrides.prices[idx]).trim() : C.items[idx].price;
  }
  function effPopular(idx) {
    return overrides.popular[idx] != null ? !!overrides.popular[idx] : !!C.items[idx].popular;
  }
  function effUnavailable(idx) { return !!overrides.unavailable[idx]; }
  function orderingOpen() { return overrides.orderingOpen !== false; }

  // ---------- Cart ----------
  // cart: { itemIndex: qty }, persisted in localStorage.
  var cart = {};
  try {
    var raw = JSON.parse(localStorage.getItem("kumda_cart") || "{}");
    Object.keys(raw).forEach(function (k) {
      var i = parseInt(k, 10), q = parseInt(raw[k], 10);
      if (C.items[i] && q > 0 && !effUnavailable(i)) cart[i] = Math.min(q, 99);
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
      var pp = parsePrice(effPrice(k));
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
    if (q > 0 && effUnavailable(i)) q = 0;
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
    if (effUnavailable(i)) return '<span class="sold-out">' + esc(t().soldOut) + "</span>";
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


  // ---------- Search + menu rendering ----------
  var searchQuery = "";
  var popularOnly = false;
  function normText(x) {
    return String(x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/ı/g, "i").replace(/\s+/g, " ").trim();
  }
  function itemMatches(idx) {
    if (popularOnly && !effPopular(idx)) return false;
    var q = normText(searchQuery);
    if (!q) return true;
    var i = C.items[idx];
    var cat = C.categories.filter(function (c) { return c.id === i.cat; })[0] || {};
    var hay = [i.tr, i.en, i.ar, i.el, i.ru, i.dtr, i.den, i.dar, i.del, i.dru,
      cat.tr, cat.en, cat.ar, cat.el, cat.ru].map(normText).join(" | ");
    return q.split(" ").every(function (w) { return hay.indexOf(w) >= 0; });
  }
  function renderChips() {
    document.getElementById("chips").innerHTML =
      '<button type="button" class="chip chip-popular' + (popularOnly ? " active" : "") +
      '" data-popular="1">★ ' + esc(t().popular) + "</button>" +
      C.categories.map(function (c) {
        return '<button type="button" class="chip" data-cat="' + c.id + '">' +
          c.icon + " " + esc(c[lang] || c.en) + "</button>";
      }).join("");
    document.querySelectorAll(".chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        if (chip.dataset.popular) {
          popularOnly = !popularOnly;
          renderChips(); renderMenu();
          document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
          return;
        }
        searchQuery = ""; popularOnly = false;
        var inp = document.getElementById("menuSearch");
        if (inp) inp.value = "";
        document.getElementById("searchClear").hidden = true;
        renderChips(); renderMenu();
        var el = document.getElementById("cat-" + chip.dataset.cat);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      });
    });
  }
  function renderMenu() {
    var any = false;
    var html = C.categories.map(function (c) {
      var rows = C.items.map(function (i, idx) { return { i: i, idx: idx }; })
        .filter(function (x) { return x.i.cat === c.id && itemMatches(x.idx); });
      if (!rows.length) return "";
      any = true;
      var items = rows.map(function (x) {
        var i = x.i, un = effUnavailable(x.idx);
        var name = i[lang] || i.en, desc = i["d" + lang] || "";
        var trName = lang !== "tr" ? '<div class="item-tr">' + esc(i.tr) + "</div>" : "";
        return '<article class="item' + (un ? " item-unavailable" : "") + '"><div class="item-top"><div>' +
          '<div class="item-name">' + esc(name) + "</div>" + trName + "</div>" +
          '<div class="price">' + esc(effPrice(x.idx)) + "</div></div>" +
          (desc ? '<p class="item-desc">' + esc(desc) + "</p>" : "") +
          '<div class="item-foot">' +
          (effPopular(x.idx) ? '<span class="badge">★ ' + esc(t().popular) + "</span>" : "<span></span>") +
          '<div class="item-controls" data-controls="' + x.idx + '">' + stepperHtml(x.idx) + "</div>" +
          "</div></article>";
      }).join("");
      return '<section class="cat" id="cat-' + c.id + '">' +
        '<h2 class="cat-title">' + c.icon + " " + esc(c[lang] || c.en) + "</h2>" +
        '<div class="items">' + items + "</div></section>";
    }).join("");
    document.getElementById("menu").innerHTML = any ? html :
      '<div class="no-results">🔍<p>' + esc(t().noResults) + "</p></div>";
    spyChips();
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
    document.getElementById("searchClear").setAttribute("aria-label", t().clearSearch);
    document.getElementById("menuSearch").setAttribute("aria-label", t().searchPh);
    renderOpen();

    var note = document.getElementById("demoNote");
    note.hidden = !C.priceNote;
    note.textContent = t().priceNote;

    renderChips();
    renderMenu();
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
      var i = C.items[idx], pp = parsePrice(effPrice(idx));
      return '<div class="cart-row"><div class="cart-row-main">' +
        '<div class="cart-row-name">' + esc(i[lang] || i.en) + "</div>" +
        '<div class="cart-row-unit">' + esc(effPrice(idx)) + "</div></div>" +
        '<div class="stepper stepper-sm"><button type="button" data-dec="' + idx + '" aria-label="-">−</button>' +
        '<span class="stepper-qty">' + cart[idx] + "</span>" +
        '<button type="button" data-inc="' + idx + '" aria-label="+">＋</button></div>' +
        '<div class="cart-row-sum">' + fmt(pp.amount * cart[idx], pp.cur) + "</div>" +
        '<button type="button" class="cart-remove" data-remove="' + idx + '" aria-label="✕">✕</button></div>';
    }).join("");
    var oc = document.getElementById("orderingClosed");
    oc.hidden = orderingOpen();
    oc.textContent = "⏸️ " + t().orderingClosed;
    document.getElementById("sendOrderBtn").disabled = !orderingOpen();
    document.getElementById("copyOrderBtn").disabled = !orderingOpen();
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
      var i = C.items[idx], pp = parsePrice(effPrice(idx));
      lines.push(cart[idx] + " × " + (i[lang] || i.en) + " — " + fmt(pp.amount * cart[idx], pp.cur));
    });
    lines.push("", "💰 " + t().total + ": " + totalsText(cartTotals()));
    if (note) lines.push("📝 " + t().note + ": " + note);
    return lines.join("\n");
  }
  function validateOrder() {
    if (!orderingOpen()) {
      var e0 = document.getElementById("formError");
      e0.hidden = false; e0.textContent = t().orderingClosed;
      return false;
    }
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

  // Menu search
  var searchInput = document.getElementById("menuSearch");
  var searchClear = document.getElementById("searchClear");
  searchInput.addEventListener("input", function () {
    searchQuery = searchInput.value;
    searchClear.hidden = !searchQuery;
    renderMenu();
  });
  searchClear.addEventListener("click", function () {
    searchQuery = ""; searchInput.value = ""; searchClear.hidden = true;
    renderMenu(); searchInput.focus();
  });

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


  // ---------- Owner panel (hidden, password) ----------
  var OT = {
    en: { title: "Owner panel", pass: "Password", unlock: "Unlock", wrong: "Wrong password.",
      forgot: "Forgot password?", forgotMsg: "Password recovery is verified through Fadi — contact Fadi to reset it. There is no self-reset.",
      ordering: "Ordering open", save: "Save changes", saved: "Saved on this device ✓",
      send: "Send changes to Fadi", exportBtn: "Export config", reset: "Reset all overrides",
      lock: "Lock panel", price: "Price", available: "Available", popular: "Popular",
      search: "Search items…", copied: "Copied ✓",
      note: "Changes show on this phone right away. To publish them for all customers, send them to Fadi on WhatsApp with the green button below.",
      noChanges: "No changes vs config.js yet.", changes: "Owner changes — Kumda Kahve",
      intro: "Change prices or availability here — every change saves automatically on this phone.",
      steps: "1) Find the item  ·  2) Change it  ·  3) Send the changes to Fadi on WhatsApp",
      all: "All", pendingTitle: "Changes to send to Fadi", pendingCount: "{n} change(s) ready to send",
      noPending: "No changes yet. Edit a price or a switch and it will appear here.",
      sendWhats: "Send changes to Fadi on WhatsApp", copyChanges: "Copy changes",
      orderingOpenLabel: "Ordering is OPEN", orderingClosedLabel: "Ordering is CLOSED",
      soldOutLabel: "Sold out", clearSearch: "Clear search", noResults: "No item matches your search.",
      autoSaved: "Saved automatically on this device ✓", sentNote: "WhatsApp opened — press Send there. Fadi will publish the changes for all customers.",
      resetConfirm: "Remove all owner changes on this device?",
    },
    ar: { title: "لوحة المالك", pass: "كلمة السر", unlock: "افتح", wrong: "كلمة السر غلط.",
      forgot: "نسيت كلمة السر؟", forgotMsg: "استعادة كلمة السر تتم بالتحقق عند فادي — تواصل مع فادي لإعادة تعيينها. ما فيه إعادة تعيين ذاتية.",
      ordering: "الطلب مفتوح", save: "احفظ التغييرات", saved: "انحفظ على هذا الجهاز ✓",
      send: "أرسل التغييرات لفادي", exportBtn: "تصدير الإعدادات", reset: "امسح كل التعديلات",
      lock: "اقفل اللوحة", price: "السعر", available: "متوفر", popular: "الأكثر طلبًا",
      search: "ابحث عن صنف…", copied: "تم النسخ ✓",
      note: "التغييرات تظهر على هذا الجوال فورًا. عشان تننشر لكل الزبائن، أرسلها لفادي واتساب بالزر الأخضر تحت.",
      noChanges: "ما فيه تغييرات عن config.js بعد.", changes: "تغييرات المالك — Kumda Kahve",
      intro: "غيّر الأسعار أو التوفر من هنا — كل تغيير ينحفظ تلقائيًا على هذا الجوال.",
      steps: "١) ابحث عن الصنف  ·  ٢) عدّله  ·  ٣) أرسل التغييرات لفادي واتساب",
      all: "الكل", pendingTitle: "التغييرات الجاهزة للإرسال لفادي", pendingCount: "{n} تغيير جاهز للإرسال",
      noPending: "ما فيه تغييرات بعد. عدّل سعر أو مفتاح وبيظهر هنا.",
      sendWhats: "أرسل التغييرات لفادي واتساب", copyChanges: "انسخ التغييرات",
      orderingOpenLabel: "الطلب مفتوح", orderingClosedLabel: "الطلب مقفل",
      soldOutLabel: "نفدت الكمية", clearSearch: "امسح البحث", noResults: "ما فيه صنف يطابق بحثك.",
      autoSaved: "انحفظ تلقائيًا على هذا الجهاز ✓", sentNote: "انفتح واتساب — اضغط إرسال هناك. فادي بينشر التغييرات لكل الزبائن.",
      resetConfirm: "تمسح كل تعديلات المالك على هذا الجهاز؟",
    },
    tr: { title: "İşletme paneli", pass: "Şifre", unlock: "Aç", wrong: "Yanlış şifre.",
      forgot: "Şifrenizi mi unuttunuz?", forgotMsg: "Şifre kurtarma Fadi üzerinden doğrulanır — sıfırlamak için Fadi ile iletişime geçin.",
      ordering: "Sipariş açık", save: "Değişiklikleri kaydet", saved: "Bu cihazda kaydedildi ✓",
      send: "Değişiklikleri Fadi'ye gönder", exportBtn: "Yapılandırmayı dışa aktar", reset: "Tüm değişiklikleri sıfırla",
      lock: "Paneli kilitle", price: "Fiyat", available: "Mevcut", popular: "Popüler",
      search: "Ürün ara…", copied: "Kopyalandı ✓",
      note: "Değişiklikler bu telefonda hemen görünür. Tüm müşteriler için yayınlamak üzere aşağıdaki yeşil düğmeyle Fadi'ye WhatsApp ile gönderin.",
      noChanges: "Henüz değişiklik yok.", changes: "İşletme değişiklikleri — Kumda Kahve",
      intro: "Fiyatları veya durumu buradan değiştirin — her değişiklik bu telefonda otomatik kaydedilir.",
      steps: "1) Ürünü bulun  ·  2) Değiştirin  ·  3) Değişiklikleri WhatsApp ile Fadi'ye gönderin",
      all: "Tümü", pendingTitle: "Fadi'ye gönderilecek değişiklikler", pendingCount: "{n} değişiklik göndermeye hazır",
      noPending: "Henüz değişiklik yok. Bir fiyat veya düğme değiştirin, burada görünür.",
      sendWhats: "Değişiklikleri WhatsApp ile Fadi'ye gönder", copyChanges: "Değişiklikleri kopyala",
      orderingOpenLabel: "Sipariş AÇIK", orderingClosedLabel: "Sipariş KAPALI",
      soldOutLabel: "Tükendi", clearSearch: "Aramayı temizle", noResults: "Aramanızla eşleşen ürün yok.",
      autoSaved: "Bu cihazda otomatik kaydedildi ✓", sentNote: "WhatsApp açıldı — orada Gönder'e basın. Fadi değişiklikleri tüm müşteriler için yayınlayacak.",
      resetConfirm: "Bu cihazdaki tüm işletme değişiklikleri silinsin mi?",
    }
  };
  function ot() { return OT[lang] || OT.en; }
  var ownerPanel = document.getElementById("ownerPanel");
  var ownerBackdrop = document.getElementById("ownerBackdrop");
  var ownerBody = document.getElementById("ownerBody");
  function ownerUnlocked() {
    try { return sessionStorage.getItem("kumda_owner_unlocked") === "1"; } catch (e) { return false; }
  }
  function sha256Hex(text) {
    var data = new TextEncoder().encode(text);
    return crypto.subtle.digest("SHA-256", data).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) {
        return ("0" + b.toString(16)).slice(-2);
      }).join("");
    });
  }
  function openOwner() {
    ownerPanel.hidden = false; ownerBackdrop.hidden = false;
    document.body.classList.add("drawer-open");
    document.getElementById("ownerTitle").textContent = "🔐 " + ot().title;
    if (ownerUnlocked()) renderOwnerPanel(); else renderOwnerGate();
  }
  function closeOwner() {
    ownerPanel.hidden = true; ownerBackdrop.hidden = true;
    document.body.classList.remove("drawer-open");
  }
  document.getElementById("ownerClose").addEventListener("click", closeOwner);
  ownerBackdrop.addEventListener("click", closeOwner);

  function renderOwnerGate() {
    ownerBody.innerHTML =
      '<form id="ownerGateForm" class="order-form">' +
      "<label>" + esc(ot().pass) +
      '<input id="ownerPass" type="password" autocomplete="current-password"></label>' +
      '<p class="form-error" id="ownerError" hidden>' + esc(ot().wrong) + "</p>" +
      '<button type="submit" class="btn btn-primary btn-block">' + esc(ot().unlock) + "</button>" +
      '<button type="button" class="owner-forgot" id="ownerForgot">' + esc(ot().forgot) + "</button>" +
      '<p class="owner-note" id="ownerForgotMsg" hidden>' + esc(ot().forgotMsg) + "</p></form>";
    document.getElementById("ownerForgot").addEventListener("click", function () {
      document.getElementById("ownerForgotMsg").hidden = false;
    });
    document.getElementById("ownerGateForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var val = document.getElementById("ownerPass").value;
      sha256Hex(val).then(function (hash) {
        if (hash === C.ownerPasswordHash) {
          try { sessionStorage.setItem("kumda_owner_unlocked", "1"); } catch (err) {}
          renderOwnerPanel();
        } else {
          document.getElementById("ownerError").hidden = false;
        }
      }).catch(function () {
        document.getElementById("ownerError").hidden = false;
      });
    });
  }


  var ownerCat = "all";
  function diffChanges() {
    var lines = [];
    C.items.forEach(function (i, idx) {
      if (effPrice(idx) !== i.price)
        lines.push("• " + i.en + " (" + i.tr + "): " + i.price + " → " + effPrice(idx));
      if (effUnavailable(idx)) lines.push("• " + i.en + " (" + i.tr + "): " + ot().soldOutLabel);
      if (effPopular(idx) !== !!i.popular)
        lines.push("• " + i.en + " (" + i.tr + "): ★ " + ot().popular + " " + (effPopular(idx) ? "ON" : "OFF"));
    });
    if (!orderingOpen()) lines.push("• " + ot().orderingClosedLabel);
    return lines;
  }
  function changesText() {
    var lines = diffChanges();
    return "🧾 " + ot().changes + "\n" + (lines.length ? lines.join("\n") : ot().noChanges);
  }
  function exportText() {
    return "// Kumda Kahve owner overrides — apply permanently in config.js\n" +
      "// prices: set item price strings; unavailable/popular: item flags; orderingOpen below.\n" +
      "window.CAFE_OWNER_OVERRIDES = " + JSON.stringify(overrides, null, 2) + ";\n\n" +
      changesText() + "\n";
  }
  function ownerSwitch(cls, idx, checked, label) {
    return '<label class="owner-switch"><span class="owner-switch-label">' + esc(label) + "</span>" +
      '<input type="checkbox" class="' + cls + '" data-idx="' + idx + '"' + (checked ? " checked" : "") + ">" +
      '<span class="switch-ui" aria-hidden="true"></span></label>';
  }
  function updateOwnerPending() {
    var lines = diffChanges();
    var countEl = document.getElementById("ownerPendingCount");
    var listEl = document.getElementById("ownerPendingList");
    var sendBtn = document.getElementById("ownerSend");
    if (countEl) countEl.textContent = lines.length
      ? ot().pendingCount.replace("{n}", lines.length) : ot().noPending;
    if (listEl) listEl.innerHTML = lines.map(function (l) {
      return "<li>" + esc(l.replace(/^• /, "")) + "</li>";
    }).join("");
    if (sendBtn) sendBtn.disabled = !lines.length;
    var ordLabel = document.getElementById("ownerOrderingLabel");
    if (ordLabel) ordLabel.textContent = orderingOpen() ? ot().orderingOpenLabel : ot().orderingClosedLabel;
  }
  function ownerApply() {
    saveOverrides();
    Object.keys(cart).forEach(function (k) { if (effUnavailable(k)) delete cart[k]; });
    saveCart();
    render();
    updateOwnerPending();
    var saved = document.getElementById("ownerAutoSaved");
    if (saved) { saved.hidden = false; }
  }
  function ownerFilter() {
    var input = document.getElementById("ownerSearch");
    var q = normText(input ? input.value : "");
    var clear = document.getElementById("ownerSearchClear");
    if (clear) clear.hidden = !q;
    var anyVisible = false;
    document.querySelectorAll("[data-owner-row]").forEach(function (row) {
      var show = q ? row.dataset.search.indexOf(q) >= 0
        : (ownerCat === "all" || row.dataset.cat === ownerCat);
      row.hidden = !show;
      if (show) anyVisible = true;
    });
    document.querySelectorAll("[data-owner-cat-head]").forEach(function (head) {
      var cat = head.dataset.ownerCatHead;
      var any = false;
      document.querySelectorAll('[data-owner-row][data-cat="' + cat + '"]').forEach(function (row) {
        if (!row.hidden) any = true;
      });
      head.hidden = !any;
    });
    var none = document.getElementById("ownerNoResults");
    if (none) none.hidden = anyVisible;
  }

  function renderOwnerPanel(msg) {
    var chips = '<button type="button" class="owner-chip' + (ownerCat === "all" ? " active" : "") +
      '" data-owner-chip="all">' + esc(ot().all) + "</button>" +
      C.categories.map(function (c) {
        return '<button type="button" class="owner-chip' + (ownerCat === c.id ? " active" : "") +
          '" data-owner-chip="' + c.id + '">' + c.icon + " " + esc(c[lang] || c.en) + "</button>";
      }).join("");
    var groups = C.categories.map(function (c) {
      var rows = C.items.map(function (i, idx) { return { i: i, idx: idx }; })
        .filter(function (x) { return x.i.cat === c.id; })
        .map(function (x) {
          var i = x.i, idx = x.idx;
          var hay = [i.tr, i.en, i.ar, i.el, i.ru, i.dtr, i.den, i.dar, i.del, i.dru,
            c.tr, c.en, c.ar, c.el, c.ru].map(normText).join(" | ");
          var name = i[lang] || i.en;
          return '<div class="owner-row' + (effUnavailable(idx) ? " owner-row-off" : "") +
            '" data-owner-row="' + idx + '" data-cat="' + c.id + '" data-search="' + esc(hay) + '">' +
            '<div class="owner-row-name">' + esc(name) +
            '<span>' + esc(i.tr) + (lang !== "en" ? " · " + esc(i.en) : "") + "</span></div>" +
            '<label class="owner-price-label">' + esc(ot().price) +
            '<input class="owner-price" data-idx="' + idx + '" type="text" inputmode="decimal" value="' +
            esc(effPrice(idx)) + '"></label>' +
            '<div class="owner-switches">' +
            ownerSwitch("owner-avail", idx, !effUnavailable(idx), ot().available) +
            ownerSwitch("owner-pop", idx, effPopular(idx), "★ " + ot().popular) +
            "</div></div>";
        }).join("");
      return '<h3 class="owner-cat-head" data-owner-cat-head="' + c.id + '">' + c.icon + " " +
        esc(c[lang] || c.en) + "</h3>" + rows;
    }).join("");
    ownerBody.innerHTML =
      '<div class="owner-intro"><p class="owner-intro-big">' + esc(ot().intro) + "</p>" +
      '<p class="owner-steps">' + esc(ot().steps) + "</p>" +
      '<p class="owner-note">' + esc(ot().note) + "</p></div>" +
      (msg ? '<p class="owner-saved">' + esc(msg) + "</p>" : "") +
      '<p class="owner-saved" id="ownerAutoSaved" hidden>' + esc(ot().autoSaved) + "</p>" +
      '<label class="owner-ordering"><span id="ownerOrderingLabel">' +
      esc(orderingOpen() ? ot().orderingOpenLabel : ot().orderingClosedLabel) + "</span>" +
      '<input type="checkbox" id="ownerOrdering"' + (orderingOpen() ? " checked" : "") + ">" +
      '<span class="switch-ui switch-big" aria-hidden="true"></span></label>' +
      '<div class="owner-tools"><div class="search-wrap owner-search">' +
      '<span class="search-icon" aria-hidden="true">🔍</span>' +
      '<input id="ownerSearch" type="search" placeholder="' + esc(ot().search) + '">' +
      '<button type="button" id="ownerSearchClear" class="search-clear" hidden aria-label="' +
      esc(ot().clearSearch) + '">✕</button></div>' +
      '<div class="owner-chips">' + chips + "</div></div>" +
      '<div class="owner-list">' + groups +
      '<p class="owner-none" id="ownerNoResults" hidden>🔍 ' + esc(ot().noResults) + "</p></div>" +
      '<section class="owner-pending"><h3>' + esc(ot().pendingTitle) + "</h3>" +
      '<p id="ownerPendingCount"></p><ul id="ownerPendingList"></ul></section>' +
      '<div class="owner-actions">' +
      '<button type="button" class="btn btn-glass btn-glass-dark btn-block" id="ownerCopy">📋 ' + esc(ot().copyChanges) + "</button>" +
      '<button type="button" class="btn btn-glass btn-glass-dark btn-block" id="ownerExport">⬇️ ' + esc(ot().exportBtn) + "</button>" +
      '<button type="button" class="btn btn-glass btn-glass-dark btn-block" id="ownerReset">↩️ ' + esc(ot().reset) + "</button>" +
      '<button type="button" class="owner-forgot" id="ownerLock">🔒 ' + esc(ot().lock) + "</button></div>" +
      '<div class="owner-sendbar"><button type="button" class="btn btn-wa btn-block owner-send-btn" id="ownerSend">💬 ' +
      esc(ot().sendWhats) + "</button></div>";

    document.getElementById("ownerSearch").addEventListener("input", ownerFilter);
    document.getElementById("ownerSearchClear").addEventListener("click", function () {
      document.getElementById("ownerSearch").value = "";
      ownerFilter();
      document.getElementById("ownerSearch").focus();
    });
    document.querySelectorAll("[data-owner-chip]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        ownerCat = chip.dataset.ownerChip;
        document.querySelectorAll("[data-owner-chip]").forEach(function (ch) {
          ch.classList.toggle("active", ch === chip);
        });
        ownerFilter();
      });
    });
    document.getElementById("ownerOrdering").addEventListener("change", function () {
      overrides.orderingOpen = this.checked;
      ownerApply();
    });
    document.querySelectorAll(".owner-price").forEach(function (inp) {
      inp.addEventListener("input", function () {
        var idx = inp.dataset.idx, v = inp.value.trim();
        if (v && v !== C.items[idx].price) overrides.prices[idx] = v;
        else delete overrides.prices[idx];
        ownerApply();
      });
      inp.addEventListener("blur", function () {
        if (!inp.value.trim()) inp.value = effPrice(inp.dataset.idx);
      });
    });
    document.querySelectorAll(".owner-avail").forEach(function (inp) {
      inp.addEventListener("change", function () {
        var idx = inp.dataset.idx;
        if (inp.checked) delete overrides.unavailable[idx];
        else overrides.unavailable[idx] = true;
        var row = document.querySelector('[data-owner-row="' + idx + '"]');
        if (row) row.classList.toggle("owner-row-off", !inp.checked);
        ownerApply();
      });
    });
    document.querySelectorAll(".owner-pop").forEach(function (inp) {
      inp.addEventListener("change", function () {
        var idx = inp.dataset.idx;
        if (inp.checked === !!C.items[idx].popular) delete overrides.popular[idx];
        else overrides.popular[idx] = inp.checked;
        ownerApply();
      });
    });
    function sendChanges() {
      var text = changesText();
      var num = String(C.fadiWhatsApp || "").replace(/\D/g, "");
      if (num) {
        window.open("https://wa.me/" + num + "?text=" + encodeURIComponent(text), "_blank");
        renderOwnerPanel(ot().sentNote);
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { renderOwnerPanel(ot().copied); });
      } else { fallbackCopy(text); renderOwnerPanel(ot().copied); }
    }
    document.getElementById("ownerSend").addEventListener("click", sendChanges);
    document.getElementById("ownerCopy").addEventListener("click", function () {
      var text = changesText();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { renderOwnerPanel(ot().copied); });
      } else { fallbackCopy(text); renderOwnerPanel(ot().copied); }
    });
    document.getElementById("ownerExport").addEventListener("click", function () {
      var text = exportText();
      if (navigator.clipboard && navigator.clipboard.writeText)
        navigator.clipboard.writeText(text).catch(function () {});
      try {
        var blob = new Blob([text], { type: "text/plain;charset=utf-8" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "kumda-owner-overrides.txt";
        document.body.appendChild(a); a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
      } catch (e) {}
      renderOwnerPanel(ot().copied);
    });
    document.getElementById("ownerReset").addEventListener("click", function () {
      if (!window.confirm(ot().resetConfirm)) return;
      overrides = { prices: {}, unavailable: {}, popular: {}, orderingOpen: true };
      saveOverrides(); render(); renderOwnerPanel(ot().saved);
    });
    document.getElementById("ownerLock").addEventListener("click", function () {
      try { sessionStorage.removeItem("kumda_owner_unlocked"); } catch (e) {}
      renderOwnerGate();
    });
    ownerFilter();
    updateOwnerPending();
  }

  // Hidden entry: 5 taps or long-press on footer logo / tiny dot, or ?owner
  (function () {
    var taps = 0, tapTimer = null, pressTimer = null;
    function tapped() {
      taps++;
      clearTimeout(tapTimer);
      tapTimer = setTimeout(function () { taps = 0; }, 2000);
      if (taps >= 5) { taps = 0; openOwner(); }
    }
    ["ownerTrigger", "ownerDot"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("click", tapped);
      el.addEventListener("pointerdown", function () {
        pressTimer = setTimeout(openOwner, 800);
      });
      ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) {
        el.addEventListener(ev, function () { clearTimeout(pressTimer); });
      });
    });
    try {
      if (new URLSearchParams(location.search).has("owner")) openOwner();
    } catch (e) {}
  })();


  render();
  setInterval(renderOpen, 60000);
})();
