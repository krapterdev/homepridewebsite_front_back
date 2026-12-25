
import React from "react";
import "./SealerDensifierEpoxyGelPowderPolish.css";

const stoneCareProducts = [
  {
    id: 1,
    image: "/uploads/site/ad3d9a-Crack-Filler22-720x720.webp",
    title: "Marble Crack Filler | Home Pride Epoxy Crack Filler",
    url: "/product/stone-care/epoxy-crack-filler/",
  },
  {
    id: 2,
    image: "/uploads/site/621a0b-Mastic-AB-720x720.webp",
    title: "Marble Crack Repair Glue | Home Pride Mastic",
    url: "/product/stone-care/marble-stone-mastic-putty-glue/",
  },
  {
    id: 3,
    image: "/uploads/site/309484-Densifier-Front-720x720.webp",
    title: "Marble Densifier | Home Pride Densifier for Marble Floors",
    url: "/product/stone-care/marble-stone-hardness-enhancer-densifier/",
  },
  {
    id: 4,
    image: "/uploads/site/b9bdd6-Powder-Polish-720x720.webp",
    title: "Marble Polishing Powder | Home Pride Powder Polish",
    url: "/product/stone-care/stone-marble-powder-polish-high-gloss/",
  },
  {
    id: 5,
    image: "/uploads/site/3e80f0-Sealer-720x720.webp",
    title: "Marble Stone Sealer | Home Pride Sealer for Marble Protection",
    url: "/product/stone-care/sealer-marble-stone-water-protection/",
  },
  {
    id: 6,
    image: "/uploads/site/d2d5be-Epoxy-Gel-AB-720x720.webp",
    title: "Stone Epoxy Gel | Home Pride Epoxy Gel for Stone Repair",
    url: "/product/stone-care/epoxy-gel/",
  },
];

const crackingBenefits = [
  "Safe And Controlled Cracking",
  "No Vibration Or Noise",
  "Suitable For Indoor And Outdoor Use",
  "Reduces Labor And Risk",
  "Easy Application Process",
];

const crackingApplications = [
  "Marble Slab Removal",
  "Stone Demolition Work",
  "Granite And Concrete Cracking",
  "Renovation And Remodeling Projects",
  "Confined Construction Areas",
];

export default function SealerDensifierEpoxyGelPowderPolish() {
  return (
    <main className="sealer-densifier-epoxy-gel-powder-polish">

      {/* SECTION 1 - HERO */}
      <section
        className="sd-stone-care-hero"
        aria-labelledby="sd-stone-care-title"
      >
        <div className="sd-stone-care-hero-content">
          <h1 id="sd-stone-care-title">
            Marble Stone Cracking Chemical
          </h1>

          <div
            className="sd-stone-care-divider"
            aria-hidden="true"
          />

          <p>
            <strong>Marble Cracking Chemical</strong> Helps Crack
            Marble And Stone Safely For Demolition Work.
            It Works Without Blasting Or Heavy Vibration.
            This Chemical Ensures Controlled Stone Cracking
            With Minimal Damage To Surrounding Areas.
          </p>

          <p>It Supports Safe Construction Practices.</p>

          <h2>What Is Marble Cracking Chemical</h2>

          <p>
            Marble Cracking Chemical Is An Expansive Demolition
            Agent. It Creates Internal Pressure Inside Drilled
            Holes. This Pressure Causes Marble And Stone To
            Crack Naturally.
          </p>

          <p>It Eliminates The Need For Explosives.</p>
        </div>

        <div className="sd-stone-care-hero-image">
          <img
            src="/uploads/site/199b36-epoxysgrout.webp"
            alt="Home Pride crackfill product on a cracked marble surface"
           loading="lazy" decoding="async"/>
        </div>
      </section>

      {/* SECTION 2 - PRODUCT GRID */}
      <section
        className="sd-stone-care-products"
        aria-label="Home Pride stone care products"
      >
        {stoneCareProducts.map((product) => (
          <figure
            className="sd-stone-care-product"
            key={product.id}
          >
            <div className="sd-stone-care-product-image">
              <img
                src={product.image}
                alt={product.title}
                loading="lazy"
               decoding="async"/>

              <a
                className="sd-stone-care-read-more"
                href={product.url}
                aria-label={`Read more about ${product.title}`}
              >
                Read More
              </a>
            </div>

            <figcaption>{product.title}</figcaption>
          </figure>
        ))}
      </section>

      {/* SECTION 3 - BENEFITS & APPLICATIONS */}
      <section className="sd-stone-care-details">

        <div className="sd-stone-care-details-column">
          <h2>Benefits Of Stone Cracking Chemical</h2>

          <p>
            Using Stone Cracking Chemical Offers Several
            Advantages:
          </p>

          <ol>
            {crackingBenefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ol>

          <p>It Ensures Precise Results.</p>
        </div>

        <div className="sd-stone-care-details-column">
          <h2>Applications Of Marble Cracking Chemical</h2>

          <p>Stone Cracking Chemical Is Suitable For:</p>

          <ol>
            {crackingApplications.map((application) => (
              <li key={application}>{application}</li>
            ))}
          </ol>

          <p>It Supports Professional Demolition Needs.</p>
        </div>

      </section>
    </main>
  );
}
