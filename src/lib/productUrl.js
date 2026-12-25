export const PRODUCT_CATEGORY_URL_MAP = {
  'tile-adhesive': 'tile-adhesive',
  adhesives: 'tile-adhesive',
  waterproofing: 'waterproofing',
  'waterproofing-chemical': 'waterproofing',
  grouts: 'grouts',
  'tile-epoxy-grout': 'grouts',
  wallcare: 'wall-care',
  'wall-care': 'wall-care',
  'wall-putty-plaster-pop': 'wall-care',
  cleaner: 'tile-and-tap-cleaner',
  'tile-and-tap-cleaner': 'tile-and-tap-cleaner',
  marble: 'stone-care',
  'stone-care': 'stone-care',
  tools: 'tiling-tools',
  'tiling-tools': 'tiling-tools',
};

export function getProductCategoryUrlSlug(categorySlug) {
  const key = String(categorySlug || 'tile-adhesive').trim().toLowerCase();
  return PRODUCT_CATEGORY_URL_MAP[key] || key;
}

export function getProductUrl(product) {
  if (!product) return '/shop';
  return `/product/${getProductCategoryUrlSlug(product.categorySlug)}/${product.slug}`;
}
