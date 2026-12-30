-- Home Pride MySQL / MariaDB Schema for Hostinger
-- Note: The app also runs CREATE TABLE IF NOT EXISTS automatically on startup/first request.
-- Import this file via Hostinger phpMyAdmin only if you want to create tables manually.

CREATE TABLE IF NOT EXISTS products (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS blogs (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS projects (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS hero_banners (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS solutions (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  image VARCHAR(500) DEFAULT '',
  alt VARCHAR(500) DEFAULT '',
  description TEXT,
  href VARCHAR(500) DEFAULT '/',
  sort_order INT NOT NULL DEFAULT 0,
  INDEX idx_solutions_sort (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS clients (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  image VARCHAR(500) DEFAULT '',
  alt VARCHAR(500) DEFAULT '',
  sort_order INT NOT NULL DEFAULT 0,
  INDEX idx_clients_sort (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS color_shades (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  label VARCHAR(255) NOT NULL,
  pdf_url VARCHAR(500) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  INDEX idx_color_shades_sort (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS page_seo (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS seo_change_requests (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS app_users (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  email VARCHAR(191) NOT NULL UNIQUE,
  name VARCHAR(255) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'seo',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS submissions (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  type VARCHAR(100) NOT NULL,
  data JSON NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_submissions_type (type),
  INDEX idx_submissions_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS product_categories (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS blog_categories (
  id VARCHAR(191) NOT NULL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(191) NOT NULL UNIQUE,
  description TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  seo JSON,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS site_settings (
  `key` VARCHAR(191) NOT NULL PRIMARY KEY,
  value JSON NOT NULL,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
