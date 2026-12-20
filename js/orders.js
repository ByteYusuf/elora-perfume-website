document.addEventListener("DOMContentLoaded", () => {
  const emptyOrders = document.getElementById("emptyOrders");
  const ordersList = document.getElementById("ordersList");

  const getActiveUserKey = () => {
    const user = typeof getCurrentUser === "function" ? getCurrentUser() : null;
    return user ? user.email : "guest";
  };

  const priceText = (usd) => {
    if (typeof formatPrice === "function") return formatPrice(usd);
    const naira = Math.round(usd * 1550).toLocaleString("en-NG");
    return `$${usd.toLocaleString()} (₦${naira})`;
  };

  const orders = JSON.parse(localStorage.getItem(`elora_orders_${getActiveUserKey()}`) || "[]");

  if (!orders.length) {
    emptyOrders.classList.remove("d-none");
    return;
  }

  ordersList.innerHTML = orders
    .map(
      (order) => `
      <div class="p-4 rounded-3" style="background: var(--bg-card); border: 1px solid var(--border-color);">
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <div>
            <span class="badge-gold me-2">${order.status}</span>
            <strong style="letter-spacing: 0.08em;">${order.id}</strong>
            <div class="small text-muted-elora mt-1">Placed on ${order.date} · ${order.paymentMethod}</div>
          </div>
          <div class="text-md-end">
            <div class="small text-muted-elora">Order Total</div>
            <div class="price-tag">${priceText(order.total)}</div>
          </div>
        </div>

        <hr style="border-color: var(--border-color);" />

        <div class="d-flex flex-column gap-2 mb-3">
          ${order.items
            .map(
              (item) => `
              <div class="d-flex align-items-center justify-content-between gap-2">
                <div class="d-flex align-items-center gap-2">
                  <img src="${item.image}" alt="${item.name}" style="width: 48px; height: 48px; object-fit: cover; border-radius: 6px;" />
                  <div>
                    <div class="small fw-semibold">${item.name}</div>
                    <div class="small text-muted-elora">${item.brand} · Qty: ${item.qty}</div>
                  </div>
                </div>
                <div class="small">${priceText(item.price * item.qty)}</div>
              </div>`
            )
            .join("")}
        </div>

        <div class="small text-muted-elora">
          <i class="bi bi-geo-alt me-1" style="color: var(--accent);"></i>
          ${order.shipping.name} — ${order.shipping.address}, ${order.shipping.city}, ${order.shipping.state} (${order.shipping.phone})
        </div>
      </div>`
    )
    .join("");
});
