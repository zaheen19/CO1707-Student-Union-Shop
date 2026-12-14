/*

 */
const productsArray = [
 
  [10, "Red Campus Jumper", "Jumper", "Primary Red", 18.00, true, "resources_2026/images/jumpers/jumper1.jpg", "Discounted red former-brand jumper."],
  [11, "Green Heritage Jumper", "Jumper", "Forest", 18.00, true, "resources_2026/images/jumpers/jumper2.jpg", "Discounted green former-brand jumper."],
  [12, "Blue Union Jumper", "Jumper", "Primary Blue", 19.00, true, "resources_2026/images/jumpers/jumper3.jpg", "Discounted blue former-brand jumper."],
  [13, "Periwinkle Campus Jumper", "Jumper", "Light sky", 17.50, false, "resources_2026/images/jumpers/jumper4.jpg", "Light blue/periwinkle jumper (currently out of stock)."],
  [14, "Rose Knit Jumper", "Jumper", "Primary Red", 17.50, true, "resources_2026/images/jumpers/jumper5.jpg", "Discounted rose-coloured former-brand jumper."],
  [15, "Gold Union Jumper", "Jumper", "Gold", 18.50, true, "resources_2026/images/jumpers/jumper6.jpg", "Discounted gold former-brand jumper."],
  [16, "Black Heritage Jumper", "Jumper", "Primary Grey", 18.00, true, "resources_2026/images/jumpers/jumper7.jpg", "Discounted black former-brand jumper."],
  [17, "Grey Campus Jumper", "Jumper", "Silver", 17.00, true, "resources_2026/images/jumpers/jumper8.jpg", "Discounted grey former-brand jumper."],
  [18, "Burgundy Union Jumper", "Jumper", "Primary Red", 19.00, true, "resources_2026/images/jumpers/jumper9.jpg", "Discounted burgundy former-brand jumper."]
];


var discountRate = 0;

function hasStorage(type) {
  if (typeof Storage !== "undefined") {
    try {
      var testKey = "__co1707_storage_test__";
      window[type].setItem(testKey, "1");
      window[type].removeItem(testKey);
      return true;
    } catch (e) {
      return false;
    }
  }
  return false;
}


function toggleMenu() {
  var nav = document.getElementById("main-nav");
  if (nav) {
    if (nav.className.indexOf("mobile-open") === -1) {
      nav.className += " mobile-open";
    } else {
      nav.className = nav.className.replace(" mobile-open", "");
    }
  }
}


function getProductById(productId) {
  for (var i = 0; i < productsArray.length; i++) {
    if (productsArray[i][0] === productId) {
      return productsArray[i];
    }
  }
  return null;
}


function renderProducts(onlyInStock) {
  var container = document.getElementById("productList");
  if (!container) {
    return;
  }

  var htmlOutput = "";
  for (var i = 0; i < productsArray.length; i++) {
    var item = productsArray[i];
    if (onlyInStock && !item[5]) {
      continue;
    }

    var cardClass = item[5] ? "product-card" : "product-card out-of-stock";
    var statusLabel = item[5]
      ? "<span class='stock-badge-in'>In Stock</span>"
      : "<span class='stock-badge-out'>Out of Stock</span>";
    var disabledAttr = item[5] ? "" : " disabled";

    htmlOutput +=
      "<article class='" + cardClass + "'>" +
        "<img src='" + item[6] + "' alt='" + item[1] + "'>" +
        "<h2>" + item[1] + "</h2>" +
        "<p>Type: " + item[2] + " | Colour: " + item[3] + "</p>" +
        "<p>Price: £" + item[4].toFixed(2) + "</p>" +
        "<p>Status: " + statusLabel + "</p>" +
        "<p>" + item[7] + "</p>" +
        "<div class='card-buttons'>" +
          "<button type='button' class='btn-view' onclick='viewProduct(" + item[0] + ")'>View More</button>" +
          "<button type='button' class='btn-cart' onclick='addProductToCart(" + item[0] + ")'" + disabledAttr + ">Add to Cart</button>" +
        "</div>" +
      "</article>";
  }

  container.innerHTML = htmlOutput;
}

function initProductsPage() {
  renderProducts(false);
}