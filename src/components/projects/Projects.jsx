import { useMemo, useState } from "react";
import ProjectCard from "./ProjectCard";
import { useTranslation } from "react-i18next";
import { PROJECTS_NS } from "../../i18n";
import { m, useReducedMotion } from "framer-motion";
import { Workflow } from "lucide-react";
import { PROJECT_KINDS, projectKind } from "./projectKind";

const Projects = () => {
  const { t } = useTranslation(["main", PROJECTS_NS]);
  const shouldReduceMotion = useReducedMotion();
  const [kind, setKind] = useState("all");

  const projectsData = t("projects", { ns: PROJECTS_NS, returnObjects: true });

  // Already in display order: Sanity sorts by each project's `order` field.
  const projects = useMemo(() => (Array.isArray(projectsData) ? projectsData : []), [projectsData]);

  const filters = useMemo(() => {
    const count = (k) => projects.filter((p) => projectKind(p) === k).length;
    return [
      { id: "all", count: projects.length },
      ...PROJECT_KINDS.map((id) => ({ id, count: count(id) })).filter((f) => f.count > 0),
    ];
  }, [projects]);

  const visible = kind === "all" ? projects : projects.filter((p) => projectKind(p) === kind);

  return (
    <section id="projects" className="w-full mx-auto my-16" aria-labelledby="projects-title">
      <div className="flex flex-col gap-6 mb-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex items-center gap-4 text-2xl sm:text-3xl md:text-4xl">
          <Workflow className="text-light-subtitle dark:text-dark-subtitle" aria-hidden="true" />
          <h2 id="projects-title" className="title mb-0 leading-tight">
            {t("navigation.projects")}
          </h2>
        </div>

        <div
          role="tablist"
          aria-label={t("filter.label")}
          className="flex gap-1 p-1 -mx-1 lg:mx-0 overflow-x-auto rounded-xl border border-light-border dark:border-dark-border bg-light-secondary dark:bg-dark-secondary [scrollbar-width:none] self-start lg:self-auto max-w-full"
        >
          {filters.map((filter) => {
            const selected = kind === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="projects-grid"
                onClick={() => setKind(filter.id)}
                className={`flex shrink-0 items-center gap-2 h-9 px-3.5 rounded-lg text-sm whitespace-nowrap transition-colors ${
                  selected
                    ? "bg-light-title text-light-secondary dark:bg-dark-title dark:text-dark-primary font-medium"
                    : "text-light-subtitle dark:text-dark-subtitle hover:text-light-title dark:hover:text-dark-title hover:bg-light-primary dark:hover:bg-dark-primary"
                }`}
              >
                {t(`filter.${filter.id}`)}
                <span
                  className={`text-xs tabular-nums ${selected ? "opacity-70" : "opacity-60"}`}
                  dir="ltr"
                >
                  {filter.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <m.div
        key={kind}
        id="projects-grid"
        role="tabpanel"
        aria-labelledby="projects-title"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visible.map((project) => (
          <ProjectCard key={project.slug} slug={project.slug} project={project} />
        ))}
      </m.div>
    </section>
  );
};

export default Projects;
