const passwordInput = document.getElementById("password");
const toggleBtn = document.getElementById("password-toggle");

if (passwordInput && toggleBtn) {
  const iconEye = toggleBtn.querySelector(".icon-eye");
  const iconEyeOff = toggleBtn.querySelector(".icon-eye-off");

  toggleBtn.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    toggleBtn.setAttribute("aria-pressed", String(isHidden));
    toggleBtn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
    iconEye?.classList.toggle("hidden", isHidden);
    iconEyeOff?.classList.toggle("hidden", !isHidden);
  });
}

document.querySelector(".login-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
});
