'use client';

import { useState } from 'react';
import Link from 'next/link';
import './TileJointVisualizer.css';

const ASSETS_BASE = '/uploads/grout-visu/';
const BG_IMG = '/uploads/grout-visu/room-bg.webp';

const TILE_TEMPLATES = Array.from({ length: 16 }, (_, i) => ({
  id: `Tile ${i + 1}`,
  img: `${ASSETS_BASE}tt-${i + 1}.webp`,
}));

const GLITTER_IMAGES = [
  { name: 'Glitter 1', img: `${ASSETS_BASE}glt-1.webp` },
  { name: 'Glitter 2', img: `${ASSETS_BASE}glt-2.webp` },
  { name: 'Glitter 3', img: `${ASSETS_BASE}glt-3.webp` },
];

const COLORS = [
  { color: '#ffffff', name: '44 Bright White' },
  { color: '#8a8a8a', name: '42 Platinum' },
  { color: '#F5E2C4', name: '03 Silk' },
  { color: '#DDC8B1', name: '85 Almond' },
  { color: '#624A3B', name: '35 Mocha' },
  { color: '#302f2f', name: '22 Midnight Black' },
  { color: '#8D8677', name: '24 Natural Grey' },
  { color: '#989083', name: '78 Sterling Silver' },
  { color: '#643A35', name: '46 Quarry Red' },
  { color: '#40454C', name: '45 Raven' },
  { color: '#FBF1CC', name: '105 Mushroom' },
  { color: '#A26353', name: '07 Canyon Red' },
  { color: '#755151', name: '109 Burgundy' },
  { color: '#B07058', name: '06 Mayan Red' },
  { color: '#bcbcbc', name: '88 Silver Shadow' },
  { color: '#BBAE9D', name: '51 Buff' },
  { color: '#3E2927', name: '04 Sable' },
  { color: '#8A796A', name: '27 Hemp' },
  { color: '#6A7B8C', name: '91 Slate Grey' },
  { color: '#6F795D', name: '25 Ivy' },
  { color: '#8D7869', name: '34 Sandstone' },
  { color: '#CC7162', name: '05 Sierra Sunrise' },
  { color: '#A6927D', name: '17 Marble Beige' },
  { color: '#C0965A', name: '11 Inca Gold' },
  { color: '#E6D8CC', name: '18 Sauterne' },
  { color: '#808B75', name: '15 Sage' },
  { color: '#89A6AD', name: '101 Sky Blue' },
  { color: '#A6806D', name: '92 Saltillo' },
  { color: '#758BA1', name: '108 Alpine Blue' },
  { color: '#6F98A5', name: '102 Aqua Blue' },
  { color: '#C4A29E', name: '54 Dusty Rose' },
  { color: '#4A5A8A', name: '103 Sapphire' },
  { color: '#B8A38A', name: '61 Parchment' },
  { color: '#9A9D9D', name: '89 Smoke Grey' },
  { color: '#C7BAA2', name: '23 Antique White' },
  { color: '#9F504A', name: '126 Cadmium Red' },
];

const ROWS = 8;
const COLS = 8;
const TOTAL_STEPS = 8;

const INITIAL_STATE = {
  surface: 'floor',
  tileImg: TILE_TEMPLATES[0].img,
  tileLabel: TILE_TEMPLATES[0].id,
  groutMode: 'color',
  colorName: COLORS[0].name,
  colorHex: COLORS[0].color,
  glitterImg: GLITTER_IMAGES[0].img,
  glitterName: GLITTER_IMAGES[0].name,
  jointSize: 2,
  tileSize: 'small',
  tileType: 'square',
  layout: 'standard',
};

export default function TileJointVisualizer() {
  const [step, setStep] = useState(0);
  const [state, setState] = useState(INITIAL_STATE);
  const [uploadError, setUploadError] = useState('');

  const sizeClass =
    state.tileSize === 'medium'
      ? 'medium-cell'
      : state.tileSize === 'large'
        ? 'large-cell'
        : 'small-cell';

  const layoutClass =
    state.layout === 'horizontal-skew'
      ? 'tile-horizontal-skew'
      : state.layout === 'vertical-skew'
        ? 'tile-vertical-skew'
        : '';

  const typeClass = state.tileType === 'rectangle' ? 'tile-rectangle' : '';

  const tileAreaStyle =
    state.groutMode === 'glitter'
      ? {
          backgroundImage: `url('${state.glitterImg}')`,
          backgroundSize: 'cover',
          backgroundColor: '#d4af37',
        }
      : {
          backgroundColor: state.colorHex || '#ffffff',
          backgroundImage: 'none',
        };

  const handleUpload = (e) => {
    setUploadError('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setUploadError('File must be up to 2MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result;
      if (typeof dataUrl === 'string') {
        setState((prev) => ({
          ...prev,
          tileImg: dataUrl,
          tileLabel: file.name,
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleReset = () => {
    setState(INITIAL_STATE);
    setStep(0);
    setUploadError('');
  };

  const renderTileGrid = (prefix) => (
    <section
      className={`tile-area ${typeClass} ${layoutClass}`}
      style={tileAreaStyle}
    >
      {Array.from({ length: ROWS }, (_, r) => (
        <div
          key={`${prefix}-r-${r}`}
          className={`tile-row${r % 2 === 1 ? ' tile-row-odd' : ''}`}
        >
          {Array.from({ length: COLS }, (_, c) => (
            <div
              key={`${prefix}-c-${r}-${c}`}
              className={`tile-cell ${sizeClass} mm-size-${state.jointSize}`}
              style={{ backgroundImage: `url('${state.tileImg}')` }}
            />
          ))}
        </div>
      ))}
    </section>
  );

  const specs = [
    { label: 'Surface', value: state.surface === 'floor' ? 'Floor' : 'Wall' },
    { label: 'Tile Pattern', value: state.tileLabel },
    {
      label: 'Grout Shade',
      value: state.groutMode === 'glitter' ? state.glitterName : state.colorName,
    },
    { label: 'Joint Width', value: `${state.jointSize} mm` },
    { label: 'Tile Size', value: state.tileSize },
    { label: 'Tile Shape', value: state.tileType },
    { label: 'Layout', value: state.layout },
  ];

  return (
    <div className="hp-visu-page">
      <div className="hp-visu-header">
        <div>
          <Link href="/">
            <button type="button" className="bk-hm">
              Back To Home
            </button>
          </Link>
        </div>
        <div>
          <h1>Home Pride Grout Visualizer</h1>
          <div className="subtitle">
            Visualize how different grout colors look on your tiles
          </div>
        </div>
      </div>

      <div className="app">
        <div className="preview-panel">
          <div className="preview-tabs">
            <button
              type="button"
              className={`preview-tab${state.surface === 'floor' ? ' active' : ''}`}
              onClick={() => setState((s) => ({ ...s, surface: 'floor' }))}
            >
              Floor
            </button>
            <button
              type="button"
              className={`preview-tab${state.surface === 'wall' ? ' active' : ''}`}
              onClick={() => setState((s) => ({ ...s, surface: 'wall' }))}
            >
              Wall
            </button>
          </div>

          <div className="preview-area">
            <div className="bg-image">
              <img src={BG_IMG} alt="Room Background"  loading="lazy" decoding="async"/>
            </div>

            <div
              id="visu-floor"
              className={`tile-view-wrapper${state.surface === 'floor' ? ' active' : ''}`}
            >
              {renderTileGrid('floor')}
            </div>

            <div
              id="visu-wall"
              className={`tile-view-wrapper${state.surface === 'wall' ? ' active' : ''}`}
            >
              {renderTileGrid('wall')}
            </div>

            <button
              type="button"
              className="reset-btn"
              onClick={handleReset}
              title="Reset all settings"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="controls-panel">
          <div className="step-indicator">
            <div className="step-dots">
              {Array.from({ length: TOTAL_STEPS }, (_, idx) => (
                <div
                  key={idx}
                  className={`step-dot${
                    idx === step ? ' active' : idx < step ? ' completed' : ''
                  }`}
                  onClick={() => setStep(idx)}
                />
              ))}
            </div>
            <div className="step-label">
              Step <span>{step + 1}</span> of <span>{TOTAL_STEPS}</span>
            </div>
          </div>

          <div className="step-content-wrap">
            {step === 0 && (
              <div>
                <h3 className="step-title">Select a Default Surface</h3>
                <div className="surface-grid">
                  <button
                    type="button"
                    className={`surface-item${state.surface === 'floor' ? ' active' : ''}`}
                    onClick={() => setState((s) => ({ ...s, surface: 'floor' }))}
                  >
                    <p>Floor</p>
                  </button>
                  <button
                    type="button"
                    className={`surface-item${state.surface === 'wall' ? ' active' : ''}`}
                    onClick={() => setState((s) => ({ ...s, surface: 'wall' }))}
                  >
                    <p>Wall</p>
                  </button>
                </div>
                <div className="step-nav">
                  <button
                    type="button"
                    className="btn btn-next"
                    onClick={() => setStep(1)}
                  >
                    Next →
                  </button>
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <h3 className="step-title">Upload Tile Image or Choose Template</h3>
                <div className="upload-area">
                  <div className="upload-text">
                    Click to upload your tile photo (JPG, PNG, WebP up to 2MB)
                  </div>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleUpload}
                  />
                </div>
                {uploadError && (
                  <div style={{ color: '#e53935', fontSize: 12, marginBottom: 8 }}>
                    {uploadError}
                  </div>
                )}
                <div className="tile-templates">
                  {TILE_TEMPLATES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      className={`tile-tmpl${state.tileImg === t.img ? ' active' : ''}`}
                      onClick={() =>
                        setState((s) => ({ ...s, tileImg: t.img, tileLabel: t.id }))
                      }
                    >
                      <img src={t.img} alt={t.id}  loading="lazy" decoding="async"/>
                    </button>
                  ))}
                </div>
                <div className="step-nav">
                  <button
                    type="button"
                    className="btn btn-prev"
                    onClick={() => setStep(0)}
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    className="btn btn-next"
                    onClick={() => setStep(2)}
                  >
                    Next →
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h3 className="step-title">Choose Grout Colour</h3>
                <div style={{ fontSize: 13, marginBottom: 10 }}>
                  Selected:{' '}
                  <strong style={{ color: '#e53935' }}>
                    {state.groutMode === 'glitter' ? state.glitterName : state.colorName}
                  </strong>
                </div>
                <div className="grout-mode-toggle">
                  <button
                    type="button"
                    className={`grout-mode-btn${state.groutMode === 'color' ? ' active' : ''}`}
                    onClick={() => setState((s) => ({ ...s, groutMode: 'color' }))}
                  >
                    Colour
                  </button>
                  <button
                    type="button"
                    className={`grout-mode-btn${state.groutMode === 'glitter' ? ' active' : ''}`}
                    onClick={() => setState((s) => ({ ...s, groutMode: 'glitter' }))}
                  >
                    Glitter
                  </button>
                </div>

                {state.groutMode === 'color' ? (
                  <div className="color-grid">
                    {COLORS.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        title={c.name}
                        className={`color-swatch${state.colorName === c.name ? ' active' : ''}`}
                        style={{ backgroundColor: c.color }}
                        onClick={() =>
                          setState((s) => ({
                            ...s,
                            groutMode: 'color',
                            colorName: c.name,
                            colorHex: c.color,
                          }))
                        }
                      />
                    ))}
                  </div>
                ) : (
                  <div className="glitter-container">
                    {GLITTER_IMAGES.map((g) => (
                      <button
                        key={g.name}
                        type="button"
                        className={`glitter-option${state.glitterName === g.name ? ' active' : ''}`}
                        onClick={() =>
                          setState((s) => ({
                            ...s,
                            groutMode: 'glitter',
                            glitterImg: g.img,
                            glitterName: g.name,
                          }))
                        }
                      >
                        <div
                          className="glitter-thumb"
                          style={{ backgroundImage: `url('${g.img}')` }}
                        />
                        <div style={{ fontSize: 12, fontWeight: 600 }}>{g.name}</div>
                      </button>
                    ))}
                  </div>
                )}

                <div className="step-nav">
                  <button
                    type="button"
                    className="btn btn-prev"
                    onClick={() => setStep(1)}
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    className="btn btn-next"
                    onClick={() => setStep(3)}
                  >
                    Next →
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h3 className="step-title">Joint Filler Size</h3>
                <div className="joint-size-grid">
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((mm) => (
                    <button
                      key={mm}
                      type="button"
                      className={`joint-size-item${state.jointSize === mm ? ' active' : ''}`}
                      onClick={() => setState((s) => ({ ...s, jointSize: mm }))}
                    >
                      {mm} mm
                    </button>
                  ))}
                </div>
                <div className="step-nav">
                  <button
                    type="button"
                    className="btn btn-prev"
                    onClick={() => setStep(2)}
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    className="btn btn-next"
                    onClick={() => setStep(4)}
                  >
                    Next →
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <h3 className="step-title">Choose Tile Size</h3>
                <div className="size-grid">
                  {['small', 'medium', 'large'].map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      className={`size-item${state.tileSize === sz ? ' active' : ''}`}
                      onClick={() => setState((s) => ({ ...s, tileSize: sz }))}
                    >
                      {sz.charAt(0).toUpperCase() + sz.slice(1)}
                    </button>
                  ))}
                </div>
                <div className="step-nav">
                  <button
                    type="button"
                    className="btn btn-prev"
                    onClick={() => setStep(3)}
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    className="btn btn-next"
                    onClick={() => setStep(5)}
                  >
                    Next →
                  </button>
                </div>
              </div>
            )}

            {step === 5 && (
              <div>
                <h3 className="step-title">Select Tile Type</h3>
                <div className="type-grid">
                  {['square', 'rectangle'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={`type-item${state.tileType === t ? ' active' : ''}`}
                      onClick={() => setState((s) => ({ ...s, tileType: t }))}
                    >
                      <p>{t.charAt(0).toUpperCase() + t.slice(1)}</p>
                    </button>
                  ))}
                </div>
                <div className="step-nav">
                  <button
                    type="button"
                    className="btn btn-prev"
                    onClick={() => setStep(4)}
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    className="btn btn-next"
                    onClick={() => setStep(6)}
                  >
                    Next →
                  </button>
                </div>
              </div>
            )}

            {step === 6 && (
              <div>
                <h3 className="step-title">Select Tile Layout</h3>
                <div className="layout-grid">
                  {[
                    { id: 'standard', label: 'Standard' },
                    { id: 'horizontal-skew', label: 'H-Skew' },
                    { id: 'vertical-skew', label: 'V-Skew' },
                  ].map((lay) => (
                    <button
                      key={lay.id}
                      type="button"
                      className={`layout-item${state.layout === lay.id ? ' active' : ''}`}
                      onClick={() => setState((s) => ({ ...s, layout: lay.id }))}
                    >
                      <p>{lay.label}</p>
                    </button>
                  ))}
                </div>
                <div className="step-nav">
                  <button
                    type="button"
                    className="btn btn-prev"
                    onClick={() => setStep(5)}
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    className="btn btn-next"
                    onClick={() => setStep(7)}
                  >
                    View Results →
                  </button>
                </div>
              </div>
            )}

            {step === 7 && (
              <div>
                <h3 className="step-title">Specifications</h3>
                <div className="result-list">
                  {specs.map((item, idx) => (
                    <div key={item.label} className="result-row">
                      <span className="result-num">{idx + 1}</span>
                      <div className="result-info">
                        <div className="result-label">{item.label}</div>
                        <div className="result-value">{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="step-nav">
                  <button
                    type="button"
                    className="btn btn-prev"
                    onClick={() => setStep(6)}
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    className="btn btn-next"
                    onClick={handleReset}
                  >
                    Start Over
                  </button>
                </div>
                <p className="disclaimer">
                  *The Colour Shades displayed are indicative and not precise representations of actual Grout colours.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
