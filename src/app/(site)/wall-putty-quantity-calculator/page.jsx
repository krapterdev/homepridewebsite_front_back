import WallPuttyCalculator from '@/views/NavBar/tools/WallPuttyCalculator';
import { buildPageMetadata } from '@/lib/seoHelper';
import { getToolProductsConfig } from '@/lib/toolProducts';

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata('/wall-putty-quantity-calculator', { title: 'Wall Putty Quantity Calculator | Home Pride' });
}

export default async function WallPuttyCalculatorPage() {
  const toolProducts = await getToolProductsConfig();
  return <WallPuttyCalculator toolProducts={toolProducts} />;
}
