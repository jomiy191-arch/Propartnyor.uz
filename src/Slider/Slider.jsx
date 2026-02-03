import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./Slider.css";

import Img1 from "./Images/1.jpg";
import Img2 from "./Images/2.jpg";
import Img3 from "./Images/3.jpg";
import Img4 from "./Images/4.jpg";
import Img5 from "./Images/5.jpg";
import Img6 from "./Images/6.jpg";

const slides = [
  { img: Img1, title: "Istanbul", desc: "Beautiful city in Turkey" },
  { img: Img2, title: "Sharm El-Sheikh", desc: "Egypt resort paradise" },
  { img: Img3, title: "Thailand", desc: "Tropical beaches & culture" },
  { img: Img4, title: "Argentina", desc: "Nature & vibrant cities" },
  { img: Img5, title: "Dubai", desc: "Luxury & modern architecture" },
  { img: Img6, title: "Paris", desc: "City of love & lights" },
];

const Slider = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="fancy-slider">
      <div className="container">
        {isMobile ? (
          <div className="mobile-slider">
            {slides.map((slide, index) => (
              <div key={index} className="slide-item mobile-slide">
                <img src={slide.img} alt={slide.title} className="slide-image" />
                <div className="slide-text">
                  <h2 className="slide-title">{slide.title}</h2>
                  <p className="slide-description">{slide.desc}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <Swiper
            grabCursor={true}
            centeredSlides={true}
            loop={true}
            spaceBetween={30}
            slidesPerView={3}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            effect="coverflow"
            modules={[EffectCoverflow, Autoplay]}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 100,
              modifier: 1,
              slideShadows: false,
            }}
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={index} className="slide-item">
                <img src={slide.img} alt={slide.title} className="slide-image" />
                <div className="slide-text">
                  <h2 className="slide-title">{slide.title}</h2>
                  <p className="slide-description">{slide.desc}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </section>
  );
};

export default Slider;
