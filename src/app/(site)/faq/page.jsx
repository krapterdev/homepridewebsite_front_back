import Link from 'next/link';
import FaqAccordion from './FaqAccordion';
import { getSiteUrl } from '@/lib/siteUrl';
import './faq.css';

export const dynamic = 'force-static';

const SITE_URL = getSiteUrl();

export const metadata = {
  title: 'Frequently Asked Questions (FAQ) | Home Pride Adhesive Pvt. Ltd.',
  description:
    'Find expert answers on Home Pride tile adhesives, epoxy grouts, waterproofing chemicals, wall putty, coverage calculation, surface preparation, and dealership inquiries.',
  alternates: {
    canonical: `${SITE_URL}/faq`,
  },
  openGraph: {
    title: 'FAQ – Tile Adhesive, Epoxy Grout & Waterproofing | Home Pride',
    description:
      'Technical and product FAQs on choosing the right Home Pride tile adhesive, epoxy grout, waterproofing solution, and coverage estimation.',
    url: `${SITE_URL}/faq`,
    type: 'website',
  },
};

const FAQ_CATEGORIES = [
  'Tile Adhesives',
  'Epoxy & Grouts',
  'Waterproofing & Wall Care',
  'Application & Coverage',
  'Orders & Dealership',
];

const FAQS = [
  {
    category: 'Tile Adhesives',
    question: 'Which Home Pride tile adhesive should I choose for ceramic, vitrified, and natural stone tiles?',
    answer:
      'For small ceramic floor and interior wall tiles, Home Pride 999 or 1001 provides reliable cementitious bonding. For medium-to-large vitrified/porcelain tiles, exterior walls, and tile-on-tile installations, use Home Pride 1002 or 1021 Multipurpose Adhesive. For heavy natural stone, marble, granite, swimming pools, or high-traffic commercial floors, choose Home Pride 1031 Super Platinum or Home Pride All Rounder PU Adhesive.',
  },
  {
    category: 'Tile Adhesives',
    question: 'Why is polymer-modified tile adhesive better than traditional sand-cement mortar?',
    answer:
      'Polymer-modified tile adhesives deliver higher tensile bond strength, superior flexibility against thermal expansion, zero shrinkage cracking, longer open time, and consistent factory-blended quality. Unlike thick sand-cement beds, thin-bed adhesive application reduces dead load on structures and prevents hollow sounds or tile debonding.',
  },
  {
    category: 'Tile Adhesives',
    question: 'Can Home Pride tile adhesives be applied directly over existing tiles (tile-on-tile)?',
    answer:
      'Yes. Existing glazed or vitrified tiles can be overlaid without breaking the old floor using high-polymer modified grades such as Home Pride 1021 Multipurpose or Home Pride 1031 Super Platinum. Ensure the existing tiled surface is structurally sound, free of loose tiles, oil, wax, or dust before combing the adhesive with a notched trowel.',
  },
  {
    category: 'Tile Adhesives',
    question: 'Which adhesive is recommended for glass mosaic tiles and swimming pools?',
    answer:
      'Home Pride 1011 Glass Mosaic Tile Adhesive (bright white formulation) is specially engineered for translucent glass mosaics and submerged areas, preventing shade discoloration while providing strong water-resistant adhesion.',
  },
  {
    category: 'Epoxy & Grouts',
    question: 'What is the difference between Epoxy Grout (2-Part / 3-Part) and Cementitious Grout?',
    answer:
      'Cementitious grouts (Sanded and Unsanded) are economical polymer-modified cement fillers ideal for standard residential floors and walls. Epoxy Grout (2-Part and 3-Part) is 100% stain-proof, chemical-resistant, waterproof, and non-shrinking—making it the best choice for kitchens, bathrooms, hospitals, commercial kitchens, and wet areas.',
  },
  {
    category: 'Epoxy & Grouts',
    question: 'When should I use Sanded Grout vs. Unsanded Grout?',
    answer:
      'Use Unsanded Cementitious Grout for narrow tile joints up to 3 mm (such as polished marble, glass, or wall tiles where silica sand could scratch the finish). Use Sanded Cementitious Grout for wider joints from 3 mm to 12 mm on floor tiles to prevent shrinkage cracking.',
  },
  {
    category: 'Epoxy & Grouts',
    question: 'How do I remove dried epoxy grout haze or stubborn stains from tiles?',
    answer:
      'For cured epoxy haze, cementitious residue, or hard-water scaling, use Home Pride Epoxy Remover or Home Pride Cutfast Tile Cleaner diluted as per the surface type. Avoid harsh raw acids that etch natural stone or damage chrome bathroom fittings (use Home Pride Polish Guard / CP Cleaner for taps and fixtures).',
  },
  {
    category: 'Waterproofing & Wall Care',
    question: 'Should I choose One-Component or Two-Component Waterproofing Chemical?',
    answer:
      'Two-Component Acrylic Polymer Waterproofing is ideal for terraces, sunken bathroom slabs, water tanks, and balconies exposed to continuous moisture and hairline thermal movement. One-Component Waterproofing works well for damp-proofing interior walls, vertical surfaces, and quick repair coats.',
  },
  {
    category: 'Waterproofing & Wall Care',
    question: 'How does Home Pride Wall Putty improve paint finish and durability?',
    answer:
      'Home Pride White Cement-Based Wall Putty creates a smooth, breathable, water-resistant base over plastered walls before primer and paint application. It reduces paint consumption, prevents flaking or efflorescence, and is suitable for both interior and exterior walls.',
  },
  {
    category: 'Application & Coverage',
    question: 'How much area does a 20 kg bag of Home Pride tile adhesive cover?',
    answer:
      'Coverage depends on tile size, substrate flatness, and notched trowel depth. On a level substrate at 3 mm bed thickness, a 20 kg bag typically covers around 45–55 sq. ft. (approx. 4.0–4.5 sq. m). Use our free Adhesive Coverage Calculator (/tile-adhesive-quantity-coverage-calculator) for exact bag estimates.',
  },
  {
    category: 'Application & Coverage',
    question: 'What is the proper mixing and curing procedure for tile adhesive?',
    answer:
      'Always add adhesive powder to clean potable water (typically 22%–26% by weight, or as stated on the bag) and mix with a slow-speed mechanical mixer until lump-free. Allow 5 minutes slaking time, remix briefly, comb onto the substrate with a notched trowel, and fix tiles within the open time. Allow 24 hours before grouting.',
  },
  {
    category: 'Orders & Dealership',
    question: 'How can I download Technical Data Sheets (TDS) or become a Home Pride dealer?',
    answer:
      'Every product detail page includes its Technical Data Sheet (TDS) PDF download when available, and our full catalogues and shade cards are linked in the website menu and footer. For bulk orders, technical site support, or dealership/distributor partnerships across India, call our toll-free helpline 1800111818, email inquiry@homepride.in, or apply via the Become Our Dealer page.',
  },
];

export default function FaqPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <main className="hp-faq-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="hp-faq-hero">
        <div className="hp-faq-container">
          <p className="hp-faq-eyebrow">Knowledge Base &amp; Technical Support</p>
          <h1>Frequently Asked Questions</h1>
          <div className="hp-faq-divider" aria-hidden="true" />
          <p className="hp-faq-lead">
            Practical answers from Home Pride Adhesive Pvt. Ltd. engineers on selecting the
            right tile adhesive, epoxy grout, waterproofing system, surface preparation,
            coverage estimation, and dealer partnerships.
          </p>
        </div>
      </section>

      <section className="hp-faq-body">
        <div className="hp-faq-container">
          <FaqAccordion faqs={FAQS} categories={FAQ_CATEGORIES} />

          <div className="hp-faq-cta-box">
            <div>
              <h2>Need Project-Specific Product Guidance?</h2>
              <p>
                Try our interactive Tile Adhesive Recommender and Coverage Calculators, or
                speak directly with our technical team on 1800111818.
              </p>
            </div>
            <div className="hp-faq-cta-actions">
              <Link href="/tile-adhesive-recommender" className="hp-faq-btn-primary">
                Adhesive Recommender
              </Link>
              <Link href="/tile-adhesive-homepride-contact-us" className="hp-faq-btn-secondary">
                Contact Technical Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
