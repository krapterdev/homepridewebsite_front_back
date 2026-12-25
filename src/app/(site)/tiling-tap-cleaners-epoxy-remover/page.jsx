import Image from "next/image";
import { readCollection } from "@/lib/dataStore";
import CategoryProductsTabs from "@/components/ProductsPage/CategoryProductsTabs";
import styles from "./page.module.css";

export const revalidate = 86400;

// This is a Next.js Server Component; no image imports or "use client" needed.
export default async function EpoxyRemoverChemical() {
  const products = await readCollection("products").catch(() => []);

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        {/* SECTION 1: INTRODUCTION */}
        <section className={styles.intro} aria-labelledby="epoxy-remover-title">
          <div className={styles.introContent}>
            <h1 id="epoxy-remover-title" className={styles.pageTitle}>
              Epoxy Remover Chemical
            </h1>
            <span className={styles.titleLine} aria-hidden="true" />

            <p>
              <strong>Epoxy Remover Chemical</strong> Helps Remove Hardened
              Epoxy Residue From Tile Surfaces. It Cleans Epoxy Grout Stains
              Without Damaging Tiles. This Product Supports Easy Surface
              Restoration After Epoxy Application.
            </p>
            <p>It Ensures Clean And Professional Results.</p>

            <h2>What Is Epoxy Remover</h2>
            <p>
              Epoxy Remover Is A Cleaning Solution. It Breaks Down Cured
              Epoxy Material On Tiles And Joints. The Remover Makes
              Cleaning Faster And Easier.
            </p>
            <p>It Reduces Manual Scraping Work.</p>
          </div>

          <div className={styles.introImage}>
            <Image
              src="/epoxy-remover/cleaning-tiles.webp"
              alt="Gloved hand cleaning a tiled wall with a cloth"
              width={717}
              height={571}
              className={styles.coverImage}
              priority
              sizes="(max-width: 760px) 100vw, 50vw"
            />
          </div>
        </section>

        {/* SECTION 2: DYNAMIC CATEGORY TABS + PRODUCTS */}
        <section
          className={styles.productsSection}
          aria-label="Home Pride tile and surface cleaning products"
        >
          <CategoryProductsTabs products={products} defaultCategory="cleaner" />
        </section>

        {/* SECTION 3: BENEFITS AND APPLICATIONS */}
        <section className={styles.details} aria-label="Epoxy remover benefits and applications">
          <div className={styles.detailColumn}>
            <h2>Benefits Of Using Epoxy Remover</h2>
            <ol>
              <li>Using An Epoxy Remover Offers Several Advantages:</li>
              <li>Removes Hardened Epoxy Residue</li>
              <li>Protects Tile Surface Finish</li>
              <li>Saves Time And Effort</li>
              <li>Easy To Apply</li>
              <li>Suitable For Professional Use</li>
              <li>It Delivers Effective Cleaning Performance.</li>
            </ol>
          </div>

          <div className={styles.detailColumn}>
            <h2>Applications Of Epoxy Remover</h2>
            <p>Epoxy Remover Is Suitable For:</p>
            <ol>
              <li>Removing Epoxy Grout Residue</li>
              <li>Cleaning Tiles After Epoxy Work</li>
              <li>Floor And Wall Tile Surfaces</li>
              <li>Residential And Commercial Projects</li>
              <li>Maintenance And Renovation Jobs</li>
            </ol>
            <p>It Supports Multiple Cleaning Needs.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
