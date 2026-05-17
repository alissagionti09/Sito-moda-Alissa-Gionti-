const body = document.body;
const themeToggle = document.querySelector(".theme-toggle");
const toggleText = document.querySelector(".toggle-text");
const revealItems = document.querySelectorAll(".reveal");

function syncThemeToggle() {
  const isDark = body.dataset.theme === "dark";
  themeToggle?.setAttribute("aria-pressed", String(isDark));
  themeToggle?.setAttribute("aria-label", isDark ? "Attiva light mode" : "Attiva dark mode");
  if (toggleText) {
    toggleText.textContent = isDark ? "Light" : "Dark";
  }
}

const storedTheme = localStorage.getItem("alissa-theme");
if (storedTheme) {
  body.dataset.theme = storedTheme;
}
syncThemeToggle();

themeToggle?.addEventListener("click", () => {
  const nextTheme = body.dataset.theme === "dark" ? "light" : "dark";
  body.dataset.theme = nextTheme;
  localStorage.setItem("alissa-theme", nextTheme);
  syncThemeToggle();
});

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
