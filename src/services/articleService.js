import { getPreview } from "../cms/previewStore";
import { articleMeta } from "../cms/content";

// Articles come only from Sanity: `npm run content:pull` writes them to
// public/articles at build time; Visual Editing serves live drafts.
const ARTICLES_URL = "/articles";

export async function fetchAllArticles() {
  // Inside Sanity Visual Editing: live drafts instead of the static files.
  const preview = getPreview("articles");
  if (preview) return preview.map(articleMeta);

  const res = await fetch(`${ARTICLES_URL}/index.json`);
  if (!res.ok) throw new Error("Failed to fetch articles index");
  return res.json();
}

export async function fetchArticleBySlug(slug) {
  const preview = getPreview("articles");
  if (preview) {
    const article = preview.find((a) => a.slug === slug || String(a.number) === slug);
    return article ? { ...articleMeta(article), markdown: article.markdown } : null;
  }

  const articles = await fetchAllArticles();
  const meta = articles.find((article) => article.slug === slug || String(article._id) === slug);
  if (!meta) return null;

  const res = await fetch(`${ARTICLES_URL}/${meta.slug}.md`);
  if (!res.ok) throw new Error("Failed to fetch article content");
  const markdown = await res.text();

  return { ...meta, markdown };
}
