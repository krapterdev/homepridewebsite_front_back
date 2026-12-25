'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { getProductCategoryUrlSlug } from '@/lib/productUrl';
const logo = '/logo.webp';
import './Navbar.css';

const HomePridePdfViewer = dynamic(() => import('./HomePridePdfViewer'), { ssr: false });

const colourLinks = [
  ['Grout Color Shades', '/pdf/Grout Shades Card.pdf'],
  ['Epoxy Color Shades', '/pdf/Epoxy Shades Card.pdf'],
  ['Catalogue PDF', '/pdf/Catalogue.pdf'],
];
// 
const tileBathroom = '/solutions/tile-fixing-chemical.webp';
const tileKitchen = '/solutions/home-design.webp';
const tileExterior = '/solutions/tile-adhesive-spacer.webp';
const gypsumBoard = '/solutions/tile-fixing-solution.webp';
const terrace = '/solutions/waterproofing-leakage.webp';
const groutArea = '/solutions/grouting-problem.webp';
const marbleCrack = '/solutions/marble-crack-filler.webp';
const granite = '/solutions/How-to-Seal-Granite-Countertops.webp';
const wallPlaster = '/solutions/wall-plaster-solution.webp';
const groutHaze = '/solutions/how-to-remove-grout-haze-_groutfloat-1.webp';
const largeTiles = '/solutions/window.webp';
const tileLeveling = '/solutions/tile-spacer-tool.webp';
// 

const solutions = [
  ['Laying Tiles In Bathroom', tileBathroom, 'tile-adhesive'],
  ['Laying Tiles In Kitchen', tileKitchen, 'tile-adhesive'],
  ['Laying Tiles On Exterior Wall', tileExterior, 'tile-adhesive'],
  ['Tiling On Gypsum Board', gypsumBoard, 'tile-adhesive'],
  ['Waterproofing A Terrace', terrace, 'waterproofing-chemical'],
  ['Filling Grout In Large Area', groutArea, 'tile-epoxy-grout'],
  ['Repairing Marble Cracks', marbleCrack, 'sealer-densifier-epoxy-gel-powder-polish'],
  ['Sealing Granite Countertops', granite, 'wall-putty-plaster-pop'],
  ['Applying Wall Plaster', wallPlaster, 'wall-putty-plaster-pop'],
  ['Removing Grout Haze', groutHaze, 'tile-spacers-adhesive-grout-trowels-tools'],
  ['Installing Large Format Tiles', largeTiles, 'tile-spacers-adhesive-grout-trowels-tools'],
  ['Using Tile Leveling System', tileLeveling, 'tile-spacers-adhesive-grout-trowels-tools'],
];

const DEFAULT_CATEGORIES = [
  ['tile-adhesive', 'Tile & Stone Adhesives'],
  ['waterproofing', 'Water proofing'],
  ['grouts', 'grouts'],
  ['wall-care', 'wall care'],
  ['tile-and-tap-cleaner', 'cleaners'],
  ['stone-care', 'marble & stone care'],
  ['tiling-tools', 'tools'],
];

const toolsLinks = [
  ['Calculate Adhesive Coverage', '/tile-adhesive-quantity-coverage-calculator'],
  ['Calculate Joint Filler Coverage', '/grout-filler-coverage-calculator'],
  ['Tile Adhesive Recommender', '/tile-adhesive-recommender'],
  ['Tile Joint Visualizer', '/tile-joint-grout-visualizer'],
  ['Wall Putty Calculator', '/wall-putty-quantity-calculator'],
  ['Wall Plaster Calculator', '/wall-plaster-calculator'],
  ['Grout Calculator', '/grout-calculater'],
  ['Visit Detail Page', '/best-tile-adhesive'],
];

const joinLinks = [
  ['Become Our Dealer', '/tile-adhesive-homepride-become-dealer-form'],
  ['Become A Partner', '/tile-adhesive-homepride-become-partner'],
  ['Applying Job', '/tile-adhesive-construction-chemicals-job-openings'],
];

const CATEGORY_SLUG_MAP = {
  'tile-adhesive': 'adhesives',
  adhesives: 'adhesives',
  waterproofing: 'waterproofing',
  'waterproofing-chemical': 'waterproofing',
  grouts: 'grouts',
  'tile-epoxy-grout': 'grouts',
  wallcare: 'wall-care',
  'wall-care': 'wall-care',
  'wall-putty-plaster-pop': 'wall-care',
  cleaner: 'tile-and-tap-cleaner',
  'tile-and-tap-cleaner': 'tile-and-tap-cleaner',
  marble: 'marble',
  'stone-care': 'marble',
  tools: 'tools',
  'tiling-tools': 'tools',
};

export default function Navbar({ menuProducts = [], categories = [], colorShades = [] }) {
  const activeCategories =
    Array.isArray(categories) && categories.length > 0
      ? categories.map((c) => [c.slug, c.name])
      : DEFAULT_CATEGORIES;

  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [activeCategory, setActiveCategory] = useState(activeCategories[0]?.[0] || 'tile-adhesive');
  const [pdfOpen, setPdfOpen] = useState(false);
  const [activePdfIndex, setActivePdfIndex] = useState(0);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 760);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const openMenu = (key) => {
    if (isMobile) return;
    setOpenDropdown(key);
  };
  const closeMenus = () => setOpenDropdown(null);

  // Close mobile menu only when a navigation link is clicked.
  const handleNavLinkClick = (event) => {
    if (event.target.closest('a')) {
      setMobileOpen(false);
      setOpenDropdown(null);
    }
  };

  const openPdf = (index) => {
    setActivePdfIndex(index);
    setPdfOpen(true);
    setOpenDropdown(null);
    setMobileOpen(false);
  };
  const toggleMenu = (key) => {
    if (!isMobile) return;
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const activeColourLinks =
    Array.isArray(colorShades) && colorShades.length > 0
      ? colorShades.map((s) => [s.label, s.pdfUrl])
      : colourLinks;

  const dynamicProducts =
    Array.isArray(menuProducts) && menuProducts.length > 0
      ? menuProducts.map((p) => [
        p.menuTitle || p.name,
        p.categorySlug || 'tile-adhesive',
        p.menuImage || (Array.isArray(p.images) && p.images[0]) || '/products/999.webp',
        getProductCategoryUrlSlug(p.categorySlug),
        p.slug,
      ])
      : [];

  const filteredProducts = dynamicProducts.filter((p) => {
    if (p[1] === activeCategory) return true;
    return getProductCategoryUrlSlug(p[1]) === getProductCategoryUrlSlug(activeCategory);
  });

  return (
    <>
      <header className="hp-navbar" id="hp-navbar">
        <Link className="hp-logo" href="/" aria-label="Home Pride Home" onClick={() => { setMobileOpen(false); setOpenDropdown(null); }}>
          <img src={logo.src || logo} alt="Home Pride Logo" width="110" height="80" />
        </Link>

        <button
          className="hp-menu-toggle"
          id="hp-menuToggle"
          type="button"
          aria-controls="hp-navLinks"
          aria-expanded={mobileOpen}
          aria-label="Open navigation menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {/* <span className="hp-menu-icon" aria-hidden="true">{mobileOpen ? 'X' : '☰'}</span> */}

          <span className="hp-menu-icon" aria-hidden="true">
            {mobileOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </span>

        </button>

        <nav className={`hp-nav-links ${mobileOpen ? 'hp-mobile-open show' : ''}`} id="hp-navLinks" aria-label="Main navigation" onClick={handleNavLinkClick}>
          {/* Discover Solution */}
          <div
            className={`hp-nav-item ${openDropdown === 'solution' ? 'hp-open' : ''}`}
            data-dropdown="solution"
            onMouseEnter={() => openMenu('solution')}
            onMouseLeave={() => { if (!isMobile) closeMenus(); }}
          >
            <button className="hp-nav-btn" type="button" aria-expanded={openDropdown === 'solution'} aria-haspopup="true" onClick={() => toggleMenu('solution')}>
              Discover Solution
              <span className="hp-arrow" aria-hidden="true" />
            </button>
            <div className="hp-dropdown hp-solution-menu">
              <div className="hp-discovered-solution-menu-grid" id="hp-solutionGrid">
                {solutions.map(([title, imageUrl, slug]) => (
                  <Link prefetch={false} key={slug + title} className="hp-solution-card" href={`/${slug.replace(/^\/+/, '')}`}>
                    <img src={typeof imageUrl === 'string' ? imageUrl : imageUrl?.src || ''} alt={title} loading="lazy" decoding="async" />
                    {title}
                  </Link>
                ))}
              </div>
              <Link prefetch={false} className="hp-red-link" href="/tile-stone-adhesive-solution">View All Solutions</Link>
            </div>
          </div>

          {/* Products */}
          <div
            className={`hp-nav-item ${openDropdown === 'products' ? 'hp-open' : ''}`}
            data-dropdown="products"
            onMouseEnter={() => openMenu('products')}
            onMouseLeave={() => { if (!isMobile) closeMenus(); }}
          >
            <button className="hp-nav-btn" type="button" aria-expanded={openDropdown === 'products'} aria-haspopup="true" onClick={() => toggleMenu('products')}>
              Products
              <span className="hp-arrow" aria-hidden="true" />
            </button>
            <div className="hp-dropdown hp-products-menu">
              <div className="hp-product-layout">
                <aside className="hp-categories" aria-label="Product categories">
                  {activeCategories.map(([key, label]) => (
                    <button
                      key={key}
                      className={`hp-category ${activeCategory === key ? 'hp-active' : ''}`}
                      type="button"
                      data-category={key}
                      aria-pressed={activeCategory === key}
                      onClick={(e) => { e.stopPropagation(); setActiveCategory(key); }}
                    >
                      {label}
                    </button>
                  ))}
                  <Link prefetch={false} className="hp-all-products" href="/shop">View All Products →</Link>
                </aside>
                <div className="hp-product-grid" id="hp-productGrid" aria-live="polite">
                  {filteredProducts.map(([title, , imageUrl, slugCat, slug]) => (
                    <Link prefetch={false} key={slug + title} className="hp-product-card" href={`/product/${slugCat}/${slug}`}>
                      <img src={typeof imageUrl === 'string' ? imageUrl : imageUrl?.src || ''} alt={title} loading="lazy" decoding="async" />
                      <h6>{title}</h6>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Tools */}
          <div
            className={`hp-nav-item ${openDropdown === 'tools' ? 'hp-open' : ''}`}
            data-dropdown="tools"
            onMouseEnter={() => openMenu('tools')}
            onMouseLeave={() => { if (!isMobile) closeMenus(); }}
          >
            <button className="hp-nav-btn" type="button" aria-expanded={openDropdown === 'tools'} aria-haspopup="true" onClick={() => toggleMenu('tools')}>
              Tools
              <span className="hp-arrow" aria-hidden="true" />
            </button>
            <div className="hp-dropdown hp-tools-menu hp-simple-menu">
              {toolsLinks.map(([label, href]) => (
                <Link prefetch={false} key={label} href={href}>{label}</Link>
              ))}
            </div>
          </div>

          {/* Colour Shades */}
          <div
            className={`hp-nav-item ${openDropdown === 'colours' ? 'hp-open' : ''}`}
            data-dropdown="colours"
            onMouseEnter={() => openMenu('colours')}
            onMouseLeave={() => { if (!isMobile) closeMenus(); }}
          >
            <button className="hp-nav-btn" type="button" aria-expanded={openDropdown === 'colours'} aria-haspopup="true" onClick={() => toggleMenu('colours')}>
              Colour Shades
              <span className="hp-arrow" aria-hidden="true" />
            </button>
            <div className="hp-dropdown hp-colours-menu hp-simple-menu">
              {activeColourLinks.map(([label, href], index) => (
                <a
                  key={href}
                  href={href}
                  onClick={(event) => {
                    event.preventDefault();
                    openPdf(index);
                  }}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Join Us */}
          <div
            className={`hp-nav-item ${openDropdown === 'join' ? 'hp-open' : ''}`}
            data-dropdown="join"
            onMouseEnter={() => openMenu('join')}
            onMouseLeave={() => { if (!isMobile) closeMenus(); }}
          >
            <button className="hp-nav-btn" type="button" aria-expanded={openDropdown === 'join'} aria-haspopup="true" onClick={() => toggleMenu('join')}>
              Join Us
              <span className="hp-arrow" aria-hidden="true" />
            </button>
            <div className="hp-dropdown hp-join-menu hp-simple-menu">
              {joinLinks.map(([label, href]) => (
                <Link prefetch={false} key={label} href={href}>{label}</Link>
              ))}
            </div>
          </div>

          {/* About Us */}
          <div className="hp-nav-item hp-about-item">
            <Link prefetch={false} className="hp-nav-btn hp-about-link" href="/tile-adhesive-homepride-about">
              About Us
            </Link>
          </div>

          {/* Contact */}
          <Link prefetch={false} className="hp-contact" href="/tile-adhesive-homepride-contact-us">Contact Us</Link>
        </nav>
      </header>
      {pdfOpen && (
        <HomePridePdfViewer
          open={pdfOpen}
          activeIndex={activePdfIndex}
          onFileChange={setActivePdfIndex}
          onClose={() => setPdfOpen(false)}
          files={activeColourLinks}
        />
      )}
    </>
  );
}
