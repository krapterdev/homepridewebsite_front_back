import { getPageSeoByPath } from './dataStore';
import { getSiteUrl } from './siteUrl';

export const SITE_URL = getSiteUrl();
export const DEFAULT_ROBOTS_TAG =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

export function parseRobotsTag(robotsStr) {
  const raw = String(robotsStr || DEFAULT_ROBOTS_TAG).toLowerCase();
  const noindex = raw.includes('noindex');
  const nofollow = raw.includes('nofollow');
  const maxImageMatch = raw.match(/max-image-preview:\s*(none|standard|large)/);
  const maxSnippetMatch = raw.match(/max-snippet:\s*(-?\d+)/);
  const maxVideoMatch = raw.match(/max-video-preview:\s*(-?\d+)/);

  return {
    index: !noindex,
    follow: !nofollow,
    googleBot: {
      index: !noindex,
      follow: !nofollow,
      'max-image-preview': maxImageMatch ? maxImageMatch[1] : 'large',
      'max-snippet': maxSnippetMatch ? Number(maxSnippetMatch[1]) : -1,
      'max-video-preview': maxVideoMatch ? Number(maxVideoMatch[1]) : -1,
    },
  };
}
const DEFAULT_OG_TITLE = 'Home Pride Adhesives – Tile Adhesive, Epoxy Grout & Waterproofing';
const DEFAULT_OG_DESC =
  'Home Pride Adhesive Pvt. Ltd. offers premium tile adhesive, epoxy grout, waterproofing and construction chemical solutions for long-lasting performance.';
const DEFAULT_SITE_NAME =
  'Home Pride Adhesive Pvt. Ltd. | Best Tile Adhesive, Wall Putty & Waterproofing Solutions in India';
const DEFAULT_OG_IMAGE = `${SITE_URL}/logo.webp`;
const DEFAULT_TWITTER_TITLE = 'Home Pride Adhesives – Tile Adhesive & Waterproofing Solutions';
const DEFAULT_TWITTER_DESC =
  'Premium tile adhesive, epoxy grout, waterproofing and construction chemical solutions by Home Pride Adhesive Pvt. Ltd.';
const DEFAULT_TWITTER_IMAGE = `${SITE_URL}/logo.webp`;

export async function buildPageMetadata(pagePath, fallback = {}) {
  let seo = null;
  try {
    seo = await getPageSeoByPath(pagePath);
  } catch {
    seo = null;
  }

  const normalizedPath = pagePath?.startsWith('/') ? pagePath : `/${pagePath || ''}`;
  const fullUrl = `${SITE_URL}${normalizedPath === '/' ? '/' : normalizedPath}`;
  const title = seo?.title || fallback.title || DEFAULT_OG_TITLE;
  const description = seo?.description || fallback.description || DEFAULT_OG_DESC;
  const ogImage = seo?.ogImage || DEFAULT_OG_IMAGE;
  const twitterImage = seo?.twitterImage || DEFAULT_TWITTER_IMAGE;
  const modifiedTime = seo?.updatedAt
    ? new Date(seo.updatedAt).toISOString()
    : '2026-12-10T05:41:00+00:00';

  return {
    title,
    description,
    keywords: seo?.keywords || undefined,
    robots: parseRobotsTag(seo?.robots),
    alternates: {
      canonical: seo?.canonical
        ? seo.canonical.startsWith('http')
          ? seo.canonical.replace(/^https?:\/\/(?:www\.)?homepride\.in/i, SITE_URL)
          : `${SITE_URL}${seo.canonical.startsWith('/') ? '' : '/'}${seo.canonical}`
        : fullUrl,
    },
    openGraph: {
      locale: 'en_US',
      type: 'website',
      title: seo?.ogTitle || seo?.title || fallback.title || DEFAULT_OG_TITLE,
      description: seo?.ogDescription || seo?.description || fallback.description || DEFAULT_OG_DESC,
      url: fullUrl,
      siteName: DEFAULT_SITE_NAME,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          type: 'image/webp',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@HPAdhesive',
      title: seo?.twitterTitle || seo?.title || fallback.title || DEFAULT_TWITTER_TITLE,
      description: seo?.twitterDescription || seo?.description || fallback.description || DEFAULT_TWITTER_DESC,
      images: [twitterImage],
    },
    other: {
      'article:publisher': 'https://www.facebook.com/HPAdhesive',
      'article:modified_time': modifiedTime,
    },
  };
}
