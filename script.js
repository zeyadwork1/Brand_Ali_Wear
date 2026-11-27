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
    "contact-desc": "	الصفحات الرسمية الخاصة بنا — نتشرف بتواصلك معنا",
    "contact-address": "محافظة المنيا ، مصر",
    
    "men-title": "👔 ملابس رجالي وشبابي",
    
    "product-men-1": "سويتر بني بسحاب",
    "product-men-2": "بلوزة بولو مخططة",
    "product-men-3": "تيشيرت بولو كحلي",
    "product-men-4": "قميص كحلي كاجوال",
    "product-men-5": "قميص جينز أزرق",
    "product-men-6": "تيشيرت بولو بني",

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
    "nav-men": "Men and Youth",
    
    "hero-name": "Brand Ali",
    "hero-name2": "Men & Youth Wear",
    "hero-h3": "The best men's & youth collection — quality you deserve, prices you'll love.",
    "hero-btn1": "Shop Now",
    "hero-btn2": "Show Offers",
    "hero-btn3": "Contact Us",
    
    "contact-title": "Contact Us",
    "contact-desc": "	Our official pages — we're honored to hear from you",
    "contact-address": "Minya , Egypt",
    
    "men-title": "👔 Men and Youth's Clothing",
    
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
    
    "product-men-1": "Brown Zip Sweater",
    "product-men-2": "Striped Polo Sweater",
    "product-men-3": "Navy Polo Shirt",
    "product-men-4": "Navy Casual Shirt",
    "product-men-5": "Blue Denim Shirt",
    "product-men-6": "Brown Polo Shirt",
    
    footer: "© 2026 Zeyad Ayman. All rights reserved."
  }
};

langBtn.addEventListener("click", () => {
  currentLang = currentLang === "ar" ? "en" : "ar";
  document.documentElement.lang = currentLang;
  document.body.dir = currentLang === "ar" ? "rtl" : "ltr";
  langBtn.textContent = currentLang === "ar" ? "EN" : "AR";

  document.querySelectorAll("[data-key]").forEach(el => {
    const key = el.dataset.key;
    if (translations[currentLang][key]) {
      el.innerHTML = translations[currentLang][key];
    }
  });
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
