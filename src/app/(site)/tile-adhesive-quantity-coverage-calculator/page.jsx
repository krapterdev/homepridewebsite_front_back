import CalculateAdhesivCoverage from '@/views/NavBar/tools/CalculateAdhesivCoverage';
import { buildPageMetadata } from '@/lib/seoHelper';

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata('/tile-adhesive-quantity-coverage-calculator', {
    title: 'Tile Adhesive Coverage Calculator | Home Pride',
  });
}

export default function AdhesiveCoveragePage() {
  return <CalculateAdhesivCoverage />;
}
