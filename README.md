# Portfolio

My personal site: https://sagnik-das-03.github.io/Portfolio/

Plain HTML, CSS and JavaScript with no build step. Open `index.html` in a browser to preview it.

## Add a project

1. Save a square picture in `assets/projects/`, for example `my-app.png` (optional).
2. Copy an entry in `js/projects.js` and fill it in:

```js
{
  title: "My App",
  summary: "One sentence about it",
  image: "my-app.png",
  github: "https://github.com/Sagnik-Das-03/my-app",
  demo: "https://youtu.be/...",
},
```

`image`, `github` and `demo` are optional. Projects without a picture become small cards at the bottom.

## Files

| Path | What it holds |
|---|---|
| `index.html` | Page text and the featured project |
| `js/projects.js` | The list of projects |
| `js/project-cards.js` | Builds the cards from that list |
| `js/sync-demo.js` | Google Sheets sync slideshow |
| `js/main.js` | Phone menu and scroll fades |
| `css/base.css` | Colours, type, links and transitions |
| `css/sections.css` | Menu, top section, About, Research, Skills and Contact |
| `css/projects.css` | Project cards and the laptop frame |
| `css/sync-demo.css` | Slideshow |
| `assets/profile/` | Photos |
| `assets/projects/` | Project pictures |
