export function uid(prefix = 'id') {
  const r = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID().replace(/-/g, '').slice(0, 12) : Math.random().toString(36).slice(2, 14).padEnd(12, '0')
  return `${prefix}_${r}`
}
export function newOrderId(existing = []) {
  const d = new Date().toISOString().slice(0, 10).replace(/-/g, '')
  let id
  do { id = `TC-${d}-${Math.floor(1000 + Math.random() * 9000)}` } while (existing.includes(id))
  return id
}
export const slugify = (s) => String(s || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
// Returns a slug not present in `taken` (array of strings): "name", "name-2", "name-3"…
export function uniqueSlug(text, taken, fallback = 'item') {
  const base = slugify(text) || fallback
  let s = base, n = 2
  while (taken.includes(s)) s = `${base}-${n++}`
  return s
}
