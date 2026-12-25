import { buildPageMetadata } from "@/lib/seoHelper";
import JointFillerVisualizer from "@/components/JointFillerVisualizer/JointFillerVisualizer";

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata("/tgrout-filler-joint-visualizer", {
    title: "Tile Joint Filler Visualizer | Preview Grout colours Online",
  });
}

export default function GroutFillerJointVisualizerPage() {
  return (
    <>
      <JointFillerVisualizer />
    </>
  );
}
