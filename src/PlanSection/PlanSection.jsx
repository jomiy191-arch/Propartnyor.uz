import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import "./PlanSection.css";

const PlanSection = () => {
  const { t } = useTranslation();
  const accordionData = t('planSection.accordion', { returnObjects: true });
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="plan-section">
      <div className="container">
        <div className="plan-left">
          <h2>{t('planSection.title')}</h2>
          <p>{t('planSection.description')}</p>
          <button>{t('planSection.button')}</button>
        </div>

        <div className="plan-right">
          {accordionData.map((item, index) => (
            <div
              key={index}
              className={`accordion-item ${activeIndex === index ? "active" : ""}`}
              onClick={() => toggleAccordion(index)}
            >
              <div className="accordion-title">
                <span>{item.title}</span>
                <span className="accordion-icon">
                  {activeIndex === index ? "●" : "○"}
                </span>
              </div>
              <div
                className="accordion-content"
                style={{ maxHeight: activeIndex === index ? "200px" : "0px" }}
              >
                <p>{item.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlanSection;
