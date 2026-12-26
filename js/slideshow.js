// Shared autoplay: fades through slides that share one spot, only while they are on screen
function slideshow(root, slides, { seconds, delay = 0, threshold = 0.4, onChange = () => {} }) {
  let current = 0;
  let visible = false;
  let timer;

  function schedule(extra = 0) {
    clearTimeout(timer);
    // Waits while someone is using its buttons with the keyboard
    if (visible && slides.length > 1 && !root.querySelector(":focus-visible")) {
      timer = setTimeout(() => show((current + 1) % slides.length), (seconds + extra) * 1000);
    }
  }

  function show(index) {
    current = index;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === index));
    onChange(index);
    schedule();
  }

  root.addEventListener("focusin", () => schedule());
  root.addEventListener("focusout", () => setTimeout(schedule));
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule(delay);
  }, { threshold }).observe(root);

  show(0);
  return show;
}
