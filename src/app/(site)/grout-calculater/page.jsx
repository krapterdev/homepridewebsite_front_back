import GroutCalculator from '@/views/NavBar/tools/GroutCalculator';
import { buildPageMetadata } from '@/lib/seoHelper';
import { getToolProductsConfig } from '@/lib/toolProducts';

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata('/grout-calculater', { title: 'Grout Calculator | Home Pride' });
}

export default async function GroutCalculatorPage() {
  const toolProducts = await getToolProductsConfig();
  return <GroutCalculator toolProducts={toolProducts} />;
}
