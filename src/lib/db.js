import mysql from 'mysql2/promise';
import crypto from 'crypto';
import { getSiteUrl } from './siteUrl.js';

const globalForMysql = globalThis;

function buildPoolConfig() {
  const dbUrl = (process.env.DATABASE_URL || '').trim();
  const sslEnabled = String(process.env.DB_SSL || '').toLowerCase() === 'true';

  if (dbUrl && dbUrl.startsWith('mysql')) {
    const u = new URL(dbUrl);
    return {
      host: u.hostname,
      port: Number(u.port || 3306),
      user: decodeURIComponent(u.username || ''),
      password: decodeURIComponent(u.password || ''),
      database: decodeURIComponent(u.pathname.replace(/^\/+/, '')),
      waitForConnections: true,
      connectionLimit: Number(process.env.DB_POOL_SIZE || 10),
      maxIdle: Number(process.env.DB_POOL_SIZE || 10),
      idleTimeout: 60000,
      queueLimit: 0,
      enableKeepAlive: true,
      keepAliveInitialDelay: 10000,
      charset: 'utf8mb4',
      connectTimeout: 10000,
      ...(sslEnabled ? { ssl: { rejectUnauthorized: false } } : {}),
    };
  }

  const host = process.env.DB_HOST || '';
  const user = process.env.DB_USER || '';
  const password = process.env.DB_PASSWORD || '';
  const database = process.env.DB_NAME || '';
  const port = Number(process.env.DB_PORT || 3306);

  if (!host || !user || !database) {
    throw new Error(
      'MySQL configuration is missing. Set DATABASE_URL (mysql://...) or DB_HOST, DB_USER, DB_PASSWORD, and DB_NAME.'
    );
  }

  return {
    host,
    port,
    user,
    password,
    database,
    waitForConnections: true,
    connectionLimit: Number(process.env.DB_POOL_SIZE || 10),
    maxIdle: Number(process.env.DB_POOL_SIZE || 10),
    idleTimeout: 60000,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 10000,
    charset: 'utf8mb4',
    connectTimeout: 10000,
    ...(sslEnabled ? { ssl: { rejectUnauthorized: false } } : {}),
  };
}

function getPool() {
  if (!globalForMysql.__hpMysqlPool) {
    globalForMysql.__hpMysqlPool = mysql.createPool(buildPoolConfig());
  }
  return globalForMysql.__hpMysqlPool;
}

export function hashPassword(password) {
  return crypto.createHash('sha256').update(String(password)).digest('hex');
}

async function rawQuery(text, params = []) {
  const pool = getPool();
  const [result] = await pool.execute(text, params);
  if (Array.isArray(result)) {
    return { rows: result, rowCount: result.length, insertId: 0 };
  }
  return {
    rows: [],
    rowCount: result?.affectedRows ?? 0,
    insertId: result?.insertId ?? 0,
  };
}

export async function query(text, params = []) {
  await ensureSchema();
  return rawQuery(text, params);
}

export async function ensureSchema() {
  if (!globalForMysql.__hpSchemaPromise) {
    globalForMysql.__hpSchemaPromise = initSchemaAndSeed().catch((err) => {
      globalForMysql.__hpSchemaPromise = null;
      throw err;
    });
  }
  return globalForMysql.__hpSchemaPromise;
}

async function initSchemaAndSeed() {
  const pool = { query: rawQuery };

  const tableStatements = [
    `CREATE TABLE IF NOT EXISTS products (
      id VARCHAR(191) NOT NULL PRIMARY KEY,
      category_slug VARCHAR(191) NOT NULL DEFAULT 'tile-adhesive',
      slug VARCHAR(191) NOT NULL,
      name VARCHAR(500) NOT NULL,
      short_description LONGTEXT,
      description LONGTEXT,
      images JSON,
      menu_image VARCHAR(500) DEFAULT '',
      menu_title VARCHAR(500) DEFAULT '',
      image_alts JSON,
      features JSON,
      tags JSON,
      sku_no VARCHAR(191) DEFAULT '',
      tds_url VARCHAR(500) DEFAULT '',
      additional_info JSON,
      popularity INT NOT NULL DEFAULT 50,
      show_in_menu TINYINT(1) NOT NULL DEFAULT 1,
      seo JSON,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_products_category (category_slug),
      INDEX idx_products_slug (slug),
      INDEX idx_products_popularity (popularity),
      INDEX idx_products_pop_created (popularity, created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS blogs (
      id VARCHAR(191) NOT NULL PRIMARY KEY,
      slug VARCHAR(191) NOT NULL,
      title VARCHAR(500) NOT NULL,
      excerpt LONGTEXT,
      image VARCHAR(500) DEFAULT '',
      alt VARCHAR(500) DEFAULT '',
      category VARCHAR(191) DEFAULT 'Tile Adhesive',
      category_slug VARCHAR(191) DEFAULT '',
      categories JSON,
      tags JSON,
      date VARCHAR(64) DEFAULT '',
      author VARCHAR(191) DEFAULT 'Home Pride Team',
      content LONGTEXT,
      seo JSON,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_blogs_slug (slug),
      INDEX idx_blogs_date (date),
      INDEX idx_blogs_category_slug (category_slug),
      INDEX idx_blogs_date_created (date, created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS projects (
      id VARCHAR(191) NOT NULL PRIMARY KEY,
      slug VARCHAR(191) NOT NULL,
      name VARCHAR(500) NOT NULL,
      image VARCHAR(500) DEFAULT '',
      alt VARCHAR(500) DEFAULT '',
      category VARCHAR(191) DEFAULT 'Commercial',
      location VARCHAR(255) DEFAULT '',
      description LONGTEXT,
      seo JSON,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_projects_slug (slug)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS hero_banners (
      id VARCHAR(191) NOT NULL PRIMARY KEY,
      alt VARCHAR(500) DEFAULT '',
      desktop VARCHAR(500) DEFAULT '',
      tablet VARCHAR(500) DEFAULT '',
      mobile VARCHAR(500) DEFAULT '',
      duration_ms INT NOT NULL DEFAULT 5000,
      sort_order INT NOT NULL DEFAULT 1,
      is_active TINYINT(1) NOT NULL DEFAULT 1,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_hero_banners_sort (sort_order),
      INDEX idx_hero_banners_sort_created (sort_order, created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS solutions (
      id VARCHAR(191) NOT NULL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      image VARCHAR(500) DEFAULT '',
      alt VARCHAR(500) DEFAULT '',
      description TEXT,
      href VARCHAR(500) DEFAULT '/',
      sort_order INT NOT NULL DEFAULT 0,
      INDEX idx_solutions_sort (sort_order)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS clients (
      id VARCHAR(191) NOT NULL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      image VARCHAR(500) DEFAULT '',
      alt VARCHAR(500) DEFAULT '',
      sort_order INT NOT NULL DEFAULT 0,
      INDEX idx_clients_sort (sort_order)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS color_shades (
      id VARCHAR(191) NOT NULL PRIMARY KEY,
      label VARCHAR(255) NOT NULL,
      pdf_url VARCHAR(500) NOT NULL,
      sort_order INT NOT NULL DEFAULT 0,
      is_active TINYINT(1) NOT NULL DEFAULT 1,
      INDEX idx_color_shades_sort (sort_order)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS page_seo (
      id VARCHAR(191) NOT NULL PRIMARY KEY,
      page_path VARCHAR(191) NOT NULL UNIQUE,
      page_name VARCHAR(255) NOT NULL,
      title VARCHAR(500) DEFAULT '',
      description TEXT,
      content_html LONGTEXT,
      keywords TEXT,
      canonical VARCHAR(500) DEFAULT '',
      og_title VARCHAR(500) DEFAULT '',
      og_description TEXT,
      og_image VARCHAR(500) DEFAULT '',
      twitter_title VARCHAR(500) DEFAULT '',
      twitter_description TEXT,
      twitter_image VARCHAR(500) DEFAULT '',
      schema_json LONGTEXT,
      robots VARCHAR(255) DEFAULT 'index, follow',
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS seo_change_requests (
      id VARCHAR(191) NOT NULL PRIMARY KEY,
      target_type VARCHAR(100) NOT NULL,
      target_id VARCHAR(191) NOT NULL,
      target_label VARCHAR(500) DEFAULT '',
      proposed_data JSON NOT NULL,
      current_data JSON,
      submitted_by VARCHAR(191) NOT NULL,
      status VARCHAR(50) NOT NULL DEFAULT 'pending',
      reviewed_by VARCHAR(191) DEFAULT '',
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      reviewed_at DATETIME NULL,
      INDEX idx_seo_req_status (status),
      INDEX idx_seo_req_created (created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS app_users (
      id VARCHAR(191) NOT NULL PRIMARY KEY,
      email VARCHAR(191) NOT NULL UNIQUE,
      name VARCHAR(255) NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      role VARCHAR(50) NOT NULL DEFAULT 'seo',
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS submissions (
      id VARCHAR(191) NOT NULL PRIMARY KEY,
      type VARCHAR(100) NOT NULL,
      data JSON NOT NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_submissions_type (type),
      INDEX idx_submissions_created (created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS product_categories (
      id VARCHAR(191) NOT NULL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      slug VARCHAR(191) NOT NULL UNIQUE,
      description TEXT,
      image VARCHAR(500) DEFAULT '',
      alt VARCHAR(500) DEFAULT '',
      sort_order INT NOT NULL DEFAULT 0,
      is_active TINYINT(1) NOT NULL DEFAULT 1,
      seo JSON,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS blog_categories (
      id VARCHAR(191) NOT NULL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      slug VARCHAR(191) NOT NULL UNIQUE,
      description TEXT,
      sort_order INT NOT NULL DEFAULT 0,
      seo JSON,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS site_settings (
      \`key\` VARCHAR(191) NOT NULL PRIMARY KEY,
      value JSON NOT NULL,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  ];

  for (const sql of tableStatements) {
    await pool.query(sql);
  }

  await seedInitialData(pool);
}

async function seedInitialData(pool) {
  // 1. Users (Admin + optional default SEO user, configured via env vars)
  const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const adminPass = process.env.ADMIN_PASSWORD || '';
  if (adminEmail && adminPass) {
    await pool.query(
      `INSERT INTO app_users (id, email, name, password_hash, role)
       VALUES (?, ?, ?, ?, 'admin')
       ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), role = 'admin'`,
      ['user-admin', adminEmail, 'Admin', hashPassword(adminPass)]
    );
  }

  const seoEmail = (process.env.SEO_EMAIL || '').trim().toLowerCase();
  const seoPass = process.env.SEO_PASSWORD || '';
  if (seoEmail && seoPass) {
    const { rows: seoUserCount } = await pool.query(
      `SELECT COUNT(*) AS c FROM app_users WHERE role = 'seo'`
    );
    if (Number(seoUserCount[0]?.c || 0) === 0) {
      await pool.query(
        `INSERT IGNORE INTO app_users (id, email, name, password_hash, role)
         VALUES (?, ?, ?, ?, 'seo')`,
        ['user-seo-1', seoEmail, 'SEO Team', hashPassword(seoPass)]
      );
    }
  }

  // 2. Color Shades PDFs
  const { rows: shadeCount } = await pool.query(`SELECT COUNT(*) AS c FROM color_shades`);
  if (Number(shadeCount[0]?.c || 0) === 0) {
    const shades = [
      ['shade-1', 'Grout Color Shades', '/pdf/Grout Shades Card.pdf', 1],
      ['shade-2', 'Epoxy Color Shades', '/pdf/Epoxy Shades Card.pdf', 2],
      ['shade-3', 'Catalogue PDF', '/pdf/Catalogue.pdf', 3],
    ];
    for (const [id, label, pdfUrl, sortOrder] of shades) {
      await pool.query(
        `INSERT IGNORE INTO color_shades (id, label, pdf_url, sort_order, is_active) VALUES (?, ?, ?, ?, 1)`,
        [id, label, pdfUrl, sortOrder]
      );
    }
  }

  // 3. Page SEO defaults
  const { rows: seoCount } = await pool.query(`SELECT COUNT(*) AS c FROM page_seo`);
  if (Number(seoCount[0]?.c || 0) === 0) {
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
        `INSERT IGNORE INTO page_seo (id, page_path, page_name, title, description, canonical) VALUES (?, ?, ?, ?, ?, ?)`,
        [id, pagePath, pageName, title, description, pagePath]
      );
    }
  }

  // 4. Products
  const { rows: prodCount } = await pool.query(`SELECT COUNT(*) AS c FROM products`);
  if (Number(prodCount[0]?.c || 0) === 0) {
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
        `INSERT IGNORE INTO products (id, category_slug, slug, name, short_description, description, images, image_alts, features, tags, sku_no, tds_url, additional_info, popularity, show_in_menu, seo)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)`,
        [
          p.id, p.categorySlug, p.slug, p.name, p.shortDescription, p.description,
          JSON.stringify(p.images), JSON.stringify(p.imageAlts), JSON.stringify(p.features), JSON.stringify(p.tags),
          p.skuNo, p.tdsUrl, JSON.stringify(p.additionalInfo), p.popularity,
          JSON.stringify({ title: `${p.name} | Home Pride`, description: p.name }),
        ]
      );
    }
  }

  // 5. Blogs
  const { rows: blogCount } = await pool.query(`SELECT COUNT(*) AS c FROM blogs`);
  if (Number(blogCount[0]?.c || 0) === 0) {
    const initialBlogs = [
      ['blog-1', 'tile-adhesive-manufacturer-in-ghaziabad', 'Tile Adhesive Manufacturer in Ghaziabad: Products, Quality And Applications', 'Discover quality tile adhesive products, applications and the right solutions for your tiling projects.', '/uploads/site/010683-Tile-Adhesive-Manufacturer-in-Ghaziabad-768x512.webp', 'Tile adhesive manufacturer in Ghaziabad', 'Tile Adhesive', 'tile-adhesive', '2026-10-12', '<p>Choosing the right tile adhesive manufacturer in Ghaziabad ensures consistent bonding strength and durability for residential and commercial projects.</p>'],
      ['blog-2', 'best-tile-adhesive-for-bathroom-tiles', 'Best Tile Adhesive for Bathroom Tiles: A Wall and Floor Guide', 'Learn how to select the right adhesive for bathroom walls, floors and wet areas.', '/uploads/site/0d82c8-Best-Tile-Adhesive-for-Bathroom-Tiles-A-Wall-and-Floor-Guide-2-768x512.webp', 'Best tile adhesive for bathroom tiles', 'Bathroom Tiling', 'bathroom-tiling', '2026-09-20', '<p>Bathrooms experience constant moisture. Using a water-resistant, non-slip tile adhesive prevents hollowness and tile detachment.</p>'],
      ['blog-3', 'tile-adhesive-complete-guide', 'Tile Adhesive: Complete Guide To Types, Uses, Benefits, Application And Selection', 'Explore adhesive types, benefits and application techniques for better results.', '/uploads/site/5a9f91-ChatGPT-Image-Aug-3-2026-05_25_36-PM-768x512.webp', 'Complete guide to tile adhesive', 'Guides', 'guides', '2026-08-18', '<p>Understanding tile adhesive grades helps builders and contractors pick the exact formulation for ceramic, porcelain, and stone surfaces.</p>'],
      ['blog-4', 'tile-adhesive-price-guide', 'Tile Adhesive Price Guide: Everything Builders Need To Know Before Buying', 'Understand tile adhesive pricing, product selection and value for money.', '/uploads/site/93f315-ChatGPT-Image-Aug-10-2026-04_41_56-PM-768x512.webp', 'Tile adhesive price guide', 'Buying Guide', 'buying-guide', '2026-08-10', '<p>Real project savings come from coverage per 20 kg bag, reduced tile breakage, and zero rework.</p>'],
      ['blog-5', 'best-tile-adhesive-for-modern-construction', 'Best Tile Adhesive For Modern Construction: A Complete Installation Guide', 'Find practical tips for selecting adhesive and achieving a durable tile installation.', '/uploads/site/6a68fc-ChatGPT-Image-Aug-3-2026-06_09_58-PM-768x512.webp', 'Modern tile installation guide', 'Construction', 'construction', '2026-08-03', '<p>Modern large-format slabs and exterior cladding demand high-deformability adhesives.</p>'],
    ];
    for (const [id, slug, title, excerpt, image, alt, category, catSlug, date, content] of initialBlogs) {
      await pool.query(
        `INSERT IGNORE INTO blogs (id, slug, title, excerpt, image, alt, category, category_slug, categories, tags, date, author, content, seo)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Home Pride Team', ?, ?)`,
        [
          id, slug, title, excerpt, image, alt, category, catSlug,
          JSON.stringify([{ name: category, slug: catSlug }]),
          JSON.stringify([]),
          date, content,
          JSON.stringify({ title: `${title} | Home Pride`, description: excerpt }),
        ]
      );
    }
  }

  // 6. Projects
  const { rows: projCount } = await pool.query(`SELECT COUNT(*) AS c FROM projects`);
  if (Number(projCount[0]?.c || 0) === 0) {
    const initialProjects = [
      ['proj-1', 'delhi-public-school-delhi', 'Delhi Public School Delhi', '/project/dps-school.webp', 'Delhi Public School Delhi', 'Institutional', 'New Delhi', 'High-traffic corridor and classroom flooring installed with Home Pride tile adhesives.'],
      ['proj-2', 'aiims-delhi', 'AIIMS DELHI', '/project/aims.webp', 'AIIMS DELHI', 'Healthcare / Govt', 'New Delhi', 'Hygienic, moisture-resistant tile fixing and epoxy grouting solutions across medical blocks.'],
      ['proj-3', 'guru-teg-bahadur-hospital', 'Guru Teg Bahadur Hospital', '/project/gtb-hospital.webp', 'Hospital building', 'Healthcare / Govt', 'Delhi', 'Durable wall and floor tile installation built for continuous hospital footfall.'],
      ['proj-4', 'iit-campus', 'IIT CAMPUS', '/project/IIT-CAMPUS.webp', 'IIT CAMPUS', 'Institutional', 'Delhi NCR', 'Academic and residential blocks completed with Home Pride waterproofing and tile adhesive systems.'],
      ['proj-5', 'nbcc', 'NBCC', '/project/NBCC.webp', 'NBCC', 'Govt / Commercial', 'New Delhi', 'Large-scale government infrastructure project utilizing certified Home Pride construction chemicals.'],
      ['proj-6', 'rps-international-school', 'RPS INTERNATIONAL SCHOOL', '/project/RPS-SCHOOL.webp', 'RPS INTERNATIONAL SCHOOL', 'Institutional', 'NCR', 'Complete tiling and surface finishing across classrooms and washrooms.'],
    ];
    for (const [id, slug, name, image, alt, category, location, description] of initialProjects) {
      await pool.query(
        `INSERT IGNORE INTO projects (id, slug, name, image, alt, category, location, description, seo)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [id, slug, name, image, alt, category, location, description, JSON.stringify({ title: `${name} | Home Pride Projects`, description })]
      );
    }
  }

  // 7. Hero Banners
  const { rows: bannerCount } = await pool.query(`SELECT COUNT(*) AS c FROM hero_banners`);
  if (Number(bannerCount[0]?.c || 0) === 0) {
    const banners = [
      ['banner-1', 'Home Pride Banner 1', '/banners/desktop/new-1-1.webp', '/banners/tablet/new-1-1.webp', '/banners/mobile/mob-banner-1.webp', 5000, 1],
      ['banner-2', 'Home Pride Banner 2', '/banners/desktop/New-2-1.webp', '/banners/tablet/New-2-1.webp', '/banners/mobile/mob-banner-2.webp', 5000, 2],
      ['banner-3', 'Home Pride Banner 3', '/banners/desktop/oldnew-1-1.webp', '/banners/tablet/new-1-1.webp', '/banners/mobile/mob-banner-1.webp', 5000, 3],
    ];
    for (const [id, alt, desktop, tablet, mobile, durationMs, sortOrder] of banners) {
      await pool.query(
        `INSERT IGNORE INTO hero_banners (id, alt, desktop, tablet, mobile, duration_ms, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, 1)`,
        [id, alt, desktop, tablet, mobile, durationMs, sortOrder]
      );
    }
  }

  // 8. Solutions
  const { rows: solCount } = await pool.query(`SELECT COUNT(*) AS c FROM solutions`);
  if (Number(solCount[0]?.c || 0) === 0) {
    const sols = [
      ['sol-1', 'CLEANER', '/products/cleaning.webp', 'Bathroom cleaning and tile care', 'Protects tiles and stones, keeping surfaces clean and shiny.', '/sealer-densifier-epoxy-gel-powder-polish', 1],
      ['sol-2', 'WALL CARE', '/products/wallcare.webp', 'Wall care and smooth wall finishing', 'Protects and beautifies walls with smooth lasting finish.', '/wall-putty-plaster-pop', 2],
      ['sol-3', 'WATER PROOFING', '/products/waterproofing.webp', 'Construction and waterproofing work', 'Protects surfaces from water damage with lasting waterproof strength.', '/waterproofing-chemical', 3],
      ['sol-4', 'TILE & STONE ADHESIVE', '/products/tileandstone.webp', 'Tile and stone installation', 'Strong bonding for tiles and stones, ensuring lasting durability.', '/tile-adhesive', 4],
      ['sol-5', 'STONE CARE', '/products/stonecare.webp', 'Stone care and polished interior surfaces', 'Enhances shine and protects marble and stone surfaces.', '/sealer-densifier-epoxy-gel-powder-polish', 5],
      ['sol-6', 'GROUT', '/products/grout.webp', 'Professional construction finishing work', 'Fills tile and stone joints with durable, smooth finish.', '/tile-epoxy-grout', 6],
    ];
    for (const [id, title, image, alt, description, href, sortOrder] of sols) {
      await pool.query(
        `INSERT IGNORE INTO solutions (id, title, image, alt, description, href, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [id, title, image, alt, description, href, sortOrder]
      );
    }
  }

  // 9. Clients
  const { rows: clientCount } = await pool.query(`SELECT COUNT(*) AS c FROM clients`);
  if (Number(clientCount[0]?.c || 0) === 0) {
    const cls = [
      ['client-1', 'NBCC', '/clients/NBCC.webp', 'NBCC', 1],
      ['client-2', 'IIT Delhi', '/clients/IIT.webp', 'IIT Delhi', 2],
      ['client-3', 'Firoz Shah Kotla Stadium', '/clients/Firoz-Shah-Kotla.webp', 'Firoz Shah Kotla Stadium', 3],
      ['client-4', 'GAIL', '/clients/Gail.webp', 'GAIL', 4],
      ['client-5', 'Bhai Veer Singh Sadan', '/clients/Bhai-Veer-Singh-Sadan.webp', 'Bhai Veer Singh Sadan', 5],
      ['client-6', 'Delhi Metro', '/clients/Delhi-Metro.webp', 'Delhi Metro', 6],
    ];
    for (const [id, name, image, alt, sortOrder] of cls) {
      await pool.query(
        `INSERT IGNORE INTO clients (id, name, image, alt, sort_order) VALUES (?, ?, ?, ?, ?)`,
        [id, name, image, alt, sortOrder]
      );
    }
  }

  // 10. Product Categories
  const { rows: catCount } = await pool.query(`SELECT COUNT(*) AS c FROM product_categories`);
  if (Number(catCount[0]?.c || 0) === 0) {
    const cats = [
      ['cat-1', 'Tile & Stone Adhesives', 'tile-adhesive', 'Strong bonding tile and stone adhesives for floors, walls, and facades.', '/products/tileandstone.webp', 'Tile & Stone Adhesives', 1],
      ['cat-2', 'Water proofing', 'waterproofing', 'Waterproofing chemical solutions for roofs, bathrooms, and basements.', '/products/waterproofing.webp', 'Water proofing', 2],
      ['cat-3', 'grouts', 'grouts', 'Epoxy and cementitious grouts for durable, stain-free tile joints.', '/products/grout.webp', 'grouts', 3],
      ['cat-4', 'wall care', 'wall-care', 'Wall putty, plaster, and POP for smooth interior and exterior walls.', '/products/wallcare.webp', 'wall care', 4],
      ['cat-5', 'cleaners', 'tile-and-tap-cleaner', 'Tile, tap, and epoxy haze cleaners for spotless surfaces.', '/products/cleaning.webp', 'cleaners', 5],
      ['cat-6', 'marble & stone care', 'stone-care', 'Sealers, densifiers, epoxy gel, mastic, and powder polish for natural stone.', '/products/stonecare.webp', 'marble & stone care', 6],
      ['cat-7', 'tools', 'tiling-tools', 'Tile spacers, leveling clips, and notched trowels for precision installation.', '/solutions/tile-spacer-tool.webp', 'tools', 7],
    ];
    for (const [id, name, slug, desc, image, alt, sortOrder] of cats) {
      await pool.query(
        `INSERT IGNORE INTO product_categories (id, name, slug, description, image, alt, sort_order, is_active, seo)
         VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?)`,
        [id, name, slug, desc, image, alt, sortOrder, JSON.stringify({ title: `${name} | Home Pride`, description: desc })]
      );
    }
  }

  // 10b. Blog Categories
  const { rows: blogCatCount } = await pool.query(`SELECT COUNT(*) AS c FROM blog_categories`);
  if (Number(blogCatCount[0]?.c || 0) === 0) {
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
    let idx = 1;
    for (const [name, slug] of baseBlogCats) {
      await pool.query(
        `INSERT IGNORE INTO blog_categories (id, name, slug, sort_order) VALUES (?, ?, ?, ?)`,
        [`bcat-${idx}`, name, slug, idx]
      );
      idx += 1;
    }
  }

  // 11. Site Settings (robots.txt & sitemap_config)
  const siteBase = getSiteUrl();
  await pool.query(
    `INSERT IGNORE INTO site_settings (\`key\`, value) VALUES (?, ?)`,
    [
      'robots_txt',
      JSON.stringify({
        content: `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n\nSitemap: ${siteBase}/sitemap_index.xml`,
      }),
    ]
  );
  await pool.query(
    `INSERT IGNORE INTO site_settings (\`key\`, value) VALUES (?, ?)`,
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
