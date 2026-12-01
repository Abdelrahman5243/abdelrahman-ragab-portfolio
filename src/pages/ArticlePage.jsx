"use client";
import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ArticleHeader from "../components/article/ArticleHeader";
import MarkdownRenderer from "../components/article/MarkdownRenderer";
import Sidebar from "../components/article/Sidebar";
import TagsList from "../components/article/TagsList";
import NextPrevArticles from "../components/article/NextPrevArticles";
import TocSheet from "../components/article/TocSheet";
import { useActiveHeading } from "../hooks/useActiveHeading";
import SEO from "../components/SEO";
import "highlight.js/styles/github-dark.css";
import { fetchArticleBySlug } from "../services/articleService";
import { usePreviewVersion } from "../cms/previewStore";
import { useLang } from "../i18n/locale";
import { ArticlePageSkeleton } from "../components/skeleton/Skeleton";
import { cardAt, cardSrcSet, isCard, ogCard } from "../utils/cardImage";

const BANNER = {
  mobile: { ratio: 3 / 2, widths: [420, 640, 900, 1200], media: "(max-width: 639px)" },
  tablet: { ratio: 16 / 7, widths: [768, 1024, 1536, 2048], media: "(max-width: 1023px)" },
  desktop: { ratio: 1200 / 500, widths: [900, 1200, 1800, 2400], media: null },
};

export default function ArticlePage() {
  const [article, setArticle] = useState(null);
  const [headings, setHeadings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { slug } = useParams();
  const previewVersion = usePreviewVersion();
  const lang = useLang();
  const loadedSlug = useRef(null);

  const { activeId, smoothScrollTo } = useActiveHeading();

  useEffect(() => {
    const loadArticle = async () => {
      try {
        // Skeleton only when opening another article — not when a live draft
        // update (Sanity Visual Editing) re-reads the same one.
        if (loadedSlug.current !== `${lang}/${slug}`) setLoading(true);
        const articleData = await fetchArticleBySlug(slug, lang);
        if (!articleData) {
          navigate(`/${lang}`, { replace: true });
          return;
        }
        if (articleData.slug !== slug) {
          navigate(`/${lang}/article/${articleData.slug}`, { replace: true });
        }
        setArticle(articleData);
        loadedSlug.current = `${lang}/${slug}`;
      } catch (err) {
        console.error("Error fetching article:", err);
        navigate(`/${lang}`, { replace: true });
      } finally {
        setLoading(false);
      }
    };
    if (slug) loadArticle();
  }, [slug, lang, navigate, previewVersion]);

  useEffect(() => {
    if (!article?.markdown) return;
    const headingEls = document.querySelectorAll("h1, h2, h3");
    const list = Array.from(headingEls).map((el, index) => {
      let id = el.id?.trim();
      if (!id) {
        id = `${el.innerText
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^\w-]/g, "")
          .slice(0, 30)}-${index}`;
        el.id = id;
      }
      return {
        id,
        text: el.innerText,
        level: Number(el.tagName.replace("H", "")),
      };
    });
    setHeadings(list);
  }, [article?.markdown]);

  if (loading) return <ArticlePageSkeleton />;

  const {
    title,
    markdown,
    tags,
    cover,
    "short-description": shortDescription,
    language: articleLang = lang,
  } = article || {};
  const isFallback = articleLang !== lang;

  return (
    <>
      <SEO
        title={`${title} — Abdelrahman Ragab's Portfolio`}
        description={shortDescription}
        path={`/article/${slug}`}
        langs={[articleLang]}
        image={cover ? ogCard(cover) : undefined}
        type="article"
        imageAlt={title}
      />

      <div className="relative py-10 grid grid-cols-1 lg:grid-cols-[calc(100%-420px)_400px] gap-8 justify-between max-w-full mx-auto transition-all duration-500 ease-in-out">
        <aside className="hidden lg:block sticky top-24 self-start transition-all duration-500 ease-in-out lg:order-3 order-0">
          <div className="overflow-hidden transition-all duration-500">
            <Sidebar headings={headings} activeId={activeId} smoothScrollTo={smoothScrollTo} />
          </div>
        </aside>

        <section
          className="prose break-words dark:prose-invert"
          lang={articleLang}
          dir={articleLang === "ar" ? "rtl" : "ltr"}
        >
          {isFallback && (
            <p
              className="not-prose mb-6 rounded-xl border border-light-border dark:border-dark-border px-4 py-3 text-sm text-light-subtitle dark:text-dark-subtitle"
              dir="rtl"
              lang="ar"
            >
              هذا المقال متاح بالإنجليزية فقط حاليًا.
            </p>
          )}
          {cover && (
            <div
              className="shimmer w-full overflow-hidden rounded-xl mb-8 not-prose
                         aspect-[3/2] sm:aspect-[16/7] lg:aspect-[1200/500]"
            >
              <picture>
                <source
                  media={BANNER.mobile.media}
                  srcSet={cardSrcSet(cover, BANNER.mobile.widths, BANNER.mobile.ratio)}
                  sizes="100vw"
                />
                <source
                  media={BANNER.tablet.media}
                  srcSet={cardSrcSet(cover, BANNER.tablet.widths, BANNER.tablet.ratio)}
                  sizes="100vw"
                />
                <img
                  src={cardAt(cover, { w: 1200, h: 1200 / BANNER.desktop.ratio })}
                  srcSet={cardSrcSet(cover, BANNER.desktop.widths, BANNER.desktop.ratio)}
                  sizes="(min-width: 1024px) 900px, 100vw"
                  alt={isCard(cover) ? "" : title}
                  aria-hidden={isCard(cover) ? "true" : undefined}
                  width={1200}
                  height={500}
                  fetchPriority="high"
                  decoding="async"
                  className="relative z-[1] h-full w-full object-cover"
                />
              </picture>
            </div>
          )}
          <ArticleHeader title={title} />
          {tags && <TagsList tags={tags} />}
          <div className="divider mt-10" />
          <MarkdownRenderer markdown={markdown} />
          <NextPrevArticles currentSlug={slug} />
        </section>
      </div>

      <TocSheet headings={headings} activeId={activeId} smoothScrollTo={smoothScrollTo} />
    </>
  );
}
