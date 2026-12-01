// Sanity is the only source of content. This script generates the files the
// app reads (all git-ignored), and runs automatically before `dev` and `build`:
//
//   src/content/{en,ar}/main.json          hero, experience, education, tools
//   src/content/{en,ar}/projectsList.json  projects (lazy i18n namespace)
//   src/content/skills.json                skills
//
// UI labels stay in src/locales and are merged with main.json by src/i18n.js.
// Visitors never contact Sanity: content is bundled at build time.
import { access, mkdir, rm, writeFile } from "node:fs/promises";
import { LANGS, queryUrl } from "./sanity-env.mjs";
import { SITEMAP_QUERY, buildSitemap } from "./sitemap.mjs";
import {
  CONTENT_QUERY,
  articleMeta,
  articlesForLang,
  clean,
  localeContent,
} from "../src/cms/content.js";

const root = new URL("../", import.meta.url);
const contentDir = new URL("src/content/", root);
const articlesDir = new URL("public/articles/", root);

const writeJson = async (url, data) => {
  await mkdir(new URL("./", url), { recursive: true });
  await writeFile(url, `${JSON.stringify(data, null, 2)}\n`);
};

const exists = (url) =>
  access(url).then(
    () => true,
    () => false
  );

const query = async (groq) => {
  const res = await fetch(queryUrl(groq));
  if (!res.ok) throw new Error(`Sanity query failed (${res.status}): ${await res.text()}`);
  return (await res.json()).result;
};

let content, sitemapData;
try {
  [content, sitemapData] = await Promise.all([query(CONTENT_QUERY), query(SITEMAP_QUERY)]);
} catch (error) {
  // Offline dev: keep working with the last pulled content if there is one.
  if (await exists(new URL("en/main.json", contentDir))) {
    console.warn(`content:pull skipped (${error.message}); using the last pulled content.`);
    process.exit(0);
  }
  throw error;
}

for (const lang of LANGS) {
  const { hero, projects, experience, education, tools } = localeContent(content, lang);
  if (projects.length === 0) {
    // Guard against building an empty site from an empty/unpublished dataset.
    throw new Error(`No published "${lang}" projects in Sanity — aborting.`);
  }
  await writeJson(new URL(`${lang}/main.json`, contentDir), {
    hero: hero || {},
    experience: { items: experience },
    education: { items: education },
    tools: { items: tools },
  });
  await writeJson(new URL(`${lang}/projectsList.json`, contentDir), { projects });
}

await writeJson(new URL("skills.json", contentDir), clean(content.skills));

await rm(articlesDir, { recursive: true, force: true });
for (const lang of LANGS) {
  const articles = articlesForLang(content.articles, lang);
  await writeJson(new URL(`${lang}/index.json`, articlesDir), articles.map(articleMeta));
  for (const article of articles) {
    await writeFile(new URL(`${lang}/${article.slug}.md`, articlesDir), article.markdown);
  }
}

await writeFile(new URL("public/sitemap.xml", root), buildSitemap(sitemapData));

console.log(
  `content:pull — ${content.projects.length} projects, ${content.experience.length} experience, ` +
    `${content.education.length} education, ${content.tools.length} tools, ` +
    `${content.skills.length} skill categories, ${content.articles.length} articles.`
);
