// ACTIVE SECTION NAVIGATION
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 150) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) link.classList.add("active");
  });
});


// DARK MODE TOGGLE
const modeBtn = document.querySelector(".mode-btn");
modeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  modeBtn.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});


// LANGUAGE TOGGLE (AR/EN)
const langBtn = document.querySelector(".lang-btn");
let currentLang = "ar";

// الزرار بيعرض اللغة اللي هتتحول ليها (الصفحة عربي -> الزرار EN)
langBtn.textContent = "EN";

// ---------- 1) النصوص الثابتة (بتتربط بـ data-key في الـ HTML) ----------
const translations = {
  ar: {
    logo: "براند علي",
    "nav-home": "الرئيسية",
    "nav-contact": "تواصل معنا",
    "nav-offers": "العروض",
    "nav-men": "رجالي وشبابي",

    "hero-name": "براند علي",
    "hero-name2": "للملابس الرجالي والشبابي",
    "hero-h3": "أفضل تشكيلة ملابس رجالي وشبابي، جودة تستاهلها وسعر يريّحك.",
    "hero-btn1": "تسوق الآن",
    "hero-btn2": "معرفة العروض",
    "hero-btn3": "تواصل معنا",

    "contact-title": "تواصل معنا",
    "contact-desc": "الصفحات الرسمية الخاصة بنا — نتشرف بتواصلك معنا",
    "contact-address": "محافظة المنيا ، مصر",

    "men-title": "👔 ملابس رجالي وشبابي",

    "offers-title": "🔥 العروض المتاحة",
    "offer-badge-1": "خصم 50%",
    "offer-1-name": "طقم رياضي كامل",
    "offer-1-desc": "طقم رياضي مريح مناسب للتدريب والخروج اليومي",
    "offer-badge-2": "عرض 2 بسعر 1",
    "offer-2-name": "تيشيرت بولو كلاسيك",
    "offer-2-desc": "اشترِ 2 واحصل على الثالث مجاناً",
    "offer-badge-3": "خصم 30%",
    "offer-3-name": "جاكيت شتوي مبطن",
    "offer-3-desc": "جاكيت دافئ بأجود خامات الشتاء",
    "offer-timer": "⏰ ينتهي خلال 3 أيام",

    footer: "© 2026 زياد أيمن – جميع الحقوق محفوظة"
  },

  en: {
    logo: "Brand Ali",
    "nav-home": "Home",
    "nav-contact": "Contact Us",
    "nav-offers": "Offers",
    "nav-men": "Men & Youth",

    "hero-name": "Brand Ali",
    "hero-name2": "Men & Youth Wear",
    "hero-h3": "The best men's & youth collection — quality you deserve, prices you'll love.",
    "hero-btn1": "Shop Now",
    "hero-btn2": "Show Offers",
    "hero-btn3": "Contact Us",

    "contact-title": "Contact Us",
    "contact-desc": "Our official pages — we're honored to hear from you",
    "contact-address": "Minya, Egypt",

    "men-title": "👔 Men & Youth Clothing",

    "offers-title": "🔥 Available Offers",
    "offer-badge-1": "50% OFF",
    "offer-1-name": "Full Tracksuit Set",
    "offer-1-desc": "Comfortable tracksuit perfect for training and daily wear",
    "offer-badge-2": "Buy 2 Get 1 Free",
    "offer-2-name": "Classic Polo T-Shirt",
    "offer-2-desc": "Buy 2 and get the third one free",
    "offer-badge-3": "30% OFF",
    "offer-3-name": "Padded Winter Jacket",
    "offer-3-desc": "Warm jacket with premium winter materials",
    "offer-timer": "⏰ Ends in 3 days",

    footer: "© 2026 Zeyad Ayman. All rights reserved."
  }
};

// ---------- 2) المنتجات (الاسم / الألوان / السعر) ----------
// بتترجم من النص العربي المكتوب في الـ HTML نفسه، مش من data-key،
// عشان كل منتج ليه اسم مختلف. لو غيّرت اسم منتج في الـ HTML
// أو ضفت منتج جديد، ضيفه هنا (الشمال = زي ما هو في الـ HTML، اليمين = الإنجليزي).

const productNames = {
  "نيشيرت بوكس فيت": "Boxy Fit T-Shirt",
  "تيشيرت بوكس فيت": "Boxy Fit T-Shirt",
  "تيشيرت اوفر سايز": "Oversized T-Shirt",
  "تيشيرت لياقه جينز": "Denim Polo Shirt",
  "تيشيرت بسوسته": "Zip T-Shirt",
  "بلوفر": "Pullover",
  "بلوفر سوسته ( قطيفة تقيل )": "Zip Pullover (Heavy Fleece)",
  "تيشيرت اوفر سايز ( خامة ميلتون )": "Oversized T-Shirt (Milton Fabric)",
  "هودي قطيفة": "Fleece Hoodie",
  "تيشيرت هودي": "Hooded T-Shirt",
  "سوت": "Suit",
  "ترنج قطيفة": "Fleece Tracksuit",
  "بلوفر قطيفة": "Fleece Pullover",
  "جاكيت": "Jacket"
};

const colorNames = {
  "بيج": "Beige",
  "اسود": "Black",
  "ابيض": "White",
  "احمر": "Red",
  "ازرق": "Blue",
  "اخضر": "Green",
  "بترولي": "Petrol Blue",
  "بني": "Brown",
  "رصاصي": "Gray",
  "كحلي": "Navy",
  "كافيه": "Café",
  "زيتي": "Olive",
  "؟": "?"
};

// توحيد الكتابة: يشيل المسافات الزيادة ويوحد الهمزات (أ/إ/آ -> ا)
// فمثلاً "أسود" و "اسود" و "أبيض" و "ابيض" بيتطابقوا لوحدهم
const norm = s => s.replace(/[أإآ]/g, "ا").replace(/\s+/g, " ").trim();
const buildMap = obj =>
  Object.fromEntries(Object.entries(obj).map(([k, v]) => [norm(k), v]));

const productNamesMap = buildMap(productNames);
const colorNamesMap = buildMap(colorNames);

// حفظ النص العربي الأصلي لكل عنصر ديناميكي قبل أي ترجمة
const dynamicEls = document.querySelectorAll(
  ".product-info h3, .product-colors, .product-price"
);
dynamicEls.forEach(el => {
  el.dataset.ar = el.textContent.trim();
});

const missing = new Set(); // أي كلمة ملهاش ترجمة بتتسجل هنا

function translateDynamic(el, lang) {
  const ar = el.dataset.ar;
  if (lang === "ar") {
    el.textContent = ar;
    return;
  }

  if (el.matches("h3")) {
    const en = productNamesMap[norm(ar)];
    if (!en) missing.add("اسم منتج: " + ar);
    el.textContent = en || ar;
  } else if (el.matches(".product-colors")) {
    el.textContent = ar
      .split("/")
      .map(part => {
        const en = colorNamesMap[norm(part)];
        if (!en) missing.add("لون: " + part.trim());
        return en || part.trim();
      })
      .join(" / ");
  } else if (el.matches(".product-price")) {
    el.textContent = ar.replace("ج.م", "EGP").replace(/؟/g, "?");
  }
}

// ---------- 3) تنفيذ التبديل ----------
langBtn.addEventListener("click", () => {
  currentLang = currentLang === "ar" ? "en" : "ar";
  document.documentElement.lang = currentLang;
  document.body.dir = currentLang === "ar" ? "rtl" : "ltr";
  langBtn.textContent = currentLang === "ar" ? "EN" : "AR";

  // النصوص الثابتة (بنتخطى عناصر المنتجات لأنها بتتترجم تحت)
  document.querySelectorAll("[data-key]").forEach(el => {
    if (el.closest(".product-info")) return;
    const text = translations[currentLang][el.dataset.key];
    if (text !== undefined) el.textContent = text;
  });

  // المنتجات
  dynamicEls.forEach(el => translateDynamic(el, currentLang));

  if (missing.size) {
    console.warn("ترجمات ناقصة، ضيفها في script.js:", [...missing]);
    missing.clear();
  }
});


// BACK TO TOP BUTTON
window.addEventListener("scroll", () => {
  document.getElementById("backToTop").classList.toggle("show", window.scrollY > 400);
});

document.getElementById("backToTop").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


// SMOOTH SCROLL FOR NAV LINKS
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// CLOSE MOBILE MENU WHEN CLICKING A NAV LINK
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.nav-links').classList.remove('active');
  });
});


// PRODUCT IMAGES: blurred background from the same image
document.querySelectorAll(".product-image").forEach(box => {
  const img = box.querySelector("img");
  if (img) box.style.setProperty("--bg", `url("${img.getAttribute("src")}")`);
});
