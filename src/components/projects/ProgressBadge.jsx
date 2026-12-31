import { useTranslation } from "react-i18next";

// Shown only for unfinished projects: `progress` is a percentage (1–99) set in
// Sanity. Finished projects leave the field empty.
const ProgressBadge = ({ progress, className = "" }) => {
  const { t } = useTranslation("main");
  if (!(progress > 0 && progress < 100)) return null;

  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" aria-hidden="true" />
      {t("inProgress")}
      <span dir="ltr" className="tabular-nums">
        {progress}%
      </span>
    </span>
  );
};

export default ProgressBadge;
