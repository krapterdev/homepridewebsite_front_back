'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import './GroutCalculator.css';

const GROUT_PRODUCTS = {
  epoxy2part: {
    slotKey: 'gc_epoxy2part',
    label: 'Home Pride Epoxy Grout Joint Filler – 2 Part',
    isEpoxy: true,
    sg: 1.6,
    defaultUrl: '/product/grouts/epoxy-grout-2-part',
  },
  epoxy3part: {
    slotKey: 'gc_epoxy3part',
    label: 'Home Pride Epoxy Grout Joint Filler – 3 Part',
    isEpoxy: true,
    sg: 1.65,
    defaultUrl: '/product/grouts/epoxy-grout-3-part',
  },
  cementSanded: {
    slotKey: 'gc_cementSanded',
    label: 'Tile Joint Grout – Home Pride Cementitious Grout (Sanded)',
    isEpoxy: false,
    sg: 1.0,
    defaultUrl: '/product/grouts/tile-joint-grout-home-pride-cementitious-grout-sanded',
  },
  cementUnsanded: {
    slotKey: 'gc_cementUnsanded',
    label: 'Tile Joint Grout – Home Pride Cementitious Grout (Unsanded)',
    isEpoxy: false,
    sg: 0.97,
    defaultUrl: '/product/grouts/epoxy-grout-joint-filler',
  },
  polymerModified: {
    slotKey: 'gc_polymerModified',
    label: 'Home Pride Polymer Modified Grout – Water Repellent & Flexible',
    isEpoxy: false,
    sg: 1.05,
    defaultUrl: '/product/grouts/polymer-modified-grout',
  },
};

export default function GroutCalculator({ toolProducts = {} }) {
  const [productKey, setProductKey] = useState('');
  const [tileLength, setTileLength] = useState('');
  const [tileWidth, setTileWidth] = useState('');
  const [areaTotal, setAreaTotal] = useState('');
  const [jointWidth, setJointWidth] = useState('');
  const [jointDepth, setJointDepth] = useState('');
  const [wastage, setWastage] = useState('');
  const [calculated, setCalculated] = useState(null);

  const selected = productKey ? GROUT_PRODUCTS[productKey] : null;
  const linkedProduct = selected ? toolProducts[selected.slotKey] || {} : null;

  const liveCalc = useMemo(() => {
    if (!selected) return null;
    const tileL = parseFloat(tileLength);
    const tileW = parseFloat(tileWidth);
    const area = parseFloat(areaTotal);
    const jw = parseFloat(jointWidth);
    const jd = parseFloat(jointDepth);
    const waste = wastage === '' ? 0 : parseFloat(wastage);

    if (
      !tileL ||
      !tileW ||
      !area ||
      !jw ||
      !jd ||
      tileL <= 0 ||
      tileW <= 0 ||
      area <= 0 ||
      jw <= 0 ||
      jd <= 0 ||
      Number.isNaN(waste) ||
      waste < 0
    ) {
      return null;
    }

    const kgM2 = selected.isEpoxy
      ? ((tileL + tileW) * jd * jw * selected.sg) / (tileL * tileW)
      : ((tileL + tileW) / (tileL * tileW)) * jw * jd * selected.sg * 1.8;

    const baseKg = area * kgM2;
    const totalKg = baseKg * (1 + waste / 100);

    return {
      area,
      kgM2,
      baseKg,
      totalKg,
      recommendedKg: Math.ceil(totalKg),
    };
  }, [tileLength, tileWidth, areaTotal, jointWidth, jointDepth, wastage, selected]);

  const handleCalculate = () => {
    setCalculated(liveCalc);
  };

  const handleReset = () => {
    setTileLength('');
    setTileWidth('');
    setAreaTotal('');
    setJointWidth('');
    setJointDepth('');
    setWastage('');
    setCalculated(null);
  };

  return (
    <div className="hp-grout-calc-page">
      <div className="hp-grout-calc-container">
        <div className="hp-grout-calc-hero">
          <h1>Grout Quantity Estimator</h1>
          <p>Precision tools by Home Pride Adhesive</p>
        </div>

        <div className="hp-grout-calc-body">
          <div className="hp-grout-calc-product-row">
            <label htmlFor="hp-grout-calc-select-product" className="hp-grout-calc-label">
              Select Product
            </label>
            <select
              id="hp-grout-calc-select-product"
              className="hp-grout-calc-select"
              value={productKey}
              onChange={(e) => {
                setProductKey(e.target.value);
                setCalculated(null);
              }}
            >
              <option value="">Choose grout type</option>
              {Object.entries(GROUT_PRODUCTS).map(([key, item]) => (
                <option key={key} value={key}>
                  {toolProducts[item.slotKey]?.name || item.label}
                </option>
              ))}
            </select>
            {!productKey && (
              <div style={{ marginTop: 10, padding: '10px 14px', borderRadius: 8, background: '#eff6ff', color: '#1d4ed8', fontWeight: 600, fontSize: '0.92rem' }}>
                Please select a product to begin.
              </div>
            )}
          </div>

          {productKey && (
            <>
              <div className="hp-grout-calc-grid">
                <div>
                  <label htmlFor="hp-gc-tile-length" className="hp-grout-calc-label">
                    Tile Length (mm)
                  </label>
                  <input
                    id="hp-gc-tile-length"
                    type="number"
                    min="0"
                    step="any"
                    placeholder="0"
                    className="hp-grout-calc-input"
                    value={tileLength}
                    onChange={(e) => setTileLength(e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="hp-gc-tile-width" className="hp-grout-calc-label">
                    Tile Width (mm)
                  </label>
                  <input
                    id="hp-gc-tile-width"
                    type="number"
                    min="0"
                    step="any"
                    placeholder="0"
                    className="hp-grout-calc-input"
                    value={tileWidth}
                    onChange={(e) => setTileWidth(e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="hp-gc-area-total" className="hp-grout-calc-label">
                    Total Area (m²)
                  </label>
                  <input
                    id="hp-gc-area-total"
                    type="number"
                    min="0"
                    step="any"
                    placeholder="0"
                    className="hp-grout-calc-input"
                    value={areaTotal}
                    onChange={(e) => setAreaTotal(e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="hp-gc-joint-width" className="hp-grout-calc-label">
                    Joint Width (mm)
                  </label>
                  <input
                    id="hp-gc-joint-width"
                    type="number"
                    min="0"
                    step="any"
                    placeholder="0"
                    className="hp-grout-calc-input"
                    value={jointWidth}
                    onChange={(e) => setJointWidth(e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="hp-gc-joint-depth" className="hp-grout-calc-label">
                    Joint Depth (mm)
                  </label>
                  <input
                    id="hp-gc-joint-depth"
                    type="number"
                    min="0"
                    step="any"
                    placeholder="0"
                    className="hp-grout-calc-input"
                    value={jointDepth}
                    onChange={(e) => setJointDepth(e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="hp-gc-wastage" className="hp-grout-calc-label">
                    Wastage Allowance (%)
                  </label>
                  <input
                    id="hp-gc-wastage"
                    type="number"
                    min="0"
                    step="any"
                    placeholder="0"
                    className="hp-grout-calc-input"
                    value={wastage}
                    onChange={(e) => setWastage(e.target.value)}
                  />
                </div>
              </div>

              <div className="hp-grout-calc-actions" style={{ marginBottom: 22 }}>
                <button
                  type="button"
                  className="hp-grout-calc-cta"
                  style={{ border: 'none', cursor: 'pointer' }}
                  onClick={handleCalculate}
                >
                  Calculate Quantity
                </button>
                <button type="button" className="hp-grout-calc-reset" onClick={handleReset}>
                  Reset
                </button>
              </div>

              <div className="hp-grout-calc-results">
                <div className="hp-grout-calc-stat">
                  <div className="hp-grout-calc-stat-label">Total Area</div>
                  <div className="hp-grout-calc-stat-value">
                    {calculated ? `${calculated.area.toFixed(2)} m²` : '0 m²'}
                  </div>
                </div>

                <div className="hp-grout-calc-stat">
                  <div className="hp-grout-calc-stat-label">Theoretical Grout</div>
                  <div className="hp-grout-calc-stat-value">
                    {calculated ? `${calculated.baseKg.toFixed(2)} kg` : '0.00 kg'}
                  </div>
                </div>

                <div className="hp-grout-calc-stat">
                  <div className="hp-grout-calc-stat-label">Including Wastage</div>
                  <div className="hp-grout-calc-stat-value">
                    {calculated ? `${calculated.totalKg.toFixed(2)} kg` : '0.00 kg'}
                  </div>
                </div>

                <div className="hp-grout-calc-stat">
                  <div className="hp-grout-calc-stat-label">Recommended Purchase</div>
                  <div className="hp-grout-calc-stat-value">
                    {calculated ? `${calculated.recommendedKg} kg` : '0 kg'}
                  </div>
                </div>
              </div>

              {linkedProduct && (
                <div className="hp-grout-calc-actions" style={{ marginTop: 22 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    {linkedProduct.image && (
                      <img
                        src={linkedProduct.image}
                        alt={linkedProduct.name || selected.label}
                        style={{ width: 52, height: 52, objectFit: 'contain', borderRadius: 8, background: '#f8fafc', padding: 4 }}
                       loading="lazy" decoding="async"/>
                    )}
                    <strong>{linkedProduct.name || selected.label}</strong>
                  </div>
                  <Link href={linkedProduct.url || selected.defaultUrl} className="hp-grout-calc-cta">
                    View Product →
                  </Link>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
