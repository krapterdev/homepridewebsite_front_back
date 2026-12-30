import { query, hashPassword } from './db';

const ALLOWED_COLLECTIONS = new Set([
  'products',
  'categories',
  'blogs',
  'blogCategories',
  'projects',
  'heroBanners',
  'solutions',
  'clients',
  'colorShades',
  'pageSeo',
  'siteSettings',
  'seoRequests',
  'users',
  'submissions',
]);

const CACHEABLE_COLLECTIONS = new Set([
  'products',
  'categories',
  'blogs',
  'blogCategories',
  'projects',
  'heroBanners',
  'solutions',
  'clients',
  'colorShades',
  'pageSeo',
  'siteSettings',
]);

const CACHE_TTL_MS = 5 * 60 * 1000;
const collectionCache = new Map();
const inFlightCollections = new Map();
const settingCache = new Map();
const pageSeoCache = new Map();
let lastDbError = '';

export function getLastDbError() {
  return lastDbError;
}

function invalidateCollectionCache(name) {
  collectionCache.delete(name);
  if (name === 'pageSeo') pageSeoCache.clear();
  if (name === 'siteSettings') settingCache.clear();
}

export function isValidCollection(name) {
  return ALLOWED_COLLECTIONS.has(name);
}

function parseJson(val, fallback) {
  if (val === null || val === undefined || val === '') return fallback;
  if (typeof val === 'object') return val;
  if (typeof val === 'string') {
    try {
      return JSON.parse(val);
    } catch {
      return fallback;
    }
  }
  return fallback;
}

function toBool(val, defaultVal = true) {
  if (val === null || val === undefined) return defaultVal;
  if (typeof val === 'boolean') return val;
  return Number(val) !== 0;
}

function slugifySimple(val) {
  return String(val || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function mapProduct(r) {
  return {
    id: r.id,
    categorySlug: r.category_slug,
    slug: r.slug,
    name: r.name,
    shortDescription: r.short_description || '',
    description: r.description || '',
    images: parseJson(r.images, []),
    menuImage: r.menu_image || '',
    menuTitle: r.menu_title || '',
    imageAlts: parseJson(r.image_alts, []),
    features: parseJson(r.features, []),
    tags: parseJson(r.tags, []),
    skuNo: r.sku_no || '',
    tdsUrl: r.tds_url || '',
    additionalInfo: parseJson(r.additional_info, {}),
    popularity: r.popularity ?? 50,
    showInMenu: toBool(r.show_in_menu, true),
    seo: parseJson(r.seo, {}),
    createdAt: r.created_at,
  };
}

function mapBlog(r) {
  const catSlug = r.category_slug || slugifySimple(r.category) || 'blog';
  const parsedCats = parseJson(r.categories, []);
  const cats =
    Array.isArray(parsedCats) && parsedCats.length > 0
      ? parsedCats
      : [{ name: r.category || 'Blog', slug: catSlug }];
  const parsedTags = parseJson(r.tags, []);
  return {
    id: r.id,
    slug: r.slug,
    title: r.title,
    excerpt: r.excerpt || '',
    image: r.image || '',
    alt: r.alt || '',
    category: r.category || '',
    categorySlug: catSlug,
    categories: cats,
    tags: Array.isArray(parsedTags) ? parsedTags : [],
    date: r.date || '',
    author: r.author || 'Home Pride Team',
    content: r.content || '',
    seo: parseJson(r.seo, {}),
    createdAt: r.created_at,
  };
}

function mapBlogCategory(r) {
  return {
    id: r.id,
    name: r.name,
    slug: r.slug,
    description: r.description || '',
    sortOrder: r.sort_order ?? 0,
    seo: parseJson(r.seo, {}),
  };
}

function mapProject(r) {
  return {
    id: r.id,
    slug: r.slug,
    name: r.name,
    image: r.image || '',
    alt: r.alt || '',
    category: r.category || '',
    location: r.location || '',
    description: r.description || '',
    seo: parseJson(r.seo, {}),
  };
}

function mapBanner(r) {
  return {
    id: r.id,
    alt: r.alt || '',
    desktop: r.desktop || '',
    tablet: r.tablet || '',
    mobile: r.mobile || '',
    durationMs: r.duration_ms ?? 5000,
    sortOrder: r.sort_order ?? 1,
    isActive: toBool(r.is_active, true),
  };
}

function mapSolution(r) {
  return {
    id: r.id,
    title: r.title,
    image: r.image || '',
    alt: r.alt || '',
    description: r.description || '',
    href: r.href || '/',
    sortOrder: r.sort_order ?? 0,
  };
}

function mapClient(r) {
  return {
    id: r.id,
    name: r.name,
    image: r.image || '',
    alt: r.alt || '',
    sortOrder: r.sort_order ?? 0,
  };
}

function mapColorShade(r) {
  return {
    id: r.id,
    label: r.label,
    pdfUrl: r.pdf_url,
    sortOrder: r.sort_order ?? 0,
    isActive: toBool(r.is_active, true),
  };
}

function mapPageSeo(r) {
  return {
    id: r.id,
    pagePath: r.page_path,
    pageName: r.page_name,
    title: r.title || '',
    description: r.description || '',
    contentHtml: r.content_html || '',
    keywords: r.keywords || '',
    canonical: r.canonical || '',
    ogTitle: r.og_title || '',
    ogDescription: r.og_description || '',
    ogImage: r.og_image || '',
    twitterTitle: r.twitter_title || '',
    twitterDescription: r.twitter_description || '',
    twitterImage: r.twitter_image || '',
    schemaJson: r.schema_json || '',
    robots: r.robots || 'index, follow',
    updatedAt: r.updated_at,
  };
}

function mapCategory(r) {
  return {
    id: r.id,
    name: r.name,
    slug: r.slug,
    description: r.description || '',
    image: r.image || '',
    alt: r.alt || '',
    sortOrder: r.sort_order ?? 0,
    isActive: toBool(r.is_active, true),
    seo: parseJson(r.seo, {}),
  };
}

function mapSeoRequest(r) {
  return {
    id: r.id,
    targetType: r.target_type,
    targetId: r.target_id,
    targetLabel: r.target_label || '',
    proposedData: parseJson(r.proposed_data, {}),
    currentData: parseJson(r.current_data, {}),
    submittedBy: r.submitted_by,
    status: r.status,
    reviewedBy: r.reviewed_by || '',
    createdAt: r.created_at,
    reviewedAt: r.reviewed_at,
  };
}

async function fetchRowById(table, id) {
  const { rows } = await query(`SELECT * FROM ${table} WHERE id = ? LIMIT 1`, [id]);
  return rows[0] || null;
}

async function fetchCollectionFromDb(name) {
  switch (name) {
    case 'products': {
      const { rows } = await query(`SELECT * FROM products ORDER BY popularity ASC, created_at DESC`);
      return rows.map(mapProduct);
    }
    case 'categories': {
      const { rows } = await query(`SELECT * FROM product_categories ORDER BY sort_order ASC, name ASC`);
      return rows.map(mapCategory);
    }
    case 'siteSettings': {
      const { rows } = await query(
        `SELECT \`key\` AS id, \`key\`, value, updated_at AS updatedAt FROM site_settings ORDER BY \`key\` ASC`
      );
      return rows.map((r) => ({ ...r, value: parseJson(r.value, {}) }));
    }
    case 'blogs': {
      const { rows } = await query(`SELECT * FROM blogs ORDER BY date DESC, created_at DESC`);
      return rows.map(mapBlog);
    }
    case 'blogCategories': {
      const { rows } = await query(`SELECT * FROM blog_categories ORDER BY sort_order ASC, name ASC`);
      return rows.map(mapBlogCategory);
    }
    case 'projects': {
      const { rows } = await query(`SELECT * FROM projects ORDER BY created_at DESC`);
      return rows.map(mapProject);
    }
    case 'heroBanners': {
      const { rows } = await query(`SELECT * FROM hero_banners ORDER BY sort_order ASC, created_at DESC`);
      return rows.map(mapBanner);
    }
    case 'solutions': {
      const { rows } = await query(`SELECT * FROM solutions ORDER BY sort_order ASC`);
      return rows.map(mapSolution);
    }
    case 'clients': {
      const { rows } = await query(`SELECT * FROM clients ORDER BY sort_order ASC`);
      return rows.map(mapClient);
    }
    case 'colorShades': {
      const { rows } = await query(`SELECT * FROM color_shades ORDER BY sort_order ASC`);
      return rows.map(mapColorShade);
    }
    case 'pageSeo': {
      const { rows } = await query(`SELECT * FROM page_seo ORDER BY page_name ASC`);
      return rows.map(mapPageSeo);
    }
    case 'seoRequests': {
      const { rows } = await query(`SELECT * FROM seo_change_requests ORDER BY created_at DESC`);
      return rows.map(mapSeoRequest);
    }
    case 'users': {
      const { rows } = await query(`SELECT id, email, name, role, created_at FROM app_users ORDER BY created_at ASC`);
      return rows;
    }
    case 'submissions': {
      const { rows } = await query(
        `SELECT id, type, data, created_at AS createdAt FROM submissions ORDER BY created_at DESC`
      );
      return rows.map((r) => ({ ...r, data: parseJson(r.data, {}) }));
    }
    default:
      return [];
  }
}

export async function readCollection(name, options = {}) {
  if (!isValidCollection(name)) throw new Error(`Invalid collection: ${name}`);

  const bypassCache = Boolean(options?.bypassCache);
  const isCacheable = CACHEABLE_COLLECTIONS.has(name) && !bypassCache;
  const cached = isCacheable ? collectionCache.get(name) : null;
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return cached.data;
  }

  if (!bypassCache && inFlightCollections.has(name)) {
    return inFlightCollections.get(name);
  }

  const loadPromise = (async () => {
    try {
      const data = await fetchCollectionFromDb(name);
      lastDbError = '';
      if (CACHEABLE_COLLECTIONS.has(name)) {
        collectionCache.set(name, { data, ts: Date.now() });
      }
      return data;
    } catch (err) {
      lastDbError = String(err?.message || err);
      console.error(`[dataStore] readCollection(${name}) failed:`, lastDbError);
      if (!bypassCache && cached) return cached.data;
      return [];
    } finally {
      if (!bypassCache) {
        inFlightCollections.delete(name);
      }
    }
  })();

  if (!bypassCache) {
    inFlightCollections.set(name, loadPromise);
  }
  return loadPromise;
}

export async function getSiteSetting(key) {
  const cached = settingCache.get(key);
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return cached.data;
  }
  try {
    const { rows } = await query(`SELECT value FROM site_settings WHERE \`key\` = ? LIMIT 1`, [key]);
    const val = rows[0] ? parseJson(rows[0].value, null) : null;
    settingCache.set(key, { data: val, ts: Date.now() });
    return val;
  } catch (err) {
    console.error(`[dataStore] getSiteSetting(${key}) failed:`, err?.message || err);
    return cached ? cached.data : null;
  }
}

export async function saveSiteSetting(key, value) {
  await query(
    `INSERT INTO site_settings (\`key\`, value, updated_at)
     VALUES (?, ?, CURRENT_TIMESTAMP)
     ON DUPLICATE KEY UPDATE value = VALUES(value), updated_at = CURRENT_TIMESTAMP`,
    [key, JSON.stringify(value)]
  );
  const { rows } = await query(
    `SELECT \`key\` AS id, \`key\`, value, updated_at AS updatedAt FROM site_settings WHERE \`key\` = ? LIMIT 1`,
    [key]
  );
  settingCache.delete(key);
  collectionCache.delete('siteSettings');
  return rows[0] ? { ...rows[0], value: parseJson(rows[0].value, {}) } : { id: key, key, value };
}

export async function getPageSeoByPath(pagePath) {
  const cached = pageSeoCache.get(pagePath);
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return cached.data;
  }
  try {
    const { rows } = await query(`SELECT * FROM page_seo WHERE page_path = ? LIMIT 1`, [pagePath]);
    const val = rows[0] ? mapPageSeo(rows[0]) : null;
    pageSeoCache.set(pagePath, { data: val, ts: Date.now() });
    return val;
  } catch (err) {
    console.error(`[dataStore] getPageSeoByPath(${pagePath}) failed:`, err?.message || err);
    return cached ? cached.data : null;
  }
}

export async function createItem(name, payload) {
  invalidateCollectionCache(name);
  const id = payload.id || `${name}-${Date.now()}`;

  switch (name) {
    case 'products': {
      let nextPopularity = Number(payload.popularity);
      if (!Number.isFinite(nextPopularity) || nextPopularity <= 0) {
        const { rows: maxRows } = await query(`SELECT COALESCE(MAX(popularity), 0) + 1 AS next_sort FROM products`);
        nextPopularity = Number(maxRows[0]?.next_sort) || 1;
      }
      await query(
        `INSERT INTO products (id, category_slug, slug, name, short_description, description, images, menu_image, menu_title, image_alts, features, tags, sku_no, tds_url, additional_info, popularity, show_in_menu, seo)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          payload.categorySlug || 'tile-adhesive',
          payload.slug || id,
          payload.name || '',
          payload.shortDescription || '',
          payload.description || '',
          JSON.stringify(payload.images || []),
          payload.menuImage || '',
          payload.menuTitle || '',
          JSON.stringify(payload.imageAlts || []),
          JSON.stringify(payload.features || []),
          JSON.stringify(payload.tags || []),
          payload.skuNo || '',
          payload.tdsUrl || '',
          JSON.stringify(payload.additionalInfo || {}),
          nextPopularity,
          payload.showInMenu !== false ? 1 : 0,
          JSON.stringify(payload.seo || {}),
        ]
      );
      const row = await fetchRowById('products', id);
      invalidateCollectionCache(name);
      return row ? mapProduct(row) : null;
    }
    case 'categories': {
      throw new Error('Product categories are fixed to 7 and cannot be added.');
    }
    case 'blogCategories': {
      await query(
        `INSERT INTO blog_categories (id, name, slug, description, sort_order, seo)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
          id,
          payload.name || '',
          payload.slug || slugifySimple(payload.name) || id,
          payload.description || '',
          Number(payload.sortOrder) || 0,
          JSON.stringify(payload.seo || {}),
        ]
      );
      const row = await fetchRowById('blog_categories', id);
      return row ? mapBlogCategory(row) : null;
    }
    case 'siteSettings': {
      return saveSiteSetting(payload.key || id, payload.value ?? payload);
    }
    case 'blogs': {
      const catSlug = payload.categorySlug || slugifySimple(payload.category) || 'blog';
      const cats =
        Array.isArray(payload.categories) && payload.categories.length > 0
          ? payload.categories
          : [{ name: payload.category || 'Blog', slug: catSlug }];
      await query(
        `INSERT INTO blogs (id, slug, title, excerpt, image, alt, category, category_slug, categories, tags, date, author, content, seo)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          payload.slug || id,
          payload.title || '',
          payload.excerpt || '',
          payload.image || '',
          payload.alt || '',
          payload.category || cats[0]?.name || 'Tile Adhesive',
          catSlug,
          JSON.stringify(cats),
          JSON.stringify(Array.isArray(payload.tags) ? payload.tags : []),
          payload.date || new Date().toISOString().slice(0, 10),
          payload.author || 'Home Pride Team',
          payload.content || '',
          JSON.stringify(payload.seo || {}),
        ]
      );
      const row = await fetchRowById('blogs', id);
      invalidateCollectionCache(name);
      return row ? mapBlog(row) : null;
    }
    case 'projects': {
      await query(
        `INSERT INTO projects (id, slug, name, image, alt, category, location, description, seo)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          payload.slug || id,
          payload.name || '',
          payload.image || '',
          payload.alt || '',
          payload.category || 'Commercial',
          payload.location || '',
          payload.description || '',
          JSON.stringify(payload.seo || {}),
        ]
      );
      const row = await fetchRowById('projects', id);
      return row ? mapProject(row) : null;
    }
    case 'heroBanners': {
      await query(
        `INSERT INTO hero_banners (id, alt, desktop, tablet, mobile, duration_ms, sort_order, is_active)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          payload.alt || '',
          payload.desktop || '',
          payload.tablet || '',
          payload.mobile || '',
          Number(payload.durationMs) || 5000,
          Number(payload.sortOrder) || 1,
          payload.isActive !== false ? 1 : 0,
        ]
      );
      const row = await fetchRowById('hero_banners', id);
      return row ? mapBanner(row) : null;
    }
    case 'solutions': {
      await query(
        `INSERT INTO solutions (id, title, image, alt, description, href, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          payload.title || '',
          payload.image || '',
          payload.alt || '',
          payload.description || '',
          payload.href || '/',
          Number(payload.sortOrder) || 0,
        ]
      );
      const row = await fetchRowById('solutions', id);
      return row ? mapSolution(row) : null;
    }
    case 'clients': {
      await query(
        `INSERT INTO clients (id, name, image, alt, sort_order)
         VALUES (?, ?, ?, ?, ?)`,
        [id, payload.name || '', payload.image || '', payload.alt || '', Number(payload.sortOrder) || 0]
      );
      const row = await fetchRowById('clients', id);
      return row ? mapClient(row) : null;
    }
    case 'colorShades': {
      await query(
        `INSERT INTO color_shades (id, label, pdf_url, sort_order, is_active)
         VALUES (?, ?, ?, ?, ?)`,
        [
          id,
          payload.label || '',
          payload.pdfUrl || '',
          Number(payload.sortOrder) || 0,
          payload.isActive !== false ? 1 : 0,
        ]
      );
      const row = await fetchRowById('color_shades', id);
      return row ? mapColorShade(row) : null;
    }
    case 'pageSeo': {
      await query(
        `INSERT INTO page_seo (id, page_path, page_name, title, description, content_html, keywords, canonical, og_title, og_description, og_image, twitter_title, twitter_description, twitter_image, schema_json, robots)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          payload.pagePath || '/',
          payload.pageName || 'Custom Page',
          payload.title || '',
          payload.description || '',
          payload.contentHtml || '',
          payload.keywords || '',
          payload.canonical || payload.pagePath || '/',
          payload.ogTitle || '',
          payload.ogDescription || '',
          payload.ogImage || '',
          payload.twitterTitle || '',
          payload.twitterDescription || '',
          payload.twitterImage || '',
          payload.schemaJson || '',
          payload.robots || 'index, follow',
        ]
      );
      const row = await fetchRowById('page_seo', id);
      return row ? mapPageSeo(row) : null;
    }
    case 'users': {
      if (!payload.password) {
        throw new Error('Password is required to create a user.');
      }
      await query(
        `INSERT INTO app_users (id, email, name, password_hash, role)
         VALUES (?, ?, ?, ?, ?)`,
        [
          id,
          String(payload.email || '').trim().toLowerCase(),
          payload.name || 'SEO User',
          hashPassword(payload.password),
          payload.role === 'admin' ? 'admin' : 'seo',
        ]
      );
      const { rows } = await query(
        `SELECT id, email, name, role, created_at FROM app_users WHERE id = ? LIMIT 1`,
        [id]
      );
      return rows[0] || null;
    }
    case 'submissions': {
      await query(`INSERT INTO submissions (id, type, data) VALUES (?, ?, ?)`, [
        id,
        payload.type || 'contact',
        JSON.stringify(payload.data || payload),
      ]);
      const { rows } = await query(
        `SELECT id, type, data, created_at AS createdAt FROM submissions WHERE id = ? LIMIT 1`,
        [id]
      );
      return rows[0] ? { ...rows[0], data: parseJson(rows[0].data, {}) } : null;
    }
    default:
      throw new Error(`Unsupported create for ${name}`);
  }
}

export async function updateItem(name, id, payload) {
  invalidateCollectionCache(name);
  switch (name) {
    case 'products': {
      await query(
        `UPDATE products SET
          category_slug = COALESCE(?, category_slug),
          slug = COALESCE(?, slug),
          name = COALESCE(?, name),
          short_description = COALESCE(?, short_description),
          description = COALESCE(?, description),
          images = COALESCE(?, images),
          menu_image = COALESCE(?, menu_image),
          menu_title = COALESCE(?, menu_title),
          image_alts = COALESCE(?, image_alts),
          features = COALESCE(?, features),
          tags = COALESCE(?, tags),
          sku_no = COALESCE(?, sku_no),
          tds_url = COALESCE(?, tds_url),
          additional_info = COALESCE(?, additional_info),
          popularity = COALESCE(?, popularity),
          show_in_menu = COALESCE(?, show_in_menu),
          seo = COALESCE(?, seo),
          updated_at = CURRENT_TIMESTAMP
         WHERE id = ?`,
        [
          payload.categorySlug ?? null,
          payload.slug ?? null,
          payload.name ?? null,
          payload.shortDescription ?? null,
          payload.description ?? null,
          payload.images ? JSON.stringify(payload.images) : null,
          payload.menuImage ?? null,
          payload.menuTitle ?? null,
          payload.imageAlts ? JSON.stringify(payload.imageAlts) : null,
          payload.features ? JSON.stringify(payload.features) : null,
          payload.tags ? JSON.stringify(payload.tags) : null,
          payload.skuNo ?? null,
          payload.tdsUrl ?? null,
          payload.additionalInfo ? JSON.stringify(payload.additionalInfo) : null,
          payload.popularity !== undefined ? Number(payload.popularity) : null,
          payload.showInMenu !== undefined ? (payload.showInMenu ? 1 : 0) : null,
          payload.seo ? JSON.stringify(payload.seo) : null,
          id,
        ]
      );
      const row = await fetchRowById('products', id);
      invalidateCollectionCache(name);
      return row ? mapProduct(row) : null;
    }
    case 'categories': {
      await query(
        `UPDATE product_categories SET
          name = COALESCE(?, name),
          slug = COALESCE(?, slug),
          description = COALESCE(?, description),
          image = COALESCE(?, image),
          alt = COALESCE(?, alt),
          sort_order = COALESCE(?, sort_order),
          is_active = COALESCE(?, is_active),
          seo = COALESCE(?, seo)
         WHERE id = ?`,
        [
          payload.name ?? null,
          payload.slug ?? null,
          payload.description ?? null,
          payload.image ?? null,
          payload.alt ?? null,
          payload.sortOrder !== undefined ? Number(payload.sortOrder) : null,
          payload.isActive !== undefined ? (payload.isActive ? 1 : 0) : null,
          payload.seo ? JSON.stringify(payload.seo) : null,
          id,
        ]
      );
      const row = await fetchRowById('product_categories', id);
      return row ? mapCategory(row) : null;
    }
    case 'siteSettings': {
      return saveSiteSetting(id, payload.value ?? payload);
    }
    case 'blogCategories': {
      await query(
        `UPDATE blog_categories SET
          name = COALESCE(?, name),
          slug = COALESCE(?, slug),
          description = COALESCE(?, description),
          sort_order = COALESCE(?, sort_order),
          seo = COALESCE(?, seo)
         WHERE id = ?`,
        [
          payload.name ?? null,
          payload.slug ?? null,
          payload.description ?? null,
          payload.sortOrder !== undefined ? Number(payload.sortOrder) : null,
          payload.seo ? JSON.stringify(payload.seo) : null,
          id,
        ]
      );
      const row = await fetchRowById('blog_categories', id);
      return row ? mapBlogCategory(row) : null;
    }
    case 'blogs': {
      const catSlug = payload.categorySlug ?? (payload.category ? slugifySimple(payload.category) : null);
      await query(
        `UPDATE blogs SET
          slug = COALESCE(?, slug),
          title = COALESCE(?, title),
          excerpt = COALESCE(?, excerpt),
          image = COALESCE(?, image),
          alt = COALESCE(?, alt),
          category = COALESCE(?, category),
          category_slug = COALESCE(?, category_slug),
          categories = COALESCE(?, categories),
          tags = COALESCE(?, tags),
          date = COALESCE(?, date),
          author = COALESCE(?, author),
          content = COALESCE(?, content),
          seo = COALESCE(?, seo),
          updated_at = CURRENT_TIMESTAMP
         WHERE id = ?`,
        [
          payload.slug ?? null,
          payload.title ?? null,
          payload.excerpt ?? null,
          payload.image ?? null,
          payload.alt ?? null,
          payload.category ?? null,
          catSlug,
          payload.categories ? JSON.stringify(payload.categories) : null,
          payload.tags ? JSON.stringify(payload.tags) : null,
          payload.date ?? null,
          payload.author ?? null,
          payload.content ?? null,
          payload.seo ? JSON.stringify(payload.seo) : null,
          id,
        ]
      );
      const row = await fetchRowById('blogs', id);
      invalidateCollectionCache(name);
      return row ? mapBlog(row) : null;
    }
    case 'projects': {
      await query(
        `UPDATE projects SET
          slug = COALESCE(?, slug),
          name = COALESCE(?, name),
          image = COALESCE(?, image),
          alt = COALESCE(?, alt),
          category = COALESCE(?, category),
          location = COALESCE(?, location),
          description = COALESCE(?, description),
          seo = COALESCE(?, seo),
          updated_at = CURRENT_TIMESTAMP
         WHERE id = ?`,
        [
          payload.slug ?? null,
          payload.name ?? null,
          payload.image ?? null,
          payload.alt ?? null,
          payload.category ?? null,
          payload.location ?? null,
          payload.description ?? null,
          payload.seo ? JSON.stringify(payload.seo) : null,
          id,
        ]
      );
      const row = await fetchRowById('projects', id);
      return row ? mapProject(row) : null;
    }
    case 'heroBanners': {
      await query(
        `UPDATE hero_banners SET
          alt = COALESCE(?, alt),
          desktop = COALESCE(?, desktop),
          tablet = COALESCE(?, tablet),
          mobile = COALESCE(?, mobile),
          duration_ms = COALESCE(?, duration_ms),
          sort_order = COALESCE(?, sort_order),
          is_active = COALESCE(?, is_active)
         WHERE id = ?`,
        [
          payload.alt ?? null,
          payload.desktop ?? null,
          payload.tablet ?? null,
          payload.mobile ?? null,
          payload.durationMs !== undefined ? Number(payload.durationMs) : null,
          payload.sortOrder !== undefined ? Number(payload.sortOrder) : null,
          payload.isActive !== undefined ? (payload.isActive ? 1 : 0) : null,
          id,
        ]
      );
      const row = await fetchRowById('hero_banners', id);
      return row ? mapBanner(row) : null;
    }
    case 'solutions': {
      await query(
        `UPDATE solutions SET title = COALESCE(?, title), image = COALESCE(?, image), alt = COALESCE(?, alt), description = COALESCE(?, description), href = COALESCE(?, href), sort_order = COALESCE(?, sort_order) WHERE id = ?`,
        [
          payload.title ?? null,
          payload.image ?? null,
          payload.alt ?? null,
          payload.description ?? null,
          payload.href ?? null,
          payload.sortOrder !== undefined ? Number(payload.sortOrder) : null,
          id,
        ]
      );
      const row = await fetchRowById('solutions', id);
      return row ? mapSolution(row) : null;
    }
    case 'clients': {
      await query(
        `UPDATE clients SET name = COALESCE(?, name), image = COALESCE(?, image), alt = COALESCE(?, alt), sort_order = COALESCE(?, sort_order) WHERE id = ?`,
        [
          payload.name ?? null,
          payload.image ?? null,
          payload.alt ?? null,
          payload.sortOrder !== undefined ? Number(payload.sortOrder) : null,
          id,
        ]
      );
      const row = await fetchRowById('clients', id);
      return row ? mapClient(row) : null;
    }
    case 'colorShades': {
      await query(
        `UPDATE color_shades SET label = COALESCE(?, label), pdf_url = COALESCE(?, pdf_url), sort_order = COALESCE(?, sort_order), is_active = COALESCE(?, is_active) WHERE id = ?`,
        [
          payload.label ?? null,
          payload.pdfUrl ?? null,
          payload.sortOrder !== undefined ? Number(payload.sortOrder) : null,
          payload.isActive !== undefined ? (payload.isActive ? 1 : 0) : null,
          id,
        ]
      );
      const row = await fetchRowById('color_shades', id);
      return row ? mapColorShade(row) : null;
    }
    case 'pageSeo': {
      await query(
        `UPDATE page_seo SET
          page_path = COALESCE(?, page_path),
          page_name = COALESCE(?, page_name),
          title = COALESCE(?, title),
          description = COALESCE(?, description),
          content_html = COALESCE(?, content_html),
          keywords = COALESCE(?, keywords),
          canonical = COALESCE(?, canonical),
          og_title = COALESCE(?, og_title),
          og_description = COALESCE(?, og_description),
          og_image = COALESCE(?, og_image),
          twitter_title = COALESCE(?, twitter_title),
          twitter_description = COALESCE(?, twitter_description),
          twitter_image = COALESCE(?, twitter_image),
          schema_json = COALESCE(?, schema_json),
          robots = COALESCE(?, robots),
          updated_at = CURRENT_TIMESTAMP
         WHERE id = ?`,
        [
          payload.pagePath ?? null,
          payload.pageName ?? null,
          payload.title ?? null,
          payload.description ?? null,
          payload.contentHtml ?? null,
          payload.keywords ?? null,
          payload.canonical ?? null,
          payload.ogTitle ?? null,
          payload.ogDescription ?? null,
          payload.ogImage ?? null,
          payload.twitterTitle ?? null,
          payload.twitterDescription ?? null,
          payload.twitterImage ?? null,
          payload.schemaJson ?? null,
          payload.robots ?? null,
          id,
        ]
      );
      const row = await fetchRowById('page_seo', id);
      return row ? mapPageSeo(row) : null;
    }
    case 'users': {
      if (payload.password) {
        await query(
          `UPDATE app_users SET
            email = COALESCE(?, email),
            name = COALESCE(?, name),
            password_hash = ?,
            role = COALESCE(?, role)
           WHERE id = ?`,
          [
            payload.email ? String(payload.email).trim().toLowerCase() : null,
            payload.name ?? null,
            hashPassword(payload.password),
            payload.role ?? null,
            id,
          ]
        );
      } else {
        await query(
          `UPDATE app_users SET
            email = COALESCE(?, email),
            name = COALESCE(?, name),
            role = COALESCE(?, role)
           WHERE id = ?`,
          [
            payload.email ? String(payload.email).trim().toLowerCase() : null,
            payload.name ?? null,
            payload.role ?? null,
            id,
          ]
        );
      }
      const { rows } = await query(
        `SELECT id, email, name, role, created_at FROM app_users WHERE id = ? LIMIT 1`,
        [id]
      );
      return rows[0] || null;
    }
    default:
      throw new Error(`Unsupported update for ${name}`);
  }
}

export async function deleteItem(name, id) {
  invalidateCollectionCache(name);
  if (name === 'categories') {
    throw new Error('Product categories are fixed to 7 and cannot be deleted.');
  }
  const tableMap = {
    products: 'products',
    categories: 'product_categories',
    blogs: 'blogs',
    blogCategories: 'blog_categories',
    projects: 'projects',
    heroBanners: 'hero_banners',
    solutions: 'solutions',
    clients: 'clients',
    colorShades: 'color_shades',
    pageSeo: 'page_seo',
    siteSettings: 'site_settings',
    seoRequests: 'seo_change_requests',
    users: 'app_users',
    submissions: 'submissions',
  };
  const table = tableMap[name];
  if (!table) throw new Error(`Unsupported delete for ${name}`);
  const keyCol = name === 'siteSettings' ? '`key`' : 'id';
  const result = await query(`DELETE FROM ${table} WHERE ${keyCol} = ?`, [id]);
  invalidateCollectionCache(name);
  return result.rowCount > 0;
}

export async function createSeoRequest({
  targetType,
  targetId,
  targetLabel,
  proposedData,
  currentData,
  submittedBy,
}) {
  invalidateCollectionCache('seoRequests');
  const id = `seoreq-${Date.now()}`;
  await query(
    `INSERT INTO seo_change_requests (id, target_type, target_id, target_label, proposed_data, current_data, submitted_by, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')`,
    [
      id,
      targetType,
      targetId,
      targetLabel || '',
      JSON.stringify(proposedData),
      JSON.stringify(currentData || {}),
      submittedBy,
    ]
  );
  const row = await fetchRowById('seo_change_requests', id);
  return row ? mapSeoRequest(row) : null;
}

export async function reviewSeoRequest(id, action, reviewerEmail) {
  invalidateCollectionCache('seoRequests');
  const row = await fetchRowById('seo_change_requests', id);
  if (!row) return null;
  const req = mapSeoRequest(row);

  if (action === 'approve') {
    if (req.targetType === 'pageSeo') {
      if (req.targetId === 'new') {
        await createItem('pageSeo', req.proposedData);
      } else {
        await updateItem('pageSeo', req.targetId, req.proposedData);
      }
    } else if (req.targetType === 'products') {
      await updateItem('products', req.targetId, {
        seo: req.proposedData.seo,
        imageAlts: req.proposedData.imageAlts,
      });
    } else if (req.targetType === 'projects') {
      await updateItem('projects', req.targetId, {
        seo: req.proposedData.seo,
        alt: req.proposedData.alt,
      });
    } else if (req.targetType === 'siteSettings') {
      await saveSiteSetting(req.targetId, req.proposedData.value ?? req.proposedData);
    }
  }

  const newStatus = action === 'approve' ? 'approved' : 'rejected';
  await query(
    `UPDATE seo_change_requests SET status = ?, reviewed_by = ?, reviewed_at = CURRENT_TIMESTAMP WHERE id = ?`,
    [newStatus, reviewerEmail, id]
  );
  const updated = await fetchRowById('seo_change_requests', id);
  invalidateCollectionCache('seoRequests');
  return updated ? mapSeoRequest(updated) : null;
}
