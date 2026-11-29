import { createCollection, fail } from './collection'
import { productService } from './productService'
import { uid, uniqueSlug } from '@/utils/ids'

const normalize = (c) => (c.id && c.name ? {
  id: String(c.id), slug: String(c.slug || c.id),
  name: typeof c.name === 'object' ? { en: String(c.name.en || ''), km: String(c.name.km || c.name.en || '') } : { en: String(c.name), km: String(c.name) },
  description: { en: String(c.description?.en ?? (typeof c.description === 'string' ? c.description : '')) },
  image: typeof c.image === 'string' ? c.image : '', createdAt: c.createdAt || new Date().toISOString(), updatedAt: c.updatedAt || c.createdAt || new Date().toISOString()
} : null)
const col = createCollection('categories', { normalize })
const check = (f, all, selfId) => {
  const e = {}, en = String(f.en || '').trim()
  if (!en) e.en = 'Name is required'
  else if (all.some((c) => c.id !== selfId && c.name.en.toLowerCase() === en.toLowerCase())) e.en = 'A category with this name already exists'
  return e
}

export const categoryService = {
  all: col.all, get: col.get, subscribe: col.subscribe,
  find: (idOrSlug) => col.all().find((c) => c.id === idOrSlug || c.slug === idOrSlug) || null,
  countProducts: (id) => productService.countBy('categoryId', id),
  create({ en, km, description, image }) {
    const all = col.all(), errors = check({ en }, all)
    if (Object.keys(errors).length) return fail('validation', errors.en, { errors })
    const now = new Date().toISOString()
    return col.insert(normalize({ id: uid('cat'), slug: uniqueSlug(en, all.map((c) => c.slug), 'category'), name: { en: en.trim(), km: (km || en).trim() }, description: { en: description || '' }, image: image || '', createdAt: now, updatedAt: now }))
  },
  update(id, { en, km, description, image }) {
    const errors = check({ en }, col.all(), id)
    if (Object.keys(errors).length) return fail('validation', errors.en, { errors })
    return col.update(id, { name: { en: en.trim(), km: (km || en).trim() }, description: { en: description || '' }, image: image || '' })
  },
  remove(id) {
    const n = productService.countBy('categoryId', id)
    if (n > 0) return fail('inUse', `${n} product(s) use this category. Reassign or delete them first.`, { count: n })
    return col.remove(id)
  }
}
