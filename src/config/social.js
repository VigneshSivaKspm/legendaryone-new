const DEFAULT_INSTAGRAM_URL =
  "https://www.instagram.com/legendaryonetechnologies";

// Query strings (utm_source, knvt, igsh...) are share-link tracking, so drop them.
export const INSTAGRAM_URL = (
  import.meta.env.VITE_INSTAGRAM_URL || DEFAULT_INSTAGRAM_URL
)
  .trim()
  .split("?")[0]
  .replace(/\/+$/, "");

export const INSTAGRAM_HANDLE = `@${INSTAGRAM_URL.split("/").pop()}`;
