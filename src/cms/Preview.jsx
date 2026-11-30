// Visual Editing — loaded ONLY when the site runs inside Sanity's Presentation
// tool (an iframe in /admin). Regular visitors never download this chunk.
//
// How it works:
//  - useQuery runs the same GROQ as the build-time pull. Inside Presentation,
//    useLiveMode lets the Studio stream draft results here (using the editor's
//    own login — no token in the site), updating on every keystroke.
//  - Results are shaped by the same code as the pull and written into the
//    i18n store (articles and skills go to previewStore), so components re-render with draft
//    content unchanged.
//  - Strings carry invisible stega markers; enableVisualEditing draws the
//    click-to-edit overlays from them.
import { useEffect, useRef } from "react";
import { createClient } from "@sanity/client";
import { createQueryStore } from "@sanity/react-loader";
import { enableVisualEditing } from "@sanity/visual-editing";
import { useLocation, useNavigate } from "react-router-dom";
import i18n, { PROJECTS_NS } from "../i18n";
import { CONTENT_QUERY, clean, localeContent } from "./content";
import { setPreview } from "./previewStore";

const STUDIO_URL = import.meta.env.DEV ? "http://localhost:3333/admin" : "/admin";

// Values that are identifiers or URLs, not visible text: encoding them would
// break links, slugs and lookups.
const NO_STEGA = new Set([
  "slug",
  "projectId",
  "language",
  "type",
  "icon",
  "image_url",
  "screens_url",
  "live",
  "repo",
  "link",
  "cvUrl",
  "cover",
  "command",
  "markdown",
]);

const client = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || "k6748l5s",
  dataset: import.meta.env.VITE_SANITY_DATASET || "production",
  apiVersion: "2024-06-01",
  useCdn: false,
  stega: {
    enabled: true,
    studioUrl: STUDIO_URL,
    filter: (props) => {
      const keys = props.sourcePath.filter((segment) => typeof segment === "string");
      if (keys.some((key) => NO_STEGA.has(key))) return false;
      return props.filterDefault(props);
    },
  },
});

const { useQuery, useLiveMode } = createQueryStore({ client, ssr: false });

const applyToI18n = (content) => {
  for (const lang of ["en", "ar"]) {
    const { hero, projects, experience, education, tools } = localeContent(content, lang);
    const main = structuredClone(i18n.getResourceBundle(lang, "main") || {});
    if (hero) main.hero = { ...main.hero, ...hero };
    if (main.experience) main.experience = { ...main.experience, items: experience };
    if (main.education) main.education = { ...main.education, items: education };
    if (main.tools) main.tools = { ...main.tools, items: tools };
    i18n.addResourceBundle(lang, "main", main, false, true);
    if (projects.length) i18n.addResourceBundle(lang, PROJECTS_NS, { projects }, false, true);
  }
};

const Preview = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const presentationNavigate = useRef();

  useLiveMode({ client, studioUrl: STUDIO_URL });
  const { data } = useQuery(CONTENT_QUERY);

  useEffect(() => {
    if (!data) return;
    applyToI18n(data);
    setPreview("articles", data.articles || []);
    setPreview("skills", clean(data.skills || []));
  }, [data]);

  // Overlays + two-way routing: clicking a document location in the Studio
  // navigates the site, and site navigation updates the Studio's URL bar.
  useEffect(
    () =>
      enableVisualEditing({
        zIndex: 99999,
        history: {
          subscribe: (onNavigate) => {
            presentationNavigate.current = onNavigate;
            return () => {
              presentationNavigate.current = undefined;
            };
          },
          update: (update) => {
            if (update.type === "push" || update.type === "replace") {
              navigate(update.url, { replace: update.type === "replace" });
            } else if (update.type === "pop") {
              navigate(-1);
            }
          },
        },
      }),
    [navigate]
  );

  useEffect(() => {
    presentationNavigate.current?.({
      type: "push",
      url: `${location.pathname}${location.search}${location.hash}`,
    });
  }, [location]);

  return null;
};

export default Preview;
