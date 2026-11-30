import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import HttpApi from "i18next-http-backend";
import ChainedBackend from "i18next-chained-backend";
import LocalStorageBackend from "i18next-localstorage-backend";

// UI strings (hero, navigation, …) are small and bundled for both languages,
// so i18next initialises synchronously and the first render already shows the
// real content — no loading state for static text. Only the large project list
// (~100 kB for both languages) lives in its own namespace and is fetched when a
// component that needs it renders (it suspends to a skeleton meanwhile).
const uiModules = import.meta.glob(["./locales/*/*.json", "!./locales/*/projectsList.json"], {
  eager: true,
  import: "default",
});
const listLoaders = import.meta.glob("./locales/*/projectsList.json", { import: "default" });

export const PROJECTS_NS = "projectsList";

const mergeLocale = (lang) =>
  Object.assign(
    {},
    ...Object.entries(uiModules)
      .filter(([path]) => path.startsWith(`./locales/${lang}/`))
      .map(([, data]) => data)
  );

// Minimal i18next backend for the lazily imported project list.
const StaticBackend = {
  type: "backend",
  init() {},
  read(lng, ns, callback) {
    const load = listLoaders[`./locales/${lng}/${ns}.json`];
    if (!load) return callback(null, {});
    load()
      .then((data) => callback(null, data))
      .catch((err) => callback(err, null));
  },
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const USE_STATIC_DATA = import.meta.env.VITE_USE_STATIC_DATA === "true";

const savedLanguage = localStorage.getItem("language") || "en";

const instance = i18n.createInstance();

if (USE_STATIC_DATA) {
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
      initImmediate: false,
      lng: savedLanguage,
      fallbackLng: "en",
      interpolation: { escapeValue: false },
      load: "languageOnly",
      react: { useSuspense: true },
      ns: ["main"],
      defaultNS: "main",
    });
} else {
  instance
    // Use chained backend: localStorage cache -> HTTP fallback
    .use(ChainedBackend)
    .use(initReactI18next)
    .init({
      // Backend configuration with caching
      backend: {
        backends: [
          LocalStorageBackend, // Primary: check localStorage first
          HttpApi, // Fallback: fetch from API if not in cache
        ],
        backendOptions: [
          {
            // LocalStorageBackend options
            prefix: "i18next_res_",
            expirationTime: 7 * 24 * 60 * 60 * 1000, // 7 days
            defaultVersion: "v1.0",
            versions: {
              en: "v1.0",
              ar: "v1.0",
            },
            store: typeof window !== "undefined" ? window.localStorage : null,
          },
          {
            // HttpApi options
            loadPath: `${API_BASE_URL}/{{lng}}`,
            requestOptions: {
              cache: "default", // Use browser's HTTP cache
            },
            allowMultiLoading: false,
            crossDomain: false,
          },
        ],
      },
      lng: savedLanguage,
      fallbackLng: "en",
      interpolation: {
        escapeValue: false,
      },
      load: "languageOnly",
      react: {
        useSuspense: true,
      },
      // Load only the active language on first paint. The other language is
      // fetched when the visitor switches language instead of delaying app
      // initialisation on slower mobile connections.
      preload: [savedLanguage],
      // Namespace configuration
      ns: ["main"],
      defaultNS: "main",
    });
}

export default instance;
