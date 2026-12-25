import React from "react";
import Link from "next/link";
import "./WaterproofingChemical.css";
const leakageImage = "/solutions/waterproofing/peroducrd-fgh-1.webp";
const productImage = "/solutions/waterproofing/Two-Component-Water-Proofing-720x720.webp";

const benefits = [
  "Prevents Water Leakage",
  "Protects Concrete And Walls",
  "Reduces Dampness And Cracks",
  "Improves Building Durability",
  "Suitable For New And Old Structures",
  "It Ensures Long-Term Protection.",
];

const applications = [
  "Roofs And Terraces",
  "Bathrooms And Kitchens",
  "Basements And Foundations",
  "Water Tanks",
  "External Walls",
];

export default function WaterproofingChemical() {
  return (
    <section className="solution-waterproofing-container">
      <div className="solution-waterproofing-intro">
        <div className="solution-waterproofing-intro-copy">
          <h1 className="solution-waterproofing-heading">
            Waterproofing Chemical
          </h1>
          <span className="solution-waterproofing-rule" aria-hidden="true" />

          <p className="solution-waterproofing-paragraph">
            <strong>Waterproofing Chemical</strong> Protects Buildings From
            Water Leakage And Moisture Damage. It Creates A Strong Barrier
            Against Water Penetration. This Chemical Improves The Durability
            And Life Of Construction Structures.
          </p>

          <p className="solution-waterproofing-paragraph solution-waterproofing-separate">
            It Is Essential For Modern Construction.
          </p>

          <h2 className="solution-waterproofing-section-heading solution-waterproofing-subtitle">
            What Is Waterproofing
          </h2>

          <p className="solution-waterproofing-paragraph">
            Waterproofing Is A Specially Formulated Construction Solution.
            It Prevents Water Seepage In Concrete And Masonry Surfaces. The
            Chemical Seals Pores And Cracks Effectively.
          </p>

          <p className="solution-waterproofing-paragraph solution-waterproofing-separate">
            It Helps Maintain Structural Strength.
          </p>
        </div>

        <div className="solution-waterproofing-image-grid" aria-label="Water leakage and dampness examples">
          <img src={leakageImage.src || leakageImage} alt="Water leaking through a ceiling"  loading="lazy" decoding="async"/>
        </div>
      </div>

      {/* Product card */}
      <div className="solution-waterproofing-products" aria-label="Waterproofing product">
        <figure className="solution-waterproofing-product-card">
          <Link href="/products">
            <img
              className="solution-waterproofing-product-image"
              src={productImage.src || productImage}
              alt="Home Pride Two Component Waterproofing chemical product"
             loading="lazy" decoding="async"/>
            <figcaption>
              Waterproofing Chemical – Home Pride Two Component
              <span> Waterproofing</span>
            </figcaption>
          </Link>
        </figure>
      </div>

      {/* Two-column text block */}
      <div className="solution-waterproofing-info">
        <div className="solution-waterproofing-info-column">
          <h2 className="solution-waterproofing-section-heading">
            Benefits Of Waterproofing
          </h2>
          <p className="solution-waterproofing-paragraph">
            Using Waterproofing Offers Many Advantages:
          </p>
          <ol className="solution-waterproofing-numbered-list">
            {benefits.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>

        <div className="solution-waterproofing-info-column">
          <h2 className="solution-waterproofing-section-heading">
            Applications Of Waterproofing
          </h2>
          <p className="solution-waterproofing-paragraph">
            Waterproofing Is Suitable For:
          </p>
          <ol className="solution-waterproofing-numbered-list">
            {applications.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <p className="solution-waterproofing-paragraph solution-waterproofing-outro">
            It Supports Residential And Commercial Projects.
          </p>
        </div>
      </div>
    </section >

  );
}
