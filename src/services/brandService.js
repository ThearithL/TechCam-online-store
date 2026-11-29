import { createCollection, fail } from './collection'
import { productService } from './productService'
import { uid, uniqueSlug } from '@/utils/ids'

const normalize = (b) => (b.id && b.name ? { id: String(b.id), name: String(b.name), slug: String(b.slug || b.id), logo: typeof b.logo === 'string' ? b.logo : '', createdAt: b.createdAt || new Date().toISOString(), updatedAt: b.updatedAt || b.createdAt || new Date().toISOString() } : null)
const col = createCollection('brands', { normalize })
const check = (name, all, selfId) => {
  const n = String(name || '').trim()
  if (!n) return 'Name is required'
  if (all.some((b) => b.id !== selfId && b.name.toLowerCase() === n.toLowerCase())) return 'A brand with this name already exists'
  return ''
}
export const brandService = {
  all: col.all, get: col.get, subscribe: col.subscribe,
  countProducts: (id) => productService.countBy('brandId', id),
  create({ name, logo }) {
    const all = col.all(), msg = check(name, all)
    if (msg) return fail('validation', msg, { errors: { name: msg } })
    const now = new Date().toISOString()
    return col.insert(normalize({ id: uid('br'), name: name.trim(), slug: uniqueSlug(name, all.map((b) => b.slug), 'brand'), logo: logo || '', createdAt: now, updatedAt: now }))
  },
  update(id, { name, logo }) {
    const msg = check(name, col.all(), id)
    if (msg) return fail('validation', msg, { errors: { name: msg } })
    return col.update(id, { name: name.trim(), logo: logo || '' })
  },
  remove(id) {
    const n = productService.countBy('brandId', id)
    if (n > 0) return fail('inUse', `${n} product(s) use this brand. Reassign or delete them first.`, { count: n })
    return col.remove(id)
  }
}
