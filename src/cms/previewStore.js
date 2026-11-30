// Tiny store for live draft content while the site runs inside Sanity's Visual
// Editing (Preview.jsx fills it). On the public site it stays empty, and
// readers fall back to the content bundled at build time.
import { useSyncExternalStore } from "react";

const values = new Map();
let version = 0;
const listeners = new Set();

export const setPreview = (key, value) => {
  values.set(key, value);
  version += 1;
  listeners.forEach((listener) => listener());
};

/** Draft value for `key`, or undefined outside Visual Editing. */
export const getPreview = (key) => values.get(key);

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** Re-renders with the live draft for `key` (undefined on the public site). */
export const usePreview = (key) => useSyncExternalStore(subscribe, () => values.get(key));

/** Changes on every draft update — add it to effect dependencies. */
export const usePreviewVersion = () => useSyncExternalStore(subscribe, () => version);
