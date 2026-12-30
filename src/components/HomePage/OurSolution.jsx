
import React from "react";
import Link from "next/link";
import "./OurSolution.css";

const cleaning = "/products/cleaning.webp";
const wallcare = "/products/wallcare.webp";
const waterproofing = "/products/waterproofing.webp";
const tileandstone = "/products/tileandstone.webp";
const stonecare = "/products/stonecare.webp";
const grout = "/products/grout.webp";

const SOLUTION_PNG_MAP = new Set([
  "/products/cleaning.png",
  "/products/wallcare.png",
  "/products/waterproofing.png",
  "/products/tileandstone.png",
  "/products/stonecare.png",
  "/products/grout.png",
]);

const imgSrc = (img) => {
  const url = typeof img === "string" ? img : img?.src || "";
  return SOLUTION_PNG_MAP.has(url) ? url.replace(/\.png$/, ".webp") : url;
};

// const defaultProducts = [
//   {
//     title: "CLEANER",
//     image: cleaning,
//     alt: "Bathroom cleaning and tile care",
//     description: "Protectssssssss tiles and stones, keeping surfaces clean and shiny.",
//     href: "/tiling-tap-cleaners-epoxy-remover",
//   },
//   {
//     title: "WALL CARE",
//     image: wallcare,
//     alt: "Wall care and smooth wall finishing",
//     description: "Protects and beautifies walls with smooth lasting finish.",
//     href: "/wall-putty-plaster-pop",
//   },
//   {
//     title: "WATER PROOFING",
//     image: waterproofing,
//     alt: "Construction and waterproofing work",
//     description: "Protects surfaces from water damage with lasting waterproof strength.",
//     href: "/waterproofing-chemical",
//   },
//   {
//     title: "TILE & STONE ADHESIVE",
//     image: tileandstone,
//     alt: "Tile and stone installation",
//     description: "Strong bonding for tiles and stones, ensuring lasting durability.",
//     href: "/tile-adhesive",
//   },
//   {
//     title: "STONE CARE",
//     image: stonecare,
//     alt: "Stone care and polished interior surfaces",
//     description: "Enhances shine and protects marble and stone surfaces.",
//     href: "/sealer-densifier-epoxy-gel-powder-polish",
//   },
//   {
//     title: "GROUT",
//     image: grout,
//     alt: "Professional construction finishing work",
//     description: "Fills tile and stone joints with durable, smooth finish.",
//     href: "/tile-epoxy-grout",
//   },
// ];

const OurSolution = ({ solutions }) => {
  const products = Array.isArray(solutions) && solutions.length > 0 ? solutions : [];
  return (
    <section className="hp-solution-section">

      {/* LEFT CONTENT */}
      <div className="hp-solution-content">

        <div className="hp-eyebrowwwww">
          <p className="hp-top-heading-eyebrow--red">YOUR PROBLEM, OUR SOLUTION</p>
        </div>

        <h2>
          Strong Tile Adhesive for Long-Lasting Results
        </h2>

        <div className="hp-dotted-line"></div>

        <div className="hp-description">

          <p>
            Loose Tiles And Cracks Usually Happen Because
            Bonding Is Weak. Therefore, Choosing The Right
            Tile Adhesive Becomes Essential From The Beginning.
            At Home Pride, You Get A Durable Tile Adhesive
            Solution Designed For Strong Grip And Easy Work.
          </p>

          <p>
            Unlike Traditional Mortar, Our Tile Adhesive
            Chemical Provides Better Flexibility. As A Result,
            Tiles Stay Firmly Fixed On Both Walls And Floors.
            In Addition, The Smooth Texture Makes Application
            Faster And Cleaner.
          </p>

          <p>
            For Residential Projects, Performance Matters.
            For Commercial Spaces, Durability Matters Even
            More. Because Of This, Selecting The Best Tile
            Adhesive Protects Your Investment For Years.
          </p>

        </div>
      </div>

      {/* RIGHT CONTENT: PRODUCT CARDS */}
      <div
        className="hp-solution-grid"
        aria-label="Home Pride product solutions"
      >

        {products.map((product, index) => (
          <Link
            prefetch={false}
            href={product.href || "/"}
            className="hp-solution-card"
            key={product.id || product.title}
          >

            <img
              src={imgSrc(product.image)}
              alt={product.alt || product.title}
              width="400"
              height="300"
              loading="lazy"
              decoding="async"
            />

            <div className="hp-card-body">

              {/* <h4 style={{ textDecoration: "underline", fontSize: "20px" }}>
                {product.title}
              </h4> */}
              <h3
                style={{
                  textDecoration: "underline",
                  fontSize: "22px !important",
                  padding: "0",
                  margin: "0",
                  fontWeight: "bold",
                }}
              >
                {product.title}
              </h3>
              <div className="hp-card-description" dangerouslySetInnerHTML={{ __html: product.description || '' }} />

            </div>

          </Link>
        ))}
      </div>
      <Link
        className="hp-learn-more"
        href="/tile-adhesive-homepride-about"
        aria-label="Know more about Home Pride tile adhesive solutions"
        rel="noopener noreferrer"
      >
        Know More
      </Link>
    </section>
  );
};

export default OurSolution;
