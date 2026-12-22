function getCartKey() {
  const user = typeof getCurrentUser === "function" ? getCurrentUser() : null;
  return user ? `elora_cart_${user.id}` : "elora_cart_guest";
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(getCartKey())) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(getCartKey(), JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const badge = document.getElementById("cartCount");
  if (!badge) return;
  const totalItems = getCart().reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = totalItems;

  const mobileBadge = document.getElementById("cartCountMobile");
  if (mobileBadge) mobileBadge.textContent = totalQty;

}

function showShopToast(message, type = "success") {
  const existing = document.querySelector(".elora-toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.className = "elora-toast";
  toast.innerHTML = `<i class="bi ${type === "success" ? "bi-bag-check-fill" : "bi-heart-fill"} me-2"></i>${message}`;
  toast.style.cssText = `
    position: fixed;
    bottom: 24px;
    right: 24px;
    z-index: 9999;
    padding: 0.85rem 1.35rem;
    border-radius: 10px;
    font-size: 0.88rem;
    font-weight: 500;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
    background: var(--accent, #d4af37);
    color: #0b0b0c;
    transition: opacity 0.3s ease;
  `;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}

function addToCart(productId, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      size: product.size,
      image: product.image,
      qty
    });
  }

  saveCart(cart);
  showShopToast(`${product.name} added to bag`);
}

function updateCartQty(productId, delta) {
  const cart = getCart();
  const item = cart.find((i) => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    const filtered = cart.filter((i) => i.id !== productId);
    saveCart(filtered);
  } else {
    saveCart(cart);
  }
  if (typeof renderCartPage === "function") renderCartPage();
}

function removeFromCart(productId) {
  const cart = getCart().filter((i) => i.id !== productId);
  saveCart(cart);
  showShopToast("Item removed from bag");
  if (typeof renderCartPage === "function") renderCartPage();
}

// Render cart.html if present
function renderCartPage() {
  const container = document.getElementById("cartItemsContainer");
  const summaryEl = document.getElementById("cartSummary");
  if (!container) return;

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="text-center py-5">
        <i class="bi bi-bag-x" style="font-size: 3.5rem; color: var(--accent);"></i>
        <h3 class="mt-3">Your bag is empty</h3>
        <p class="text-muted-elora mb-4">Explore our curated fragrances to find your signature scent.</p>
        <a href="index.html#shop" class="btn-elora-primary">Continue Shopping</a>
      </div>`;
    if (summaryEl) summaryEl.style.display = "none";
    return;
  }

  if (summaryEl) summaryEl.style.display = "block";

  container.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item-card p-3 mb-3 d-flex flex-column flex-sm-row align-items-sm-center gap-3">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img rounded" />
        <div class="flex-grow-1">
          <h5 class="mb-1">${item.name}</h5>
          <p class="text-muted-elora small mb-1">${item.brand} · ${item.size}</p>
          <span class="price-tag">$${item.price}</span>
        </div>
        <div class="d-flex align-items-center gap-3">
          <div class="qty-control d-inline-flex align-items-center border rounded" style="border-color: var(--border-color) !important;">
            <button class="qty-btn" onclick="updateCartQty('${item.id}', -1)" aria-label="Decrease">−</button>
            <span class="px-3 fw-semibold">${item.qty}</span>
            <button class="qty-btn" onclick="updateCartQty('${item.id}', 1)" aria-label="Increase">+</button>
          </div>
          <span class="fw-semibold" style="min-width: 70px; text-align: right;">$${item.price * item.qty}</span>
          <button class="nav-icon-btn text-danger" onclick="removeFromCart('${item.id}')" title="Remove">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      </div>`
    )
    .join("");

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const delivery = subtotal > 0 ? 10 : 0;

  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setTxt("summaryItemCount", totalCount);
  setTxt("summarySubtotal", `$${subtotal}`);
  setTxt("summaryDelivery", `$${delivery}`);
  setTxt("summaryTotal", `$${subtotal + delivery}`);
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  renderCartPage();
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
const badge = document.getElementById("cartCount");
if (badge) {
  badge.textContent = totalItems;
  badge.style.display = totalItems > 0 ? "inline-flex" : "none";
}

