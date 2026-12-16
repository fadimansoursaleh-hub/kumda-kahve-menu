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

  // ---- MENU -------------------------------------------------
  categories: [

    { id: "sand", icon: "☕", tr: "Kumda Türk Kahvesi", en: "Turkish Coffee on Sand", ar: "قهوة تركية على الرمل" },
    { id: "flavored", icon: "✨", tr: "Aromalı Türk Kahvesi", en: "Flavored Turkish Coffee", ar: "قهوة تركية منكّهة" },
    { id: "hot", icon: "🔥", tr: "Sıcak Kahveler", en: "Hot Coffee", ar: "قهوة ساخنة" },
    { id: "iced", icon: "🧊", tr: "Iced Kahveler", en: "Iced Coffee", ar: "قهوة مثلجة" },
    { id: "frozen", icon: "🍧", tr: "Frozen", en: "Frozen", ar: "فروزن" },
    { id: "milkshakes", icon: "🥤", tr: "Milkshake", en: "Milkshakes", ar: "ميلك شيك" },
    { id: "lemonades", icon: "🍋", tr: "Ev Yapımı Limonatalar", en: "Homemade Lemonades", ar: "ليموناضة منزلية" },
    { id: "soft", icon: "🥫", tr: "Meşrubatlar", en: "Soft Drinks", ar: "مشروبات غازية" },
  ],

  items: [

    // sand
    { cat: "sand", price: "€2.20", tr: "Az Kavrulmuş Kumda Kahve", en: "Single Roasted", ar: "تحميص خفيف" },
    { cat: "sand", price: "€2.20", popular: true, tr: "Orta Kavrulmuş Kumda Kahve", en: "Medium Roasted", ar: "تحميص متوسط" },
    { cat: "sand", price: "€2.20", tr: "Çift Kavrulmuş Kumda Kahve", en: "Double Roasted", ar: "تحميص مزدوج" },
    { cat: "sand", price: "€2.20", tr: "Ekstra Kavrulmuş Kumda Kahve", en: "Extra Roasted", ar: "تحميص إضافي" },
    { cat: "sand", price: "€2.20", tr: "Özel Kavrulmuş Kumda Kahve", en: "Special Roasted", ar: "تحميص خاص" },
    { cat: "sand", price: "€2.20", tr: "Süvari Kahvesi", en: "Suvari Coffee", ar: "قهوة سوفاري" },

    // flavored
    { cat: "flavored", price: "€1.90", tr: "Kakuleli Türk Kahvesi", en: "Kakule Turkish Coffee", ar: "قهوة تركية بالهيل" },
    { cat: "flavored", price: "€1.90", tr: "Menengiç Türk Kahvesi", en: "Menengic Turkish Coffee", ar: "قهوة تركية مننغيتش" },
    { cat: "flavored", price: "€1.90", popular: true, tr: "Osmanlı Dibek Kahvesi", en: "Ottoman Dibek Turkish Coffee", ar: "قهوة عثمانية ديبك" },
    { cat: "flavored", price: "€1.90", tr: "Damla Sakızlı Türk Kahvesi", en: "Mastic Gum Turkish Coffee", ar: "قهوة تركية بالمستكة" },
    { cat: "flavored", price: "€1.90", tr: "Sütlü Türk Kahvesi", en: "Turkish Coffee with Milk", ar: "قهوة تركية بالحليب" },
    { cat: "flavored", price: "€1.90", tr: "Çikolatalı Türk Kahvesi", en: "Turkish Coffee with Chocolate", ar: "قهوة تركية بالشوكولاتة" },
    { cat: "flavored", price: "€1.90", tr: "Hindistan Cevizli Türk Kahvesi", en: "Turkish Coffee with Coconut", ar: "قهوة تركية بجوز الهند" },
    { cat: "flavored", price: "€1.90", tr: "Fındıklı Türk Kahvesi", en: "Turkish Coffee with Hazelnut", ar: "قهوة تركية بالبندق" },
    { cat: "flavored", price: "€1.90", tr: "Karamelli Türk Kahvesi", en: "Turkish Coffee with Caramel", ar: "قهوة تركية بالكراميل" },
    { cat: "flavored", price: "€1.90", tr: "Fındık & Çikolatalı Türk Kahvesi", en: "Hazelnut & Chocolate Turkish Coffee", ar: "قهوة تركية بالبندق والشوكولاتة" },
    { cat: "flavored", price: "€1.90", tr: "Fındık & Karamelli Türk Kahvesi", en: "Hazelnut & Caramel Turkish Coffee", ar: "قهوة تركية بالبندق والكراميل" },
    { cat: "flavored", price: "€1.90", tr: "Karamel & Vanilyalı Türk Kahvesi", en: "Caramel & Vanilla Turkish Coffee", ar: "قهوة تركية بالكراميل والفانيليا" },
    { cat: "flavored", price: "€1.90", tr: "Karamel & Çikolatalı Türk Kahvesi", en: "Caramel & Chocolate Turkish Coffee", ar: "قهوة تركية بالكراميل والشوكولاتة" },
    { cat: "flavored", price: "€1.90", tr: "Hindistan Cevizi & Çikolatalı Türk Kahvesi", en: "Coconut & Chocolate Turkish Coffee", ar: "قهوة تركية بجوز الهند والشوكولاتة" },
    { cat: "flavored", price: "€1.90", tr: "Hindistan Cevizi & Vanilyalı Türk Kahvesi", en: "Coconut & Vanilla Turkish Coffee", ar: "قهوة تركية بجوز الهند والفانيليا" },
    { cat: "flavored", price: "€1.90", tr: "Hindistan Cevizi & Karamelli Türk Kahvesi", en: "Coconut & Caramel Turkish Coffee", ar: "قهوة تركية بجوز الهند والكراميل" },
    { cat: "flavored", price: "€3.50", tr: "Duble Türk Kahvesi", en: "Double Turkish Coffee", ar: "قهوة تركية دبل" },

    // hot
    { cat: "hot", price: "€2.40", tr: "Espresso", en: "Espresso", ar: "إسبريسو" },
    { cat: "hot", price: "€2.50", tr: "Americano", en: "Americano", ar: "أمريكانو" },
    { cat: "hot", price: "€2.70", tr: "Naneli Americano", en: "Americano & Mint", ar: "أمريكانو بالنعناع" },
    { cat: "hot", price: "€2.50", tr: "Filtre Kahve", en: "Filter Coffee", ar: "قهوة مفلترة" },
    { cat: "hot", price: "€2.60", tr: "Macchiato Latte", en: "Macchiato Latte", ar: "ماكياتو لاتيه" },
    { cat: "hot", price: "€2.80", tr: "Aromalı Macchiato", en: "Macchiato Flavored", ar: "ماكياتو منكّه", dtr: "Karamel, vanilya, çikolata, fındık, beyaz çikolata", den: "Caramel, vanilla, chocolate, hazelnut, white chocolate", dar: "كراميل، فانيليا، شوكولاتة، بندق، شوكولاتة بيضاء" },
    { cat: "hot", price: "€2.80", tr: "Mocha", en: "Mocha", ar: "موكا" },
    { cat: "hot", price: "€2.80", tr: "Beyaz Çikolatalı Mocha", en: "Mocha White Chocolate", ar: "موكا بالشوكولاتة البيضاء" },
    { cat: "hot", price: "€2.60", tr: "Latte", en: "Latte", ar: "لاتيه" },
    { cat: "hot", price: "€2.80", tr: "Aromalı Latte", en: "Latte Flavored", ar: "لاتيه منكّه", dtr: "Karamel, vanilya, çikolata, fındık, beyaz çikolata", den: "Caramel, vanilla, chocolate, hazelnut, white chocolate", dar: "كراميل، فانيليا، شوكولاتة، بندق، شوكولاتة بيضاء" },
    { cat: "hot", price: "€2.50", tr: "Nescafe", en: "Nescafe", ar: "نسكافيه" },
    { cat: "hot", price: "€2.60", tr: "Sütlü Nescafe", en: "Nescafe with Milk", ar: "نسكافيه بالحليب" },
    { cat: "hot", price: "€2.60", tr: "Salep", en: "Sahlep", ar: "سحلب" },
    { cat: "hot", price: "€2.80", tr: "Aromalı Salep", en: "Sahlep Flavored", ar: "سحلب منكّه", dtr: "Çikolata, muz, çilek", den: "Chocolate, banana, strawberry", dar: "شوكولاتة، موز، فراولة" },
    { cat: "hot", price: "€2.60", tr: "Sıcak Çikolata", en: "Hot Chocolate", ar: "شوكولاتة ساخنة" },
    { cat: "hot", price: "€2.80", tr: "Aromalı Sıcak Çikolata", en: "Hot Chocolate Flavored", ar: "شوكولاتة ساخنة منكّهة", dtr: "Karamel, vanilya, çikolata", den: "Caramel, vanilla, chocolate", dar: "كراميل، فانيليا، شوكولاتة" },

    // iced
    { cat: "iced", price: "175 ₺", tr: "Iced Americano", en: "Iced Americano", ar: "آيس أمريكانو" },
    { cat: "iced", price: "200 ₺", tr: "Iced Cappuccino", en: "Iced Cappuccino", ar: "آيس كابتشينو" },
    { cat: "iced", price: "200 ₺", tr: "Iced Latte", en: "Iced Latte", ar: "آيس لاتيه" },
    { cat: "iced", price: "215 ₺", tr: "Aromalı Iced Latte", en: "Iced Latte Flavored", ar: "آيس لاتيه منكّه", dtr: "Karamel, fındık, vanilya, çikolata", den: "Caramel, hazelnut, vanilla, chocolate", dar: "كراميل، بندق، فانيليا، شوكولاتة" },
    { cat: "iced", price: "215 ₺", tr: "Iced Mocha", en: "Iced Mocha", ar: "آيس موكا" },
    { cat: "iced", price: "200 ₺", tr: "Iced Macchiato", en: "Iced Macchiato", ar: "آيس ماكياتو" },
    { cat: "iced", price: "215 ₺", tr: "Aromalı Iced Macchiato", en: "Iced Macchiato Flavored", ar: "آيس ماكياتو منكّه", dtr: "Karamel, fındık, vanilya, çikolata", den: "Caramel, hazelnut, vanilla, chocolate", dar: "كراميل، بندق، فانيليا، شوكولاتة" },
    { cat: "iced", price: "215 ₺", tr: "Beyaz Çikolatalı Iced Mocha", en: "Iced Mocha White Chocolate", ar: "آيس موكا بالشوكولاتة البيضاء" },
    { cat: "iced", price: "200 ₺", tr: "Frappe", en: "Frappe", ar: "فرابيه" },
    { cat: "iced", price: "215 ₺", tr: "Aromalı Frappe", en: "Frappe Flavored", ar: "فرابيه منكّه", dtr: "Karamel, fındık, vanilya, çikolata", den: "Caramel, hazelnut, vanilla, chocolate", dar: "كراميل، بندق، فانيليا، شوكولاتة" },
    { cat: "iced", price: "200 ₺", tr: "Iced Çikolata", en: "Iced Chocolate", ar: "شوكولاتة مثلجة" },
    { cat: "iced", price: "215 ₺", tr: "Aromalı Iced Çikolata", en: "Iced Chocolate Flavored", ar: "شوكولاتة مثلجة منكّهة", dtr: "Karamel, fındık, vanilya", den: "Caramel, hazelnut, vanilla", dar: "كراميل، بندق، فانيليا" },

    // frozen
    { cat: "frozen", price: "195 ₺", tr: "Karadut Frozen", en: "Black Mulberry Frozen", ar: "فروزن التوت الأسود" },
    { cat: "frozen", price: "195 ₺", tr: "Çilekli Frozen", en: "Strawberry Frozen", ar: "فروزن الفراولة" },
    { cat: "frozen", price: "195 ₺", tr: "Frambuazlı Frozen", en: "Raspberry Frozen", ar: "فروزن توت العليق" },
    { cat: "frozen", price: "195 ₺", tr: "Yabanmersinli Frozen", en: "Blueberry Frozen", ar: "فروزن التوت الأزرق" },
    { cat: "frozen", price: "195 ₺", tr: "Karpuzlu Frozen", en: "Watermelon Frozen", ar: "فروزن البطيخ" },
    { cat: "frozen", price: "195 ₺", tr: "Mangolu Frozen", en: "Mango Frozen", ar: "فروزن المانجو" },
    { cat: "frozen", price: "195 ₺", tr: "Kavunlu Frozen", en: "Melon Frozen", ar: "فروزن الشمام" },
    { cat: "frozen", price: "195 ₺", tr: "Muzlu Frozen", en: "Banana Frozen", ar: "فروزن الموز" },
    { cat: "frozen", price: "195 ₺", tr: "Çarkıfelek Frozen", en: "Passion Fruit Frozen", ar: "فروزن فاكهة العاطفة" },
    { cat: "frozen", price: "195 ₺", tr: "Ananaslı Frozen", en: "Pineapple Frozen", ar: "فروزن الأناناس" },
    { cat: "frozen", price: "195 ₺", tr: "Tropikal Frozen", en: "Tropical Frozen", ar: "فروزن استوائي" },
    { cat: "frozen", price: "195 ₺", tr: "Kızıl Frozen", en: "Red Frozen", ar: "فروزن أحمر" },

    // milkshakes
    { cat: "milkshakes", price: "185 ₺", tr: "Çikolatalı Milkshake", en: "Chocolate Milkshake", ar: "ميلك شيك الشوكولاتة" },
    { cat: "milkshakes", price: "185 ₺", tr: "Çilekli Milkshake", en: "Strawberry Milkshake", ar: "ميلك شيك الفراولة" },
    { cat: "milkshakes", price: "185 ₺", tr: "Muzlu Milkshake", en: "Banana Milkshake", ar: "ميلك شيك الموز" },
    { cat: "milkshakes", price: "185 ₺", tr: "Orman Meyveli Milkshake", en: "Mixed Berry Milkshake", ar: "ميلك شيك التوت المشكل" },
    { cat: "milkshakes", price: "250 ₺", tr: "Dondurmalı Milkshake", en: "Milkshake with Ice Cream", ar: "ميلك شيك مع آيس كريم" },

    // lemonades
    { cat: "lemonades", price: "150 ₺", tr: "Limonata", en: "Lemonade", ar: "ليموناضة" },
    { cat: "lemonades", price: "195 ₺", tr: "Naneli Limonata", en: "Mint Lemonade", ar: "ليموناضة بالنعناع" },
    { cat: "lemonades", price: "195 ₺", tr: "Fesleğenli Limonata", en: "Basil Lemonade", ar: "ليموناضة بالريحان" },
    { cat: "lemonades", price: "195 ₺", tr: "Çilekli Limonata", en: "Strawberry Lemonade", ar: "ليموناضة بالفراولة" },
    { cat: "lemonades", price: "195 ₺", tr: "Yabanmersinli Limonata", en: "Blueberry Lemonade", ar: "ليموناضة بالتوت الأزرق" },
    { cat: "lemonades", price: "195 ₺", tr: "Karadut Limonata", en: "Black Mulberry Lemonade", ar: "ليموناضة بالتوت الأسود" },
    { cat: "lemonades", price: "195 ₺", tr: "Frambuazlı Limonata", en: "Raspberry Lemonade", ar: "ليموناضة بتوت العليق" },
    { cat: "lemonades", price: "195 ₺", tr: "Orman Meyveli Limonata", en: "Mixed Berry Lemonade", ar: "ليموناضة بالتوت المشكل" },

    // soft
    { cat: "soft", price: "€1.25", tr: "Pepsi", en: "Pepsi", ar: "بيبسي" },
    { cat: "soft", price: "€1.25", tr: "Pepsi Light", en: "Pepsi Light", ar: "بيبسي لايت" },
    { cat: "soft", price: "€1.25", tr: "Pepsi Max", en: "Pepsi Max", ar: "بيبسي ماكس" },
    { cat: "soft", price: "€1.25", tr: "7 Up", en: "7 Up", ar: "سفن أب" },
    { cat: "soft", price: "€1.25", tr: "7 Up Diet", en: "7 Up Diet", ar: "سفن أب دايت" },
    { cat: "soft", price: "€1.25", tr: "Yedigün", en: "Yedigün", ar: "يديغون" },
    { cat: "soft", price: "€1.25", tr: "Şeftalili Ice Tea", en: "Ice Tea Peach", ar: "آيس تي خوخ" },
    { cat: "soft", price: "€1.25", tr: "Limonlu Ice Tea", en: "Ice Tea Lemon", ar: "آيس تي ليمون" },
    { cat: "soft", price: "€1.25", tr: "Ayran", en: "Yoghurt Drink", ar: "عيران" },
    { cat: "soft", price: "€1.10", tr: "Maden Suyu", en: "Mineral Water", ar: "مياه معدنية" },
    { cat: "soft", price: "€0.50", tr: "Su 0.5 lt", en: "Water 0.5lt", ar: "ماء 0.5 لتر" },
  ]
};
