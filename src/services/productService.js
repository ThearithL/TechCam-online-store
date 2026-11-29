import { createCollection, fail } from './collection'
import { read, write } from '@/utils/storage'
import { uid, uniqueSlug } from '@/utils/ids'

const num = (v, d = 0) => (Number.isFinite(Number(v)) ? Number(v) : d)
const iso = (v) => (v && !Number.isNaN(Date.parse(v)) ? v : new Date().toISOString())

function normalize(p) {
  if (!p.id || !p.name) return null
  const price = Math.max(0, num(p.price))
  const dp = p.discountPrice == null || p.discountPrice === '' ? null : num(p.discountPrice, null)
  return {
    id: String(p.id), name: String(p.name), slug: String(p.slug || p.id), description: String(p.description || ''),
    price, discountPrice: dp && dp > 0 && dp < price ? dp : null,
    images: Array.isArray(p.images) ? p.images.filter((i) => typeof i === 'string' && i) : [],
    categoryId: p.categoryId || '', brandId: p.brandId || '', sku: String(p.sku || ''),
    stock: Math.max(0, Math.floor(num(p.stock))), lowStockThreshold: Math.max(0, Math.floor(num(p.lowStockThreshold, 5))),
    specifications: p.specifications && typeof p.specifications === 'object' && !Array.isArray(p.specifications) ? p.specifications : {},
    colors: Array.isArray(p.colors) ? p.colors.filter((c) => c && c.name).map((c) => ({ name: String(c.name), hex: String(c.hex || '#111827') })) : [],
    warranty: String(p.warranty || ''), featured: !!p.featured, sold: Math.max(0, Math.floor(num(p.sold))),
    createdAt: iso(p.createdAt), updatedAt: iso(p.updatedAt)
  }
}
const col = createCollection('products', { normalize })

// Returns a map of field -> message (empty when valid).
export function validateProduct(d, all, selfId) {
  const e = {}
  if (!String(d.name || '').trim()) e.name = 'Required'
  if (!d.categoryId) e.categoryId = 'Required'
  if (!d.brandId) e.brandId = 'Required'
  const price = Number(d.price)
  if (!(price > 0)) e.price = 'Must be greater than 0'
  if (d.discountPrice !== '' && d.discountPrice != null) {
    const dp = Number(d.discountPrice)
    if (!(dp > 0 && dp < price)) e.discountPrice = 'Must be above 0 and below the price (or leave empty)'
  }
  const stock = Number(d.stock)
  if (!Number.isInteger(stock) || stock < 0) e.stock = 'Whole number 0 or more'
  const sku = String(d.sku || '').trim().toLowerCase()
  if (sku && all.some((p) => p.id !== selfId && p.sku.toLowerCase() === sku)) e.sku = 'SKU already used by another product'
  return e
}

export const productService = {
  all: col.all,
  get: col.get,
  // Resolve by id or slug (used by the product page URL).
  find: (idOrSlug) => col.all().find((p) => p.id === idOrSlug || p.slug === idOrSlug) || null,
  subscribe: col.subscribe,
  countBy: (field, value) => col.all().filter((p) => p[field] === value).length,

  create(input) {
    const all = col.all(), errors = validateProduct(input, all)
    if (Object.keys(errors).length) return fail('validation', 'Please fix the highlighted fields', { errors })
    const now = new Date().toISOString(), id = uid('p')
    const p = normalize({
      sold: 0, lowStockThreshold: 5, ...input, id, name: input.name.trim(), createdAt: now, updatedAt: now,
      slug: uniqueSlug(input.name, all.map((x) => x.slug), 'product'),
      sku: String(input.sku || '').trim() || `TC-${id.slice(2, 8).toUpperCase()}`
    })
    return col.insert(p)
  },
  update(id, patch) {
    const all = col.all(), cur = all.find((p) => p.id === id)
    if (!cur) return fail('notFound', 'Product not found')
    const merged = { ...cur, ...patch }
    const errors = validateProduct(merged, all, id)
    if (Object.keys(errors).length) return fail('validation', 'Please fix the highlighted fields', { errors })
    const res = col.update(id, normalize({ ...merged, name: String(merged.name).trim(), sku: String(merged.sku || '').trim() || cur.sku, slug: cur.slug, id }))
    return res
  },
  remove(id) {
    const r = col.remove(id)
    if (r.ok) productService.forgetRecent(id)
    return r
  },
  // Stock helpers (used by checkout, cancellation and the Inventory page).
  setStock(id, qty) {
    const n = Math.floor(Number(qty))
    if (!Number.isFinite(n) || n < 0) return fail('validation', 'Stock must be a whole number, 0 or more')
    return col.update(id, { stock: n })
  },
  adjustMany(changes) { // changes: [{ id, stockDelta, soldDelta }] applied in ONE write
    const list = col.all()
    for (const c of changes) {
      const p = list.find((x) => x.id === c.id)
      if (!p) continue
      p.stock = Math.max(0, p.stock + (c.stockDelta || 0)); p.sold = Math.max(0, p.sold + (c.soldDelta || 0)); p.updatedAt = new Date().toISOString()
    }
    return col.replaceAll(list)
  },
  // Recently viewed ids (small, per browser).
  recent: () => read('recent', [], Array.isArray).filter((x) => typeof x === 'string'),
  pushRecent(id) { write('recent', [id, ...this.recent().filter((x) => x !== id)].slice(0, 8)) },
  forgetRecent(id) { const r = this.recent(); if (r.includes(id)) write('recent', r.filter((x) => x !== id)) }
}

