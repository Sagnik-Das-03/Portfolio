// Budget Tracker's slideshow: three views (desktop, Google Sheets, phone) that play one after another.
// All data shown is made up. Pictures are in assets/projects/budget-tracker/.
{
  const SECONDS_PER_SLIDE = 3;
  const folder = "./assets/projects/budget-tracker";
  const coffee = { id: "TXN-2026-000126", name: "Coffee", category: "Food-Order", amount: "₹456.65" };
  const blinkit = { id: "TXN-2026-000125", name: "Blinkit", category: "Quick-Commerce", amount: "₹664.19" };
  const cab = { id: "TXN-2026-000124", name: "Cab ride", category: "Transport", amount: "₹245.49" };
  const edited = { ...blinkit, category: "Groceries", changed: true };

  // One entry per slide. Pictures: desktop, phone. Rows: app, sheet, arrow, choices.
  const views = [
    {
      tab: "Desktop",
      slides: [
        { step: "Dashboard", title: "See what's left this month", text: "And where you'll likely be on the last day.", desktop: "dashboard.png" },
        { step: "Transactions", title: "Every transaction in one place", text: "Search and filter, with totals as you go.", desktop: "transactions.png" },
        { step: "Recurring", title: "Bills and subscriptions, found for you", text: "It spots what repeats and tells you what's still to come.", desktop: "recurring.png" },
      ],
    },
    {
      tab: "Google Sheets",
      slides: [
        {
          step: "Add",
          title: "Add a transaction",
          text: "It's saved on your computer first, so you never wait for Google.",
          arrow: "",
          app: [{ ...coffee, changed: true, status: "pending" }, blinkit, cab],
          sheet: [blinkit, cab],
        },
        {
          step: "Sync",
          title: "It appears in your Sheet",
          text: "The next sync adds the row and marks it as synced.",
          arrow: "→",
          app: [{ ...coffee, changed: true }, blinkit, cab],
          sheet: [{ ...coffee, changed: true }, blinkit, cab],
        },
        {
          step: "Edit",
          title: "Edit it in Google Sheets",
          text: "Change a category in the Sheet, and the app picks it up.",
          arrow: "←",
          app: [coffee, edited, cab],
          sheet: [coffee, edited, cab],
        },
        {
          step: "Resolve",
          title: "Both sides changed? You choose",
          text: "Nothing is silently overwritten.",
          arrow: "↔",
          app: [{ ...coffee, amount: "₹480.00", changed: true, status: "conflict" }, { ...blinkit, category: "Groceries" }, cab],
          sheet: [{ ...coffee, amount: "₹465.00", changed: true }, { ...blinkit, category: "Groceries" }, cab],
          choices: ["Keep App", "Keep Sheets", "Keep Both"],
        },
      ],
    },
    {
      tab: "Phone",
      slides: [
        { step: "View", title: "Your dashboard, on your phone", text: "The Android app hosts the same dashboard for any device on your Wi‑Fi." },
        { step: "Queue", title: "Note it down anywhere", text: "It suggests bills that are due and fills in the category for you." },
        { step: "Send", title: "Send it over your Wi‑Fi", text: "It goes encrypted, straight to your computer." },
        { step: "Accept", title: "It counts once you accept it", text: "Nothing is added without your yes, and nothing is added twice." },
      ].map((slide, i) => ({ ...slide, desktop: `phone/desktop-${i + 1}.webp`, phone: `phone/phone-${i + 1}.webp` })),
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

  const picture = (file, alt, width, height) =>
    `<img src="${folder}/${file}" alt="${alt}" width="${width}" height="${height}" loading="lazy" />`;

  const devicesHtml = (slides) => `
    <div class="devices">
      <div class="laptop"><div class="screen">${slides.map((s) => picture(s.desktop, `${s.title}, on a laptop`, 1400, 900)).join("")}</div></div>
      ${slides[0].phone ? `<div class="slides phone">${slides.map((s) => picture(s.phone, `${s.title}, on a phone`, 540, 1166)).join("")}</div>` : ""}
    </div>`;

  const sheetsHtml = (slides) => `
    <div class="stack">${slides.map(({ arrow, app, sheet, choices = [] }) => `
      <div>
        <div class="sync-panes">
          <div class="pane">
            <div class="pane-title"><img src="${folder}/icon.svg" alt="" width="22" height="22" />Budget Tracker</div>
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
      </div>`).join("")}
    </div>`;

  // Every slide of every view, in the order they play
  const all = views.flatMap((view, v) => view.slides.map((slide, position) => ({ ...slide, v, position })));
  const first = (v) => all.findIndex((slide) => slide.v === v);

  const root = document.querySelector("#budget-demo");
  root.innerHTML = `
    <div class="tabs">${views.map((view) => `<button type="button">${view.tab}</button>`).join("")}</div>
    <div class="stack">${views.map((view) => `
      <div class="steps">${view.slides.map((s) => `<button type="button">${s.step}</button>`).join("")}</div>`).join("")}
    </div>
    <div class="stack">${all.map((s) => `<div class="caption"><h4>${s.title}</h4><p>${s.text}</p></div>`).join("")}</div>
    <div class="stack views">${views.map(({ slides }) => `<div>${slides[0].app ? sheetsHtml(slides) : devicesHtml(slides)}</div>`).join("")}</div>
    <p class="note">Made-up data</p>`;

  const tabs = [...root.querySelectorAll(".tabs button")];
  const steps = [...root.querySelectorAll(".steps button")];
  const panels = [...root.querySelectorAll(".views > div")];
  const stepRows = [...root.querySelectorAll(".steps")];
  // Things inside a view that change with its slides
  const frames = panels.map((panel) => [...panel.querySelectorAll(".screen, .phone, .stack")].map((frame) => [...frame.children]));
  const activate = (items, index) => items.forEach((item, i) => item.classList.toggle("active", i === index));
  const mark = (items, index) => items.forEach((item, i) => item.setAttribute("aria-current", i === index));

  const show = slideshow(root, [...root.querySelectorAll(".caption")], {
    seconds: SECONDS_PER_SLIDE,
    onChange: (index) => {
      const { v, position } = all[index];
      mark(tabs, v);
      mark(steps, index);
      activate(panels, v);
      activate(stepRows, v);
      frames[v].forEach((items) => activate(items, position));
    },
  });
  // The first slide of each view is ready before the view fades in
  frames.forEach((view) => view.forEach((items) => activate(items, 0)));
  tabs.forEach((tab, v) => tab.addEventListener("click", () => show(first(v))));
  steps.forEach((button, i) => button.addEventListener("click", () => show(i)));
}
