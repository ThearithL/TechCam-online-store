import { read, write, subscribe } from '@/utils/storage'

export const ok = (data) => ({ ok: true, data })
export const fail = (error, message, extra = {}) => ({ ok: false, error, message, ...extra })
export const storageFail = (w) => fail(w.error, w.error === 'quota'
  ? 'Browser storage is full. Remove some products/images or use smaller images, then try again.'
  : 'Browser storage is not available (private mode or blocked). Changes cannot be saved.')

// Generic array-in-localStorage collection. `normalize` repairs/validates each stored record so a
// hand-edited or corrupted entry can never crash the UI. Writes return { ok, data } | { ok:false, error, message }.
export function createCollection(key, { normalize = (x) => x } = {}) {
  const all = () => read(key, [], Array.isArray).filter((i) => i && typeof i === 'object' && !Array.isArray(i)).map(normalize).filter(Boolean)
  const get = (id) => all().find((i) => i.id === id) || null
  const replaceAll = (list) => { const w = write(key, list); return w.ok ? ok(list) : storageFail(w) }
  const insert = (item) => { const w = write(key, [...all(), item]); return w.ok ? ok(item) : storageFail(w) }
  function update(id, patch) {
    const list = all(), i = list.findIndex((x) => x.id === id)
    if (i < 0) return fail('notFound', 'Record not found')
    const next = { ...list[i], ...patch, id, updatedAt: new Date().toISOString() }
    list[i] = next
    const w = write(key, list)
    return w.ok ? ok(next) : storageFail(w)
  }
  function remove(id) {
    const list = all()
    if (!list.some((x) => x.id === id)) return fail('notFound', 'Record not found')
    const w = write(key, list.filter((x) => x.id !== id))
    return w.ok ? ok(true) : storageFail(w)
  }
  return { key, all, get, insert, update, remove, replaceAll, subscribe: (fn) => subscribe(key, fn) }
}
