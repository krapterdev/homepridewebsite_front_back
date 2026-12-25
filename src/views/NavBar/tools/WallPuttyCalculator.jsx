'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import './WallPuttyCalculator.css';

const RATES = {
  new: 0.0556,
  old: 0.0714,
};

const BAGS = [40, 20, 10, 1];

function calculateBagCombo(totalKg) {
  if (!totalKg || totalKg <= 0) return [];
  let remaining = Math.ceil(totalKg);
  const combo = [];

  for (let i = 0; i < BAGS.length; i += 1) {
    const bagSize = BAGS[i];
    if (remaining >= bagSize) {
      const count = Math.floor(remaining / bagSize);
      remaining %= bagSize;
      combo.push({ size: bagSize, count });
    }
  }
  if (remaining > 0) {
    const existingOne = combo.find((c) => c.size === 1);
    if (existingOne) {
      existingOne.count += remaining;
    } else {
      combo.push({ size: 1, count: remaining });
    }
  }
  return combo;
}

export default function WallPuttyCalculator({ toolProducts = {} }) {
  const [area, setArea] = useState('');
  const [coats, setCoats] = useState('2');
  const [surface, setSurface] = useState('new');

  const puttyProduct = toolProducts.putty_main || {
    name: 'Wall Putty | Home Pride Premium Wall Putty for Smooth Walls',
    image: 'https://bxpwnxnsbhzihjyswura.supabase.co/storage/v1/object/public/homepridebucket/productsimages/28798acf-Wall-Putty-2-scaled.webp',
    url: '/product/wall-care/wall-putty',
  };

  const calc = useMemo(() => {
    const numericArea = parseFloat(area);
    const numericCoats = parseInt(coats, 10);
    const rate = RATES[surface] ?? RATES.new;

    if (!numericArea || numericArea <= 0 || !numericCoats) {
      return null;
    }

    const totalKg = numericArea * numericCoats * rate;
    const bags = calculateBagCombo(totalKg);
    const totalBagCount = bags.reduce((acc, b) => acc + b.count, 0);

    return {
      totalKg,
      bags,
      totalBagCount,
      coveragePerKg: (1 / (rate * numericCoats)).toFixed(1),
    };
  }, [area, coats, surface]);

  return (
    <div className="hp-putty-page">
      <div className="hp-putty-wrapper">
        <div className="hp-putty-header">
          <span className="hp-putty-badge">{puttyProduct.name}</span>
          <h1>
            Home Pride <span style={{ color: '#dc2626' }}>Wall Putty</span>
          </h1>
          <p>Instant Quantity Calculator</p>
        </div>

        <div className="hp-putty-grid">
          <div className="hp-putty-card">
            <div className="hp-putty-field">
              <label htmlFor="hp-putty-area">Total Area (sq ft)</label>
              <input
                id="hp-putty-area"
                type="number"
                min="0"
                step="any"
                className="hp-putty-input"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="0"
              />
            </div>

            <div className="hp-putty-field">
              <label htmlFor="hp-putty-coats">Coats</label>
              <select
                id="hp-putty-coats"
                className="hp-putty-select"
                value={coats}
                onChange={(e) => setCoats(e.target.value)}
              >
                <option value="1">1 Coat</option>
                <option value="2">2 Coats (Recommended)</option>
                <option value="3">3 Coats</option>
              </select>
            </div>

            <div className="hp-putty-field" style={{ marginBottom: 0 }}>
              <label>Wall Condition</label>
              <div className="hp-putty-radio-group">
                <label className={`hp-putty-radio-card${surface === 'new' ? ' active' : ''}`}>
                  <input
                    type="radio"
                    name="surface"
                    value="new"
                    checked={surface === 'new'}
                    onChange={() => setSurface('new')}
                  />
                  <div>
                    <div className="hp-putty-radio-title">New / Fresh Plaster</div>
                    <div className="hp-putty-radio-sub">~18 sq ft/kg per coat</div>
                  </div>
                </label>

                <label className={`hp-putty-radio-card${surface === 'old' ? ' active' : ''}`}>
                  <input
                    type="radio"
                    name="surface"
                    value="old"
                    checked={surface === 'old'}
                    onChange={() => setSurface('old')}
                  />
                  <div>
                    <div className="hp-putty-radio-title">Old / Damaged / Repainting</div>
                    <div className="hp-putty-radio-sub">(+20% putty)</div>
                  </div>
                </label>
              </div>
            </div>
          </div>

          <div className="hp-putty-result-card">
            <div>
              <div className="hp-putty-result-top">
                <img
                  src={puttyProduct.image}
                  alt={puttyProduct.name}
                  className="hp-putty-bag-img"
                 loading="lazy" decoding="async"/>
                <div>
                  <div className="hp-putty-result-label">Your Requirement</div>
                  <div className="hp-putty-result-total">
                    {calc ? `${calc.totalKg.toFixed(2)} kg` : '0 kg'}
                  </div>
                  <div className="hp-putty-result-note">
                    {calc
                      ? `${calc.totalBagCount} Bags Required (~${calc.coveragePerKg} sq ft/kg)`
                      : '0 Bags Required'}
                  </div>
                </div>
              </div>

              <div className="hp-putty-packs-box">
                <div className="hp-putty-packs-title">Recommended pack combination:</div>
                <div className="hp-putty-packs-list">
                  {calc && calc.bags.length > 0 ? (
                    calc.bags.map((b) => (
                      <span key={b.size} className="hp-putty-pack-pill">
                        {b.count} × {b.size}kg
                      </span>
                    ))
                  ) : (
                    <span style={{ color: '#94a3b8', fontSize: '0.95rem' }}>
                      0 Bags
                    </span>
                  )}
                </div>
              </div>
            </div>

            <Link href={puttyProduct.url} className="hp-putty-cta">
              View Product Details →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
