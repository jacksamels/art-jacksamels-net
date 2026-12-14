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
    // Artist statement (third person), from his 2018 WePresent feature and his CV notes.
    statement: "Jack Samels thinks of collage as painting with found ink. Rather than starting from a blank canvas, he works from images that already exist, cutting them quickly and by feel and recycling them into a new context: a glitch, a scrambled signal, a tear in reality. Having worked as a sculptor and carpenter in New York before moving into design and art direction, he treats paper as a material with weight and edges, and finds freedom in the limits of paper and glue. A long fascination with light and surface, with how chrome, glass and stone catch and bend what surrounds them, runs through series like Chrome Pretzel, built from his own photographs, and Vessels, which balances the familiar and the abstract to elicit the vague shape of memory. Each piece is titled afterward from more than a decade of archived notes, poems and scraps of language, so the words arrive the way the images do: found, cut and rearranged.",
    // Site-wide note about availability (not per piece).
    inquire: { label: "Inquire about available works", href: "mailto:jacksamels@gmail.com?subject=Available%20works" },
    // Exhibitions and press, newest first: [year, entry, optional link]. *Title* is set in italics.
    exhibitions: [
      ["2017", "*Low Contrast*, Oxford House, Amsterdam"],
      ["2017", "*Scope Presents: Sam Hertz and Jack Samels*, Spektrum, Berlin"],
      ["2016", "*Vessels*, Wolvenstraat Bar, Amsterdam"],
      ["2016", "*Juried Show*, Rabbithole Gallery, New York"],
      ["2011", "*familiar.Caves*, Wright Museum of Art, Beloit, Wisconsin"]
    ],
    press: [
      ["2018", "*WePresent*, \u201cGestural paper collages that form a \u2018tear in reality\u2019,\u201d August 2018", "https://wepresent.wetransfer.com/stories/jack-samels-on-shape-color-and-collage"],
      ["2018", "*Format*, Spotlight, February 2018", "https://www.format.com/spotlight"],
      ["2017", "*Harper\u2019s Magazine*, art feature, p. 17, August 2017 (print)", "https://harpers.org/archive/2017/08/"],
      ["2017", "*The Steidz Magazine*, feature, February 2017", "https://thesteidz.com/2017/02/19/jack-samels-art-collage/"],
      ["2017", "*Toombes*, \u201cVessels,\u201d February 2017", "http://toombes.com/2017/02/10/jack-samels-vessels/"],
      ["2016", "*Young-Space*, interview, December 2016", "http://www.young-space.com/blog/2016/12/jack-samels"],
      ["2016", "*Uncommon Tendency*, feature, November 2016", "http://www.uncommontendency.com/2016/11/20/jack-samels/"],
      ["", "*NOICE*, interview and feature", "https://www.noicemagazine.com/interview-and-features/jack-samels"],
      ["", "*For-Example*, artist profile", "http://www.for-example.org/profile.php?fullname=jacksamels"]
    ],
    images: ["img/collection-iv/01.jpg", "img/collection-v/01.jpg"]
  }
};
