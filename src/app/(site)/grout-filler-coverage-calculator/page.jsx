import CalculateJointFillerCoverage from '@/views/NavBar/tools/CalculateJointFillerCoverage';
import { buildPageMetadata } from '@/lib/seoHelper';
import { getToolProductsConfig } from '@/lib/toolProducts';

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata('/grout-filler-coverage-calculator', {
    title: 'Grout Filler Coverage Calculator | Home Pride',
  });
}

export default async function JointFillerCoveragePage() {
  const toolProducts = await getToolProductsConfig();
  return <CalculateJointFillerCoverage toolProducts={toolProducts} />;
}
