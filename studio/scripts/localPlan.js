// Turns scripts/local-projects.json (repo root) into Sanity mutations.
// Pure, so it can be checked without touching the dataset.
//   order:    every document (published and draft) of a listed slug gets
//             order = position in the list (1, 2, 3…)
//   projects: each becomes a draft (merged over the published document when
//             there is one); publish it from the Studio after review
const randomKey = () => Math.random().toString(36).slice(2, 12);

export function localPlan(existing, { order = [], projects = [] }) {
  const mutations = [];

  for (const doc of existing) {
    const position = order.indexOf(doc.slug);
    if (position !== -1 && doc.order !== position + 1) {
      mutations.push({ patch: { id: doc._id, set: { order: position + 1 } } });
    }
  }

  for (const project of projects) {
    const published = existing.find(
      (d) =>
        d.slug === project.slug && d.language === project.language && !d._id.startsWith("drafts.")
    );
    const id = `drafts.${published?._id ?? `project-${project.slug}-${project.language}`}`;
    const position = order.indexOf(project.slug);
    // Start from the published document so fields the local file leaves out
    // (featured, badge, showcase...) survive.
    const base = published
      ? Object.fromEntries(Object.entries(published).filter(([k]) => !k.startsWith("_")))
      : {};
    mutations.push({
      createOrReplace: {
        ...base,
        ...project,
        _id: id,
        _type: "project",
        ...(position !== -1 && { order: position + 1 }),
        detailGroups: (project.detailGroups ?? []).map((g) => ({
          _key: randomKey(),
          _type: "object",
          ...g,
        })),
      },
    });
  }

  return mutations;
}
