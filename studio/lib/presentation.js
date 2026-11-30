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

// "Used on" links shown on each document, and the page Presentation opens.
export const locations = {
  hero: defineLocations({ locations: [page("Home", "/")] }),
  project: defineLocations({
    select: { title: "title", slug: "slug" },
    resolve: (doc) => ({
      locations: [
        page(doc?.title || "Project", `/project-details/${doc?.slug}`),
        page("Projects", "/projects"),
        page("Home", "/"),
      ],
    }),
  }),
  experience: defineLocations({
    locations: [page("Experience", "/experience"), page("Home", "/")],
  }),
  education: defineLocations({ locations: [page("Home", "/")] }),
  tool: defineLocations({ locations: [page("Home", "/")] }),
  skillCategory: defineLocations({ locations: [page("Home", "/#skills")] }),
  article: defineLocations({
    select: { title: "title", slug: "slug.current" },
    resolve: (doc) => ({
      locations: [
        page(doc?.title || "Article", `/article/${doc?.slug}`),
        page("Articles", "/all-articles"),
      ],
    }),
  }),
};
