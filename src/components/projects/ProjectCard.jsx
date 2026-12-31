import { Github, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { useLocalePath } from "../../i18n/locale";
import FadeImage from "../skeleton/FadeImage";
import ProgressBadge from "./ProgressBadge";
import { cloudinaryAt, cloudinarySrcSet } from "../../utils/cloudinary";
import { external_link_click } from "../../analytics";

const hasLink = (url) => Boolean(url) && url !== "#";

const IconLink = ({ href, label, icon: Icon, project }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    onClick={() =>
      external_link_click({
        url: href,
        label: `${project.title} ${label}`,
        location: "project_card",
      })
    }
    className="relative z-10 grid place-items-center w-8 h-8 rounded-lg text-light-subtitle dark:text-dark-subtitle transition-colors hover:bg-light-primary dark:hover:bg-dark-primary hover:text-light-title dark:hover:text-dark-title"
  >
    <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
  </a>
);

// The whole card opens the project through the title's stretched link, so the
// live/repo icons can stay real links without nesting <a> in <a>.
const ProjectCard = ({ project, slug }) => {
  const localePath = useLocalePath();
  const meta = project.company || project.badge;
  const tech = Array.isArray(project.technologies) ? project.technologies : [];

  return (
    <article className="group relative flex flex-col h-full rounded-2xl p-2 border border-light-border dark:border-dark-border bg-light-secondary dark:bg-dark-secondary transition-colors duration-200 hover:border-light-subtitle/30 dark:hover:border-dark-subtitle/30 has-[:focus-visible]:border-light-blue dark:has-[:focus-visible]:border-dark-blue">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-light-primary dark:bg-dark-primary">
        <FadeImage
          src={cloudinaryAt(project.image_url, 800)}
          srcSet={cloudinarySrcSet(project.image_url, [480, 800, 1200])}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          alt=""
          width={1280}
          height={800}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
          placeholderClassName="rounded-none"
        />
      </div>

      <div className="flex flex-col flex-1 px-3 pt-4 pb-2">
        {(meta || project.progress) && (
          <div className="flex items-center justify-between gap-3 text-xs text-light-subtitle dark:text-dark-subtitle">
            <span className="truncate">{meta}</span>
            <ProgressBadge progress={project.progress} />
          </div>
        )}

        <h3 className="mt-2 text-lg sm:text-xl font-semibold leading-snug text-light-title dark:text-dark-title">
          <Link
            to={localePath(`/project-details/${slug}`)}
            className="outline-none after:absolute after:inset-0 after:rounded-2xl transition-colors group-hover:text-light-blue dark:group-hover:text-dark-blue"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-1.5 text-sm leading-relaxed text-light-subtitle dark:text-dark-subtitle line-clamp-2">
          {project.description}
        </p>

        <div className="flex-1" />

        <div className="flex items-center justify-between gap-3 mt-4 pt-3 border-t border-light-border dark:border-dark-border">
          <p
            dir="ltr"
            className="min-w-0 truncate text-xs text-light-subtitle dark:text-dark-subtitle rtl:text-right"
          >
            {tech.slice(0, 3).join(", ")}
            {tech.length > 3 && <span className="tabular-nums"> +{tech.length - 3}</span>}
          </p>
          <div className="flex shrink-0 -me-1.5">
            {hasLink(project.live) && (
              <IconLink
                href={project.live}
                label="Live site"
                icon={ExternalLink}
                project={project}
              />
            )}
            {hasLink(project.repo) && (
              <IconLink href={project.repo} label="Source code" icon={Github} project={project} />
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
