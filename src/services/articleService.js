import { getPreview } from "../cms/previewStore";
import { articleMeta, articlesForLang } from "../cms/content";

// Articles come only from Sanity: `npm run content:pull` writes them to
// public/articles at build time; Visual Editing serves live drafts.
const ARTICLES_URL = "/articles";

export async function fetchAllArticles(lang) {
  // Inside Sanity Visual Editing: live drafts instead of the static files.
  const preview = getPreview("articles");
  if (preview) return articlesForLang(preview, lang).map(articleMeta);

  const res = await fetch(`${ARTICLES_URL}/${lang}/index.json`);
  if (!res.ok) throw new Error("Failed to fetch articles index");
  return res.json();
}

export async function fetchArticleBySlug(slug, lang) {
  const preview = getPreview("articles");
  if (preview) {
    const article = articlesForLang(preview, lang).find(
      (a) => a.slug === slug || String(a.number) === slug
    );
    return article ? { ...articleMeta(article), markdown: article.markdown } : null;
  }

  const articles = await fetchAllArticles(lang);
  const meta = articles.find((article) => article.slug === slug || String(article._id) === slug);
  if (!meta) return null;

  const res = await fetch(`${ARTICLES_URL}/${lang}/${meta.slug}.md`);
  if (!res.ok) throw new Error("Failed to fetch article content");
  const markdown = await res.text();

  return { ...meta, markdown };
}
