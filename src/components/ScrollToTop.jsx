import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { stripLang } from "../i18n/locale";

const ScrollToTop = () => {
  const page = stripLang(useLocation().pathname);

  useEffect(() => {
    if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: "instant" });
  }, [page]);

  return null;
};

export default ScrollToTop;
