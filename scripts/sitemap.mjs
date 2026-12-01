import { SITE_URL } from "../src/config/site.js";

export const SITEMAP_QUERY = `{
  "projects": *[_type == "project" && defined(slug)]{ slug, language, _updatedAt },
  "articles": *[_type == "article" && defined(slug.current) && defined(markdown)]{
    "slug": slug.current, "language": coalesce(language, "en"), _updatedAt
  },
  "updated": {
    "home": *[_type in ["hero","project","experience","education","tool","skillCategory","article"]] | order(_updatedAt desc)[0]._updatedAt,
    "experience": *[_type == "experience"] | order(_updatedAt desc)[0]._updatedAt,
    "projects": *[_type == "project"] | order(_updatedAt desc)[0]._updatedAt,
    "articles": *[_type == "article"] | order(_updatedAt desc)[0]._updatedAt,
    "contact": *[_type == "hero"] | order(_updatedAt desc)[0]._updatedAt
  }
}`;

const LANGS = ["en", "ar"];
const xml = (value) => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const day = (iso) => (iso ? iso.slice(0, 10) : undefined);
const latest = (...dates) => dates.filter(Boolean).sort().at(-1);

const urlEntries = (path, versions, priority) => {
  const langs = LANGS.filter((l) => versions[l]);
  const href = (l) => `${SITE_URL}/${l}${path === "/" ? "" : path}`;
  const alternates =
    langs.length > 1
      ? [
          ...langs.map(
            (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${xml(href(l))}"/>`
          ),
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${xml(href(langs.includes("en") ? "en" : langs[0]))}"/>`,
        ]
      : [];
  return langs.map((l) =>
    [
      "  <url>",
      `    <loc>${xml(href(l))}</loc>`,
      ...alternates,
      versions[l].lastmod ? `    <lastmod>${day(versions[l].lastmod)}</lastmod>` : null,
      `    <priority>${priority}</priority>`,
      "  </url>",
    ]
      .filter(Boolean)
      .join("\n")
  );
};

export const buildSitemap = ({ projects, articles, updated }) => {
  const both = (lastmod) => ({ en: { lastmod }, ar: { lastmod } });
  const entries = [
    ...urlEntries("/", both(updated.home), "1.0"),
    ...urlEntries("/projects", both(updated.projects), "0.9"),
    ...urlEntries("/experience", both(updated.experience), "0.8"),
    ...urlEntries("/all-articles", both(updated.articles), "0.8"),
    ...urlEntries("/contact", both(updated.contact), "0.5"),
  ];

  const group = (docs) => {
    const bySlug = new Map();
    for (const doc of docs) {
      const versions = bySlug.get(doc.slug) || {};
      versions[doc.language || "en"] = { lastmod: doc._updatedAt };
      bySlug.set(doc.slug, versions);
    }
    return bySlug;
  };

  for (const [slug, versions] of group(projects)) {
    entries.push(...urlEntries(`/project-details/${slug}`, versions, "0.7"));
  }
  for (const [slug, versions] of group(articles)) {
    const lastmod = latest(...Object.values(versions).map((v) => v.lastmod));
    for (const v of Object.values(versions)) v.lastmod ||= lastmod;
    entries.push(...urlEntries(`/article/${slug}`, versions, "0.7"));
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n");
};
