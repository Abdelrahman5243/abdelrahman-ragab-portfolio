import { defineLocations } from "sanity/presentation";

// Studio served at /admin on the site → preview the same origin. In local dev
// the studio runs on :3333 and the site on Vite's :5173.
export const previewOrigin =
  typeof window !== "undefined" && window.location.port === "3333"
    ? "http://localhost:5173"
    : typeof window !== "undefined"
      ? window.location.origin
      : undefined;

const page = (title, href) => ({ title, href });

const forLanguage = (pages) =>
  defineLocations({
    select: { title: "title", slug: "slug", language: "language" },
    resolve: (doc) => ({
      locations: pages(doc || {}, `/${doc?.language || "en"}`),
    }),
  });

export const locations = {
  hero: forLanguage((doc, base) => [page("Home", base)]),
  project: forLanguage((doc, base) => [
    page(doc.title || "Project", `${base}/project-details/${doc.slug}`),
    page("Projects", `${base}/projects`),
    page("Home", base),
  ]),
  experience: forLanguage((doc, base) => [
    page("Experience", `${base}/experience`),
    page("Home", base),
  ]),
  education: forLanguage((doc, base) => [page("Home", base)]),
  tool: forLanguage((doc, base) => [page("Home", base)]),
  skillCategory: defineLocations({
    locations: [page("Home (English)", "/en#skills"), page("الرئيسية (عربي)", "/ar#skills")],
  }),
  article: defineLocations({
    select: { title: "title", slug: "slug.current", language: "language" },
    resolve: (doc) => ({
      locations: [
        page(doc?.title || "Article", `/${doc?.language || "en"}/article/${doc?.slug}`),
        page("Articles", `/${doc?.language || "en"}/all-articles`),
      ],
    }),
  }),
};
