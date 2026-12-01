import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { localizePath, useLang } from "../i18n/locale";

export const useTranslationMode = () => {
  const { t } = useTranslation();
  const currentLang = useLang();
  const navigate = useNavigate();
  const { pathname, search, hash } = useLocation();

  const toggleLanguage = () => {
    const next = currentLang === "en" ? "ar" : "en";
    navigate(`${localizePath(pathname, next)}${search}${hash}`, { preventScrollReset: true });
  };

  return { currentLang, toggleLanguage, t };
};
