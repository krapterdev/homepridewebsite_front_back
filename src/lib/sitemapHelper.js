import legacyData from './legacySitemapUrls.json';
import { getSiteSetting, readCollection } from './dataStore';
import { getProductCategoryUrlSlug } from './productUrl';
import { getSiteUrl } from './siteUrl';

export function getSiteOrigin(request) {
  const envUrl = (process.env.NEXT_PUBLIC_SITE_URL || '').replace(/\/+$/, '');
  try {
    const fwdHost =
      request?.headers?.get?.('x-forwarded-host') ||
      request?.headers?.get?.('host') ||
      '';
    if (fwdHost && !fwdHost.includes('localhost') && !fwdHost.startsWith('127.0.0.1')) {
      if (envUrl && !envUrl.includes('localhost') && !envUrl.includes('127.0.0.1')) {
        return envUrl;
      }
      const fwdProto = request?.headers?.get?.('x-forwarded-proto') || 'https';
      return `${fwdProto}://${fwdHost}`;
    }
  } catch {
    // Fallback below
  }
  if (envUrl) {
    return envUrl;
  }
  try {
    const url = new URL(request.url);
    return url.origin;
  } catch {
    return getSiteUrl();
  }
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function normalizeUrl(rawLoc, origin) {
  return String(rawLoc || '').replace(/^https?:\/\/homepride\.in/i, origin);
}

const SITEMAP_CACHE_HEADERS = {
  'Content-Type': 'application/xml; charset=utf-8',
  'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
  'CDN-Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
  'Vercel-CDN-Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
};

export async function renderSitemapIndex(request) {
  const origin = getSiteOrigin(request);
  const sitemaps = [
    ...(legacyData['all urls - sitemap_index.xml'] || []),
    { loc: `${origin}/project-sitemap.xml`, lastmod: new Date().toISOString() },
  ];

  const seen = new Set();
  const entries = [];
  for (const item of sitemaps) {
    const loc = normalizeUrl(item.loc, origin);
    if (seen.has(loc)) continue;
    seen.add(loc);
    entries.push(
      `  <sitemap>\n    <loc>${escapeXml(loc)}</loc>${item.lastmod ? `\n    <lastmod>${escapeXml(item.lastmod)}</lastmod>` : ''}\n  </sitemap>`
    );
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</sitemapindex>\n`;

  return new Response(xml, { headers: SITEMAP_CACHE_HEADERS });
}

export async function renderSubSitemap(sitemapName, request) {
  const origin = getSiteOrigin(request);
  const legacyEntries = legacyData[sitemapName] || [];
  const merged = new Map();

  for (const item of legacyEntries) {
    const loc = normalizeUrl(item.loc, origin);
    merged.set(loc, item.lastmod || '');
  }

  try {
    const config = (await getSiteSetting('sitemap_config')) || {};
    if (sitemapName === 'product-sitemap.xml' && config.autoIncludeProducts !== false) {
      const products = await readCollection('products');
      for (const p of products) {
        const loc = `${origin}/product/${encodeURIComponent(getProductCategoryUrlSlug(p.categorySlug))}/${encodeURIComponent(p.slug)}`;
        merged.set(loc, new Date().toISOString());
      }
      merged.set(`${origin}/products`, new Date().toISOString());
    } else if (sitemapName === 'product_cat-sitemap.xml' && config.autoIncludeCategories !== false) {
      const categories = await readCollection('categories');
      for (const c of categories) {
        if (c.isActive !== false) {
          merged.set(`${origin}/product-category/${encodeURIComponent(c.slug)}`, new Date().toISOString());
        }
      }
    } else if (sitemapName === 'post-sitemap.xml' && config.autoIncludeBlogs !== false) {
      const blogs = await readCollection('blogs');
      for (const b of blogs) {
        const leafCat = String(b.categorySlug || 'blog').split('/').filter(Boolean).pop() || 'blog';
        const loc = `${origin}/${encodeURIComponent(leafCat)}/${encodeURIComponent(b.slug)}`;
        merged.set(loc, b.date ? new Date(b.date).toISOString() : new Date().toISOString());
      }
      merged.set(`${origin}/tile-adhesive-latest-product-trending-information`, new Date().toISOString());
    } else if (sitemapName === 'category-sitemap.xml') {
      const blogCats = await readCollection('blogCategories');
      for (const c of blogCats) {
        if (c.slug) {
          merged.set(`${origin}/category/${c.slug}`, new Date().toISOString());
        }
      }
    } else if (sitemapName === 'post_tag-sitemap.xml') {
      const blogs = await readCollection('blogs');
      for (const b of blogs) {
        if (Array.isArray(b.tags)) {
          for (const t of b.tags) {
            const ts = String(t || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
            if (ts) merged.set(`${origin}/tag/${encodeURIComponent(ts)}`, new Date().toISOString());
          }
        }
      }
    } else if (sitemapName === 'product_tag-sitemap.xml') {
      const products = await readCollection('products');
      for (const p of products) {
        if (Array.isArray(p.tags)) {
          for (const t of p.tags) {
            const ts = String(t || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
            if (ts) merged.set(`${origin}/product-tag/${encodeURIComponent(ts)}`, new Date().toISOString());
          }
        }
      }
    } else if (sitemapName === 'project-sitemap.xml' && config.autoIncludeProjects !== false) {
      const projects = await readCollection('projects');
      merged.set(`${origin}/projects`, new Date().toISOString());
      for (const proj of projects) {
        const loc = `${origin}/projects/${encodeURIComponent(proj.slug)}`;
        merged.set(loc, new Date().toISOString());
      }
    } else if (sitemapName === 'page-sitemap.xml') {
      const pages = await readCollection('pageSeo');
      for (const pg of pages) {
        const path = pg.pagePath?.startsWith('/') ? pg.pagePath : `/${pg.pagePath || ''}`;
        merged.set(`${origin}${path}`, new Date().toISOString());
      }
      if (Array.isArray(config.extraUrls)) {
        for (const extra of config.extraUrls) {
          const clean = String(extra || '').trim();
          if (clean) {
            merged.set(clean.startsWith('http') ? clean : `${origin}${clean.startsWith('/') ? '' : '/'}${clean}`, new Date().toISOString());
          }
        }
      }
    }
  } catch {
    // Serve legacy entries if DB query fails
  }

  const urlNodes = Array.from(merged.entries()).map(
    ([loc, lastmod]) =>
      `  <url>\n    <loc>${escapeXml(loc)}</loc>${lastmod ? `\n    <lastmod>${escapeXml(lastmod)}</lastmod>` : ''}\n  </url>`
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlNodes.join('\n')}\n</urlset>\n`;

  return new Response(xml, { headers: SITEMAP_CACHE_HEADERS });
}
