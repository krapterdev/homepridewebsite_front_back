import { readCollection } from '@/lib/dataStore';
import { buildPageMetadata } from '@/lib/seoHelper';
import ProductsGrid from '@/components/ProductsPage/ProductsGrid';

export const revalidate = 86400;

export async function generateMetadata({ params }) {
  const { brandSlug } = await params;
  const label = brandSlug.toLowerCase() === 'homepride' ? 'Home Pride' : brandSlug.replace(/-/g, ' ');
  return buildPageMetadata(`/brand/${brandSlug}`, {
    title: `${label} Products | Home Pride`,
    description:
      'Home Pride is a trusted name in premium construction solutions, known for quality and innovation in products like home pride tile adhesive and home pride chemical formulations.',
  });
}

export default async function BrandProductsPage({ params }) {
  const { brandSlug } = await params;
  const products = await readCollection('products');
  const brandTitle =
    brandSlug.toLowerCase() === 'homepride' ? 'Home Pride' : brandSlug.replace(/-/g, ' ');

  return (
    <main>
      <section
        style={{
          maxWidth: 1240,
          margin: '0 auto',
          padding: '44px 20px 16px',
          fontFamily: "'Raleway', sans-serif",
          color: '#374151',
          lineHeight: 1.75,
        }}
      >
        <h1
          style={{
            fontFamily: "'Abel', sans-serif",
            fontSize: 'clamp(28px, 3.8vw, 42px)',
            margin: '0 0 18px',
            color: '#111827',
            textTransform: 'capitalize',
          }}
        >
          {brandTitle}
        </h1>
        <p style={{ margin: '0 0 14px' }}>
          Home Pride is a trusted name in premium construction solutions, known for quality and innovation in products like home pride tile adhesive and home pride chemical formulations. For decades, Home Pride has delivered reliable and advanced building materials across residential and commercial projects. Whether you are fixing tiles on a wall or preparing surfaces for finishing, Home Pride products deliver performance you can rely on.
        </p>
        <p style={{ margin: '0 0 14px' }}>
          The home pride tile adhesive range is engineered to provide excellent bonding strength for ceramic, vitrified, and stone tiles. This tile adhesive offers superior workability and flexibility, making installation faster and more efficient. Additionally, the consistency and quality of tile adhesive from Home Pride ensure fewer cracks and longer life for tiled surfaces. As a result, contractors and homeowners trust Home Pride for strong and long-lasting tile fixing solutions.
        </p>
        <p style={{ margin: '0 0 14px' }}>
          In addition to tile adhesives, home pride chemical solutions cover a wide range of construction needs. These include sealers, densifiers, epoxy products, and specialised additives designed to enhance the performance of basic building materials. The home pride chemical lineup is formulated with modern construction requirements in mind, ensuring every product meets high durability, water resistance, and surface performance standards.
        </p>
        <p style={{ margin: '0 0 14px' }}>
          Understanding product cost is essential for planning. For example, knowing the home pride chemical price 20kg helps builders estimate project budgets accurately. The home pride chemical price 20kg remains competitive while delivering high quality and consistency. Many clients choose Home Pride not only for performance but also for value, as the pricing aligns with the durability and long-term performance of the products.
        </p>
        <p style={{ margin: 0 }}>
          Overall, Home Pride stands out in the market for tile adhesive, chemical solutions, and value-driven pricing. When you choose Home Pride, you choose quality, reliability, and innovation in building materials.
        </p>
      </section>

      <ProductsGrid categorySlug="" products={products} />
    </main>
  );
}
