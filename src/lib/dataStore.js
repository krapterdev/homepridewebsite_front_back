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

function mapProduct(r) {
  return {
    id: r.id,
    categorySlug: r.category_slug,
    slug: r.slug,
    name: r.name,
    shortDescription: r.short_description,
    description: r.description,
    images: r.images || [],
    menuImage: r.menu_image || '',
    menuTitle: r.menu_title || '',
    imageAlts: r.image_alts || [],
    features: r.features || [],
    tags: r.tags || [],
    skuNo: r.sku_no,
    tdsUrl: r.tds_url,
    additionalInfo: r.additional_info || {},
    popularity: r.popularity ?? 50,
    showInMenu: r.show_in_menu !== false,
    seo: r.seo || {},
    createdAt: r.created_at,
  };
}

function slugifySimple(val) {
  return String(val || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function mapBlog(r) {
  const catSlug = r.category_slug || slugifySimple(r.category) || 'blog';
  const cats = Array.isArray(r.categories) && r.categories.length > 0
    ? r.categories
    : [{ name: r.category || 'Blog', slug: catSlug }];
  return {
    id: r.id,
    slug: r.slug,
    title: r.title,
    excerpt: r.excerpt,
    image: r.image,
    alt: r.alt,
    category: r.category,
    categorySlug: catSlug,
    categories: cats,
    tags: Array.isArray(r.tags) ? r.tags : [],
    date: r.date,
    author: r.author,
    content: r.content,
    seo: r.seo || {},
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
    seo: r.seo || {},
  };
}

function mapProject(r) {
  return {
    id: r.id,
    slug: r.slug,
    name: r.name,
    image: r.image,
    alt: r.alt,
    category: r.category,
    location: r.location,
    description: r.description,
    seo: r.seo || {},
  };
}

function mapBanner(r) {
  return {
    id: r.id,
    alt: r.alt,
    desktop: r.desktop,
    tablet: r.tablet,
    mobile: r.mobile,
    durationMs: r.duration_ms ?? 5000,
    sortOrder: r.sort_order ?? 1,
    isActive: r.is_active !== false,
  };
}

function mapSolution(r) {
  return {
    id: r.id,
    title: r.title,
    image: r.image,
    alt: r.alt,
    description: r.description,
    href: r.href,
    sortOrder: r.sort_order ?? 0,
  };
}

function mapClient(r) {
  return {
    id: r.id,
    name: r.name,
    image: r.image,
    alt: r.alt,
    sortOrder: r.sort_order ?? 0,
  };
}

function mapColorShade(r) {
  return {
    id: r.id,
    label: r.label,
    pdfUrl: r.pdf_url,
    sortOrder: r.sort_order ?? 0,
    isActive: r.is_active !== false,
  };
}

function mapPageSeo(r) {
  return {
    id: r.id,
    pagePath: r.page_path,
    pageName: r.page_name,
    title: r.title,
    description: r.description,
    contentHtml: r.content_html || '',
    keywords: r.keywords,
    canonical: r.canonical,
    ogTitle: r.og_title,
    ogDescription: r.og_description,
    ogImage: r.og_image,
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
    description: r.description,
    image: r.image,
    alt: r.alt,
    sortOrder: r.sort_order ?? 0,
    isActive: r.is_active !== false,
    seo: r.seo || {},
  };
}

function mapSeoRequest(r) {
  return {
    id: r.id,
    targetType: r.target_type,
    targetId: r.target_id,
    targetLabel: r.target_label,
    proposedData: r.proposed_data || {},
    currentData: r.current_data || {},
    submittedBy: r.submitted_by,
    status: r.status,
    reviewedBy: r.reviewed_by,
    createdAt: r.created_at,
    reviewedAt: r.reviewed_at,
  };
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
      const { rows } = await query(`SELECT key AS id, key, value, updated_at AS "updatedAt" FROM site_settings ORDER BY key ASC`);
      return rows;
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
      const { rows } = await query(`SELECT id, type, data, created_at AS "createdAt" FROM submissions ORDER BY created_at DESC`);
      return rows;
    }
    default:
      return [];
  }
}

export async function readCollection(name) {
  if (!isValidCollection(name)) throw new Error(`Invalid collection: ${name}`);

  const isCacheable = CACHEABLE_COLLECTIONS.has(name);
  const cached = isCacheable ? collectionCache.get(name) : null;
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return cached.data;
  }

  try {
    const data = await fetchCollectionFromDb(name);
    lastDbError = '';
    if (isCacheable) {
      collectionCache.set(name, { data, ts: Date.now() });
    }
    return data;
  } catch (err) {
    lastDbError = String(err?.message || err);
    console.error(`[dataStore] readCollection(${name}) failed:`, lastDbError);
    if (cached) return cached.data;
    return [];
  }
}

export async function getSiteSetting(key) {
  const cached = settingCache.get(key);
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return cached.data;
  }
  try {
    const { rows } = await query(`SELECT value FROM site_settings WHERE key = $1 LIMIT 1`, [key]);
    const val = rows[0]?.value || null;
    settingCache.set(key, { data: val, ts: Date.now() });
    return val;
  } catch (err) {
    console.error(`[dataStore] getSiteSetting(${key}) failed:`, err?.message || err);
    return cached ? cached.data : null;
  }
}

export async function saveSiteSetting(key, value) {
  const { rows } = await query(
    `INSERT INTO site_settings (key, value, updated_at)
     VALUES ($1, $2::jsonb, now())
     ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()
     RETURNING key AS id, key, value, updated_at AS "updatedAt"`,
    [key, JSON.stringify(value)]
  );
  settingCache.delete(key);
  collectionCache.delete('siteSettings');
  return rows[0];
}

export async function getPageSeoByPath(pagePath) {
  const cached = pageSeoCache.get(pagePath);
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return cached.data;
  }
  try {
    const { rows } = await query(`SELECT * FROM page_seo WHERE page_path = $1 LIMIT 1`, [pagePath]);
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
      const { rows } = await query(
        `INSERT INTO products (id, category_slug, slug, name, short_description, description, images, menu_image, menu_title, image_alts, features, tags, sku_no, tds_url, additional_info, popularity, show_in_menu, seo)
         VALUES ($1,$2,$3,$4,$5,$6,$7::jsonb,$8,$9,$10::jsonb,$11::jsonb,$12::jsonb,$13,$14,$15::jsonb,$16,$17,$18::jsonb)
         RETURNING *`,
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
          payload.showInMenu !== false,
          JSON.stringify(payload.seo || {}),
        ]
      );
      return mapProduct(rows[0]);
    }
    case 'categories': {
      throw new Error('Product categories are fixed to 7 and cannot be added.');
    }
    case 'blogCategories': {
      const { rows } = await query(
        `INSERT INTO blog_categories (id, name, slug, description, sort_order, seo)
         VALUES ($1,$2,$3,$4,$5,$6::jsonb) RETURNING *`,
        [
          id,
          payload.name || '',
          payload.slug || slugifySimple(payload.name) || id,
          payload.description || '',
          Number(payload.sortOrder) || 0,
          JSON.stringify(payload.seo || {}),
        ]
      );
      return mapBlogCategory(rows[0]);
    }
    case 'siteSettings': {
      return saveSiteSetting(payload.key || id, payload.value ?? payload);
    }
    case 'blogs': {
      const catSlug = payload.categorySlug || slugifySimple(payload.category) || 'blog';
      const cats = Array.isArray(payload.categories) && payload.categories.length > 0
        ? payload.categories
        : [{ name: payload.category || 'Blog', slug: catSlug }];
      const { rows } = await query(
        `INSERT INTO blogs (id, slug, title, excerpt, image, alt, category, category_slug, categories, tags, date, author, content, seo)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb,$10::jsonb,$11,$12,$13,$14::jsonb)
         RETURNING *`,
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
      return mapBlog(rows[0]);
    }
    case 'projects': {
      const { rows } = await query(
        `INSERT INTO projects (id, slug, name, image, alt, category, location, description, seo)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb)
         RETURNING *`,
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
      return mapProject(rows[0]);
    }
    case 'heroBanners': {
      const { rows } = await query(
        `INSERT INTO hero_banners (id, alt, desktop, tablet, mobile, duration_ms, sort_order, is_active)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
         RETURNING *`,
        [
          id,
          payload.alt || '',
          payload.desktop || '',
          payload.tablet || '',
          payload.mobile || '',
          Number(payload.durationMs) || 5000,
          Number(payload.sortOrder) || 1,
          payload.isActive !== false,
        ]
      );
      return mapBanner(rows[0]);
    }
    case 'solutions': {
      const { rows } = await query(
        `INSERT INTO solutions (id, title, image, alt, description, href, sort_order)
         VALUES ($1,$2,$3,$4,$5,$6,$7)
         RETURNING *`,
        [id, payload.title || '', payload.image || '', payload.alt || '', payload.description || '', payload.href || '/', Number(payload.sortOrder) || 0]
      );
      return mapSolution(rows[0]);
    }
    case 'clients': {
      const { rows } = await query(
        `INSERT INTO clients (id, name, image, alt, sort_order)
         VALUES ($1,$2,$3,$4,$5)
         RETURNING *`,
        [id, payload.name || '', payload.image || '', payload.alt || '', Number(payload.sortOrder) || 0]
      );
      return mapClient(rows[0]);
    }
    case 'colorShades': {
      const { rows } = await query(
        `INSERT INTO color_shades (id, label, pdf_url, sort_order, is_active)
         VALUES ($1,$2,$3,$4,$5)
         RETURNING *`,
        [id, payload.label || '', payload.pdfUrl || '', Number(payload.sortOrder) || 0, payload.isActive !== false]
      );
      return mapColorShade(rows[0]);
    }
    case 'pageSeo': {
      const { rows } = await query(
        `INSERT INTO page_seo (id, page_path, page_name, title, description, keywords, canonical, og_title, og_description, og_image, twitter_title, twitter_description, twitter_image, schema_json, robots)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
         RETURNING *`,
        [
          id,
          payload.pagePath || '/',
          payload.pageName || 'Custom Page',
          payload.title || '',
          payload.description || '',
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
      return mapPageSeo(rows[0]);
    }
    case 'users': {
      const { rows } = await query(
        `INSERT INTO app_users (id, email, name, password_hash, role)
         VALUES ($1,$2,$3,$4,$5)
         RETURNING id, email, name, role, created_at`,
        [
          id,
          String(payload.email || '').trim().toLowerCase(),
          payload.name || 'SEO User',
          hashPassword(payload.password || 'Seo@12345'),
          payload.role === 'admin' ? 'admin' : 'seo',
        ]
      );
      return rows[0];
    }
    case 'submissions': {
      const { rows } = await query(
        `INSERT INTO submissions (id, type, data) VALUES ($1,$2,$3::jsonb) RETURNING id, type, data, created_at AS "createdAt"`,
        [id, payload.type || 'contact', JSON.stringify(payload.data || payload)]
      );
      return rows[0];
    }
    default:
      throw new Error(`Unsupported create for ${name}`);
  }
}

export async function updateItem(name, id, payload) {
  invalidateCollectionCache(name);
  switch (name) {
    case 'products': {
      const { rows } = await query(
        `UPDATE products SET
          category_slug = COALESCE($2, category_slug),
          slug = COALESCE($3, slug),
          name = COALESCE($4, name),
          short_description = COALESCE($5, short_description),
          description = COALESCE($6, description),
          images = COALESCE($7::jsonb, images),
          menu_image = COALESCE($8, menu_image),
          menu_title = COALESCE($9, menu_title),
          image_alts = COALESCE($10::jsonb, image_alts),
          features = COALESCE($11::jsonb, features),
          tags = COALESCE($12::jsonb, tags),
          sku_no = COALESCE($13, sku_no),
          tds_url = COALESCE($14, tds_url),
          additional_info = COALESCE($15::jsonb, additional_info),
          popularity = COALESCE($16, popularity),
          show_in_menu = COALESCE($17, show_in_menu),
          seo = COALESCE($18::jsonb, seo),
          updated_at = now()
         WHERE id = $1 RETURNING *`,
        [
          id,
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
          payload.showInMenu !== undefined ? Boolean(payload.showInMenu) : null,
          payload.seo ? JSON.stringify(payload.seo) : null,
        ]
      );
      return rows[0] ? mapProduct(rows[0]) : null;
    }
    case 'categories': {
      const { rows } = await query(
        `UPDATE product_categories SET
          name = COALESCE($2, name),
          slug = COALESCE($3, slug),
          description = COALESCE($4, description),
          image = COALESCE($5, image),
          alt = COALESCE($6, alt),
          sort_order = COALESCE($7, sort_order),
          is_active = COALESCE($8, is_active),
          seo = COALESCE($9::jsonb, seo)
         WHERE id = $1 RETURNING *`,
        [
          id,
          payload.name ?? null,
          payload.slug ?? null,
          payload.description ?? null,
          payload.image ?? null,
          payload.alt ?? null,
          payload.sortOrder !== undefined ? Number(payload.sortOrder) : null,
          payload.isActive !== undefined ? Boolean(payload.isActive) : null,
          payload.seo ? JSON.stringify(payload.seo) : null,
        ]
      );
      return rows[0] ? mapCategory(rows[0]) : null;
    }
    case 'siteSettings': {
      return saveSiteSetting(id, payload.value ?? payload);
    }
    case 'blogCategories': {
      const { rows } = await query(
        `UPDATE blog_categories SET
          name = COALESCE($2, name),
          slug = COALESCE($3, slug),
          description = COALESCE($4, description),
          sort_order = COALESCE($5, sort_order),
          seo = COALESCE($6::jsonb, seo)
         WHERE id = $1 RETURNING *`,
        [
          id,
          payload.name ?? null,
          payload.slug ?? null,
          payload.description ?? null,
          payload.sortOrder !== undefined ? Number(payload.sortOrder) : null,
          payload.seo ? JSON.stringify(payload.seo) : null,
        ]
      );
      return rows[0] ? mapBlogCategory(rows[0]) : null;
    }
    case 'blogs': {
      const catSlug = payload.categorySlug ?? (payload.category ? slugifySimple(payload.category) : null);
      const { rows } = await query(
        `UPDATE blogs SET
          slug = COALESCE($2, slug),
          title = COALESCE($3, title),
          excerpt = COALESCE($4, excerpt),
          image = COALESCE($5, image),
          alt = COALESCE($6, alt),
          category = COALESCE($7, category),
          category_slug = COALESCE($8, category_slug),
          categories = COALESCE($9::jsonb, categories),
          tags = COALESCE($10::jsonb, tags),
          date = COALESCE($11, date),
          author = COALESCE($12, author),
          content = COALESCE($13, content),
          seo = COALESCE($14::jsonb, seo),
          updated_at = now()
         WHERE id = $1 RETURNING *`,
        [
          id,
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
        ]
      );
      return rows[0] ? mapBlog(rows[0]) : null;
    }
    case 'projects': {
      const { rows } = await query(
        `UPDATE projects SET
          slug = COALESCE($2, slug),
          name = COALESCE($3, name),
          image = COALESCE($4, image),
          alt = COALESCE($5, alt),
          category = COALESCE($6, category),
          location = COALESCE($7, location),
          description = COALESCE($8, description),
          seo = COALESCE($9::jsonb, seo),
          updated_at = now()
         WHERE id = $1 RETURNING *`,
        [
          id,
          payload.slug ?? null,
          payload.name ?? null,
          payload.image ?? null,
          payload.alt ?? null,
          payload.category ?? null,
          payload.location ?? null,
          payload.description ?? null,
          payload.seo ? JSON.stringify(payload.seo) : null,
        ]
      );
      return rows[0] ? mapProject(rows[0]) : null;
    }
    case 'heroBanners': {
      const { rows } = await query(
        `UPDATE hero_banners SET
          alt = COALESCE($2, alt),
          desktop = COALESCE($3, desktop),
          tablet = COALESCE($4, tablet),
          mobile = COALESCE($5, mobile),
          duration_ms = COALESCE($6, duration_ms),
          sort_order = COALESCE($7, sort_order),
          is_active = COALESCE($8, is_active)
         WHERE id = $1 RETURNING *`,
        [
          id,
          payload.alt ?? null,
          payload.desktop ?? null,
          payload.tablet ?? null,
          payload.mobile ?? null,
          payload.durationMs !== undefined ? Number(payload.durationMs) : null,
          payload.sortOrder !== undefined ? Number(payload.sortOrder) : null,
          payload.isActive !== undefined ? Boolean(payload.isActive) : null,
        ]
      );
      return rows[0] ? mapBanner(rows[0]) : null;
    }
    case 'solutions': {
      const { rows } = await query(
        `UPDATE solutions SET title = COALESCE($2, title), image = COALESCE($3, image), alt = COALESCE($4, alt), description = COALESCE($5, description), href = COALESCE($6, href), sort_order = COALESCE($7, sort_order) WHERE id = $1 RETURNING *`,
        [id, payload.title ?? null, payload.image ?? null, payload.alt ?? null, payload.description ?? null, payload.href ?? null, payload.sortOrder !== undefined ? Number(payload.sortOrder) : null]
      );
      return rows[0] ? mapSolution(rows[0]) : null;
    }
    case 'clients': {
      const { rows } = await query(
        `UPDATE clients SET name = COALESCE($2, name), image = COALESCE($3, image), alt = COALESCE($4, alt), sort_order = COALESCE($5, sort_order) WHERE id = $1 RETURNING *`,
        [id, payload.name ?? null, payload.image ?? null, payload.alt ?? null, payload.sortOrder !== undefined ? Number(payload.sortOrder) : null]
      );
      return rows[0] ? mapClient(rows[0]) : null;
    }
    case 'colorShades': {
      const { rows } = await query(
        `UPDATE color_shades SET label = COALESCE($2, label), pdf_url = COALESCE($3, pdf_url), sort_order = COALESCE($4, sort_order), is_active = COALESCE($5, is_active) WHERE id = $1 RETURNING *`,
        [id, payload.label ?? null, payload.pdfUrl ?? null, payload.sortOrder !== undefined ? Number(payload.sortOrder) : null, payload.isActive !== undefined ? Boolean(payload.isActive) : null]
      );
      return rows[0] ? mapColorShade(rows[0]) : null;
    }
    case 'pageSeo': {
      const { rows } = await query(
        `UPDATE page_seo SET
          page_path = COALESCE($2, page_path),
          page_name = COALESCE($3, page_name),
          title = COALESCE($4, title),
          description = COALESCE($5, description),
          keywords = COALESCE($6, keywords),
          canonical = COALESCE($7, canonical),
          og_title = COALESCE($8, og_title),
          og_description = COALESCE($9, og_description),
          og_image = COALESCE($10, og_image),
          twitter_title = COALESCE($11, twitter_title),
          twitter_description = COALESCE($12, twitter_description),
          twitter_image = COALESCE($13, twitter_image),
          schema_json = COALESCE($14, schema_json),
          robots = COALESCE($15, robots),
          updated_at = now()
         WHERE id = $1 RETURNING *`,
        [
          id,
          payload.pagePath ?? null,
          payload.pageName ?? null,
          payload.title ?? null,
          payload.description ?? null,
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
        ]
      );
      return rows[0] ? mapPageSeo(rows[0]) : null;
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
  const result = await query(`DELETE FROM ${table} WHERE id = $1`, [id]);
  return result.rowCount > 0;
}

export async function createSeoRequest({ targetType, targetId, targetLabel, proposedData, currentData, submittedBy }) {
  const id = `seoreq-${Date.now()}`;
  const { rows } = await query(
    `INSERT INTO seo_change_requests (id, target_type, target_id, target_label, proposed_data, current_data, submitted_by, status)
     VALUES ($1,$2,$3,$4,$5::jsonb,$6::jsonb,$7,'pending') RETURNING *`,
    [id, targetType, targetId, targetLabel || '', JSON.stringify(proposedData), JSON.stringify(currentData || {}), submittedBy]
  );
  return mapSeoRequest(rows[0]);
}

export async function reviewSeoRequest(id, action, reviewerEmail) {
  const { rows } = await query(`SELECT * FROM seo_change_requests WHERE id = $1 LIMIT 1`, [id]);
  if (rows.length === 0) return null;
  const req = mapSeoRequest(rows[0]);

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
  const { rows: updated } = await query(
    `UPDATE seo_change_requests SET status = $2, reviewed_by = $3, reviewed_at = now() WHERE id = $1 RETURNING *`,
    [id, newStatus, reviewerEmail]
  );
  return mapSeoRequest(updated[0]);
}
