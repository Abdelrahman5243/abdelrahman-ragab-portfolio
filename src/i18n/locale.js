import { useParams } from "react-router-dom";

export const LANGS = ["en", "ar"];
export const DEFAULT_LANG = "en";

export const isLang = (value) => LANGS.includes(value);

export const langFromPath = (pathname) => {
  const first = pathname.split("/")[1];
  return isLang(first) ? first : null;
};

export const stripLang = (pathname) =>
  pathname.replace(new RegExp(`^/(${LANGS.join("|")})(?=/|$)`), "") || "/";

export const preferredLang = () => {
  try {
    const saved = localStorage.getItem("language");
    if (isLang(saved)) return saved;
  } catch {
    return DEFAULT_LANG;
  }
  return navigator.language?.toLowerCase().startsWith("ar") ? "ar" : DEFAULT_LANG;
};

export const saveLang = (lang) => {
  try {
    localStorage.setItem("language", lang);
    return true;
  } catch {
    return false;
  }
};

export const localizePath = (path, lang) => {
  if (typeof path !== "string" || !path.startsWith("/")) return path;
  const [pathname, hash] = path.split("#");
  const page = stripLang(pathname);
  const localized = `/${lang}${page === "/" ? "" : page}`;
  return hash !== undefined ? `${localized}#${hash}` : localized;
};

export const useLang = () => {
  const { lang } = useParams();
  return isLang(lang) ? lang : DEFAULT_LANG;
};

export const useLocalePath = () => {
  const lang = useLang();
  return (path) => localizePath(path, lang);
};
