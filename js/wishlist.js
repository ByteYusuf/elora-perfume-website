function getWishlistKey() {
  const user = typeof getCurrentUser === "function" ? getCurrentUser() : null;
  return user ? `elora_wishlist_${user.id}` : "elora_wishlist_guest";
}

function getWishlist() {
  try {
    return JSON.parse(localStorage.getItem(getWishlistKey())) || [];
  } catch {
    return [];
  }
}

function saveWishlist(list) {
  localStorage.setItem(getWishlistKey(), JSON.stringify(list));
}

function isWishlisted(productId) {
  return getWishlist().includes(productId);
}

function toggleWishlist(productId, btnEl) {
  let list = getWishlist();
  const exists = list.includes(productId);

  if (exists) {
    list = list.filter((id) => id !== productId);
    if (typeof showShopToast === "function") showShopToast("Removed from wishlist", "wishlist");
  } else {
    list.push(productId);
    if (typeof showShopToast === "function") showShopToast("Saved to wishlist", "wishlist");
  }

  saveWishlist(list);

  if (btnEl) {
    const icon = btnEl.querySelector("i");
    btnEl.classList.toggle("active", !exists);
    btnEl.setAttribute("aria-label", exists ? "Add to wishlist" : "Remove from wishlist");
    if (icon) icon.className = !exists ? "bi bi-heart-fill" : "bi bi-heart";
  }
}
