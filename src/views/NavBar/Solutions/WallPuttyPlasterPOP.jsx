
import React from "react";
import "./WallPuttyPlasterPOP.css";

const wallCareProducts = [
  {
    id: 1,
    image: "/uploads/site/f7d20f-POP-1-720x720.webp",
    title: "Gypsum Plaster | Home Pride Gold Gypsum Plaster Elite 90",
    url: "/product/wall-care/plaster-of-paris-pop-interior-exterior-wall/",
  },
  {
    id: 2,
    image: "/uploads/site/d8a9af-POP-Silver-720x720.webp",
    title: "Plaster of Paris POP | Home Pride Gypsum Plaster Elite 30 Silver",
    url: "/product/wall-care/plaster-of-paris/",
  },
  {
    id: 3,
    image: "/uploads/site/7a6dca-One-Coat-Plaster-720x720.webp",
    title: "Wall Plaster | Home Pride One Coat Plaster for Smooth Walls",
    url: "/product/wall-care/one-coat-plaster-gypsum/",
  },
  {
    id: 4,
    image: "/uploads/site/9063ac-Wall-Plaster-720x720.webp",
    title: "Wall Plaster | Home Pride Ready to Use Wall Plaster",
    url: "/product/wall-care/wall-plaster/",
  },
  {
    id: 5,
    image: "/uploads/site/7f8443-Wall-Putty-2-720x720.webp",
    title: "Wall Putty | Home Pride Premium Wall Putty for Smooth Walls",
    url: "/product/wall-care/wall-putty/",
  },
];

const wallBenefits = [
  "Improves Wall Strength",
  "Enhances Surface Smoothness",
  "Increases Durability",
  "Reduces Maintenance Needs",
  "Supports Better Paint Adhesion",
];

const wallApplications = [
  "Interior And Exterior Walls",
  "Residential Buildings",
  "Commercial Spaces",
  "Renovation Projects",
  "New Construction Work",
];

export default function WallPuttyPlasterPOP() {
  return (
    <main className="wall-putty-plaster-pop">

      {/* SECTION 1 — HERO */}
      <section
        className="wall-putty-plaster-pop-hero"
        aria-labelledby="wall-putty-plaster-pop-title"
      >
        <div className="wall-putty-plaster-pop-hero-content">
          <h1 id="wall-putty-plaster-pop-title">
            Wall Care Products
          </h1>

          <div
            className="wall-putty-plaster-pop-divider"
            aria-hidden="true"
          />

          <p>
            <strong>Wall Care Products</strong> Protect And Enhance
            Wall Surfaces. They Improve Strength, Finish, And
            Durability. These Products Support Long-Lasting And
            Smooth Walls In Residential And Commercial Buildings.
          </p>

          <p>They Help Maintain Wall Quality.</p>

          <h2>What Are Wall Products</h2>

          <p>
            Wall Products Include Surface Preparation And Finishing
            Solutions. They Strengthen Walls And Improve Appearance.
            These Products Prepare Walls For Painting And Tiling.
          </p>

          <p>They Ensure Better Performance.</p>
        </div>

        <div className="wall-putty-plaster-pop-hero-image">
          <img
            src="/uploads/site/41e113-epoxysgrsoudt.webp"
            alt="Home Pride wall care products"
           loading="lazy" decoding="async"/>
        </div>
      </section>

      {/* SECTION 2 — PRODUCTS */}
      <section
        className="wall-putty-plaster-pop-products"
        aria-label="Home Pride wall care products"
      >
        {wallCareProducts.map((product) => (
          <figure
            className="wall-putty-plaster-pop-product"
            key={product.id}
          >
            <div className="wall-putty-plaster-pop-product-image">
              <img
                src={product.image}
                alt={product.title}
                loading="lazy"
               decoding="async"/>

              <a
                className="wall-putty-plaster-pop-read-more"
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

      {/* SECTION 3 — BENEFITS & APPLICATIONS */}
      <section className="wall-putty-plaster-pop-details">

        <div className="wall-putty-plaster-pop-details-column">
          <h2>Benefits Of Care Products</h2>

          <p>Using Wall Products Offers Several Advantages:</p>

          <ol>
            {wallBenefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ol>

          <p>They Deliver Reliable Results.</p>
        </div>

        <div className="wall-putty-plaster-pop-details-column">
          <h2>Applications Of Wall Products</h2>

          <p>Wall Products Are Suitable For:</p>

          <ol>
            {wallApplications.map((application) => (
              <li key={application}>{application}</li>
            ))}
          </ol>

          <p>They Suit Multiple Wall Types.</p>
        </div>

      </section>
    </main>
  );
}
