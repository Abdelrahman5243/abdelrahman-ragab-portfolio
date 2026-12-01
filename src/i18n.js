import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { langFromPath, preferredLang } from "./i18n/locale";

// Two sources, both bundled so i18next initialises synchronously and the
// first render already shows real content (no loading state for the hero):
//  - src/locales:  UI labels, edited in code.
//  - src/content:  content generated from Sanity by `npm run content:pull`
//                  (runs before dev/build; git-ignored).
// Only the large project list lives in its own namespace and is fetched when a
// component that needs it renders (it suspends to a skeleton meanwhile).
const uiModules = import.meta.glob("./locales/*/*.json", { eager: true, import: "default" });
const contentModules = import.meta.glob("./content/*/main.json", {
  eager: true,
  import: "default",
});
const listLoaders = import.meta.glob("./content/*/projectsList.json", { import: "default" });

export const PROJECTS_NS = "projectsList";

const isObject = (value) => value && typeof value === "object" && !Array.isArray(value);

// Labels and content share top-level keys (e.g. hero.showCV + hero.title).
const deepMerge = (target, source) => {
  for (const [key, value] of Object.entries(source || {})) {
    target[key] =
      isObject(value) && isObject(target[key]) ? deepMerge({ ...target[key] }, value) : value;
  }
  return target;
};

const mergeLocale = (lang) => {
  const labels = Object.entries(uiModules)
    .filter(([path]) => path.startsWith(`./locales/${lang}/`))
    .reduce((acc, [, data]) => deepMerge(acc, data), {});
  return deepMerge(labels, contentModules[`./content/${lang}/main.json`]);
};

// Minimal i18next backend for the lazily imported project list.
const StaticBackend = {
  type: "backend",
  init() {},
  read(lng, ns, callback) {
    const load = listLoaders[`./content/${lng}/${ns}.json`];
    if (!load) return callback(null, {});
    load()
      .then((data) => callback(null, data))
      .catch((err) => callback(err, null));
  },
};

const initialLanguage = langFromPath(window.location.pathname) || preferredLang();

const instance = i18n.createInstance();

instance
  .use(StaticBackend)
  .use(initReactI18next)
  .init({
    resources: {
      en: { main: mergeLocale("en") },
      ar: { main: mergeLocale("ar") },
    },
    // Keep using the backend for namespaces missing from `resources`.
    partialBundledLanguages: true,
    // Initialise synchronously from the bundled resources.
    initAsync: false,
    lng: initialLanguage,
    fallbackLng: "en",
    interpolation: { escapeValue: false },
    load: "languageOnly",
    // bindI18nStore: re-render when bundles are replaced — only happens in
    // the Sanity Visual Editing preview (src/cms/Preview.jsx).
    react: { useSuspense: true, bindI18nStore: "added" },
    ns: ["main"],
    defaultNS: "main",
  });

export default instance;
