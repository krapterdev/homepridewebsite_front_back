'use client';

import { usePathname } from 'next/navigation';
import { getSiteUrl } from '@/lib/siteUrl';

const SITE_URL = getSiteUrl();

const DEFAULT_ORG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Home Pride Adhesive Pvt. Ltd.',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.webp`,
  sameAs: ['https://www.facebook.com/HPAdhesive'],
};

function extractJsonLdBlocks(raw) {
  if (!raw || typeof raw !== 'string') return [];
  const trimmed = raw.trim();
  if (!trimmed) return [];

  // If the user pasted full <script type="application/ld+json">...</script> tags, extract inner JSON
  const scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
  const matches = [...trimmed.matchAll(scriptRegex)];
  if (matches.length > 0) {
    return matches.map((m) => m[1].trim()).filter(Boolean);
  }

  // Otherwise strip any stray <script> tags and return as a single block
  const cleaned = trimmed.replace(/<\/?script[^>]*>/gi, '').trim();
  return cleaned ? [cleaned] : [];
}

export default function SchemaInjector({ pageSeoList = [] }) {
  const pathname = usePathname() || '/';
  const match = pageSeoList.find((p) => p.pagePath === pathname);
  const blocks = extractJsonLdBlocks(match?.schemaJson);

  if (blocks.length === 0 && pathname === '/') {
    blocks.push(JSON.stringify(DEFAULT_ORG_SCHEMA));
  }

  if (blocks.length === 0) return null;

  return (
    <>
      {blocks.map((jsonLd, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
      ))}
    </>
  );
}
