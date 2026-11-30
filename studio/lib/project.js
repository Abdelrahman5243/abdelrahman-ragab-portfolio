// Sanity project settings. Not secrets (they appear in every API URL), so they
// are fixed here instead of env vars: a mistyped Vercel variable once shipped
// projectId "SANITY_STUDIO_PROJECT_ID" and broke /admin.
export const PROJECT_ID = "k6748l5s";
export const DATASET = "production";
