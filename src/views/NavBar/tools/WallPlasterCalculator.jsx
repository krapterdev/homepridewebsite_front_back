'use client';

import { useState, useRef, useEffect } from 'react';
import './WallPlasterCalculator.css';

const C_DENSITY = 1440;
const BAG_KG = 50;
const DRY_F = 1.33;
const WASTE = 1.1;

function toMeters(value, unit) {
  const num = parseFloat(value);
  if (!num || num <= 0) return 0;
  if (unit === 'ft') return num * 0.3048;
  if (unit === 'in') return num * 0.0254;
  return num;
}

function computePlaster({ length, lenUnit, height, hgtUnit, thickness, ratio }) {
  const lM = toMeters(length, lenUnit);
  const hM = toMeters(height, hgtUnit);
  const tMm = parseFloat(thickness);
  if (!lM || !hM || !tMm || tMm <= 0) return null;

  const areaM2 = lM * hM;
  const wetVol = areaM2 * (tMm / 1000);
  const dryVol = wetVol * DRY_F * WASTE;

  const [, sandPartStr] = ratio.split(':');
  const sandPart = parseInt(sandPartStr, 10) || 5;
  const totalParts = 1 + sandPart;

  const cementVol = (dryVol * 1) / totalParts;
  const cementKg = cementVol * C_DENSITY;
  const cementBags = Math.ceil(cementKg / BAG_KG);

  const sandVolM3 = (dryVol * sandPart) / totalParts;
  const sandCft = sandVolM3 * 35.3147;

  return {
    areaM2,
    dryVol,
    cementKg,
    cementBags,
    sandVolM3,
    sandCft,
  };
}

export default function WallPlasterCalculator() {
  const [length, setLength] = useState('');
  const [lenUnit, setLenUnit] = useState('m');
  const [height, setHeight] = useState('');
  const [hgtUnit, setHgtUnit] = useState('m');
  const [thickness, setThickness] = useState('');
  const [ratio, setRatio] = useState('1:5');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCalculate = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setLoading(true);
    timerRef.current = setTimeout(() => {
      const computed = computePlaster({
        length,
        lenUnit,
        height,
        hgtUnit,
        thickness,
        ratio,
      });
      setResult(computed);
      setLoading(false);
    }, 800);
  };

  const handleReset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setLength('');
    setLenUnit('m');
    setHeight('');
    setHgtUnit('m');
    setThickness('');
    setRatio('1:5');
    setResult(null);
    setLoading(false);
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="hp-plaster-page">
      <div className="hp-plaster-card">
        <div className="hp-plaster-header">
          <h1>Home Pride — Wall Plaster Calculator</h1>
          <p>
            Calculate exact cement bags and sand volume required for wall plastering with
            dry-volume factor (1.33) and 10% site wastage.
          </p>
        </div>

        <div className="hp-plaster-body">
          <div className="hp-plaster-grid">
            <div className="hp-plaster-field">
              <label htmlFor="hp-plaster-length">Wall Length</label>
              <div className="hp-plaster-input-group">
                <input
                  id="hp-plaster-length"
                  type="number"
                  min="0"
                  step="any"
                  placeholder="0"
                  className="hp-plaster-input"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                />
                <select
                  aria-label="Length unit"
                  className="hp-plaster-unit-select"
                  value={lenUnit}
                  onChange={(e) => setLenUnit(e.target.value)}
                >
                  <option value="m">meters</option>
                  <option value="ft">feet</option>
                  <option value="in">inches</option>
                </select>
              </div>
            </div>

            <div className="hp-plaster-field">
              <label htmlFor="hp-plaster-height">Wall Height</label>
              <div className="hp-plaster-input-group">
                <input
                  id="hp-plaster-height"
                  type="number"
                  min="0"
                  step="any"
                  placeholder="0"
                  className="hp-plaster-input"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                />
                <select
                  aria-label="Height unit"
                  className="hp-plaster-unit-select"
                  value={hgtUnit}
                  onChange={(e) => setHgtUnit(e.target.value)}
                >
                  <option value="m">meters</option>
                  <option value="ft">feet</option>
                  <option value="in">inches</option>
                </select>
              </div>
            </div>

            <div className="hp-plaster-field">
              <label htmlFor="hp-plaster-thickness">Plaster Thickness (mm)</label>
              <input
                id="hp-plaster-thickness"
                type="number"
                min="0"
                step="any"
                placeholder="0"
                className="hp-plaster-input"
                value={thickness}
                onChange={(e) => setThickness(e.target.value)}
              />
            </div>

            <div className="hp-plaster-field">
              <label htmlFor="hp-plaster-ratio">Cement : Sand Ratio</label>
              <select
                id="hp-plaster-ratio"
                className="hp-plaster-select"
                value={ratio}
                onChange={(e) => setRatio(e.target.value)}
              >
                <option value="1:4">1 : 4</option>
                <option value="1:5">1 : 5</option>
                <option value="1:6">1 : 6</option>
              </select>
            </div>
          </div>

          <div className="hp-plaster-actions">
            <button type="button" className="hp-plaster-btn-calc" onClick={handleCalculate}>
              CALCULATE NOW
            </button>
            <button
              type="button"
              onClick={handleReset}
              style={{
                background: '#e2e8f0',
                color: '#1e293b',
                border: 'none',
                padding: '14px 22px',
                borderRadius: 10,
                fontSize: '0.95rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              RESET
            </button>
            <button type="button" className="hp-plaster-btn-print" onClick={handlePrint}>
              PRINT RESULT
            </button>
          </div>

          {loading ? (
            <div className="hp-plaster-spinner-overlay">
              <div className="hp-plaster-spinner" />
              <span>Calculating cement &amp; sand quantities...</span>
            </div>
          ) : (
            <div className="hp-plaster-results">
              <div className="hp-plaster-stat">
                <div className="hp-plaster-stat-label">Plaster Area</div>
                <div className="hp-plaster-stat-value">
                  {result ? `${result.areaM2.toFixed(2)} m²` : '0 m²'}
                </div>
                <div className="hp-plaster-stat-sub">
                  {result ? `${(result.areaM2 * 10.7639).toFixed(1)} sq. ft.` : '0 sq. ft.'}
                </div>
              </div>

              <div className="hp-plaster-stat">
                <div className="hp-plaster-stat-label">Cement Required</div>
                <div className="hp-plaster-stat-value">
                  {result ? `${result.cementBags} Bags` : '0 Bags'}
                </div>
                <div className="hp-plaster-stat-sub">
                  {result ? `${result.cementKg.toFixed(1)} kg (50 kg/bag)` : '0 kg'}
                </div>
              </div>

              <div className="hp-plaster-stat">
                <div className="hp-plaster-stat-label">Sand Required</div>
                <div className="hp-plaster-stat-value">
                  {result ? `${result.sandCft.toFixed(1)} CFT` : '0 CFT'}
                </div>
                <div className="hp-plaster-stat-sub">
                  {result ? `${result.sandVolM3.toFixed(3)} m³` : '0 m³'}
                </div>
              </div>

              <div className="hp-plaster-stat">
                <div className="hp-plaster-stat-label">Dry Mortar Volume</div>
                <div className="hp-plaster-stat-value">
                  {result ? `${result.dryVol.toFixed(3)} m³` : '0 m³'}
                </div>
                <div className="hp-plaster-stat-sub">Includes 1.33 dry factor &amp; 10% waste</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
