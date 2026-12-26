/*
 * The project cards on the page, in the order they appear.
 *
 * To add a project:
 *   1. Save a square picture as assets/projects/<name>.png (optional)
 *   2. Copy an entry below and fill it in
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
 */
const PROJECTS = [
  {
    title: "Satellite Segmentation",
    summary: "Land cover segmentation with U‑Net and smooth patch blending, reaching 70% IoU",
    folder: "satellite-segmentation",
    pictures: 6,
    github: "https://github.com/Sagnik-Das-03/Unet-LandCover",
  },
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
    title: "Num Converter",
    summary: "Converts numbers between decimal, binary, octal and hexadecimal as you type",
    folder: "num-converter",
    screens: 4,
    github: "https://github.com/Sagnik-Das-03/NumConverter",
    demo: "https://youtu.be/fpLuS9lf7gI",
  },
  {
    title: "GAN U‑Net Experiments",
    summary: "Combining GANs and attention U‑Nets for lung segmentation, in TensorFlow",
    folder: "gan-unet",
    pictures: 6,
    github: "https://github.com/Sagnik-Das-03/UnetGanModelsExperiments",
  },
  {
    title: "Digit Recognition API",
    summary: "Flask API that predicts a handwritten digit from an uploaded image",
    folder: "digit-api",
    pictures: 6,
    github: "https://github.com/Sagnik-Das-03/HandwrittenDigitsRecognitionAPI",
  },
  {
    title: "ASDATA",
    summary: "Education website built with HTML, CSS and JavaScript",
    folder: "asdata",
    pictures: 4,
    github: "https://github.com/Sagnik-Das-03/ASDATA",
    demo: "https://sagnik-das-03.github.io/ASDATA/Home/homepage.html",
  },
];
