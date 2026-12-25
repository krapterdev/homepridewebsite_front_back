# homepride_frontend

Home Pride official web application built with **Next.js (App Router)**, featuring dynamic JSON-driven content (`data/`), built-in Next.js API routes, and an `/admin` CMS dashboard.

## Features

- **Next.js App Router** frontend & backend in a single project
- **Dynamic Data (`data/*.json`)**:
  - `data/products.json` — Products & product detail pages (`/products`, `/product/[categorySlug]/[productSlug]`)
  - `data/blogs.json` — Blog listing & detail pages (`/blogs`, `/blogs/[slug]`)
  - `data/projects.json` — Projects showcase & detail pages (`/projects`, `/projects/[slug]`)
  - `data/heroBanners.json` — Responsive hero slider banners
  - `data/solutions.json` — Solution cards
  - `data/clients.json` — Client logos
  - `data/submissions.json` — Contact, Dealer, Partner, Job & Newsletter form submissions
- **Admin Dashboard (`/admin`)** — Password-protected CMS to add/edit/delete products, blogs, projects, banners, solutions, clients, and view form inquiries.
- **Calculators & PDF Viewer** — Tile adhesive, grout, wall putty, wall plaster calculators, and interactive shade card/catalogue PDF viewer.

---

## Local Development (Port 3333)

> **Important (Windows + WSL):** Because this project is located inside WSL Ubuntu (`~/projects/home-pride-reactjs`), always run `npm` commands inside an **Ubuntu (WSL)** terminal (not Windows CMD).

```bash
# 1. Open Ubuntu (WSL) terminal and go to project folder
cd ~/projects/home-pride-reactjs

# 2. Install dependencies (if needed)
npm install

# 3. Start development server on port 3333
npm run dev
```

Open in browser:
- **Website:** `http://localhost:3333`
- **Admin Panel:** `http://localhost:3333/admin` (default password: `admin123`, override via `ADMIN_PASSWORD` in `.env.local`)

### Production Build Check
```bash
npm run build
npm run start   # runs on port 3333
```

---

## Deploying to Vercel + Custom Domain

1. Push your latest code to GitHub (`main` branch).
2. Go to [vercel.com](https://vercel.com) → **Add New → Project** → Import `krapterdev/homepride_frontend`.
3. Add **Environment Variables** in Vercel Project Settings:
   - `ADMIN_PASSWORD` = your secure admin password
   - `ADMIN_SECRET` = a long random secret string for session cookies
4. Click **Deploy**.
5. **Connect Custom Domain:**
   - Go to **Project Settings → Domains** → Add your domain (e.g. `process.env.NEXT_PUBLIC_SITE_URL || ` and `www.process.env.NEXT_PUBLIC_SITE_URL || `).
   - Add the DNS records shown by Vercel (`A` record `@ -> 76.76.21.21` and `CNAME` `www -> cname.vercel-dns.com`) in your domain provider's DNS panel.
   - Vercel automatically provisions HTTPS/SSL once DNS propagates.

> **Note on Production Persistence:** In local development, `/admin` edits and form submissions persist directly to `data/*.json`. On Vercel serverless functions, the runtime filesystem is read-only, so connect a database (e.g. Vercel Postgres, Supabase, or MongoDB) in `src/lib/dataStore.js` if you need persistent writes in production.
