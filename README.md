# Portfolio

My personal site: https://sagnik-das-03.github.io/Portfolio/

Plain HTML, CSS and JavaScript with no build step. Open `index.html` in a browser to preview it.

## Add a project

Copy an entry in its group in `js/projects.js` and fill it in:

```js
{
  title: "My App",
  summary: "One sentence about it",
  folder: "my-app",
  screens: 3,
  github: "https://github.com/Sagnik-Das-03/my-app",
  demo: "https://youtu.be/...",
},
```

Pick one kind of picture, or none for a small card at the bottom of the group:

| Card | Fields | Files in `assets/projects/` |
|---|---|---|
| Phone slideshow | `folder`, `screens` (how many) | `my-app/icon.webp`, then `my-app/1.webp`, `2.webp`... at 540 × 1166 |
| Square slideshow | `folder`, `pictures` (how many) | `my-app/1.webp`, `2.webp`... at 840 × 840 |
| One picture | `image: "my-app.png"` | `my-app.png`, square |

`github` and `demo` are optional.

## Files

| Path | What it holds |
|---|---|
| `index.html` | Page text and the featured project |
| `assets/skills/` | Logos for the Skills list in `index.html` |
| `js/projects.js` | The list of projects |
| `js/project-cards.js` | Builds the cards from that list |
| `js/slideshow.js` | Autoplay shared by every slideshow |
| `js/theme.js` | Light and dark mode |
| `js/sync-demo.js` | Google Sheets sync slideshow |
| `js/phone-demo.js` | Budget Tracker's phone queue slideshow |
| `js/main.js` | Phone menu and scroll fades |
| `css/base.css` | Colours, type, links and transitions |
| `css/sections.css` | Menu, top section, About, Research, Skills and Contact |
| `css/projects.css` | Project cards and the laptop frame |
| `css/sync-demo.css` | Slideshow |
| `css/phone-demo.css` | Phone queue slideshow |
| `css/dark.css` | Dark mode colours |
| `assets/profile/` | Photos |
| `assets/projects/` | Project pictures |
