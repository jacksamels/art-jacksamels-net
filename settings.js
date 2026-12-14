/* ============================================================
   SITE SETTINGS — edit text here. Images and order come from
   collections.js (one entry per collection, in website order).
   ============================================================ */
window.SITE = {
  name: "Jack Samels",
  subtitle: "Collage",
  medium: "",                             // right-hand label in Overview ("" hides it)

  // One color per collection, picked from its pieces. Tints the page as you scroll in.
  colors: {
    "collection-i": "#cf7e47", "collection-ii": "#4f93a6", "collection-iii": "#7d8a3c",
    "collection-iv": "#f08a1c", "collection-v": "#c99a55", "collection-vi": "#c9a040",
    "collection-vii": "#db9c2b", "collection-viii": "#2a5bb0", "collection-ix": "#c8a45a",
    "collection-x": "#1b5cc4", "collection-xi": "#9aa23a", "collection-xii": "#e0301a",
    "collection-xiii": "#b4532a", "collection-xiv": "#e4285a"
  },

  // Optional per-collection details. Leave "" to hide.
  // Keys match the collection titles.
  details: {
    "Collection I":    { year: "", text: "" },
    "Collection II":   { year: "", text: "" },
    "Collection III":  { year: "", text: "" },
    "Collection IV":   { year: "", text: "" },
    "Collection V":    { year: "", text: "" },
    "Collection VI":   { year: "", text: "" },
    "Collection VII":  { year: "", text: "" },
    "Collection VIII": { year: "", text: "" },
    "Collection IX":   { year: "", text: "" },
    "Collection X":    { year: "", text: "" },
    "Collection XI":   { year: "", text: "" },
    "Collection XII":  { year: "", text: "" },
    "Collection XIII": { year: "", text: "" },
    "Collection XIV":  { year: "", text: "" }
  },

  // Per-piece names and sizes, keyed "collection-slug/NN" (the image file).
  // Pieces not listed here show no caption. year and size are optional.
  works: {
    "collection-i/01": { title: "Chroma", size: "27 × 20 cm" },
    "collection-i/02": { title: "Blue", year: "2016", size: "29.7 × 21 cm" },
    "collection-i/03": { title: "Dust Conical", year: "2016", size: "27 × 19.5 cm" },
    "collection-i/04": { title: "Or Is This Heaven?", year: "2016", size: "27 × 20 cm" },
    "collection-i/05": { title: "Smoke Like Beechwood", year: "2016", size: "27 × 20 cm" },
    "collection-i/06": { title: "Tablecloth, Razorsharp", year: "2016", size: "33.5 × 24 cm" },
    "collection-i/07": { title: "Blood Won't Rust", year: "2016", size: "32.5 × 24 cm" },
    "collection-i/09": { title: "Pacific Pluto", year: "2016", size: "27 × 19.5 cm" },
    "collection-i/10": { title: "Tenor Saw", size: "29 × 22 cm" },
    "collection-i/11": { title: "Gamboge Tannery", year: "2016", size: "32.5 × 23 cm" },
    "collection-i/12": { title: "Tangy Helix", year: "2016", size: "33.5 × 24.5 cm" },
    "collection-i/13": { title: "Stone Turtle", year: "2017", size: "29 × 22 cm" },
    "collection-i/14": { title: "Nippon Hut", year: "2016", size: "33.5 × 24 cm" },
    "collection-i/15": { title: "Albino Sommelier", year: "2017", size: "27 × 19.5 cm" },
    "collection-i/20": { title: "Ekstatis", year: "2016", size: "27 × 19.5 cm" },
    "collection-i/22": { title: "Lighter", year: "2017", size: "24.7 × 19.7 cm" },
    "collection-i/23": { title: "Junior", year: "2017", size: "29 × 19.5 cm" },
    "collection-i/26": { title: "Chaste", year: "2016", size: "27 × 20 cm" },
    "collection-i/28": { title: "Pale Fire On The Rocks", year: "2017", size: "27.5 × 19.5 cm" },
    "collection-ii/11": { title: "Rum Red", year: "2017", size: "24 × 17.5 cm" },
    "collection-v/05": { title: "Shop Hop", year: "2017", size: "24.5 × 16.5 cm" },
    "collection-vii/01": { title: "Midas Sound", year: "2017", size: "28 × 20 cm" },
    "collection-vii/02": { title: "Pussywillow Steam", year: "2017", size: "28 × 19 cm" },
    "collection-vii/03": { title: "Maplethorp's Peppers", year: "2017", size: "28 × 20 cm" },
    "collection-vii/04": { title: "Dim Plate", year: "2017", size: "28 × 20 cm" },
    "collection-vii/05": { title: "Midas Touch", year: "2017", size: "28 × 20 cm" },
    "collection-vii/06": { title: "Curtain Call Darkly", year: "2017", size: "28 × 20 cm" }
  },

  about: {
    bio: "Jack Samels is a collage artist whose practice is shaped by years of working with shape, color, and found material. Alongside selling fine-art prints, he produces private commissions, each project grounded in a careful, intuitive approach to composition.",
    contact: [
      { label: "@jack_samels", href: "https://www.instagram.com/jack_samels/" },
      { label: "jacksamels@gmail.com", href: "mailto:jacksamels@gmail.com" }
    ],
    lines: ["Minneapolis, Minnesota"],
    // Artist statement, drawn from Jack's own words in his 2018 WePresent feature.
    statement: "I think of collage as painting with found ink. Instead of starting from a blank canvas, I start with images that already exist and recycle them into a new context, to create a glitch effect, a scrambled signal, a tear in reality. I cut quickly and by feel, and the gesture of cutting arranges the pieces into visual poems. I found freedom in the limitations of paper and glue.",
    // Site-wide note about availability (not per piece).
    inquire: { label: "Inquire about available works", href: "mailto:jacksamels@gmail.com?subject=Available%20works" },
    // Selected press, newest first: [year, entry, optional link]. Undated online features are listed after.
    press: [
      ["2018", "WePresent by WeTransfer, \u201cGestural paper collages that form a \u2018tear in reality\u2019,\u201d words by Alix-Rose Cowie, August 2018", "https://wepresent.wetransfer.com/stories/jack-samels-on-shape-color-and-collage"],
      ["2018", "Format, Spotlight, February 2018"],
      ["2017", "Harper\u2019s Magazine, art feature, p. 17, August 2017 (print)"]
    ],
    pressOnline: ["NOICE, feature", "Young-Space, interview", "The Steidz Magazine, feature", "Toombes, feature", "For-Example, feature", "Uncommon Tendency, feature"],
    images: ["img/collection-iv/01.jpg", "img/collection-v/01.jpg"]
  }
};
