'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import './CalculateJointFillerCoverage.css';

const BASE_PRODUCTS = [
  {
    id: 'epoxy2',
    slotKey: 'jfc_epoxy2',
    shortLabel: 'Epoxy Grout',
    subLabel: '(2-Part)',
    defaultName: 'Home Pride Epoxy Grout Joint Filler – 2 Part',
    defaultImg: 'https://bxpwnxnsbhzihjyswura.supabase.co/storage/v1/object/public/homepridebucket/productsimages/553bec13-Epoxy-Joint-Grout-Part-2-Bucket-1.png',
    defaultUrl: '/product/grouts/epoxy-grout-2-part',
    rate: 1.6,
    packs: [1, 5, 10],
  },
  {
    id: 'epoxy3',
    slotKey: 'jfc_epoxy3',
    shortLabel: 'Epoxy Grout',
    subLabel: '(3-Part)',
    defaultName: 'Home Pride Epoxy Grout Joint Filler – 3 Part',
    defaultImg: 'https://green-walrus-509123.hostingersite.com/wp-content/uploads/2026/01/Epoxy-Joint-Grout-Part-3-Bucket-1.png',
    defaultUrl: '/product/grouts/epoxy-grout-3-part',
    rate: 1.65,
    packs: [1, 5, 10],
  },
  {
    id: 'sanded',
    slotKey: 'jfc_sanded',
    shortLabel: 'Sanded Grout',
    subLabel: '',
    defaultName: 'Tile Joint Grout – Home Pride Cementitious Grout (Sanded)',
    defaultImg: 'https://bxpwnxnsbhzihjyswura.supabase.co/storage/v1/object/public/homepridebucket/productsimages/29f62bb3-Cementitious-Grout-Unsanded-1.webp',
    defaultUrl: '/product/grouts/tile-joint-grout-home-pride-cementitious-grout-sanded',
    rate: 1.8,
    packs: [1, 10, 20],
  },
  {
    id: 'unsanded',
    slotKey: 'jfc_unsanded',
    shortLabel: 'Unsanded Grout',
    subLabel: '',
    defaultName: 'Tile Joint Grout – Home Pride Cementitious Grout (Unsanded)',
    defaultImg: 'https://bxpwnxnsbhzihjyswura.supabase.co/storage/v1/object/public/homepridebucket/productsimages/29f62bb3-Cementitious-Grout-Unsanded-1.webp',
    defaultUrl: '/product/grouts/epoxy-grout-joint-filler',
    rate: 1.75,
    packs: [1, 10, 20],
  },
];

function getSmartPacks(totalKg, availablePacks) {
  if (!totalKg || totalKg <= 0) return [];
  const sorted = [...availablePacks].sort((a, b) => b - a);
  let remaining = Math.ceil(totalKg);
  const breakdown = [];

  for (let i = 0; i < sorted.length; i += 1) {
    const size = sorted[i];
    if (remaining >= size) {
      const count = Math.floor(remaining / size);
      remaining %= size;
      breakdown.push({ size, count });
    }
  }
  if (remaining > 0) {
    const smallest = sorted[sorted.length - 1];
    const existing = breakdown.find((b) => b.size === smallest);
    if (existing) {
      existing.count += 1;
    } else {
      breakdown.push({ size: smallest, count: 1 });
    }
  }
  return breakdown;
}

export default function CalculateJointFillerCoverage({ toolProducts = {} }) {
  const [selectedKey, setSelectedKey] = useState('epoxy2');
  const [area, setArea] = useState('');
  const [width, setWidth] = useState('');
  const [length, setLength] = useState('');
  const [jwidth, setJwidth] = useState('');
  const [jdepth, setJdepth] = useState('');

  const products = useMemo(
    () =>
      BASE_PRODUCTS.map((p) => {
        const cfg = toolProducts[p.slotKey] || {};
        return {
          ...p,
          name: cfg.name || p.defaultName,
          image: cfg.image || p.defaultImg,
          url: cfg.url || p.defaultUrl,
        };
      }),
    [toolProducts]
  );

  const product = products.find((p) => p.id === selectedKey) || products[0];

  const calculation = useMemo(() => {
    const a = parseFloat(area);
    const w = parseFloat(width);
    const l = parseFloat(length);
    const jw = parseFloat(jwidth);
    const jd = parseFloat(jdepth);

    if (!a || !w || !l || !jw || !jd || a <= 0 || w <= 0 || l <= 0 || jw <= 0 || jd <= 0) {
      return null;
    }

    const m2 = a * 0.092903;
    const vol = m2 * ((2 * (w + l)) / (w * l)) * (jw / 1000) * (jd / 1000);
    const kg = vol * 1800 * (product.rate / 1.8);
    const packs = getSmartPacks(kg, product.packs);

    return { kg, packs };
  }, [area, width, length, jwidth, jdepth, product]);

  return (
    <div className="hp-jfc-wrap">
      <div className="container">
        <div className="hero">
          <h1>Get Exact Grout Quantity</h1>
          <div className="highlight">+ Best Dealer Price Instantly</div>
          <div className="trust-line">Used by 50,000+ contractors across India</div>
          <div className="badge">FREE Calculation • 100% Accurate • Instant Results</div>
        </div>

        <div className="wrapper">
          <div className="input-box">
            <h2>Select Grout Type</h2>
            <div className="grout-grid">
              {products.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`grout-card${selectedKey === item.id ? ' active' : ''}`}
                  onClick={() => setSelectedKey(item.id)}
                >
                  <img src={item.image} alt={item.name}  loading="lazy" decoding="async"/>
                  <p>
                    {item.shortLabel}
                    {item.subLabel && (
                      <>
                        <br />
                        <small>{item.subLabel}</small>
                      </>
                    )}
                  </p>
                </button>
              ))}
            </div>

            <h2>Project Details</h2>
            <div className="inputs-row">
              <input
                type="number"
                min="0"
                step="any"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="Total Area (sq.ft)"
              />
              <input
                type="number"
                min="0"
                step="any"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                placeholder="Tile Width (mm)"
              />
              <input
                type="number"
                min="0"
                step="any"
                value={length}
                onChange={(e) => setLength(e.target.value)}
                placeholder="Tile Length (mm)"
              />
              <input
                type="number"
                min="0"
                step="any"
                value={jwidth}
                onChange={(e) => setJwidth(e.target.value)}
                placeholder="Joint Width (mm)"
              />
              <input
                type="number"
                min="0"
                step="any"
                value={jdepth}
                onChange={(e) => setJdepth(e.target.value)}
                placeholder="Joint Depth (mm)"
              />
            </div>
          </div>

          <div className="result-box">
            <h2>Required Grout</h2>
            {calculation ? (
              <div className="result-card show">
                <img src={product.image} alt={product.name}  loading="lazy" decoding="async"/>
                <h3>{product.name}</h3>
                <div className="kg-amount">{calculation.kg.toFixed(2)} kg</div>
                <div className="bags">
                  Smart Pack:{' '}
                  {calculation.packs.map((p) => `${p.count} × ${p.size}kg`).join(' + ')}
                </div>
              </div>
            ) : (
              <div className="empty-state">
                <div className="loader" />
                <p>Please fill all fields to calculate (0.00 kg)</p>
              </div>
            )}

            <div className="btn-group">
              <Link href={product.url} className="btn btn-primary">
                View Product
              </Link>
              <Link href="/tile-adhesive-homepride-contact-us" className="btn btn-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
