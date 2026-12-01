import { Navigate, Route, Routes, useLocation, useParams } from "react-router";
import { Suspense, lazy } from "react";
import "./app.css";
import RootLayout from "./RootLayout";
// The landing page is imported eagerly: its hero is static content and must
// paint on the first render (LCP), not after another chunk round-trip. Its
// below-the-fold sections are still lazy inside MainPage.
import MainPage from "./pages/MainPage";
import "./i18n";
import { isLang, preferredLang } from "./i18n/locale";
import {
  ArticleListSkeleton,
  ArticlePageSkeleton,
  ProjectDetailsSkeleton,
} from "./components/skeleton/Skeleton";

// Lazy load page components for code splitting
const NotFound = lazy(() => import("./pages/NotFound"));
const ProjectDetails = lazy(() => import("./pages/ProjectDetails"));
const ArticlePage = lazy(() => import("./pages/ArticlePage"));
const ArticleSection = lazy(() => import("./components/article/ArticleSection"));
const SectionPage = lazy(() => import("./pages/SectionPage"));

const AddLang = () => {
  const { pathname, search, hash } = useLocation();
  const path = pathname === "/" ? "" : pathname;
  return <Navigate to={`/${preferredLang()}${path}${search}${hash}`} replace />;
};

const LangGate = () => {
  const { lang } = useParams();
  return isLang(lang) ? <RootLayout /> : <AddLang />;
};

const App = () => {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<AddLang />} />
        <Route path="/:lang" element={<LangGate />}>
          <Route index element={<MainPage />} />
          <Route path="experience" element={<SectionPage section="experience" />} />
          <Route path="projects" element={<SectionPage section="projects" />} />
          <Route path="contact" element={<SectionPage section="contact" />} />
          <Route
            path="project-details/:slug"
            element={
              <Suspense fallback={<ProjectDetailsSkeleton />}>
                <ProjectDetails />
              </Suspense>
            }
          />
          <Route
            path="article/:slug"
            element={
              <Suspense fallback={<ArticlePageSkeleton />}>
                <ArticlePage />
              </Suspense>
            }
          />
          <Route
            path="all-articles"
            element={
              <Suspense fallback={<ArticleListSkeleton rows={5} />}>
                <ArticleSection showAll={true} />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default App;
