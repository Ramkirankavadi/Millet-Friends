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
  cart: []
};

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
  const totalKg = pack.kg * qty;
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
    item.qty = nextQty;
  }
  renderCart();
}

function removeCartItem(key) {
  state.cart = state.cart.filter((c) => c.key !== key);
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
      <div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:10px;">
        <span>Total Weight</span><span>0 kg</span>
      </div>
    `;
    return;
  }

  let totalKg = 0;
  let pricedSubtotal = 0;
  let hasUnpriced = false;

  container.innerHTML = state.cart
    .map((item) => {
      const prod = config.products.find((p) => p.id === item.productId);
      const rate = prod && prod.pricePerKg ? Number(prod.pricePerKg) : null;
      const lineKg = item.packKg * item.qty;
      totalKg += lineKg;
      const lineCost = rate ? rate * lineKg : null;
      if (lineCost !== null) pricedSubtotal += lineCost;
      else hasUnpriced = true;

      return `
        <div class="mf-cart-item">
          <img src="${resolveImageUrl(item.image)}" alt="${item.name}" />
          <div>
            <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
              <strong style="font-size:14px;color:var(--mf-ink);">${item.name}</strong>
              <button type="button" onclick="removeCartItem('${item.key}')" style="border:none;background:none;color:var(--mf-muted);cursor:pointer;font-size:16px;" aria-label="Remove item">×</button>
            </div>
            <div style="font-size:12px;color:var(--mf-muted);margin:2px 0 6px;">${item.packLabel} (${lineKg} kg total)</div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div class="mf-qty-stepper">
                <button type="button" onclick="updateCartItemQty('${item.key}', -1)">−</button>
                <input type="text" readonly value="${item.qty}" aria-label="Quantity" />
                <button type="button" onclick="updateCartItemQty('${item.key}', 1)">+</button>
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

  summaryEl.innerHTML = `
    <div style="display:flex;justify-content:space-between;font-size:13.5px;margin-bottom:6px;">
      <span>Total Order Weight</span><strong>${totalKg.toFixed(2).replace(/\.00$/, "")} kg</strong>
    </div>
    <div style="display:flex;justify-content:space-between;font-size:15px;font-weight:800;color:var(--mf-forest);margin-bottom:12px;">
      <span>Estimated Seasonal Total</span>
      <span>${pricedSubtotal > 0 ? formatINR(pricedSubtotal) + (hasUnpriced ? " + Quote Items" : "") : "Custom Seasonal Quote"}</span>
    </div>
  `;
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
  try {
    localStorage.setItem(CUSTOMER_ORDERS_KEY, JSON.stringify(list));
  } catch (e) {}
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

function buildOrderPayload(customer) {
  let totalKg = 0;
  let pricedSubtotal = 0;
  let hasUnpriced = false;
  const items = state.cart.map((item) => {
    const prod = config.products.find((p) => p.id === item.productId);
    const rate = prod && prod.pricePerKg ? Number(prod.pricePerKg) : null;
    const lineKg = Number((item.packKg * item.qty).toFixed(2));
    totalKg += lineKg;
    const lineCost = rate ? Number((rate * lineKg).toFixed(2)) : null;
    if (lineCost !== null) pricedSubtotal += lineCost;
    else hasUnpriced = true;
    return {
      productId: item.productId,
      name: item.name,
      packLabel: item.packLabel,
      qty: item.qty,
      totalKg: lineKg,
      ratePerKg: rate,
      lineTotal: lineCost
    };
  });

  return {
    id: "MF-" + Date.now().toString().slice(-6),
    createdAt: new Date().toISOString(),
    status: "New",
    seasonLabel: config.seasonLabel,
    customer,
    items,
    totalKg: Number(totalKg.toFixed(2)),
    estimatedTotal: pricedSubtotal > 0 ? pricedSubtotal : null,
    hasUnpriced
  };
}

async function persistCustomerOrder(order) {
  const existing = getLocalOrders();
  existing.unshift(order);
  saveLocalOrders(existing);
  try {
    await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order)
    });
  } catch (e) {
    // Static / Blogspot fallback uses localStorage cleanly
  }
}

function buildOrderMessage() {
  const c = getCustomerFormDetails();
  const lines = [
    `Hello Millet Friends! I would like to place an order / request ${config.seasonLabel} pricing:`,
    ""
  ];
  state.cart.forEach((item, idx) => {
    const prod = config.products.find((p) => p.id === item.productId);
    const rate = prod && prod.pricePerKg ? `${formatINR(prod.pricePerKg)}/kg` : "Seasonal Quote";
    const kg = item.packKg * item.qty;
    lines.push(`${idx + 1}. ${item.name} — ${item.qty} × ${item.packLabel} (${kg} kg) [${rate}]`);
  });
  lines.push(
    "",
    `Name: ${c.name || "N/A"}`,
    `Phone: ${c.phone || "N/A"}`,
    c.email ? `Email: ${c.email}` : null,
    `Delivery Address: ${c.address || "N/A"}`,
    c.notes ? `Notes: ${c.notes}` : null
  );
  return lines.filter((l) => l !== null).join("\n");
}

async function submitWebsiteOrder() {
  if (state.cart.length === 0) {
    showToast("Add at least one millet product first.");
    return;
  }
  const customer = getCustomerFormDetails();
  if (!customer.name || !customer.phone || !customer.address) {
    showToast("Please enter Name, Mobile Number, and Delivery Address.");
    return;
  }
  const order = buildOrderPayload(customer);
  await persistCustomerOrder(order);
  state.cart = [];
  renderCart();
  toggleCart(false);
  showToast(`Order ${order.id} saved! Our team will contact ${customer.phone}.`);
}

async function sendWhatsAppOrder() {
  if (state.cart.length === 0) {
    showToast("Add at least one millet product first.");
    return;
  }
  const customer = getCustomerFormDetails();
  if (customer.name && customer.phone) {
    const order = buildOrderPayload(customer);
    await persistCustomerOrder(order);
  }
  const text = encodeURIComponent(buildOrderMessage());
  const num = (config.whatsappNumber || "918919168915").replace(/\D/g, "");
  const url = num ? `https://wa.me/${num}?text=${text}` : `https://wa.me/?text=${text}`;
  window.open(url, "_blank", "noopener");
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

async function loadAdminOrders() {
  const local = getLocalOrders();
  let merged = local.slice();
  try {
    const res = await fetch("/api/orders", { cache: "no-store" });
    if (res.ok) {
      const serverOrders = await res.json();
      if (Array.isArray(serverOrders)) {
        const map = new Map();
        [...serverOrders, ...local].forEach((o) => {
          if (o && o.id && !map.has(o.id)) map.set(o.id, o);
        });
        merged = Array.from(map.values()).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }
    }
  } catch (e) {}
  adminOrdersCache = merged;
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
      const waUrl = waPhone ? `https://wa.me/${waPhone.length === 10 ? "91" + waPhone : waPhone}?text=${encodeURIComponent("Hello " + (o.customer?.name || "") + ", regarding your Millet Friends order " + o.id)}` : "#";

      return `
        <div class="mf-order-card">
          <div class="mf-order-head">
            <div>
              <strong style="color:var(--mf-forest);font-size:14px;">Order #${escHtml(o.id)}</strong>
              <span style="font-size:12px;color:var(--mf-muted);margin-left:8px;">${escHtml(dateStr)}</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <select onchange="updateOrderStatus('${escHtml(o.id)}', this.value)" style="padding:5px 8px;border:1px solid var(--mf-border);border-radius:6px;font-size:12px;font-weight:700;background:#fff;">
                ${["New", "Quoted", "Confirmed", "Dispatched", "Completed"]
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

          <div class="mf-order-items">
            <div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:6px;color:var(--mf-forest);">
              <span>Ordered Items (${o.totalKg} kg total)</span>
              <span>${o.estimatedTotal ? formatINR(o.estimatedTotal) + (o.hasUnpriced ? " + Quote" : "") : "Seasonal Quote"}</span>
            </div>
            <ul style="margin:0;padding-left:18px;">
              ${(o.items || [])
                .map(
                  (it) =>
                    `<li>${escHtml(it.name)} — ${it.qty} × ${escHtml(it.packLabel)} (${it.totalKg} kg)${it.lineTotal ? " · " + formatINR(it.lineTotal) : ""}</li>`
                )
                .join("")}
            </ul>
          </div>
        </div>
      `;
    })
    .join("");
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
  showToast(`Order #${orderId} marked as ${status}`);
}

async function deleteAdminOrder(orderId) {
  adminOrdersCache = adminOrdersCache.filter((o) => o.id !== orderId);
  saveLocalOrders(getLocalOrders().filter((o) => o.id !== orderId));
  try {
    await fetch(`/api/orders?id=${encodeURIComponent(orderId)}`, { method: "DELETE" });
  } catch (e) {}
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
  renderCart();
});
