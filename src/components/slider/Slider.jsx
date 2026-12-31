import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "./slider.css";
import FadeImage from "../skeleton/FadeImage";
import Lightbox from "../lightbox/Lightbox";
import { cloudinaryAt, cloudinarySrcSet } from "../../utils/cloudinary";

// Main image with a thumbnail strip: vertical beside it on large screens,
// horizontal under it on small ones. Clicking the main image opens the lightbox.
const Slider = ({ project, language }) => {
  const images = project.screens_url || [];
  const [swiper, setSwiper] = useState(null);
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const stripRef = useRef(null);
  const thumbRefs = useRef([]);

  // Keep the active thumbnail visible inside the strip, but only while the
  // strip is on screen, so autoplay never scrolls the page.
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = thumbRefs.current[active];
    if (!strip || !thumb) return;
    const r = strip.getBoundingClientRect();
    if (r.top < 0 || r.bottom > window.innerHeight) return;
    thumb.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
  }, [active]);

  if (!images.length) return null;

  return (
    <div className="mx-auto w-full max-w-[calc(60svh*16/9+10rem)] grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_8.5rem]">
      {/* Frame matches the project cards */}
      <div className="min-w-0 p-2 sm:p-3 rounded-2xl border border-light-title/10 dark:border-dark-title/10 bg-light-secondary dark:bg-dark-secondary">
        <Swiper
          key={language}
          dir={language === "ar" ? "rtl" : "ltr"}
          modules={[Autoplay, Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={24}
          slidesPerView={1}
          autoplay={{ delay: 3500, pauseOnMouseEnter: true, disableOnInteraction: false }}
          onSwiper={setSwiper}
          onSlideChange={(s) => setActive(s.activeIndex)}
          className="project-image-slider"
        >
          {images.map((img, index) => (
            <SwiperSlide key={img}>
              {/* aspect-video reserves the height before the image loads */}
              <button
                type="button"
                onClick={() => setLightbox(index)}
                aria-label={`Open image ${index + 1} of ${images.length}`}
                className="relative block w-full aspect-video overflow-hidden rounded-xl bg-light-primary dark:bg-dark-primary cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-title dark:focus-visible:ring-dark-title"
              >
                <FadeImage
                  src={cloudinaryAt(img, 1600)}
                  srcSet={cloudinarySrcSet(img, [800, 1200, 1600, 2000])}
                  sizes="(min-width: 1440px) 1200px, 92vw"
                  alt={`Design ${index + 1}`}
                  loading={index === 0 ? "eager" : "lazy"}
                  width={1280}
                  height={720}
                  className="w-full h-full object-cover object-top"
                  placeholderClassName="rounded-xl"
                />
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {images.length > 1 && (
        // On large screens the strip is absolutely filled so it takes the
        // main frame's height and scrolls inside it.
        <div className="relative min-w-0">
          <div
            ref={stripRef}
            className="flex gap-2 overflow-x-auto scrollbar-hide lg:absolute lg:inset-0 lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto"
          >
            {images.map((img, index) => {
              const isActive = index === active;
              return (
                <button
                  key={img}
                  ref={(el) => (thumbRefs.current[index] = el)}
                  type="button"
                  onClick={() => swiper?.slideTo(index)}
                  aria-label={`Show image ${index + 1} of ${images.length}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative flex-shrink-0 w-28 sm:w-32 lg:w-full aspect-video overflow-hidden rounded-lg border transition-[opacity,border-color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-title dark:focus-visible:ring-dark-title ${
                    isActive
                      ? "border-light-title dark:border-dark-title opacity-100"
                      : "border-light-title/10 dark:border-dark-title/10 opacity-60 hover:opacity-100"
                  }`}
                >
                  <FadeImage
                    src={cloudinaryAt(img, 320)}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}

      <Lightbox
        images={images}
        index={lightbox}
        onIndexChange={setLightbox}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
};

export default Slider;
