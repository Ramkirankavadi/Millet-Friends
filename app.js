/* ==========================================================================
   Millet Friends — Storefront Application, Social Feed & Admin Config
   Public visitors only see published SEASONAL_OVERRIDES (no local overrides).
   Admin seasonal editor is hidden unless opened with ?admin=1 + passcode.
   ========================================================================== */

const DEFAULT_CATALOG_CONFIG = {
  brandName: "Millet Friends",
  seasonLabel: "Current Harvest Season (Prices Updated Seasonally)",
  whatsappNumber: "918919168915",
  contactEmail: "Milletfriends@gmail.com",
  location: "Rajendranagar, Hyderabad",
  imageBaseUrl: "images/",
  logoImage: "millet-friends-logo.jpg",
  heroImage: "hero-millet-friends.jpg",
  grainMinOrderKg: 20,
  deliveryBaseFee: 60,
  deliveryPerKg: 5,
  freeDeliveryAbove: null,
  orderSyncUrl: "", // Optional: Google Apps Script Web App URL for live cloud order sync across all devices
  adminPasscode: "milletadmin", // Change this passcode before publishing to Blogspot
  socialLinks: [
    { id: "linkedin", label: "LinkedIn", handle: "Millet Friends Hyderabad", url: "https://www.linkedin.com/in/millet-friends-hyderabad/", icon: "💼" },
    { id: "instagram", label: "Instagram", handle: "@milletfriends", url: "https://instagram.com/", icon: "📸" },
    { id: "facebook", label: "Facebook", handle: "Millet Friends", url: "https://facebook.com/", icon: "👍" },
    { id: "youtube", label: "YouTube", handle: "Millet Friends Kitchen", url: "https://youtube.com/", icon: "▶" },
    { id: "whatsapp", label: "WhatsApp Channel", handle: "Seasonal Harvest Alerts", url: "https://whatsapp.com/", icon: "💬" }
  ],
  socialPosts: [
    {
      id: "post-linkedin-1",
      platform: "LinkedIn",
      handle: "Millet Friends Hyderabad",
      date: "Wholesale & B2B",
      image: "hero-millet-friends.jpg",
      caption: "Millet Friends Hyderabad supplies all 9 heritage millet grains & Yellow Jowar in 20 kg minimum wholesale sacks alongside freshly milled flours, millet suji, and traditional snacks.",
      tags: "#MilletFriends #Hyderabad #BulkMillets20kg",
      url: "https://www.linkedin.com/in/millet-friends-hyderabad/",
      likes: 184
    },
    {
      id: "post-2",
      platform: "YouTube Shorts",
      handle: "@milletfriends",
      date: "Tea-Time Crunch",
      image: "snack-millet-muruku.jpg",
      caption: "Golden spiral Millet Muruku speckled with toasted sesame & curry leaves — crisp crunch crafted with pure millet flours and zero palm oil.",
      tags: "#MilletMuruku #HealthySnacks #GlutenFree",
      url: "https://youtube.com/",
      likes: 214
    },
    {
      id: "post-3",
      platform: "Instagram",
      handle: "@milletfriends",
      date: "Festive Favorite",
      image: "snack-ragi-laddu.jpg",
      caption: "Hand-rolled Ragi Laddus sweetened only with organic jaggery, pure ghee, roasted cashews, almonds & sesame seeds. Wholesome iron & calcium in every bite!",
      tags: "#RagiLaddu #NoRefinedSugar #KidsNutrition",
      url: "https://instagram.com/",
      likes: 276
    },
    {
      id: "post-4",
      platform: "Facebook",
      handle: "Millet Friends",
      date: "Breakfast Idea",
      image: "millet-suji.jpg",
      caption: "Swap regular rava for our Millet Suji in morning upma, soft idlis, or warm kesari. Light, fluffy, and naturally rich in dietary fiber.",
      tags: "#MilletSuji #HealthyBreakfast #MilletUpma",
      url: "https://facebook.com/",
      likes: 119
    },
    {
      id: "post-5",
      platform: "Instagram",
      handle: "@milletfriends",
      date: "Heirloom Spotlight",
      image: "grain-yellow-jowar.jpg",
      caption: "Golden Yellow Jowar (Pila Jowar) — whole heirloom grains for 20 kg bulk orders alongside freshly milled Yellow Jowar Flour for soft, aromatic bhakri.",
      tags: "#YellowJowar #PilaJowar #HeritageGrains",
      url: "https://instagram.com/",
      likes: 163
    },
    {
      id: "post-6",
      platform: "WhatsApp Community",
      handle: "Millet Friends",
      date: "Daily Nutrition",
      image: "grain-foxtail.jpg",
      caption: "Foxtail Millet (Kangni / Korralu) cooks fluffy in just 12 minutes! Join our community for seasonal harvest updates and millet recipes.",
      tags: "#FoxtailMillet #Siridhanya #FarmToKitchen",
      url: "https://whatsapp.com/",
      likes: 192
    }
  ],
  products: [
    // --- ALL 9 MILLET GRAINS + YELLOW JOWAR GRAINS (MIN ORDER 20 KG) ---
    {
      id: "foxtail-millet",
      name: "Foxtail Millet Grains",
      regional: "Kangni · Korralu · Thinai · Navane",
      category: "grains",
      badge: "Siridhanya · Min 20 kg",
      image: "grain-foxtail.jpg",
      minKg: 20,
      pricePerKg: null,
      tags: ["Siridhanya Positive", "Gluten-Free", "Unpolished"],
      shortDesc: "Golden unpolished foxtail millet grains rich in dietary fiber, iron, and slow-release complex carbs.",
      benefits: "Supports steady blood sugar, rich in Vitamin B12 & dietary fiber; ideal for millet rice, upma, khichdi, and dosa batter.",
      packOptions: [
        { label: "20 kg Sack (Min. Order)", kg: 20 },
        { label: "25 kg Farm Bag", kg: 25 },
        { label: "50 kg Wholesale", kg: 50 }
      ]
    },
    {
      id: "little-millet",
      name: "Little Millet Grains",
      regional: "Kutki · Samalu · Samai · Same",
      category: "grains",
      badge: "Siridhanya · Min 20 kg",
      image: "grain-little.jpg",
      minKg: 20,
      pricePerKg: null,
      tags: ["Siridhanya Positive", "Gluten-Free", "Unpolished"],
      shortDesc: "Delicate, quick-cooking ivory grains high in antioxidants and gentle on digestion for everyday rice swaps.",
      benefits: "Packed with magnesium, zinc, and B-vitamins; cooks fluffy like rice in 12 minutes for pulav, pongal, and curd rice.",
      packOptions: [
        { label: "20 kg Sack (Min. Order)", kg: 20 },
        { label: "25 kg Farm Bag", kg: 25 },
        { label: "50 kg Wholesale", kg: 50 }
      ]
    },
    {
      id: "kodo-millet",
      name: "Kodo Millet Grains",
      regional: "Kodra · Arikelu · Varagu · Harka",
      category: "grains",
      badge: "Siridhanya · Min 20 kg",
      image: "grain-kodo.jpg",
      minKg: 20,
      pricePerKg: null,
      tags: ["Siridhanya Positive", "Gluten-Free", "Unpolished"],
      shortDesc: "Earthy reddish-tan whole grains rich in polyphenols, niacin, and gut-friendly prebiotic fiber.",
      benefits: "High antioxidant content and low glycemic index; wonderful in biryani, bisibelebath, lemon millet rice, and idli.",
      packOptions: [
        { label: "20 kg Sack (Min. Order)", kg: 20 },
        { label: "25 kg Farm Bag", kg: 25 },
        { label: "50 kg Wholesale", kg: 50 }
      ]
    },
    {
      id: "barnyard-millet",
      name: "Barnyard Millet Grains",
      regional: "Sanwa · Udalu · Kuthiraivali · Oodalu",
      category: "grains",
      badge: "Siridhanya · Min 20 kg",
      image: "grain-barnyard.jpg",
      minKg: 20,
      pricePerKg: null,
      tags: ["Siridhanya Positive", "Gluten-Free", "Unpolished"],
      shortDesc: "Light, creamy-white grains prized for fasting dishes, ultra-high fiber, and effortless digestibility.",
      benefits: "Lowest carbohydrate density among millets with rich iron & phosphorus; great for khichdi, kheer, and pulao.",
      packOptions: [
        { label: "20 kg Sack (Min. Order)", kg: 20 },
        { label: "25 kg Farm Bag", kg: 25 },
        { label: "50 kg Wholesale", kg: 50 }
      ]
    },
    {
      id: "browntop-millet",
      name: "Browntop Millet Grains",
      regional: "Chhoti Kangni · Andu Korralu · Korale",
      category: "grains",
      badge: "Siridhanya · Min 20 kg",
      image: "grain-browntop.jpg",
      minKg: 20,
      pricePerKg: null,
      tags: ["Siridhanya Positive", "Gluten-Free", "Unpolished"],
      shortDesc: "Rare, nutrient-dense heritage grain celebrated for highest natural fiber content and nutty aroma.",
      benefits: "Rich in soluble & insoluble fiber supporting gut wellness and heart health; ideal for steamed millet rice and kanji.",
      packOptions: [
        { label: "20 kg Sack (Min. Order)", kg: 20 },
        { label: "25 kg Farm Bag", kg: 25 },
        { label: "50 kg Wholesale", kg: 50 }
      ]
    },
    {
      id: "pearl-millet",
      name: "Pearl Millet Grains (Bajra)",
      regional: "Bajra · Sajjalu · Kambu · Sajje",
      category: "grains",
      badge: "Major Millet · Min 20 kg",
      image: "grain-bajra.jpg",
      minKg: 20,
      pricePerKg: null,
      tags: ["Gluten-Free", "Unpolished"],
      shortDesc: "Plump slate-grey pearl millet grains packed with natural iron, zinc, and warming energy.",
      benefits: "Ideal for milling fresh bajra atta, traditional khichda, porridge, and winter rotis; rich in plant protein.",
      packOptions: [
        { label: "20 kg Sack (Min. Order)", kg: 20 },
        { label: "25 kg Farm Bag", kg: 25 },
        { label: "50 kg Wholesale", kg: 50 }
      ]
    },
    {
      id: "finger-millet",
      name: "Finger Millet Grains (Ragi)",
      regional: "Ragi · Nachni · Ragulu · Kezhvaragu",
      category: "grains",
      badge: "Calcium Rich · Min 20 kg",
      image: "grain-ragi.jpg",
      minKg: 20,
      pricePerKg: null,
      tags: ["Gluten-Free", "Unpolished"],
      shortDesc: "Deep maroon-brown whole ragi grains, India's powerhouse source of natural plant-based calcium.",
      benefits: "Rich in calcium, amino acids, and iron; perfect for sprouting, malting, ragi mudde, porridge, and home milling.",
      packOptions: [
        { label: "20 kg Sack (Min. Order)", kg: 20 },
        { label: "25 kg Farm Bag", kg: 25 },
        { label: "50 kg Wholesale", kg: 50 }
      ]
    },
    {
      id: "proso-millet",
      name: "Proso Millet Grains",
      regional: "Chena · Barri · Varigalu · Panivaragu",
      category: "grains",
      badge: "Major Millet · Min 20 kg",
      image: "grain-proso.jpg",
      minKg: 20,
      pricePerKg: null,
      tags: ["Gluten-Free", "Unpolished"],
      shortDesc: "Glossy golden-ivory spherical grains high in plant protein, lecithin, and delicate buttery flavor.",
      benefits: "One of the highest-protein millets; great for breakfast porridge, pilaf, baked dishes, and multi-millet blends.",
      packOptions: [
        { label: "20 kg Sack (Min. Order)", kg: 20 },
        { label: "25 kg Farm Bag", kg: 25 },
        { label: "50 kg Wholesale", kg: 50 }
      ]
    },
    {
      id: "white-jowar",
      name: "White Jowar Grains (Sorghum)",
      regional: "Safed Jowar · Jonnalu · Cholam · Jola",
      category: "grains",
      badge: "Major Millet · Min 20 kg",
      image: "grain-white-jowar.jpg",
      minKg: 20,
      pricePerKg: null,
      tags: ["Gluten-Free", "Unpolished"],
      shortDesc: "Pearly white whole sorghum grains cleaned and graded for soft bhakri milling, popping, and sprouting.",
      benefits: "Naturally alkaline, high in potassium & magnesium; ideal for daily rotis, jowar pops, and fermented batters.",
      packOptions: [
        { label: "20 kg Sack (Min. Order)", kg: 20 },
        { label: "25 kg Farm Bag", kg: 25 },
        { label: "50 kg Wholesale", kg: 50 }
      ]
    },
    {
      id: "yellow-jowar-grains",
      name: "Yellow Jowar Grains",
      regional: "Pila Jowar · Pachha Jonnalu · Yellow Sorghum",
      category: "grains",
      badge: "Heirloom · Min 20 kg",
      image: "grain-yellow-jowar.jpg",
      minKg: 20,
      pricePerKg: null,
      tags: ["Gluten-Free", "Unpolished"],
      shortDesc: "Golden heirloom yellow sorghum grains prized for natural carotenoids, rich aroma, and sweet-nutty finish.",
      benefits: "Traditional rain-fed yellow sorghum variety favored for flavorful bhakri, cheela, and wholesome grain blends.",
      packOptions: [
        { label: "20 kg Sack (Min. Order)", kg: 20 },
        { label: "25 kg Farm Bag", kg: 25 },
        { label: "50 kg Wholesale", kg: 50 }
      ]
    },

    // --- MILLET SUJI & FRESHLY MILLED FLOURS ---
    {
      id: "millet-suji",
      name: "Millet Suji (Rava)",
      regional: "Coarse Millet Semolina · Upma & Idli Rava",
      category: "flours",
      badge: "Freshly Milled",
      image: "millet-suji.jpg",
      minKg: 1,
      pricePerKg: null,
      tags: ["Gluten-Free", "Freshly Milled"],
      shortDesc: "Evenly granulated roasted millet semolina for fluffy upma, soft idli, dhokla, and festive halwa.",
      benefits: "Cooks non-sticky in minutes; high-fiber healthy replacement for refined wheat sooji and Bombay rava.",
      packOptions: [
        { label: "1 kg Pouch", kg: 1 },
        { label: "5 kg Family Pack", kg: 5 },
        { label: "20 kg Bulk Sack", kg: 20 }
      ]
    },
    {
      id: "ragi-millet-flour",
      name: "Ragi Millet Flour",
      regional: "Finger Millet Atta · Nachni Flour",
      category: "flours",
      badge: "Freshly Milled",
      image: "flour-ragi.jpg",
      minKg: 1,
      pricePerKg: null,
      tags: ["Gluten-Free", "Freshly Milled"],
      shortDesc: "Freshly milled whole finger millet flour with rich earthy aroma for ragi roti, malt, mudde & baking.",
      benefits: "Cool-ground in small batches to preserve natural calcium and iron; smooth texture ideal for porridge, dosa, and laddus.",
      packOptions: [
        { label: "1 kg Pouch", kg: 1 },
        { label: "5 kg Family Pack", kg: 5 },
        { label: "20 kg Bulk Sack", kg: 20 }
      ]
    },
    {
      id: "jowar-flour",
      name: "Jowar Flour",
      regional: "White Sorghum Atta · Jwari Peeth",
      category: "flours",
      badge: "Freshly Milled",
      image: "flour-jowar.jpg",
      minKg: 1,
      pricePerKg: null,
      tags: ["Gluten-Free", "Freshly Milled"],
      shortDesc: "Silky, finely milled white sorghum flour crafted for soft, puffing jowar bhakri, rotis, and thalipeeth.",
      benefits: "100% gluten-free whole-grain atta milled in small batches for superior binding and fresh shelf aroma.",
      packOptions: [
        { label: "1 kg Pouch", kg: 1 },
        { label: "5 kg Family Pack", kg: 5 },
        { label: "20 kg Bulk Sack", kg: 20 }
      ]
    },
    {
      id: "yellow-jowar-flour",
      name: "Yellow Jowar Flour",
      regional: "Pila Jowar Atta · Pachha Jonna Pindi",
      category: "flours",
      badge: "Heirloom Milled",
      image: "flour-yellow-jowar.jpg",
      minKg: 1,
      pricePerKg: null,
      tags: ["Gluten-Free", "Freshly Milled"],
      shortDesc: "Golden freshly milled flour from heirloom yellow jowar with distinct sweetness and vibrant golden flatbreads.",
      benefits: "Naturally rich in beta-carotene and fiber; makes soft rotis, crisp dosas, and savory pancakes.",
      packOptions: [
        { label: "1 kg Pouch", kg: 1 },
        { label: "5 kg Family Pack", kg: 5 },
        { label: "20 kg Bulk Sack", kg: 20 }
      ]
    },
    {
      id: "bajra-flour",
      name: "Bajra Flour",
      regional: "Pearl Millet Atta · Kambu Maavu",
      category: "flours",
      badge: "Freshly Milled",
      image: "flour-bajra.jpg",
      minKg: 1,
      pricePerKg: null,
      tags: ["Gluten-Free", "Freshly Milled"],
      shortDesc: "Freshly milled pearl millet flour with authentic nutty flavor for bajre ki roti, khichdi & mathri.",
      benefits: "Milled fresh to order for zero bitterness; high in iron, magnesium, and slow-digesting energy.",
      packOptions: [
        { label: "1 kg Pouch", kg: 1 },
        { label: "5 kg Family Pack", kg: 5 },
        { label: "20 kg Bulk Sack", kg: 20 }
      ]
    },

    // --- TRADITIONAL MILLET SNACKS & SWEETS ---
    {
      id: "millet-muruku",
      name: "Millet Muruku",
      regional: "Traditional Crispy Millet Chakli · Sesame & Ajwain",
      category: "snacks",
      badge: "Artisan Snack",
      image: "snack-millet-muruku.jpg",
      minKg: 0.25,
      pricePerKg: null,
      tags: ["Gluten-Free", "No Refined Sugar"],
      shortDesc: "Hand-pressed crunchy spiral murukku crafted from roasted millet flours, white & black sesame, and cold-pressed oil.",
      benefits: "Light, crisp tea-time crunch without maida or artificial preservatives; zero palm oil.",
      packOptions: [
        { label: "250 g Pouch", kg: 0.25 },
        { label: "500 g Family Jar", kg: 0.5 },
        { label: "1 kg Value Box", kg: 1 },
        { label: "5 kg Event Bulk", kg: 5 }
      ]
    },
    {
      id: "ragi-laddu",
      name: "Ragi Laddu",
      regional: "Finger Millet & Organic Jaggery Energy Laddus",
      category: "snacks",
      badge: "Jaggery Sweetened",
      image: "snack-ragi-laddu.jpg",
      minKg: 0.25,
      pricePerKg: null,
      tags: ["Gluten-Free", "No Refined Sugar"],
      shortDesc: "Slow-roasted ragi flour hand-rolled with pure A2 ghee, organic jaggery, roasted cashews, almonds, and cardamom.",
      benefits: "Wholesome iron- and calcium-rich sweet treat for kids and adults — zero refined white sugar.",
      packOptions: [
        { label: "250 g Box", kg: 0.25 },
        { label: "500 g Gift Box", kg: 0.5 },
        { label: "1 kg Family Box", kg: 1 },
        { label: "5 kg Festive Bulk", kg: 5 }
      ]
    }
  ]
};

// Paste exported SEASONAL_OVERRIDES from Admin Mode here to publish new seasonal prices globally:
const SEASONAL_OVERRIDES = null;

const ADMIN_SESSION_KEY = "mf_admin_unlocked_v1";
const ADMIN_SAVED_PRICES_KEY = "mf_admin_published_overrides_v1";

function isAdminUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get("admin") === "1" || window.location.hash === "#admin";
  } catch (e) {
    return false;
  }
}

function isAdminUnlocked() {
  try {
    return sessionStorage.getItem(ADMIN_SESSION_KEY) === "1";
  } catch (e) {
    return false;
  }
}

function applyOverrides(base, ov) {
  if (!ov || typeof ov !== "object") return base;
  if (ov.seasonLabel) base.seasonLabel = ov.seasonLabel;
  if (typeof ov.whatsappNumber === "string") base.whatsappNumber = ov.whatsappNumber;
  if (typeof ov.imageBaseUrl === "string") base.imageBaseUrl = ov.imageBaseUrl;
  if (ov.logoImage) base.logoImage = ov.logoImage;
  if (ov.heroImage) base.heroImage = ov.heroImage;
  if (ov.deliveryBaseFee !== undefined && ov.deliveryBaseFee !== null) base.deliveryBaseFee = Number(ov.deliveryBaseFee);
  if (ov.deliveryPerKg !== undefined && ov.deliveryPerKg !== null) base.deliveryPerKg = Number(ov.deliveryPerKg);
  if (ov.freeDeliveryAbove !== undefined) {
    base.freeDeliveryAbove = ov.freeDeliveryAbove === "" || ov.freeDeliveryAbove === null ? null : Number(ov.freeDeliveryAbove);
  }
  if (typeof ov.orderSyncUrl === "string") base.orderSyncUrl = ov.orderSyncUrl;
  if (ov.products && Array.isArray(ov.products) && ov.products.length > 0) {
    base.products = ov.products.map((p) => ({
      ...p,
      tags: Array.isArray(p.tags) ? p.tags.slice() : ["Gluten-Free"],
      packOptions: Array.isArray(p.packOptions) ? p.packOptions.map((o) => ({ ...o })) : [{ label: "1 kg Pouch", kg: 1 }]
    }));
  } else {
    base.products.forEach((p) => {
      if (ov.prices && ov.prices[p.id] !== undefined) p.pricePerKg = ov.prices[p.id];
      if (ov.images && ov.images[p.id]) p.image = ov.images[p.id];
    });
  }
  if (ov.socialLinks && Array.isArray(ov.socialLinks)) {
    ov.socialLinks.forEach((sl) => {
      const target = base.socialLinks.find((x) => x.id === sl.id);
      if (target) {
        if (sl.label) target.label = sl.label;
        if (sl.handle) target.handle = sl.handle;
        if (sl.url) target.url = sl.url;
      }
    });
  }
  if (ov.socialPosts && Array.isArray(ov.socialPosts)) {
    base.socialPosts = ov.socialPosts.map((p) => ({ ...p }));
  }
  return base;
}

function loadConfig() {
  const published = applyOverrides(structuredClone(DEFAULT_CATALOG_CONFIG), SEASONAL_OVERRIDES);
  try {
    const saved = localStorage.getItem(ADMIN_SAVED_PRICES_KEY);
    return saved ? applyOverrides(published, JSON.parse(saved)) : published;
  } catch (e) {
    return published;
  }
}

let config = loadConfig();

const CART_STORAGE_KEY = "mf_shopping_cart_v1";

function loadSavedCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

const state = {
  activeTab: "all",
  selectedCategories: new Set(),
  selectedMoq: "all",
  selectedTags: new Set(),
  minPrice: null,
  maxPrice: null,
  search: "",
  sort: "featured",
  viewMode: "grid-3",
  likedPosts: new Set(),
  cart: loadSavedCart()
};

function saveCartToStorage() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
  } catch (e) {}
}

function roundMoney(n) {
  return Math.round(Number(n) * 100) / 100;
}

function calculateDeliveryCharge(totalKg, pricedSubtotal) {
  if (!totalKg || totalKg <= 0) return 0;
  const freeThresh = config.freeDeliveryAbove !== null && config.freeDeliveryAbove !== "" ? Number(config.freeDeliveryAbove) : null;
  if (freeThresh && freeThresh > 0 && pricedSubtotal >= freeThresh) return 0;
  const base = Math.max(0, Number(config.deliveryBaseFee || 0));
  const perKg = Math.max(0, Number(config.deliveryPerKg || 0));
  return roundMoney(base + totalKg * perKg);
}

function resolveImageUrl(imgPath) {
  if (!imgPath) return "";
  if (/^(https?:|data:|\/)/i.test(imgPath)) return imgPath;
  const base = config.imageBaseUrl || "";
  return base + imgPath;
}

function formatINR(val) {
  return "₹" + Number(val).toLocaleString("en-IN", { maximumFractionDigits: 2 });
}

function getCategoryLabel(cat) {
  if (cat === "grains") return "Whole Millet Grains · Min 20 kg";
  if (cat === "flours") return "Millet Suji & Flours";
  if (cat === "snacks") return "Traditional Millet Snacks";
  return cat ? cat.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) : "Specialty Millet";
}

function getCategoryTabTitle(cat) {
  if (cat === "grains") return "Millet Grains — 20kg Min";
  if (cat === "flours") return "Millet Suji & Flours";
  if (cat === "snacks") return "Muruku & Ragi Laddu";
  return cat ? cat.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) : "Other";
}

function renderDynamicTaxonomy() {
  const total = config.products.length;
  const heroBtn = document.getElementById("mfHeroShopBtn");
  if (heroBtn) heroBtn.textContent = `Shop All ${total} Products ↓`;
  const wsBtn = document.getElementById("mfWholesaleShopBtn");
  if (wsBtn) wsBtn.textContent = `Browse All ${total} Products`;

  const catCounts = new Map();
  config.products.forEach((p) => {
    const c = p.category || "custom";
    catCounts.set(c, (catCounts.get(c) || 0) + 1);
  });

  const tabsWrap = document.getElementById("mfCategoryTabs");
  if (tabsWrap) {
    const pills = [
      `<button type="button" class="mf-cat-pill ${state.activeTab === "all" ? "active" : ""}" data-cat="all">All Products (${total})</button>`
    ];
    for (const [cat, cnt] of catCounts.entries()) {
      pills.push(
        `<button type="button" class="mf-cat-pill ${state.activeTab === cat ? "active" : ""}" data-cat="${escHtml(cat)}">${escHtml(getCategoryTabTitle(cat))} (${cnt})</button>`
      );
    }
    tabsWrap.innerHTML = pills.join("");
    tabsWrap.querySelectorAll(".mf-cat-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        tabsWrap.querySelectorAll(".mf-cat-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.activeTab = btn.dataset.cat;
        renderProducts();
      });
    });
  }

  const sbCat = document.getElementById("mfSidebarCatList");
  if (sbCat) {
    sbCat.innerHTML = Array.from(catCounts.entries())
      .map(
        ([cat, cnt]) => `
        <label class="mf-check-label">
          <span class="mf-check-left"><input type="checkbox" class="mf-filter-cat" value="${escHtml(cat)}" ${state.selectedCategories.has(cat) ? "checked" : ""} /> ${escHtml(getCategoryTabTitle(cat))}</span>
          <span class="mf-check-count">${cnt}</span>
        </label>
      `
      )
      .join("");
    sbCat.querySelectorAll(".mf-filter-cat").forEach((cb) => {
      cb.addEventListener("change", () => {
        if (cb.checked) state.selectedCategories.add(cb.value);
        else state.selectedCategories.delete(cb.value);
        renderProducts();
      });
    });
  }

  const bulkCnt = config.products.filter((p) => p.minKg >= 20).length;
  const retailCnt = total - bulkCnt;
  const sbMoq = document.getElementById("mfSidebarMoqList");
  if (sbMoq) {
    sbMoq.innerHTML = `
      <label class="mf-check-label">
        <span class="mf-check-left"><input type="radio" name="mfMoq" value="all" ${state.selectedMoq === "all" ? "checked" : ""} /> All Pack Sizes</span>
        <span class="mf-check-count">${total}</span>
      </label>
      <label class="mf-check-label">
        <span class="mf-check-left"><input type="radio" name="mfMoq" value="bulk20" ${state.selectedMoq === "bulk20" ? "checked" : ""} /> Min. 20 kg Bulk (Grains)</span>
        <span class="mf-check-count">${bulkCnt}</span>
      </label>
      <label class="mf-check-label">
        <span class="mf-check-left"><input type="radio" name="mfMoq" value="retail" ${state.selectedMoq === "retail" ? "checked" : ""} /> Retail &amp; Family Packs</span>
        <span class="mf-check-count">${retailCnt}</span>
      </label>
    `;
    sbMoq.querySelectorAll('input[name="mfMoq"]').forEach((rb) => {
      rb.addEventListener("change", () => {
        state.selectedMoq = rb.value;
        renderProducts();
      });
    });
  }

  const tagCounts = new Map();
  config.products.forEach((p) => {
    (p.tags || []).forEach((t) => tagCounts.set(t, (tagCounts.get(t) || 0) + 1));
  });
  const sbTag = document.getElementById("mfSidebarTagList");
  if (sbTag) {
    sbTag.innerHTML = Array.from(tagCounts.entries())
      .map(
        ([tag, cnt]) => `
        <label class="mf-check-label">
          <span class="mf-check-left"><input type="checkbox" class="mf-filter-tag" value="${escHtml(tag)}" ${state.selectedTags.has(tag) ? "checked" : ""} /> ${escHtml(tag)}</span>
          <span class="mf-check-count">${cnt}</span>
        </label>
      `
      )
      .join("");
    sbTag.querySelectorAll(".mf-filter-tag").forEach((cb) => {
      cb.addEventListener("change", () => {
        if (cb.checked) state.selectedTags.add(cb.value);
        else state.selectedTags.delete(cb.value);
        renderProducts();
      });
    });
  }
}

function showToast(msg) {
  const el = document.getElementById("mfToast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
}

function getFilteredProducts() {
  let list = config.products.slice();

  if (state.activeTab !== "all") {
    list = list.filter((p) => p.category === state.activeTab);
  }
  if (state.selectedCategories.size > 0) {
    list = list.filter((p) => state.selectedCategories.has(p.category));
  }
  if (state.selectedMoq === "bulk20") {
    list = list.filter((p) => p.minKg >= 20);
  } else if (state.selectedMoq === "retail") {
    list = list.filter((p) => p.minKg < 20);
  }
  if (state.selectedTags.size > 0) {
    list = list.filter((p) => {
      for (const t of state.selectedTags) {
        if (!p.tags.includes(t)) return false;
      }
      return true;
    });
  }
  if (state.search.trim()) {
    const q = state.search.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.regional.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }
  if (state.minPrice !== null || state.maxPrice !== null) {
    list = list.filter((p) => {
      if (p.pricePerKg === null) return false;
      if (state.minPrice !== null && p.pricePerKg < state.minPrice) return false;
      if (state.maxPrice !== null && p.pricePerKg > state.maxPrice) return false;
      return true;
    });
  }

  if (state.sort === "az") {
    list.sort((a, b) => a.name.localeCompare(b.name));
  } else if (state.sort === "za") {
    list.sort((a, b) => b.name.localeCompare(a.name));
  } else if (state.sort === "price-asc") {
    list.sort((a, b) => (a.pricePerKg ?? 999999) - (b.pricePerKg ?? 999999));
  } else if (state.sort === "price-desc") {
    list.sort((a, b) => (b.pricePerKg ?? -1) - (a.pricePerKg ?? -1));
  } else if (state.sort === "moq-desc") {
    list.sort((a, b) => b.minKg - a.minKg);
  }

  return list;
}

function renderSeasonUI() {
  const pill = document.getElementById("mfSeasonBadge");
  if (pill) pill.textContent = config.seasonLabel;
  const heroImg = document.getElementById("mfHeroImg");
  if (heroImg) heroImg.src = resolveImageUrl(config.heroImage || "hero-millet-friends.jpg");
  const logoImg = document.getElementById("mfLogoImg");
  if (logoImg) logoImg.src = resolveImageUrl(config.logoImage || "millet-friends-logo.jpg");
}

function renderProducts() {
  const grid = document.getElementById("mfProductGrid");
  const countEl = document.getElementById("mfResultCount");
  if (!grid) return;

  grid.className = "mf-product-grid";
  if (state.viewMode === "grid-4") grid.classList.add("cols-4");
  if (state.viewMode === "list") grid.classList.add("list-view");

  const items = getFilteredProducts();
  countEl.textContent = `Showing ${items.length} of ${config.products.length} products`;

  if (items.length === 0) {
    grid.innerHTML = `
      <div class="mf-empty-state">
        <h3 style="margin:0 0 8px;font-family:var(--mf-font-display);color:var(--mf-forest);">No matching millet products found</h3>
        <p style="margin:0 0 16px;color:var(--mf-muted);">Try clearing your search or price filters to view all 17 Millet Friends products.</p>
        <button type="button" class="mf-btn mf-btn-primary" onclick="resetAllFilters()">Show All Products</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = items
    .map((p) => {
      const isGrain = p.minKg >= 20;
      const defaultPack = p.packOptions[0];
      const hasPrice = p.pricePerKg !== null && !Number.isNaN(Number(p.pricePerKg)) && Number(p.pricePerKg) > 0;
      const packTotal = hasPrice ? Number(p.pricePerKg) * defaultPack.kg : null;

      return `
        <article class="mf-card" data-product-id="${p.id}">
          <div class="mf-card-media">
            <img src="${resolveImageUrl(p.image)}" alt="${p.name} — Millet Friends" loading="lazy" />
            <div class="mf-badge-stack">
              <span class="mf-badge ${isGrain ? "mf-badge-moq" : "mf-badge-cat"}">${p.badge}</span>
              ${isGrain ? '<span class="mf-badge mf-badge-cat">Whole Grain</span>' : ""}
            </div>
            <button type="button" class="mf-quick-view-btn" onclick="openQuickView('${p.id}')">Quick View</button>
          </div>
          <div class="mf-card-body">
            <div class="mf-card-cat">${getCategoryLabel(p.category)}</div>
            <h3 class="mf-card-title">${p.name}</h3>
            <div class="mf-card-regional">${p.regional}</div>
            <p class="mf-card-desc">${p.shortDesc}</p>

            <div class="mf-price-box" id="price-box-${p.id}">
              ${
                hasPrice
                  ? `<div>
                      <div class="mf-price-main" id="card-total-${p.id}">${formatINR(packTotal)}</div>
                      <div class="mf-price-unit">${formatINR(p.pricePerKg)} / kg · Seasonal Rate</div>
                    </div>`
                  : `<div>
                      <div class="mf-price-seasonal">Custom Seasonal Rate</div>
                      <div class="mf-price-unit">Updated every harvest season</div>
                    </div>`
              }
              <span class="mf-badge" style="background:var(--mf-oat);color:var(--mf-ink);box-shadow:none;">
                ${isGrain ? "Min 20 kg" : "Fresh Pack"}
              </span>
            </div>

            <div class="mf-card-controls">
              <select class="mf-pack-select" id="pack-${p.id}" aria-label="Select pack size for ${p.name}" onchange="updateCardPreview('${p.id}')">
                ${p.packOptions
                  .map((opt, idx) => `<option value="${idx}">${opt.label}</option>`)
                  .join("")}
              </select>
              <div class="mf-qty-stepper" aria-label="Quantity selector">
                <button type="button" onclick="stepCardQty('${p.id}', -1)" aria-label="Decrease quantity">−</button>
                <input type="number" id="qty-${p.id}" value="1" min="1" max="500" onchange="updateCardPreview('${p.id}')" aria-label="Pack quantity" />
                <button type="button" onclick="stepCardQty('${p.id}', 1)" aria-label="Increase quantity">+</button>
              </div>
            </div>

            <button type="button" class="mf-add-btn" id="add-btn-${p.id}" onclick="addToCartFromCard('${p.id}')">
              ${isGrain ? "Add Bulk Order (≥ 20 kg)" : "Add to Order List"}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderSocialSection() {
  const linksWrap = document.getElementById("mfSocialLinks");
  const grid = document.getElementById("mfSocialGrid");
  if (linksWrap) {
    linksWrap.innerHTML = config.socialLinks
      .map(
        (s) => `
        <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="mf-social-pill">
          <span>${s.icon}</span>
          <span>${s.label}</span>
        </a>
      `
      )
      .join("");
  }
  if (grid) {
    grid.innerHTML = config.socialPosts
      .map((post) => {
        const liked = state.likedPosts.has(post.id);
        const count = post.likes + (liked ? 1 : 0);
        return `
          <article class="mf-social-card">
            <div class="mf-social-top">
              <div class="mf-social-author">
                <div class="mf-social-avatar">MF</div>
                <div>
                  <div class="mf-social-handle">${post.handle}</div>
                  <div class="mf-social-date">${post.date}</div>
                </div>
              </div>
              <span class="mf-social-platform">${post.platform}</span>
            </div>
            <div class="mf-social-media">
              <img src="${resolveImageUrl(post.image)}" alt="${post.platform} post — Millet Friends" loading="lazy" />
            </div>
            <div class="mf-social-body">
              <p class="mf-social-caption">${post.caption}</p>
              <div class="mf-social-tags">${post.tags}</div>
              <div class="mf-social-actions">
                <button type="button" class="mf-social-like-btn ${liked ? "liked" : ""}" onclick="togglePostLike('${post.id}')">
                  ${liked ? "♥" : "♡"} ${count} Likes
                </button>
                <a href="${post.url}" target="_blank" rel="noopener noreferrer" class="mf-social-link-btn">View on ${post.platform} ↗</a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }
}

function togglePostLike(postId) {
  if (state.likedPosts.has(postId)) state.likedPosts.delete(postId);
  else state.likedPosts.add(postId);
  renderSocialSection();
}

function updateCardPreview(productId) {
  const p = config.products.find((x) => x.id === productId);
  if (!p) return;
  const packSelect = document.getElementById(`pack-${productId}`);
  const qtyInput = document.getElementById(`qty-${productId}`);
  const totalEl = document.getElementById(`card-total-${productId}`);
  let qty = parseInt(qtyInput.value, 10);
  if (Number.isNaN(qty) || qty < 1) qty = 1;
  qtyInput.value = qty;

  if (totalEl && p.pricePerKg) {
    const pack = p.packOptions[parseInt(packSelect.value, 10)] || p.packOptions[0];
    const lineTotal = Number(p.pricePerKg) * pack.kg * qty;
    totalEl.textContent = formatINR(lineTotal);
  }
}

function stepCardQty(productId, delta) {
  const qtyInput = document.getElementById(`qty-${productId}`);
  if (!qtyInput) return;
  const next = Math.max(1, (parseInt(qtyInput.value, 10) || 1) + delta);
  qtyInput.value = next;
  updateCardPreview(productId);
}

function addToCartFromCard(productId) {
  const p = config.products.find((x) => x.id === productId);
  if (!p) return;
  const packSelect = document.getElementById(`pack-${productId}`);
  const qtyInput = document.getElementById(`qty-${productId}`);
  const packIdx = packSelect ? parseInt(packSelect.value, 10) : 0;
  const pack = p.packOptions[packIdx] || p.packOptions[0];
  const qty = Math.max(1, parseInt(qtyInput ? qtyInput.value : "1", 10) || 1);

  addCartItem(p, pack, qty);

  const btn = document.getElementById(`add-btn-${productId}`);
  if (btn) {
    const orig = btn.textContent;
    btn.classList.add("added");
    btn.textContent = "Added to Order ✓";
    setTimeout(() => {
      btn.classList.remove("added");
      btn.textContent = orig;
    }, 1100);
  }
}

function addCartItem(product, pack, qty) {
  const totalKg = roundMoney(pack.kg * qty);
  if (product.minKg >= 20 && totalKg < 20) {
    showToast(`Minimum order for ${product.name} is 20 kg.`);
    return;
  }
  const key = `${product.id}__${pack.label}`;
  const existing = state.cart.find((item) => item.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      key,
      productId: product.id,
      name: product.name,
      image: product.image,
      packLabel: pack.label,
      packKg: pack.kg,
      minKg: product.minKg,
      qty
    });
  }
  saveCartToStorage();
  renderCart();
  showToast(`Added ${qty} × ${pack.label} of ${product.name}`);
}

function updateCartItemQty(key, delta) {
  const item = state.cart.find((c) => c.key === key);
  if (!item) return;
  const nextQty = item.qty + delta;
  if (nextQty <= 0) {
    state.cart = state.cart.filter((c) => c.key !== key);
  } else {
    const nextKg = roundMoney(item.packKg * nextQty);
    if (item.minKg >= 20 && nextKg < 20) {
      showToast(`Minimum order for ${item.name} is 20 kg.`);
      return;
    }
    item.qty = nextQty;
  }
  saveCartToStorage();
  renderCart();
}

function removeCartItem(key) {
  state.cart = state.cart.filter((c) => c.key !== key);
  saveCartToStorage();
  renderCart();
}

function renderCart() {
  const badge = document.getElementById("mfCartCount");
  const container = document.getElementById("mfCartItems");
  const summaryEl = document.getElementById("mfCartSummary");

  const totalUnits = state.cart.reduce((s, i) => s + i.qty, 0);
  if (badge) badge.textContent = totalUnits;
  if (!container || !summaryEl) return;

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div style="text-align:center;padding:38px 12px;color:var(--mf-muted);">
        <p style="font-size:36px;margin:0 0 8px;">🌾</p>
        <p style="font-weight:700;color:var(--mf-ink);margin:0 0 6px;">Your Millet Order List is empty</p>
        <p style="font-size:13px;margin:0;">Add whole millet grains (20 kg min), flours, suji, or snacks to build your seasonal order or quote.</p>
      </div>
    `;
    summaryEl.innerHTML = `
      <div class="mf-summary-row"><span>Total Weight</span><strong>0 kg</strong></div>
      <div class="mf-summary-row"><span>Delivery Charges</span><span>₹0</span></div>
      <div class="mf-summary-row total"><span>Total Price</span><span>₹0</span></div>
    `;
    return;
  }

  let totalKg = 0;
  let pricedSubtotal = 0;
  let hasUnpriced = false;

  container.innerHTML = state.cart
    .map((item) => {
      const prod = config.products.find((p) => p.id === item.productId);
      const rate = prod && prod.pricePerKg !== null && Number(prod.pricePerKg) > 0 ? Number(prod.pricePerKg) : null;
      const lineKg = roundMoney(item.packKg * item.qty);
      totalKg = roundMoney(totalKg + lineKg);
      const lineCost = rate !== null ? roundMoney(rate * lineKg) : null;
      if (lineCost !== null) pricedSubtotal = roundMoney(pricedSubtotal + lineCost);
      else hasUnpriced = true;

      return `
        <div class="mf-cart-item">
          <img src="${resolveImageUrl(item.image)}" alt="${escHtml(item.name)}" />
          <div>
            <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
              <strong style="font-size:14px;color:var(--mf-ink);">${escHtml(item.name)}</strong>
              <button type="button" onclick="removeCartItem('${escHtml(item.key)}')" style="border:none;background:none;color:var(--mf-muted);cursor:pointer;font-size:16px;" aria-label="Remove item">×</button>
            </div>
            <div style="font-size:12px;color:var(--mf-muted);margin:2px 0 6px;">
              ${escHtml(item.packLabel)} × ${item.qty} = <strong>${lineKg} kg</strong>${rate !== null ? ` · ${formatINR(rate)}/kg` : ""}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div class="mf-qty-stepper">
                <button type="button" onclick="updateCartItemQty('${escHtml(item.key)}', -1)">−</button>
                <input type="text" readonly value="${item.qty}" aria-label="Quantity" />
                <button type="button" onclick="updateCartItemQty('${escHtml(item.key)}', 1)">+</button>
              </div>
              <span style="font-weight:700;font-size:13.5px;color:var(--mf-forest);">
                ${lineCost !== null ? formatINR(lineCost) : "Seasonal Quote"}
              </span>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  const deliveryCharge = calculateDeliveryCharge(totalKg, pricedSubtotal);
  const grandTotal = roundMoney(pricedSubtotal + deliveryCharge);
  const totalKgDisplay = totalKg.toFixed(2).replace(/\.?0+$/, "");
  const deliveryBreakdown =
    deliveryCharge === 0
      ? "FREE Delivery"
      : `${formatINR(deliveryCharge)} (${formatINR(config.deliveryBaseFee || 0)} + ${formatINR(config.deliveryPerKg || 0)}/kg)`;

  let subtotalText = "Custom Seasonal Quote";
  if (pricedSubtotal > 0) {
    subtotalText = formatINR(pricedSubtotal) + (hasUnpriced ? " + Quote Items" : "");
  }

  let grandTotalText = "";
  if (pricedSubtotal > 0 && !hasUnpriced) {
    grandTotalText = formatINR(grandTotal);
  } else if (pricedSubtotal > 0 && hasUnpriced) {
    grandTotalText = `${formatINR(grandTotal)} + Quote Items`;
  } else {
    grandTotalText = deliveryCharge > 0 ? `${formatINR(deliveryCharge)} Delivery + Seasonal Quote` : "Custom Seasonal Quote";
  }

  summaryEl.innerHTML = `
    <div class="mf-summary-row">
      <span>Selected Items &amp; Weight</span>
      <strong>${state.cart.length} item(s) · ${totalKgDisplay} kg</strong>
    </div>
    <div class="mf-summary-row">
      <span>Items Subtotal</span>
      <strong>${subtotalText}</strong>
    </div>
    <div class="mf-summary-row">
      <span>Delivery Charges</span>
      <strong>${deliveryBreakdown}</strong>
    </div>
    <div class="mf-summary-row total">
      <span>Total Price (incl. Delivery)</span>
      <span>${grandTotalText}</span>
    </div>
  `;

  const hintEl = document.getElementById("mfCartAccountHint");
  if (hintEl) {
    const acct = getCurrentCustomer();
    hintEl.innerHTML = acct
      ? `✅ Signed in as <strong>${escHtml(acct.name)}</strong> (${escHtml(acct.phone)}). Proceed to Checkout to review address &amp; place order.`
      : `👤 Orders are placed through your <strong>Customer Account</strong> (like Flipkart / Amazon) so you can always view your Order Number &amp; live tracking.`;
  }
}

const CUSTOMER_ORDERS_KEY = "mf_customer_orders_v1";
let adminOrdersCache = [];

function getLocalOrders() {
  try {
    const raw = localStorage.getItem(CUSTOMER_ORDERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveLocalOrders(list) {
  const sanitized = (Array.isArray(list) ? list : []).slice(0, 100);
  try {
    localStorage.setItem(CUSTOMER_ORDERS_KEY, JSON.stringify(sanitized));
  } catch (e) {
    try {
      // Trim older items if storage quota is tight
      localStorage.setItem(CUSTOMER_ORDERS_KEY, JSON.stringify(sanitized.slice(0, 20)));
    } catch (e2) {}
  }
}

function getCustomerFormDetails() {
  return {
    name: (document.getElementById("mfCustomerName")?.value || "").trim(),
    phone: (document.getElementById("mfCustomerPhone")?.value || "").trim(),
    email: (document.getElementById("mfCustomerEmail")?.value || "").trim(),
    address: (document.getElementById("mfCustomerCity")?.value || "").trim(),
    notes: (document.getElementById("mfCustomerNotes")?.value || "").trim()
  };
}

const CUSTOMER_ACCOUNTS_KEY = "mf_customer_accounts_v1";
const CUSTOMER_SESSION_KEY = "mf_customer_session_v1";
const ORDER_STEPS = ["New", "Quoted", "Confirmed", "Dispatched", "Completed"];
let lastPlacedOrder = null;
let pendingCheckoutAfterAuth = false;
let selectedCustomerOrderId = null;

function buildOrderPayload(customer, paymentMethod = "Cash on Delivery / Pay on Dispatch") {
  let totalKg = 0;
  let pricedSubtotal = 0;
  let hasUnpriced = false;
  const items = state.cart.map((item) => {
    const prod = config.products.find((p) => p.id === item.productId);
    const rate = prod && prod.pricePerKg !== null && Number(prod.pricePerKg) > 0 ? Number(prod.pricePerKg) : null;
    const lineKg = roundMoney(item.packKg * item.qty);
    totalKg = roundMoney(totalKg + lineKg);
    const lineCost = rate !== null ? roundMoney(rate * lineKg) : null;
    if (lineCost !== null) pricedSubtotal = roundMoney(pricedSubtotal + lineCost);
    else hasUnpriced = true;
    return {
      productId: item.productId,
      name: item.name,
      image: item.image && !String(item.image).startsWith("data:") ? item.image : "",
      packLabel: item.packLabel,
      packKg: item.packKg,
      qty: item.qty,
      totalKg: lineKg,
      ratePerKg: rate,
      lineTotal: lineCost
    };
  });

  const deliveryCharge = calculateDeliveryCharge(totalKg, pricedSubtotal);
  const grandTotal = pricedSubtotal > 0 ? roundMoney(pricedSubtotal + deliveryCharge) : null;
  const acct = getCurrentCustomer();

  return {
    id: "MF-" + Date.now().toString().slice(-6),
    createdAt: new Date().toISOString(),
    status: "New",
    paymentMethod,
    trackingNote: "Order placed! Our Rajendranagar, Hyderabad team will confirm packing & dispatch shortly.",
    customerAccountId: acct ? acct.id : null,
    seasonLabel: config.seasonLabel,
    customer,
    items,
    totalKg,
    subtotal: pricedSubtotal > 0 ? pricedSubtotal : null,
    deliveryCharge,
    estimatedTotal: grandTotal,
    hasUnpriced
  };
}

async function persistCustomerOrder(order) {
  const existing = getLocalOrders();
  existing.unshift(order);
  saveLocalOrders(existing);

  // 1. Save to local server (/api/orders) when running locally
  try {
    await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order)
    });
  } catch (e) {}

  // 2. Save to Cloud Order Sync (Google Apps Script / Webhook) when configured
  if (config.orderSyncUrl && config.orderSyncUrl.trim()) {
    try {
      await fetch(config.orderSyncUrl.trim(), {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "createOrder", order })
      });
    } catch (e) {}
  }
}

function buildOrderMessage(orderObj) {
  if (orderObj) {
    const lines = [
      `Hello Millet Friends! Order #${orderObj.id}:`,
      "",
      ...(orderObj.items || []).map((it, idx) => `${idx + 1}. ${it.name} — ${it.qty} × ${it.packLabel} (${it.totalKg} kg) [${it.lineTotal !== null ? formatINR(it.lineTotal) : "Seasonal Quote"}]`),
      "",
      `Total Weight: ${orderObj.totalKg} kg`,
      `Items Subtotal: ${orderObj.subtotal !== null ? formatINR(orderObj.subtotal) : "Custom Seasonal Quote"}`,
      `Delivery Charges: ${orderObj.deliveryCharge === 0 ? "FREE" : formatINR(orderObj.deliveryCharge)}`,
      `Total Price (incl. Delivery): ${orderObj.estimatedTotal !== null ? formatINR(orderObj.estimatedTotal) : formatINR(orderObj.deliveryCharge || 0) + " Delivery + Seasonal Quote"}`,
      `Payment Mode: ${orderObj.paymentMethod || "COD / Pay on Dispatch"}`,
      "",
      `Name: ${orderObj.customer?.name || "N/A"}`,
      `Phone: ${orderObj.customer?.phone || "N/A"}`,
      orderObj.customer?.email ? `Email: ${orderObj.customer.email}` : null,
      `Delivery Address: ${orderObj.customer?.address || "N/A"}`,
      orderObj.customer?.notes ? `Notes: ${orderObj.customer.notes}` : null
    ];
    return lines.filter((l) => l !== null).join("\n");
  }
  const acct = getCurrentCustomer();
  const lines = [`Hello Millet Friends! Cart Summary (${config.seasonLabel}):`, ""];
  let totalKg = 0;
  let pricedSubtotal = 0;
  let hasUnpriced = false;
  state.cart.forEach((item, idx) => {
    const prod = config.products.find((p) => p.id === item.productId);
    const rate = prod && prod.pricePerKg !== null && Number(prod.pricePerKg) > 0 ? Number(prod.pricePerKg) : null;
    const kg = roundMoney(item.packKg * item.qty);
    totalKg = roundMoney(totalKg + kg);
    const cost = rate !== null ? roundMoney(rate * kg) : null;
    if (cost !== null) pricedSubtotal = roundMoney(pricedSubtotal + cost);
    else hasUnpriced = true;
    lines.push(`${idx + 1}. ${item.name} — ${item.qty} × ${item.packLabel} (${kg} kg) [${cost !== null ? formatINR(cost) : "Seasonal Quote"}]`);
  });
  const deliv = calculateDeliveryCharge(totalKg, pricedSubtotal);
  lines.push(
    "",
    `Total Weight: ${totalKg} kg`,
    `Items Subtotal: ${pricedSubtotal > 0 ? formatINR(pricedSubtotal) + (hasUnpriced ? " + Quote Items" : "") : "Custom Seasonal Quote"}`,
    `Delivery Charges: ${deliv === 0 ? "FREE" : formatINR(deliv)}`,
    `Total Price: ${pricedSubtotal > 0 ? formatINR(roundMoney(pricedSubtotal + deliv)) : formatINR(deliv) + " Delivery + Seasonal Quote"}`
  );
  if (acct) lines.push("", `Account: ${acct.name} (${acct.phone})`, `Address: ${acct.address}`);
  return lines.join("\n");
}

function proceedToCheckout() {
  if (state.cart.length === 0) {
    showToast("Your cart is empty. Add millet products first!");
    return;
  }
  const acct = getCurrentCustomer();
  toggleCart(false);
  if (!acct) {
    pendingCheckoutAfterAuth = true;
    openCustomerPortal("account");
    showToast("Please Sign In or Create Account to proceed to Checkout.");
    return;
  }
  openCheckoutModal();
}

function openCheckoutModal() {
  const acct = getCurrentCustomer();
  if (!acct) {
    proceedToCheckout();
    return;
  }
  const modal = document.getElementById("mfCheckoutModal");
  const subEl = document.getElementById("mfCheckoutUserSub");
  const body = document.getElementById("mfCheckoutBody");
  if (!modal || !body) return;
  if (subEl) subEl.textContent = `Signed in as ${acct.name} (${acct.phone})`;

  let totalKg = 0;
  let pricedSubtotal = 0;
  let hasUnpriced = false;
  const itemRows = state.cart
    .map((item) => {
      const prod = config.products.find((p) => p.id === item.productId);
      const rate = prod && prod.pricePerKg !== null && Number(prod.pricePerKg) > 0 ? Number(prod.pricePerKg) : null;
      const lineKg = roundMoney(item.packKg * item.qty);
      totalKg = roundMoney(totalKg + lineKg);
      const lineCost = rate !== null ? roundMoney(rate * lineKg) : null;
      if (lineCost !== null) pricedSubtotal = roundMoney(pricedSubtotal + lineCost);
      else hasUnpriced = true;
      return `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid var(--mf-oat);">
          <div style="display:flex;align-items:center;gap:10px;">
            <img src="${resolveImageUrl(item.image)}" alt="${escHtml(item.name)}" style="width:46px;height:46px;border-radius:8px;object-fit:cover;border:1px solid var(--mf-border);" />
            <div>
              <strong style="font-size:13.5px;display:block;">${escHtml(item.name)}</strong>
              <span style="font-size:12px;color:var(--mf-muted);">${escHtml(item.packLabel)} × ${item.qty} (${lineKg} kg)${rate ? ` · ${formatINR(rate)}/kg` : ""}</span>
            </div>
          </div>
          <strong style="font-size:13.5px;color:var(--mf-forest);white-space:nowrap;">${lineCost !== null ? formatINR(lineCost) : "Seasonal Quote"}</strong>
        </div>
      `;
    })
    .join("");

  const deliv = calculateDeliveryCharge(totalKg, pricedSubtotal);
  const grandTotal = roundMoney(pricedSubtotal + deliv);
  const subtotalDisp = pricedSubtotal > 0 ? formatINR(pricedSubtotal) + (hasUnpriced ? " + Quote" : "") : "Seasonal Quote";
  const grandDisp = pricedSubtotal > 0 ? formatINR(grandTotal) + (hasUnpriced ? " + Quote" : "") : `${formatINR(deliv)} Delivery + Seasonal Quote`;

  body.innerHTML = `
    <div class="mf-checkout-grid">
      <div>
        <div class="mf-checkout-box">
          <h4>1. Delivery Address &amp; Contact</h4>
          <div class="mf-admin-form-grid" style="grid-template-columns:1fr 1fr;margin-bottom:8px;">
            <div>
              <label>Full Name *</label>
              <input type="text" id="mfChkName" value="${escHtml(acct.name)}" style="width:100%;padding:8px;border:1px solid var(--mf-border);border-radius:7px;font-size:13px;" />
            </div>
            <div>
              <label>Mobile Number *</label>
              <input type="tel" id="mfChkPhone" value="${escHtml(acct.phone)}" style="width:100%;padding:8px;border:1px solid var(--mf-border);border-radius:7px;font-size:13px;" />
            </div>
          </div>
          <div style="margin-bottom:8px;">
            <label style="display:block;font-size:11.5px;font-weight:700;margin-bottom:4px;">Delivery Address &amp; Pincode *</label>
            <input type="text" id="mfChkAddress" value="${escHtml(acct.address || "")}" style="width:100%;padding:8px;border:1px solid var(--mf-border);border-radius:7px;font-size:13px;" />
          </div>
          <div class="mf-admin-form-grid" style="grid-template-columns:1fr 1fr;margin-bottom:0;">
            <div>
              <label>Email (Optional)</label>
              <input type="email" id="mfChkEmail" value="${escHtml(acct.email || "")}" style="width:100%;padding:8px;border:1px solid var(--mf-border);border-radius:7px;font-size:13px;" />
            </div>
            <div>
              <label>Delivery Notes (Optional)</label>
              <input type="text" id="mfChkNotes" placeholder="e.g., Morning 8 AM delivery" style="width:100%;padding:8px;border:1px solid var(--mf-border);border-radius:7px;font-size:13px;" />
            </div>
          </div>
        </div>

        <div class="mf-checkout-box">
          <h4>2. Review Order Items (${state.cart.length})</h4>
          ${itemRows}
        </div>

        <div class="mf-checkout-box" style="margin-bottom:0;">
          <h4>3. Payment Method</h4>
          <label class="mf-pay-option" style="border-color:var(--mf-forest);background:var(--mf-forest-soft);">
            <input type="radio" name="mfPayMode" value="Cash on Delivery (COD)" checked />
            <div>
              <strong>Cash on Delivery (COD)</strong>
              <div style="font-size:11.5px;color:var(--mf-muted);font-weight:500;">Pay in cash when your Millet Friends order is delivered. (Online/UPI options coming soon.)</div>
            </div>
          </label>
        </div>
      </div>

      <div class="mf-checkout-box" style="background:var(--mf-white);position:sticky;top:16px;">
        <h4>Price Details</h4>
        <div class="mf-summary-row"><span>Total Weight</span><strong>${totalKg} kg</strong></div>
        <div class="mf-summary-row"><span>Items Price (${state.cart.length} items)</span><strong>${subtotalDisp}</strong></div>
        <div class="mf-summary-row"><span>Delivery Charges</span><strong>${deliv === 0 ? "FREE" : formatINR(deliv)}</strong></div>
        <div class="mf-summary-row total"><span>Total Payable</span><span>${grandDisp}</span></div>
        <button type="button" class="mf-btn mf-btn-primary" style="width:100%;padding:12px;font-size:14px;margin-bottom:8px;" onclick="placeCheckoutOrder(false)">✓ Confirm &amp; Place Order</button>
        <button type="button" class="mf-btn" style="width:100%;padding:10px;font-size:13px;background:var(--mf-forest);color:#fff;" onclick="placeCheckoutOrder(true)">💬 Place Order &amp; Send WhatsApp</button>
      </div>
    </div>
  `;
  modal.classList.add("open");
}

async function placeCheckoutOrder(alsoOpenWhatsApp = false) {
  if (state.cart.length === 0) return;
  const customer = {
    name: (document.getElementById("mfChkName")?.value || "").trim(),
    phone: (document.getElementById("mfChkPhone")?.value || "").trim(),
    email: (document.getElementById("mfChkEmail")?.value || "").trim(),
    address: (document.getElementById("mfChkAddress")?.value || "").trim(),
    notes: (document.getElementById("mfChkNotes")?.value || "").trim()
  };
  if (!customer.name || !customer.phone || !customer.address) {
    showToast("Please enter Full Name, Mobile Number, and Delivery Address.");
    return;
  }
  const payMode = document.querySelector('input[name="mfPayMode"]:checked')?.value || "Cash on Delivery (COD)";
  const order = buildOrderPayload(customer, payMode);
  await persistCustomerOrder(order);
  syncCustomerAccountFromOrder(customer);
  lastPlacedOrder = order;

  if (alsoOpenWhatsApp) {
    const text = encodeURIComponent(buildOrderMessage(order));
    const num = (config.whatsappNumber || "918919168915").replace(/\D/g, "");
    window.open(`https://wa.me/${num}?text=${text}`, "_blank", "noopener");
  }

  state.cart = [];
  saveCartToStorage();
  renderCart();
  closeModal("mfCheckoutModal");
  updateCustomerNavUi();

  // Go directly to Customer Account -> My Orders -> Order Details & Tracking (Flipkart / Amazon style!)
  selectedCustomerOrderId = order.id;
  openCustomerPortal("orders");
  showToast(`Order #${order.id} placed! Viewing Order Details & Live Tracking.`);
}

// ==========================================================================
// CUSTOMER SHOPPING ACCOUNT, MY ORDERS & FLIPKART/AMAZON TRACKING VIEW
// ==========================================================================
function getCustomerAccounts() {
  try {
    const raw = localStorage.getItem(CUSTOMER_ACCOUNTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveCustomerAccounts(list) {
  try {
    localStorage.setItem(CUSTOMER_ACCOUNTS_KEY, JSON.stringify(list));
  } catch (e) {}
}

function getCurrentCustomer() {
  try {
    const id = localStorage.getItem(CUSTOMER_SESSION_KEY);
    if (!id) return null;
    return getCustomerAccounts().find((a) => a.id === id) || null;
  } catch (e) {
    return null;
  }
}

function syncCustomerAccountFromOrder(customer) {
  const acct = getCurrentCustomer();
  if (!acct) return;
  const accounts = getCustomerAccounts();
  const target = accounts.find((a) => a.id === acct.id);
  if (target) {
    if (customer.name) target.name = customer.name;
    if (customer.phone) target.phone = customer.phone;
    if (customer.email) target.email = customer.email;
    if (customer.address) target.address = customer.address;
    saveCustomerAccounts(accounts);
  }
}

function updateCustomerNavUi() {
  const acct = getCurrentCustomer();
  const btn = document.getElementById("mfAccountNavBtn");
  if (btn) {
    if (acct) {
      const firstName = acct.name.split(/\s+/)[0] || "Account";
      btn.classList.add("signed-in");
      btn.textContent = `👤 ${firstName} (${getOrdersForCurrentCustomer().length})`;
    } else {
      btn.classList.remove("signed-in");
      btn.textContent = "👤 Account / Orders";
    }
  }
  const myOrders = getOrdersForCurrentCustomer();
  const countSpan = document.getElementById("mfMyOrdersCount");
  if (countSpan) countSpan.textContent = myOrders.length;
}

function openCustomerAccountHome() {
  selectedCustomerOrderId = null;
  const acct = getCurrentCustomer();
  openCustomerPortal(acct ? "orders" : "account");
}

async function fetchAllKnownOrders() {
  const local = getLocalOrders();
  const map = new Map();
  local.forEach((o) => {
    if (o && o.id) map.set(o.id, o);
  });
  try {
    const res = await fetch("/api/orders", { cache: "no-store" });
    if (res.ok) {
      const remote = await res.json();
      if (Array.isArray(remote)) {
        remote.forEach((o) => {
          if (o && o.id) map.set(o.id, o);
        });
      }
    }
  } catch (e) {}
  if (config.orderSyncUrl && config.orderSyncUrl.trim()) {
    try {
      const res = await fetch(config.orderSyncUrl.trim(), { cache: "no-store" });
      if (res.ok) {
        const cloudOrders = await res.json();
        if (Array.isArray(cloudOrders)) {
          cloudOrders.forEach((o) => {
            if (o && o.id) map.set(o.id, o);
          });
        }
      }
    } catch (e) {}
  }
  return Array.from(map.values()).sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
}

function getOrdersForCurrentCustomer(allOrders) {
  const acct = getCurrentCustomer();
  if (!acct) return [];
  const orders = allOrders || getLocalOrders();
  const cleanPhone = (acct.phone || "").replace(/\D/g, "");
  const cleanEmail = (acct.email || "").trim().toLowerCase();
  return orders.filter((o) => {
    if (o.customerAccountId && o.customerAccountId === acct.id) return true;
    const op = (o.customer?.phone || "").replace(/\D/g, "");
    const oe = (o.customer?.email || "").trim().toLowerCase();
    if (cleanPhone && op && op === cleanPhone) return true;
    if (cleanEmail && oe && oe === cleanEmail) return true;
    return false;
  });
}

function openCustomerPortal(tab = "orders", prefillOrderId = "") {
  const modal = document.getElementById("mfCustomerModal");
  if (!modal) return;
  modal.classList.add("open");
  if (prefillOrderId) {
    selectedCustomerOrderId = prefillOrderId;
  }
  switchCustomerTab(tab);
  if (prefillOrderId && tab === "track") {
    const inp = document.getElementById("mfTrackQueryInput");
    if (inp) inp.value = prefillOrderId;
    searchTrackOrder();
  }
}

function switchCustomerTab(tab) {
  document.querySelectorAll("[data-cust-tab]").forEach((b) => {
    b.classList.toggle("active", b.dataset.custTab === tab);
  });
  document.getElementById("mfCustPanelOrders")?.classList.toggle("active", tab === "orders");
  document.getElementById("mfCustPanelTrack")?.classList.toggle("active", tab === "track");
  document.getElementById("mfCustPanelAccount")?.classList.toggle("active", tab === "account");
  if (tab === "orders") renderMyOrdersTab();
  if (tab === "track") searchTrackOrder();
  if (tab === "account") renderCustomerAccountView();
}

function renderVerticalTimeline(o) {
  const currentIdx = Math.max(0, ORDER_STEPS.indexOf(o.status || "New"));
  const stepMeta = [
    { key: "New", title: "Order Placed", desc: "We received your order at Millet Friends, Rajendranagar." },
    { key: "Quoted", title: "Price Confirmed & Packed", desc: "Seasonal rates verified and order packed fresh." },
    { key: "Confirmed", title: "Order Confirmed", desc: "Ready for dispatch from our Hyderabad hub." },
    { key: "Dispatched", title: "Shipped / Out for Delivery", desc: o.trackingNote || "Handed over to delivery partner." },
    { key: "Completed", title: "Delivered", desc: "Order delivered successfully. Thank you for choosing Millet Friends!" }
  ];

  return `
    <div class="mf-timeline">
      ${stepMeta
        .map((st, i) => {
          const cls = i < currentIdx ? "done" : i === currentIdx ? "current" : "";
          const dot = i < currentIdx ? "✓" : i === currentIdx ? "●" : i + 1;
          return `
            <div class="mf-tl-step ${cls}">
              <div class="mf-tl-dot">${dot}</div>
              <div class="mf-tl-title">${st.title}</div>
              <div class="mf-tl-sub">${i <= currentIdx ? st.desc : "Pending"}</div>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderOrderDetailFull(o, backAction = "selectedCustomerOrderId=null;renderMyOrdersTab();") {
  const dateStr = o.createdAt ? new Date(o.createdAt).toLocaleString("en-IN") : "";
  const deliv = o.deliveryCharge !== undefined ? Number(o.deliveryCharge) : 0;
  const totalDisp =
    o.estimatedTotal !== null && o.estimatedTotal !== undefined
      ? formatINR(o.estimatedTotal) + (o.hasUnpriced ? " + Quote" : "")
      : `${deliv > 0 ? formatINR(deliv) + " Delivery + " : ""}Seasonal Quote`;
  const pillCls = (o.status === "Dispatched" || o.status === "Completed") ? o.status.toLowerCase() : "";

  return `
    <div style="margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
      <button type="button" class="mf-btn" style="padding:6px 13px;font-size:12.5px;background:var(--mf-oat);" onclick="${backAction}">← Back to My Orders</button>
      <div style="display:flex;gap:8px;">
        <button type="button" class="mf-btn" style="padding:6px 12px;font-size:12px;background:#fff;border-color:var(--mf-border);" onclick="navigator.clipboard.writeText('${escHtml(o.id)}');showToast('Order Number copied!');">Copy Order #${escHtml(o.id)}</button>
        <button type="button" class="mf-btn" style="padding:6px 12px;font-size:12px;background:var(--mf-forest);color:#fff;" onclick="reorderCustomerOrder('${escHtml(o.id)}')">↻ Reorder</button>
      </div>
    </div>

    <div class="mf-checkout-box" style="background:var(--mf-white);">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
        <div>
          <strong style="font-size:16px;color:var(--mf-forest);">Order #${escHtml(o.id)}</strong>
          <div style="font-size:12px;color:var(--mf-muted);">Placed on ${escHtml(dateStr)} · ${escHtml(o.paymentMethod || "COD / Pay on Dispatch")}</div>
        </div>
        <span class="mf-status-pill ${pillCls}">${escHtml(o.status || "New")}</span>
      </div>

      ${renderVerticalTimeline(o)}

      <div style="background:var(--mf-gold-soft);border:1px solid #EBD399;border-radius:8px;padding:9px 12px;font-size:12.5px;margin-top:10px;color:#5A3E0C;">
        <strong>Latest Dispatch / Courier Update:</strong> ${escHtml(o.trackingNote || "Order received. Our Rajendranagar team is packing your items.")}
      </div>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
      <div class="mf-checkout-box" style="margin-bottom:0;">
        <h4>Delivery Address</h4>
        <div style="font-size:13px;line-height:1.5;">
          <strong>${escHtml(o.customer?.name || "N/A")}</strong><br/>
          ${escHtml(o.customer?.address || "N/A")}<br/>
          Phone: <strong>${escHtml(o.customer?.phone || "N/A")}</strong>
          ${o.customer?.email ? `<br/>Email: ${escHtml(o.customer.email)}` : ""}
          ${o.customer?.notes ? `<br/><em>Note: ${escHtml(o.customer.notes)}</em>` : ""}
        </div>
      </div>

      <div class="mf-checkout-box" style="margin-bottom:0;">
        <h4>Price Summary</h4>
        <div class="mf-summary-row"><span>Total Weight</span><strong>${o.totalKg} kg</strong></div>
        <div class="mf-summary-row"><span>Items Subtotal</span><strong>${o.subtotal !== null && o.subtotal !== undefined ? formatINR(o.subtotal) : "Seasonal Quote"}</strong></div>
        <div class="mf-summary-row"><span>Delivery Charges</span><strong>${deliv === 0 ? "FREE" : formatINR(deliv)}</strong></div>
        <div class="mf-summary-row total" style="margin-bottom:0;"><span>Total Amount</span><span>${totalDisp}</span></div>
      </div>
    </div>

    <div class="mf-checkout-box" style="margin-top:12px;margin-bottom:0;background:var(--mf-white);">
      <h4>Items in This Order (${(o.items || []).length})</h4>
      ${(o.items || [])
        .map((it) => {
          const prod = config.products.find((p) => p.id === it.productId);
          const img = it.image || (prod ? prod.image : "hero-millet-friends.jpg");
          return `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid var(--mf-oat);">
              <div style="display:flex;align-items:center;gap:10px;">
                <img src="${resolveImageUrl(img)}" alt="${escHtml(it.name)}" style="width:46px;height:46px;border-radius:8px;object-fit:cover;border:1px solid var(--mf-border);" />
                <div>
                  <strong style="font-size:13.5px;display:block;">${escHtml(it.name)}</strong>
                  <span style="font-size:12px;color:var(--mf-muted);">${escHtml(it.packLabel)} × ${it.qty} (${it.totalKg} kg)${it.ratePerKg ? ` · ${formatINR(it.ratePerKg)}/kg` : ""}</span>
                </div>
              </div>
              <strong style="font-size:13.5px;color:var(--mf-forest);">${it.lineTotal !== null && it.lineTotal !== undefined ? formatINR(it.lineTotal) : "Seasonal Quote"}</strong>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderMyOrderRow(o) {
  const dateStr = o.createdAt ? new Date(o.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";
  const deliv = o.deliveryCharge !== undefined ? Number(o.deliveryCharge) : 0;
  const totalDisp =
    o.estimatedTotal !== null && o.estimatedTotal !== undefined
      ? formatINR(o.estimatedTotal) + (o.hasUnpriced ? " + Quote" : "")
      : `${deliv > 0 ? formatINR(deliv) + " + " : ""}Seasonal Quote`;
  const pillCls = (o.status === "Dispatched" || o.status === "Completed") ? o.status.toLowerCase() : "";
  const firstItem = (o.items && o.items[0]) || { name: "Millet Order", image: "hero-millet-friends.jpg" };
  const prod = config.products.find((p) => p.id === firstItem.productId);
  const thumb = firstItem.image || (prod ? prod.image : "hero-millet-friends.jpg");
  const extraCount = Math.max(0, (o.items || []).length - 1);

  return `
    <div class="mf-myorder-row" onclick="selectedCustomerOrderId='${escHtml(o.id)}';renderMyOrdersTab();">
      <div class="mf-myorder-top">
        <div>
          <strong style="color:var(--mf-forest);font-size:13.5px;">Order #${escHtml(o.id)}</strong>
          <span style="color:var(--mf-muted);margin-left:8px;">Placed on ${escHtml(dateStr)}</span>
        </div>
        <span class="mf-status-pill ${pillCls}">${escHtml(o.status || "New")}</span>
      </div>
      <div class="mf-myorder-body">
        <div class="mf-myorder-thumbs">
          <img src="${resolveImageUrl(thumb)}" alt="${escHtml(firstItem.name)}" />
          <div>
            <strong style="font-size:14px;display:block;color:var(--mf-ink);">
              ${escHtml(firstItem.name)}${extraCount > 0 ? ` + ${extraCount} more item${extraCount > 1 ? "s" : ""}` : ""}
            </strong>
            <span style="font-size:12px;color:var(--mf-muted);">${o.totalKg} kg total · ${escHtml(o.trackingNote || "Click to view order details & tracking")}</span>
          </div>
        </div>
        <div style="text-align:right;flex-shrink:0;">
          <div style="font-weight:800;font-size:14.5px;color:var(--mf-forest);">${totalDisp}</div>
          <span style="font-size:12px;font-weight:700;color:var(--mf-terracotta);">Track &amp; Details ›</span>
        </div>
      </div>
    </div>
  `;
}

async function searchTrackOrder() {
  const wrap = document.getElementById("mfTrackOrderResult");
  if (!wrap) return;
  const q = (document.getElementById("mfTrackQueryInput")?.value || "").trim().toLowerCase();
  const orders = await fetchAllKnownOrders();

  let matches = [];
  if (!q) {
    const acct = getCurrentCustomer();
    matches = acct ? getOrdersForCurrentCustomer(orders) : orders.slice(0, 3);
  } else {
    const qDigits = q.replace(/\D/g, "");
    matches = orders.filter((o) => {
      const idMatch = (o.id || "").toLowerCase().includes(q);
      const phoneDigits = (o.customer?.phone || "").replace(/\D/g, "");
      const phoneMatch = qDigits.length >= 6 && phoneDigits.includes(qDigits);
      return idMatch || phoneMatch;
    });
  }

  if (matches.length === 0) {
    wrap.innerHTML = `
      <div style="text-align:center;padding:28px 16px;border:1px dashed var(--mf-border);border-radius:10px;color:var(--mf-muted);">
        <p style="margin:0 0 6px;font-weight:700;color:var(--mf-ink);">No order found matching "${escHtml(q || "your search")}"</p>
        <p style="margin:0;font-size:12.5px;">Check your Order Number (e.g. <code>MF-123456</code>) or Mobile Number used while placing the order.</p>
      </div>
    `;
    return;
  }

  if (matches.length === 1) {
    wrap.innerHTML = renderOrderDetailFull(matches[0], "document.getElementById('mfTrackQueryInput').value='';searchTrackOrder();");
    return;
  }
  wrap.innerHTML = matches
    .map((o) =>
      renderMyOrderRow(o).replace(
        `selectedCustomerOrderId='${escHtml(o.id)}';renderMyOrdersTab();`,
        `document.getElementById('mfTrackQueryInput').value='${escHtml(o.id)}';searchTrackOrder();`
      )
    )
    .join("");
}

async function renderMyOrdersTab() {
  const wrap = document.getElementById("mfMyOrdersList");
  if (!wrap) return;
  const acct = getCurrentCustomer();
  if (!acct) {
    wrap.innerHTML = `
      <div style="text-align:center;padding:32px 16px;border:1px dashed var(--mf-border);border-radius:12px;">
        <p style="margin:0 0 8px;font-weight:700;color:var(--mf-forest);">Sign in to see all your orders &amp; live tracking</p>
        <p style="margin:0 0 14px;font-size:13px;color:var(--mf-muted);">Your orders, order numbers, delivery charges, and status timeline are saved inside your Customer Account.</p>
        <button type="button" class="mf-btn mf-btn-primary" onclick="switchCustomerTab('account')">Sign In / Create Account</button>
      </div>
    `;
    return;
  }
  const all = await fetchAllKnownOrders();
  const mine = getOrdersForCurrentCustomer(all);
  const countSpan = document.getElementById("mfMyOrdersCount");
  if (countSpan) countSpan.textContent = mine.length;

  if (selectedCustomerOrderId) {
    const chosen = mine.find((o) => o.id === selectedCustomerOrderId) || all.find((o) => o.id === selectedCustomerOrderId);
    if (chosen) {
      wrap.innerHTML = renderOrderDetailFull(chosen, "selectedCustomerOrderId=null;renderMyOrdersTab();");
      return;
    }
  }

  if (mine.length === 0) {
    wrap.innerHTML = `
      <div style="text-align:center;padding:32px 16px;border:1px dashed var(--mf-border);border-radius:12px;color:var(--mf-muted);">
        <p style="margin:0 0 6px;font-weight:700;color:var(--mf-ink);">No orders yet for ${escHtml(acct.name)}</p>
        <p style="margin:0;font-size:13px;">Add millets, flours, or snacks to your Cart and click <strong>Proceed to Checkout</strong>!</p>
      </div>
    `;
    return;
  }
  wrap.innerHTML = mine.map((o) => renderMyOrderRow(o)).join("");
}

async function reorderCustomerOrder(orderId) {
  const all = await fetchAllKnownOrders();
  const order = all.find((o) => o.id === orderId);
  if (!order || !Array.isArray(order.items)) return;

  order.items.forEach((it) => {
    const prod = config.products.find((p) => p.id === it.productId) || {
      id: it.productId,
      name: it.name,
      image: it.image || "hero-millet-friends.jpg",
      minKg: it.totalKg >= 20 ? 20 : 1
    };
    const packKg = it.packKg || (it.totalKg && it.qty ? roundMoney(it.totalKg / it.qty) : 1);
    const key = `${prod.id}__${it.packLabel}`;
    const existing = state.cart.find((c) => c.key === key);
    if (existing) existing.qty += it.qty;
    else {
      state.cart.push({
        key,
        productId: prod.id,
        name: it.name,
        image: it.image || prod.image,
        packLabel: it.packLabel,
        packKg,
        minKg: prod.minKg,
        qty: it.qty
      });
    }
  });
  saveCartToStorage();
  renderCart();
  closeModal("mfCustomerModal");
  toggleCart(true);
  showToast(`Loaded items from Order #${orderId} into your Cart!`);
}

function renderCustomerAccountView() {
  const wrap = document.getElementById("mfCustomerAccountView");
  if (!wrap) return;
  const acct = getCurrentCustomer();

  if (acct) {
    wrap.innerHTML = `
      <div class="mf-admin-add-box" style="margin-bottom:0;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <div>
            <strong style="font-size:16px;color:var(--mf-forest);">Welcome, ${escHtml(acct.name)}</strong>
            <div style="font-size:12px;color:var(--mf-muted);">Saved address &amp; details for fast Checkout.</div>
          </div>
          <button type="button" class="mf-btn" style="padding:7px 14px;font-size:12.5px;background:var(--mf-terracotta-soft);color:var(--mf-terracotta);border-color:var(--mf-terracotta);" onclick="logoutCustomerAccount()">Sign Out</button>
        </div>
        <div class="mf-admin-form-grid" style="grid-template-columns:1fr 1fr;">
          <div>
            <label>Full Name *</label>
            <input type="text" id="mfProfName" value="${escHtml(acct.name)}" />
          </div>
          <div>
            <label>Mobile Number *</label>
            <input type="tel" id="mfProfPhone" value="${escHtml(acct.phone)}" />
          </div>
          <div>
            <label>Email Address</label>
            <input type="email" id="mfProfEmail" value="${escHtml(acct.email || "")}" />
          </div>
          <div>
            <label>Saved Delivery Address *</label>
            <input type="text" id="mfProfAddr" value="${escHtml(acct.address || "")}" />
          </div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button type="button" class="mf-btn mf-btn-primary" style="padding:9px 18px;font-size:13px;" onclick="saveCustomerProfile()">Save Profile Details</button>
          <button type="button" class="mf-btn" style="padding:9px 18px;font-size:13px;background:var(--mf-oat);" onclick="switchCustomerTab('orders')">View My Orders →</button>
        </div>
      </div>
    `;
    return;
  }

  wrap.innerHTML = `
    ${pendingCheckoutAfterAuth ? `<div style="background:var(--mf-gold-soft);border:1px solid #EBD399;border-radius:9px;padding:10px 13px;font-size:13px;font-weight:700;color:#664308;margin-bottom:12px;">🛒 Sign in or create an account below to continue to Checkout &amp; Order Tracking!</div>` : ""}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
      <div class="mf-admin-add-box" style="margin-bottom:0;">
        <strong style="display:block;font-size:14.5px;color:var(--mf-forest);margin-bottom:10px;">Existing Customer Sign In</strong>
        <label>Mobile Number or Email *</label>
        <input type="text" id="mfLoginId" placeholder="e.g. 6300780890" style="margin-bottom:8px;" />
        <label>Account PIN / Password *</label>
        <input type="password" id="mfLoginPin" placeholder="Enter your PIN / password" style="margin-bottom:10px;" onkeydown="if(event.key==='Enter')loginCustomerAccount()" />
        <button type="button" class="mf-btn mf-btn-primary" style="width:100%;padding:9px;font-size:13px;" onclick="loginCustomerAccount()">Sign In to Account</button>
      </div>

      <div class="mf-admin-add-box" style="margin-bottom:0;">
        <strong style="display:block;font-size:14.5px;color:var(--mf-forest);margin-bottom:10px;">Create New Customer Account</strong>
        <label>Full Name *</label>
        <input type="text" id="mfRegName" placeholder="Your full name" style="margin-bottom:6px;" />
        <label>Mobile Number *</label>
        <input type="tel" id="mfRegPhone" placeholder="10-digit mobile number" style="margin-bottom:6px;" />
        <label>Email (Optional)</label>
        <input type="email" id="mfRegEmail" placeholder="you@gmail.com" style="margin-bottom:6px;" />
        <label>Delivery Address &amp; Pincode *</label>
        <input type="text" id="mfRegAddr" placeholder="House No, Street, Village/City, Pincode" style="margin-bottom:6px;" />
        <label>Create PIN / Password *</label>
        <input type="password" id="mfRegPin" placeholder="e.g. 4+ characters" style="margin-bottom:10px;" />
        <button type="button" class="mf-btn" style="width:100%;padding:9px;font-size:13px;background:var(--mf-forest);color:#fff;" onclick="registerCustomerAccount()">Create Shopping Account</button>
      </div>
    </div>
  `;
}

function registerCustomerAccount() {
  const name = (document.getElementById("mfRegName")?.value || "").trim();
  const phone = (document.getElementById("mfRegPhone")?.value || "").trim();
  const email = (document.getElementById("mfRegEmail")?.value || "").trim();
  const address = (document.getElementById("mfRegAddr")?.value || "").trim();
  const pin = (document.getElementById("mfRegPin")?.value || "").trim();

  if (!name || !phone || !address || !pin) {
    showToast("Please fill Name, Mobile, Address, and PIN.");
    return;
  }
  const accounts = getCustomerAccounts();
  const cleanPhone = phone.replace(/\D/g, "");
  if (accounts.some((a) => (a.phone || "").replace(/\D/g, "") === cleanPhone)) {
    showToast("An account with this mobile number already exists. Please Sign In.");
    return;
  }
  const newAcct = {
    id: "CUST-" + Date.now().toString().slice(-6),
    name,
    phone,
    email,
    address,
    pin,
    createdAt: new Date().toISOString()
  };
  accounts.push(newAcct);
  saveCustomerAccounts(accounts);
  localStorage.setItem(CUSTOMER_SESSION_KEY, newAcct.id);
  updateCustomerNavUi();
  renderCart();

  if (pendingCheckoutAfterAuth) {
    pendingCheckoutAfterAuth = false;
    closeModal("mfCustomerModal");
    openCheckoutModal();
    showToast(`Welcome ${name}! Proceeding to Checkout.`);
  } else {
    switchCustomerTab("orders");
    showToast(`Welcome ${name}! Your shopping account is ready.`);
  }
}

function loginCustomerAccount() {
  const idVal = (document.getElementById("mfLoginId")?.value || "").trim().toLowerCase();
  const pin = (document.getElementById("mfLoginPin")?.value || "").trim();
  if (!idVal || !pin) {
    showToast("Enter your Mobile/Email and PIN.");
    return;
  }
  const digits = idVal.replace(/\D/g, "");
  const acct = getCustomerAccounts().find((a) => {
    const ap = (a.phone || "").replace(/\D/g, "");
    const ae = (a.email || "").trim().toLowerCase();
    return ((digits && ap === digits) || ae === idVal) && a.pin === pin;
  });
  if (!acct) {
    showToast("Invalid mobile/email or PIN.");
    return;
  }
  localStorage.setItem(CUSTOMER_SESSION_KEY, acct.id);
  updateCustomerNavUi();
  renderCart();

  if (pendingCheckoutAfterAuth) {
    pendingCheckoutAfterAuth = false;
    closeModal("mfCustomerModal");
    openCheckoutModal();
    showToast(`Signed in as ${acct.name}! Proceeding to Checkout.`);
  } else {
    switchCustomerTab("orders");
    showToast(`Signed in as ${acct.name}!`);
  }
}

function saveCustomerProfile() {
  const acct = getCurrentCustomer();
  if (!acct) return;
  const accounts = getCustomerAccounts();
  const target = accounts.find((a) => a.id === acct.id);
  if (!target) return;
  target.name = (document.getElementById("mfProfName")?.value || "").trim() || target.name;
  target.phone = (document.getElementById("mfProfPhone")?.value || "").trim() || target.phone;
  target.email = (document.getElementById("mfProfEmail")?.value || "").trim();
  target.address = (document.getElementById("mfProfAddr")?.value || "").trim() || target.address;
  saveCustomerAccounts(accounts);
  updateCustomerNavUi();
  showToast("Profile updated!");
}

function logoutCustomerAccount() {
  localStorage.removeItem(CUSTOMER_SESSION_KEY);
  selectedCustomerOrderId = null;
  pendingCheckoutAfterAuth = false;
  updateCustomerNavUi();
  renderCart();
  renderCustomerAccountView();
  showToast("Signed out of customer account.");
}

function copyOrderSummary() {
  if (state.cart.length === 0) {
    showToast("Add at least one millet product first.");
    return;
  }
  navigator.clipboard.writeText(buildOrderMessage()).then(() => {
    showToast("Order summary copied to clipboard!");
  });
}

// Quick View Modal
function openQuickView(productId) {
  const p = config.products.find((x) => x.id === productId);
  if (!p) return;
  const modal = document.getElementById("mfQuickViewModal");
  const body = document.getElementById("mfQuickViewBody");
  const hasPrice = p.pricePerKg !== null && Number(p.pricePerKg) > 0;
  const isGrain = p.minKg >= 20;

  body.innerHTML = `
    <div class="mf-qv-grid">
      <div>
        <img src="${resolveImageUrl(p.image)}" alt="${p.name}" />
      </div>
      <div style="display:flex;flex-direction:column;">
        <div class="mf-card-cat">${getCategoryLabel(p.category)}</div>
        <h2 style="font-family:var(--mf-font-display);margin:0 0 6px;color:var(--mf-forest);">${p.name}</h2>
        <div style="font-size:13px;color:var(--mf-muted);margin-bottom:12px;">${p.regional}</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;">
          ${p.tags.map((t) => `<span class="mf-badge" style="background:var(--mf-oat);color:var(--mf-ink);box-shadow:none;">${t}</span>`).join("")}
          ${isGrain ? `<span class="mf-badge mf-badge-moq">Minimum Order: 20 kg</span>` : ""}
        </div>
        <p style="margin:0 0 12px;font-size:14px;">${p.shortDesc}</p>
        <div style="background:var(--mf-cream);border:1px solid var(--mf-border);border-radius:10px;padding:12px;margin-bottom:14px;font-size:13px;">
          <strong style="color:var(--mf-forest);display:block;margin-bottom:4px;">Nutrition &amp; Culinary Uses</strong>
          ${p.benefits}
        </div>
        <div class="mf-price-box">
          <div>
            ${
              hasPrice
                ? `<div class="mf-price-main">${formatINR(p.pricePerKg)} / kg</div><div class="mf-price-unit">${config.seasonLabel}</div>`
                : `<div class="mf-price-seasonal">Custom Seasonal Rate</div><div class="mf-price-unit">Request seasonal quote via Order List</div>`
            }
          </div>
          <span style="font-size:12px;font-weight:700;color:var(--mf-muted);">${isGrain ? "20 kg+ Bulk" : "Flexible Packs"}</span>
        </div>
        <div class="mf-card-controls" style="margin-top:auto;">
          <select class="mf-pack-select" id="qv-pack-${p.id}">
            ${p.packOptions.map((o, idx) => `<option value="${idx}">${o.label}</option>`).join("")}
          </select>
          <div class="mf-qty-stepper">
            <button type="button" onclick="const i=document.getElementById('qv-qty-${p.id}');i.value=Math.max(1,(+i.value||1)-1);">−</button>
            <input type="number" id="qv-qty-${p.id}" value="1" min="1" />
            <button type="button" onclick="const i=document.getElementById('qv-qty-${p.id}');i.value=(+i.value||1)+1;">+</button>
          </div>
        </div>
        <button type="button" class="mf-add-btn" onclick="addFromQuickView('${p.id}')">Add to Order List</button>
      </div>
    </div>
  `;
  modal.classList.add("open");
}

function addFromQuickView(productId) {
  const p = config.products.find((x) => x.id === productId);
  if (!p) return;
  const idx = parseInt(document.getElementById(`qv-pack-${productId}`).value, 10) || 0;
  const qty = Math.max(1, parseInt(document.getElementById(`qv-qty-${productId}`).value, 10) || 1);
  addCartItem(p, p.packOptions[idx], qty);
  closeModal("mfQuickViewModal");
  toggleCart(true);
}

// ==========================================================================
// ADMIN-ONLY SEASONAL PRICE & SOCIAL MANAGER (Hidden from regular visitors)
// ==========================================================================
function openAdminPortal() {
  if (isAdminUnlocked()) {
    openPriceManager();
  } else {
    openAdminPassModal();
  }
}

function syncAdminUiState() {
  const unlocked = isAdminUnlocked();
  const footerBtn = document.getElementById("mfFooterAdminBtn");
  const footerLogout = document.getElementById("mfFooterLogoutBtn");
  if (footerBtn) footerBtn.textContent = unlocked ? "⚙ Admin Studio" : "🔒 Admin Login";
  if (footerLogout) footerLogout.style.display = unlocked ? "inline-flex" : "none";

  let fabWrap = document.getElementById("mfAdminFabWrap");
  if (!isAdminUrl() && !unlocked) {
    if (fabWrap) fabWrap.remove();
    return;
  }
  if (!fabWrap) {
    fabWrap = document.createElement("div");
    fabWrap.id = "mfAdminFabWrap";
    fabWrap.style.cssText = "position:fixed;bottom:20px;right:20px;z-index:85;display:flex;gap:8px;align-items:center;";
    document.body.appendChild(fabWrap);
  }
  fabWrap.innerHTML = unlocked
    ? `<button type="button" class="mf-admin-fab" style="position:static;" onclick="openAdminPortal()">⚙ Admin Studio</button>
       <button type="button" class="mf-admin-fab" style="position:static;background:#B54312;color:#fff;border-color:rgba(255,255,255,0.35);" onclick="adminLogout()">🚪 Logout</button>`
    : `<button type="button" class="mf-admin-fab" style="position:static;" onclick="openAdminPortal()">🔐 Admin Login</button>`;
}

function initAdminGate() {
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "a") {
      e.preventDefault();
      openAdminPortal();
    }
  });
  syncAdminUiState();
}

function adminLogout() {
  try {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
  } catch (e) {}
  closeModal("mfAdminModal");
  closeModal("mfAdminPassModal");
  if (window.location.hash === "#admin" && history.replaceState) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  syncAdminUiState();
  showToast("Logged out of Admin mode.");
}

function openAdminPassModal() {
  const modal = document.getElementById("mfAdminPassModal");
  if (!modal) return;
  const inp = document.getElementById("mfAdminPassInput");
  inp.value = "";
  document.getElementById("mfAdminPassErr").style.display = "none";
  modal.classList.add("open");
  setTimeout(() => inp.focus(), 60);
}

function verifyAdminPasscode() {
  const val = document.getElementById("mfAdminPassInput").value;
  if (val === config.adminPasscode) {
    sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
    closeModal("mfAdminPassModal");
    config = loadConfig();
    renderSeasonUI();
    renderProducts();
    renderSocialSection();
    syncAdminUiState();
    openPriceManager();
  } else {
    document.getElementById("mfAdminPassErr").style.display = "block";
  }
}

function switchAdminTab(tab) {
  document.querySelectorAll(".mf-admin-tab").forEach((b) => {
    b.classList.toggle("active", b.dataset.adminTab === tab);
  });
  document.getElementById("mfAdminPanelAdd")?.classList.toggle("active", tab === "add");
  document.getElementById("mfAdminPanelProducts")?.classList.toggle("active", tab === "products");
  document.getElementById("mfAdminPanelSocial")?.classList.toggle("active", tab === "social");
  document.getElementById("mfAdminPanelOrders")?.classList.toggle("active", tab === "orders");
  if (tab === "orders") loadAdminOrders();
}

function toggleCustomCatInput() {
  const sel = document.getElementById("mfNewProdCat");
  const wrap = document.getElementById("mfCustomCatWrap");
  if (sel && wrap) {
    wrap.style.display = sel.value === "__custom__" ? "block" : "none";
  }
}

function applyPackPreset(preset) {
  const inp = document.getElementById("mfNewProdPacks");
  const minInp = document.getElementById("mfNewProdMinKg");
  if (!inp) return;
  if (preset === "grain") {
    inp.value = "20 kg Sack (Min. Order):20, 25 kg Farm Bag:25, 50 kg Wholesale:50";
    if (minInp) minInp.value = "20";
  } else if (preset === "flour") {
    inp.value = "1 kg Pouch:1, 5 kg Family Pack:5, 20 kg Bulk Sack:20";
    if (minInp) minInp.value = "1";
  } else {
    inp.value = "250 g Pouch:0.25, 500 g Pack:0.5, 1 kg Value Box:1, 5 kg Event Bulk:5";
    if (minInp) minInp.value = "0.25";
  }
}

function parsePackOptions(str) {
  const out = [];
  String(str || "")
    .split(",")
    .forEach((part) => {
      const idx = part.lastIndexOf(":");
      if (idx > 0) {
        const label = part.slice(0, idx).trim();
        const kg = Number(part.slice(idx + 1).trim());
        if (label && !Number.isNaN(kg) && kg > 0) out.push({ label, kg });
      }
    });
  return out.length > 0 ? out : [{ label: "1 kg Pouch", kg: 1 }];
}

function resetNewProductForm() {
  document.getElementById("mfNewProdEditId").value = "";
  document.getElementById("mfNewProdFormTitle").textContent = "Add New Custom Product";
  document.getElementById("mfSaveNewProdBtn").textContent = "+ Add Product to Catalog";
  document.getElementById("mfCancelEditProdBtn").style.display = "none";
  document.getElementById("mfNewProdName").value = "";
  document.getElementById("mfNewProdRegional").value = "";
  document.getElementById("mfNewProdCat").value = "grains";
  document.getElementById("mfNewProdCustomCat").value = "";
  toggleCustomCatInput();
  document.getElementById("mfNewProdBadge").value = "";
  document.getElementById("mfNewProdMinKg").value = "1";
  document.getElementById("mfNewProdPrice").value = "";
  document.getElementById("mfNewProdPacks").value = "1 kg Pouch:1, 5 kg Family Pack:5, 20 kg Bulk Sack:20";
  document.getElementById("mfNewProdImg").value = "hero-millet-friends.jpg";
  updateThumbPreview("hero-millet-friends.jpg", "mfNewProdThumb");
  document.getElementById("mfNewProdDesc").value = "";
  document.getElementById("mfNewProdBenefits").value = "";
  document.getElementById("mfNewProdTags").value = "Gluten-Free";
}

function editCatalogProduct(productId) {
  const p = config.products.find((x) => x.id === productId);
  if (!p) return;
  document.getElementById("mfNewProdEditId").value = p.id;
  document.getElementById("mfNewProdFormTitle").textContent = `Editing: ${p.name}`;
  document.getElementById("mfSaveNewProdBtn").textContent = "✓ Update Product";
  document.getElementById("mfCancelEditProdBtn").style.display = "inline-block";
  document.getElementById("mfNewProdName").value = p.name;
  document.getElementById("mfNewProdRegional").value = p.regional || "";

  const catSel = document.getElementById("mfNewProdCat");
  if (["grains", "flours", "snacks"].includes(p.category)) {
    catSel.value = p.category;
    document.getElementById("mfNewProdCustomCat").value = "";
  } else {
    catSel.value = "__custom__";
    document.getElementById("mfNewProdCustomCat").value = p.category;
  }
  toggleCustomCatInput();

  document.getElementById("mfNewProdBadge").value = p.badge || "";
  document.getElementById("mfNewProdMinKg").value = p.minKg ?? 1;
  document.getElementById("mfNewProdPrice").value = p.pricePerKg ?? "";
  document.getElementById("mfNewProdPacks").value = (p.packOptions || []).map((o) => `${o.label}:${o.kg}`).join(", ");
  document.getElementById("mfNewProdImg").value = p.image || "";
  updateThumbPreview(p.image || "hero-millet-friends.jpg", "mfNewProdThumb");
  document.getElementById("mfNewProdDesc").value = p.shortDesc || "";
  document.getElementById("mfNewProdBenefits").value = p.benefits || "";
  document.getElementById("mfNewProdTags").value = (p.tags || []).join(", ");
}

function saveCustomProductFromForm() {
  const name = document.getElementById("mfNewProdName").value.trim();
  if (!name) {
    showToast("Please enter a Product Name.");
    return;
  }
  const catSel = document.getElementById("mfNewProdCat").value;
  let category = catSel;
  if (catSel === "__custom__") {
    const customName = document.getElementById("mfNewProdCustomCat").value.trim();
    if (!customName) {
      showToast("Please enter a Custom Category Name.");
      return;
    }
    category = customName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "custom";
  }

  const minKg = Math.max(0.05, Number(document.getElementById("mfNewProdMinKg").value) || 1);
  const rawPrice = document.getElementById("mfNewProdPrice").value.trim();
  const pricePerKg = rawPrice === "" ? null : Number(rawPrice) > 0 ? Number(rawPrice) : null;
  const tags = document
    .getElementById("mfNewProdTags")
    .value.split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const editId = document.getElementById("mfNewProdEditId").value.trim();
  const prodObj = {
    id: editId || name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-" + Date.now().toString().slice(-4),
    name,
    regional: document.getElementById("mfNewProdRegional").value.trim() || "Millet Friends Special",
    category,
    badge: document.getElementById("mfNewProdBadge").value.trim() || (minKg >= 20 ? "Min 20 kg" : "Custom Product"),
    image: document.getElementById("mfNewProdImg").value.trim() || "hero-millet-friends.jpg",
    minKg,
    pricePerKg,
    tags: tags.length > 0 ? tags : ["Gluten-Free"],
    shortDesc: document.getElementById("mfNewProdDesc").value.trim() || `${name} crafted by Millet Friends.`,
    benefits: document.getElementById("mfNewProdBenefits").value.trim() || "Wholesome natural millet nutrition.",
    packOptions: parsePackOptions(document.getElementById("mfNewProdPacks").value)
  };

  if (editId) {
    const idx = config.products.findIndex((p) => p.id === editId);
    if (idx !== -1) config.products[idx] = prodObj;
    showToast(`Updated "${prodObj.name}"!`);
  } else {
    config.products.push(prodObj);
    showToast(`Added "${prodObj.name}" to catalog!`);
  }

  resetNewProductForm();
  renderAdminProductTables();
  renderDynamicTaxonomy();
  renderProducts();
  persistDraftQuietly();
}

function deleteCatalogProduct(productId) {
  if (config.products.length <= 1) {
    showToast("At least one product must remain in the catalog.");
    return;
  }
  const prod = config.products.find((p) => p.id === productId);
  config.products = config.products.filter((p) => p.id !== productId);
  renderAdminProductTables();
  renderDynamicTaxonomy();
  renderProducts();
  persistDraftQuietly();
  showToast(`Removed "${prod ? prod.name : productId}" from catalog.`);
}

function persistDraftQuietly() {
  try {
    const draft = buildDraftFromCurrentConfig();
    localStorage.setItem(ADMIN_SAVED_PRICES_KEY, JSON.stringify(draft));
  } catch (e) {}
}

function buildDraftFromCurrentConfig() {
  return {
    seasonLabel: config.seasonLabel,
    whatsappNumber: config.whatsappNumber,
    imageBaseUrl: config.imageBaseUrl,
    logoImage: config.logoImage,
    heroImage: config.heroImage,
    deliveryBaseFee: Number(config.deliveryBaseFee || 0),
    deliveryPerKg: Number(config.deliveryPerKg || 0),
    freeDeliveryAbove: config.freeDeliveryAbove ?? null,
    orderSyncUrl: config.orderSyncUrl || "",
    prices: Object.fromEntries(config.products.map((p) => [p.id, p.pricePerKg])),
    images: Object.fromEntries(config.products.map((p) => [p.id, p.image])),
    products: config.products,
    socialLinks: config.socialLinks.map((s) => ({ id: s.id, label: s.label, handle: s.handle, url: s.url })),
    socialPosts: config.socialPosts
  };
}

function renderAdminProductTables() {
  const countSpan = document.getElementById("mfAdminTotalProdCount");
  if (countSpan) countSpan.textContent = config.products.length;

  const manageWrap = document.getElementById("mfAdminManageProdList");
  if (manageWrap) {
    manageWrap.innerHTML = config.products
      .map(
        (p) => `
        <div class="mf-admin-prod-row">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <img class="mf-admin-thumb" src="${resolveImageUrl(p.image)}" alt="${escHtml(p.name)}" />
            <div style="min-width:0;">
              <strong style="display:block;color:var(--mf-ink);">${escHtml(p.name)}</strong>
              <span style="font-size:11.5px;color:var(--mf-muted);">${escHtml(getCategoryTabTitle(p.category))} · Min ${p.minKg} kg${p.pricePerKg ? " · " + formatINR(p.pricePerKg) + "/kg" : ""}</span>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button type="button" onclick="editCatalogProduct('${escHtml(p.id)}')" style="border:1px solid var(--mf-border);background:#fff;padding:5px 10px;border-radius:6px;font-size:11.5px;font-weight:700;cursor:pointer;">Edit</button>
            <button type="button" onclick="deleteCatalogProduct('${escHtml(p.id)}')" style="border:none;background:var(--mf-terracotta-soft);color:var(--mf-terracotta);padding:5px 10px;border-radius:6px;font-size:11.5px;font-weight:700;cursor:pointer;">Delete</button>
          </div>
        </div>
      `
      )
      .join("");
  }

  const tbody = document.getElementById("mfAdminPriceRows");
  if (tbody) {
    tbody.innerHTML = config.products
      .map(
        (p) => `
        <tr>
          <td>
            <strong>${escHtml(p.name)}</strong>
            <div style="font-size:11px;color:var(--mf-muted);">${p.minKg >= 20 ? "Grain · Min 20 kg" : escHtml(getCategoryTabTitle(p.category))}</div>
          </td>
          <td style="width:120px;">
            <input type="number" step="1" min="0" placeholder="Custom ₹/kg" data-price-id="${escHtml(p.id)}" value="${p.pricePerKg ?? ""}" />
          </td>
          <td>
            <div class="mf-img-edit-cell">
              <img id="mfAdminProdThumb-${escHtml(p.id)}" class="mf-admin-thumb" src="${resolveImageUrl(p.image)}" alt="${escHtml(p.name)}" />
              <input type="text" id="mfAdminProdImg-${escHtml(p.id)}" data-img-id="${escHtml(p.id)}" value="${escHtml(p.image)}" placeholder="Image filename or URL" oninput="updateThumbPreview(this.value,'mfAdminProdThumb-${escHtml(p.id)}')" />
              <label class="mf-upload-label">Upload<input type="file" accept="image/*" style="display:none;" onchange="handleAdminImageUpload(this,'mfAdminProdImg-${escHtml(p.id)}','mfAdminProdThumb-${escHtml(p.id)}')" /></label>
            </div>
          </td>
        </tr>
      `
      )
      .join("");
  }
}

function updateOrderSyncStatusBanner(apiAlive = false, cloudAlive = false) {
  const el = document.getElementById("mfOrderSyncStatus");
  const inp = document.getElementById("mfAdminOrderSyncUrl");
  if (inp && !inp.value && config.orderSyncUrl) inp.value = config.orderSyncUrl;
  if (!el) return;
  if (cloudAlive || (config.orderSyncUrl && config.orderSyncUrl.trim())) {
    el.textContent = "🟢 Cloud Order Sync Active — Orders from all customer devices sync automatically";
  } else if (apiAlive) {
    el.textContent = "🟢 Local Server Sync Active (orders.json) — For live GitHub/Blogspot, paste a Google Sheet Sync URL below";
  } else {
    el.textContent = "🟡 Browser-Only Mode — Paste a free Google Sheet Sync URL below to capture orders from all phones!";
  }
}

function saveOrderSyncUrl() {
  if (!isAdminUnlocked()) return;
  const val = (document.getElementById("mfAdminOrderSyncUrl")?.value || "").trim();
  config.orderSyncUrl = val;
  persistDraftQuietly();
  loadAdminOrders();
  showToast(val ? "Cloud Order Sync URL saved! Copy Blogspot/GitHub Config to publish globally." : "Cloud Order Sync URL cleared.");
}

function copyGoogleSheetSyncScript() {
  const gsCode = `// 1. Open Google Sheets -> Extensions -> Apps Script -> Paste this -> Deploy -> Web app (Anyone)
// 2. Copy the Web App URL and paste it into Millet Friends Admin -> Customer Orders -> Cloud Order Sync
const SHEET_NAME = "Orders";
const NOTIFY_EMAIL = "Milletfriends@gmail.com";

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(["OrderID", "CreatedAt", "Status", "TrackingNote", "CustomerName", "Phone", "Email", "Address", "TotalKg", "Subtotal", "Delivery", "GrandTotal", "OrderJSON"]);
  }
  return sh;
}

function doGet() {
  const sh = getSheet_();
  const rows = sh.getDataRange().getValues();
  const orders = [];
  for (let i = rows.length - 1; i >= 1; i--) {
    try { orders.push(JSON.parse(rows[i][12])); } catch (e) {}
  }
  return ContentService.createTextOutput(JSON.stringify(orders)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const sh = getSheet_();
  const payload = JSON.parse(e.postData.contents);
  if (payload.action === "createOrder" && payload.order) {
    const o = payload.order;
    sh.appendRow([o.id, o.createdAt, o.status, o.trackingNote || "", o.customer.name, o.customer.phone, o.customer.email || "", o.customer.address, o.totalKg, o.subtotal || "", o.deliveryCharge || 0, o.estimatedTotal || "", JSON.stringify(o)]);
    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(NOTIFY_EMAIL, "New Millet Friends Order #" + o.id, "Customer: " + o.customer.name + " (" + o.customer.phone + ")\\nAddress: " + o.customer.address + "\\nWeight: " + o.totalKg + " kg\\nTotal: " + (o.estimatedTotal || "Seasonal Quote"));
    }
  } else if (payload.action === "updateOrder" && payload.id) {
    const rows = sh.getDataRange().getValues();
    for (let i = 1; i < rows.length; i++) {
      if (rows[i][0] === payload.id) {
        const o = JSON.parse(rows[i][12]);
        if (payload.status !== undefined) { o.status = payload.status; sh.getRange(i + 1, 3).setValue(payload.status); }
        if (payload.trackingNote !== undefined) { o.trackingNote = payload.trackingNote; sh.getRange(i + 1, 4).setValue(payload.trackingNote); }
        sh.getRange(i + 1, 13).setValue(JSON.stringify(o));
        break;
      }
    }
  } else if (payload.action === "deleteOrder" && payload.id) {
    const rows = sh.getDataRange().getValues();
    for (let i = rows.length - 1; i >= 1; i--) {
      if (rows[i][0] === payload.id) { sh.deleteRow(i + 1); break; }
    }
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}`;
  navigator.clipboard.writeText(gsCode).then(() => {
    showToast("Google Sheet Order Sync script copied to clipboard!");
  });
}

async function loadAdminOrders() {
  const local = getLocalOrders();
  const map = new Map();
  let apiAlive = false;
  let cloudAlive = false;

  try {
    const res = await fetch("/api/orders", { cache: "no-store" });
    if (res.ok) {
      apiAlive = true;
      const serverOrders = await res.json();
      if (Array.isArray(serverOrders)) {
        serverOrders.forEach((o) => {
          if (o && o.id) map.set(o.id, o);
        });
      }
    }
  } catch (e) {}

  if (config.orderSyncUrl && config.orderSyncUrl.trim()) {
    try {
      const res = await fetch(config.orderSyncUrl.trim(), { cache: "no-store" });
      if (res.ok) {
        cloudAlive = true;
        const cloudOrders = await res.json();
        if (Array.isArray(cloudOrders)) {
          cloudOrders.forEach((o) => {
            if (o && o.id) map.set(o.id, o);
          });
        }
      }
    } catch (e) {}
  }

  local.forEach((o) => {
    if (o && o.id && !map.has(o.id)) map.set(o.id, o);
  });

  adminOrdersCache = Array.from(map.values()).sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  updateOrderSyncStatusBanner(apiAlive, cloudAlive);
  const tabCount = document.getElementById("mfAdminOrdersTabCount");
  if (tabCount) tabCount.textContent = adminOrdersCache.length;
  renderAdminOrders();
}

function renderAdminOrders() {
  const listEl = document.getElementById("mfAdminOrdersList");
  const tabCount = document.getElementById("mfAdminOrdersTabCount");
  if (tabCount) tabCount.textContent = adminOrdersCache.length;
  if (!listEl) return;

  const q = (document.getElementById("mfAdminOrderSearch")?.value || "").trim().toLowerCase();
  const filtered = adminOrdersCache.filter((o) => {
    if (!q) return true;
    const blob = [
      o.id,
      o.customer?.name,
      o.customer?.phone,
      o.customer?.email,
      o.customer?.address,
      ...(o.items || []).map((i) => i.name)
    ]
      .join(" ")
      .toLowerCase();
    return blob.includes(q);
  });

  if (filtered.length === 0) {
    listEl.innerHTML = `
      <div style="text-align:center;padding:34px 16px;color:var(--mf-muted);border:1px dashed var(--mf-border);border-radius:10px;">
        <p style="margin:0 0 6px;font-weight:700;color:var(--mf-ink);">No customer orders recorded yet</p>
        <p style="margin:0;font-size:12.5px;">When customers add items to the Order List and click <strong>Place Order &amp; Save Request</strong> or <strong>Send on WhatsApp</strong>, their contact details and ordered products appear here.</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = filtered
    .map((o) => {
      const dateStr = o.createdAt ? new Date(o.createdAt).toLocaleString("en-IN") : "";
      const waPhone = (o.customer?.phone || "").replace(/\D/g, "");
      const deliv = o.deliveryCharge !== undefined ? Number(o.deliveryCharge) : 0;
      const waMsg = `Hello ${o.customer?.name || ""}, update on your Millet Friends Order #${o.id}: Status is *${o.status}*. ${o.trackingNote || ""}`;
      const waUrl = waPhone ? `https://wa.me/${waPhone.length === 10 ? "91" + waPhone : waPhone}?text=${encodeURIComponent(waMsg)}` : "#";

      return `
        <div class="mf-order-card">
          <div class="mf-order-head">
            <div>
              <strong style="color:var(--mf-forest);font-size:14px;">Order #${escHtml(o.id)}</strong>
              <span style="font-size:12px;color:var(--mf-muted);margin-left:8px;">${escHtml(dateStr)}</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <select onchange="updateOrderStatus('${escHtml(o.id)}', this.value)" style="padding:5px 8px;border:1px solid var(--mf-border);border-radius:6px;font-size:12px;font-weight:700;background:#fff;">
                ${ORDER_STEPS
                  .map((st) => `<option value="${st}" ${o.status === st ? "selected" : ""}>${st}</option>`)
                  .join("")}
              </select>
              ${waPhone ? `<a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="padding:5px 10px;border-radius:6px;background:var(--mf-forest-soft);color:var(--mf-forest);font-size:12px;font-weight:700;">WhatsApp</a>` : ""}
              <button type="button" onclick="deleteAdminOrder('${escHtml(o.id)}')" style="border:none;background:var(--mf-terracotta-soft);color:var(--mf-terracotta);padding:5px 9px;border-radius:6px;font-size:12px;font-weight:700;cursor:pointer;">Delete</button>
            </div>
          </div>

          <div class="mf-order-meta">
            <div><strong>Customer:</strong> ${escHtml(o.customer?.name || "N/A")}</div>
            <div><strong>Phone:</strong> <a href="tel:${escHtml(o.customer?.phone || "")}" style="color:var(--mf-forest);font-weight:700;">${escHtml(o.customer?.phone || "N/A")}</a></div>
            <div><strong>Email:</strong> ${escHtml(o.customer?.email || "—")}</div>
            <div style="grid-column:1 / -1;"><strong>Address / City:</strong> ${escHtml(o.customer?.address || "N/A")}${o.customer?.notes ? ` &nbsp;|&nbsp; <strong>Notes:</strong> ${escHtml(o.customer.notes)}` : ""}</div>
          </div>

          <div style="display:flex;gap:8px;margin-bottom:10px;align-items:center;">
            <input type="text" id="mfTrackNote-${escHtml(o.id)}" value="${escHtml(o.trackingNote || "")}" placeholder="Enter dispatch / courier tracking update..." style="flex:1;padding:6px 9px;border:1px solid var(--mf-border);border-radius:6px;font-size:12.5px;background:#fff;" />
            <button type="button" onclick="updateOrderTracking('${escHtml(o.id)}')" style="border:1px solid var(--mf-forest);background:var(--mf-forest-soft);color:var(--mf-forest);padding:6px 11px;border-radius:6px;font-size:12px;font-weight:700;cursor:pointer;">Save Tracking</button>
          </div>

          <div class="mf-order-items">
            <ul style="margin:0 0 8px;padding-left:18px;">
              ${(o.items || [])
                .map(
                  (it) =>
                    `<li>${escHtml(it.name)} — ${it.qty} × ${escHtml(it.packLabel)} (${it.totalKg} kg)${it.lineTotal !== null && it.lineTotal !== undefined ? " · " + formatINR(it.lineTotal) : ""}</li>`
                )
                .join("")}
            </ul>
            <div class="mf-summary-row"><span>Items Subtotal (${o.totalKg} kg)</span><strong>${o.subtotal !== null && o.subtotal !== undefined ? formatINR(o.subtotal) : "Seasonal Quote"}</strong></div>
            <div class="mf-summary-row"><span>Delivery Charges</span><strong>${deliv === 0 ? "FREE" : formatINR(deliv)}</strong></div>
            <div class="mf-summary-row total" style="margin-bottom:0;"><span>Total Price</span><span>${o.estimatedTotal !== null && o.estimatedTotal !== undefined ? formatINR(o.estimatedTotal) + (o.hasUnpriced ? " + Quote" : "") : (deliv > 0 ? formatINR(deliv) + " Delivery + Seasonal Quote" : "Seasonal Quote")}</span></div>
          </div>
        </div>
      `;
    })
    .join("");
}

async function updateOrderTracking(orderId) {
  const note = (document.getElementById(`mfTrackNote-${orderId}`)?.value || "").trim();
  const target = adminOrdersCache.find((o) => o.id === orderId);
  if (target) target.trackingNote = note;
  const local = getLocalOrders();
  const lTarget = local.find((o) => o.id === orderId);
  if (lTarget) {
    lTarget.trackingNote = note;
    saveLocalOrders(local);
  }
  try {
    await fetch("/api/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: orderId, trackingNote: note })
    });
  } catch (e) {}
  if (config.orderSyncUrl && config.orderSyncUrl.trim()) {
    try {
      await fetch(config.orderSyncUrl.trim(), {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "updateOrder", id: orderId, trackingNote: note })
      });
    } catch (e) {}
  }
  showToast(`Tracking note saved for Order #${orderId}`);
}

async function updateOrderStatus(orderId, status) {
  const target = adminOrdersCache.find((o) => o.id === orderId);
  if (target) target.status = status;
  const local = getLocalOrders();
  const lTarget = local.find((o) => o.id === orderId);
  if (lTarget) {
    lTarget.status = status;
    saveLocalOrders(local);
  }
  try {
    await fetch("/api/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: orderId, status })
    });
  } catch (e) {}
  if (config.orderSyncUrl && config.orderSyncUrl.trim()) {
    try {
      await fetch(config.orderSyncUrl.trim(), {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "updateOrder", id: orderId, status })
      });
    } catch (e) {}
  }
  showToast(`Order #${orderId} marked as ${status}`);
}

async function deleteAdminOrder(orderId) {
  adminOrdersCache = adminOrdersCache.filter((o) => o.id !== orderId);
  saveLocalOrders(getLocalOrders().filter((o) => o.id !== orderId));
  try {
    await fetch(`/api/orders?id=${encodeURIComponent(orderId)}`, { method: "DELETE" });
  } catch (e) {}
  if (config.orderSyncUrl && config.orderSyncUrl.trim()) {
    try {
      await fetch(config.orderSyncUrl.trim(), {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "deleteOrder", id: orderId })
      });
    } catch (e) {}
  }
  renderAdminOrders();
  showToast(`Deleted order #${orderId}`);
}

function exportOrdersCsv() {
  if (adminOrdersCache.length === 0) {
    showToast("No orders to export.");
    return;
  }
  const rows = [
    ["Order ID", "Date", "Status", "Customer Name", "Phone", "Email", "Address", "Notes", "Total Kg", "Estimated INR", "Items"]
  ];
  adminOrdersCache.forEach((o) => {
    const itemsStr = (o.items || []).map((i) => `${i.name} (${i.qty} x ${i.packLabel})`).join("; ");
    rows.push([
      o.id,
      o.createdAt,
      o.status,
      o.customer?.name || "",
      o.customer?.phone || "",
      o.customer?.email || "",
      o.customer?.address || "",
      o.customer?.notes || "",
      o.totalKg,
      o.estimatedTotal ?? "Quote",
      itemsStr
    ]);
  });
  const csv = rows.map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "millet-friends-orders.csv";
  a.click();
  URL.revokeObjectURL(a.href);
}

function updateThumbPreview(val, thumbId) {
  const thumb = document.getElementById(thumbId);
  if (thumb && val && val.trim()) {
    thumb.src = resolveImageUrl(val.trim());
  }
}

function handleAdminImageUpload(fileInput, targetInputId, thumbId) {
  const file = fileInput.files && fileInput.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 720;
      let w = img.width;
      let h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w >= h) {
          h = Math.round((h * maxDim) / w);
          w = maxDim;
        } else {
          w = Math.round((w * maxDim) / h);
          h = maxDim;
        }
      }
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.84);
      const targetInput = document.getElementById(targetInputId);
      if (targetInput) targetInput.value = dataUrl;
      const thumb = document.getElementById(thumbId);
      if (thumb) thumb.src = dataUrl;
      showToast("Image loaded! Click Save & Apply Changes to keep it.");
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

let adminDraftPosts = [];

function escHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function renderAdminSocialEditor() {
  const linksContainer = document.getElementById("mfAdminSocialLinkRows");
  if (linksContainer) {
    linksContainer.innerHTML = config.socialLinks
      .map(
        (s) => `
        <div style="background:var(--mf-cream);border:1px solid var(--mf-border);border-radius:8px;padding:9px;">
          <div style="font-size:12px;font-weight:700;margin-bottom:5px;color:var(--mf-forest);">${s.icon} ${escHtml(s.label)}</div>
          <input type="text" data-slink-url="${s.id}" value="${escHtml(s.url)}" placeholder="Profile URL" style="width:100%;padding:6px 8px;border:1px solid var(--mf-border);border-radius:6px;font-size:12px;margin-bottom:5px;" />
          <input type="text" data-slink-handle="${s.id}" value="${escHtml(s.handle)}" placeholder="Handle / Label" style="width:100%;padding:6px 8px;border:1px solid var(--mf-border);border-radius:6px;font-size:12px;" />
        </div>
      `
      )
      .join("");
  }
  renderAdminPostCards();
}

function renderAdminPostCards() {
  const wrap = document.getElementById("mfAdminSocialPostRows");
  if (!wrap) return;
  wrap.innerHTML = adminDraftPosts
    .map(
      (post, idx) => `
      <div class="mf-admin-post-card" data-post-idx="${idx}">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong style="font-size:12.5px;color:var(--mf-forest);">Post #${idx + 1} (${escHtml(post.platform)})</strong>
          <button type="button" onclick="deleteAdminSocialPost(${idx})" style="border:none;background:var(--mf-terracotta-soft);color:var(--mf-terracotta);padding:4px 10px;border-radius:6px;font-size:11.5px;font-weight:700;cursor:pointer;">Delete Post</button>
        </div>
        <div class="mf-admin-post-grid">
          <select onchange="adminDraftPosts[${idx}].platform=this.value">
            ${["LinkedIn", "Instagram", "YouTube Shorts", "Facebook", "WhatsApp Community"]
              .map((pl) => `<option value="${pl}" ${post.platform === pl ? "selected" : ""}>${pl}</option>`)
              .join("")}
          </select>
          <input type="text" value="${escHtml(post.handle)}" placeholder="Handle" oninput="adminDraftPosts[${idx}].handle=this.value" />
          <input type="text" value="${escHtml(post.date)}" placeholder="Badge / Date" oninput="adminDraftPosts[${idx}].date=this.value" />
        </div>
        <div class="mf-img-edit-cell" style="margin-bottom:8px;">
          <img id="mfAdminPostThumb-${idx}" class="mf-admin-thumb" src="${resolveImageUrl(post.image)}" alt="Post image preview" />
          <input type="text" id="mfAdminPostImg-${idx}" value="${escHtml(post.image)}" placeholder="Image URL or filename" oninput="adminDraftPosts[${idx}].image=this.value;updateThumbPreview(this.value,'mfAdminPostThumb-${idx}')" />
          <label class="mf-upload-label">Upload<input type="file" accept="image/*" style="display:none;" onchange="handleAdminPostImageUpload(this,${idx})" /></label>
        </div>
        <textarea rows="2" placeholder="Post caption..." oninput="adminDraftPosts[${idx}].caption=this.value" style="margin-bottom:6px;">${escHtml(post.caption)}</textarea>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <input type="text" value="${escHtml(post.tags)}" placeholder="#Hashtags" oninput="adminDraftPosts[${idx}].tags=this.value" />
          <input type="text" value="${escHtml(post.url)}" placeholder="Post Link URL" oninput="adminDraftPosts[${idx}].url=this.value" />
        </div>
      </div>
    `
    )
    .join("");
}

function handleAdminPostImageUpload(fileInput, idx) {
  const tmpId = `mfAdminPostImg-${idx}`;
  const thumbId = `mfAdminPostThumb-${idx}`;
  const inputEl = document.getElementById(tmpId);
  if (!fileInput.files || !fileInput.files[0]) return;
  handleAdminImageUpload(fileInput, tmpId, thumbId);
  setTimeout(() => {
    if (inputEl && adminDraftPosts[idx]) {
      adminDraftPosts[idx].image = inputEl.value;
    }
  }, 300);
}

function addNewSocialPostRow() {
  adminDraftPosts.unshift({
    id: "post-" + Date.now(),
    platform: "LinkedIn",
    handle: "Millet Friends Hyderabad",
    date: "New Update",
    image: "hero-millet-friends.jpg",
    caption: "Fresh harvest update from Millet Friends!",
    tags: "#MilletFriends #HealthyLiving",
    url: "https://www.linkedin.com/in/millet-friends-hyderabad/",
    likes: 1
  });
  renderAdminPostCards();
}

function deleteAdminSocialPost(idx) {
  adminDraftPosts.splice(idx, 1);
  renderAdminPostCards();
}

function openPriceManager() {
  if (!isAdminUnlocked()) {
    openAdminPassModal();
    return;
  }
  const modal = document.getElementById("mfAdminModal");
  document.getElementById("mfAdminSeasonInput").value = config.seasonLabel || "";
  document.getElementById("mfAdminWaInput").value = config.whatsappNumber || "";
  document.getElementById("mfAdminImgBaseInput").value = config.imageBaseUrl || "";
  document.getElementById("mfAdminDelivBaseInput").value = config.deliveryBaseFee ?? 60;
  document.getElementById("mfAdminDelivPerKgInput").value = config.deliveryPerKg ?? 5;
  document.getElementById("mfAdminFreeDelivInput").value = config.freeDeliveryAbove ?? "";
  document.getElementById("mfAdminLogoInput").value = config.logoImage || "millet-friends-logo.jpg";
  document.getElementById("mfAdminHeroInput").value = config.heroImage || "hero-millet-friends.jpg";
  updateThumbPreview(config.logoImage || "millet-friends-logo.jpg", "mfAdminLogoThumb");
  updateThumbPreview(config.heroImage || "hero-millet-friends.jpg", "mfAdminHeroThumb");

  renderAdminProductTables();
  resetNewProductForm();

  adminDraftPosts = config.socialPosts.map((p) => ({ ...p }));
  renderAdminSocialEditor();
  loadAdminOrders();
  switchAdminTab("add");
  modal.classList.add("open");
}

function collectAdminDraft() {
  config.seasonLabel = document.getElementById("mfAdminSeasonInput").value.trim() || "Current Harvest Season";
  config.whatsappNumber = document.getElementById("mfAdminWaInput").value.trim();
  config.imageBaseUrl = document.getElementById("mfAdminImgBaseInput").value.trim();
  const delivBaseVal = document.getElementById("mfAdminDelivBaseInput")?.value.trim();
  const delivKgVal = document.getElementById("mfAdminDelivPerKgInput")?.value.trim();
  const freeDelivVal = document.getElementById("mfAdminFreeDelivInput")?.value.trim();
  config.deliveryBaseFee = delivBaseVal === "" ? 0 : Math.max(0, Number(delivBaseVal) || 0);
  config.deliveryPerKg = delivKgVal === "" ? 0 : Math.max(0, Number(delivKgVal) || 0);
  config.freeDeliveryAbove = freeDelivVal === "" ? null : Math.max(0, Number(freeDelivVal) || 0);
  config.logoImage = document.getElementById("mfAdminLogoInput").value.trim() || "millet-friends-logo.jpg";
  config.heroImage = document.getElementById("mfAdminHeroInput").value.trim() || "hero-millet-friends.jpg";

  const pricesObj = {};
  const imagesObj = {};

  document.querySelectorAll("[data-price-id]").forEach((inp) => {
    const id = inp.getAttribute("data-price-id");
    const val = inp.value.trim();
    const num = val === "" ? null : Number(val);
    const prod = config.products.find((p) => p.id === id);
    if (prod) {
      prod.pricePerKg = num !== null && !Number.isNaN(num) && num > 0 ? num : null;
      pricesObj[id] = prod.pricePerKg;
    }
  });

  document.querySelectorAll("[data-img-id]").forEach((inp) => {
    const id = inp.getAttribute("data-img-id");
    const val = inp.value.trim();
    const prod = config.products.find((p) => p.id === id);
    if (prod && val) {
      prod.image = val;
      imagesObj[id] = val;
    }
  });

  // Collect Social Profile Links
  document.querySelectorAll("[data-slink-url]").forEach((inp) => {
    const id = inp.getAttribute("data-slink-url");
    const sl = config.socialLinks.find((x) => x.id === id);
    if (sl && inp.value.trim()) sl.url = inp.value.trim();
  });
  document.querySelectorAll("[data-slink-handle]").forEach((inp) => {
    const id = inp.getAttribute("data-slink-handle");
    const sl = config.socialLinks.find((x) => x.id === id);
    if (sl && inp.value.trim()) sl.handle = inp.value.trim();
  });

  // Sync any freshly uploaded post image input values
  adminDraftPosts.forEach((post, idx) => {
    const imgInp = document.getElementById(`mfAdminPostImg-${idx}`);
    if (imgInp && imgInp.value.trim()) post.image = imgInp.value.trim();
  });
  config.socialPosts = adminDraftPosts.map((p) => ({ ...p }));

  return {
    seasonLabel: config.seasonLabel,
    whatsappNumber: config.whatsappNumber,
    imageBaseUrl: config.imageBaseUrl,
    logoImage: config.logoImage,
    heroImage: config.heroImage,
    deliveryBaseFee: config.deliveryBaseFee,
    deliveryPerKg: config.deliveryPerKg,
    freeDeliveryAbove: config.freeDeliveryAbove,
    orderSyncUrl: config.orderSyncUrl || "",
    prices: pricesObj,
    images: imagesObj,
    products: config.products,
    socialLinks: config.socialLinks.map((s) => ({ id: s.id, label: s.label, handle: s.handle, url: s.url })),
    socialPosts: config.socialPosts
  };
}

function savePriceManager() {
  if (!isAdminUnlocked()) return;
  const draft = collectAdminDraft();
  try {
    localStorage.setItem(ADMIN_SAVED_PRICES_KEY, JSON.stringify(draft));
  } catch (e) {
    showToast("Saved live! (Tip: use hosted image URLs if uploading many large photos)");
  }
  renderSeasonUI();
  renderDynamicTaxonomy();
  renderProducts();
  renderSocialSection();
  renderCart();
  closeModal("mfAdminModal");
  showToast("Products, prices, images & social posts saved!");
}

function copyBlogspotConfigSnippet() {
  if (!isAdminUnlocked()) return;
  const draft = collectAdminDraft();
  try {
    localStorage.setItem(ADMIN_SAVED_PRICES_KEY, JSON.stringify(draft));
  } catch (e) {}
  renderSeasonUI();
  renderDynamicTaxonomy();
  renderProducts();
  renderSocialSection();
  renderCart();
  const snippet = `const SEASONAL_OVERRIDES = ${JSON.stringify(draft, null, 2)};`;
  navigator.clipboard.writeText(snippet).then(() => {
    showToast("Global SEASONAL_OVERRIDES copied — paste into Blogspot HTML/Theme!");
  });
}

function resetSeasonalDefaults() {
  if (!isAdminUnlocked()) return;
  localStorage.removeItem(ADMIN_SAVED_PRICES_KEY);
  config = loadConfig();
  renderSeasonUI();
  renderDynamicTaxonomy();
  renderProducts();
  renderSocialSection();
  renderCart();
  closeModal("mfAdminModal");
  showToast("Reset to default catalog, prices & social posts.");
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove("open");
}

function toggleCart(forceOpen) {
  const drawer = document.getElementById("mfCartDrawer");
  const backdrop = document.getElementById("mfBackdrop");
  const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : !drawer.classList.contains("open");
  drawer.classList.toggle("open", shouldOpen);
  backdrop.classList.toggle("open", shouldOpen);
}

function toggleMobileFilters(forceOpen) {
  const sidebar = document.getElementById("mfSidebar");
  const backdrop = document.getElementById("mfBackdrop");
  const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : !sidebar.classList.contains("mobile-open");
  sidebar.classList.toggle("mobile-open", shouldOpen);
  backdrop.classList.toggle("open", shouldOpen);
}

function resetAllFilters() {
  state.activeTab = "all";
  state.selectedCategories.clear();
  state.selectedMoq = "all";
  state.selectedTags.clear();
  state.minPrice = null;
  state.maxPrice = null;
  state.search = "";
  state.sort = "featured";

  document.getElementById("mfSearchInput").value = "";
  document.getElementById("mfMinPrice").value = "";
  document.getElementById("mfMaxPrice").value = "";
  document.getElementById("mfSortSelect").value = "featured";
  renderDynamicTaxonomy();
  renderProducts();
}

function initListeners() {
  document.getElementById("mfSearchInput")?.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderProducts();
  });

  document.getElementById("mfSortSelect")?.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  document.querySelectorAll(".mf-view-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mf-view-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.viewMode = btn.dataset.view;
      renderProducts();
    });
  });

  document.getElementById("mfApplyPriceBtn")?.addEventListener("click", () => {
    const minV = document.getElementById("mfMinPrice").value.trim();
    const maxV = document.getElementById("mfMaxPrice").value.trim();
    state.minPrice = minV === "" ? null : Number(minV);
    state.maxPrice = maxV === "" ? null : Number(maxV);
    renderProducts();
    const pricedCount = config.products.filter((p) => p.pricePerKg !== null).length;
    if (pricedCount === 0 && (state.minPrice !== null || state.maxPrice !== null)) {
      showToast("Seasonal prices are updated by store admin each season.");
    }
  });

  document.getElementById("mfBackdrop")?.addEventListener("click", () => {
    toggleCart(false);
    toggleMobileFilters(false);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initListeners();
  initAdminGate();
  renderSeasonUI();
  renderDynamicTaxonomy();
  renderProducts();
  renderSocialSection();
  updateCustomerNavUi();
  renderCart();
});
