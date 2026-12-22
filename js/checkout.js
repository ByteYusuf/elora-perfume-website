document.addEventListener("DOMContentLoaded", () => {
  const SHIPPING_USD = 10;

  const emptyCheckout = document.getElementById("emptyCheckout");
  const checkoutContainer = document.getElementById("checkoutContainer");
  const orderConfirmation = document.getElementById("orderConfirmation");
  const orderItemsEl = document.getElementById("orderItems");
  const subtotalEl = document.getElementById("summarySubtotal");
  const shippingEl = document.getElementById("summaryShipping");
  const totalEl = document.getElementById("summaryTotal");
  const checkoutForm = document.getElementById("checkoutForm");
  const confirmedOrderIdEl = document.getElementById("confirmedOrderId");

  // Safely grab the catalog regardless of variable casing in products.js
  const catalog =
    typeof products !== "undefined"
      ? products
      : typeof PRODUCTS !== "undefined"
        ? PRODUCTS
        : [];

  const getActiveUserKey = () => {
    const user = typeof getCurrentUser === "function" ? getCurrentUser() : null;
    return user ? user.email : "guest";
  };

  const getOrdersStorageKey = () => `elora_orders_${getActiveUserKey()}`;

  const priceText = (usd) => {
    if (typeof formatPrice === "function") return formatPrice(usd);
    const naira = Math.round(usd * 1550).toLocaleString("en-NG");
    return `$${usd.toLocaleString()} (₦${naira})`;
  };

  const cart = typeof getCart === "function" ? getCart() : [];

  if (!cart.length) {
    checkoutContainer.classList.add("d-none");
    emptyCheckout.classList.remove("d-none");
    return;
  }

  // Pre-fill user name if logged in
  const currentUser = typeof getCurrentUser === "function" ? getCurrentUser() : null;
  if (currentUser && currentUser.name) {
    document.getElementById("shipName").value = currentUser.name;
  }

  // Render Order Summary
  let subtotal = 0;
  orderItemsEl.innerHTML = "";

  cart.forEach((item) => {
    const product = catalog.find((p) => String(p.id) === String(item.id));
    if (!product) return;

    const lineTotal = product.price * item.qty;
    subtotal += lineTotal;

    const row = document.createElement("div");
    row.className = "d-flex align-items-center justify-content-between gap-2";
    row.innerHTML = `
      <div class="d-flex align-items-center gap-2">
        <img src="${product.image}" alt="${product.name}" style="width: 48px; height: 48px; object-fit: cover; border-radius: 6px;" />
        <div>
          <div class="small fw-semibold">${product.name}</div>
          <div class="small text-muted-elora">Qty: ${item.qty}</div>
        </div>
      </div>
      <div class="small price-tag text-end">${priceText(lineTotal)}</div>
    `;
    orderItemsEl.appendChild(row);
  });

  const grandTotal = subtotal + SHIPPING_USD;
  subtotalEl.innerHTML = priceText(subtotal);
  shippingEl.innerHTML = priceText(SHIPPING_USD);
  totalEl.innerHTML = priceText(grandTotal);

  // Handle Order Submission
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const orderId = "ELR-" + Date.now().toString().slice(-6);
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

    const orderItems = cart
      .map((item) => {
        const product = catalog.find((p) => String(p.id) === String(item.id));
        if (!product) return null;
        return {
          id: product.id,
          name: product.name,
          brand: product.brand,
          image: product.image,
          price: product.price,
          qty: item.qty,
        };
      })
      .filter(Boolean);

    const newOrder = {
      id: orderId,
      date: new Date().toLocaleDateString("en-NG", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
      status: "Processing",
      paymentMethod,
      shipping: {
        name: document.getElementById("shipName").value.trim(),
        phone: document.getElementById("shipPhone").value.trim(),
        address: document.getElementById("shipAddress").value.trim(),
        city: document.getElementById("shipCity").value.trim(),
        state: document.getElementById("shipState").value.trim(),
      },
      items: orderItems,
      subtotal,
      shippingFee: SHIPPING_USD,
      total: grandTotal,
    };

    const existingOrders = JSON.parse(localStorage.getItem(getOrdersStorageKey()) || "[]");
    existingOrders.unshift(newOrder);
    localStorage.setItem(getOrdersStorageKey(), JSON.stringify(existingOrders));

    // Clear active user's cart
    if (typeof saveCart === "function") {
      saveCart([]);
    }
    if (typeof updateCartBadge === "function") {
      updateCartBadge();
    }

    // Show confirmation screen
    checkoutContainer.classList.add("d-none");
    confirmedOrderIdEl.textContent = orderId;
    orderConfirmation.classList.remove("d-none");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
// Active navigation link highlighting (runs on every page)
document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll("#eloraNav .nav-link");

  navLinks.forEach((link) => {
    const href = (link.getAttribute("href") || "").trim();
    if (!href) return;

    // Match exact page (e.g. wishlist.html, orders.html, index.html)
    const isMatch =
      href === currentPage ||
      (currentPage === "index.html" && href === "index.html") ||
      (window.location.hash && href.endsWith(window.location.hash));

    link.classList.toggle("active", isMatch);
  });
});
document.querySelectorAll("#eloraNav .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document
      .querySelectorAll("#eloraNav .nav-link")
      .forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
  });
});
    