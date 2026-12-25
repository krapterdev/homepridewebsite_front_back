'use client';

import Link from 'next/link';
import './VisitDetailPage.css';

const TOOL_CARDS = [
  {
    title: 'Calculate Adhesive Coverage',
    href: '/grout-filler-coverage-calculator',
    points: [
      'Avoid material wastage and underestimation',
      'Save time and manage inventory efficiently',
      'Ensure consistent application and quality finish',
    ],
  },
  {
    title: 'Tile Adhesive Recommender',
    href: '/tile-adhesive-recommender',
    points: [
      'Get personalized adhesive recommendations',
      'Improve installation strength and tile performance',
      'Prevent tile slippage and early detachment',
    ],
  },
  {
    title: 'Tile Joint Filler Visualizer',
    href: '/tile-joint-grout-visualizer',
    points: [
      'Visualize grout colors in real time',
      'Choose the perfect shade to match your décor',
      'Simplify design decisions for flawless results',
    ],
  },
  {
    title: 'Now Calculate Grout Coverage',
    href: '/grout-calculater',
    points: [
      'Strong adhesion with zero cracks',
      'Available in multiple colors and finishes',
      'Water-resistant, stain-resistant, and long-lasting',
    ],
  },
];

const KEY_BENEFITS = [
  'High bonding strength for wall and floor tiles',
  'Suitable for ceramic, vitrified, and porcelain tiles',
  'Water-resistant tile adhesive for wet areas',
  'Easy-to-apply and ready-mix tile adhesive',
  'Reduces tile slippage and hollow sound',
  'Long open time for accurate tile placement',
  'Smooth finish and excellent coverage',
];

const TECH_SPECS = [
  { label: 'Form', value: 'Cement-based powder' },
  { label: 'Color', value: 'Grey / White' },
  { label: 'Mixing Ratio', value: 'As per product guidelines' },
  { label: 'Open Time', value: '15–20 minutes' },
  { label: 'Pot Life', value: '30–40 minutes' },
  { label: 'Coverage', value: 'Depends on tile size and surface condition' },
];

const WHY_CHOOSE = [
  'Manufactured at a modern tile adhesive plant in India',
  'Consistent quality and performance',
  'Suitable for Indian climate and site conditions',
  'Trusted by builders, contractors, and applicators',
  'Competitive pricing with reliable supply',
];

export default function VisitDetailPage() {
  return (
    <div className="hp-visit-page">
      <section className="hp-visit-hero">
        <div className="hp-visit-hero-inner">
          <div>
            <h1>Tile Adhesive for Strong, Durable &amp; Long-Lasting Tile Fixing</h1>
            <p>
              Choosing the tile adhesive is essential for achieving strong bonding, perfect tile
              alignment, and long-term durability. Our tile adhesive is specially formulated using
              advanced polymer technology to deliver excellent adhesion, flexibility, and water
              resistance for wall and floor tile installation.
            </p>
            <p>
              This adhesive is suitable for modern construction projects where quality, performance,
              and reliability are critical.
            </p>
          </div>
          <div>
            <img
              src="/uploads/site/9cae97-hr_08-scaled.webp"
              alt="Tile Adhesive Partner"
              className="hp-visit-hero-img"
             loading="lazy" decoding="async"/>
          </div>
        </div>
      </section>

      <div className="hp-visit-container">
        <h2 className="hp-visit-section-title">What Our Tools Gives</h2>
        <div className="hp-visit-tools-grid">
          {TOOL_CARDS.map((card) => (
            <div key={card.title} className="hp-visit-tool-card">
              <div>
                <h3>{card.title}</h3>
                <div className="hp-visit-tool-sub">Key Benefits</div>
                <ul>
                  {card.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
              <Link href={card.href} className="hp-visit-tool-link">
                Open Tool →
              </Link>
            </div>
          ))}
        </div>

        <div className="hp-visit-why-box">
          <h2>Why Our Product is the Best</h2>
          <p>
            Our adhesive is designed to outperform traditional cement mortar and low-grade
            adhesives. It provides consistent bonding strength and ensures long-lasting tile
            installation in both residential and commercial projects.
          </p>
          <p>
            Our adhesive is manufactured under strict quality control at our advanced production
            facility. Each batch is tested for bonding strength, workability, and durability to
            ensure consistent performance at every site.
          </p>
        </div>

        <div className="hp-visit-two-col">
          <div className="hp-visit-info-card">
            <h2>Key Benefits of Adhesive</h2>
            <ul className="hp-visit-list">
              {KEY_BENEFITS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="hp-visit-info-card">
            <h2>Technical Overview – Adhesive</h2>
            <table className="hp-visit-spec-table">
              <tbody>
                {TECH_SPECS.map((row) => (
                  <tr key={row.label}>
                    <td>{row.label}</td>
                    <td>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="hp-visit-info-card">
          <h2>Why Choose Our Best Adhesive</h2>
          <ul className="hp-visit-list">
            {WHY_CHOOSE.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
