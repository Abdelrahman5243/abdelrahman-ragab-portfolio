import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { I18nextProvider } from "react-i18next";
import { HelmetProvider } from "react-helmet-async";
import i18n from "./i18n";
import { AnalyticsProvider } from "./analytics";
import "./index.css";
import { lazy, Suspense } from "react";
import { LazyMotion } from "framer-motion";

// Animation features are fetched after first paint; `strict` makes any stray
// full `motion` component throw in dev, so the bundle stays lean.
const loadMotionFeatures = () => import("./animations/motionFeatures").then((mod) => mod.default);

// Visual Editing runs only inside Sanity's Presentation tool (the site is
// iframed by /admin). The chunk is never requested on the public site.
const isSanityPreview = window.self !== window.top;
const Preview = isSanityPreview ? lazy(() => import("./cms/Preview")) : null;

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  // <AnalyticsProvider /> mounts once here, inside the router (it needs
  // useLocation) and above every route. This is the ONLY place GTM, GA4, and
  // Clarity are initialised, and the only place page_view events originate.
  <BrowserRouter>
    <HelmetProvider>
      <AnalyticsProvider>
        <I18nextProvider i18n={i18n}>
          <LazyMotion features={loadMotionFeatures} strict>
            <App />
          </LazyMotion>
          {Preview && (
            <Suspense fallback={null}>
              <Preview />
            </Suspense>
          )}
        </I18nextProvider>
      </AnalyticsProvider>
    </HelmetProvider>
  </BrowserRouter>
);
