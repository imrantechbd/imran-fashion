// IMRAN FASHION - WEBSITE FUNCTIONS

const STORE_EMAIL = "imranzfashion@gmail.com";

// Product search
function searchProducts(event) {
  event.preventDefault();

  const input = document.getElementById("searchInput");
  const query = input.value.trim().toLowerCase();

  const products = document.querySelectorAll(".product");
  let found = 0;

  products.forEach(product => {
    const matches = product.innerText.toLowerCase().includes(query);

    product.style.display = matches ? "" : "none";

    if (matches) found++;
  });

  if (found === 0) {
    alert("দুঃখিত! এই নামে কোনো পণ্য পাওয়া যায়নি।");
  }
}

// Product inquiry
function productInquiry(name, price) {
  const subject = "পণ্য সম্পর্কে জানতে চাই: " + name;

  const message =
    "পণ্যের নাম: " + name +
    "\nদাম: " + price +
    "\n\nএই পণ্যটি সম্পর্কে বিস্তারিত জানতে চাই।";

  openEmail(subject, message);
}

// Marketplace listing
function sendListing(event) {
  event.preventDefault();

  const name = document.getElementById("sellerName").value;
  const item = document.getElementById("itemName").value;
  const price = document.getElementById("itemPrice").value;
  const category = document.getElementById("itemCategory").value;
  const condition = document.getElementById("itemCondition").value;
  const contact = document.getElementById("sellerContact").value;
  const photo = document.getElementById("itemPhoto").value;
  const description = document.getElementById("itemDescription").value;

  const message =
    "বিক্রেতার নাম: " + name +
    "\nপণ্যের নাম: " + item +
    "\nদাম: " + price +
    "\nক্যাটাগরি: " + category +
    "\nঅবস্থা: " + condition +
    "\nযোগাযোগ: " + contact +
    "\nছবি: " + photo +
    "\nবিবরণ: " + description;

  openEmail("Marketplace বিজ্ঞাপন", message);
}

// Donation form
function sendDonation(event) {
  event.preventDefault();

  const name = document.getElementById("donorName").value;
  const item = document.getElementById("donorItem").value;
  const category = document.getElementById("donorCategory").value;
  const quantity = document.getElementById("donorQuantity").value;
  const condition = document.getElementById("donorCondition").value;
  const photo = document.getElementById("donorPhoto").value;
  const description = document.getElementById("donorDescription").value;

  const message =
    "দাতার নাম: " + name +
    "\nদানের জিনিস: " + item +
    "\nক্যাটাগরি: " + category +
    "\nপরিমাণ: " + quantity +
    "\nঅবস্থা: " + condition +
    "\nছবি: " + photo +
    "\nবিবরণ: " + description;

  openEmail("Free Donation প্রস্তাব", message);
}

// Open email application
function openEmail(subject, message) {
  const url =
    "mailto:" + STORE_EMAIL +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(message);

  window.location.href = url;
}
