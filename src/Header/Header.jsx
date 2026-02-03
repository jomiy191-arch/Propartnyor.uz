import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import logosvg from './Images/Logo.png';
import './Header.css';

const Header = () => {
  const { t, i18n } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container">
        {/* Logo */}
        <div className="logo" id="logo">
          <img src={logosvg} alt="Logo" />
        </div>

        {/* Nav menu */}
        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          <a id="nav-home" href="#home" onClick={() => setMenuOpen(false)}>
            {t('header.home')}
          </a>
          <a id="nav-about" href="#about" onClick={() => setMenuOpen(false)}>
            {t('header.about')}
          </a>
          <a id="nav-tours" href="#tours" onClick={() => setMenuOpen(false)}>
            {t('header.tours')}
          </a>
          <a id="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
            {t('header.contact')}
          </a>
        </nav>

        {/* Language buttons */}
        <div className="lang">
          <button id="lang-uz" onClick={() => i18n.changeLanguage('uz')}>UZ</button>
          <button id="lang-ru" onClick={() => i18n.changeLanguage('ru')}>RU</button>
          <button id="lang-en" onClick={() => i18n.changeLanguage('en')}>EN</button>
        </div>

        {/* Hamburger icon */}
        <div 
          className={`hamburger ${menuOpen ? 'active' : ''}`} 
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* Overlay (mobil menu uchun) */}
      {menuOpen && <div className="overlay" onClick={() => setMenuOpen(false)}></div>}
    </header>
  );
};

export default Header;
