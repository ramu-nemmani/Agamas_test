// Static fallback chapter data from agamas-navbar-hero-library-footer.html
// Used to populate the 3D turning book leaves while Firestore lessons supply live route IDs and counts.

export const HERO_CUES = [
  {
    tag: "Ancient Buddhist texts, freely accessible",
    titleTop: "Reviving",
    titleMid: "2,500 years of",
    titleEm: "ancient wisdom.",
    label: "The translator",
    note: "By Datuk Dr Lim Siow Jin",
    noteEm: "(Acharya Nagajiva)",
  },
  {
    tag: "Collection I · 52 chapters",
    titleTop: "Explore the",
    titleMid: "",
    titleEm: "Ekotara Agama",
    label: "A living tradition",
    note: "Discover ancient Buddhist teachings in translation.",
    noteEm: "",
  },
  {
    tag: "Ekotara Agama · Chapters 01–12",
    titleTop: "A journey through",
    titleMid: "",
    titleEm: "ancient teachings.",
    label: "The opening chapters",
    note: "Begin with the Ten Recollections.",
    noteEm: "",
  },
  {
    tag: "Collection II · 14 chapters",
    titleTop: "Explore the",
    titleMid: "",
    titleEm: "Samyukta Agama",
    label: "Connected discourses",
    note: "Explore the connected discourses.",
    noteEm: "",
  },
  {
    tag: "Samyukta Agama · Chapters 01–10",
    titleTop: "Timeless knowledge,",
    titleMid: "",
    titleEm: "rediscovered.",
    label: "Reading across chapters",
    note: "One theme, ten connected chapters.",
    noteEm: "",
  },
];

export const EKOTARA_PAGES = [
  {
    range: "CHAPTERS 01–06",
    folio: "01 / 09",
    items: [
      { num: "01", title: "Preface", sutras: "" },
      { num: "02", title: "Ten Recollections", sutras: "(10 sutras)" },
      { num: "03", title: "Extensive Exposition", sutras: "(10 sutras)" },
      { num: "04", title: "Disciples", sutras: "(10 sutras)" },
      { num: "05", title: "Bhikhunis", sutras: "(5 sutras)" },
      { num: "06", title: "Upaasakas (Devout Laymen)", sutras: "(4 sutras)" },
    ],
  },
  {
    range: "CHAPTERS 07–12",
    folio: "02 / 09",
    items: [
      { num: "07", title: "Upaasikaas (Devout Laywomen)", sutras: "(3 sutras)" },
      { num: "08", title: "Asuras", sutras: "(10 sutras)" },
      { num: "09", title: "Only Child", sutras: "(10 sutras)" },
      { num: "10", title: "Protecting the Mind", sutras: "(10 sutras)" },
      { num: "11", title: "Not Attaining", sutras: "(10 sutras)" },
      { num: "12", title: "One Path", sutras: "(10 sutras)" },
    ],
  },
  {
    range: "CHAPTERS 13–18",
    folio: "03 / 09",
    items: [
      { num: "13", title: "Material Gains", sutras: "(7 sutras)" },
      { num: "14", title: "Five Precepts", sutras: "(10 sutras)" },
      { num: "15", title: "Existence and Non-Existence", sutras: "(10 sutras)" },
      { num: "16", title: "Extinction of Fire", sutras: "(10 sutras)" },
      { num: "17", title: "Mindfulness of Breathing (Part One)", sutras: "(11 sutras)" },
      { num: "18", title: "Shame and Remorse", sutras: "(10 sutras)" },
    ],
  },
  {
    range: "CHAPTERS 19–24",
    folio: "04 / 09",
    items: [
      { num: "19", title: "Encouragement", sutras: "(11 sutras)" },
      { num: "20", title: "Good Friends", sutras: "(13 sutras)" },
      { num: "21", title: "Three Jewels", sutras: "(10 sutras)" },
      { num: "22", title: "Three Offerings", sutras: "(10 sutras)" },
      { num: "23", title: "Landowners", sutras: "(10 sutras)" },
      { num: "24", title: "High Banner (Part One)", sutras: "(10 sutras)" },
    ],
  },
  {
    range: "CHAPTERS 25–30",
    folio: "05 / 09",
    items: [
      { num: "25", title: "Four Noble Truths", sutras: "(10 sutras)" },
      { num: "26", title: "Four Right Efforts (Part One)", sutras: "(10 sutras)" },
      { num: "27", title: "Equal Approach to the Four Noble Truths", sutras: "(10 sutras)" },
      { num: "28", title: "Shraavakas (Disciples)", sutras: "(7 sutras)" },
      { num: "29", title: "Suffering and Happiness", sutras: "(10 sutras)" },
      { num: "30", title: "Srotaapanas (Stream-Enterers)", sutras: "(3 sutras)" },
    ],
  },
  {
    range: "CHAPTERS 31–36",
    folio: "06 / 09",
    items: [
      { num: "31", title: "Superiority", sutras: "(11 sutras)" },
      { num: "32", title: "Good Assembly", sutras: "(12 sutras)" },
      { num: "33", title: "Five Kings", sutras: "(10 sutras)" },
      { num: "34", title: "Equal Views", sutras: "(10 sutras)" },
      { num: "35", title: "Wrong Assembly", sutras: "(10 sutras)" },
      { num: "36", title: "Listening to the Dharma", sutras: "(5 sutras)" },
    ],
  },
  {
    range: "CHAPTERS 37–42",
    folio: "07 / 09",
    items: [
      { num: "37", title: "Sixfold Respect", sutras: "(10 sutras)" },
      { num: "38", title: "Powers", sutras: "(12 sutras)" },
      { num: "39", title: "Equal Dharma", sutras: "(10 sutras)" },
      { num: "40", title: "Seven Days", sutras: "(10 sutras)" },
      { num: "41", title: "Fearlessness", sutras: "(5 sutras)" },
      { num: "42", title: "Eight Difficulties", sutras: "(10 sutras)" },
    ],
  },
  {
    range: "CHAPTERS 43–48",
    folio: "08 / 09",
    items: [
      { num: "43", title: "Eightfold Path as Asked by the Deva Asvakraanta", sutras: "(10 sutras)" },
      { num: "44", title: "Nine Abodes of Beings", sutras: "(11 sutras)" },
      { num: "45", title: "Horse King", sutras: "(7 sutras)" },
      { num: "46", title: "Precepts and Prohibitions", sutras: "(10 sutras)" },
      { num: "47", title: "Good and Evil", sutras: "(10 sutras)" },
      { num: "48", title: "Ten Unwholesome Deeds", sutras: "(6 sutras)" },
    ],
  },
  {
    range: "CHAPTERS 49–52",
    folio: "09 / 09",
    items: [
      { num: "49", title: "Herding Cattle (Fourth Division)", sutras: "(10 sutras)" },
      { num: "50", title: "Paying Respect to the Three Jewels", sutras: "(10 sutras)" },
      { num: "51", title: "Impermanence", sutras: "(10 sutras)" },
      { num: "52", title: "Mahaaprajaapati's Parinirvaana", sutras: "(9 sutras)" },
    ],
  },
];

export const SAMYUKTA_PAGES = [
  {
    range: "CHAPTERS 01–05",
    folio: "01 / 03",
    items: [
      { num: "01", title: "SA_1", sutras: "" },
      { num: "02", title: "SA_2", sutras: "" },
      { num: "03", title: "SA_3", sutras: "" },
      { num: "04", title: "SA_4", sutras: "" },
      { num: "05", title: "SA_5", sutras: "" },
    ],
  },
  {
    range: "CHAPTERS 06–10",
    folio: "02 / 03",
    items: [
      { num: "06", title: "SA_6", sutras: "" },
      { num: "07", title: "SA_7", sutras: "" },
      { num: "08", title: "SA_8", sutras: "" },
      { num: "09", title: "SA_9", sutras: "" },
      { num: "10", title: "SA_10", sutras: "" },
    ],
  },
  {
    range: "CHAPTERS 11–14",
    folio: "03 / 03",
    items: [
      { num: "11", title: "SA_11", sutras: "" },
      { num: "12", title: "SA_12", sutras: "" },
      { num: "13", title: "SA_13", sutras: "" },
      { num: "14", title: "SA_14", sutras: "" },
    ],
  },
];

export const DEFAULT_VOLUMES = [
  {
    key: "ekotara",
    shortName: "Ekotara",
    title: "The Ekotara Agama",
    chapters: 52,
    bylinePrimary: "By Datuk Dr Lim Siow Jin",
    bylineSub: "(Acharya Nagajiva)",
    description:
      "Explore the Buddha’s teachings on ethics and meditation, grouped by number.",
    masthead: "EKOTTARA AGAMA",
    pages: EKOTARA_PAGES,
  },
  {
    key: "samyukta",
    shortName: "Samyukta",
    title: "The Samyukta Agama",
    chapters: 14,
    bylinePrimary: "By Datuk Dr Lim Siow Jin",
    bylineSub: "(Acharya Nagajiva)",
    description:
      "Follow themes of mindfulness and suffering through the Buddha’s short discourses.",
    masthead: "SAMYUKTA AGAMA",
    pages: SAMYUKTA_PAGES,
  },
];
