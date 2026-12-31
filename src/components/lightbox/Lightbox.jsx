import { useEffect } from "react";
import { createPortal } from "react-dom";
import { m, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cloudinaryAt } from "../../utils/cloudinary";

// Full-screen viewer. `index` is null when closed.
const Lightbox = ({ images = [], index, onIndexChange, onClose }) => {
  const isOpen = index !== null && index !== undefined;
  const count = images.length;

  useEffect(() => {
    if (!isOpen) return undefined;
    const next = () => onIndexChange((index + 1) % count);
    const prev = () => onIndexChange((index - 1 + count) % count);
    const onKey = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, index, count, onIndexChange, onClose]);

  const step = (delta) => (e) => {
    e.stopPropagation();
    onIndexChange((index + delta + count) % count);
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-sm flex items-center justify-center"
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Close gallery"
          >
            <X size={20} className="text-white" />
          </button>

          <m.img
            key={index}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            src={cloudinaryAt(images[index], 2000)}
            alt={`Gallery ${index + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
          />

          {count > 1 && (
            <>
              <button
                onClick={step(-1)}
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft size={22} className="text-white" />
              </button>
              <button
                onClick={step(1)}
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                aria-label="Next image"
              >
                <ChevronRight size={22} className="text-white" />
              </button>
              <div
                dir="ltr"
                className="absolute bottom-5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-white/10 text-white text-sm font-medium tabular-nums"
              >
                {index + 1} / {count}
              </div>
            </>
          )}
        </m.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default Lightbox;
