// Slideshow of Budget Tracker's phone queue: a phone and a laptop showing the same moment.
// Pictures: assets/projects/budget-tracker/phone/, phone-<step>.webp and desktop-<step>.webp
{
  const steps = [
    { tab: "View", title: "Your dashboard, on your phone", text: "The Android app hosts the same dashboard for any device on your Wi‑Fi." },
    { tab: "Queue", title: "Note it down anywhere", text: "It suggests bills that are due and fills in the category for you." },
    { tab: "Send", title: "Send it over your Wi‑Fi", text: "It goes encrypted, straight to your computer." },
    { tab: "Accept", title: "It counts once you accept it", text: "Nothing is added without your yes, and nothing is added twice." },
  ];
  const picture = (name, width, height) => (_, i) =>
    `<img src="./assets/projects/budget-tracker/phone/${name}-${i + 1}.webp" alt="" width="${width}" height="${height}" loading="lazy" />`;

  const root = document.querySelector("#phone-demo");
  root.innerHTML = `
    <h3>A queue in your pocket</h3>
    <div class="tabs">${steps.map((s) => `<button type="button">${s.tab}</button>`).join("")}</div>
    <div class="sync-stage">${steps.map((s) => `<div class="sync-slide"><h4>${s.title}</h4><p>${s.text}</p></div>`).join("")}</div>
    <div class="devices" role="img" aria-label="Budget Tracker on a laptop and a phone">
      <div class="laptop"><div class="screen">${steps.map(picture("desktop", 1400, 900)).join("")}</div></div>
      <div class="slides phone">${steps.map(picture("phone", 540, 1166)).join("")}</div>
    </div>
    <p class="note">Made-up data</p>`;

  const tabs = [...root.querySelectorAll(".tabs button")];
  const pictures = [...root.querySelectorAll(".screen, .phone")].map((frame) => [...frame.children]);
  const show = slideshow(root, [...root.querySelectorAll(".sync-slide")], {
    seconds: 3.5,
    onChange: (index) => {
      tabs.forEach((tab, i) => tab.setAttribute("aria-current", i === index));
      pictures.forEach((images) => images.forEach((image, i) => image.classList.toggle("active", i === index)));
    },
  });
  tabs.forEach((tab, i) => tab.addEventListener("click", () => show(i)));
}
