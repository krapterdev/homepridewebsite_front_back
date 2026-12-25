import VisitDetailPage from '@/views/NavBar/tools/VisitDetailPage';
import { buildPageMetadata } from '@/lib/seoHelper';

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata('/best-tile-adhesive', { title: 'Best Tile Adhesive | Home Pride' });
}

export default function BestTileAdhesivePage() {
  return <VisitDetailPage />;
}
