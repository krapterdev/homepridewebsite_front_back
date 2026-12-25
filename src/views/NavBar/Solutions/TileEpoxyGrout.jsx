
import React from "react";
import "./TileEpoxyGrout.css";

const groutProducts = [
  {
    id: 1,
    image: "/uploads/site/baaee1-Cementitious-Grout-Sanded-1-720x720.webp",
    title: "Cementitious Sanded Grout | Home Pride Cement Grout for Wide Joints",
  },
  {
    id: 2,
    image: "/uploads/site/21bb88-Epoxy-Joint-Grout-720x720.webp",
    title: "Epoxy Grout | Home Pride Epoxy Grout Joint Filler for Industrial Use",
  },
  {
    id: 3,
    image: "/uploads/site/41c48f-Grout-Admixture-720x720.webp",
    title: "Grout Admixture | Home Pride Grout Admixture for Strong Joints",
  },
  {
    id: 4,
    image: "/uploads/site/ccdb52-Epoxy-Joint-Grout-Part-2-Bucket-1-720x480.webp",
    title: "Home Pride Epoxy Grout Joint Filler – 2 Part",
  },
  {
    id: 5,
    image: "/uploads/site/020e4a-Epoxy-Joint-Grout-Part-3-Bucket-1-720x480.webp",
    title: "Home Pride Epoxy Grout Joint Filler – 3 Part",
  },
  {
    id: 6,
    image: "/uploads/site/abddbb-Polymer-Modified-Grout-720x720.webp",
    title: "Home Pride Polymer Modified Grout – Water Repellent & Flexible",
  },
  {
    id: 7,
    image: "/uploads/site/2bed66-Cementitious-Grout-Unsanded-1-720x720.webp",
    title: "Tile Joint Grout – Home Pride Cementitious Grout (Sanded)",
  },
  {
    id: 8,
    image: "/uploads/site/2bed66-Cementitious-Grout-Unsanded-1-720x720.webp",
    title: "Tile Joint Grout – Home Pride Cementitious Grout (Unsanded)",
  },
];

const groutBenefits = [
  "Using Epoxy Offers Many Advantages:",
  "High Strength And Durability",
  "Stain And Chemical Resistance",
  "Low Water Absorption",
  "Easy Maintanance",
  "Long Service Life",
  "It Ensures Clean And Hygienic Surfaces.",
];

const groutApplications = [
  "Floor And Wall Tile Joints",
  "Kitchens And Bathrooms",
  "Commercial Spaces",
  "Hospitals And Laboratories",
  "High-Moisture Areas",
];

export default function TileEpoxyGrout() {
  return (
    <div className="tile-epoxy-grout">

      {/* SECTION 1 — INTRO / HERO */}
      <section
        className="tile-epoxy-grout-hero"
        aria-label="About epoxy grout"
      >
        <div className="tile-epoxy-grout-hero-content">
          <h1>Epoxy Grout</h1>

          <div className="tile-epoxy-grout-divider" />

          <p>
            <strong>Epoxy Grout</strong> Is A High-Performance
            Solution For Tile Joints. It Provides Strong
            Bonding And Excellent Resistance To Stains And
            Chemicals. This Grout Delivers A Smooth And
            Long-Lasting Finish.
          </p>

          <p>It Suits Modern Construction Needs.</p>

          <h2>What Is Grout</h2>

          <p>
            Grout Is A Resin-Based Grout Material. It Consists
            Of Epoxy Resins And Hardeners. This Combination
            Creates A Dense And Durable Joint.
          </p>

          <p>It Performs Better Than Traditional Cement Grout.</p>
        </div>

        <div className="tile-epoxy-grout-hero-image">
          <img
            src="/uploads/site/3a6eea-epoxy-grout.webp"
            alt="Worker applying Home Pride grout between wall tiles"
           loading="lazy" decoding="async"/>
        </div>
      </section>


      {/* SECTION 2 — PRODUCTS */}
      <section
        className="tile-epoxy-grout-products"
        aria-label="Home Pride grout products"
      >
        {groutProducts.map((product) => (
          <figure
            className="tile-epoxy-grout-product"
            key={product.id}
          >

            <div className="tile-epoxy-grout-product-image">
              <img
                src={product.image}
                alt={product.title}
                loading="lazy"
               decoding="async"/>

              <span className="tile-epoxy-grout-read-more">
                Read More
              </span>
            </div>


            <figcaption>{product.title}</figcaption>
          </figure>
        ))}
      </section>

      {/* SECTION 3 — BENEFITS / APPLICATIONS */}
      <section className="tile-epoxy-grout-details">

        <div className="tile-epoxy-grout-details-column">
          <h2>Benefits Of Grout</h2>

          <ol>
            {groutBenefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ol>
        </div>

        <div className="tile-epoxy-grout-details-column">
          <h2>Applications Of Grout</h2>

          <p>Grout Is Suitable For:</p>

          <ol>
            {groutApplications.map((application) => (
              <li key={application}>{application}</li>
            ))}
          </ol>

          <p>It Supports Demanding Environments.</p>
        </div>

      </section>
    </div>
  );
}
