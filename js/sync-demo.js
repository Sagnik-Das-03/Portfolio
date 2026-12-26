// Slideshow of how Budget Tracker syncs with Google Sheets. All rows are made up.
{
  const SECONDS_PER_SLIDE = 5;
  const coffee = { id: "TXN-2026-000126", name: "Coffee", category: "Food-Order", amount: "₹456.65" };
  const blinkit = { id: "TXN-2026-000125", name: "Blinkit", category: "Quick-Commerce", amount: "₹664.19" };
  const cab = { id: "TXN-2026-000124", name: "Cab ride", category: "Transport", amount: "₹245.49" };
  const edited = { ...blinkit, category: "Groceries", changed: true };

  const slides = [
    {
      tab: "Add",
      title: "Add a transaction",
      text: "It's saved on your computer first, so you never wait for Google.",
      arrow: "",
      app: [{ ...coffee, changed: true, status: "pending" }, blinkit, cab],
      sheet: [blinkit, cab],
    },
    {
      tab: "Sync",
      title: "It appears in your Sheet",
      text: "The next sync adds the row and marks it as synced.",
      arrow: "→",
      app: [{ ...coffee, changed: true }, blinkit, cab],
      sheet: [{ ...coffee, changed: true }, blinkit, cab],
    },
    {
      tab: "Edit",
      title: "Edit it in Google Sheets",
      text: "Change a category in the Sheet, and the app picks it up.",
      arrow: "←",
      app: [coffee, edited, cab],
      sheet: [coffee, edited, cab],
    },
    {
      tab: "Resolve",
      title: "Both sides changed? You choose",
      text: "Nothing is silently overwritten.",
      arrow: "↔",
      app: [{ ...coffee, amount: "₹480.00", changed: true, status: "conflict" }, { ...blinkit, category: "Groceries" }, cab],
      sheet: [{ ...coffee, amount: "₹465.00", changed: true }, { ...blinkit, category: "Groceries" }, cab],
      choices: ["Keep App", "Keep Sheets", "Keep Both"],
    },
  ];

  const appRow = ({ name, category, amount, changed, status = "synced" }) => `
    <li class="${changed ? "changed" : ""}">
      <span><b>${name}</b><small>${category}</small></span>
      <span class="amount">${amount}<small class="status ${status}">${status}</small></span>
    </li>`;

  const sheetRow = ({ id, name, category, amount, changed } = {}) => `
    <tr class="${changed ? "changed" : ""}">
      <td class="id">${id ?? "&nbsp;"}</td><td>${name ?? ""}</td><td>${category ?? ""}</td><td>${amount ?? ""}</td>
    </tr>`;

  const slideHtml = ({ title, text, arrow, app, sheet, choices = [] }) => `
    <div class="sync-slide">
      <h4>${title}</h4>
      <p>${text}</p>
      <div class="sync-panes">
        <div class="pane">
          <div class="pane-title"><img src="./assets/projects/budget-tracker/icon.svg" alt="" width="22" height="22" />Budget Tracker</div>
          <ul>${app.map(appRow).join("")}</ul>
        </div>
        <div class="sync-arrow" aria-hidden="true">${arrow}</div>
        <div class="pane sheet">
          <div class="pane-title">Google Sheets</div>
          <table>
            <thead><tr><th class="id">Transaction ID</th><th>Description</th><th>Category</th><th>Amount</th></tr></thead>
            <tbody>${[0, 1, 2].map((i) => sheetRow(sheet[i])).join("")}</tbody>
          </table>
        </div>
      </div>
      <div class="sync-choices">${choices.map((c) => `<span>${c}</span>`).join("")}</div>
    </div>`;

  const root = document.querySelector("#sync-demo");
  root.innerHTML = `
    <h3>In sync with Google Sheets</h3>
    <div class="sync-controls">
      <div class="tabs">${slides.map((s) => `<button type="button">${s.tab}</button>`).join("")}</div>
      <button type="button" class="sync-play"></button>
    </div>
    <div class="sync-stage">${slides.map(slideHtml).join("")}</div>
    <p class="note">Illustration with made-up data</p>`;

  const tabs = [...root.querySelectorAll(".tabs button")];
  const panels = [...root.querySelectorAll(".sync-slide")];
  const playButton = root.querySelector(".sync-play");
  let current = 0;
  let playing = true;
  let visible = false;
  let timer;

  function schedule() {
    clearTimeout(timer);
    if (playing && visible) timer = setTimeout(() => show((current + 1) % slides.length), SECONDS_PER_SLIDE * 1000);
  }

  function show(index) {
    current = index;
    tabs.forEach((tab, i) => tab.setAttribute("aria-current", i === index));
    panels.forEach((panel, i) => panel.classList.toggle("active", i === index));
    schedule();
  }

  function setPlaying(on) {
    playing = on;
    playButton.textContent = on ? "Pause" : "Play";
    schedule();
  }

  tabs.forEach((tab, i) =>
    tab.addEventListener("click", () => {
      setPlaying(false);
      show(i);
    })
  );
  playButton.addEventListener("click", () => setPlaying(!playing));

  // Only runs while it is on screen
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }, { threshold: 0.4 }).observe(root);

  show(0);
  setPlaying(true);
}
