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

/**
 * Immutable media commit served by jsDelivr. The matching `media-v1` Git tag
 * records this version in the repository. Update both values when images change.
 */
const mediaCommit = "06bb01a1ff8e212ff5e76df7f71af4fefb4397f5";

/** Base folder for every film's image in the pinned CDN commit. */
export const filmImageBase = `https://cdn.jsdelivr.net/gh/Raina115/i-remember-film-festival@${mediaCommit}/public/images/films`;
