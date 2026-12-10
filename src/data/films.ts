/**
 * FILM DATA — single source of truth for the collection wheel and all five film pages.
 *
 * Each film has:
 *  - editorial copy (intro 60–90 words, reflection, credits)
 *  - a theme (palette derived from the film's own colour language — see docs/ART_DIRECTION.md)
 *  - exactly 7 image slots + 1 poster slot. Files live in
 *      public/images/films/<slug>/<file>
 *    If a file is missing, a clearly labelled placeholder is shown instead.
 *    To replace a placeholder: drop a JPG with that exact file name into the folder.
 */

export type Slot = {
  id: string;
  file: string;
  /** CSS aspect-ratio, e.g. "16 / 9" */
  ratio: string;
  title: string;
  /** What the image should be (brief for sourcing the real official still) */
  brief: string;
  caption?: string;
};

export type Theme = {
  bg: string;
  fg: string;
  accent: string;
  accent2: string;
  /** three colours used for placeholders / poster fallback */
  ph: [string, string, string];
  fontClass: string;
};

export type Film = {
  slug: string;
  no: string;
  title: string;
  titleZh?: string;
  year: number;
  directors: string;
  country: string;
  context: string;
  format: string;
  runtime: string;
  hoverLine: string;
  curatorial: string;
  collectionText?: string;
  intro: string;
  reflection: string;
  pull: string;
  credits: [string, string][];
  theme: Theme;
  poster: Slot;
  slots: Slot[];
};

const s = (id: string, file: string, ratio: string, title: string, brief: string, caption?: string): Slot => ({
  id,
  file,
  ratio,
  title,
  brief,
  caption,
});

export const films: Film[] = [
  /* ------------------------------------------------------------------ 01 */
  {
    slug: "the-last-dance",
    no: "01",
    title: "The Last Dance",
    titleZh: "破·地狱",
    year: 2024,
    directors: "Anselm Chan",
    country: "Hong Kong",
    context: "The Impact of the Pandemic and Changing Times on Hong Kong’s Traditional Funeral Industry",
    format: "Fiction feature",
    runtime: "126 min",
    hoverLine: "Remember me, through the Taoist traditional Hong Kong nam mo (喃呒) rituals of Breaking the Hell Gate.",
    curatorial:
      "The film explores gender inequality in traditional funeral practices, as Yuet is denied the right to perform rituals simply because she is a woman. This creates tension between her and her father, as she struggles for his recognition while challenging the traditions he upholds.",
    intro:
      "Set in Hong Kong’s funeral industry, the film follows Dominic, a wedding planner who turns to funeral services after the pandemic and partners with Master Man, a traditional Taoist priest. Alongside their story, the film explores Master Man’s family, especially his daughter Yuet, who is excluded from funeral rituals because she is a woman. As she challenges traditional gender roles and confronts her complicated relationship with her father, she eventually takes part in the “Breaking the Gates of Hell” ritual at his funeral. Through her story, the film explores family, gender inequality, tradition, and the relationship between the living and the dead.",
    reflection:
      "Conducting a funeral involves navigating complex relationships among the living, such as a mother struggling to let go of her deceased son, or a family confronting hidden relationships and unresolved emotions after a loved one’s death.",
    pull: "We feed off the dead. At least have respect.",
    credits: [
      ["Director", "Anselm Chan"],
      ["Screenplay", "Anselm Chan, Cheng Wai-kei"],
      ["Cinematography", "Anthony Pun"],
      ["Production design", "Yiu Hon-man"],
      ["Costume", "Lee Pik-kwan"],
      ["Music", "Chu Wan-pin"],
      ["Language", "Cantonese"],
      ["Production", "Emperor Motion Pictures"],
    ],
    theme: {
      bg: "#211915",
      fg: "#ece6da",
      accent: "#e2662b",
      accent2: "#cf9a5b",
      ph: ["#22343a", "#0c0d10", "#7a3a1e"],
      fontClass: "ff-ld",
    },
    poster: s("poster", "poster.jpg", "2 / 3", "Official poster", "Official theatrical poster (2:3)."),
    slots: [
      s("opening", "01-opening-hung-hom-night.jpg", "3 / 2", "Opening still", "Hung Hom funeral district at night — shutters, signage, wet street, warm shopfront light."),
      s("spread-a", "02-parlour-interior.jpg", "1 / 1", "Editorial spread, left", "Funeral parlour interior in warm tungsten light; paper offerings, white flowers, empty chairs.", "Dominic"),
      s("spread-b", "03-master-man-portrait.jpg", "4 / 5", "Editorial spread, right", "Master Man in Taoist robes — portrait or medium shot, face half in shadow.", "Yuet"),
      s("context", "04-breaking-hells-gate.jpg", "2.4 / 1", "Contextual image", "The 'breaking hell's gate' ceremony — fire, sparks, burning paper, ritual space.", "Breaking hell's gate"),
      s("detail", "05-detail-paper-offerings.jpg", "5 / 6", "Visual detail", "Close detail — ritual object: paper offerings, incense, ritual sword or embalming tools.", "A woman facing the death of her lesbian partner"),
      s("atmos", "06-quiet-corridor.jpg", "2 / 3", "Atmospheric image", "Quiet corridor or stairwell, a single figure, lots of empty space.", "Argument Between Father and Daughter"),
      s("closing", "07-closing-procession.jpg", "3 / 2", "Closing image", "Final funeral / procession image that closes the film's arc.", "A funeral that heralds new beginnings"),
    ],
  },

  /* ------------------------------------------------------------------ 02 */
  {
    slug: "coco",
    no: "02",
    title: "Coco",
    year: 2017,
    directors: "Lee Unkrich",
    country: "United States · Mexican traditions",
    context: "United States, inspired by Mexican Día de Muertos",
    format: "Animated feature",
    runtime: "105 min",
    hoverLine: "Remember me, through the Mexican tradition of Día de los Muertos.",
    curatorial:
      "A Hollywood animated fantasy rooted in Mexican traditions, following a young boy’s journey into the Land of the Dead to rediscover his family's history.",
    collectionText:
      "An animated film with a unique Mexican cultural flavor. “The Land of the Dead is not the same as eternity. These vivified skeletons beyond the grave exist there only as long as someone back on Earth remembers them.” — Peter Bradshaw, The Guardian",
    intro:
      "Inspired by Mexico’s Día de los Muertos (Day of the Dead), Coco explores how memories keep loved ones connected to the living. Through Miguel’s journey into the Land of the Dead, the film presents family altars, photographs, marigold bridges, and music as symbols of remembrance. These traditions allow families to honour the deceased and pass their stories across generations. The film suggests that death does not end a relationship; being forgotten is the real loss.",
    reflection:
      "“The Land of the Dead is not the same as eternity. These vivified skeletons beyond the grave exist there only as long as someone back on Earth remembers them.”",
    pull: "Remember me.",
    credits: [
      ["Director", "Lee Unkrich"],
      ["Co-director", "Adrian Molina"],
      ["Studio", "Pixar Animation Studios"],
      ["Production design", "Harley Jessup"],
      ["Music", "Michael Giacchino"],
      ["Song", "“Remember Me” — K. Anderson-Lopez, R. Lopez"],
      ["Setting", "Santa Cecilia · The Land of the Dead"],
    ],
    theme: {
      bg: "#170a2a",
      fg: "#fbefd9",
      accent: "#f6a313",
      accent2: "#e0307a",
      ph: ["#4a1466", "#d1226b", "#f08a1c"],
      fontClass: "ff-coco",
    },
    poster: s("poster", "poster.jpg", "2 / 3", "Official poster", "Official theatrical poster (2:3)."),
    slots: [
      s("opening", "01-opening-marigold-bridge.jpg", "16 / 9", "Opening still", "The marigold petal bridge into the Land of the Dead — glowing orange against violet night.", "The bridge of petals"),
      s("spread-a", "02-ofrenda-photographs.jpg", "4 / 3", "Editorial spread, left", "The family ofrenda — framed photographs, candles, marigolds.", "Ofrenda"),
      s("spread-b", "03-santa-cecilia.jpg", "2 / 1", "Editorial spread, right", "Santa Cecilia village — papel picado, plaza, warm daylight of the living world.", "Another world"),
      s("context", "04-land-of-the-dead-city.jpg", "16 / 9", "Contextual image", "Wide view of the layered, vertical Land of the Dead city at night.", "The Land of the Dead"),
      s("detail", "05-detail-guitar-photo.jpg", "1.42 / 1", "Visual detail", "Close detail — the torn family photograph, the guitar, or Mamá Coco's hands.", "Detail"),
      s("atmos", "06-candles-and-petals.jpg", "2 / 3", "Atmospheric image", "Candles and scattered petals with deep negative space.", "The Land of the Dead"),
      s("closing", "07-closing-family-table.jpg", "21 / 9", "Closing image", "The family reunited — music, ofrenda, three generations together.", "Remember me"),
    ],
  },

  /* ------------------------------------------------------------------ 03 */
  {
    slug: "song-of-the-phoenix",
    no: "03",
    title: "Song of the Phoenix",
    titleZh: "百鸟朝凤",
    year: 2013,
    directors: "Wu Tianming",
    country: "China · Shaanxi",
    context: "China, Shaanxi — traditional music, master and apprentice",
    format: "Fiction feature",
    runtime: "107 min",
    hoverLine: "Remember me, through the haunting melodies of the suona (唢呐) at a traditional Chinese funeral.",
    curatorial:
      "In a Chinese rural drama set in the Central Plains, why are the musical instruments used in traditional funeral rites so significant? What facet of Chinese culture do they embody, and why would the living choose to learn this music?",
    intro:
      "Set in a village on Shaanxi’s Loess Plateau in 1982, Song of the Phoenix follows You Tianming, a young boy who becomes the apprentice of Master Jiao, a respected suona player performing at weddings and funerals. As he learns the art of playing, he discovers that the suona carries more than music: it represents local traditions, cultural identity, and respect for the dead. Years later, as Western bands and modern life replace traditional funeral music, Tianming struggles to preserve the fading art and a special melody reserved for the funerals of the most respected.",
    reflection:
      "A tune outlives the voice that taught it only if someone is still willing to breathe it back into the world.",
    pull: "May a hundred birds sing in honour of the departed.",
    credits: [
      ["Director", "Wu Tianming"],
      ["Screenplay", "Wu Tianming, Luo Xueying, Xiao Jianghong"],
      ["Cinematography", "Wang Tianlin"],
      ["Music", "Zhang Dalong"],
      ["Art direction", "Li Chuanyong"],
      ["Format", "Colour · 2.35 : 1"],
      ["Location", "Heyang County, Weinan, Shaanxi"],
    ],
    theme: {
      bg: "#1c140d",
      fg: "#eadfc6",
      accent: "#c8913f",
      accent2: "#8a5a2b",
      ph: ["#6b4a26", "#c8913f", "#2a1d12"],
      fontClass: "ff-phoenix",
    },
    poster: s("poster", "poster.jpg", "2 / 3", "Official poster", "Official theatrical poster (2:3)."),
    slots: [
      s("opening", "01-opening-loess-landscape.jpg", "2.43 / 1", "Opening still", "Widescreen Loess Plateau landscape — ochre earth, haze, a small human figure.", "Suona master, Shaanxi"),
      s("spread-a", "02-master-jiao-portrait.jpg", "7 / 8", "Editorial spread, left", "Master Jiao with suona — tall portrait, weathered face, instrument raised.", "You Tianming"),
      s("spread-b", "03-apprentice-practice.jpg", "7 / 8", "Editorial spread, right", "The young apprentice practising — reed, water bowl, village yard.", "Master jia"),
      s("context", "04-ensemble-procession.jpg", "15 / 8", "Contextual image", "The suona ensemble playing at a village funeral or wedding procession.", "The ensemble"),
      s("atmos", "06-wheat-and-wind.jpg", "8 / 3", "Atmospheric image", "Fields, wind and one road. Generous empty sky.", "Training"),
      s("closing", "07-closing-tombstone-song.jpg", "2.35 / 1", "Closing image", "Final scene — the song played alone at the tombstone.", "A Look Back from the Loess Plateau"),
    ],
  },

  /* ------------------------------------------------------------------ 04 */
  {
    slug: "seven-days-in-heaven",
    no: "04",
    title: "Seven Days in Heaven",
    titleZh: "父後七日",
    year: 2010,
    directors: "Wang Yu-lin & Essay Liu",
    country: "Taiwan",
    context: "Taiwan — family, grief, dark humour",
    format: "Fiction feature",
    runtime: "92 min",
    hoverLine: "Remember me, through the seven-day funeral rites of Taiwanese folk tradition, ritual and remembrance.",
    curatorial:
      "The film uses lively folk music, usually associated with celebration, during solemn funeral scenes. This contrast creates dark humour and reflects how funerals are complex, surreal experiences for the living.",
    intro:
      "Mei returns to her hometown in Changhua when her father dies, and is swept into a seven-day Taoist funeral: a professional weeper, scripture chanters, mourning clothes, precise rules about when to show sorrow. Between ritual duty and relatives' strange demands, there is hardly time to mourn. Memories of her father surface in flashbacks; real grief arrives only afterwards, far from home. Adapted from Essay Liu's prize-winning prose, the film finds tenderness inside absurdity.",
    reflection:
      "Initially, grief is eased through ritual; a subtle, lingering sadness then sets in after seven days.",
    pull: "No one has time to cry — so they perform it.",
    credits: [
      ["Directors", "Wang Yu-lin, Essay Liu"],
      ["Based on", "Essay Liu's prose of the same title"],
      ["Cinematography", "Fu Shih-ying"],
      ["Production design", "Vovi Huang, Hsu Shuo-feng"],
      ["Production", "Magnifique Creative Media"],
      ["Language", "Mandarin · Hokkien"],
      ["Setting", "Changhua, Taiwan"],
    ],
    theme: {
      bg: "#efe8d8",
      fg: "#1b1713",
      accent: "#d83a2b",
      accent2: "#2f64a8",
      ph: ["#d83a2b", "#e98a1f", "#2f64a8"],
      fontClass: "ff-seven",
    },
    poster: s("poster", "poster.jpg", "2 / 3", "Official poster", "Official theatrical poster (2:3)."),
    slots: [
      s("opening", "01-opening-coloured-room.jpg", "16 / 9", "Opening still", "The priest's red-and-orange room, or the hospital in red light.", "Day 1 — Mei, brushing her teeth in the intervals between rigorous rituals"),
      s("spread-a", "02-funeral-tent.jpg", "3 / 2", "Editorial spread, left", "Funeral tent in the hometown — banners, plastic chairs, hemp mourning clothes.", "Day 2 — the tent"),
      s("spread-b", "03-mei-and-brother.jpg", "16 / 9", "Editorial spread, right", "Mei and her brother Da-zhi among the rituals.", "Day 3 — ritual"),
      s("context", "04-ritual-and-chanters.jpg", "16 / 9", "Contextual image", "Scripture chanters / ritual ceremony in saturated light.", "Day 4 — Mei carries her father’s film"),
      s("detail", "05-detail-paper-money.jpg", "1 / 1", "Visual detail", "Close detail — paper money in a tray, ritual object, cigarette offerings.", "Day 5 — father"),
      s("atmos", "06-blue-memory.jpg", "16 / 9", "Atmospheric image", "A flashback in melancholy blue — father and daughter on the motorbike.", "Day 6 — The ceremony"),
      s("closing", "07-closing-airport.jpg", "16 / 9", "Closing image", "Mei at Hong Kong airport — the coda where grief finally arrives.", "Day 7 — In the siblings' memories"),
    ],
  },

  /* ------------------------------------------------------------------ 05 */
  {
    slug: "homegoings",
    no: "05",
    title: "Homegoings",
    year: 2013,
    directors: "Christine Turner",
    country: "United States · Harlem",
    context: "United States, Harlem — documentary",
    format: "Documentary",
    runtime: "76 min",
    hoverLine: "Remember me, through the soulful traditions of African American homegoing services.",
    curatorial:
      "The lens ventures into these communal spaces, revealing how people navigate their relationships within the margins—redefining farewells, belonging, and departures through a resilient, inward-growing, and inexhaustible form of Black optimism.",
    intro:
      "Through the eyes of funeral director Isaiah Owens, the beauty and grace of African-American funerals are brought to life.  Filmed at Owens Funeral Home in New York City's historic Harlem neighborhood, HOMEGOINGS takes an up-close look at the rarely seen world of undertaking in the black community, where funeral rites draw on a rich palette of tradition, history and celebration. Combining cinéma vérité with intimate interviews and archival photographs, the film paints a portrait of the dearly departed, their grieving families and a man who sends loved ones “home.”",
    reflection:
      "The funeral industry has long been deeply rooted in Black communities, serving as an enduring thread through which this group preserves its identity. “If you need to go, then you should go. A homegoing.” Here, death is not merely an end marked by grief, but a celebration of life. ",
    pull: "It is going to be a sad, good time.",
    credits: [
      ["Director", "Christine Turner"],
      ["Subject", "Isaiah Owens, Owens Funeral Home"],
      ["Cinematography", "Marshall Stief"],
      ["Editor", "Sonejuhi Sinha"],
      ["Music", "Daniel Bernard Roumain"],
      ["Premiere", "MoMA, Documentary Fortnight, 2013"],
      ["Broadcast", "PBS · POV, 24 June 2013"],
    ],
    theme: {
      bg: "#000000",
      fg: "#f4f1ea",
      accent: "#b3262d",
      accent2: "#d9d4c8",
      ph: ["#1b1b1b", "#3b3b3b", "#0a0a0a"],
      fontClass: "ff-home",
    },
    poster: s("poster", "poster.jpg", "2 / 3", "Official poster", "Official poster / key art (2:3)."),
    slots: [
      s("opening", "01-opening-isaiah-owens.jpg", "16 / 9", "Opening image", "Intimate portrait of Isaiah Owens — hat, white gloves, Lenox Avenue.", "Isaiah Owens"),
      s("spread-a", "02-procession-harlem.jpg", "3 / 2", "Editorial spread, left", "Funeral procession on a Harlem street — white horse and carriage.", "A ritual in Harlem"),
      s("spread-b", "03-family-mourners.jpg", "16 / 9", "Editorial spread, right", "Family members in the funeral home or church — an intimate documentary frame.", "The family"),
      s("context", "04-funeral-home-interior.jpg", "16 / 9", "Contextual image", "Owens Funeral Home interior — chapel, flowers, preparation room door.", "Owens Funeral Home"),
      s("detail", "05-archival-photograph.jpg", "16 / 9", "Visual detail — archival", "An archival photograph of a funeral from the segregation era.", "A procession in Harlem"),
      s("atmos", "06-gospel-and-faith.jpg", "2 / 3", "Atmospheric image", "Church, gospel choir or hands in prayer. Lots of black.", "Faith"),
      s("closing", "07-closing-homegoing.jpg", "3 / 2", "Closing image", "Final image of the film — a homegoing, a send-off.", "Emotional"),
    ],
  },
];

export const bySlug = (slug: string) => films.find((f) => f.slug === slug);
export const indexOfSlug = (slug: string) => films.findIndex((f) => f.slug === slug);
