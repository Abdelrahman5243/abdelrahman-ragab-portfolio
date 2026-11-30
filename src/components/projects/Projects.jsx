import { useMemo } from "react";
import ProjectCard from "./ProjectCard";
import "./projects.css";
import { useTranslation } from "react-i18next";
import { PROJECTS_NS } from "../../i18n";
import { motion, useReducedMotion } from "framer-motion";
import { Workflow } from "lucide-react";

const headerVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

// Stagger only within a row (max 3 columns). A delay based on the absolute
// index kept cards far down the list invisible for over a second after they
// had already scrolled into view.
const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay: (index % 3) * 0.06,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

// Each element observes itself with a small threshold and a positive margin,
// so it reveals as soon as it is on screen. The section itself is never
// hidden: a long section (17 cards stacked on mobile) can never reach a
// percentage threshold taller than the viewport, which left the whole grid
// blank until the visitor scrolled.
const rank = (project) => {
  if (project.featured) return 2;
  if (project.company) return 1;
  return 0;
};

const VIEWPORT = { once: true, amount: 0.01, margin: "0px 0px 120px 0px" };

const Projects = () => {
  const { t } = useTranslation(["main", PROJECTS_NS]);
  const shouldReduceMotion = useReducedMotion();

  const projectsData = t("projects", { ns: PROJECTS_NS, returnObjects: true });

  const myProjects = useMemo(
    () => (Array.isArray(projectsData) ? [...projectsData].sort((a, b) => rank(b) - rank(a)) : []),
    [projectsData]
  );

  return (
    <section id="projects" className="w-full mx-auto my-16" aria-labelledby="projects-title">
      <motion.div
        className="flex items-center gap-4 mb-14 text-2xl sm:text-3xl md:text-4xl"
        variants={shouldReduceMotion ? undefined : headerVariants}
        initial={shouldReduceMotion ? false : "hidden"}
        whileInView={shouldReduceMotion ? undefined : "visible"}
        viewport={VIEWPORT}
      >
        <Workflow className="text-light-subtitle dark:text-dark-subtitle" aria-hidden="true" />
        <h2 id="projects-title" className="title mb-0 leading-tight">
          {t("navigation.projects")}
        </h2>
      </motion.div>

      <div
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        role="tabpanel"
        aria-labelledby="projects-title"
      >
        {myProjects.map((project, index) => (
          <motion.div
            key={project.slug}
            custom={index}
            variants={shouldReduceMotion ? undefined : cardVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView={shouldReduceMotion ? undefined : "visible"}
            viewport={VIEWPORT}
            whileHover={shouldReduceMotion ? undefined : { y: -5 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <ProjectCard slug={project.slug} project={project} />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
