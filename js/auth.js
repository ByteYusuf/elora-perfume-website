const USERS_KEY = "elora_users";
const CURRENT_USER_KEY = "currentUser";

const PROTECTED_PAGES = [
  "checkout.html",
  "orders.html"
];

// Helpers
function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem(CURRENT_USER_KEY));
  } catch {
    return null;
  }
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showAlert(el, message, type = "error") {
  if (!el) return;
  el.textContent = message;
  el.className = `auth-alert show ${type}`;
}

function getCurrentPageName() {
  const path = window.location.pathname.split("/").pop();
  return path === "" ? "index.html" : path.toLowerCase();
}

// ===== 1. Route Protection & Navbar User State =====
function protectAndHydrateNav() {
  const page = getCurrentPageName();
  const user = getCurrentUser();

  if (PROTECTED_PAGES.includes(page) && !user) {
    window.location.href = "login.html";
    return;
  }

  // If already logged in and visiting login/signup, redirect to store
  if ((page === "login.html" || page === "signup.html") && user) {
    window.location.href = "index.html";
    return;
  }

  // Update navbar greeting & logout button on protected pages
  const greetingEl = document.getElementById("userGreeting");
  const authBtn = document.getElementById("authActionBtn");

  if (user && greetingEl) {
    const firstName = user.fullName.trim().split(" ")[0];
    greetingEl.textContent = `Hi, ${firstName}`;
  }

  if (user && authBtn) {
    const firstName = user.fullName ? user.fullName.trim().split(" ")[0] : "Account";
    authBtn.innerHTML = `<i class="bi bi-person-circle"></i> <span>${firstName}</span> <i class="bi bi-box-arrow-right ms-1"></i>`;
    authBtn.setAttribute("href", "#");
    authBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const modal = new bootstrap.Modal(document.getElementById("logoutConfirmModal"));
      modal.show();
    });
  }

  document.getElementById("confirmLogoutBtn")?.addEventListener("click", () => {
    localStorage.removeItem(CURRENT_USER_KEY);
    window.location.href = "login.html";
  });

}

// ===== 2. Password Visibility Toggle =====
function initPasswordToggles() {
  document.querySelectorAll(".password-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.target;
      const input = document.getElementById(targetId);
      const icon = btn.querySelector("i");
      if (!input) return;

      const isHidden = input.type === "password";
      input.type = isHidden ? "text" : "password";
      if (icon) {
        icon.className = isHidden ? "bi bi-eye-slash" : "bi bi-eye";
      }
    });
  });
}

// ===== 3. Sign Up Handler =====
function initSignupForm() {
  const form = document.getElementById("signupForm");
  if (!form) return;

  const alertBox = document.getElementById("authAlert");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!fullName || !email || !password || !confirmPassword) {
      return showAlert(alertBox, "Please fill in all fields.");
    }

    if (!isValidEmail(email)) {
      return showAlert(alertBox, "Please enter a valid email address.");
    }

   const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

if (!strongPasswordRegex.test(password)) {
  return showAlert(
    alertBox,
    "Password must be at least 8 characters and include an uppercase letter, a lowercase letter, and a number."
  );
}


    if (password !== confirmPassword) {
      return showAlert(alertBox, "Passwords do not match.");
    }

    const users = getUsers();
    if (users.some((u) => u.email === email)) {
      return showAlert(alertBox, "An account with this email already exists.");
    }

       const submitBtn = form.querySelector('button[type="submit"]');
    setButtonLoading(submitBtn, true, "Creating account...");

    setTimeout(() => {
      users.push({
        id: "usr_" + Date.now(),
        fullName,
        email,
        password
      });

      saveUsers(users);
      setButtonLoading(submitBtn, false);
      showAlert(alertBox, "Account created! Redirecting to login ...", "success");
      form.reset();

      setTimeout(() => {
        window.location.href = "login.html";
      }, 1200);
    }, 1500);

  });
}

// ===== 4. Login Handler =====
function initLoginForm() {
  const form = document.getElementById("loginForm");
  if (!form) return;

  const alertBox = document.getElementById("authAlert");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    if (!email || !password) {
      return showAlert(alertBox, "Please enter both your email and password.");
    }

      const submitBtn = form.querySelector('button[type="submit"]');
    setButtonLoading(submitBtn, true, "Signing in...");

    setTimeout(() => {
      const users = getUsers();
      const matchedUser = users.find(
        (u) => u.email === email && u.password === password
      );

      if (!matchedUser) {
        setButtonLoading(submitBtn, false);
        return showAlert(alertBox, "Invalid email or password. Please try again.");
      }

           // Store session without exposing password in currentUser
      localStorage.setItem(
        CURRENT_USER_KEY,
        JSON.stringify({
          id: matchedUser.id,
          fullName: matchedUser.fullName,
          email: matchedUser.email
        })
      );

      showAlert(alertBox, "Welcome back! Redirecting to ÉLORA ...", "success");
      setTimeout(() => {
        window.location.href = "index.html";
      }, 800);
    }, 1200);

      
   
  });
}

// Run on load
protectAndHydrateNav();
document.addEventListener("DOMContentLoaded", () => {
  initPasswordToggles();
  initSignupForm();
  initLoginForm();
});

// Reusable button loading spinner helper
function setButtonLoading(btn, isLoading, loadingText = "Please wait...") {
  if (!btn) return;

  if (isLoading) {
    btn.dataset.originalText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>${loadingText}`;
  } else {
    btn.disabled = false;
    btn.innerHTML = btn.dataset.originalText || "Submit";
  }
}




