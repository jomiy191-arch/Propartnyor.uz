import React, { useState } from 'react';
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, EffectFade, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import './ExploreSlider.css';

// Импортируем изображения
import DubaiImg from './images/dubai.jpg';
import TurkeyImg from './images/turkey.jpg';
import SharmImg from './images/sharm.jpg';

const ExploreSlider = () => {
  const { t } = useTranslation();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [swiperInstance, setSwiperInstance] = useState(null);

  const handleSlideChange = (swiper) => {
    setActiveSlide(swiper.realIndex);
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 800);
  };

  const handleNavigation = (index) => {
    if (swiperInstance) {
      swiperInstance.slideToLoop(index);
    }
  };

  // Функция для безопасного получения массива features
  const getFeatures = (destinationKey) => {
    const features = t(`exploreSlider.destinations.${destinationKey}.features`, { returnObjects: true });
    // Гарантируем, что возвращаем массив
    return Array.isArray(features) ? features : [];
  };

  // Получаем данные направлений
  const destinations = [
    {
      id: 1,
      title: t('exploreSlider.destinations.dubai.title'),
      subtitle: t('exploreSlider.destinations.dubai.subtitle'),
      description: t('exploreSlider.destinations.dubai.description'),
      image: DubaiImg,
      color: '#00B4D8',
      features: getFeatures('dubai')
    },
    {
      id: 2,
      title: t('exploreSlider.destinations.turkey.title'),
      subtitle: t('exploreSlider.destinations.turkey.subtitle'),
      description: t('exploreSlider.destinations.turkey.description'),
      image: TurkeyImg,
      color: '#FF6B6B',
      features: getFeatures('turkey')
    },
    {
      id: 3,
      title: t('exploreSlider.destinations.sharm.title'),
      subtitle: t('exploreSlider.destinations.sharm.subtitle'),
      description: t('exploreSlider.destinations.sharm.description'),
      image: SharmImg,
      color: '#06D6A0',
      features: getFeatures('sharm')
    }
  ];

  return (
    <section className="explore-section">
      {/* Декоративные элементы */}
      <div className="decorative-elements">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
      </div>

      {/* Заголовок секции */}
      <div className="section-header">
        <span className="section-subtitle">{t('exploreSlider.section.subtitle')}</span>
        <h1 className="section-title">
          {t('exploreSlider.section.title')}
        </h1>
      </div>

      {/* Контент слайдера */}
      <div className="slider-container">
        {/* Навигация по направлениям */}
        <div className="destinations-nav">
          {destinations.map((dest, index) => (
            <button
              key={dest.id}
              className={`nav-item ${activeSlide === index ? 'active' : ''}`}
              onClick={() => handleNavigation(index)}
              style={{
                '--accent-color': dest.color
              }}
            >
              <span className="nav-number">0{index + 1}</span>
              <span className="nav-text">
                {/* Безопасное получение последних двух слов */}
                {(() => {
                  const words = dest.title.split(' ');
                  return words.length >= 2 
                    ? `${words[words.length - 2]} ${words[words.length - 1]}`
                    : dest.title;
                })()}
              </span>
              <div className="nav-indicator"></div>
            </button>
          ))}
        </div>

        {/* Основной слайдер */}
        <div className="main-slider-wrapper">
          <Swiper
            modules={[Navigation, Pagination, EffectFade, Autoplay]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            speed={800}
            loop={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            pagination={{
              el: '.swiper-pagination-custom',
              clickable: true,
              type: 'fraction',
            }}
            onSlideChange={handleSlideChange}
            onSwiper={setSwiperInstance}
            className="explore-swiper"
          >
            {destinations.map((destination, index) => (
              <SwiperSlide key={destination.id}>
                <div 
                  className={`slide-content ${isAnimating ? 'animating' : ''}`}
                  style={{
                    '--accent-color': destination.color,
                    '--slide-index': index
                  }}
                >
                  <div className="image-container">
                    <div className="image-wrapper">
                      <img 
                        src={destination.image} 
                        alt={destination.title} 
                        className="destination-image"
                      />
                      <div className="image-overlay"></div>
                      <div className="image-decoration"></div>
                    </div>
                    <div className="image-badge">
                      <span className="badge-text">{t('exploreSlider.badge')}</span>
                      <div className="badge-icon">🔥</div>
                    </div>
                  </div>

                  <div className="text-container">
                    <div className="slide-header">
                      <span className="slide-subtitle">{destination.subtitle}</span>
                      <h2 className="slide-title">{destination.title}</h2>
                      <div className="title-underline"></div>
                    </div>

                    <p className="slide-description">{destination.description}</p>

                    {/* Безопасный рендеринг features */}
                    <div className="features-list">
                      {Array.isArray(destination.features) && destination.features.length > 0 ? (
                        destination.features.map((feature, idx) => (
                          <div key={idx} className="feature-item">
                            <div className="feature-icon">✓</div>
                            <span className="feature-text">{feature}</span>
                          </div>
                        ))
                      ) : (
                        <div className="no-features">
                          {t('exploreSlider.noFeatures')}
                        </div>
                      )}
                    </div>

                    <div className="cta-buttons">
                      <button className="btn btn-primary">
                        <span>{t('exploreSlider.buttons.learnMore')}</span>
                        <div className="btn-icon">→</div>
                      </button>
                      <button className="btn btn-secondary">
                        <span>{t('exploreSlider.buttons.bookNow')}</span>
                        <div className="btn-icon">✈</div>
                      </button>
                    </div>

                    <div className="slide-footer">
                      <div className="rating">
                        <div className="stars">★★★★★</div>
                        <span className="rating-text">{t('exploreSlider.rating')}</span>
                      </div>
                      <div className="price">
                        <span className="price-label">{t('exploreSlider.price.from')}</span>
                        <span className="price-value">{t('exploreSlider.price.value')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Кастомные элементы управления */}
          <div className="slider-controls">
            <div className="pagination-wrapper">
              <div className="swiper-pagination-custom"></div>
            </div>
            
            <div className="navigation-buttons">
              <button className="swiper-button-prev-custom">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button className="swiper-button-next-custom">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Футер с CTA */}
      <div className="section-footer">
        <div className="footer-content">
          <div className="footer-text">
            <h3>{t('exploreSlider.footer.title')}</h3>
            <p>{t('exploreSlider.footer.description')}</p>
          </div>
          <div className="footer-buttons">
            <button className="footer-btn primary">
              {t('exploreSlider.buttons.learnMore')}
            </button>
            <button className="footer-btn secondary">
              {t('exploreSlider.buttons.bookNow')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExploreSlider;