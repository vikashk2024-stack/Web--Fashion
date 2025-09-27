document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("login-form-container");
  const signupForm = document.getElementById("signup-form-container");
  const overlay = document.getElementById("modal-overlay");

  const showSignupNav = document.getElementById("signup-nav-btn");
  const showLoginNav = document.getElementById("login-nav-btn");
  const showSignupLink = document.getElementById("show-signup");
  const showLoginLink = document.getElementById("show-login");
  const closeButtons = document.querySelectorAll(".close-button");

  function openModal(type) {
    overlay.style.display = "block";
    if (type === "login") {
      loginForm.style.display = "block";
      signupForm.style.display = "none";
    } else {
      signupForm.style.display = "block";
      loginForm.style.display = "none";
    }
  }

  function closeModal() {
    overlay.style.display = "none";
    loginForm.style.display = "none";
    signupForm.style.display = "none";
  }

  showLoginNav.addEventListener("click", () => openModal("login"));
  showSignupNav.addEventListener("click", () => openModal("signup"));
  showSignupLink.addEventListener("click", e => { e.preventDefault(); openModal("Signup"); });
  showLoginLink.addEventListener("click", e => { e.preventDefault(); openModal("login"); });

  closeButtons.forEach(btn => btn.addEventListener("click", closeModal));
  overlay.addEventListener("click", closeModal);
});
