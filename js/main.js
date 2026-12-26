const button = document.querySelector(".menu-btn");
const menu = document.querySelector("#menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  button.setAttribute("aria-expanded", open);
}

button.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

// Fade content in the first time it scrolls into view
const items = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry, i) => {
          entry.target.style.transitionDelay = `${i * 80}ms`;
          entry.target.classList.add("shown");
          observer.unobserve(entry.target);
        });
    },
    { rootMargin: "0px 0px -8% 0px" }
  );
  items.forEach((item) => observer.observe(item));
} else {
  items.forEach((item) => item.classList.add("shown"));
}

// Highlight the menu link of the current section: the last one to pass the upper part
// of the screen, or the final one at the bottom of the page
const menuLinks = [...menu.querySelectorAll("a")];
const sections = [...document.querySelectorAll("section[id]")];

function markCurrentSection() {
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const passed = sections.filter((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.35);
  const current = atBottom ? sections.at(-1) : passed.at(-1);
  menuLinks.forEach((link) => link.setAttribute("aria-current", link.hash === `#${current?.id}`));
}

window.addEventListener("scroll", markCurrentSection, { passive: true });
window.addEventListener("resize", markCurrentSection);
markCurrentSection();
