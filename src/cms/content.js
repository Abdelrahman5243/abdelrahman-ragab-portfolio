// Shared between `scripts/content-pull.mjs` (build time) and the Visual
// Editing preview (src/cms/Preview.jsx), so both shape Sanity content into
// exactly the JSON the components read.

export const CONTENT_QUERY = `{
  "hero": *[_type == "hero"],
  "projects": *[_type == "project"] | order(order asc),
  "experience": *[_type == "experience"] | order(order asc),
  "education": *[_type == "education"] | order(order asc),
  "tools": *[_type == "tool"] | order(order asc),
  "skills": *[_type == "skillCategory"] | order(order asc),
  "articles": *[_type == "article"] | order(number asc){
    number, title, "slug": slug.current, shortDescription, tags, cover, markdown
  }
}`;

// Drop Sanity's system fields (_id, _key, _type, …) and the CMS-only
// language/order fields, so the output matches what the components expect.
export const clean = (value) => {
  if (Array.isArray(value)) return value.map(clean);
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value)
        .filter(([k, v]) => !k.startsWith("_") && k !== "language" && k !== "order" && v != null)
        .map(([k, v]) => [k, clean(v)])
    );
  return value;
};

const byLang = (list = [], lang) => clean(list.filter((d) => d.language === lang));

/** Content for one language, keyed like the locale files. */
export const localeContent = (content, lang) => ({
  hero: byLang(content.hero, lang)[0],
  projects: byLang(content.projects, lang),
  experience: byLang(content.experience, lang),
  education: byLang(content.education, lang),
  tools: byLang(content.tools, lang),
});

/** Article as listed in public/articles/index.json (legacy field names). */
export const articleMeta = (a) => ({
  _id: a.number,
  slug: a.slug,
  title: a.title,
  "short-description": a.shortDescription,
  tags: a.tags || [],
  cover: a.cover,
});
