import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

const ScrollProgressBar = () => {
  const barRef = useRef(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    if (!desktop.matches) return undefined;

    // The scrollable height is cached and refreshed by a ResizeObserver,
    // which reports after the browser's own layout pass. Reading
    // scrollHeight directly (on mount or on every scroll frame) forced a
    // synchronous reflow right after React's first commit.
    let pageHeight = 0;
    let docHeight = 0;
    let frame = 0;
    const update = () => {
      frame = 0;
      const pct = docHeight > 0 ? window.scrollY / docHeight : 0;
      // Transform updates stay on the compositor and don't trigger layout.
      bar.style.transform = `scaleX(${Math.min(1, Math.max(0, pct))})`;
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(([entry]) => {
      pageHeight = entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height;
      docHeight = pageHeight - window.innerHeight;
      schedule();
    });
    // A viewport-only resize doesn't change the page height, so the observer
    // stays silent; innerHeight is cheap to read and never forces layout.
    const handleResize = () => {
      docHeight = pageHeight - window.innerHeight;
      schedule();
    };
    observer.observe(document.documentElement);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return createPortal(
    <div
      ref={barRef}
      className="hidden md:block fixed top-0 left-0 h-1 z-[9999] w-full origin-left scale-x-0 bg-light-blue dark:bg-dark-blue"
      aria-hidden="true"
    />,
    document.body
  );
};

export default ScrollProgressBar;
