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


function viewProduct(productId) {
  var selected = getProductById(productId);
  if (selected && hasStorage("sessionStorage")) {
    sessionStorage.setItem("selectedProduct", JSON.stringify({
      id: selected[0],
      title: selected[1],
      category: selected[2],
      color: selected[3],
      price: selected[4],
      inStock: selected[5],
      src: selected[6],
      description: selected[7]
    }));
  }
  window.location.href = "item.html";
}

function initItemPage() {
  var titleEl = document.getElementById("itemTitle");
  if (!titleEl) {
    return;
  }

  if (!hasStorage("sessionStorage")) {
    titleEl.innerHTML = "Session storage not supported";
    return;
  }

  var raw = sessionStorage.getItem("selectedProduct");
  if (!raw) {
    titleEl.innerHTML = "No item selected";
    var descEl = document.getElementById("itemDescription");
    var addBtn = document.getElementById("addToCartBtn");
    if (descEl) {
      descEl.innerHTML = "Please select an item from the Products page.";
    }
    if (addBtn) {
      addBtn.style.display = "none";
    }
    return;
  }

  var item = JSON.parse(raw);
  titleEl.innerHTML = item.title;

  var imgEl = document.getElementById("itemImage");
  if (imgEl) {
    imgEl.src = item.src;
    imgEl.alt = item.title;
  }

  var colorEl = document.getElementById("itemColor");
  var priceEl = document.getElementById("itemPrice");
  var stockEl = document.getElementById("itemStock");
  var descField = document.getElementById("itemDescription");
  var btnEl = document.getElementById("addToCartBtn");
  var feedbackEl = document.getElementById("cartFeedback");

  if (colorEl) {
    colorEl.innerHTML = item.color;
  }
  if (priceEl) {
    priceEl.innerHTML = Number(item.price).toFixed(2);
  }
  if (stockEl) {
    stockEl.innerHTML = item.inStock ? "In Stock" : "Out of Stock";
  }
  if (descField) {
    descField.innerHTML = item.description;
  }

  if (!item.inStock) {
    if (btnEl) {
      btnEl.disabled = true;
    }
    if (feedbackEl) {
      feedbackEl.innerHTML = "This item is currently out of stock.";
    }
  }
}

function storeInCart(productRow) {
  if (!productRow || !productRow[5] || !hasStorage("localStorage")) {
    return false;
  }

  var cartRaw = localStorage.getItem("suCart");
  var cart = cartRaw ? JSON.parse(cartRaw) : [];
  var found = false;

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === productRow[0]) {
      cart[i].qty = cart[i].qty + 1;
      found = true;
      break;
    }
  }

  if (!found) {
    cart.push({
      id: productRow[0],
      title: productRow[1],
      color: productRow[3],
      price: Number(productRow[4]),
      qty: 1
    });
  }

  localStorage.setItem("suCart", JSON.stringify(cart));
  return true;
}

function addProductToCart(productId) {
  var selected = getProductById(productId);
  if (storeInCart(selected)) {
    window.location.href = "cart.html";
  }
}

function addSelectedItemToCart() {
  if (!hasStorage("sessionStorage")) {
    return;
  }
  var raw = sessionStorage.getItem("selectedProduct");
  if (!raw) {
    return;
  }
  var item = JSON.parse(raw);
  var productRow = getProductById(item.id);
  if (storeInCart(productRow)) {
    var feedbackEl = document.getElementById("cartFeedback");
    if (feedbackEl) {
      feedbackEl.innerHTML = item.title + " added to cart!";
    }
  }
}

function initCartPage() {
  renderCart();
}

function renderCart() {
  var container = document.getElementById("cartItemsContainer");
  if (!container) {
    return;
  }

  var cart = [];
  if (hasStorage("localStorage")) {
    var raw = localStorage.getItem("suCart");
    if (raw) {
      cart = JSON.parse(raw);
    }
  }

  var htmlOutput = "";
  var subtotal = 0;

  if (cart.length === 0) {
    htmlOutput = "<p>Your cart is currently empty.</p>";
  } else {
    for (var i = 0; i < cart.length; i++) {
      var entry = cart[i];
      var qty = parseInt(entry.qty, 10);
      if (isNaN(qty) || qty < 1) {
        qty = 1;
      }
      var lineTotal = Number(entry.price) * qty;
      subtotal += lineTotal;

      htmlOutput +=
        "<div class='cart-row'>" +
          "<h3>" + entry.title + "</h3>" +
          "<p>Colour: " + entry.color + " | Unit Price: £" + Number(entry.price).toFixed(2) + "</p>" +
          "<label for='qty-" + i + "'>Quantity: </label>" +
          "<input type='number' id='qty-" + i + "' min='1' value='" + qty + "' onchange='updateQuantity(" + i + ", this.value)'>" +
          " <button type='button' onclick='removeCartItem(" + i + ")'>Remove</button>" +
          "<p>Line Total: £" + lineTotal.toFixed(2) + "</p>" +
        "</div>";
    }
  }

  container.innerHTML = htmlOutput;

  var discountAmount = subtotal * discountRate;
  var total = subtotal - discountAmount;

  var subtotalEl = document.getElementById("cartSubtotal");
  var discountEl = document.getElementById("cartDiscount");
  var totalEl = document.getElementById("cartTotal");

  if (subtotalEl) {
    subtotalEl.innerHTML = subtotal.toFixed(2);
  }
  if (discountEl) {
    discountEl.innerHTML = discountAmount.toFixed(2);
  }
  if (totalEl) {
    totalEl.innerHTML = total.toFixed(2);
  }
}

function updateQuantity(index, newQty) {
  if (!hasStorage("localStorage")) {
    return;
  }
  var qty = parseInt(newQty, 10);
  if (isNaN(qty) || qty < 1) {
    qty = 1;
  }
  var cart = JSON.parse(localStorage.getItem("suCart") || "[]");
  if (cart[index]) {
    cart[index].qty = qty;
    localStorage.setItem("suCart", JSON.stringify(cart));
    renderCart();
  }
}

function removeCartItem(index) {
  if (!hasStorage("localStorage")) {
    return;
  }
  var cart = JSON.parse(localStorage.getItem("suCart") || "[]");
  cart.splice(index, 1);
  localStorage.setItem("suCart", JSON.stringify(cart));
  renderCart();
}

function clearCart() {
  if (hasStorage("localStorage")) {
    localStorage.removeItem("suCart");
  }
  discountRate = 0;
  var msgEl = document.getElementById("discountMessage");
  if (msgEl) {
    msgEl.innerHTML = "Cart emptied.";
  }
  renderCart();
}

function applyDiscountCode() {
  var inputEl = document.getElementById("discountCodeInput");
  var msgEl = document.getElementById("discountMessage");
  if (!inputEl) {
    return;
  }

  var code = inputEl.value.trim().toUpperCase();
  if (code === "UNION10") {
    discountRate = 0.10;
    if (msgEl) {
      msgEl.innerHTML = "Code UNION10 applied (10% off).";
    }
  } else {
    discountRate = 0;
    if (msgEl) {
      msgEl.innerHTML = "Invalid discount code.";
    }
  }
  renderCart();
}
