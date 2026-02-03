import React, { useState } from 'react';
import { useTranslation } from "react-i18next";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaInstagram, FaFacebook, FaTwitter, FaYoutube } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const usefulLinks = [
    { name: t('footer.links.destinations'), href: '#' },
    { name: t('footer.links.tourPackages'), href: '#' },
    { name: t('footer.links.specialOffers'), href: '#' },
    { name: t('footer.links.customerReviews'), href: '#' },
    { name: t('footer.links.travelBlog'), href: '#' },
    { name: t('footer.links.faq'), href: '#' }
  ];

  const socialLinks = [
    { icon: <FaInstagram />, href: '#', color: '#E1306C' },
    { icon: <FaFacebook />, href: '#', color: '#1877F2' },
    { icon: <FaTwitter />, href: '#', color: '#1DA1F2' },
    { icon: <FaYoutube />, href: '#', color: '#FF0000' }
  ];

  const contactInfo = [
    { icon: <FaPhone />, text: '+998 97 442 03 08' },
    { icon: <FaEnvelope />, text: 'saidalimov12233@gmail.com' },
    { icon: <FaMapMarkerAlt />, text: t('footer.contact.address') }
  ];

  return (
    <footer className="footer">
      {/* Decorative elements */}
      <div className="footer-decorations">
        <div className="decor-circle decor-1"></div>
        <div className="decor-circle decor-2"></div>
        <div className="decor-dots dots-1"></div>
        <div className="decor-dots dots-2"></div>
      </div>

      <div className="container">
        {/* Top CTA section */}
        <div className="footer-cta">
          <div className="cta-content">
            <h2 className="cta-title">{t('footer.cta.title')}</h2>
            <p className="cta-description">
              {t('footer.cta.description')}
            </p>
          </div>
          <button className="cta-button">
            <span>{t('footer.cta.button')}</span>
            <div className="button-icon">✈</div>
          </button>
        </div>

        {/* Main footer content */}
        <div className="footer-main">
          {/* Logo and description */}
          <div className="footer-brand">
            <div className="brand-logo">
              <span className="logo-text">propartmentor.js</span>
              <div className="logo-decoration"></div>
            </div>
            <p className="brand-description">
              {t('footer.brand.description')}
            </p>
            <div className="newsletter-form">
              <h4>{t('footer.newsletter.title')}</h4>
              <form onSubmit={handleSubscribe}>
                <div className="input-group">
                  <input
                    type="email"
                    placeholder={t('footer.newsletter.placeholder')}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button type="submit" className="subscribe-btn">
                    <FaPaperPlane />
                  </button>
                </div>
                {isSubscribed && (
                  <div className="subscribe-success">
                    {t('footer.newsletter.success')} 🎉
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Useful links */}
          <div className="footer-links">
            <h3 className="links-title">{t('footer.links.title')}</h3>
            <ul className="links-list">
              {usefulLinks.map((link, index) => (
                <li key={index} className="link-item">
                  <a href={link.href} className="link">
                    <span className="link-dot"></span>
                    <span className="link-text">{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact information */}
          <div className="footer-contact">
            <h3 className="contact-title">{t('footer.contact.title')}</h3>
            <p className="contact-description">
              {t('footer.contact.description')}
            </p>
            <div className="contact-info">
              {contactInfo.map((item, index) => (
                <div key={index} className="contact-item">
                  <div className="contact-icon">{item.icon}</div>
                  <span className="contact-text">{item.text}</span>
                </div>
              ))}
            </div>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="social-link"
                  style={{ '--social-color': social.color }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="footer-bottom">
          <div className="bottom-content">
            <div className="copyright">
              © {new Date().getFullYear()} Propartmentor.js. {t('footer.bottom.copyright')}
            </div>
            <div className="legal-links">
              <a href="#">{t('footer.bottom.privacy')}</a>
              <a href="#">{t('footer.bottom.terms')}</a>
              <a href="#">{t('footer.bottom.sitemap')}</a>
            </div>
          </div>
          <div className="travel-stamp">
            <span className="stamp-text">{t('footer.bottom.stamp')}</span>
            <div className="stamp-decoration"></div>
          </div>
        </div>
      </div>

      {/* Floating booking element */}
      <div className="floating-booking">
        <button className="floating-button">
          <span>{t('footer.floating.button')}</span>
          <div className="floating-icon">🚀</div>
        </button>
      </div>
    </footer>
  );
};

export default Footer;