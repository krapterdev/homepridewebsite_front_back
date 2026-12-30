import React from "react";
import "./OurValues.css";
const OurValuesImg = '/our-values.webp';

const OurValues = () => {
  return (
    <>
      {/* start OUR values section */}
      <section id="home-pride-values-section">
        <div className="home-pride-values-row">
          <div className="home-pride-values-content">
            <p className="home-pride-values-eyebrow">OUR VALUES</p>
            <h2 className="home-pride-values-title">
              The Core Company Strengths
            </h2>
            <hr className="home-pride-values-dots" />
            <p className="home-pride-values-copy">
              Quality remains our foundation. However, innovation keeps us competitive.
              Therefore, formulas are regularly improved to meet modern construction standards.
            </p>

            <p className="home-pride-values-copy">
              Strict inspection happens at every stage. Furthermore, consistency remains
              a top priority. Ultimately, this process strengthens our position as a trusted
              tile adhesive manufacturer.
            </p>

            <p className="home-pride-values-copy">
              Across regions, contractors recognize our performance. Because reliability
              builds trust, our brand continues growing among tile adhesive manufacturers in India.
            </p>

            <a
              className="home-pride-values-button"
              href="/tile-adhesive-homepride-about"
              aria-label="Learn more about Home Pride values"
            >
              Learn More
            </a>
          </div>
          <div className="home-pride-values-visual">
            <img
              className="home-pride-values-image"
              src={OurValuesImg.src || OurValuesImg}
              alt="Home Pride core values and quality testing"
              width="768"
              height="507"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>
      {/* end our values section */}
    </>
  );
};

export default OurValues;