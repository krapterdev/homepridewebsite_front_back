'use client';

import { useMemo, useState } from "react";
import "./AdhesiveCoverageCalculator.css";

// Cropped from the supplied design reference for a close visual match.
import image999 from "./assets/product-1.webp";
import image1001 from "./assets/product-2.webp";
import image1002 from "./assets/product-3.webp";
import image1011 from "./assets/product-4.webp";
import image1021 from "./assets/product-5.webp";
import image1031 from "./assets/product-6.webp";
import imageBlock from "./assets/product-7.webp";
import imagePU from "./assets/product-8.webp";

import bag999 from "./assets/bag-1.webp";
import bag1001 from "./assets/bag-2.webp";
import bag1002 from "./assets/bag-3.webp";
import bag1011 from "./assets/bag-4.webp";
import bag1021 from "./assets/bag-5.webp";
import bag1031 from "./assets/bag-6.webp";
import bagBlock from "./assets/bag-7.webp";
import bagPU from "./assets/bag-8.webp";

const BANNER = "/uploads/site/166d84-adhesive-coverage-calculator-2048x577.webp";
const NOTE_IMAGE = "/uploads/site/5f703c-home-1-1.webp";

// ===============================================================
// EDIT ONLY PRODUCTS BELOW TO MANAGE THIS CALCULATOR
// IMPORTANT: The mm-wise rates are ILLUSTRATIVE based on the old
// calculator's 3 mm values. They are NOT official product coverage.
// Replace every rate and pack-size entry with verified product data.
// Each rate = KG needed for exactly 1 square foot at that thickness.
// cardImage = image in product grid; bagImage = result box image.
// packSizes: [{ kg: 20, image: bag999 }, { kg: 40, image: ... }]
// All configured pack sizes display as clickable buttons (no dropdown).
// To add a product, add a new object and its imported/URL images.
// ===============================================================
export const PRODUCTS = [
  {
    id: "999",
    name: "Tile Adhesive 999", // Full name shown beneath the result
    label: "Tile Adhesive", // Card title
    code: "999", // Card product number (can be blank)
    packUnit: "Bag", // Change to "Pack" etc. for this product
    image: image999, // Change to an imported image or "/images/your-image.webp"
    bag: bag999, // Result image fallback
    url: "/product/tile-adhesive/home-pride-999-tile-adhesive/",
    kgPerSqFtByMm: { 3: 0.41, 4: 0.55, 5: 0.68, 6: 0.82, 8: 1.09, 10: 1.37, 12: 1.64 },
    packSizes: [
      { kg: 20, image: bag999 },
      // If 40 kg is sold too, add: { kg: 40, image: "/images/999-40kg.webp" },
    ],
  },
  {
    id: "1001",
    name: "Tile Adhesive 1001", // Full name shown beneath the result
    label: "Tile Adhesive", // Card title
    code: "1001", // Card product number (can be blank)
    packUnit: "Bag", // Change to "Pack" etc. for this product
    image: image1001, // Change to an imported image or "/images/your-image.webp"
    bag: bag1001, // Result image fallback
    url: "/product/tile-adhesive/home-pride-1001-tile-adhesive/",
    kgPerSqFtByMm: { 3: 0.41, 4: 0.55, 5: 0.68, 6: 0.82, 8: 1.09, 10: 1.37, 12: 1.64 },
    packSizes: [
      { kg: 20, image: bag1001 },
      // Example for testing a 40 kg option; verify availability before publishing:
      { kg: 40, image: bag1001 }, // Replace with actual 40 kg pack image
    ],
  },
  {
    id: "1002",
    name: "Tile Adhesive 1002", // Full name shown beneath the result
    label: "Tile Adhesive", // Card title
    code: "1002", // Card product number (can be blank)
    packUnit: "Bag", // Change to "Pack" etc. for this product
    image: image1002, // Change to an imported image or "/images/your-image.webp"
    bag: bag1002, // Result image fallback
    url: "/product/tile-adhesive/tile-adhesive-exterior-floor-wall/",
    kgPerSqFtByMm: { 3: 0.41, 4: 0.55, 5: 0.68, 6: 0.82, 8: 1.09, 10: 1.37, 12: 1.64 },
    packSizes: [
      { kg: 20, image: bag1002 },
    ],
  },
  {
    id: "1011",
    name: "Tile Adhesive 1011", // Full name shown beneath the result
    label: "Tile Adhesive", // Card title
    code: "1011", // Card product number (can be blank)
    packUnit: "Bag", // Change to "Pack" etc. for this product
    image: image1011, // Change to an imported image or "/images/your-image.webp"
    bag: bag1011, // Result image fallback
    url: "/product/tile-adhesive/home-pride-1011-glass-mosaic-tile-adhesive/",
    kgPerSqFtByMm: { 3: 0.41, 4: 0.55, 5: 0.68, 6: 0.82, 8: 1.09, 10: 1.37, 12: 1.64 },
    packSizes: [
      { kg: 20, image: bag1011 },
    ],
  },
  {
    id: "1021",
    name: "Tile Adhesive 1021", // Full name shown beneath the result
    label: "Tile Adhesive", // Card title
    code: "1021", // Card product number (can be blank)
    packUnit: "Bag", // Change to "Pack" etc. for this product
    image: image1021, // Change to an imported image or "/images/your-image.webp"
    bag: bag1021, // Result image fallback
    url: "/product/tile-adhesive/home-pride-1021-multipurpose-tile-adhesive/",
    kgPerSqFtByMm: { 3: 0.41, 4: 0.55, 5: 0.68, 6: 0.82, 8: 1.09, 10: 1.37, 12: 1.64 },
    packSizes: [
      { kg: 20, image: bag1021 },
    ],
  },
  {
    id: "1031",
    name: "Tile Adhesive 1031", // Full name shown beneath the result
    label: "Tile Adhesive", // Card title
    code: "1031", // Card product number (can be blank)
    packUnit: "Bag", // Change to "Pack" etc. for this product
    image: image1031, // Change to an imported image or "/images/your-image.webp"
    bag: bag1031, // Result image fallback
    url: "/product/tile-adhesive/home-pride-1031-super-platinum-tile-adhesive/",
    kgPerSqFtByMm: { 3: 0.41, 4: 0.55, 5: 0.68, 6: 0.82, 8: 1.09, 10: 1.37, 12: 1.64 },
    packSizes: [
      { kg: 20, image: bag1031 },
    ],
  },
  {
    id: "block",
    name: "Block Adhesive", // Full name shown beneath the result
    label: "Block Adhesive", // Card title
    code: "", // Card product number (can be blank)
    packUnit: "Bag", // Change to "Pack" etc. for this product
    image: imageBlock, // Change to an imported image or "/images/your-image.webp"
    bag: bagBlock, // Result image fallback
    url: "/product/tile-adhesive/home-pride-aac-block-adhesive/",
    kgPerSqFtByMm: { 3: 0.41, 4: 0.55, 5: 0.68, 6: 0.82, 8: 1.09, 10: 1.37, 12: 1.64 },
    packSizes: [], // Pack size unknown: set e.g. [{ kg: 10, image: bagBlock }]
  },
  {
    id: "pu",
    name: "PU Adhesive", // Full name shown beneath the result
    label: "PU Adhesive", // Card title
    code: "", // Card product number (can be blank)
    packUnit: "Pack", // Change to "Pack" etc. for this product
    image: imagePU, // Change to an imported image or "/images/your-image.webp"
    bag: bagPU, // Result image fallback
    url: "/product/tile-adhesive/pu-tile-adhesive-for-tile-marble-stone/",
    kgPerSqFtByMm: { 3: 0.50, 4: 0.67, 5: 0.83, 6: 1.00, 8: 1.33, 10: 1.67, 12: 2.00 },
    packSizes: [
      { kg: 8, image: bagPU },
    ],
  },
];

// Options are derived from the currently selected product's rate map.
// A thickness without a configured rate will never show a made-up result.

export default function AdhesiveCoverageCalculator({
  contactUrl = "/tile-adhesive-homepride-contact-us",
}) {

const [selectedId, setSelectedId] = useState("999");
const [area, setArea] = useState("1");
const [thickness, setThickness] = useState(3);
const [selectedPackKg, setSelectedPackKg] = useState(null);

const selected = PRODUCTS.find((p) => p.id === selectedId) ?? PRODUCTS[0];
const thicknessOptions = Object.keys(selected.kgPerSqFtByMm)
  .map(Number)
  .filter((mm) => Number.isFinite(mm) && Number(selected.kgPerSqFtByMm[mm]) > 0)
  .sort((a, b) => a - b);
const activeThickness = thicknessOptions.includes(thickness)
  ? thickness
  : thicknessOptions[0];

const packs = selected.packSizes ?? [];
const selectedPack = packs.find((pack) => Number(pack.kg) === selectedPackKg)
  ?? packs[0]
  ?? null;
const activeBagImage = selectedPack?.image || selected.bag || selected.image;

// Same planned purchase total for EVERY pack-size option.
// Eg. 20kg + 40kg packs -> common purchase step = 40kg.
// Required 4.51kg => planned 40kg: 2 x 20kg OR 1 x 40kg.
// Required 113.94kg => planned 120kg: 6 x 20kg OR 3 x 40kg.
// For any other pack combinations, the LCM is used so the
// purchased total stays identical for each available size.
const packStepKg = useMemo(() => {
  const sizes = packs
    .map((pack) => Number(pack.kg))
    .filter((kg) => Number.isFinite(kg) && kg > 0)
    .map((kg) => Math.round(kg * 1000)); // supports fractional kg sizes

  if (!sizes.length) return 0;
  const gcd = (a, b) => {
    while (b !== 0) [a, b] = [b, a % b];
    return a;
  };
  const lcm = (a, b) => (a / gcd(a, b)) * b;
  return sizes.reduce(lcm) / 1000;
}, [packs]);

const results = useMemo(() => {
  const sqFt = Number(area);
  const kgForOneSqFt = Number(selected.kgPerSqFtByMm[activeThickness]);
  if (!Number.isFinite(sqFt) || sqFt <= 0 ||
      !Number.isFinite(kgForOneSqFt) || kgForOneSqFt <= 0) {
    return { kg: 0, plannedKg: 0 };
  }

  const kg = sqFt * kgForOneSqFt;
  // Round ONCE to the minimum total divisible by every pack size.
  const plannedKg = packStepKg > 0
    ? Math.ceil((kg - 1e-9) / packStepKg) * packStepKg
    : 0;
  return { kg, plannedKg };
}, [area, selected, activeThickness, packStepKg]);

// Changing 20kg <-> 40kg changes only bag count and bag photo,
// NOT the planned quantity displayed as Total.
const packComparisons = packs.map((pack) => ({
  kg: Number(pack.kg),
  count: pack.kg > 0 && results.plannedKg > 0
    ? Math.round(results.plannedKg / Number(pack.kg))
    : 0,
}));
const activePackComparison = packComparisons.find((pack) => pack.kg === Number(selectedPack?.kg));
const amountLabel = results.kg.toFixed(2);
const formattedKg = (value) => Number(value.toFixed(3)).toLocaleString("en-IN");
const bagLabel = !(Number(area) > 0)
  ? "Enter a valid area"
  : !selectedPack
    ? "Pack size not configured"
    : `${activePackComparison?.count || 0} × ${formattedKg(Number(selectedPack.kg))}kg (Total: ${formattedKg(results.plannedKg)}kg)`;

const chooseProduct = (product) => {
  setSelectedId(product.id);
  const availableMm = Object.keys(product.kgPerSqFtByMm).map(Number).sort((a, b) => a - b);
  setThickness((prev) => availableMm.includes(prev) ? prev : (availableMm[0] ?? 3));
  setSelectedPackKg(product.packSizes?.[0]?.kg ?? null);
};
  return (
    <div className="hp-ac-page">
      <section className="hp-ac-banner" aria-label="Adhesive Coverage Calculator banner">
        <img src={BANNER} alt="HOME PRIDE adhesive coverage calculator"  loading="lazy" decoding="async"/>
      </section>

      <section className="hp-ac-tool" aria-labelledby="hp-ac-headline">
        <h1 id="hp-ac-headline" className="hp-ac-tool-heading">Accurate Adhesive Estimation Made Simple</h1>
        <div className="hp-ac-calculator-layout">
          <div className="hp-ac-products" role="group" aria-label="Choose adhesive type">
            {PRODUCTS.map((product) => (
              <button
                type="button"
                key={product.id}
                className={`hp-ac-product-card${selected.id === product.id ? " hp-ac-selected" : ""}${product.id === "pu" ? " hp-ac-pu-card" : ""}`}
                aria-pressed={selected.id === product.id}
                onClick={() => chooseProduct(product)}
              >
                <img src={typeof product.image === "string" ? product.image : product.image?.src || ""} alt={`${product.label} ${product.code}`.trim()} loading="lazy"  decoding="async"/>
                <span>
                  {product.label}
                  <br />
                  {product.code && ` ${product.code}`}
                </span>
              </button>
            ))}
          </div>

          <div className="hp-ac-result-card">
            <h3>Required Adhesive</h3>
            <div className="hp-ac-result-image">
              <img src={typeof activeBagImage === "string" ? activeBagImage : activeBagImage?.src || ""} alt={`${selected.name} ${selectedPack ? `${selectedPack.kg}kg package` : "package"}`}  loading="lazy" decoding="async"/>
            </div>
            <div className="hp-ac-result-quantity" aria-live="polite">
              <strong>{amountLabel}</strong><span>Kg</span>
            </div>
            <p className="hp-ac-bag-count" aria-live="polite">{bagLabel}</p>
            <p className="hp-ac-selected-name">{selected.name}</p>

            <div className="hp-ac-controls">
              <label className="hp-ac-area-control">
                <span className="hp-ac-sr-only">Area in square feet</span>
                <input
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  value={area}
                  onChange={(event) => setArea(event.target.value)}
                  aria-label="Total area in square feet"
                />
                <span className="hp-ac-area-unit">Sq.Ft</span>
              </label>

              <label className="hp-ac-sr-only" htmlFor="hp-ac-thickness">Adhesive thickness</label>
              {/* <select
                id="hp-ac-thickness"
                value={activeThickness ?? ""}
                onChange={(event) => setThickness(Number(event.target.value))}
              > */}
                {/* {thicknessOptions.map((mm) => <option key={mm} value={mm}>{mm} mm</option>)} */}
              {/* </select> */}

              {packs.length > 0 && (
                <div className="hp-ac-pack-control">
                  <span>Bag / Pack Size</span>
                  <div className="hp-ac-pack-comparison" aria-label="Choose bag or pack size">
                    {packComparisons.map((pack) => (
                      <button
                        key={pack.kg}
                        type="button"
                        className={`hp-ac-pack-choice${selectedPack?.kg === pack.kg ? " is-active" : ""}`}
                        onClick={() => setSelectedPackKg(pack.kg)}
                        aria-pressed={selectedPack?.kg === pack.kg}
                      >
                        {pack.kg}kg: <strong>{pack.count} {selected.packUnit || "Bag"}{pack.count !== 1 ? "s" : ""}</strong>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <p className="hp-ac-disclaimer">*Calculated Quantity Is An Estimate. On-Site Consumption May Vary.</p>
            <div className="hp-ac-result-actions">
              <a className="hp-ac-contact-btn" href={contactUrl}>Contact Us</a>
              <a className="hp-ac-view-btn" href={selected.url} target="_blank" rel="noreferrer">View Product</a>
            </div>
          </div>
        </div>
      </section>

      <section className="hp-ac-info" aria-label="Information about adhesive coverage calculator">
        <div className="hp-ac-info-column">
          <div className="hp-ac-copy-block">
            <h2>Adhesive Coverage Calculator</h2>
            <p>The <strong>Adhesive Coverage Calculator</strong> Helps You Estimate The Right Quantity Of Tile Adhesive For Your Project. It Reduces Material Waste And Improves Planning Accuracy. Contractors, Builders, And Homeowners Can Use This Tool With Confidence.</p>
            <p>This Calculator Gives Fast And Reliable Results. It Works For Floor And Wall Tile Installation.</p>
          </div>

          <div className="hp-ac-copy-block">
            <h2>Why Use An Adhesive Coverage Calculator</h2>
            <p>Tile Adhesive Quantity Depends On Tile Size And Surface Condition. Wrong Estimation Increases Cost And Delays Work. Our Adhesive Coverage Calculator Solves This Problem.</p>
            <p>It Helps You Plan Material Usage Before Starting The Job. You Save Time And Money.</p>
          </div>

          <div className="hp-ac-copy-block">
            <h2>Suitable Applications</h2>
            <p>The Calculator Works For:</p>
            <ol>
              <li>Ceramic Tiles</li>
              <li>Vitrified Tiles</li>
              <li>Marble And Granite Tiles</li>
              <li>Floor And Wall Applications</li>
            </ol>
            <p>It Supports Residential And Commercial Construction Projects.</p>
          </div>
        </div>

        <div className="hp-ac-info-column">
          <div className="hp-ac-copy-block">
            <h2>How The Calculator Works</h2>
            <p>Using The Calculator Is Simple. Enter The Required Details And Get Instant Results.</p>
            <ol>
              <li>Select An Adhesive Product</li>
              <li>Enter Total Area In Square Feet</li>
              <li>Choose Recommended Adhesive Thickness</li>
              <li>Get Estimated Tile Adhesive Quantity</li>
            </ol>
            <p>The Calculator Provides An Approximate Coverage Value. Actual Consumption May Vary Based On Site Conditions.</p>
          </div>

          <div className="hp-ac-copy-block">
            <h2>Benefits Of Accurate Adhesive Coverage Calculation</h2>
            <ol>
              <li>Prevents Overuse Of Tile Adhesive</li>
              <li>Reduces Material Wastage</li>
              <li>Improves Project Cost Control</li>
              <li>Supports Smooth Tile Installation</li>
              <li>Saves Time On Site</li>
            </ol>
            <p>This Tool Supports Professional Planning And Quality Results.</p>
          </div>
        </div>
      </section>

      <section className="hp-ac-important" aria-labelledby="hp-ac-note-heading">
        <div className="hp-ac-important-copy">
          <h2 id="hp-ac-note-heading">Important Note</h2>
          <p>This Calculator Provides An Estimated Value Only. Surface Evenness, Tile Type, And Application Method May Affect Actual Coverage. Always Follow Product Guidelines For Best Results.</p>
        </div>
        <img
          src={NOTE_IMAGE}
          alt="Tile adhesive being applied during tile installation"
          loading="lazy"
         decoding="async"/>
      </section>
    </div>
  );
}
