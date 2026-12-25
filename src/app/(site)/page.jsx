import { readCollection } from '@/lib/dataStore';
import { toBlogCards } from '@/lib/payloadTrim';
import { buildPageMetadata } from '@/lib/seoHelper';
import HeroSection from '@/components/HomePage/HeroSection';
import OurSolution from '@/components/HomePage/OurSolution';
import AboutCompany from '@/components/HomePage/AboutCompany';
import OurProjects from '@/components/HomePage/OurProjects';
import BeforeAfter from '@/components/HomePage/BeforeAfter';
import TileFiller from '@/components/HomePage/TileFiller';
import FindProduct from '@/components/HomePage/FindProduct';
import OurValues from '@/components/HomePage/OurValues';
import OurClients from '@/components/HomePage/OurClients';
import OurAds from '@/components/HomePage/OurAds';
import OurBlogs from '@/components/HomePage/OurBlogs';
import NewsLetter from '@/components/HomePage/NewsLetter';

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata('/', {
    title: 'Tile Adhesive Manufacturer in India | Home Pride',
    description:
      'Explore Home Pride tile adhesives, epoxy grout, waterproofing and construction chemicals for durable tile installation.',
  });
}

export default async function HomePage() {
  const [heroBanners, solutions, projects, clients, blogs] = await Promise.all([
    readCollection('heroBanners'),
    readCollection('solutions'),
    readCollection('projects'),
    readCollection('clients'),
    readCollection('blogs'),
  ]);

  return (
    <>
      <h1 className="hp-sr-only">Home Pride</h1>
      <HeroSection slides={heroBanners} />
      <OurSolution solutions={solutions} />
      <AboutCompany />
      <OurProjects projects={projects} />
      <BeforeAfter />
      <TileFiller />
      <FindProduct />
      <OurValues />
      <OurClients clients={clients} />
      <OurAds />
      <OurBlogs blogs={toBlogCards(blogs)} />
      <NewsLetter />
    </>
  );
}
