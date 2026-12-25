'use client';

import { useState } from 'react';
import Link from 'next/link';
import './TileAdhesiveRecommender.css';

const DEFAULT_PRODUCTS = {
  '999': {
    name: 'Home Pride 999 Tile Adhesive',
    grade: 'Basic',
    image: 'https://bxpwnxnsbhzihjyswura.supabase.co/storage/v1/object/public/homepridebucket/productsimages/24573719-999.jpg',
    color: 'Grey & White',
    url: '/product/tile-adhesive/home-pride-999-tile-adhesive',
  },
  '1001': {
    name: 'Home Pride 1001 Tile Adhesive',
    grade: 'Standard',
    image: 'https://bxpwnxnsbhzihjyswura.supabase.co/storage/v1/object/public/homepridebucket/productsimages/111d4839-home-pride-1001-vitrified-tile-fixing-adhesive.webp',
    color: 'Grey & White',
    url: '/product/tile-adhesive/home-pride-1001-tile-adhesive',
  },
  '1002': {
    name: 'Home Pride 1002: Tile Adhesive Highly Flexible Exterior Wall & Floor',
    grade: 'Premium',
    image: 'https://bxpwnxnsbhzihjyswura.supabase.co/storage/v1/object/public/homepridebucket/productsimages/0fe61fc9-1002-scaled.webp',
    color: 'Grey & White',
    url: '/product/tile-adhesive/tile-adhesive-exterior-floor-wall',
  },
  '1011': {
    name: 'Home Pride 1011 Glass Mosaic Tile Adhesive / Multipurpose',
    grade: 'Premium+',
    image: 'https://bxpwnxnsbhzihjyswura.supabase.co/storage/v1/object/public/homepridebucket/productsimages/fff29659-1011-scaled.webp',
    color: 'White',
    url: '/product/tile-adhesive/home-pride-1011-glass-mosaic-tile-adhesive',
  },
  '1021': {
    name: 'Home Pride 1021 Multipurpose Tile Adhesive',
    grade: 'High Performance',
    image: 'https://bxpwnxnsbhzihjyswura.supabase.co/storage/v1/object/public/homepridebucket/productsimages/ae1516da-1021-scaled.webp',
    color: 'Grey & White',
    url: '/product/tile-adhesive/home-pride-1021-multipurpose-tile-adhesive',
  },
  '1031': {
    name: 'Home Pride 1031 Super Platinum Tile Adhesive / Stone Adhesive',
    grade: 'Super Premium',
    image: 'https://bxpwnxnsbhzihjyswura.supabase.co/storage/v1/object/public/homepridebucket/productsimages/ad73c128-1031-scaled.webp',
    color: 'Grey & White',
    url: '/product/tile-adhesive/home-pride-1031-super-platinum-tile-adhesive',
  },
  PU: {
    name: 'PU Adhesive | Home Pride All Rounder PU Adhesive for Tiles',
    grade: 'Ultimate',
    image: 'https://bxpwnxnsbhzihjyswura.supabase.co/storage/v1/object/public/homepridebucket/productsimages/d53afa1e-All-Rounder-PU-Base-Adhesive-scaled.webp',
    color: 'Two Component',
    url: '/product/tile-adhesive/pu-tile-adhesive-for-tile-marble-stone',
  },
};

const STEPS_META = [
  { key: 'area', en: 'Select Room', hi: 'कमरा चुनें' },
  { key: 'application', en: 'Floor / Wall', hi: 'फर्श / दीवार' },
  { key: 'tile_type', en: 'Tile Type', hi: 'टाइल का प्रकार' },
  { key: 'substrate', en: 'Substrate', hi: 'सतह का प्रकार' },
  { key: 'tile_size', en: 'Tile Size', hi: 'टाइल का आकार' },
];

const AREA_OPTIONS = [
  {
    id: 'internal',
    img: '/uploads/site/5f15c9-room.webp',
    en: 'Internal Area',
    hi: 'आंतरिक क्षेत्र',
    descEn: 'Living Room, Bedroom, Kitchen, Bathroom',
    descHi: 'लिविंग रूम, बेडरूम, किचन, बाथरूम',
  },
  {
    id: 'external',
    img: '/uploads/site/1c0b2c-house.webp',
    en: 'External Area',
    hi: 'बाहरी क्षेत्र',
    descEn: 'Terrace, Balcony, Porch',
    descHi: 'टेरेस, बालकनी, बरामदा',
  },
  {
    id: 'swimming_pool',
    img: '/uploads/site/04d53c-swimming-pool.webp',
    en: 'Swimming Pool',
    hi: 'स्विमिंग पूल',
    descEn: 'Fully Submerged Areas',
    descHi: 'पूर्णतः जलमग्न क्षेत्र',
  },
  {
    id: 'vibration',
    img: '/uploads/site/6b6f02-shaking.webp',
    en: 'Vibration Areas',
    hi: 'वाइब्रेशन क्षेत्र',
    descEn: 'Door/Window Frame, Lift Lobby',
    descHi: 'दरवाजा/खिड़की फ्रेम, लिफ्ट लॉबी',
  },
];

const APPLICATION_OPTIONS = [
  {
    id: 'floor',
    img: '/uploads/site/d4401a-Floor-1.webp',
    en: 'Floor',
    hi: 'फर्श',
  },
  {
    id: 'wall',
    img: '/uploads/site/69998b-Wall.webp',
    en: 'Wall',
    hi: 'दीवार',
  },
];

const TILE_OPTIONS_MAP = {
  internal: ['ceramic', 'vitrified', 'porcelain', 'glass_mosaic', 'natural_stone'],
  external: ['vitrified', 'porcelain', 'natural_stone'],
  swimming_pool: ['porcelain', 'glass_mosaic'],
  vibration: ['vitrified', 'porcelain', 'natural_stone'],
};

const TILE_DETAILS = {
  ceramic: {
    en: 'Ceramic',
    hi: 'सिरेमिक',
    img: '/uploads/site/c9b10c-Ceramic-Tiles.webp',
  },
  vitrified: {
    en: 'Vitrified',
    hi: 'विट्रिफाइड',
    img: '/uploads/site/8388dc-Vitrified-Porcelain.webp',
  },
  porcelain: {
    en: 'Porcelain',
    hi: 'पोर्सिलेन',
    img: '/uploads/site/e3b340-Metal_-Glass-_-Existing-Epoxy-Flooring.webp',
  },
  glass_mosaic: {
    en: 'Glass Mosaic',
    hi: 'ग्लास मोज़ेक',
    img: '/uploads/site/485e00-Glass-Mosaic.webp',
  },
  natural_stone: {
    en: 'Natural Stone',
    hi: 'प्राकृतिक पत्थर',
    img: '/uploads/site/bdc2be-Natural-Stone.webp',
  },
};

const SUBSTRATE_OPTIONS_MAP = {
  internal: ['cementitious', 'existing_tiles', 'plywood', 'metal_gypsum'],
  external: ['cementitious'],
  swimming_pool: ['cementitious'],
  vibration: ['cementitious', 'metal_gypsum'],
};

const SUBSTRATE_DETAILS = {
  cementitious: {
    en: 'Cementitious',
    hi: 'सीमेंटयुक्त',
    img: '/uploads/site/d5f7a5-Cementitious-Screed.webp',
  },
  existing_tiles: {
    en: 'Existing Tiles',
    hi: 'मौजूदा टाइल्स',
    img: '/uploads/site/43d522-Existing-Tile-_-Stone-Tile-on-Tile.webp',
  },
  plywood: {
    en: 'Plywood',
    hi: 'प्लाईवुड',
    img: '/uploads/site/2f2193-Plywood-Wood-Surfaces.webp',
  },
  metal_gypsum: {
    en: 'Metal/Gypsum',
    hi: 'धातु/जिप्सम',
    img: '/uploads/site/a844aa-Flexible_Vibrating-Surfaces-Deformable.webp',
  },
};

const SIZE_OPTIONS = [
  {
    id: 'small',
    img: '/uploads/site/517c6b-tiles.webp',
    en: 'Small / Medium',
    hi: 'छोटी / मध्यम',
    descEn: '≤ 60×60 cm',
    descHi: '≤ 60×60 सेमी',
  },
  {
    id: 'large',
    img: '/uploads/site/622517-tile.webp',
    en: 'Large Format',
    hi: 'लार्ज फॉर्मेट',
    descEn: '> 60×60 cm',
    descHi: '> 60×60 सेमी',
  },
];

const LOGIC_FLOW = [
  ['*', '*', '*', 'metal_gypsum', '*', 'PU'],
  ['*', '*', '*', 'plywood', '*', 'PU'],
  ['*', '*', 'natural_stone', '*', '*', '1031'],
  ['swimming_pool', '*', '*', '*', '*', '1031'],
  ['vibration', '*', '*', '*', '*', '1031'],
  ['external', '*', '*', '*', '*', '1002'],
  ['internal', 'floor', '*', 'cementitious', 'small', '999'],
  ['internal', '*', '*', 'cementitious', '*', '1001'],
  ['*', '*', 'glass_mosaic', '*', '*', '1011'],
  ['*', '*', '*', 'existing_tiles', '*', '1011'],
  ['*', '*', '*', '*', 'large', '1021'],
];

function computeProductKey(sel) {
  const match = LOGIC_FLOW.find(
    (r) =>
      (r[0] === '*' || r[0] === sel.area) &&
      (r[1] === '*' || r[1] === sel.application) &&
      (r[2] === '*' || r[2] === sel.tile_type) &&
      (r[3] === '*' || r[3] === sel.substrate) &&
      (r[4] === '*' || r[4] === sel.tile_size)
  );
  return match ? match[5] : '1001';
}

export default function TileAdhesiveRecommender({ toolProducts = {} }) {
  const [isHindi, setIsHindi] = useState(false);
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState({
    area: null,
    application: null,
    tile_type: null,
    substrate: null,
    tile_size: null,
  });

  const currentKey = STEPS_META[step - 1]?.key;
  const selectedVal = currentKey ? selections[currentKey] : null;

  const getOptionsForStep = () => {
    if (step === 1) return AREA_OPTIONS;
    if (step === 2) return APPLICATION_OPTIONS;
    if (step === 3) {
      const list = TILE_OPTIONS_MAP[selections.area] || TILE_OPTIONS_MAP.internal;
      return list.map((id) => ({ id, ...TILE_DETAILS[id] }));
    }
    if (step === 4) {
      const list = SUBSTRATE_OPTIONS_MAP[selections.area] || SUBSTRATE_OPTIONS_MAP.internal;
      return list.map((id) => ({ id, ...SUBSTRATE_DETAILS[id] }));
    }
    if (step === 5) return SIZE_OPTIONS;
    return [];
  };

  const handleSelect = (id) => {
    if (!currentKey) return;
    setSelections((prev) => ({ ...prev, [currentKey]: id }));
  };

  const handleNext = () => {
    if (step < 5) {
      setStep((s) => s + 1);
    } else {
      setStep(6);
    }
  };

  const handlePrev = () => {
    if (step > 1) setStep((s) => s - 1);
  };

  const handleRestart = () => {
    setStep(1);
    setSelections({
      area: null,
      application: null,
      tile_type: null,
      substrate: null,
      tile_size: null,
    });
  };

  const recKey = step === 6 ? computeProductKey(selections) : '1001';
  const baseProd = DEFAULT_PRODUCTS[recKey] || DEFAULT_PRODUCTS['1001'];
  const adminProd = toolProducts[`rec_${recKey}`] || {};
  const recommended = {
    name: adminProd.name || baseProd.name,
    image: adminProd.image || baseProd.image,
    url: adminProd.url || baseProd.url,
    grade: adminProd.grade || baseProd.grade,
    color: adminProd.color || baseProd.color,
  };

  const progressPct = step <= 5 ? ((step - 1) / 4) * 100 : 100;

  return (
    <div className="hp-rec-page">
      <div className="hp-rec-selector-card">
        <aside className="hp-rec-sidebar">
          <button
            type="button"
            className="hp-rec-lang-btn"
            onClick={() => setIsHindi((v) => !v)}
          >
            {isHindi ? 'English' : 'हिंदी'}
          </button>

          <h1>
            {isHindi ? (
              <>
                होम प्राइड
                <br />
                एडहेसिव सेलेक्टर
              </>
            ) : (
              <>
                Home Pride
                <br />
                Adhesive Selector
              </>
            )}
          </h1>
          <p className="hp-rec-sidebar-sub">
            {isHindi
              ? '5 आसान चरणों में सही टाइल एडहेसिव चुनें'
              : 'Find the perfect tile adhesive in 5 easy steps'}
          </p>

          <div className="hp-rec-progress-wrap">
            <div className="hp-rec-progress-line" />
            <div className="hp-rec-progress-fill" style={{ height: `${progressPct}%` }} />
            {STEPS_META.map((item, idx) => {
              const sNum = idx + 1;
              const cls = step > sNum ? 'completed' : step === sNum ? 'active' : '';
              return (
                <div key={item.key} className={`hp-rec-step-item ${cls}`}>
                  <div className="hp-rec-step-circle">{sNum}</div>
                  <div className="hp-rec-step-label">{isHindi ? item.hi : item.en}</div>
                </div>
              );
            })}
          </div>
        </aside>

        <main className="hp-rec-main">
          {step <= 5 ? (
            <>
              <div>
                <p className="hp-rec-step-heading">
                  Step {step}/5: {isHindi ? 'विकल्प चुनें' : 'Select the Option'}
                </p>

                <div className="hp-rec-grid">
                  {getOptionsForStep().map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`hp-rec-option-card${selectedVal === opt.id ? ' selected' : ''}`}
                      onClick={() => handleSelect(opt.id)}
                    >
                      <img src={opt.img} alt={opt.en}  loading="lazy" decoding="async"/>
                      <p className="hp-rec-option-title">{isHindi ? opt.hi : opt.en}</p>
                      {(opt.descEn || opt.descHi) && (
                        <p className="hp-rec-option-sub">
                          {isHindi ? opt.descHi : opt.descEn}
                        </p>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="hp-rec-footer">
                {step > 1 && (
                  <button type="button" className="hp-rec-prev-btn" onClick={handlePrev}>
                    {isHindi ? 'पिछला' : 'Previous'}
                  </button>
                )}
                <button
                  type="button"
                  className="hp-rec-next-btn"
                  disabled={!selectedVal}
                  onClick={handleNext}
                >
                  {isHindi ? (step === 5 ? 'परिणाम देखें' : 'अगला') : step === 5 ? 'See Result' : 'Next'}
                </button>
              </div>
            </>
          ) : (
            <div className="hp-rec-result-wrap">
              <div className="hp-rec-result-card">
                <img src={recommended.image} alt={recommended.name}  loading="lazy" decoding="async"/>
                <h3>{recommended.name}</h3>
                {recommended.grade && (
                  <p className="hp-rec-result-grade">{recommended.grade} Grade</p>
                )}
                {recommended.color && (
                  <p className="hp-rec-result-color">Color: {recommended.color}</p>
                )}
              </div>

              <div className="hp-rec-result-actions">
                <button type="button" className="hp-rec-restart-btn" onClick={handleRestart}>
                  {isHindi ? 'फिर से शुरू करें' : 'Start Again'}
                </button>
                <Link href={recommended.url} className="hp-rec-view-btn">
                  {isHindi ? 'उत्पाद देखें' : 'VIEW PRODUCT'}
                </Link>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
