// Search + filter + sort. Filters combine with AND.
export function filterProducts(list, f, catName = () => '') {
  const tokens = (f.q || '').toLowerCase().split(/\s+/).filter(Boolean)
  const r = list.filter((p) => {
    if (tokens.length) {
      const hay = [p.name, p.brand, catName(p.category), ...Object.values(p.specifications || {})].join(' ').toLowerCase()
      if (!tokens.every((t) => hay.includes(t))) return false
    }
    if (f.category && p.category !== f.category) return false
    if (f.brands?.length && !f.brands.includes(p.brand)) return false
    if (f.min && p.price < f.min) return false
    if (f.max && p.price > f.max) return false
    if (f.rating && p.rating < f.rating) return false
    if (f.avail === 'in' && p.stock < 1) return false
    if (f.avail === 'out' && p.stock > 0) return false
    if (f.discount && !(p.discount > 0)) return false
    if (f.isNew && !p.newArrival) return false
    return true
  })
  const sorts = {
    featured: (a, b) => (b.featured - a.featured) || b.rating - a.rating,
    newest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    best: (a, b) => b.sold - a.sold,
    rated: (a, b) => b.rating - a.rating
  }
  return r.sort(sorts[f.sort] || sorts.featured)
}
