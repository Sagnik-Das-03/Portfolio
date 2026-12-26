// Turns the list in projects.js into cards: with a picture in the main grid, without one below it

function projectLink(text, url, title) {
  const link = document.createElement("a");
  link.className = "more";
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = text;
  link.setAttribute("aria-label", `${title}: ${text}`);
  return link;
}

// Fades through assets/projects/<folder>/1.webp, 2.webp, ... in a phone frame or on their own
function projectSlides({ title, folder, screens, pictures }, index) {
  const frame = document.createElement("div");
  frame.className = screens ? "slides phone" : "slides";
  frame.setAttribute("role", "img");
  frame.setAttribute("aria-label", screens ? `Screens from ${title}` : `Pictures from ${title}`);
  const slides = Array.from({ length: screens || pictures }, (_, i) => {
    const slide = document.createElement("img");
    slide.loading = "lazy";
    slide.alt = "";
    slide.width = screens ? 540 : 840;
    slide.height = screens ? 1166 : 840;
    slide.src = `./assets/projects/${folder}/${i + 1}.webp`;
    return slide;
  });
  frame.append(...slides);
  // Neighbouring cards change at slightly different moments
  slideshow(frame, slides, { seconds: 2.5, delay: (index % 3) * 0.5, threshold: 0.3 });
  return frame;
}

function projectCard(project, index) {
  const { title, summary, image, folder, screens, pictures, github, demo, paper } = project;
  const card = document.createElement("article");
  card.className = "tile reveal";

  const heading = document.createElement("h3");
  heading.textContent = title;
  const text = document.createElement("p");
  text.textContent = summary;
  const links = document.createElement("div");
  links.className = "links";
  if (github) links.append(projectLink("GitHub", github, title));
  if (demo) links.append(projectLink("Live Demo", demo, title));
  if (paper) links.append(projectLink("Paper", paper, title));
  if (screens) {
    const icon = document.createElement("img");
    icon.className = "card-icon";
    icon.alt = "";
    icon.width = 192;
    icon.height = 192;
    icon.src = `./assets/projects/${folder}/icon.webp`;
    card.append(icon);
  }
  card.append(heading, text, links);

  if (screens || pictures) {
    card.append(projectSlides(project, index));
  } else if (image) {
    const picture = document.createElement("img");
    picture.loading = "lazy";
    picture.alt = "";
    picture.width = 1080;
    picture.height = 1080;
    picture.src = `./assets/projects/${image}`;
    card.append(picture);
  }
  return card;
}

const isLarge = (project) => project.image || project.screens || project.pictures;

function projectGrid(projects, className) {
  const grid = document.createElement("div");
  grid.className = className;
  grid.append(...projects.map(projectCard));
  return grid;
}

// Shows or hides the cards after the first ones. projects.css decides how many those are
function showMoreButton(label, grid, heading) {
  grid.classList.add("collapsed");
  const button = document.createElement("button");
  button.className = "show-more";
  button.type = "button";
  button.textContent = label;
  button.setAttribute("aria-expanded", "false");
  button.addEventListener("click", () => {
    const collapsed = grid.classList.toggle("collapsed");
    button.textContent = collapsed ? label : "Show fewer";
    button.setAttribute("aria-expanded", String(!collapsed));
    // The page just got much shorter, so go back to the top of the group
    if (collapsed) heading.scrollIntoView({ block: "start" });
  });
  return button;
}

for (const { name, showMore, projects } of PROJECT_GROUPS) {
  const heading = document.createElement("h3");
  heading.className = "group-title reveal";
  heading.textContent = name;
  const small = projects.filter((project) => !isLarge(project));
  const group = document.querySelector("#project-groups");
  const grid = projectGrid(projects.filter(isLarge), "grid");
  group.append(heading, grid);
  if (showMore) group.append(showMoreButton(showMore, grid, heading));
  if (small.length) group.append(projectGrid(small, "grid grid-small"));
}
