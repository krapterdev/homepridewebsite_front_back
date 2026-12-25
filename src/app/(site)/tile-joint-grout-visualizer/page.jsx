import TileJointVisualizer from '@/views/NavBar/tools/TileJointVisualizer';
import { buildPageMetadata } from '@/lib/seoHelper';

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata('/tile-joint-grout-visualizer', { title: 'Tile Joint Grout Visualizer | Home Pride' });
}

export default function TileJointVisualizerPage() {
  return <TileJointVisualizer />;
}
