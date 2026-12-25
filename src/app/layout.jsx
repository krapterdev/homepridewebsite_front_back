import { Abel, Raleway } from 'next/font/google';
import { getSiteUrl } from '@/lib/siteUrl';
import '../index.css';

const abel = Abel({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-abel',
});

const raleway = Raleway({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-raleway',
});

const SITE_URL = getSiteUrl();

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Home Pride | Tile Adhesive Manufacturer in India',
  description:
    'Home Pride Adhesive Pvt. Ltd. offers premium tile adhesive, epoxy grout, waterproofing and construction chemical solutions for long-lasting performance.',
  icons: {
    icon: '/favicon.webp',
  },
  openGraph: {
    locale: 'en_US',
    type: 'website',
    title: 'Home Pride Adhesives – Tile Adhesive, Epoxy Grout & Waterproofing',
    description:
      'Home Pride Adhesive Pvt. Ltd. offers premium tile adhesive, epoxy grout, waterproofing and construction chemical solutions for long-lasting performance.',
    url: `${SITE_URL}/`,
    siteName:
      'Home Pride Adhesive Pvt. Ltd. | Best Tile Adhesive, Wall Putty & Waterproofing Solutions in India',
    images: [
      {
        url: `${SITE_URL}/logo.webp`,
        width: 1200,
        height: 630,
        type: 'image/webp',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@HPAdhesive',
    title: 'Home Pride Adhesives – Tile Adhesive & Waterproofing Solutions',
    description:
      'Premium tile adhesive, epoxy grout, waterproofing and construction chemical solutions by Home Pride Adhesive Pvt. Ltd.',
    images: [`${SITE_URL}/logo.webp`],
  },
  other: {
    'article:publisher': 'https://www.facebook.com/HPAdhesive',
    'article:modified_time': '2026-12-10T05:41:00+00:00',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${abel.variable} ${raleway.variable}`}>
      <body>{children}</body>
    </html>
  );
}
