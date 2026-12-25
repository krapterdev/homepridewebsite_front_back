import { getSiteSetting, readCollection } from '@/lib/dataStore';
import { TOOL_PRODUCT_SLOTS, resolveMediaSrc } from '@/lib/toolProductSlots';
import { getProductUrl } from '@/lib/productUrl';

export { TOOL_PRODUCT_SLOTS, resolveMediaSrc };

export async function getToolProductsConfig() {
  const [saved, products] = await Promise.all([
    getSiteSetting('tool_products').catch(() => null),
    readCollection('products').catch(() => []),
  ]);

  const savedMap = saved && typeof saved === 'object' ? saved : {};
  const productById = new Map(products.map((p) => [p.id, p]));

  const resolved = {};
  for (const slot of TOOL_PRODUCT_SLOTS) {
    const cfg = savedMap[slot.key] || {};
    const linked = cfg.productId ? productById.get(cfg.productId) : null;

    const linkedUrl = linked ? getProductUrl(linked) : '';
    const linkedImg =
      linked && Array.isArray(linked.images) && linked.images[0]
        ? resolveMediaSrc(linked.images[0])
        : '';

    resolved[slot.key] = {
      productId: cfg.productId || '',
      name: cfg.name || linked?.name || slot.defaultName,
      image: resolveMediaSrc(cfg.image) || linkedImg || slot.defaultImage,
      url: cfg.url || linkedUrl || slot.defaultUrl,
      grade: cfg.grade || slot.defaultGrade || '',
      color: cfg.color || slot.defaultColor || '',
    };
  }

  return resolved;
}
