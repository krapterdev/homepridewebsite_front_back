/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  compress: true,
  poweredByHeader: false,
  serverExternalPackages: ['mysql2', 'sharp'],
  images: {
    unoptimized: true,
    formats: ['image/webp'],
  },
  async redirects() {
    return [
      { source: '/banners/desktop/new-1-1.png', destination: '/banners/desktop/new-1-1.webp', permanent: true },
      { source: '/banners/desktop/fddfdfnew-1-1.png', destination: '/banners/desktop/fddfdfnew-1-1.webp', permanent: true },
      { source: '/products/wallcare.png', destination: '/products/wallcare.webp', permanent: true },
      { source: '/products/waterproofing.png', destination: '/products/waterproofing.webp', permanent: true },
      { source: '/products/tileandstone.png', destination: '/products/tileandstone.webp', permanent: true },
      { source: '/products/stonecare.png', destination: '/products/stonecare.webp', permanent: true },
      { source: '/products/grout.png', destination: '/products/grout.webp', permanent: true },
      { source: '/products/cleaning.png', destination: '/products/cleaning.webp', permanent: true },
      { source: '/after.png', destination: '/after.webp', permanent: true },
      { source: '/before.png', destination: '/before.webp', permanent: true },
      { source: '/our-values.jpg', destination: '/our-values.webp', permanent: true },
      { source: '/project/aims.png', destination: '/project/aims.webp', permanent: true },
      { source: '/project/dps-school.jpg', destination: '/project/dps-school.webp', permanent: true },
      { source: '/project/gtb-hospital.jpg', destination: '/project/gtb-hospital.webp', permanent: true },
      { source: '/clients/IIT.png', destination: '/clients/IIT.webp', permanent: true },
      { source: '/clients/Gail.png', destination: '/clients/Gail.webp', permanent: true },
      { source: '/clients/NBCC.png', destination: '/clients/NBCC.webp', permanent: true },
      { source: '/clients/Bhai-Veer-Singh-Sadan.png', destination: '/clients/Bhai-Veer-Singh-Sadan.webp', permanent: true },
      { source: '/clients/Delhi-Metro.png', destination: '/clients/Delhi-Metro.webp', permanent: true },
      { source: '/clients/Firoz-Shah-Kotla.png', destination: '/clients/Firoz-Shah-Kotla.webp', permanent: true },
      { source: '/uploads/site/6a68fc-ChatGPT-Image-Aug-3-2026-06_09_58-PM-768x512.png', destination: '/uploads/site/6a68fc-ChatGPT-Image-Aug-3-2026-06_09_58-PM-768x512.webp', permanent: true },
      { source: '/uploads/site/5a9f91-ChatGPT-Image-Aug-3-2026-05_25_36-PM-768x512.png', destination: '/uploads/site/5a9f91-ChatGPT-Image-Aug-3-2026-05_25_36-PM-768x512.webp', permanent: true },
      { source: '/uploads/site/93f315-ChatGPT-Image-Aug-10-2026-04_41_56-PM-768x512.png', destination: '/uploads/site/93f315-ChatGPT-Image-Aug-10-2026-04_41_56-PM-768x512.webp', permanent: true },
      { source: '/uploads/site/010683-Tile-Adhesive-Manufacturer-in-Ghaziabad-768x512.jpg', destination: '/uploads/site/010683-Tile-Adhesive-Manufacturer-in-Ghaziabad-768x512.webp', permanent: true },
      { source: '/uploads/site/0d82c8-Best-Tile-Adhesive-for-Bathroom-Tiles-A-Wall-and-Floor-Guide-2-768x512.jpg', destination: '/uploads/site/0d82c8-Best-Tile-Adhesive-for-Bathroom-Tiles-A-Wall-and-Floor-Guide-2-768x512.webp', permanent: true },
      { source: '/uploads/site/020e4a-Epoxy-Joint-Grout-Part-3-Bucket-1-720x480.png', destination: '/uploads/site/020e4a-Epoxy-Joint-Grout-Part-3-Bucket-1-720x480.webp', permanent: true },
      { source: '/uploads/site/ccdb52-Epoxy-Joint-Grout-Part-2-Bucket-1-720x480.png', destination: '/uploads/site/ccdb52-Epoxy-Joint-Grout-Part-2-Bucket-1-720x480.webp', permanent: true },
      { source: '/uploads/site/babdc5-AJ-POP-UP-4-1.png', destination: '/uploads/site/babdc5-AJ-POP-UP-4-1.webp', permanent: true },
    ];
  },
  async headers() {
    const immutableHeaders = [
      { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
    ];
    const pdfHeaders = [
      { key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' },
      { key: 'Accept-Ranges', value: 'bytes' },
    ];
    const securityHeaders = [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },
      { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    ];
    return [
      { source: '/:path*', headers: securityHeaders },
      { source: '/uploads/:path*', headers: immutableHeaders },
      { source: '/products/:path*', headers: immutableHeaders },
      { source: '/banners/:path*', headers: immutableHeaders },
      { source: '/project/:path*', headers: immutableHeaders },
      { source: '/clients/:path*', headers: immutableHeaders },
      { source: '/solutions/:path*', headers: immutableHeaders },
      { source: '/aboutusimg/:path*', headers: immutableHeaders },
      { source: '/about/:path*', headers: immutableHeaders },
      { source: '/epoxy-remover/:path*', headers: immutableHeaders },
      { source: '/grout-filler/:path*', headers: immutableHeaders },
      { source: '/tile-solution/:path*', headers: immutableHeaders },
      { source: '/:file*.webp', headers: immutableHeaders },
      { source: '/pdf/:path*', headers: pdfHeaders },
    ];
  },
  turbopack: {},
  webpack: (config) => {
    config.resolve.alias.canvas = false;
    return config;
  },
};

export default nextConfig;
