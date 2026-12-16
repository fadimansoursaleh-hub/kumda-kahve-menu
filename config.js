// ============================================================
//  KUMDA KAHVE CAFE — EASY EDIT CONFIG
//  Change anything here in one line. No other file needs editing.
//  ⚠️ Prices below are SAMPLE prices for the demo only.
//     Replace them with the café's real prices, then set
//     demoNote: false to hide the "demo menu" note.
// ============================================================
window.CAFE_CONFIG = {
  name: "Kumda Kahve Cafe",
  demoNote: true,               // set to false when real prices are in
  phoneDisplay: "+90 548 837 83 87",
  phoneHref: "+905488378387",
  whatsappNumber: "905488378387", // digits only, country code first
  instagram: "kumda.kahve.kafe",
  facebook: "kumda.kahve.cafe",
  address: "M. Asım Efendi Sk, Lefkoşa 99010",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=35.177021,33.363589",
  rating: "4.7",
  reviewCount: "818",
  openHour: 8,                  // opens 08:00
  closeHour: 0,                 // closes 00:30 (after midnight)
  closeMinute: 30,
  currency: "₺",

  // ---- MENU -------------------------------------------------
  // price = SAMPLE price. Edit the number, save, done.
  categories: [
    { id: "sand",      icon: "☕", tr: "Kumda Kahve",        en: "Sand Coffee",       ar: "قهوة على الرمل" },
    { id: "flavored",  icon: "✨", tr: "Aromalı Kahveler",   en: "Flavored Coffees",  ar: "قهوة منكّهة" },
    { id: "tea",       icon: "🫖", tr: "Çay & Soğuk",        en: "Tea & Cold",        ar: "شاي ومشروبات باردة" },
    { id: "breakfast", icon: "🍳", tr: "Kahvaltı",           en: "Breakfast",         ar: "فطور" },
    { id: "meals",     icon: "🥙", tr: "Hafif Lezzetler",    en: "Light Meals",       ar: "وجبات خفيفة" },
    { id: "desserts",  icon: "🍮", tr: "Tatlılar",           en: "Desserts",          ar: "حلويات" }
  ],

  items: [
    // Sand Coffee
    { cat: "sand", price: 90,  popular: true,
      tr: "Kumda Türk Kahvesi", en: "Turkish Coffee on Sand", ar: "قهوة تركية على الرمل",
      dtr: "Kızgın kumda, cezvede yavaş yavaş", den: "Slow-brewed in a cezve on hot sand", dar: "تُحضّر ببطء في الركوة على رمل ساخن" },
    { cat: "sand", price: 110,
      tr: "Kumda Kahve + Lokum", en: "Sand Coffee + Turkish Delight", ar: "قهوة رمل + راحة حلقوم",
      dtr: "Yanında lokum ve su ile", den: "Served with lokum and water", dar: "تُقدّم مع راحة الحلقوم والماء" },

    // Flavored Coffees
    { cat: "flavored", price: 120, popular: true,
      tr: "Osmanlı Kahvesi", en: "Ottoman Coffee", ar: "قهوة عثمانية",
      dtr: "Baharatlı, yoğun ve geleneksel", den: "Spiced, rich and traditional", dar: "غنية بالتوابل على الطريقة التقليدية" },
    { cat: "flavored", price: 115,
      tr: "Kakuleli Kahve", en: "Cardamom Coffee", ar: "قهوة بالهيل",
      dtr: "Taze kakule aromalı", den: "With fresh cardamom aroma", dar: "بنكهة الهيل الطازج" },
    { cat: "flavored", price: 115,
      tr: "Damla Sakızlı Kahve", en: "Mastic Coffee", ar: "قهوة بالمستكة",
      dtr: "Ege sakızı ile", den: "With Aegean mastic", dar: "بمستكة بحر إيجة" },
    { cat: "flavored", price: 115,
      tr: "Menengiç Kahvesi", en: "Menengiç Coffee", ar: "قهوة المننغيتش",
      dtr: "Kafeinsiz, fıstıksı lezzet", den: "Caffeine-free, pistachio-like taste", dar: "بدون كافيين، بطعم يشبه الفستق" },
    { cat: "flavored", price: 110,
      tr: "Çikolatalı Kahve", en: "Chocolate Coffee", ar: "قهوة بالشوكولاتة",
      dtr: "Kakao ile yumuşak içim", den: "Smooth with cocoa", dar: "ناعمة مع الكاكاو" },
    { cat: "flavored", price: 110,
      tr: "Hindistan Cevizli Kahve", en: "Coconut Coffee", ar: "قهوة بجوز الهند",
      dtr: "Hafif tropikal aroma", den: "Light tropical aroma", dar: "نكهة استوائية خفيفة" },
    { cat: "flavored", price: 110,
      tr: "Karamelli Kahve", en: "Caramel Coffee", ar: "قهوة بالكراميل",
      dtr: "Karamel dokunuşuyla", den: "With a touch of caramel", dar: "بلمسة من الكراميل" },

    // Tea & Cold
    { cat: "tea", price: 40,
      tr: "Demlik Çay", en: "Turkish Tea", ar: "شاي تركي",
      dtr: "İnce belli bardakta", den: "In a traditional tulip glass", dar: "في كأس الشاي التقليدي" },
    { cat: "tea", price: 80,
      tr: "Ev Limonatası", en: "Homemade Lemonade", ar: "ليموناضة منزلية",
      dtr: "Taze limon ve nane", den: "Fresh lemon and mint", dar: "ليمون طازج ونعناع" },
    { cat: "tea", price: 60,
      tr: "Bitki Çayı", en: "Herbal Tea", ar: "شاي أعشاب",
      dtr: "Günün karışımı", den: "Blend of the day", dar: "خلطة اليوم" },

    // Breakfast
    { cat: "breakfast", price: 350, popular: true,
      tr: "Serpme Kahvaltı Tabağı", en: "Turkish Breakfast Plate", ar: "طبق فطور تركي",
      dtr: "Peynir, zeytin, yumurta, bal ve daha fazlası", den: "Cheese, olives, eggs, honey and more", dar: "جبن وزيتون وبيض وعسل وأكثر" },
    { cat: "breakfast", price: 220,
      tr: "Menemen", en: "Menemen", ar: "منمن",
      dtr: "Domates, biber ve yumurta", den: "Tomato, pepper and eggs", dar: "طماطم وفلفل وبيض" },
    { cat: "breakfast", price: 180,
      tr: "Türk Pankeki (Akıtma)", en: "Turkish Pancake", ar: "بانكيك تركي",
      dtr: "Bal veya reçel ile", den: "With honey or jam", dar: "مع العسل أو المربى" },

    // Light Meals
    { cat: "meals", price: 240,
      tr: "Kaşarlı Pide", en: "Cheese Pide", ar: "بيدا بالجبن",
      dtr: "Taş fırın lezzetinde", den: "Stone-oven style flatbread", dar: "خبز مسطح على الطريقة التقليدية" },

    // Desserts
    { cat: "desserts", price: 70,
      tr: "Lokum Tabağı", en: "Turkish Delight Plate", ar: "طبق راحة حلقوم",
      dtr: "Karışık lokum çeşitleri", den: "Mixed lokum varieties", dar: "تشكيلة من راحة الحلقوم" },
    { cat: "desserts", price: 130,
      tr: "Dondurma", en: "Ice Cream", ar: "آيس كريم",
      dtr: "Günün çeşitleri", den: "Flavors of the day", dar: "نكهات اليوم" },
    { cat: "desserts", price: 150,
      tr: "Günün Tatlısı / Kek", en: "Dessert / Cake of the Day", ar: "حلوى / كيك اليوم",
      dtr: "Her gün taze", den: "Fresh every day", dar: "طازج كل يوم" }
  ]
};
