const productGrid = document.getElementById("productGrid");
const filterPills = document.querySelectorAll(".filter-pill");
const searchInput = document.getElementById("searchInput");
const genderFilter = document.getElementById("genderFilter");
const sortSelect = document.getElementById("sortSelect");
const searchToggle = document.getElementById("searchToggle");

let activeCategory = "All";

function getFilteredProducts() {
  const clean = (str) => (str || "").toLowerCase().replace(/-/g, " ");
  const query = clean((searchInput?.value || "").trim());
  const gender = genderFilter?.dataset.value || "All";
  const sort = sortSelect?.dataset.value || "default";

  let list = PRODUCTS.filter((p) => {
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    const matchesGender = gender === "All" || p.gender === gender;
    const matchesSearch =
      !query ||
      clean(p.name).includes(query) ||
      clean(p.brand).includes(query) ||
      clean(p.category).includes(query) ||
      clean(p.notes).includes(query);
    return matchesCategory && matchesGender && matchesSearch;
  });

  if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);

  return list;
}


function renderProducts(list) {
  if (!productGrid) return;

  if (list.length === 0) {
    productGrid.innerHTML = `
      <div class="col-12 text-center py-5">
        <i class="bi bi-search" style="font-size: 2.5rem; color: var(--accent);"></i>
        <h4 class="mt-3">No fragrances match your filters</h4>
        <p class="text-muted-elora">Try adjusting your search or selecting another category.</p>
      </div>`;
    return;
  }

  productGrid.innerHTML = list
    .map((p) => {
      const saved = typeof isWishlisted === "function" && isWishlisted(p.id);
      return `
      <div class="col-sm-6 col-lg-4">
        <div class="product-card">
          <div class="product-img-wrap">
            <img src="${p.image}" alt="${p.name}" loading="lazy" />
            <button class="wishlist-btn ${saved ? "active" : ""}" onclick="toggleWishlist('${p.id}', this)" aria-label="${saved ? "Remove from wishlist" : "Add to wishlist"}">
              <i class="bi ${saved ? "bi-heart-fill" : "bi-heart"}"></i>
            </button>
          </div>
          <div class="p-4">
            <span class="badge-gold">${p.category}</span>
            <h5 class="mt-2 mb-1">${p.name}</h5>
            <p class="text-muted-elora small mb-3">${p.brand} · ${p.size}</p>
            <div class="d-flex justify-content-between align-items-center">
              <span class="price-tag">${formatPrice(p.price)}</span>

              <div class="d-flex gap-2">
                <a href="product.html?id=${p.id}" class="btn-elora-outline btn-sm py-1 px-2">View</a>
                <button class="btn-elora-primary btn-sm py-1 px-3" onclick="addToCart('${p.id}', 1)">Add</button>
              </div>
            </div>
          </div>
        </div>
      </div>`;
    })
    .join("");
}

function refreshCatalog() {
  renderProducts(getFilteredProducts());
}

function initFilterDropdowns() {
  const dropdowns = document.querySelectorAll(".filter-dropdown");

  function closeDropdown(dropdown, returnFocus = false) {
    const trigger = dropdown.querySelector("[data-dropdown-trigger]");
    const menu = dropdown.querySelector('[role="menu"]');
    menu.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    if (returnFocus) trigger.focus();
  }

  function openDropdown(dropdown) {
    dropdowns.forEach((item) => {
      if (item !== dropdown) closeDropdown(item);
    });

    const trigger = dropdown.querySelector("[data-dropdown-trigger]");
    const menu = dropdown.querySelector('[role="menu"]');
    menu.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    menu.querySelector('[aria-checked="true"]')?.focus();
  }

  dropdowns.forEach((dropdown) => {
    const trigger = dropdown.querySelector("[data-dropdown-trigger]");
    const menu = dropdown.querySelector('[role="menu"]');
    const options = [...menu.querySelectorAll('[role="menuitemradio"]')];

    options.forEach((option) => {
      option.tabIndex = -1;
    });

    trigger.addEventListener("click", () => {
      if (menu.hidden) openDropdown(dropdown);
      else closeDropdown(dropdown);
    });

    trigger.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        openDropdown(dropdown);
      } else if (event.key === "Escape" && !menu.hidden) {
        event.preventDefault();
        closeDropdown(dropdown, true);
      }
    });

    options.forEach((option, index) => {
      option.addEventListener("click", () => {
        dropdown.dataset.value = option.dataset.value;
        const selectedLabel = option.textContent.trim();
        dropdown.querySelector("[data-dropdown-label]").textContent = selectedLabel;
        if (trigger.dataset.labelPrefix) {
          trigger.setAttribute("aria-label", `${trigger.dataset.labelPrefix}: ${selectedLabel}`);
        }
        options.forEach((item) => item.setAttribute("aria-checked", String(item === option)));
        closeDropdown(dropdown, true);
        dropdown.dispatchEvent(new Event("change", { bubbles: true }));
      });

      option.addEventListener("keydown", (event) => {
        let nextIndex;
        if (event.key === "ArrowDown") nextIndex = (index + 1) % options.length;
        else if (event.key === "ArrowUp") nextIndex = (index - 1 + options.length) % options.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = options.length - 1;
        else if (event.key === "Escape") {
          event.preventDefault();
          closeDropdown(dropdown, true);
          return;
        } else {
          return;
        }

        event.preventDefault();
        options[nextIndex].focus();
      });
    });
  });

  document.addEventListener("pointerdown", (event) => {
    dropdowns.forEach((dropdown) => {
      if (!dropdown.contains(event.target)) closeDropdown(dropdown);
    });
  });

  document.addEventListener("focusin", (event) => {
    dropdowns.forEach((dropdown) => {
      if (!dropdown.contains(event.target)) closeDropdown(dropdown);
    });
  });
}

filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    filterPills.forEach((b) => b.classList.remove("active"));
    pill.classList.add("active");
    activeCategory = pill.dataset.category;
    refreshCatalog();
  });
});

searchInput?.addEventListener("input", refreshCatalog);
genderFilter?.addEventListener("change", refreshCatalog);
sortSelect?.addEventListener("change", refreshCatalog);
searchToggle?.addEventListener("click", () => {
  document.getElementById("shop")?.scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => searchInput?.focus(), 350);
});

// Scroll Reveal Observer
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("revealed");
    });
  },
  { threshold: 0.15 }
);

document.addEventListener("DOMContentLoaded", () => {
  initFilterDropdowns();
  refreshCatalog();
  document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right").forEach((el) => observer.observe(el));
});

document.querySelectorAll('#eloraNav .nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    const offcanvasEl = document.getElementById('eloraNav');
    if (offcanvasEl && offcanvasEl.classList.contains('show')) {
      const instance = bootstrap.Offcanvas.getInstance(offcanvasEl);
      if (instance) instance.hide();
    }
  });
});
