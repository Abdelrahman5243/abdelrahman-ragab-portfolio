import { useCallback, useState } from "react";

// <img> with a shimmer placeholder that fades the image in once it has loaded.
// The parent must be `position: relative` with a fixed size or aspect ratio.
// The shimmer is unmounted after load, so long lists don't keep dozens of
// animations running underneath loaded images. A failed image leaves a static
// (non-animated) placeholder instead of the browser's broken-image icon.
//
// Images served from cache are often complete before React attaches onLoad,
// so the ref checks `complete` to avoid staying invisible.
const FadeImage = ({
  alt = "",
  className = "",
  placeholderClassName = "",
  onLoad,
  onError,
  ...props
}) => {
  const [status, setStatus] = useState("loading");

  const ref = useCallback((img) => {
    if (img?.complete && img.naturalWidth > 0) setStatus("loaded");
  }, []);

  return (
    <>
      {status !== "loaded" && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${status === "error" ? "shimmer-static" : "shimmer"} ${placeholderClassName}`}
        />
      )}
      {status !== "error" && (
        <img
          ref={ref}
          alt={alt}
          decoding="async"
          {...props}
          className={`img-fade ${status === "loaded" ? "is-loaded" : ""} ${className}`}
          onLoad={(e) => {
            setStatus("loaded");
            onLoad?.(e);
          }}
          onError={(e) => {
            setStatus("error");
            onError?.(e);
          }}
        />
      )}
    </>
  );
};

export default FadeImage;
