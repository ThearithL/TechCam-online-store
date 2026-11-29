import { hasDiscount, unitPrice } from './pricing'
// Search + filter + sort. Filters combine with AND. Prices are compared on the price the customer pays.
export function filterProducts(list, f, helpers = {}) {
  const { catName = () => '', brandName = () => '' } = helpers
  const tokens = (f.q || '').toLowerCase().split(/\s+/).filter(Boolean)
  const r = list.filter((p) => {
    if (tokens.length) {
      const hay = [p.name, p.sku, p.description, brandName(p.brandId), catName(p.categoryId), ...Object.values(p.specifications || {})].join(' ').toLowerCase()
      if (!tokens.every((t) => hay.includes(t))) return false
    }
    if (f.category && p.categoryId !== f.category) return false
    if (f.brands?.length && !f.brands.includes(p.brandId)) return false
    const price = unitPrice(p)
    if (f.min && price < f.min) return false
    if (f.max && price > f.max) return false
    if (f.avail === 'in' && p.stock < 1) return false
    if (f.avail === 'out' && p.stock > 0) return false
    if (f.discount && !hasDiscount(p)) return false
    return true
  })
  const byNew = (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  const sorts = {
    featured: (a, b) => (Number(b.featured) - Number(a.featured)) || byNew(a, b),
    newest: byNew,
    'price-asc': (a, b) => unitPrice(a) - unitPrice(b),
    'price-desc': (a, b) => unitPrice(b) - unitPrice(a),
    best: (a, b) => (b.sold - a.sold) || byNew(a, b)
  }
  return [...r].sort(sorts[f.sort] || sorts.featured)
}
