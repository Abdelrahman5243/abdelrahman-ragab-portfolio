import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./slider.css";
import FadeImage from "../skeleton/FadeImage";
import { cloudinaryAt, cloudinarySrcSet } from "../../utils/cloudinary";

const Slider = ({ project, language }) => {
  const projectImages = project.screens_url || [];

  return (
    <Swiper
      key={language}
      dir={language === "ar" ? "rtl" : "ltr"}
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={50}
      slidesPerView={1}
      autoplay={{ delay: 3000 }}
      navigation
      pagination={{ clickable: true }}
      className="project-image-slider max-h-[500px] overflow-hidden rounded-lg"
    >
      {projectImages.map((img, index) => (
        <SwiperSlide key={img} className="mx-auto w-full">
          {/* aspect-video reserves the slide's height before the image loads,
              so the shimmer has a size and the page doesn't jump. */}
          <div className="relative w-full aspect-video max-h-[500px] overflow-hidden rounded-lg">
            <FadeImage
              src={cloudinaryAt(img, 1600)}
              srcSet={cloudinarySrcSet(img, [800, 1200, 1600, 2000])}
              sizes="(min-width: 1440px) 1300px, 92vw"
              alt={`Design ${index + 1}`}
              loading={index === 0 ? "eager" : "lazy"}
              width={1280}
              height={720}
              className="w-full h-full object-cover object-top rounded-lg"
              placeholderClassName="rounded-lg"
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Slider;
