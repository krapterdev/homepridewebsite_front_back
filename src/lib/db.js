import { Client } from 'pg';
import crypto from 'crypto';
import { getSiteUrl } from './siteUrl.js';

const globalForPg = globalThis;

function getConnectionString() {
  let connectionString = process.env.DATABASE_URL || '';
  if (!connectionString) {
    throw new Error('DATABASE_URL environment variable is not set.');
  }
  // Strip sslmode from URL so pg honors ssl: { rejectUnauthorized: false } (required for Aiven/managed PG)
  try {
    const u = new URL(connectionString);
    if (u.searchParams.has('sslmode')) {
      u.searchParams.delete('sslmode');
      u.searchParams.delete('channel_binding');
      connectionString = u.toString();
    }
  } catch {
    // keep raw connectionString if URL parse fails
  }
  return connectionString;
}

function createClient(overrideConnectionString) {
  const connectionString = overrideConnectionString || getConnectionString();
  const ca = (process.env.AIVEN_PG_CA || '').replace(/\\n/g, '\n').trim();
  const ssl = overrideConnectionString
    ? undefined // Hyperdrive manages TLS to origin
    : ca
      ? { ca, rejectUnauthorized: true }
      : { rejectUnauthorized: false };
  return new Client({
    connectionString,
    ...(ssl ? { ssl } : {}),
    connectionTimeoutMillis: 8000,
    query_timeout: 10000,
  });
}

async function getHyperdriveConnectionString() {
  try {
    const { getCloudflareContext } = await import('@opennextjs/cloudflare');
    const ctx = await getCloudflareContext({ async: true });
    return ctx?.env?.HYPERDRIVE?.connectionString || '';
  } catch {
    return '';
  }
}

export function hashPassword(password) {
  return crypto.createHash('sha256').update(String(password)).digest('hex');
}

export async function query(text, params = []) {
  const hdUrl = await getHyperdriveConnectionString();
  const client = createClient(hdUrl);
  try {
    await client.connect();
    return await client.query(text, params);
  } finally {
    await client.end().catch(() => {});
  }
}

export async function ensureSchema() {
  if (!globalForPg.__hpSchemaPromise) {
    globalForPg.__hpSchemaPromise = initSchemaAndSeed().catch((err) => {
      globalForPg.__hpSchemaPromise = null;
      throw err;
    });
  }
  return globalForPg.__hpSchemaPromise;
}

async function initSchemaAndSeed() {
  const pool = { query };

  try {
    await pool.query('SELECT 1 FROM products LIMIT 1');
    return;
  } catch {
    // Table does not exist yet; run full schema creation and seed
  }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      category_slug TEXT NOT NULL DEFAULT 'tile-adhesive',
      slug TEXT NOT NULL,
      name TEXT NOT NULL,
      short_description TEXT DEFAULT '',
      description TEXT DEFAULT '',
      images JSONB DEFAULT '[]'::jsonb,
      menu_image TEXT DEFAULT '',
      menu_title TEXT DEFAULT '',
      image_alts JSONB DEFAULT '[]'::jsonb,
      features JSONB DEFAULT '[]'::jsonb,
      tags JSONB DEFAULT '[]'::jsonb,
      sku_no TEXT DEFAULT '',
      tds_url TEXT DEFAULT '',
      additional_info JSONB DEFAULT '{}'::jsonb,
      popularity INT DEFAULT 50,
      show_in_menu BOOLEAN DEFAULT true,
      seo JSONB DEFAULT '{}'::jsonb,
      created_at TIMESTAMPTZ DEFAULT now(),
      updated_at TIMESTAMPTZ DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS blogs (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL,
      title TEXT NOT NULL,
      excerpt TEXT DEFAULT '',
      image TEXT DEFAULT '',
      alt TEXT DEFAULT '',
      category TEXT DEFAULT 'Tile Adhesive',
      date TEXT DEFAULT '',
      author TEXT DEFAULT 'Home Pride Team',
      content TEXT DEFAULT '',
      seo JSONB DEFAULT '{}'::jsonb,
      created_at TIMESTAMPTZ DEFAULT now(),
      updated_at TIMESTAMPTZ DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL,
      name TEXT NOT NULL,
      image TEXT DEFAULT '',
      alt TEXT DEFAULT '',
      category TEXT DEFAULT 'Commercial',
      location TEXT DEFAULT '',
      description TEXT DEFAULT '',
      seo JSONB DEFAULT '{}'::jsonb,
      created_at TIMESTAMPTZ DEFAULT now(),
      updated_at TIMESTAMPTZ DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS hero_banners (
      id TEXT PRIMARY KEY,
      alt TEXT DEFAULT '',
      desktop TEXT DEFAULT '',
      tablet TEXT DEFAULT '',
      mobile TEXT DEFAULT '',
      duration_ms INT DEFAULT 5000,
      sort_order INT DEFAULT 1,
      is_active BOOLEAN DEFAULT true,
      created_at TIMESTAMPTZ DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS solutions (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      image TEXT DEFAULT '',
      alt TEXT DEFAULT '',
      description TEXT DEFAULT '',
      href TEXT DEFAULT '/',
      sort_order INT DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS clients (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      image TEXT DEFAULT '',
      alt TEXT DEFAULT '',
      sort_order INT DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS color_shades (
      id TEXT PRIMARY KEY,
      label TEXT NOT NULL,
      pdf_url TEXT NOT NULL,
      sort_order INT DEFAULT 0,
      is_active BOOLEAN DEFAULT true
    );

    CREATE TABLE IF NOT EXISTS page_seo (
      id TEXT PRIMARY KEY,
      page_path TEXT UNIQUE NOT NULL,
      page_name TEXT NOT NULL,
      title TEXT DEFAULT '',
      description TEXT DEFAULT '',
      keywords TEXT DEFAULT '',
      canonical TEXT DEFAULT '',
      og_title TEXT DEFAULT '',
      og_description TEXT DEFAULT '',
      og_image TEXT DEFAULT '',
      twitter_title TEXT DEFAULT '',
      twitter_description TEXT DEFAULT '',
      twitter_image TEXT DEFAULT '',
      schema_json TEXT DEFAULT '',
      robots TEXT DEFAULT 'index, follow',
      updated_at TIMESTAMPTZ DEFAULT now()
    );

    ALTER TABLE page_seo ADD COLUMN IF NOT EXISTS twitter_title TEXT DEFAULT '';
    ALTER TABLE page_seo ADD COLUMN IF NOT EXISTS twitter_description TEXT DEFAULT '';
    ALTER TABLE page_seo ADD COLUMN IF NOT EXISTS twitter_image TEXT DEFAULT '';
    ALTER TABLE page_seo ADD COLUMN IF NOT EXISTS schema_json TEXT DEFAULT '';

    CREATE TABLE IF NOT EXISTS seo_change_requests (
      id TEXT PRIMARY KEY,
      target_type TEXT NOT NULL,
      target_id TEXT NOT NULL,
      target_label TEXT DEFAULT '',
      proposed_data JSONB NOT NULL,
      current_data JSONB DEFAULT '{}'::jsonb,
      submitted_by TEXT NOT NULL,
      status TEXT DEFAULT 'pending',
      reviewed_by TEXT DEFAULT '',
      created_at TIMESTAMPTZ DEFAULT now(),
      reviewed_at TIMESTAMPTZ
    );

    CREATE TABLE IF NOT EXISTS app_users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'seo',
      created_at TIMESTAMPTZ DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS submissions (
      id TEXT PRIMARY KEY,
      type TEXT NOT NULL,
      data JSONB NOT NULL,
      created_at TIMESTAMPTZ DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS product_categories (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      description TEXT DEFAULT '',
      image TEXT DEFAULT '',
      alt TEXT DEFAULT '',
      sort_order INT DEFAULT 0,
      is_active BOOLEAN DEFAULT true,
      seo JSONB DEFAULT '{}'::jsonb,
      created_at TIMESTAMPTZ DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS blog_categories (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      description TEXT DEFAULT '',
      sort_order INT DEFAULT 0,
      seo JSONB DEFAULT '{}'::jsonb,
      created_at TIMESTAMPTZ DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value JSONB NOT NULL,
      updated_at TIMESTAMPTZ DEFAULT now()
    );

    ALTER TABLE products ADD COLUMN IF NOT EXISTS menu_image TEXT DEFAULT '';
    ALTER TABLE products ADD COLUMN IF NOT EXISTS menu_title TEXT DEFAULT '';
    ALTER TABLE blogs ADD COLUMN IF NOT EXISTS category_slug TEXT DEFAULT '';
    ALTER TABLE blogs ADD COLUMN IF NOT EXISTS categories JSONB DEFAULT '[]'::jsonb;
    ALTER TABLE blogs ADD COLUMN IF NOT EXISTS tags JSONB DEFAULT '[]'::jsonb;
    ALTER TABLE page_seo ADD COLUMN IF NOT EXISTS content_html TEXT DEFAULT '';
  `);

  await seedInitialData(pool);
}

async function seedInitialData(pool) {
  // 1. Users (Admin + optional default SEO user, configured via env vars)
  const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const adminPass = process.env.ADMIN_PASSWORD || '';
  if (adminEmail && adminPass) {
    await pool.query(
      `INSERT INTO app_users (id, email, name, password_hash, role)
       VALUES ($1, $2, $3, $4, 'admin')
       ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash, role = 'admin'`,
      ['user-admin', adminEmail, 'Admin', hashPassword(adminPass)]
    );
  }

  const seoEmail = (process.env.SEO_EMAIL || '').trim().toLowerCase();
  const seoPass = process.env.SEO_PASSWORD || '';
  if (seoEmail && seoPass) {
    const { rows: seoUserCount } = await pool.query(`SELECT COUNT(*)::int AS c FROM app_users WHERE role = 'seo'`);
    if (seoUserCount[0].c === 0) {
      await pool.query(
        `INSERT INTO app_users (id, email, name, password_hash, role)
         VALUES ($1, $2, $3, $4, 'seo')
         ON CONFLICT (email) DO NOTHING`,
        ['user-seo-1', seoEmail, 'SEO Team', hashPassword(seoPass)]
      );
    }
  }

  // 2. Color Shades PDFs
  const { rows: shadeCount } = await pool.query(`SELECT COUNT(*)::int AS c FROM color_shades`);
  if (shadeCount[0].c === 0) {
    const shades = [
      ['shade-1', 'Grout Color Shades', '/pdf/Grout Shades Card.pdf', 1],
      ['shade-2', 'Epoxy Color Shades', '/pdf/Epoxy Shades Card.pdf', 2],
      ['shade-3', 'Catalogue PDF', '/pdf/Catalogue.pdf', 3],
    ];
    for (const [id, label, pdfUrl, sortOrder] of shades) {
      await pool.query(
        `INSERT INTO color_shades (id, label, pdf_url, sort_order, is_active) VALUES ($1, $2, $3, $4, true)`,
        [id, label, pdfUrl, sortOrder]
      );
    }
  }

  // 3. Page SEO defaults
  const { rows: seoCount } = await pool.query(`SELECT COUNT(*)::int AS c FROM page_seo`);
  if (seoCount[0].c === 0) {
    const pages = [
      ['seo-home', '/', 'Home Page', 'Tile Adhesive Manufacturer in India | Home Pride', 'Explore Home Pride tile adhesives, epoxy grout, waterproofing and construction chemicals for durable tile installation.'],
      ['seo-products', '/products', 'Products Page', 'Products | Home Pride', 'Explore Home Pride tile adhesives, grouts, waterproofing chemicals, and construction solutions.'],
      ['seo-shop', '/shop', 'Shop Page', 'Shop | Home Pride', 'Browse all Home Pride tile adhesives, epoxy grouts, waterproofing chemicals, and tiling tools.'],
      ['seo-blogs', '/blogs', 'Blogs Page', 'Blogs | Home Pride', 'Read the latest tile adhesive guides, bathroom tiling tips, and construction chemical news from Home Pride.'],
      ['seo-projects', '/projects', 'Projects Page', 'Projects | Home Pride', 'Explore government, institutional, healthcare, and commercial projects completed with Home Pride.'],
      ['seo-about', '/tile-adhesive-homepride-about', 'About Us Page', 'About Us | Home Pride', 'Learn about Home Pride, a trusted tile adhesive and construction chemical manufacturer in India.'],
      ['seo-contact', '/tile-adhesive-homepride-contact-us', 'Contact Us Page', 'Contact Us | Home Pride', 'Contact Home Pride for tile adhesive inquiries, technical support, and dealership opportunities.'],
      ['seo-tile-adhesive', '/tile-adhesive', 'Tile Adhesive Solution', 'Tile Adhesive Solutions | Home Pride', 'High-strength tile adhesives for ceramic, vitrified, and natural stone installations.'],
      ['seo-waterproofing', '/waterproofing-chemical', 'Waterproofing Chemical', 'Waterproofing Chemical | Home Pride', 'Waterproofing chemical solutions for roofs, bathrooms, balconies, and water tanks.'],
      ['seo-epoxy-grout', '/tile-epoxy-grout', 'Tile Epoxy Grout Solution', 'Tile Epoxy Grout | Home Pride', 'Stain-proof, chemical-resistant epoxy grout solutions for tile joints.'],
      ['seo-sealer', '/sealer-densifier-epoxy-gel-powder-polish', 'Stone Care & Sealer Solution', 'Sealer, Densifier, Epoxy Gel & Powder Polish | Home Pride', 'Marble and granite sealers, densifiers, epoxy gel, and powder polish.'],
      ['seo-wall-putty', '/wall-putty-plaster-pop', 'Wall Putty, Plaster & POP', 'Wall Putty, Plaster & POP | Home Pride', 'Smooth wall putty, gypsum plaster, and POP solutions for interior and exterior walls.'],
      ['seo-tools', '/tile-spacers-adhesive-grout-trowels-tools', 'Tile Spacers & Tools', 'Tile Spacers, Adhesive & Grout Trowels Tools | Home Pride', 'Professional tiling tools, notch trowels, and tile leveling spacers.'],
      ['seo-dealer', '/tile-adhesive-homepride-become-dealer-form', 'Become Our Dealer', 'Become a Dealer | Home Pride', 'Partner with Home Pride as an authorized tile adhesive and construction chemical dealer.'],
      ['seo-partner', '/tile-adhesive-homepride-become-partner', 'Become a Partner', 'Become a Partner | Home Pride', 'Join Home Pride as a business partner or distributor.'],
      ['seo-jobs', '/tile-adhesive-construction-chemicals-job-openings', 'Job Openings', 'Job Openings | Home Pride', 'Explore career opportunities in construction chemicals and tile adhesives at Home Pride.'],
      ['seo-calc-adhesive', '/tile-adhesive-quantity-coverage-calculator', 'Adhesive Coverage Calculator', 'Tile Adhesive Coverage Calculator | Home Pride', 'Calculate exact tile adhesive bags required for your floor or wall area.'],
      ['seo-calc-joint', '/grout-filler-coverage-calculator', 'Joint Filler Coverage Calculator', 'Grout Filler Coverage Calculator | Home Pride', 'Calculate tile joint filler and grout quantity accurately.'],
      ['seo-recommender', '/tile-adhesive-recommender', 'Tile Adhesive Recommender', 'Tile Adhesive Recommender | Home Pride', 'Find the recommended Home Pride tile adhesive for your tile type and surface.'],
      ['seo-visualizer', '/tile-joint-grout-visualizer', 'Tile Joint Grout Visualizer', 'Tile Joint Grout Visualizer | Home Pride', 'Preview tile joint grout colors visually before installation.'],
      ['seo-calc-putty', '/wall-putty-quantity-calculator', 'Wall Putty Calculator', 'Wall Putty Quantity Calculator | Home Pride', 'Estimate wall putty bags needed for your wall surface area.'],
      ['seo-calc-plaster', '/wall-plaster-calculator', 'Wall Plaster Calculator', 'Wall Plaster Calculator | Home Pride', 'Calculate wall plaster quantity and bags for your project.'],
      ['seo-calc-grout', '/grout-calculater', 'Grout Calculator', 'Grout Calculator | Home Pride', 'Quick grout quantity calculator for tile joints.'],
      ['seo-best-adhesive', '/best-tile-adhesive', 'Best Tile Adhesive Guide', 'Best Tile Adhesive | Home Pride', 'Learn about the best tile adhesives for residential and commercial tiling.'],
      ['seo-cat-adhesive', '/product-category/tile-adhesive', 'Category: Tile & Stone Adhesives', 'Tile & Stone Adhesives | Home Pride', 'Browse Home Pride tile and stone adhesive products.'],
      ['seo-cat-waterproofing', '/product-category/waterproofing', 'Category: Water Proofing', 'Water Proofing Chemicals | Home Pride', 'Browse Home Pride waterproofing chemical solutions.'],
      ['seo-cat-grouts', '/product-category/grouts', 'Category: Grouts', 'Tile Grouts & Epoxy | Home Pride', 'Browse Home Pride epoxy and cementitious grouts.'],
      ['seo-cat-wallcare', '/product-category/wallcare', 'Category: Wall Care', 'Wall Putty, Plaster & POP | Home Pride', 'Browse Home Pride wall care products.'],
      ['seo-cat-cleaner', '/product-category/cleaner', 'Category: Cleaner', 'Tile & Tap Cleaners | Home Pride', 'Browse Home Pride tile and tap cleaners.'],
      ['seo-cat-marble', '/product-category/marble', 'Category: Marble & Stone Care', 'Marble & Stone Care | Home Pride', 'Browse Home Pride marble sealers, densifiers, and polish.'],
      ['seo-cat-tools', '/product-category/tools', 'Category: Tools', 'Tiling Tools & Spacers | Home Pride', 'Browse Home Pride tile spacers and notch trowels.'],
    ];
    for (const [id, pagePath, pageName, title, description] of pages) {
      await pool.query(
        `INSERT INTO page_seo (id, page_path, page_name, title, description, canonical) VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT (page_path) DO NOTHING`,
        [id, pagePath, pageName, title, description, pagePath]
      );
    }
  }

  // 4. Products
  const { rows: prodCount } = await pool.query(`SELECT COUNT(*)::int AS c FROM products`);
  if (prodCount[0].c === 0) {
    const initialProducts = [
      {
        id: 'pid1', categorySlug: 'tile-adhesive', slug: 'home-pride-999-tile-adhesive',
        name: 'Home Pride 999 Tile Adhesive',
        shortDescription: '<p>Home Pride 999 Tile Adhesive internal floor tile installation ke liye dependable choice hai, jo strong bonding aur easy application support karta hai.</p>',
        description: '<p>Home Pride 999 Tile Adhesive internal floor tile installation ke liye dependable choice hai. Iski strong bonding strength aur easy application ceramic tile flooring ke liye useful hai.</p><h2>Product benefits</h2><ul><li>Easy to apply</li><li>Strong bonding</li><li>Consistent finishing</li></ul>',
        images: ['/products/999.webp', '/products/9999.webp'],
        imageAlts: ['Home Pride 999 Tile Adhesive Pack', 'Home Pride 999 Tile Adhesive Back'],
        features: ['Easy to apply', 'Strong bonding'], tags: ['Tile Adhesive', 'Floor'], skuNo: 'HP999',
        tdsUrl: '/uploads/site/01a440-home-pride-999-tile-adhesive.pdf',
        additionalInfo: { weight: '20 kg', dimensions: '12 × 25 × 36' }, popularity: 100,
      },
      {
        id: 'pid2', categorySlug: 'tile-adhesive', slug: 'home-pride-1001-tile-adhesive',
        name: 'Home Pride 1001 Tile Adhesive',
        shortDescription: '<p>Polymer-modified cementitious adhesive designed for ceramic and small-format wall and floor tiles in interior spaces.</p>',
        description: '<p>Home Pride 1001 Tile Adhesive provides reliable grip and smooth workability for interior ceramic tiles on cementitious substrates.</p><h2>Product benefits</h2><ul><li>Non-slip wall application</li><li>Smooth trowelability</li><li>Crack-resistant bond</li></ul>',
        images: ['/products/9999.webp', '/products/999.webp'],
        imageAlts: ['Home Pride 1001 Tile Adhesive'],
        features: ['Non-slip', 'Interior wall & floor'], tags: ['Tile Adhesive', 'Ceramic'], skuNo: 'HP1001',
        tdsUrl: '/uploads/site/01a440-home-pride-999-tile-adhesive.pdf',
        additionalInfo: { weight: '20 kg', dimensions: '12 × 25 × 36' }, popularity: 95,
      },
      {
        id: 'pid3', categorySlug: 'tile-adhesive', slug: 'home-pride-1002-tile-adhesive',
        name: 'Home Pride 1002 Tile Adhesive',
        shortDescription: '<p>High-strength adhesive formulated for vitrified tiles on interior floors and walls with enhanced open time.</p>',
        description: '<p>Home Pride 1002 Tile Adhesive delivers superior adhesion for vitrified and porcelain tiles across residential and commercial interiors.</p><h2>Product benefits</h2><ul><li>Extended open time</li><li>Zero shrinkage</li><li>Water resistant</li></ul>',
        images: ['/products/99999.webp', '/products/999.webp'],
        imageAlts: ['Home Pride 1002 Tile Adhesive'],
        features: ['Vitrified tiles', 'Extended open time'], tags: ['Tile Adhesive', 'Vitrified'], skuNo: 'HP1002',
        tdsUrl: '/uploads/site/01a440-home-pride-999-tile-adhesive.pdf',
        additionalInfo: { weight: '20 kg', dimensions: '12 × 25 × 36' }, popularity: 90,
      },
      {
        id: 'pid4', categorySlug: 'tile-adhesive', slug: 'home-pride-1011-tile-adhesive',
        name: 'Home Pride 1011 Tile Adhesive',
        shortDescription: '<p>Heavy-duty polymer-enriched adhesive for large-format vitrified tiles and exterior cladding applications.</p>',
        description: '<p>Home Pride 1011 Tile Adhesive is engineered for demanding exterior and wet-area installations including balconies and bathrooms.</p><h2>Product benefits</h2><ul><li>High shear strength</li><li>Weather &amp; moisture resistant</li><li>Suitable for tile-on-tile</li></ul>',
        images: ['/products/tile-adhesive-969.webp', '/products/9999.webp'],
        imageAlts: ['Home Pride 1011 Tile Adhesive'],
        features: ['Exterior & wet areas', 'Tile-on-tile'], tags: ['Tile Adhesive', 'Heavy Duty'], skuNo: 'HP1011',
        tdsUrl: '/uploads/site/01a440-home-pride-999-tile-adhesive.pdf',
        additionalInfo: { weight: '20 kg', dimensions: '12 × 25 × 36' }, popularity: 85,
      },
      {
        id: 'pid5', categorySlug: 'tile-adhesive', slug: 'home-pride-1020-tile-adhesive',
        name: 'Home Pride 1020 Tile Adhesive',
        shortDescription: '<p>Premium flexible adhesive for large-format slabs, natural stone, and high-traffic commercial floors.</p>',
        description: '<p>Home Pride 1020 Tile Adhesive offers high deformability and thermal shock resistance for marble, granite, and large porcelain slabs.</p><h2>Product benefits</h2><ul><li>High flexibility</li><li>Heavy slab support</li><li>Thermal shock resistant</li></ul>',
        images: ['/products/1020.webp', '/products/1021.webp'],
        imageAlts: ['Home Pride 1020 Tile Adhesive'],
        features: ['Flexible', 'Natural stone'], tags: ['Tile Adhesive', 'Stone'], skuNo: 'HP1020',
        tdsUrl: '/uploads/site/01a440-home-pride-999-tile-adhesive.pdf',
        additionalInfo: { weight: '20 kg', dimensions: '12 × 25 × 36' }, popularity: 80,
      },
      {
        id: 'pid6', categorySlug: 'tile-adhesive', slug: 'home-pride-1021-tile-adhesive',
        name: 'Home Pride 1021 Tile Adhesive',
        shortDescription: '<p>White polymer-modified adhesive ideal for light-colored marble, glass mosaic, and swimming pools.</p>',
        description: '<p>Home Pride 1021 Tile Adhesive prevents staining on white marble and provides submerged bonding strength for pools and spas.</p><h2>Product benefits</h2><ul><li>Non-staining white formula</li><li>Submerged water resistance</li><li>Superior tensile bond</li></ul>',
        images: ['/products/1021.webp', '/products/1020.webp'],
        imageAlts: ['Home Pride 1021 Tile Adhesive'],
        features: ['White adhesive', 'Swimming pool grade'], tags: ['Tile Adhesive', 'Marble'], skuNo: 'HP1021',
        tdsUrl: '/uploads/site/01a440-home-pride-999-tile-adhesive.pdf',
        additionalInfo: { weight: '20 kg', dimensions: '12 × 25 × 36' }, popularity: 75,
      },
    ];
    for (const p of initialProducts) {
      await pool.query(
        `INSERT INTO products (id, category_slug, slug, name, short_description, description, images, image_alts, features, tags, sku_no, tds_url, additional_info, popularity, show_in_menu, seo)
         VALUES ($1,$2,$3,$4,$5,$6,$7::jsonb,$8::jsonb,$9::jsonb,$10::jsonb,$11,$12,$13::jsonb,$14,true,$15::jsonb)`,
        [
          p.id, p.categorySlug, p.slug, p.name, p.shortDescription, p.description,
          JSON.stringify(p.images), JSON.stringify(p.imageAlts), JSON.stringify(p.features), JSON.stringify(p.tags),
          p.skuNo, p.tdsUrl, JSON.stringify(p.additionalInfo), p.popularity,
          JSON.stringify({ title: `${p.name} | Home Pride`, description: p.name })
        ]
      );
    }
  }

  // 5. Blogs
  const { rows: blogCount } = await pool.query(`SELECT COUNT(*)::int AS c FROM blogs`);
  if (blogCount[0].c === 0) {
    const initialBlogs = [
      ['blog-1', 'tile-adhesive-manufacturer-in-ghaziabad', 'Tile Adhesive Manufacturer in Ghaziabad: Products, Quality And Applications', 'Discover quality tile adhesive products, applications and the right solutions for your tiling projects.', '/uploads/site/010683-Tile-Adhesive-Manufacturer-in-Ghaziabad-768x512.jpg', 'Tile adhesive manufacturer in Ghaziabad', 'Tile Adhesive', '2026-10-12', '<p>Choosing the right tile adhesive manufacturer in Ghaziabad ensures consistent bonding strength and durability for residential and commercial projects.</p>'],
      ['blog-2', 'best-tile-adhesive-for-bathroom-tiles', 'Best Tile Adhesive for Bathroom Tiles: A Wall and Floor Guide', 'Learn how to select the right adhesive for bathroom walls, floors and wet areas.', '/uploads/site/0d82c8-Best-Tile-Adhesive-for-Bathroom-Tiles-A-Wall-and-Floor-Guide-2-768x512.jpg', 'Best tile adhesive for bathroom tiles', 'Bathroom Tiling', '2026-09-20', '<p>Bathrooms experience constant moisture. Using a water-resistant, non-slip tile adhesive prevents hollowness and tile detachment.</p>'],
      ['blog-3', 'tile-adhesive-complete-guide', 'Tile Adhesive: Complete Guide To Types, Uses, Benefits, Application And Selection', 'Explore adhesive types, benefits and application techniques for better results.', '/uploads/site/5a9f91-ChatGPT-Image-Aug-3-2026-05_25_36-PM-768x512.png', 'Complete guide to tile adhesive', 'Guides', '2026-08-18', '<p>Understanding tile adhesive grades helps builders and contractors pick the exact formulation for ceramic, porcelain, and stone surfaces.</p>'],
      ['blog-4', 'tile-adhesive-price-guide', 'Tile Adhesive Price Guide: Everything Builders Need To Know Before Buying', 'Understand tile adhesive pricing, product selection and value for money.', '/uploads/site/93f315-ChatGPT-Image-Aug-10-2026-04_41_56-PM-768x512.png', 'Tile adhesive price guide', 'Buying Guide', '2026-08-10', '<p>Real project savings come from coverage per 20 kg bag, reduced tile breakage, and zero rework.</p>'],
      ['blog-5', 'best-tile-adhesive-for-modern-construction', 'Best Tile Adhesive For Modern Construction: A Complete Installation Guide', 'Find practical tips for selecting adhesive and achieving a durable tile installation.', '/uploads/site/6a68fc-ChatGPT-Image-Aug-3-2026-06_09_58-PM-768x512.png', 'Modern tile installation guide', 'Construction', '2026-08-03', '<p>Modern large-format slabs and exterior cladding demand high-deformability adhesives.</p>'],
    ];
    for (const [id, slug, title, excerpt, image, alt, category, date, content] of initialBlogs) {
      await pool.query(
        `INSERT INTO blogs (id, slug, title, excerpt, image, alt, category, date, author, content, seo)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,'Home Pride Team',$9,$10::jsonb)`,
        [id, slug, title, excerpt, image, alt, category, date, content, JSON.stringify({ title: `${title} | Home Pride`, description: excerpt })]
      );
    }
  }

  // 6. Projects
  const { rows: projCount } = await pool.query(`SELECT COUNT(*)::int AS c FROM projects`);
  if (projCount[0].c === 0) {
    const initialProjects = [
      ['proj-1', 'delhi-public-school-delhi', 'Delhi Public School Delhi', '/project/dps-school.jpg', 'Delhi Public School Delhi', 'Institutional', 'New Delhi', 'High-traffic corridor and classroom flooring installed with Home Pride tile adhesives.'],
      ['proj-2', 'aiims-delhi', 'AIIMS DELHI', '/project/aims.png', 'AIIMS DELHI', 'Healthcare / Govt', 'New Delhi', 'Hygienic, moisture-resistant tile fixing and epoxy grouting solutions across medical blocks.'],
      ['proj-3', 'guru-teg-bahadur-hospital', 'Guru Teg Bahadur Hospital', '/project/gtb-hospital.jpg', 'Hospital building', 'Healthcare / Govt', 'Delhi', 'Durable wall and floor tile installation built for continuous hospital footfall.'],
      ['proj-4', 'iit-campus', 'IIT CAMPUS', '/project/IIT-CAMPUS.webp', 'IIT CAMPUS', 'Institutional', 'Delhi NCR', 'Academic and residential blocks completed with Home Pride waterproofing and tile adhesive systems.'],
      ['proj-5', 'nbcc', 'NBCC', '/project/NBCC.webp', 'NBCC', 'Govt / Commercial', 'New Delhi', 'Large-scale government infrastructure project utilizing certified Home Pride construction chemicals.'],
      ['proj-6', 'rps-international-school', 'RPS INTERNATIONAL SCHOOL', '/project/RPS-SCHOOL.webp', 'RPS INTERNATIONAL SCHOOL', 'Institutional', 'NCR', 'Complete tiling and surface finishing across classrooms and washrooms.'],
    ];
    for (const [id, slug, name, image, alt, category, location, description] of initialProjects) {
      await pool.query(
        `INSERT INTO projects (id, slug, name, image, alt, category, location, description, seo)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb)`,
        [id, slug, name, image, alt, category, location, description, JSON.stringify({ title: `${name} | Home Pride Projects`, description })]
      );
    }
  }

  // 7. Hero Banners
  const { rows: bannerCount } = await pool.query(`SELECT COUNT(*)::int AS c FROM hero_banners`);
  if (bannerCount[0].c === 0) {
    const banners = [
      ['banner-1', 'Home Pride Banner 1', '/banners/desktop/new-1-1.png', '/banners/tablet/new-1-1.webp', '/banners/mobile/mob-banner-1.webp', 5000, 1],
      ['banner-2', 'Home Pride Banner 2', '/banners/desktop/New-2-1.webp', '/banners/tablet/New-2-1.webp', '/banners/mobile/mob-banner-2.webp', 5000, 2],
      ['banner-3', 'Home Pride Banner 3', '/banners/desktop/oldnew-1-1.webp', '/banners/tablet/new-1-1.webp', '/banners/mobile/mob-banner-1.webp', 5000, 3],
    ];
    for (const [id, alt, desktop, tablet, mobile, durationMs, sortOrder] of banners) {
      await pool.query(
        `INSERT INTO hero_banners (id, alt, desktop, tablet, mobile, duration_ms, sort_order, is_active) VALUES ($1,$2,$3,$4,$5,$6,$7,true)`,
        [id, alt, desktop, tablet, mobile, durationMs, sortOrder]
      );
    }
  }

  // 8. Solutions
  const { rows: solCount } = await pool.query(`SELECT COUNT(*)::int AS c FROM solutions`);
  if (solCount[0].c === 0) {
    const sols = [
      ['sol-1', 'CLEANER', '/products/cleaning.png', 'Bathroom cleaning and tile care', 'Protects tiles and stones, keeping surfaces clean and shiny.', '/sealer-densifier-epoxy-gel-powder-polish', 1],
      ['sol-2', 'WALL CARE', '/products/wallcare.png', 'Wall care and smooth wall finishing', 'Protects and beautifies walls with smooth lasting finish.', '/wall-putty-plaster-pop', 2],
      ['sol-3', 'WATER PROOFING', '/products/waterproofing.png', 'Construction and waterproofing work', 'Protects surfaces from water damage with lasting waterproof strength.', '/waterproofing-chemical', 3],
      ['sol-4', 'TILE & STONE ADHESIVE', '/products/tileandstone.png', 'Tile and stone installation', 'Strong bonding for tiles and stones, ensuring lasting durability.', '/tile-adhesive', 4],
      ['sol-5', 'STONE CARE', '/products/stonecare.png', 'Stone care and polished interior surfaces', 'Enhances shine and protects marble and stone surfaces.', '/sealer-densifier-epoxy-gel-powder-polish', 5],
      ['sol-6', 'GROUT', '/products/grout.png', 'Professional construction finishing work', 'Fills tile and stone joints with durable, smooth finish.', '/tile-epoxy-grout', 6],
    ];
    for (const [id, title, image, alt, description, href, sortOrder] of sols) {
      await pool.query(
        `INSERT INTO solutions (id, title, image, alt, description, href, sort_order) VALUES ($1,$2,$3,$4,$5,$6,$7)`,
        [id, title, image, alt, description, href, sortOrder]
      );
    }
  }

  // 9. Clients
  const { rows: clientCount } = await pool.query(`SELECT COUNT(*)::int AS c FROM clients`);
  if (clientCount[0].c === 0) {
    const cls = [
      ['client-1', 'NBCC', '/clients/NBCC.png', 'NBCC', 1],
      ['client-2', 'IIT Delhi', '/clients/IIT.png', 'IIT Delhi', 2],
      ['client-3', 'Firoz Shah Kotla Stadium', '/clients/Firoz-Shah-Kotla.png', 'Firoz Shah Kotla Stadium', 3],
      ['client-4', 'GAIL', '/clients/Gail.png', 'GAIL', 4],
      ['client-5', 'Bhai Veer Singh Sadan', '/clients/Bhai-Veer-Singh-Sadan.png', 'Bhai Veer Singh Sadan', 5],
      ['client-6', 'Delhi Metro', '/clients/Delhi-Metro.png', 'Delhi Metro', 6],
    ];
    for (const [id, name, image, alt, sortOrder] of cls) {
      await pool.query(
        `INSERT INTO clients (id, name, image, alt, sort_order) VALUES ($1,$2,$3,$4,$5)`,
        [id, name, image, alt, sortOrder]
      );
    }
  }

  // 10. Product Categories
  const { rows: catCount } = await pool.query(`SELECT COUNT(*)::int AS c FROM product_categories`);
  if (catCount[0].c === 0) {
    const cats = [
      ['cat-1', 'Tile & Stone Adhesives', 'tile-adhesive', 'Strong bonding tile and stone adhesives for floors, walls, and facades.', '/products/tileandstone.png', 'Tile & Stone Adhesives', 1],
      ['cat-2', 'Water proofing', 'waterproofing', 'Waterproofing chemical solutions for roofs, bathrooms, and basements.', '/products/waterproofing.png', 'Water proofing', 2],
      ['cat-3', 'grouts', 'grouts', 'Epoxy and cementitious grouts for durable, stain-free tile joints.', '/products/grout.png', 'grouts', 3],
      ['cat-4', 'wall care', 'wall-care', 'Wall putty, plaster, and POP for smooth interior and exterior walls.', '/products/wallcare.png', 'wall care', 4],
      ['cat-5', 'cleaners', 'tile-and-tap-cleaner', 'Tile, tap, and epoxy haze cleaners for spotless surfaces.', '/products/cleaning.png', 'cleaners', 5],
      ['cat-6', 'marble & stone care', 'stone-care', 'Sealers, densifiers, epoxy gel, mastic, and powder polish for natural stone.', '/products/stonecare.png', 'marble & stone care', 6],
      ['cat-7', 'tools', 'tiling-tools', 'Tile spacers, leveling clips, and notched trowels for precision installation.', '/solutions/tile-spacer-tool.webp', 'tools', 7],
    ];
    for (const [id, name, slug, desc, image, alt, sortOrder] of cats) {
      await pool.query(
        `INSERT INTO product_categories (id, name, slug, description, image, alt, sort_order, is_active, seo)
         VALUES ($1,$2,$3,$4,$5,$6,$7,true,$8::jsonb) ON CONFLICT (slug) DO NOTHING`,
        [id, name, slug, desc, image, alt, sortOrder, JSON.stringify({ title: `${name} | Home Pride`, description: desc })]
      );
    }
  }

  // 10b. Blog Categories
  const { rows: blogCatCount } = await pool.query(`SELECT COUNT(*)::int AS c FROM blog_categories`);
  if (blogCatCount[0].c === 0) {
    const { rows: distinctCats } = await pool.query(`SELECT DISTINCT category FROM blogs WHERE category IS NOT NULL AND category <> ''`);
    const baseBlogCats = [
      ['Tile Adhesive', 'tile-adhesive'],
      ['Waterproofing', 'waterproofing'],
      ['Wall Care', 'wall-care'],
      ['Grouts', 'grouts'],
      ['Bathroom Tiling', 'bathroom-tiling'],
      ['Guides', 'guides'],
      ['Buying Guide', 'buying-guide'],
      ['Construction', 'construction'],
    ];
    for (const row of distinctCats) {
      const slug = String(row.category).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
      if (slug && !baseBlogCats.some(([, s]) => s === slug)) {
        baseBlogCats.push([row.category, slug]);
      }
    }
    let idx = 1;
    for (const [name, slug] of baseBlogCats) {
      await pool.query(
        `INSERT INTO blog_categories (id, name, slug, sort_order) VALUES ($1, $2, $3, $4) ON CONFLICT (slug) DO NOTHING`,
        [`bcat-${idx}`, name, slug, idx]
      );
      idx += 1;
    }
  }

  await pool.query(
    `UPDATE blogs SET category_slug = TRIM(BOTH '-' FROM LOWER(REGEXP_REPLACE(COALESCE(NULLIF(category, ''), 'blog'), '[^a-zA-Z0-9]+', '-', 'g'))) WHERE category_slug IS NULL OR category_slug = ''`
  );

  // 11. Site Settings (robots.txt & sitemap_config)
  const siteBase = getSiteUrl();
  await pool.query(
    `INSERT INTO site_settings (key, value) VALUES ($1, $2::jsonb) ON CONFLICT (key) DO NOTHING`,
    [
      'robots_txt',
      JSON.stringify({
        content: `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n\nSitemap: ${siteBase}/sitemap_index.xml`,
      }),
    ]
  );
  await pool.query(
    `INSERT INTO site_settings (key, value) VALUES ($1, $2::jsonb) ON CONFLICT (key) DO NOTHING`,
    [
      'sitemap_config',
      JSON.stringify({
        autoIncludeProducts: true,
        autoIncludeBlogs: true,
        autoIncludeProjects: true,
        autoIncludeCategories: true,
        extraUrls: [],
      }),
    ]
  );
}
