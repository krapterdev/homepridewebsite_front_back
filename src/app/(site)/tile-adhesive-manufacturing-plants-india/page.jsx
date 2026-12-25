import Image from "next/image";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seoHelper";
import styles from "./page.module.css";

export async function generateMetadata() {
  return buildPageMetadata("/tile-adhesive-manufacturing-plants-india", {
    title: "Tile Adhesive Manufacturers in India | Home Pride Tile Adhesive",
    description:
      "Home Pride Tile Adhesive is among leading tile adhesive manufacturers in India, offering tile fixing solutions for construction projects.",
  });
}

export default async function ManufacturerPlantsPage({ searchParams }) {
  const params = await searchParams;
  const categorySlug =
    typeof params?.category === "string" ? params.category : "";

  return (
    <main className={styles.page} data-category={categorySlug || undefined}>
      {/* SECTION 01 — INDIA PLANTS MAP + INTRODUCTION */}
      <section className={styles.introSection} aria-labelledby="manufacturers-title">
        <div className={`${styles.container} ${styles.introGrid}`}>
          <div className={styles.mapImageWrap}>
            <Image
              src="/aboutusimg/Map.webp"
              alt="Map graphic showing Home Pride's seven plants across India"
              width={1000}
              height={1000}
              priority
              sizes="(max-width: 760px) 92vw, (max-width: 1024px) 48vw, 46vw"
              className={styles.mapImage}
            />
          </div>

          <div className={styles.introContent}>
            <h1 id="manufacturers-title" className={styles.mainHeading}>
              Tile Adhesive Manufacturers In India
            </h1>
            <div className={styles.headingRule} aria-hidden="true" />
            <p>
              Tile Adhesive Manufacturers In India Play A Key Role In Modern
              Construction. Home Pride Tile Adhesive Is Among The Trusted
              Manufacturers In The Industry. We Produce High-Quality Tile
              Adhesive Products For Residential And Commercial Projects.
            </p>
            <p>Our Solutions Support Strong And Durable Tile Installation.</p>
            <Link href="/tile-adhesive-homepride-about" className={styles.knowMoreButton}>
              KNOW MORE
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 02 — MANUFACTURING BENEFITS + PRODUCT RANGE */}
      <section className={styles.redSection} aria-label="Tile adhesive manufacturing information">
        <div className={`${styles.container} ${styles.redGrid}`}>
          <div className={styles.redColumn}>
            <div className={styles.infoBlock}>
              <h2>Leading Tile Adhesive Manufacturers</h2>
              <p>
                India Has A Growing Demand For Reliable Tile Fixing Solutions.
                Tile Adhesive Manufacturers Focus On Performance And Quality.
                Home Pride Tile Adhesive Meets These Requirements Through
                Controlled Manufacturing And Testing.
              </p>
              <p>We Supply Products That Suit Indian Site Conditions.</p>
            </div>

            <div className={styles.infoBlock}>
              <h2>Why Choose Home Pride Tile Adhesive</h2>
              <p>
                Home Pride Tile Adhesive Focuses On Quality And Performance.
                We Follow Strict Quality Control Standards. Builders And
                Contractors Trust Our Products For Dependable Results.
              </p>
              <p>We Aim To Grow As A Reliable Indian Manufacturer.</p>
            </div>
          </div>

          <div className={styles.redColumn}>
            <div className={styles.infoBlock}>
              <h2>Our Tile Adhesive Product Range</h2>
              <p>As One Of The Tile Adhesive Manufacturers In India, We Offer:</p>
              <ul className={styles.cleanList}>
                <li>Tile Adhesive For Floor And Wall Tiles</li>
                <li>Tile Adhesive For Ceramic And Vitrified Tiles</li>
                <li>Tile Adhesive For Marble And Granite Tiles</li>
              </ul>
              <p>Our Products Deliver Consistent Bonding Strength.</p>
            </div>

            <div className={styles.infoBlock}>
              <h2>Why Choose Indian Tile Adhesive Manufacturers</h2>
              <p>Choosing Tile Adhesive Manufacturers Offers Several Advantages:</p>
              <ul className={styles.cleanList}>
                <li>Products Designed For Indian Climate</li>
                <li>Easy Availability And Supply</li>
                <li>Cost-Effective Solutions</li>
                <li>Local Technical Support</li>
              </ul>
              <p>Indian Manufacturers Ensure Practical And Reliable Products.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — APPLICATIONS + REFERENCE IMAGE */}
      <section className={styles.applicationsSection} aria-labelledby="applications-title">
        <div className={`${styles.container} ${styles.applicationsGrid}`}>
          <div className={styles.applicationsContent}>
            <h2 id="applications-title">Applications Of Our Tile Adhesive</h2>
            <p>Our Tile Adhesive Products Are Suitable For:</p>
            <ul className={styles.cleanList}>
              <li>Residential Buildings</li>
              <li>Commercial Spaces</li>
              <li>Industrial Areas</li>
              <li>New Construction And Renovation Projects</li>
            </ul>
            <p>They Support Long-Lasting Tile Installation.</p>
          </div>

          <div className={styles.applicationImageWrap}>
            <Image
              src="/plant.webp"
              alt="Industrial facility image from the supplied design reference"
              width={608}
              height={602}
              sizes="(max-width: 760px) 92vw, (max-width: 1024px) 47vw, 46vw"
              className={styles.applicationImage}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
