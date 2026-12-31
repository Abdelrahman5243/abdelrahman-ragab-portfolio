// Local preview images (paths like /local-shots/x.webp, served from public/)
// have to live somewhere public before the projects go to Sanity. This finds
// them in the local projects and swaps each path for an uploaded asset URL.
const LOCAL = /^\/local-shots\/[\w.-]+$/;

export const localImagePaths = (projects) => [
  ...new Set(
    projects
      .flatMap((p) => [p.image_url, ...(p.screens_url ?? [])])
      .filter((src) => typeof src === "string" && LOCAL.test(src))
  ),
];

export const withImageUrls = (projects, urlFor) =>
  projects.map((p) => {
    const swap = (src) => (typeof src === "string" && LOCAL.test(src) ? urlFor[src] : src);
    return {
      ...p,
      ...(p.image_url && { image_url: swap(p.image_url) }),
      ...(p.screens_url && { screens_url: p.screens_url.map(swap) }),
    };
  });
