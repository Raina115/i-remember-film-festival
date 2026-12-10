/**
 * FESTIVAL TRAILER — asset locations
 * ---------------------------------------------------------------------------
 * Large media is delivered from jsDelivr because GitHub Pages throttles video
 * transfers. The heavy source file stays in the repository; the workflow in
 * .github/workflows/prepare-cdn-video.yml generates the web copy the browser
 * actually streams.
 *
 *   public/media/festival-trailer.mp4          (source, H.264 / AAC)
 *   public/media/festival-trailer-cdn.mp4      (generated 720p web copy)
 *   public/images/festival-trailer-poster.jpg  (16:9, ≥ 1920 × 1080)
 *
 * To regenerate the web copy, bump .github/cdn-video-trigger and push.
 */
const videoCommit = "c7315ebc88b7f0fab1520b8ac5f04017f147ea15";

/**
 * Immutable media commit served by jsDelivr. The matching `media-v1` Git tag
 * records this version in the repository. Update both values when images change.
 */
const mediaCommit = "06bb01a1ff8e212ff5e76df7f71af4fefb4397f5";

export const trailer = {
  mp4: `https://cdn.jsdelivr.net/gh/Raina115/i-remember-film-festival@${videoCommit}/public/media/festival-trailer-cdn.mp4`,
  webm: "./media/festival-trailer.webm",
  poster: `https://cdn.jsdelivr.net/gh/Raina115/i-remember-film-festival@${mediaCommit}/public/images/films/coco/01-opening-marigold-bridge.jpg`,
  label: "Official Festival Trailer",
  runtimeNote: "Trailer",
};

/**
 * Optional Bilibili playback. Upload the festival trailer to Bilibili, paste
 * the BV id below, and the player switches to Bilibili's CDN (fast in
 * mainland China, full upload quality) while keeping this page's poster and
 * play button. Leave empty to keep the GitHub/jsDelivr file.
 */
export const bilibili = {
  bvid: "BV1kGCHzdEQv",
};

/** Base folder for every film's image in the pinned CDN commit. */
export const filmImageBase = `https://cdn.jsdelivr.net/gh/Raina115/i-remember-film-festival@${mediaCommit}/public/images/films`;
