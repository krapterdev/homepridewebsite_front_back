import { readCollection } from "@/lib/dataStore";
import { buildPageMetadata } from "@/lib/seoHelper";
import AboutPageContent from "@/components/AboutPage/AboutPage";

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata("/tile-adhesive-homepride-about", {
    title: "About HOME PRIDE | Tile Adhesive Manufacturers in India",
  });
}

export default async function AboutPage() {
  const clients = await readCollection("clients").catch(() => []);
  return <AboutPageContent clients={clients} />;
}
