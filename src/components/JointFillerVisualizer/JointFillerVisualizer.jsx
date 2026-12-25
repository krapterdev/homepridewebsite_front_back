import Image from "next/image";
import styles from "./JointFillerVisualizer.module.css";

const benefits = [
  "Real-Time Color Preview",
  "Better Shade Selection",
  "Reduces Rework And Wastage",
  "Easy To Use Interface",
  "Suitable For Professionals And Homeowners",
];

const audiences = [
  "Interior Designers",
  "Tile Installers",
  "Architects",
  "Builders",
  "Homeowners",
];

// The current Home Pride website's verified working visualizer URL.
// Replace with your new Next.js visualizer route when that tool is migrated.
export default function JointFillerVisualizer({
  visualizerHref = "/tile-joint-grout-visualizer",
  imageSrc = "/grout-filler/joint-filler-visualizer.webp",
}) {
  const opensExternal = /^https?:\/\//i.test(visualizerHref);

  return (
    <section
      className={styles.section}
      aria-labelledby="joint-filler-visualizer-heading"
    >
      {/* Section 1: Intro text + provided image */}
      <div className={`${styles.container} ${styles.intro}`}>
        <div className={styles.introGrid}>
          <div className={styles.introContent}>
            <h1 className={styles.pageHeading} id="joint-filler-visualizer-heading">
              Tile Joint Filler Visualizer
            </h1>

            <p>
              <strong>Tile Joint Filler Visualizer</strong> Helps Users Preview
              Grout And Joint Filler Colors Before Application. It Shows How
              Different Shades Look With Tiles. This Tool Supports Confident
              Design Decisions.
            </p>
            <p>It Improves Planning Accuracy.</p>

            <h2 className={styles.subHeading}>What Is Joint Filler Visualizer</h2>
            <p>
              Joint Filler Visualizer Is An Online Preview Tool. It Allows Users
              To Test Joint Filler Colors Virtually. The Tool Helps Match Grout
              Shades With Tile Designs.
            </p>
            <p>It Reduces Color Selection Mistakes.</p>

            <a
              href={visualizerHref}
              className={styles.useNowButton}
              target={opensExternal ? "_blank" : undefined}
              rel={opensExternal ? "noopener noreferrer" : undefined}
              aria-label="Use the tile joint filler visualizer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-3 3-3-3 3-3Z" />
                <path d="m15 15 6 6" />
                <path d="m18 13 3-3" />
                <path d="m3 3 6 6" />
              </svg>
              <span>Use Now</span>
            </a>
          </div>

          <div className={styles.visual}>
            <Image
              src={imageSrc}
              alt="Grout being applied between tiles with a hand float"
              width={1200}
              height={600}
              sizes="(max-width: 900px) 100vw, 50vw"
              className={styles.visualImage}
              priority
            />
          </div>
        </div>
      </div>

      {/* Reference screenshot has a dashed horizontal separator */}
      <div className={styles.separator} aria-hidden="true" />

      {/* Section 2: Benefits + audience columns */}
      <div className={`${styles.container} ${styles.information}`}>
        <div className={styles.infoGrid}>
          <section aria-labelledby="joint-filler-benefits">
            <h2 className={styles.infoHeading} id="joint-filler-benefits">
              Benefits of Joint Filler Visualizer
            </h2>
            <p>Using This Visualizer Offers Many Benefits:</p>
            <ol className={styles.numberedList}>
              {benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
            <p>It Enhances Customer Satisfaction.</p>
          </section>

          <section aria-labelledby="joint-filler-audience">
            <h2 className={styles.infoHeading} id="joint-filler-audience">
              Who Can Use This Tool
            </h2>
            <p>Joint Filler Visualizer Is Ideal For:</p>
            <ol className={styles.numberedList}>
              {audiences.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
            <p>It Suits All Design Planning Needs.</p>
          </section>
        </div>
      </div>
    </section>
  );
}
