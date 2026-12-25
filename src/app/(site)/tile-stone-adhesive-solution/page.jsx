import Image from "next/image";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seoHelper";
import { readCollection } from "@/lib/dataStore";
import CategoryProductsTabs from "@/components/ProductsPage/CategoryProductsTabs";
import styles from "./page.module.css";

export const revalidate = 86400;

export async function generateMetadata() {
    return buildPageMetadata("/tile-stone-adhesive-solution", {
        title: "Tile Adhesive Manufacturers in India | Home Pride Tile Adhesive",
        description:
            "Home Pride Tile Adhesive is among leading tile adhesive manufacturers in India, offering tile fixing solutions for construction projects.",
    });
}

const features = [
    {
        title: "Professionalism",
        description: "Trusted Quality, Expert Performance Always.",
        icon: "diamond",
    },
    {
        title: "Experience & Skills",
        description: "Decades Of Excellence, Proven Results.",
        icon: "skills",
    },
    {
        title: "Customer Focus",
        description: "Your Satisfaction, Our Top Priority.",
        icon: "focus",
    },
];

function FeatureIcon({ type }) {
    if (type === "diamond") {
        return (
            <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M10 20h28l-14 19L10 20Z" />
                <path d="m10 20 7-9h14l7 9M17 11l7 28 7-28M10 20h28M24 4v3M14 6l2 3M34 6l-2 3" />
            </svg>
        );
    }

    if (type === "skills") {
        return (
            <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m24 15 14 7v13l-14 7-14-7V22l14-7Z" />
                <path d="m10 22 14 7 14-7M24 29v13M15 19l18 9M33 19l-18 9M24 4v5M11 8l4 4M37 8l-4 4" />
                <circle cx="24" cy="12" r="3" />
            </svg>
        );
    }

    return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M24 5v8M24 35v8M7 14l9 5M41 14l-9 5M7 34l9-5M41 34l-9-5" />
            <path d="m24 13 14 8v13l-14 8-14-8V21l14-8Z" />
            <path d="m10 21 14 8 14-8M24 29v13" />
        </svg>
    );
}

export default async function ViewDiscoverSolutions() {
    const products = await readCollection("products").catch(() => []);
    return (
        <main className={styles.page}>
            {/* 01 — Introduction: building photo and content */}
            <section className={styles.intro} aria-labelledby="tile-solution-title">
                <div className={styles.container}>
                    <div className={styles.introGrid}>
                        <div className={styles.introImage}>
                            <Image
                                src="/tile-solution/construction.webp"
                                alt="Modern multi-storey construction project with tower cranes"
                                fill
                                sizes="(max-width: 760px) 100vw, 50vw"
                                priority
                                unoptimized
                            />
                        </div>

                        <div className={styles.introContent}>
                            <h1 id="tile-solution-title">Tile Adhesive Solution</h1>
                            <p>
                                A Reliable <strong>Tile Adhesive Solution</strong> Ensures Strong Bonding
                                And Long-Lasting Tile Installation. Home Pride Tile Adhesive
                                Offers Advanced Solutions For Modern Construction Needs. Our
                                Products Support Residential, Commercial, And Industrial Projects.
                            </p>
                            <p>We Focus On Performance, Durability, And Ease Of Application.</p>
                            <Link className={styles.primaryButton} href="/shop">
                                VIEW PRODUCTS
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 02 — Dark feature strip */}
            <section className={styles.featuresSection} aria-label="Our core values">
                <div className={styles.container}>
                    <div className={styles.featureGrid}>
                        {features.map((feature) => (
                            <div className={styles.featureCard} key={feature.title}>
                                <div className={styles.featureIcon}>
                                    <FeatureIcon type={feature.icon} />
                                </div>
                                <div>
                                    <h2>{feature.title}</h2>
                                    <p>{feature.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 03 — Solutions + bedroom image + benefits + applications */}
            <section className={styles.solutionsSection} aria-label="Tile adhesive solutions and applications">
                <div className={styles.container}>
                    <div className={styles.solutionsTop}>
                        <div className={styles.solutionsCopy}>
                            <h2>Our Tile Solution Range</h2>
                            <p>Home Pride Tile Adhesive Provides Solutions For Different Tile Applications:</p>
                            <ol>
                                <li>Floor Adhesive Solution</li>
                                <li>Wall Adhesive Solution</li>
                                <li>Ceramic Adhesive Solution</li>
                                <li>Vitrified Adhesive Solution</li>
                                <li>Marble And Granite Adhesive Solution</li>
                            </ol>
                            <p>Each Product Meets Industry Standards.</p>
                        </div>
                        <div className={styles.roomImage}>
                            <Image
                                src="/tile-solution/bedroom.webp"
                                alt="Modern bedroom showing finished wall and floor tile surfaces"
                                fill
                                sizes="(max-width: 760px) 100vw, 50vw"
                                unoptimized
                            />
                        </div>
                    </div>

                    <div className={styles.solutionsBottom}>
                        <div>
                            <h2>Benefits Of Using Our Tile Adhesive Solution</h2>
                            <ol>
                                <li>Strong And Durable Bonding</li>
                                <li>Easy Mixing And Application</li>
                                <li>Reduced Material Wastage</li>
                                <li>Better Load-Bearing Performance</li>
                                <li>Long Service Life</li>
                            </ol>
                            <p>Our Solutions Support Efficient And Clean Tile Installation.</p>
                        </div>

                        <div>
                            <h2>Applications Of Tile Adhesive Solution</h2>
                            <p>Our Tile Solution Is Suitable For:</p>
                            <ol>
                                <li>Residential Buildings</li>
                                <li>Commercial Spaces</li>
                                <li>Industrial Areas</li>
                                <li>New Construction And Renovation Projects</li>
                            </ol>
                            <p>It Works Well On Concrete And Cement-Based Surfaces.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 04 — Dynamic category tabs + paginated products */}
            <section className={styles.productsSection} aria-label="Home Pride tile adhesive products">
                <CategoryProductsTabs products={products} defaultCategory="tile-adhesive" />
            </section>
        </main>
    );
}
