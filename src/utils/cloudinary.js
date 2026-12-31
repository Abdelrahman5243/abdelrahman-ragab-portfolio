// Rewrites a Cloudinary delivery URL so the CDN returns an image sized for the
// slot it is shown in (auto format + quality), instead of the full-resolution
// screenshot. Sanity CDN images get the same through query parameters.
// Other URLs are returned unchanged.
const UPLOAD_RE =
  /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?:[^/]+\/)*?(v\d+\/.+)$/;

const SANITY_RE = /^https:\/\/cdn\.sanity\.io\/images\/[^?]+$/;

export function cloudinaryAt(src, width) {
  if (typeof src !== "string") return src;
  if (SANITY_RE.test(src)) return `${src}?w=${width}&fit=max&auto=format`;
  const match = src.match(UPLOAD_RE);
  if (!match) return src;
  return `${match[1]}f_auto,q_auto,c_limit,w_${width}/${match[2]}`;
}

export function cloudinarySrcSet(src, widths) {
  if (typeof src !== "string" || !(UPLOAD_RE.test(src) || SANITY_RE.test(src))) return undefined;
  return widths.map((w) => `${cloudinaryAt(src, w)} ${w}w`).join(", ");
}
