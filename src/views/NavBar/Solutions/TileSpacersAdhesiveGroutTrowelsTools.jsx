
import React from "react";
import "./TileSpacersAdhesiveGroutTrowelsTools.css";

const tileToolsProducts = [
  {
    id: 1,
    image: "/uploads/site/0ca624-Spacer-1-720x720.webp",
    title: "Home Pride Spacer – Heavy Duty Plastic Tile Joint Accessory",
    url: "/product/tiling-tools/tile-spacer/",
  },
  {
    id: 2,
    image: "/uploads/site/42a07f-Trowel-720x720.webp",
    title: "Notched Trowel – Trowel for Adhesive and Grout (Home Pride)",
    url: "/product/tiling-tools/notch-trowel/",
  },
  {
    id: 3,
    image: "/uploads/site/1fbe26-Trowel-1-720x720.webp",
    title: "Trowel Adhesive and Grout – Home pride",
    url: "/product/tiling-tools/tile-grout-trowel-tool/",
  },
];

const trowelBenefits = [
  "Even Adhesive Distribution",
  "Strong Tile Bonding",
  "Reduced Adhesive Wastage",
  "Better Tile Alignment",
  "Long-Lasting Tile Installation",
];

const trowelApplications = [
  "Floor Tile Installation",
  "Wall Tile Fixing",
  "Ceramic And Vitrified Tiles",
  "Marble And Granite Tiles",
  "Residential And Commercial Projects",
];

export default function TileSpacersAdhesiveGroutTrowelsTools() {
  return (
    <main className="tile-spacers-adhesive-grout-trowels-tools">

      {/* SECTION 1 — INTRO / HERO */}
      <section
        className="tsagt-hero"
        aria-labelledby="tsagt-heading"
      >
        <div className="tsagt-hero-content">
          <h1 id="tsagt-heading">Trowel Notch</h1>

          <div className="tsagt-divider" aria-hidden="true" />

          <p>
            <strong>Trowel Notch</strong> Helps Spread Tile
            Adhesive Evenly On Surfaces. It Plays An Important
            Role In Proper Tile Installation. The Right Notch
            Size Ensures Strong Bonding And Uniform Adhesive
            Coverage.
          </p>

          <p>It Improves Tile Fixing Quality.</p>

          <h2>What Is A Trowel</h2>

          <p>
            A Trowel Is The Notched Edge Of A Tile Adhesive
            Trowel. It Controls The Amount Of Adhesive Applied
            To The Surface. Different Notch Sizes Suit Different
            Tile Sizes And Applications.
          </p>

          <p>Correct Selection Ensures Proper Adhesion.</p>
        </div>

        <div className="tsagt-hero-image">
          <img
            src="/uploads/site/04dbc8-peroducrd-fgh.webp"
            alt="Tile installation using notched trowels and grout tools"
           loading="lazy" decoding="async"/>
        </div>
      </section>

      {/* SECTION 2 — PRODUCTS */}
      <section
        className="tsagt-products"
        aria-label="Home Pride tiling tools"
      >
        {tileToolsProducts.map((product) => (
          <figure className="tsagt-product" key={product.id}>

            <div className="tsagt-product-image">
              <img
                src={product.image}
                alt={product.title}
                loading="lazy"
               decoding="async"/>

              <a
                className="tsagt-read-more"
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

      {/* SECTION 3 — BENEFITS / APPLICATIONS */}
      <section className="tsagt-details">

        <div className="tsagt-details-column">
          <h2>Importance of Trowel in Tile Installation</h2>

          <p>Using The Correct Trowel Offers Several Benefits:</p>

          <ol>
            {trowelBenefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ol>

          <p>It Improves Overall Installation Performance.</p>
        </div>

        <div className="tsagt-details-column">
          <h2>Applications of Trowel</h2>

          <p>Trowel Notch Is Used For:</p>

          <ol>
            {trowelApplications.map((application) => (
              <li key={application}>{application}</li>
            ))}
          </ol>

          <p>It Supports Professional Results.</p>
        </div>

      </section>
    </main>
  );
}
