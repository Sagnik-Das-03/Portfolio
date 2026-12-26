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
 * github   link to the repo (optional)
 * demo     link to a video or live site (optional)
 */
const PROJECTS = [
  {
    title: "Satellite Segmentation",
    summary: "Land cover segmentation with U‑Net and smooth patch blending, reaching 70% IoU",
    image: "satellite-segmentation.png",
    github: "https://github.com/Sagnik-Das-03/Unet-LandCover",
  },
  {
    title: "PalateCraft",
    summary: "Android recipe app with Jetpack Compose, Retrofit and offline storage",
    image: "palatecraft.png",
    github: "https://github.com/Sagnik-Das-03/RecipeApp",
    demo: "https://youtu.be/yFjcq3KP9xM?feature=shared",
  },
  {
    title: "Weather App",
    summary: "Android weather app in Kotlin and Jetpack Compose",
    image: "weather-app.png",
    github: "https://github.com/Sagnik-Das-03/WeatherApp",
    demo: "https://youtu.be/DyCkm0jojz4",
  },
  {
    title: "MapME",
    summary: "Android app for saving places as markers with the Google Maps API",
    image: "mapme.png",
    github: "https://github.com/Sagnik-Das-03/MAP-ME",
    demo: "https://youtu.be/NjA_heloCZ4?si=WNC5CBfzUopth9kB",
  },
  {
    title: "PokeDex",
    summary: "Pokémon guide for Android in Kotlin and Jetpack Compose",
    image: "pokedex.png",
    demo: "https://youtu.be/ybu5BGKpWrw",
  },
  {
    title: "Num Converter",
    summary: "Number conversion app for Android",
    image: "num-converter.png",
    demo: "https://youtu.be/fpLuS9lf7gI",
  },
  {
    title: "GAN U‑Net Experiments",
    summary: "Combining GANs and attention U‑Nets for lung segmentation, in TensorFlow",
    github: "https://github.com/Sagnik-Das-03/UnetGanModelsExperiments",
  },
  {
    title: "Digit Recognition API",
    summary: "Flask API that predicts a handwritten digit from an uploaded image",
    github: "https://github.com/Sagnik-Das-03/HandwrittenDigitsRecognitionAPI",
  },
  {
    title: "Event Platform Server",
    summary: "Backend for an event ticketing system, built with Ktor, MongoDB and Koin",
    github: "https://github.com/Sagnik-Das-03/EventPlatformServer",
  },
  {
    title: "ASDATA",
    summary: "Education website built with HTML, CSS and JavaScript",
    github: "https://github.com/Sagnik-Das-03/ASDATA",
    demo: "https://sagnik-das-03.github.io/ASDATA/Home/homepage.html",
  },
];
