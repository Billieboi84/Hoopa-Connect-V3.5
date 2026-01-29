import {
  initAuth,
  signUp,
  signIn,
  signOut,
  getUser
} from "./js/auth.js";

/* -----------------------------
   AUTH MODAL LOADING
------------------------------*/
async function loadAuthModal() {
  const res = await fetch("./components/auth-modal.html");
  const html = await res.text();
  document.getElementById("auth-root").innerHTML = html;
}

function openAuthModal() {
  const modal = document.getElementById("auth-modal");
  if (modal) modal.classList.remove("auth-hidden");
}

function closeAuthModal() {
  const modal = document.getElementById("auth-modal");
  if (modal) modal.classList.add("auth-hidden");
}

/* -----------------------------
   UI STATE
------------------------------*/
function updateUI(user, profile) {
  const loginBtn = document.getElementById("login-open-btn");
  const logoutBtn = document.getElementById("logout-btn");
  const usernameDisplay = document.getElementById("username-display");
  const heroCTA = document.getElementById("hero-cta");

  if (user && profile) {
    // FORCE AUTHED STATE
    loginBtn.style.display = "none";
    logoutBtn.style.display = "inline-block";

    usernameDisplay.style.display = "inline-block";
    usernameDisplay.textContent = `@${profile.username}`;

    heroCTA.textContent = "Explore Community Tools";

    // 🔑 CLOSE AUTH MODAL ON SUCCESS
    closeAuthModal();
  } else {
    // FORCE LOGGED-OUT STATE
    loginBtn.style.display = "inline-block";
    logoutBtn.style.display = "none";

    usernameDisplay.style.display = "none";
    usernameDisplay.textContent = "";

    heroCTA.textContent = "Join Hoopa-Connect";
  }
}

/* -----------------------------
   CLICK HANDLERS
------------------------------*/
document.addEventListener("click", async (e) => {
  // Open auth modal
  if (
    e.target.id === "login-open-btn" ||
    e.target.id === "hero-cta"
  ) {
    const { user } = getUser();
    if (!user) openAuthModal();
  }

  // SIGN UP
  if (e.target.id === "signup-btn") {
    try {
      await signUp(
        document.getElementById("auth-email").value.trim(),
        document.getElementById("auth-password").value,
        document.getElementById("auth-username").value.trim()
      );
      // modal will close via auth:ready
    } catch (err) {
      document.getElementById("auth-error").textContent = err.message;
    }
  }

  // LOG IN
  if (e.target.id === "login-btn") {
    try {
      await signIn(
        document.getElementById("auth-email").value.trim(),
        document.getElementById("auth-password").value
      );
      // modal will close via auth:ready
    } catch (err) {
      document.getElementById("auth-error").textContent = err.message;
    }
  }

  // LOG OUT
  if (e.target.id === "logout-btn") {
    await signOut();
  }
});

/* -----------------------------
   AUTH EVENT (SOURCE OF TRUTH)
------------------------------*/
document.addEventListener("auth:ready", (e) => {
  const { user, profile } = e.detail;
  updateUI(user, profile);
});

/* -----------------------------
   INIT
------------------------------*/
async function init() {
  await loadAuthModal();
  closeAuthModal(); // Start with modal hidden
  await initAuth();
  // updateUI will be called by auth:ready event
}

init();