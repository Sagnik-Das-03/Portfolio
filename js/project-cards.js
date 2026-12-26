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

function projectCard({ title, summary, image, github, demo }) {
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
  card.append(heading, text, links);

  if (image) {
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

document.querySelector("#projects-main").append(...PROJECTS.filter((p) => p.image).map(projectCard));
document.querySelector("#projects-more").append(...PROJECTS.filter((p) => !p.image).map(projectCard));
