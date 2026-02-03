import React from 'react';
import { useTranslation } from 'react-i18next';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import './ExclusiveOffersSlider.css';

const ExclusiveOffersSlider = () => {
  const { t } = useTranslation();

  const offers = t('exclusiveOffers.offers', { returnObjects: true });

  return (
    <section className="exclusive-offers">
      <div className="container">
        <p className="subtitle">{t('exclusiveOffers.subtitle')}</p>
        <h2 className="section-title">{t('exclusiveOffers.sectionTitle')}</h2>

        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          autoplay={{ delay: 3000 }}
          pagination={{ clickable: true }}
          navigation
          breakpoints={{
            480: { slidesPerView: 1, spaceBetween: 20 },
            640: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 25 },
            1024: { slidesPerView: 3, spaceBetween: 30 },
          }}
        >
          {offers.map((offer, index) => (
            <SwiperSlide key={index}>
              <div className="offer-card">
                <div className="offer-header">
                  <h3>{offer.title}</h3>
                  <p>{t('exclusiveOffers.subtitle')}</p>
                </div>
                <ul className="offer-features">
                  {offer.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
                <button className="offer-button">{offer.buttonText}</button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default ExclusiveOffersSlider;
