import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

export default function Carousel({ slides }) {
  return (
    <section id="gallery" className="carousel">
      <h2>Photo Gallery</h2>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
      >
        {slides.map((s, i) => (
          <SwiperSlide key={i}>
            <img src={s.image} alt={`Slide ${i + 1}`} className="carousel-img" />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
