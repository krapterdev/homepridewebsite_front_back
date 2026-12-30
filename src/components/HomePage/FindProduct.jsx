import React from "react";
import "./FindProduct.css";

const FindProduct = () => {
  return (
    <>
      {/* start find product section */}
      <section className="hp-find-product">
        <div className="hp-find-product-container">

          <header className="hp-find-product-header">
            <p className="hp-find-product-label">FIND PRODUCT</p>

            <h2 className="hp-find-product-title">
              Tile Adhesive Know Problem And Get Product
            </h2>

            <div className="hp-find-product-divider"></div>
          </header>

          <div className="hp-find-product-grid">

            {/* LEFT COLUMN */}
            <div className="hp-find-product-column">

              <div className="hp-problem-small-grid">

                {/* Stone Care */}
                <article className="hp-problem-card hp-problem-stone">
                  <img
                    src="/uploads/site/5c505e-Stone-Care-Problem-1-1.webp"
                    alt="Stone Care Problem"
                    loading="lazy"
                   decoding="async"/>

                  <div className="hp-problem-content">
                    <h3>Stone Care Problem:</h3>
                    <p>
                      Stones lose natural shine and get stained because of poor
                      cleaning and environmental exposure.
                    </p>
                  </div>
                </article>

                {/* Waterproofing */}
                <article className="hp-problem-card hp-problem-waterproofing">
                  <img
                    src="/uploads/site/0a0b06-Waterproofing-Problem-1-1.webp"
                    alt="Waterproofing Problem"
                    loading="lazy"
                   decoding="async"/>

                  <div className="hp-problem-content hp-problem-yellow">
                    <h3>Waterproofing Problem:</h3>
                    <p>
                      Water leakage from walls and roofs causes dampness, fungus,
                      and weakens building structure permanently.
                    </p>
                  </div>
                </article>

              </div>

              {/* Wall Care */}
              <article className="hp-problem-card hp-problem-wall">
                <img
                  src="/uploads/site/8f474b-Wall-Care-Problem-1.webp"
                  alt="Wall Care Problem"
                  loading="lazy"
                 decoding="async"/>

                <div className="hp-problem-content hp-problem-yellow">
                  <h3>Wall Care Problem:</h3>
                  <p>
                    Uneven, flaky wall surfaces reduce paint adhesion, resulting
                    in dull and patchy wall appearance.
                  </p>
                </div>
              </article>

            </div>

            {/* RIGHT COLUMN */}
            <div className="hp-find-product-column">

              {/* Tile Installation */}
              <article className="hp-problem-card hp-problem-installation">
                <img
                  src="/uploads/site/cf9f3f-Tile-Installation-Problem-1.webp"
                  alt="Tile Installation Problem"
                  loading="lazy"
                 decoding="async"/>

                <div className="hp-problem-content">
                  <h3>Tile Installation Problem:</h3>
                  <p>
                    Uneven tile levels and irregular gaps occur when tiles are
                    installed without using a notched trowel and tile spacers,
                    leading to poor bonding and an unprofessional finish.
                  </p>
                </div>
              </article>

              {/* Bottom Cards */}
              <div className="hp-problem-bottom-grid">

                {/* Tap Cleaner */}
                <article className="hp-problem-card hp-problem-tap">
                  <img
                    src="/uploads/site/060ef4-Tap-Cleaner-Problem-1.webp"
                    alt="Tap Cleaner Problem"
                    loading="lazy"
                   decoding="async"/>

                  <div className="hp-problem-content">
                    <h3>Tap Cleaner Problem:</h3>
                    <p>
                      Hard water leaves stubborn stains and limescale on taps,
                      making them look dull always.
                    </p>
                  </div>
                </article>

                {/* Tile Adhesive */}
                <article className="hp-problem-card hp-problem-adhesive">
                  <img
                    src="/uploads/site/2df514-Tile-Adhesive-Problem-1.webp"
                    alt="Tile Adhesive Problem"
                    loading="lazy"
                   decoding="async"/>

                  <div className="hp-problem-content hp-problem-yellow">
                    <h3>Tile Adhesive Problem:</h3>
                    <p>
                      Loose or hollow tiles appear because ordinary cement fails
                      to create strong, lasting bonding strength.
                    </p>
                  </div>
                </article>

              </div>

            </div>
          </div>

          <div className="hp-find-product-button-wrap">
            <a
              className="hp-find-product-button"
              href="/products/"
              aria-label="Explore all Home Pride products"
            >
              Know More
            </a>
          </div>

        </div>
      </section>
      {/* end find product section */}
    </>
  );
};

export default FindProduct;