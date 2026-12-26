/*
 * The project cards on the page, in groups, in the order they appear.
 *
 * To add a project:
 *   1. Save a square picture as assets/projects/<name>.png (optional)
 *   2. Copy an entry in its group below and fill it in
 *
 * A group with a showMore label starts with its first row or two of cards, and
 * a button with that label shows the rest. So put the strongest projects first.
 *
 * title    name on the card
 * summary  one sentence
 * image    file name in assets/projects/. Leave it out for a small card
 * folder   folder in assets/projects/ with slideshow pictures: 1.webp, 2.webp...
 * screens  how many of them there are, if they are phone screenshots. They play
 *          in a phone frame, and the folder needs the app's icon.webp too
 * pictures how many of them there are, if they are square pictures
 * github   link to the repo (optional)
 * demo     link to a video or live site (optional)
 * paper    link to a published paper (optional)
 */
const PROJECT_GROUPS = [
  {
    name: "Machine Learning",
    projects: [
      {
        title: "Satellite Segmentation",
        summary: "Land cover segmentation with U‑Net and smooth patch blending, reaching 70% IoU",
        folder: "satellite-segmentation",
        pictures: 6,
        github: "https://github.com/Sagnik-Das-03/Unet-LandCover",
      },
      {
        title: "GAN U‑Net Experiments",
        summary: "Lung CT segmentation with GANs and U‑Nets, 84.39% accurate in our paper",
        folder: "gan-unet",
        pictures: 6,
        github: "https://github.com/Sagnik-Das-03/UnetGanModelsExperiments",
        paper: "https://doi.org/10.1007/s40031-025-01203-6",
      },
      {
        title: "Digit Recognition API",
        summary: "Flask API that predicts a handwritten digit from an uploaded image",
        folder: "digit-api",
        pictures: 6,
        github: "https://github.com/Sagnik-Das-03/HandwrittenDigitsRecognitionAPI",
      },
    ],
  },
  {
    name: "Android Apps",
    showMore: "Show more apps",
    projects: [
      {
        title: "PalateCraft",
        summary: "Android recipe app with Jetpack Compose, Retrofit and offline storage",
        folder: "palatecraft",
        screens: 5,
        github: "https://github.com/Sagnik-Das-03/RecipeApp",
        demo: "https://youtu.be/yFjcq3KP9xM?feature=shared",
      },
      {
        title: "Weather App",
        summary: "Android weather app with city search, in Kotlin and Jetpack Compose",
        folder: "weather-app",
        screens: 6,
        github: "https://github.com/Sagnik-Das-03/WeatherApp",
        demo: "https://youtu.be/DyCkm0jojz4",
      },
      {
        title: "Stocks",
        summary: "Android app for US stock prices and charts, in Kotlin and Jetpack Compose",
        folder: "stocks",
        screens: 4,
        github: "https://github.com/Sagnik-Das-03/StockApp",
      },
      {
        title: "MapME",
        summary: "Android app for saving places as markers with the Google Maps API",
        folder: "mapme",
        screens: 4,
        github: "https://github.com/Sagnik-Das-03/MAP-ME",
        demo: "https://youtu.be/NjA_heloCZ4?si=WNC5CBfzUopth9kB",
      },
      {
        title: "PokeDex",
        summary: "Pokémon guide for Android in Kotlin and Jetpack Compose",
        folder: "pokedex",
        screens: 4,
        github: "https://github.com/Sagnik-Das-03/PokeDex",
        demo: "https://youtu.be/ybu5BGKpWrw",
      },
      {
        title: "News24x7",
        summary: "Android news app covering 54 countries and 7 categories, in Kotlin",
        folder: "news24x7",
        screens: 3,
        github: "https://github.com/Sagnik-Das-03/News24x7",
      },
      {
        title: "Num Converter",
        summary: "Converts numbers between decimal, binary, octal and hexadecimal as you type",
        folder: "num-converter",
        screens: 4,
        github: "https://github.com/Sagnik-Das-03/NumConverter",
        demo: "https://youtu.be/fpLuS9lf7gI",
      },
      {
        title: "To-do List",
        summary: "Android to-do list with offline storage, in Kotlin and Jetpack Compose",
        folder: "todo-list",
        screens: 3,
        github: "https://github.com/Sagnik-Das-03/TodoListApp",
      },
      {
        title: "MemeShare",
        summary: "Android app for browsing Reddit memes and sharing them, in Kotlin",
        folder: "memeshare",
        screens: 3,
        github: "https://github.com/Sagnik-Das-03/memeShare",
      },
    ],
  },
];
