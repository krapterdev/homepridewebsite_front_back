export function toMenuProducts(products = []) {
  return products
    .filter((p) => p.showInMenu !== false)
    .map((p) => ({
      id: p.id,
      slug: p.slug,
      categorySlug: p.categorySlug,
      name: p.name,
      menuTitle: p.menuTitle || '',
      menuImage: p.menuImage || '',
      images: Array.isArray(p.images) ? p.images.slice(0, 1) : [],
      showInMenu: p.showInMenu !== false,
      popularity: p.popularity ?? 50,
    }));
}

export function toSchemaList(pageSeoList = []) {
  return pageSeoList
    .filter((p) => p.schemaJson)
    .map((p) => ({
      pagePath: p.pagePath,
      schemaJson: p.schemaJson,
    }));
}

export function toProductCards(products = []) {
  return products.map((p) => ({
    id: p.id,
    slug: p.slug,
    categorySlug: p.categorySlug,
    name: p.name,
    images: Array.isArray(p.images) ? p.images.slice(0, 1) : [],
    imageAlts: Array.isArray(p.imageAlts) ? p.imageAlts.slice(0, 1) : [],
    tags: Array.isArray(p.tags) ? p.tags : [],
    popularity: p.popularity ?? 50,
    averageRating: p.averageRating,
    rating: p.rating,
    createdAt: p.createdAt,
  }));
}

export function toBlogCards(blogs = []) {
  return blogs.map((b) => ({
    id: b.id,
    slug: b.slug,
    title: b.title,
    excerpt: b.excerpt || '',
    image: b.image || '',
    alt: b.alt || b.title || '',
    category: b.category || '',
    categorySlug: b.categorySlug || '',
    categories: Array.isArray(b.categories) ? b.categories : [],
    tags: Array.isArray(b.tags) ? b.tags : [],
    date: b.date || '',
    author: b.author || '',
  }));
}
