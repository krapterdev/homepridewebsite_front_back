import WallPlasterCalculator from '@/views/NavBar/tools/WallPlasterCalculator';
import { buildPageMetadata } from '@/lib/seoHelper';

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata('/wall-plaster-calculator', { title: 'Wall Plaster Calculator | Home Pride' });
}

export default function WallPlasterCalculatorPage() {
  return <WallPlasterCalculator />;
}
