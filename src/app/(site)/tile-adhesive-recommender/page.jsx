import TileAdhesiveRecommender from '@/views/NavBar/tools/TileAdhesiveRecommender';
import { buildPageMetadata } from '@/lib/seoHelper';
import { getToolProductsConfig } from '@/lib/toolProducts';

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata('/tile-adhesive-recommender', { title: 'Tile Adhesive Recommender | Home Pride' });
}

export default async function TileAdhesiveRecommenderPage() {
  const toolProducts = await getToolProductsConfig();
  return <TileAdhesiveRecommender toolProducts={toolProducts} />;
}
