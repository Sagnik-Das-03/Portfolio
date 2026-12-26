// Light or dark: follows the device until the visitor picks one. Loaded in <head> so the page never flashes
{
  const root = document.documentElement;
  const deviceIsDark = window.matchMedia("(prefers-color-scheme: dark)");
  let picked = null;
  try {
    picked = localStorage.getItem("theme");
  } catch {
    // Storage is blocked: the choice lasts until the page is closed
  }

  function applyTheme() {
    const dark = picked ? picked === "dark" : deviceIsDark.matches;
    root.dataset.theme = dark ? "dark" : "light";
    document.querySelector(".theme-btn")?.setAttribute("aria-pressed", dark);
  }

  applyTheme();
  deviceIsDark.addEventListener("change", applyTheme);
  document.addEventListener("DOMContentLoaded", () => {
    applyTheme();
    document.querySelector(".theme-btn").addEventListener("click", () => {
      picked = root.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("theme", picked);
      } catch {
        // Same as above
      }
      applyTheme();
    });
  });
}
