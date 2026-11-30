// Rewrites a Cloudinary delivery URL so the CDN returns an image sized for the
// slot it is shown in (auto format + quality), instead of the full-resolution
// screenshot. Non-Cloudinary URLs are returned unchanged.
const UPLOAD_RE =
  /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?:[^/]+\/)*?(v\d+\/.+)$/;

export function cloudinaryAt(src, width) {
  if (typeof src !== "string") return src;
  const match = src.match(UPLOAD_RE);
  if (!match) return src;
  return `${match[1]}f_auto,q_auto,c_limit,w_${width}/${match[2]}`;
}

export function cloudinarySrcSet(src, widths) {
  if (typeof src !== "string" || !UPLOAD_RE.test(src)) return undefined;
  return widths.map((w) => `${cloudinaryAt(src, w)} ${w}w`).join(", ");
}
