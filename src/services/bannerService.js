import { createCollection, fail } from './collection'
import { uid } from '@/utils/ids'

export const BANNER_TYPES = ['hero', 'promo']
export const BANNER_THEMES = ['blue', 'indigo', 'cyan', 'slate']
const normalize = (b) => (b.id && BANNER_TYPES.includes(b.type) ? {
  id: String(b.id), type: b.type, tag: String(b.tag || ''), title: String(b.title || ''), subtitle: String(b.subtitle || ''),
  buttonText: String(b.buttonText || ''), link: String(b.link || ''), image: typeof b.image === 'string' ? b.image : '',
  theme: BANNER_THEMES.includes(b.theme) ? b.theme : 'blue', active: b.active !== false, order: Number.isFinite(Number(b.order)) ? Number(b.order) : 0,
  createdAt: b.createdAt || new Date().toISOString(), updatedAt: b.updatedAt || b.createdAt || new Date().toISOString()
} : null)
const col = createCollection('banners', { normalize })
const byOrder = (a, b) => a.order - b.order || a.createdAt.localeCompare(b.createdAt)
// A link is empty, an internal path ("/shop?category=...") or an http(s) URL.
export const validLink = (l) => !l || /^\/(?!\/)/.test(l) || /^https?:\/\/\S+$/i.test(l)

function check(d) {
  const e = {}
  if (!BANNER_TYPES.includes(d.type)) e.type = 'Choose a type'
  if (!String(d.title || '').trim()) e.title = 'Title is required'
  if (!validLink(String(d.link || '').trim())) e.link = 'Use a path starting with / (e.g. /shop) or a full https:// URL'
  return e
}
export const bannerService = {
  all: () => col.all().sort(byOrder), get: col.get, subscribe: col.subscribe,
  create(d) {
    const errors = check(d)
    if (Object.keys(errors).length) return fail('validation', 'Please fix the highlighted fields', { errors })
    const siblings = col.all().filter((b) => b.type === d.type), now = new Date().toISOString()
    const order = siblings.length ? Math.max(...siblings.map((b) => b.order)) + 1 : 1
    return col.insert(normalize({ ...d, id: uid('bn'), title: d.title.trim(), link: String(d.link || '').trim(), order, createdAt: now, updatedAt: now }))
  },
  update(id, d) {
    const cur = col.get(id)
    if (!cur) return fail('notFound', 'Banner not found')
    const merged = { ...cur, ...d }, errors = check(merged)
    if (Object.keys(errors).length) return fail('validation', 'Please fix the highlighted fields', { errors })
    // Moving a banner to another group puts it at the end of that group.
    if (merged.type !== cur.type) { const sib = col.all().filter((b) => b.type === merged.type); merged.order = sib.length ? Math.max(...sib.map((b) => b.order)) + 1 : 1 }
    return col.update(id, { ...merged, title: merged.title.trim(), link: String(merged.link || '').trim() })
  },
  setActive: (id, active) => col.update(id, { active: !!active }),
  remove: col.remove,
  // Swap display order with the neighbour in the same group (dir = -1 up / +1 down).
  move(id, dir) {
    const cur = col.get(id)
    if (!cur) return fail('notFound', 'Banner not found')
    const group = col.all().filter((b) => b.type === cur.type).sort(byOrder), i = group.findIndex((b) => b.id === id), j = i + dir
    if (j < 0 || j >= group.length) return { ok: true, data: false }
    ;[group[i], group[j]] = [group[j], group[i]]
    const renumbered = new Map(group.map((b, k) => [b.id, k + 1]))
    return col.replaceAll(col.all().map((b) => (renumbered.has(b.id) ? { ...b, order: renumbered.get(b.id) } : b)))
  }
}
