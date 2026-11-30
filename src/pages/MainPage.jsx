import { lazy, Suspense, useEffect, useRef, useState } from "react";
import Hero from "../components/hero/Hero";
import SEO from "../components/SEO";
import {
  ArticleListSkeleton,
  ChipsSectionSkeleton,
  ListSectionSkeleton,
  PageSkeleton,
  ProjectsSkeleton,
} from "../components/skeleton/Skeleton";

// Keep below-the-fold code and network requests out of the initial mobile
// render. The import starts only when a section is close to the viewport.
const Skills = lazy(() => import("../components/skills/Skills"));
const Experience = lazy(() => import("../components/experience/Experience"));
const Education = lazy(() => import("../components/education/Education"));
const Projects = lazy(() => import("../components/projects/Projects"));
const ToolsStrip = lazy(() => import("../components/tools/ToolsStrip"));
const ArticleSection = lazy(() => import("../components/article/ArticleSection"));
const Contact = lazy(() => import("../components/contact/Contact"));

const DeferredSection = ({ children, minHeight, skeleton }) => {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!ref.current || active) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [active]);

  // The Suspense boundary lives here so every deferred section has one. Without
  // it a lazy section suspends up to the app-level boundary, which replaces the
  // whole page with the loader and throws the visitor back to the top.
  // The fallback keeps the reserved height so nothing shifts while code loads.
  return (
    <div ref={ref} className={active ? "" : minHeight}>
      {active ? (
        <Suspense fallback={<div className={minHeight}>{skeleton}</div>}>{children}</Suspense>
      ) : null}
    </div>
  );
};

function MainPage() {
  return (
    <>
      <SEO
        title="Abdelrahman Ragab's Portfolio"
        description="Front-End Developer portfolio — React, Next.js and Magento 2 projects, professional experience and technical articles by Abdelrahman Ragab."
        path="/"
      />
      <Hero />
      <div className="divider"></div>
      <DeferredSection minHeight="min-h-[1230px]" skeleton={<ChipsSectionSkeleton />}>
        <Skills />
      </DeferredSection>
      <div className="divider"></div>
      <DeferredSection minHeight="min-h-[1650px]" skeleton={<ListSectionSkeleton rows={4} />}>
        <Experience />
      </DeferredSection>
      <div className="divider"></div>
      <Suspense fallback={<ProjectsSkeleton />}>
        <Projects />
      </Suspense>
      <div className="divider"></div>
      <DeferredSection minHeight="min-h-[390px]" skeleton={<PageSkeleton />}>
        <ToolsStrip />
      </DeferredSection>
      <div className="divider"></div>
      <DeferredSection minHeight="min-h-[1030px]" skeleton={<ListSectionSkeleton rows={3} />}>
        <Education />
      </DeferredSection>
      <div className="divider"></div>
      <DeferredSection minHeight="min-h-[560px]" skeleton={<ArticleListSkeleton />}>
        <ArticleSection showAll={false} />
      </DeferredSection>
      <div className="divider"></div>
      <DeferredSection minHeight="min-h-[560px]" skeleton={<PageSkeleton />}>
        <Contact />
      </DeferredSection>
    </>
  );
}

export default MainPage;
