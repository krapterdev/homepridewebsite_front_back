# Hostinger Business Deployment Guide (Next.js + MySQL + Local Storage)

Yeh project ab **Hostinger Business** (Node.js hosting) ke liye configure hai — frontend, backend API routes, admin panel, MySQL database, aur local file/PDF storage sab Hostinger par hi chalega.

## 1. Hostinger par MySQL Database banayein
1. Hostinger hPanel → **Databases → Management → Create a New MySQL Database**.
2. Database Name, Username, Password aur Host note karein.
3. Tables automatically first request/startup par create & seed ho jayenge (`ensureSchema()`).
   - Agar manually import karna ho toh phpMyAdmin me [database/schema.mysql.sql](./database/schema.mysql.sql) import kar sakte hain.

## 2. Environment Variables set karein
Hostinger hPanel ke Node.js app settings (ya server par `.env.local` / `.env` file) me yeh variables add karein (template: `.env.example`):

```env
NEXT_PUBLIC_SITE_URL=https://yourdomain.com

DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=your_db_name
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_POOL_SIZE=10
DB_SSL=false

ADMIN_EMAIL=admin@yourdomain.com
ADMIN_PASSWORD=your-strong-password
ADMIN_SECRET=long-random-secret-key

UPLOAD_DIR=
MAX_UPLOAD_MB=25
WEBP_QUALITY=80
MAX_IMAGE_WIDTH=1920

SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_USER=enquiry@yourdomain.com
SMTP_PASS=your-email-password
ENQUIRY_TO_EMAIL=enquiry@yourdomain.com
```

> **Tip:** Agar Hostinger redeploy ke dauran project folder replace karta hai, toh `UPLOAD_DIR` ko ek persistent absolute path par set karein (e.g. `/home/u123456789/homepride-uploads`) taaki uploaded images aur PDFs safe rahein.

## 3. Build & Start Commands (Hostinger Node.js App)
- **Node.js Version:** 20.x ya 22.x / 24.x
- **Install command:** `npm install`
- **Build command:** `npm run build`
- **Start command:** `npm run start`
- **Admin Panel URL:** `https://yourdomain.com/admin`

## 4. Storage & WebP Optimization
- Repo ki saari local images `.webp` format me convert ho chuki hain aur purani `.png`/`.jpg` URLs ke liye 301 redirects `next.config.mjs` me active hain.
- Admin panel se koi bhi nayi image upload karne par server (`sharp`) use automatically **WebP** me resize (max width `1920px`) aur compress (quality `80`) karke Hostinger disk (`UPLOAD_DIR`) par save karta hai.
- PDFs directly Hostinger disk par save hote hain aur `/api/media/[...key]` route se HTTP `Range` support + long cache headers ke saath fast serve hote hain.
- Mobile speed improve karne ke liye:
  - `HomePridePdfViewer` (`react-pdf` + `pdfjs-dist`) ab sirf tab load hota hai jab user PDF open kare.
  - Hero banner mobile/tablet/desktop media-matched `<link rel="preload">` ke saath load hota hai.
  - Below-the-fold project images lazy-load hoti hain.
  - Static assets par 1-year immutable `Cache-Control` aur gzip/brotli `compress: true` enabled hai.

## 5. Existing Supabase / Old External URLs (Optional)
Kuch default tool slot images (`src/lib/toolProductSlots.js`, `src/components/common/Footer.jsx`, `TileAdhesiveRecommender.jsx`, `WallPuttyCalculator.jsx`, `CalculateJointFillerCoverage.jsx`) abhi purane external URLs ko fallback ke roop me rakhti hain. Admin Panel → **Calculator Products** tab se ya local image upload karke unhe bhi apne Hostinger server par migrate kar sakte hain.
