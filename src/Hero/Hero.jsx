import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Main1 from "./Images/main.jpg";
import Main2 from "./Images/main2.jpg";
import Main3 from "./Images/main3.jpg";
import './Hero.css';

const images = [Main1, Main2, Main3];

const Hero = () => {
  const { t } = useTranslation();
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hero-container" style={{ backgroundImage: `url(${images[bgIndex]})` }}>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-text-container">
          <h1 className="hero-title">{t('hero.title')}</h1>
          <p className="hero-description">{t('hero.description')}</p>
          <button className="hero-learn-more-btn">{t('hero.button')}</button>
        </div>
        <div className="hero-booking-form">
          <div className="hero-form-grid">
            <div className="hero-form-group">
              <label className="hero-label">{t('hero.name')}</label>
              <input type="text" placeholder={t('hero.name')} className="hero-input"/>
            </div>
            <div className="hero-form-group">
              <label className="hero-label">{t('hero.destination')}</label>
              <input type="text" placeholder={t('hero.destination')} className="hero-input"/>
            </div>
            <div className="hero-form-group">
              <label className="hero-label">{t('hero.date')}</label>
              <input type="date" className="hero-input"/>
            </div>
            <button className="hero-book-btn">{t('hero.book')}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
