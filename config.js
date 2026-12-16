// ============================================================
//  KUMDA KAHVE CAFE — EASY EDIT CONFIG
//  Change anything here in one line. No other file needs editing.
//  Menu + prices transcribed from the café's menu photos
//  (2026-12-16). Mixed € / ₺ prices are as printed on the menu.
//  To change a price, edit the price string on that item's line.
// ============================================================
window.CAFE_CONFIG = {
  name: "Kumda Kahve Cafe",
  priceNote: true,              // small "prices may change" note under hero
  phoneDisplay: "+90 548 837 83 87",
  phoneHref: "+905488378387",
  whatsappNumber: "905488378387", // digits only, country code first
  instagram: "kumda.kahve.kafe",
  facebook: "kumda.kahve.cafe",
  address: "M. Asım Efendi Sk, Lefkoşa 99010",
  lat: 35.177021,               // Google Maps coordinates
  lng: 33.363589,
  mapsQuery: "Kumda Kahve Cafe Nicosia", // place name for Maps search/reviews
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=35.177021,33.363589",
  rating: "4.7",
  reviewCount: "818",
  openHour: 8,                  // opens 08:00
  closeHour: 0,                 // closes 00:30 (after midnight)
  closeMinute: 30,
  // Owner panel (hidden): SHA-256 hash only, never the password itself.
  // Default demo password is documented in README — Fadi must change it.
  ownerPasswordHash: "db890f779b65991bb797ca740b931471aca19a8f6fa0fff8fa49425574c1e99b",
  fadiWhatsApp: "905338746533", // Fadi WhatsApp (+90 533 874 65 33) — owner changes are sent here

  // ---- MENU -------------------------------------------------
  categories: [

    { id: "sand", icon: "☕", tr: "Kumda Türk Kahvesi", en: "Turkish Coffee on Sand", ar: "قهوة تركية على الرمل", el: "Τουρκικός καφές στην άμμο", ru: "Турецкий кофе на песке" },
    { id: "flavored", icon: "✨", tr: "Aromalı Türk Kahvesi", en: "Flavored Turkish Coffee", ar: "قهوة تركية منكّهة", el: "Αρωματικός τουρκικός καφές", ru: "Ароматизированный турецкий кофе" },
    { id: "hot", icon: "🔥", tr: "Sıcak Kahveler", en: "Hot Coffee", ar: "قهوة ساخنة", el: "Ζεστός καφές", ru: "Горячий кофе" },
    { id: "iced", icon: "🧊", tr: "Iced Kahveler", en: "Iced Coffee", ar: "قهوة مثلجة", el: "Παγωμένος καφές", ru: "Айс-кофе" },
    { id: "frozen", icon: "🍧", tr: "Frozen", en: "Frozen", ar: "فروزن", el: "Φρόζεν", ru: "Фроузен" },
    { id: "milkshakes", icon: "🥤", tr: "Milkshake", en: "Milkshakes", ar: "ميلك شيك", el: "Μιλκσέικ", ru: "Молочные коктейли" },
    { id: "lemonades", icon: "🍋", tr: "Ev Yapımı Limonatalar", en: "Homemade Lemonades", ar: "ليموناضة منزلية", el: "Σπιτικές λεμονάδες", ru: "Домашние лимонады" },
    { id: "soft", icon: "🥫", tr: "Meşrubatlar", en: "Soft Drinks", ar: "مشروبات غازية", el: "Αναψυκτικά", ru: "Безалкогольные напитки" },
  ],

  items: [

    // sand
    { cat: "sand", price: "€2.20", tr: "Az Kavrulmuş Kumda Kahve", en: "Single Roasted", ar: "تحميص خفيف", el: "Ελαφρύ καβούρδισμα", ru: "Слабая обжарка" },
    { cat: "sand", price: "€2.20", popular: true, tr: "Orta Kavrulmuş Kumda Kahve", en: "Medium Roasted", ar: "تحميص متوسط", el: "Μέτριο καβούρδισμα", ru: "Средняя обжарка" },
    { cat: "sand", price: "€2.20", tr: "Çift Kavrulmuş Kumda Kahve", en: "Double Roasted", ar: "تحميص مزدوج", el: "Διπλό καβούρδισμα", ru: "Двойная обжарка" },
    { cat: "sand", price: "€2.20", tr: "Ekstra Kavrulmuş Kumda Kahve", en: "Extra Roasted", ar: "تحميص إضافي", el: "Έξτρα καβούρδισμα", ru: "Экстра-обжарка" },
    { cat: "sand", price: "€2.20", popular: true, tr: "Özel Kavrulmuş Kumda Kahve", en: "Special Roasted", ar: "تحميص خاص", el: "Ειδικό καβούρδισμα", ru: "Особая обжарка" },
    { cat: "sand", price: "€2.20", tr: "Süvari Kahvesi", en: "Suvari Coffee", ar: "قهوة سوفاري", el: "Καφές Σουβαρί", ru: "Кофе Сувари" },

    // flavored
    { cat: "flavored", price: "€1.90", popular: true, tr: "Kakuleli Türk Kahvesi", en: "Kakule Turkish Coffee", ar: "قهوة تركية بالهيل", el: "Τουρκικός καφές με κάρδαμο", ru: "Турецкий кофе с кардамоном" },
    { cat: "flavored", price: "€1.90", tr: "Menengiç Türk Kahvesi", en: "Menengic Turkish Coffee", ar: "قهوة تركية مننغيتش", el: "Τουρκικός καφές με μενενγκίτς", ru: "Турецкий кофе с менентичем" },
    { cat: "flavored", price: "€1.90", popular: true, tr: "Osmanlı Dibek Kahvesi", en: "Ottoman Dibek Turkish Coffee", ar: "قهوة عثمانية ديبك", el: "Οθωμανικός καφές Dibek", ru: "Османский кофе дибек" },
    { cat: "flavored", price: "€1.90", tr: "Damla Sakızlı Türk Kahvesi", en: "Mastic Gum Turkish Coffee", ar: "قهوة تركية بالمستكة", el: "Τουρκικός καφές με μαστίχα", ru: "Турецкий кофе с мастикой" },
    { cat: "flavored", price: "€1.90", tr: "Sütlü Türk Kahvesi", en: "Turkish Coffee with Milk", ar: "قهوة تركية بالحليب", el: "Τουρκικός καφές με γάλα", ru: "Турецкий кофе с молоком" },
    { cat: "flavored", price: "€1.90", tr: "Çikolatalı Türk Kahvesi", en: "Turkish Coffee with Chocolate", ar: "قهوة تركية بالشوكولاتة", el: "Τουρκικός καφές με σοκολάτα", ru: "Турецкий кофе с шоколадом" },
    { cat: "flavored", price: "€1.90", tr: "Hindistan Cevizli Türk Kahvesi", en: "Turkish Coffee with Coconut", ar: "قهوة تركية بجوز الهند", el: "Τουρκικός καφές με καρύδα", ru: "Турецкий кофе с кокосом" },
    { cat: "flavored", price: "€1.90", tr: "Fındıklı Türk Kahvesi", en: "Turkish Coffee with Hazelnut", ar: "قهوة تركية بالبندق", el: "Τουρκικός καφές με φουντούκι", ru: "Турецкий кофе с фундуком" },
    { cat: "flavored", price: "€1.90", tr: "Karamelli Türk Kahvesi", en: "Turkish Coffee with Caramel", ar: "قهوة تركية بالكراميل", el: "Τουρκικός καφές με καραμέλα", ru: "Турецкий кофе с карамелью" },
    { cat: "flavored", price: "€1.90", tr: "Fındık & Çikolatalı Türk Kahvesi", en: "Hazelnut & Chocolate Turkish Coffee", ar: "قهوة تركية بالبندق والشوكولاتة", el: "Τουρκικός καφές με φουντούκι & σοκολάτα", ru: "Турецкий кофе с фундуком и шоколадом" },
    { cat: "flavored", price: "€1.90", tr: "Fındık & Karamelli Türk Kahvesi", en: "Hazelnut & Caramel Turkish Coffee", ar: "قهوة تركية بالبندق والكراميل", el: "Τουρκικός καφές με φουντούκι & καραμέλα", ru: "Турецкий кофе с фундуком и карамелью" },
    { cat: "flavored", price: "€1.90", tr: "Karamel & Vanilyalı Türk Kahvesi", en: "Caramel & Vanilla Turkish Coffee", ar: "قهوة تركية بالكراميل والفانيليا", el: "Τουρκικός καφές με καραμέλα & βανίλια", ru: "Турецкий кофе с карамелью и ванилью" },
    { cat: "flavored", price: "€1.90", tr: "Karamel & Çikolatalı Türk Kahvesi", en: "Caramel & Chocolate Turkish Coffee", ar: "قهوة تركية بالكراميل والشوكولاتة", el: "Τουρκικός καφές με καραμέλα & σοκολάτα", ru: "Турецкий кофе с карамелью и шоколадом" },
    { cat: "flavored", price: "€1.90", tr: "Hindistan Cevizi & Çikolatalı Türk Kahvesi", en: "Coconut & Chocolate Turkish Coffee", ar: "قهوة تركية بجوز الهند والشوكولاتة", el: "Τουρκικός καφές με καρύδα & σοκολάτα", ru: "Турецкий кофе с кокосом и шоколадом" },
    { cat: "flavored", price: "€1.90", tr: "Hindistan Cevizi & Vanilyalı Türk Kahvesi", en: "Coconut & Vanilla Turkish Coffee", ar: "قهوة تركية بجوز الهند والفانيليا", el: "Τουρκικός καφές με καρύδα & βανίλια", ru: "Турецкий кофе с кокосом и ванилью" },
    { cat: "flavored", price: "€1.90", tr: "Hindistan Cevizi & Karamelli Türk Kahvesi", en: "Coconut & Caramel Turkish Coffee", ar: "قهوة تركية بجوز الهند والكراميل", el: "Τουρκικός καφές με καρύδα & καραμέλα", ru: "Турецкий кофе с кокосом и карамелью" },
    { cat: "flavored", price: "€3.50", tr: "Duble Türk Kahvesi", en: "Double Turkish Coffee", ar: "قهوة تركية دبل", el: "Διπλός τουρκικός καφές", ru: "Двойной турецкий кофе" },

    // hot
    { cat: "hot", price: "€2.40", tr: "Espresso", en: "Espresso", ar: "إسبريسو", el: "Εσπρέσο", ru: "Эспрессо" },
    { cat: "hot", price: "€2.50", tr: "Americano", en: "Americano", ar: "أمريكانو", el: "Αμερικάνο", ru: "Американо" },
    { cat: "hot", price: "€2.70", tr: "Naneli Americano", en: "Americano & Mint", ar: "أمريكانو بالنعناع", el: "Αμερικάνο με μέντα", ru: "Американо с мятой" },
    { cat: "hot", price: "€2.50", tr: "Filtre Kahve", en: "Filter Coffee", ar: "قهوة مفلترة", el: "Καφές φίλτρου", ru: "Фильтр-кофе" },
    { cat: "hot", price: "€2.60", tr: "Macchiato Latte", en: "Macchiato Latte", ar: "ماكياتو لاتيه", el: "Μακιάτο λάτε", ru: "Макиато латте" },
    { cat: "hot", price: "€2.80", tr: "Aromalı Macchiato", en: "Macchiato Flavored", ar: "ماكياتو منكّه", el: "Αρωματικό μακιάτο", ru: "Ароматизированный макиато", dtr: "Karamel, vanilya, çikolata, fındık, beyaz çikolata", den: "Caramel, vanilla, chocolate, hazelnut, white chocolate", dar: "كراميل، فانيليا، شوكولاتة، بندق، شوكولاتة بيضاء", del: "Καραμέλα, βανίλια, σοκολάτα, φουντούκι, λευκή σοκολάτα", dru: "Карамель, ваниль, шоколад, фундук, белый шоколад" },
    { cat: "hot", price: "€2.80", tr: "Mocha", en: "Mocha", ar: "موكا", el: "Μόκα", ru: "Мока" },
    { cat: "hot", price: "€2.80", tr: "Beyaz Çikolatalı Mocha", en: "Mocha White Chocolate", ar: "موكا بالشوكولاتة البيضاء", el: "Μόκα με λευκή σοκολάτα", ru: "Мока с белым шоколадом" },
    { cat: "hot", price: "€2.60", tr: "Latte", en: "Latte", ar: "لاتيه", el: "Λάτε", ru: "Латте" },
    { cat: "hot", price: "€2.80", tr: "Aromalı Latte", en: "Latte Flavored", ar: "لاتيه منكّه", el: "Αρωματικό λάτε", ru: "Ароматизированный латте", dtr: "Karamel, vanilya, çikolata, fındık, beyaz çikolata", den: "Caramel, vanilla, chocolate, hazelnut, white chocolate", dar: "كراميل، فانيليا، شوكولاتة، بندق، شوكولاتة بيضاء", del: "Καραμέλα, βανίλια, σοκολάτα, φουντούκι, λευκή σοκολάτα", dru: "Карамель, ваниль, шоколад, фундук, белый шоколад" },
    { cat: "hot", price: "€2.50", tr: "Nescafe", en: "Nescafe", ar: "نسكافيه", el: "Νεσκαφέ", ru: "Нескафе" },
    { cat: "hot", price: "€2.60", tr: "Sütlü Nescafe", en: "Nescafe with Milk", ar: "نسكافيه بالحليب", el: "Νεσκαφέ με γάλα", ru: "Нескафе с молоком" },
    { cat: "hot", price: "€2.60", tr: "Salep", en: "Sahlep", ar: "سحلب", el: "Σαλέπι", ru: "Салеп" },
    { cat: "hot", price: "€2.80", tr: "Aromalı Salep", en: "Sahlep Flavored", ar: "سحلب منكّه", el: "Αρωματικό σαλέπι", ru: "Ароматизированный салеп", dtr: "Çikolata, muz, çilek", den: "Chocolate, banana, strawberry", dar: "شوكولاتة، موز، فراولة", del: "Σοκολάτα, μπανάνα, φράουλα", dru: "Шоколад, банан, клубника" },
    { cat: "hot", price: "€2.60", tr: "Sıcak Çikolata", en: "Hot Chocolate", ar: "شوكولاتة ساخنة", el: "Ζεστή σοκολάτα", ru: "Горячий шоколад" },
    { cat: "hot", price: "€2.80", tr: "Aromalı Sıcak Çikolata", en: "Hot Chocolate Flavored", ar: "شوكولاتة ساخنة منكّهة", el: "Αρωματική ζεστή σοκολάτα", ru: "Ароматизированный горячий шоколад", dtr: "Karamel, vanilya, çikolata", den: "Caramel, vanilla, chocolate", dar: "كراميل، فانيليا، شوكولاتة", del: "Καραμέλα, βανίλια, σοκολάτα", dru: "Карамель, ваниль, шоколад" },

    // iced
    { cat: "iced", price: "175 ₺", tr: "Iced Americano", en: "Iced Americano", ar: "آيس أمريكانو", el: "Παγωμένο αμερικάνο", ru: "Айс-американо" },
    { cat: "iced", price: "200 ₺", tr: "Iced Cappuccino", en: "Iced Cappuccino", ar: "آيس كابتشينو", el: "Παγωμένο καπουτσίνο", ru: "Айс-капучино" },
    { cat: "iced", price: "200 ₺", popular: true, tr: "Iced Latte", en: "Iced Latte", ar: "آيس لاتيه", el: "Παγωμένο λάτε", ru: "Айс-латте" },
    { cat: "iced", price: "215 ₺", tr: "Aromalı Iced Latte", en: "Iced Latte Flavored", ar: "آيس لاتيه منكّه", el: "Αρωματικό παγωμένο λάτε", ru: "Ароматизированный айс-латте", dtr: "Karamel, fındık, vanilya, çikolata", den: "Caramel, hazelnut, vanilla, chocolate", dar: "كراميل، بندق، فانيليا، شوكولاتة", del: "Καραμέλα, φουντούκι, βανίλια, σοκολάτα", dru: "Карамель, фундук, ваниль, шоколад" },
    { cat: "iced", price: "215 ₺", tr: "Iced Mocha", en: "Iced Mocha", ar: "آيس موكا", el: "Παγωμένη μόκα", ru: "Айс-мока" },
    { cat: "iced", price: "200 ₺", tr: "Iced Macchiato", en: "Iced Macchiato", ar: "آيس ماكياتو", el: "Παγωμένο μακιάτο", ru: "Айс-макиато" },
    { cat: "iced", price: "215 ₺", tr: "Aromalı Iced Macchiato", en: "Iced Macchiato Flavored", ar: "آيس ماكياتو منكّه", el: "Αρωματικό παγωμένο μακιάτο", ru: "Ароматизированный айс-макиато", dtr: "Karamel, fındık, vanilya, çikolata", den: "Caramel, hazelnut, vanilla, chocolate", dar: "كراميل، بندق، فانيليا، شوكولاتة", del: "Καραμέλα, φουντούκι, βανίλια, σοκολάτα", dru: "Карамель, фундук, ваниль, шоколад" },
    { cat: "iced", price: "215 ₺", tr: "Beyaz Çikolatalı Iced Mocha", en: "Iced Mocha White Chocolate", ar: "آيس موكا بالشوكولاتة البيضاء", el: "Παγωμένη μόκα με λευκή σοκολάτα", ru: "Айс-мока с белым шоколадом" },
    { cat: "iced", price: "200 ₺", tr: "Frappe", en: "Frappe", ar: "فرابيه", el: "Φραπέ", ru: "Фраппе" },
    { cat: "iced", price: "215 ₺", tr: "Aromalı Frappe", en: "Frappe Flavored", ar: "فرابيه منكّه", el: "Αρωματικό φραπέ", ru: "Ароматизированный фраппе", dtr: "Karamel, fındık, vanilya, çikolata", den: "Caramel, hazelnut, vanilla, chocolate", dar: "كراميل، بندق، فانيليا، شوكولاتة", del: "Καραμέλα, φουντούκι, βανίλια, σοκολάτα", dru: "Карамель, фундук, ваниль, шоколад" },
    { cat: "iced", price: "200 ₺", tr: "Iced Çikolata", en: "Iced Chocolate", ar: "شوكولاتة مثلجة", el: "Παγωμένη σοκολάτα", ru: "Айс-шоколад" },
    { cat: "iced", price: "215 ₺", tr: "Aromalı Iced Çikolata", en: "Iced Chocolate Flavored", ar: "شوكولاتة مثلجة منكّهة", el: "Αρωματική παγωμένη σοκολάτα", ru: "Ароматизированный айс-шоколад", dtr: "Karamel, fındık, vanilya", den: "Caramel, hazelnut, vanilla", dar: "كراميل، بندق، فانيليا", del: "Καραμέλα, φουντούκι, βανίλια", dru: "Карамель, фундук, ваниль" },

    // frozen
    { cat: "frozen", price: "195 ₺", tr: "Karadut Frozen", en: "Black Mulberry Frozen", ar: "فروزن التوت الأسود", el: "Φρόζεν μαύρης μουριάς", ru: "Фроузен чёрная шелковица" },
    { cat: "frozen", price: "195 ₺", popular: true, tr: "Çilekli Frozen", en: "Strawberry Frozen", ar: "فروزن الفراولة", el: "Φρόζεν φράουλας", ru: "Фроузен клубника" },
    { cat: "frozen", price: "195 ₺", tr: "Frambuazlı Frozen", en: "Raspberry Frozen", ar: "فروزن توت العليق", el: "Φρόζεν σμέουρου", ru: "Фроузен малина" },
    { cat: "frozen", price: "195 ₺", tr: "Yabanmersinli Frozen", en: "Blueberry Frozen", ar: "فروزن التوت الأزرق", el: "Φρόζεν μύρτιλου", ru: "Фроузен черника" },
    { cat: "frozen", price: "195 ₺", tr: "Karpuzlu Frozen", en: "Watermelon Frozen", ar: "فروزن البطيخ", el: "Φρόζεν καρπουζιού", ru: "Фроузен арбуз" },
    { cat: "frozen", price: "195 ₺", tr: "Mangolu Frozen", en: "Mango Frozen", ar: "فروزن المانجو", el: "Φρόζεν μάνγκο", ru: "Фроузен манго" },
    { cat: "frozen", price: "195 ₺", tr: "Kavunlu Frozen", en: "Melon Frozen", ar: "فروزن الشمام", el: "Φρόζεν πεπονιού", ru: "Фроузен дыня" },
    { cat: "frozen", price: "195 ₺", tr: "Muzlu Frozen", en: "Banana Frozen", ar: "فروزن الموز", el: "Φρόζεν μπανάνας", ru: "Фроузен банан" },
    { cat: "frozen", price: "195 ₺", tr: "Çarkıfelek Frozen", en: "Passion Fruit Frozen", ar: "فروزن فاكهة العاطفة", el: "Φρόζεν φρούτων του πάθους", ru: "Фроузен маракуйя" },
    { cat: "frozen", price: "195 ₺", tr: "Ananaslı Frozen", en: "Pineapple Frozen", ar: "فروزن الأناناس", el: "Φρόζεν ανανά", ru: "Фроузен ананас" },
    { cat: "frozen", price: "195 ₺", tr: "Tropikal Frozen", en: "Tropical Frozen", ar: "فروزن استوائي", el: "Τροπικό φρόζεν", ru: "Фроузен тропический" },
    { cat: "frozen", price: "195 ₺", tr: "Kızıl Frozen", en: "Red Frozen", ar: "فروزن أحمر", el: "Κόκκινο φρόζεν", ru: "Фроузен красный" },

    // milkshakes
    { cat: "milkshakes", price: "185 ₺", tr: "Çikolatalı Milkshake", en: "Chocolate Milkshake", ar: "ميلك شيك الشوكولاتة", el: "Μιλκσέικ σοκολάτας", ru: "Шоколадный молочный коктейль" },
    { cat: "milkshakes", price: "185 ₺", tr: "Çilekli Milkshake", en: "Strawberry Milkshake", ar: "ميلك شيك الفراولة", el: "Μιλκσέικ φράουλας", ru: "Клубничный молочный коктейль" },
    { cat: "milkshakes", price: "185 ₺", tr: "Muzlu Milkshake", en: "Banana Milkshake", ar: "ميلك شيك الموز", el: "Μιλκσέικ μπανάνας", ru: "Банановый молочный коктейль" },
    { cat: "milkshakes", price: "185 ₺", tr: "Orman Meyveli Milkshake", en: "Mixed Berry Milkshake", ar: "ميلك شيك التوت المشكل", el: "Μιλκσέικ ανάμεικτων μούρων", ru: "Ягодный молочный коктейль" },
    { cat: "milkshakes", price: "250 ₺", tr: "Dondurmalı Milkshake", en: "Milkshake with Ice Cream", ar: "ميلك شيك مع آيس كريم", el: "Μιλκσέικ με παγωτό", ru: "Молочный коктейль с мороженым" },

    // lemonades
    { cat: "lemonades", price: "150 ₺", popular: true, tr: "Limonata", en: "Lemonade", ar: "ليموناضة", el: "Λεμονάδα", ru: "Лимонад" },
    { cat: "lemonades", price: "195 ₺", tr: "Naneli Limonata", en: "Mint Lemonade", ar: "ليموناضة بالنعناع", el: "Λεμονάδα με μέντα", ru: "Лимонад с мятой" },
    { cat: "lemonades", price: "195 ₺", tr: "Fesleğenli Limonata", en: "Basil Lemonade", ar: "ليموناضة بالريحان", el: "Λεμονάδα με βασιλικό", ru: "Лимонад с базиликом" },
    { cat: "lemonades", price: "195 ₺", tr: "Çilekli Limonata", en: "Strawberry Lemonade", ar: "ليموناضة بالفراولة", el: "Λεμονάδα φράουλας", ru: "Клубничный лимонад" },
    { cat: "lemonades", price: "195 ₺", tr: "Yabanmersinli Limonata", en: "Blueberry Lemonade", ar: "ليموناضة بالتوت الأزرق", el: "Λεμονάδα μύρτιλου", ru: "Черничный лимонад" },
    { cat: "lemonades", price: "195 ₺", tr: "Karadut Limonata", en: "Black Mulberry Lemonade", ar: "ليموناضة بالتوت الأسود", el: "Λεμονάδα μαύρης μουριάς", ru: "Лимонад чёрная шелковица" },
    { cat: "lemonades", price: "195 ₺", tr: "Frambuazlı Limonata", en: "Raspberry Lemonade", ar: "ليموناضة بتوت العليق", el: "Λεμονάδα σμέουρου", ru: "Малиновый лимонад" },
    { cat: "lemonades", price: "195 ₺", tr: "Orman Meyveli Limonata", en: "Mixed Berry Lemonade", ar: "ليموناضة بالتوت المشكل", el: "Λεμονάδα ανάμεικτων μούρων", ru: "Ягодный лимонад" },

    // soft
    { cat: "soft", price: "€1.25", tr: "Pepsi", en: "Pepsi", ar: "بيبسي", el: "Pepsi", ru: "Pepsi" },
    { cat: "soft", price: "€1.25", tr: "Pepsi Light", en: "Pepsi Light", ar: "بيبسي لايت", el: "Pepsi Light", ru: "Pepsi Light" },
    { cat: "soft", price: "€1.25", tr: "Pepsi Max", en: "Pepsi Max", ar: "بيبسي ماكس", el: "Pepsi Max", ru: "Pepsi Max" },
    { cat: "soft", price: "€1.25", tr: "7 Up", en: "7 Up", ar: "سفن أب", el: "7 Up", ru: "7 Up" },
    { cat: "soft", price: "€1.25", tr: "7 Up Diet", en: "7 Up Diet", ar: "سفن أب دايت", el: "7 Up Diet", ru: "7 Up Diet" },
    { cat: "soft", price: "€1.25", tr: "Yedigün", en: "Yedigün", ar: "يديغون", el: "Yedigün", ru: "Yedigün" },
    { cat: "soft", price: "€1.25", tr: "Şeftalili Ice Tea", en: "Ice Tea Peach", ar: "آيس تي خوخ", el: "Παγωμένο τσάι ροδάκινο", ru: "Холодный чай персик" },
    { cat: "soft", price: "€1.25", tr: "Limonlu Ice Tea", en: "Ice Tea Lemon", ar: "آيس تي ليمون", el: "Παγωμένο τσάι λεμόνι", ru: "Холодный чай лимон" },
    { cat: "soft", price: "€1.25", tr: "Ayran", en: "Yoghurt Drink", ar: "عيران", el: "Αϊράνι", ru: "Айран" },
    { cat: "soft", price: "€1.10", tr: "Maden Suyu", en: "Mineral Water", ar: "مياه معدنية", el: "Μεταλλικό νερό", ru: "Минеральная вода" },
    { cat: "soft", price: "€0.50", tr: "Su 0.5 lt", en: "Water 0.5lt", ar: "ماء 0.5 لتر", el: "Νερό 0,5 λ", ru: "Вода 0,5 л" },
  ]
};
