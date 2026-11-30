// Sanity settings for content:pull. Plain HTTP API, no SDK. The project ID is
// public (it is part of every API URL), so it has a default and builds need
// no env vars.
export const PROJECT_ID = process.env.SANITY_PROJECT_ID || "k6748l5s";
export const DATASET = process.env.SANITY_DATASET || "production";
export const API_VERSION = "2024-06-01";
export const LANGS = ["en", "ar"];

// The live API (not the CDN), so a build triggered right after Publish never
// reads a stale cached result.
export const queryUrl = (query) =>
  `https://${PROJECT_ID}.api.sanity.io/v${API_VERSION}/data/query/${DATASET}?query=${encodeURIComponent(query)}&perspective=published`;
