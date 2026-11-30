// Sanity settings for content:pull. Plain HTTP API, no SDK. Same fixed values
// as studio/lib/project.js — not secrets, and env vars proved easy to mistype.
export const PROJECT_ID = "k6748l5s";
export const DATASET = "production";
export const API_VERSION = "2024-06-01";
export const LANGS = ["en", "ar"];

// The live API (not the CDN), so a build triggered right after Publish never
// reads a stale cached result.
export const queryUrl = (query) =>
  `https://${PROJECT_ID}.api.sanity.io/v${API_VERSION}/data/query/${DATASET}?query=${encodeURIComponent(query)}&perspective=published`;
