
"use strict";

/* =====================================
   IMRAN FASHION — SITE SETTINGS
===================================== */

const STORE_EMAIL = "imranzfashion@gmail.com";

/* =====================================
   DARK / LIGHT MODE
   Theme preference stays in this browser.
===================================== */

const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
  document.body.classList.toggle("dark-mode", theme === "dark");
  if (themeToggle) {
    themeToggle.textContent = theme === "dark" ? "☀" : "☾";
    themeToggle.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
    );
  }
}

let savedTheme = "light";

try {
  savedTheme = localStorage.getItem("imranFashionTheme") || "light";
} catch (error) {
  savedTheme = "light";
}

applyTheme(savedTheme);

themeToggle?.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark-mode")
    ? "light"
    : "dark";

  applyTheme(nextTheme);

  try {
    localStorage.setItem("imranFashionTheme", nextTheme);
  } catch (error) {
    // Theme still works for this page view.
  }
});


/* =====================================
   BANGLA / ENGLISH LANGUAGE
===================================== */

const languageToggle = document.getElementById("languageToggle");

let currentLanguage = "bn";

try {
  currentLanguage = localStorage.getItem("imranFashionLanguage") || "bn";
} catch (error) {
  currentLanguage = "bn";
}

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;

  document.querySelectorAll("[data-bn][data-en]").forEach((element) => {
    const content = element.dataset[language];
    if (content !== undefined) {
      element.innerHTML = content;
    }
  });

  if (languageToggle) {
    languageToggle.textContent = language === "bn" ? "EN" : "বাং";
    languageToggle.setAttribute(
      "aria-label",
      language === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"
    );
  }

  const search = document.getElementById("shopSearch");
  if (search) {
    search.placeholder = language === "bn"
      ? "পণ্যের নাম লিখে খুঁজুন..."
      : "Search for a product...";
  }

  const dateElement = document.getElementById("liveDate");
  if (dateElement) updateClock();

  try {
    localStorage.setItem("imranFashionLanguage", language);
  } catch (error) {
    // Language still works for this page view.
  }
}

applyLanguage(currentLanguage);

languageToggle?.addEventListener("click", () => {
  applyLanguage(currentLanguage === "bn" ? "en" : "bn");
});


/* =====================================
   LIVE BANGLADESH CLOCK
===================================== */

function updateClock() {
  const now = new Date();

  const time = new Intl.DateTimeFormat(
    currentLanguage === "bn" ? "bn-BD" : "en-BD",
    {
      timeZone: "Asia/Dhaka",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    }
  ).format(now);

  const date = new Intl.DateTimeFormat(
    currentLanguage === "bn" ? "bn-BD" : "en-BD",
    {
      timeZone: "Asia/Dhaka",
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    }
  ).format(now);

  const clockElement = document.getElementById("liveClock");
  const dateElement = document.getElementById("liveDate");

  if (clockElement) clockElement.textContent = time;
  if (dateElement) dateElement.textContent = date;
}

updateClock();
setInterval(updateClock, 1000);

document.getElementById("currentYear").textContent =
  new Date().getFullYear();


/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.textContent = isOpen ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    if (menuToggle) {
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
});


/* =====================================
   BACK TO TOP
===================================== */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  backToTop?.classList.toggle("visible", window.scrollY > 450);
});

backToTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


/* =====================================
   IMAGE PREVIEW AND VALIDATION
   Images are NOT uploaded to a server.
===================================== */

function setupImagePreview(inputId, previewId) {
  const input = document.getElementById(inputId);
  const preview = document.getElementById(previewId);

  if (!input || !preview) return;

  let currentObjectUrl = null;

  input.addEventListener("change", () => {
    const file = input.files && input.files[0];

    if (currentObjectUrl) {
      URL.revokeObjectURL(currentObjectUrl);
      currentObjectUrl = null;
    }

    preview.hidden = true;
    preview.removeAttribute("src");

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      alert("শুধু JPG, PNG বা WEBP ছবি নির্বাচন করুন।");
      input.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("ছবির সাইজ ৫ MB-এর মধ্যে রাখুন।");
      input.value = "";
      return;
    }

    currentObjectUrl = URL.createObjectURL(file);
    preview.src = currentObjectUrl;
    preview.hidden = false;
  });
}

setupImagePreview("donorPhoto", "donorPreview");
setupImagePreview("itemPhoto", "itemPreview");


/* =====================================
   EMAIL HELPERS
===================================== */

function getValue(id) {
  const element = document.getElementById(id);
  return element ? element.value.trim() : "";
}

function getSelectedFileName(id) {
  const element = document.getElementById(id);
  return element && element.files && element.files[0]
    ? element.files[0].name
    : "কোনো ছবি নির্বাচন করা হয়নি";
}

function openEmail(subject, message) {
  const mailto =
    "mailto:" + STORE_EMAIL +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(message);

  window.location.href = mailto;
}

function photoInstruction(fileName) {
  if (fileName === "কোনো ছবি নির্বাচন করা হয়নি") {
    return "ছবি: নির্বাচন করা হয়নি";
  }

  return (
    "নির্বাচিত ছবির নাম: " + fileName +
    "\nঅনুগ্রহ করে ইমেইল পাঠানোর আগে ফোনের গ্যালারি থেকে ছবিটি নিজে সংযুক্ত করুন।"
  );
}


/* =====================================
   DONATION SUBMISSION
===================================== */

function sendDonation(event) {
  event.preventDefault();

  const name = getValue("donorName");
  const item = getValue("donorItem");
  const category = getValue("donorCategory");
  const quantity = getValue("donorQuantity");
  const condition = getValue("donorCondition");
  const contact = getValue("donorContact");
  const description = getValue("donorDescription");
  const photo = getSelectedFileName("donorPhoto");

  if (!name || !item || !category || !quantity || !condition || !contact) {
    alert("অনুগ্রহ করে প্রয়োজনীয় সব তথ্য পূরণ করুন।");
    return;
  }

  const subject = "Free Donation Submission - Imran Fashion";

  const message = `
IMRAN FASHION — FREE DONATION

দাতার নাম: ${name}
দান করতে চান: ${item}
ক্যাটাগরি: ${category}
পরিমাণ: ${quantity}
জিনিসের অবস্থা: ${condition}
যোগাযোগ: ${contact}

বিবরণ:
${description || "কোনো অতিরিক্ত বিবরণ নেই।"}

${photoInstruction(photo)}

সম্মতি: ব্যবহারকারী ফর্মে সম্মতি দিয়েছেন।

অনুগ্রহ করে তথ্য যাচাই করে যোগাযোগ করুন।
এটি স্বয়ংক্রিয় প্রকাশের অনুমতি নয়।
  `.trim();

  alert(
    "এখন আপনার ইমেইল অ্যাপ খোলার চেষ্টা করা হবে। " +
    "ইমেইলটি দেখে নিজে Send চাপুন। ছবি নির্বাচন করলে সেটি সংযুক্ত করুন।"
  );

  openEmail(subject, message);
}


/* =====================================
   DONATION REQUEST
===================================== */

function sendRequest(event) {
  event.preventDefault();

  const item = getValue("requestItem");
  const contact = getValue("requestContact");
  const details = getValue("requestDetails");

  if (!item || !contact) {
    alert("অনুগ্রহ করে প্রয়োজনীয় তথ্য পূরণ করুন।");
    return;
  }

  const subject = "Free Donation Request - Imran Fashion";

  const message = `
IMRAN FASHION — PRIVATE DONATION REQUEST

প্রয়োজনীয় জিনিস: ${item}
যোগাযোগ: ${contact}

অতিরিক্ত তথ্য:
${details || "কোনো অতিরিক্ত তথ্য নেই।"}

অনুগ্রহ করে ব্যক্তির সম্মান ও গোপনীয়তা বজায় রেখে যোগাযোগ করুন।
জিনিস পাওয়া সাপেক্ষে অনুরোধ বিবেচনা করুন।
  `.trim();

  alert("ইমেইল অ্যাপ খোলার চেষ্টা করা হবে। পাঠানোর আগে তথ্য দেখে নিন।");
  openEmail(subject, message);
}


/* =====================================
   MARKETPLACE LISTING SUBMISSION
===================================== */

function sendListing(event) {
  event.preventDefault();

  const seller = getValue("sellerName");
  const item = getValue("itemName");
  const price = getValue("itemPrice");
  const category = getValue("itemCategory");
  const condition = getValue("itemCondition");
  const contact = getValue("sellerContact");
  const description = getValue("itemDescription");
  const photo = getSelectedFileName("itemPhoto");

  if (!seller || !item || !price || !category || !condition || !contact || !description) {
    alert("অনুগ্রহ করে বিজ্ঞাপনের সব প্রয়োজনীয় তথ্য পূরণ করুন।");
    return;
  }

  const subject = "Marketplace Listing Review - Imran Fashion";

  const message = `
IMRAN FASHION — MARKETPLACE LISTING

বিক্রেতার নাম: ${seller}
পণ্যের নাম: ${item}
দাম: ${price}
ক্যাটাগরি: ${category}
পণ্যের অবস্থা: ${condition}
যোগাযোগ: ${contact}

পণ্যের বিবরণ:
${description}

${photoInstruction(photo)}

সম্মতি: ব্যবহারকারী ফর্মে সম্মতি দিয়েছেন।

ADMIN REVIEW REQUIRED:
এই বিজ্ঞাপন যাচাই ও অনুমোদন ছাড়া প্রকাশ করা যাবে না।
বিক্রেতা ও পণ্যের তথ্য যাচাই করুন।
  `.trim();

  alert(
    "আপনার ইমেইল অ্যাপ খোলার চেষ্টা করা হবে। " +
    "তথ্য যাচাই করে Send চাপুন। বিজ্ঞাপন স্বয়ংক্রিয়ভাবে প্রকাশ হবে না।"
  );

  openEmail(subject, message);
}


/* =====================================
   SHOP PRODUCT SEARCH
===================================== */

function searchProducts() {
  const input = document.getElementById("shopSearch");
  const query = input ? input.value.trim().toLowerCase() : "";

  const products = document.querySelectorAll(".product-card");
  let visibleCount = 0;

  products.forEach((product) => {
    const searchableText =
      (product.dataset.search || product.textContent).toLowerCase();

    const matches = searchableText.includes(query);

    product.hidden = !matches;

    if (matches) visibleCount++;
  });

  let result = document.getElementById("searchResult");

  if (!result) {
    result = document.createElement("p");
    result.id = "searchResult";
    result.className = "sample-note";
    document.getElementById("productGrid")?.after(result);
  }

  if (query && visibleCount === 0) {
    result.textContent = currentLanguage === "bn"
      ? "কোনো পণ্য পাওয়া যায়নি।"
      : "No products found.";
  } else {
    result.textContent = "";
  }
}

document.getElementById("shopSearchButton")
  ?.addEventListener("click", searchProducts);

document.getElementById("shopSearch")
  ?.addEventListener("input", searchProducts);

document.getElementById("shopSearch")
  ?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      searchProducts();
    }
  });


/* =====================================
   PRODUCT INQUIRY
===================================== */

function productInquiry(productName) {
  const subject = "Product Inquiry - " + productName;

  const message = `
Hello Imran Fashion,

আমি এই পণ্যটি সম্পর্কে জানতে চাই:

পণ্যের নাম: ${productName}

দয়া করে পণ্যের দাম, সাইজ, প্রাপ্যতা এবং অর্ডারের নিয়ম জানাবেন।

ধন্যবাদ।
  `.trim();

  openEmail(subject, message);
}


/* =====================================
   PRAYER TIMES — ALADHAN SERVICE
   City is selected by the visitor.
   Internet connection is required.
===================================== */

const prayerCity = document.getElementById("prayerCity");
const prayerGrid = document.getElementById("prayerGrid");
const prayerDate = document.getElementById("prayerDate");
const prayerStatus = document.getElementById("prayerStatus");
const loadPrayerButton = document.getElementById("loadPrayerTimes");

const prayerNames = [
  { key: "Fajr", bn: "ফজর", en: "Fajr" },
  { key: "Sunrise", bn: "সূর্যোদয়", en: "Sunrise" },
  { key: "Dhuhr", bn: "যোহর", en: "Dhuhr" },
  { key: "Asr", bn: "আসর", en: "Asr" },
  { key: "Maghrib", bn: "মাগরিব", en: "Maghrib" },
  { key: "Isha", bn: "এশা", en: "Isha" }
];

function cleanPrayerTime(value) {
  return String(value || "").split(" ")[0];
}

async function loadPrayerTimes() {
  if (!prayerCity || !prayerGrid || !prayerStatus) return;

  const [city, country] = prayerCity.value.split("|");

  prayerStatus.textContent = currentLanguage === "bn"
    ? "নামাজের সময় লোড হচ্ছে..."
    : "Loading prayer times...";

  loadPrayerButton.disabled = true;

  try {
    const url =
      "https://api.aladhan.com/v1/timingsByCity?city=" +
      encodeURIComponent(city) +
      "&country=" +
      encodeURIComponent(country) +
      "&method=1";

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Prayer service unavailable");
    }

    const result = await response.json();

    if (result.code !== 200 || !result.data || !result.data.timings) {
      throw new Error("Prayer data unavailable");
    }

    const timings = result.data.timings;
    const dateInfo = result.data.date;

    prayerGrid.innerHTML = prayerNames.map((prayer) => {
      const name = currentLanguage === "bn" ? prayer.bn : prayer.en;
      const time = cleanPrayerTime(timings[prayer.key]);

      return `
        <div class="prayer-time">
          <span>${name}</span>
          <strong>${time}</strong>
        </div>
      `;
    }).join("");

    if (dateInfo && dateInfo.readable) {
      prayerDate.textContent =
        (currentLanguage === "bn" ? "তারিখ: " : "Date: ") +
        dateInfo.readable;
    }

    prayerStatus.textContent = currentLanguage === "bn"
      ? "সময়সূচি AlAdhan সেবা থেকে নেওয়া হয়েছে। স্থানীয় মসজিদের সময়ের সঙ্গে মিলিয়ে নিন।"
      : "Times are provided by AlAdhan. Please verify with your local mosque.";

  } catch (error) {
    prayerStatus.textContent = currentLanguage === "bn"
      ? "এই মুহূর্তে নামাজের সময় আনা যাচ্ছে না। ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।"
      : "Prayer times could not be loaded. Check your internet connection and try again.";
  } finally {
    loadPrayerButton.disabled = false;
  }
}

loadPrayerButton?.addEventListener("click", loadPrayerTimes);
prayerCity?.addEventListener("change", loadPrayerTimes);

// Load prayer times when the page opens.
loadPrayerTimes();


/* =====================================
   INITIAL PAGE SETUP
===================================== */

console.log("Imran Fashion website loaded successfully.");
