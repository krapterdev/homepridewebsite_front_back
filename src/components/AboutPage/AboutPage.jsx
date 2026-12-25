import Link from "next/link";
import Image from "next/image";
import styles from "./AboutPage.module.css";
import PhilosophyCards from "./PhilosophyCards";
import OurClients from "@/components/HomePage/OurClients";
import { philosophies, stats, questions } from "./aboutData";

// Keeps existing CSS selector names from the previous React design,
// while ensuring Next.js CSS Modules isolate the About page styles.
const cx = (...names) => names.map((name) => styles[name]).filter(Boolean).join(" ");

function Eyebrow({ children }) {
  return <span className={cx("hp-about-eyebrow")}>[ {children} ]</span>;
}

function SectionTitle({ eyebrow, title, centered = false }) {
  return (
    <div className={cx("hp-about-section-title", centered && "hp-about-section-title--center")}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      <span className={cx("hp-about-title-rule")} aria-hidden="true" />
    </div>
  );
}

function AboutButton({ href, children }) {
  // Reuses your global button system if it is loaded in app/globals.css.
  // Local CTA CSS also supplies safe fallback sizing and visuals.
  return (
    <Link href={href} className={`hp-button hp-button--black hp-button--small ${cx("hp-about-cta")}`}>
      {children}
    </Link>
  );
}

export default function AboutPageContent({ clients = [] }) {
  return (
    <main className={cx("hp-about-page")}>
      {/* 01 · ABOUT INTRO */}
      <section className={cx("hp-about-section", "hp-about-intro")} aria-labelledby="hp-about-intro-heading">
        <div className={cx("hp-about-container", "hp-about-split")}>
          <div className={cx("hp-about-media", "hp-about-intro-media")}>
            <Image
              src="/about/completion.webp"
              alt="Tile installer fixing a large ceramic wall tile"
              width={1000}
              height={1000}
              sizes="(max-width: 760px) 100vw, 50vw"
              priority
            />
          </div>
          <div className={cx("hp-about-copy")}>
            <Eyebrow>About Us</Eyebrow>
            <h1 id="hp-about-intro-heading">About Home Pride Adhesive – Tile Adhesive Manufacturers</h1>
            <span className={cx("hp-about-title-rule")} aria-hidden="true" />
            <p>Home Pride Adhesive is a tile adhesive manufacturer in India. We provide tile and stone fixing solutions for residential, commercial and industrial applications.</p>
            <p>We design tile adhesive products with bonding performance and dependable application in mind, helping installers, contractors and homeowners choose solutions for their projects.</p>
            <AboutButton href="/shop">VIEW PRODUCTS</AboutButton>
          </div>
        </div>
      </section>

      {/* 02 · OUR PHILOSOPHY (interactive flip cards) */}
      <section className={cx("hp-about-section", "hp-about-philosophy")} aria-labelledby="hp-about-philosophy-heading">
        <div className={cx("hp-about-container")}>
          <div id="hp-about-philosophy-heading">
            <SectionTitle eyebrow="Company Strategy" title="Our Philosophy" centered />
          </div>
          <PhilosophyCards items={philosophies} />
        </div>
      </section>

      {/* 03 · INDIA PLANTS */}
      <section className={cx("hp-about-section", "hp-about-plants")} aria-labelledby="hp-about-plants-heading">
        <div className={cx("hp-about-container", "hp-about-split")}>
          <div className={cx("hp-about-media", "hp-about-map-media")}>
            <Image src="/about/map.webp" alt="HOME PRIDE manufacturing locations infographic for India" width={1000} height={1000} sizes="(max-width: 760px) 100vw, 50vw" />
          </div>
          <div className={cx("hp-about-copy")}>
            <Eyebrow>Our Services</Eyebrow>
            <h2 id="hp-about-plants-heading">Uniting India with Quality: Seven Plants, One Standard</h2>
            <span className={cx("hp-about-title-rule")} aria-hidden="true" />
            <p>HOME PRIDE brings together manufacturing capabilities and a growing distribution network across India, with an emphasis on consistent product quality and service.</p>
            <p>The accompanying map highlights the locations shown in the supplied HOME PRIDE reference material.</p>
            <AboutButton href="/tile-adhesive-manufacturing-plants-india">KNOW MORE</AboutButton>
          </div>
        </div>
      </section>

      {/* 04 · TILE ADHESIVE EXPERTISE */}
      <section className={cx("hp-about-section", "hp-about-expertise")} aria-labelledby="hp-about-expertise-heading">
        <div className={cx("hp-about-container", "hp-about-split", "hp-about-split--reverse")}>
          <div className={cx("hp-about-copy")}>
            <Eyebrow>Home Pride</Eyebrow>
            <h2 id="hp-about-expertise-heading">Expertise of Leading Tile Adhesive Manufacturers</h2>
            <span className={cx("hp-about-title-rule")} aria-hidden="true" />
            <p>Tile adhesives play an important role in construction quality. At HOME PRIDE, we focus on performance and consistency across tile and stone fixing applications.</p>
            <p>Our product range supports work with ceramic, vitrified, marble, granite and stone tiles. Select the appropriate grade according to the installation conditions.</p>
            <AboutButton href="/tile-adhesive-manufacturing-plants-india">KNOW MORE</AboutButton>
          </div>
          <div className={cx("hp-about-media", "hp-about-product-media")}>
            <Image src="/about/products.webp" alt="HOME PRIDE tile adhesive product bags" width={1536} height={1536} sizes="(max-width: 760px) 100vw, 45vw" />
          </div>
        </div>
      </section>

      {/* 05 · STATISTICS (reference figures; verify before production) */}
      <section className={cx("hp-about-statistics")} aria-label="HOME PRIDE at a glance">
        <div className={cx("hp-about-container", "hp-about-stats-grid")}>
          {stats.map((item) => (
            <div className={cx("hp-about-stat")} key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 06 · BRANDED CLIENTS */}
      <OurClients clients={clients} />

      {/* 07 · FROM CONCEPT TO COMPLETION */}
      <section className={cx("hp-about-section", "hp-about-process")} aria-labelledby="hp-about-process-heading">
        <div className={cx("hp-about-container", "hp-about-split")}>
          <div className={cx("hp-about-copy")}>
            <Eyebrow>How It Works</Eyebrow>
            <h2 id="hp-about-process-heading">From Concept to Completion</h2>
            <span className={cx("hp-about-title-rule")} aria-hidden="true" />
            <div className={cx("hp-about-faq")}>
              {questions.map((item, index) => (
                <details key={item.q} open={index === 0}>
                  <summary>{item.q}<span className={cx("hp-about-faq-plus")} aria-hidden="true" /></summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
          <div className={cx("hp-about-media", "hp-about-process-media")}>
            <Image src="/about/application.webp" alt="Tile adhesive being spread with a notched trowel" width={1000} height={1000} sizes="(max-width: 760px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      {/* 08 · WHY CHOOSE US */}
      <section className={cx("hp-about-section", "hp-about-why")} aria-labelledby="hp-about-why-heading">
        <div className={cx("hp-about-container", "hp-about-split")}>
          <div className={cx("hp-about-media", "hp-about-why-media")}>
            <Image src="/about/planning.webp" alt="Construction professional reviewing design plans on a computer" width={960} height={600} sizes="(max-width: 760px) 100vw, 50vw" />
          </div>
          <div className={cx("hp-about-copy")}>
            <h2 id="hp-about-why-heading">Why Choose Us as Your Tile Adhesive Manufacturer</h2>
            <span className={cx("hp-about-title-rule")} aria-hidden="true" />
            <ol className={cx("hp-about-why-list")}>
              <li>Strong and durable tile adhesive formulations</li>
              <li>Easy application for professionals</li>
              <li>Consistent manufacturing quality</li>
              <li>Suitable for floor and wall applications</li>
              <li>Trusted by builders and contractors</li>
            </ol>
            <p>We focus on long-term value and customer satisfaction.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
