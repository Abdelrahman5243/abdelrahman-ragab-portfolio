// The filter groups, derived from fields every project already has.
export const PROJECT_KINDS = ["work", "freelance", "openSource", "personal"];

export const projectKind = (project) => {
  if (project.company) return "work";
  const badge = (project.badge || "").toLowerCase();
  if (badge.includes("freelance")) return "freelance";
  if (badge.includes("open")) return "openSource";
  return "personal";
};
