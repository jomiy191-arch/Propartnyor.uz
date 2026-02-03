import React from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';
import Header from './Header/Header';
import Hero from './Hero/Hero';
import Slider from './Slider/Slider';
import ExploreSlider from './ExploreSlider/ExploreSlider';
import PlanSection from './PlanSection/PlanSection';
import ExclusiveOffersSlider from './ExclusiveOffersSlider/ExclusiveOffersSlider';
import Footer from './Footer/Footer';
import Video from './Video/Video';
import './App.css';

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <Header />
      <Hero />
      <Slider />
      <ExploreSlider />
      <PlanSection />
      <Video />
      <ExclusiveOffersSlider />
      <hr />
      <Footer />
    </I18nextProvider>
  );
}

export default App;
