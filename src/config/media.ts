/**
 * FESTIVAL TRAILER — asset locations
 * ---------------------------------------------------------------------------
 * Drop your files into /public and they are picked up automatically:
 *
 *   public/media/festival-trailer.mp4                  (H.264 / AAC)
 *   public/media/festival-trailer.webm                 (optional, VP9 / Opus)
 *   public/images/festival-trailer-poster.jpg          (16:9, ≥ 1920 × 1080)
 *
 * The poster and the video are independent: you can replace either one alone.
 * To use different file names, edit the three strings below — nothing else.
 *
 * Paths are relative (./) so the site works from any sub-folder.
 */
export const trailer = {
  mp4: "./media/festival-trailer.mp4",
  webm: "./media/festival-trailer.webm",
  poster: "./images/festival-trailer-poster.jpg",
  label: "Official Festival Trailer",
  runtimeNote: "Trailer",
};

/** Base folder for every film's images: public/images/films/<slug>/<file> */
export const filmImageBase = "./images/films";
