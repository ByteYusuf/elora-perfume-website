const THEME_KEY = "elora_theme";

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);

  const isDark = theme === "dark";
  document.querySelectorAll(".theme-toggle-btn").forEach((btn) => {
    const icon = btn.querySelector("i");
    const label = btn.querySelector(".theme-label");
    if (icon) icon.className = isDark ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
    if (label) label.textContent = isDark ? "Gold" : "Dark";
  });
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || "dark";
  applyTheme(saved);

  document.querySelectorAll(".theme-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      applyTheme(current === "dark" ? "gold" : "dark");
    });
  });
}

document.addEventListener("DOMContentLoaded", initTheme);
