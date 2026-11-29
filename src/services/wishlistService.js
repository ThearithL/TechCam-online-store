import { read, write, subscribe } from '@/utils/storage'
import { productService } from './productService'
import { ok, storageFail } from './collection'

const ids = () => [...new Set(read('wishlist', [], Array.isArray).filter((x) => typeof x === 'string'))]
const save = (list) => { const w = write('wishlist', list); return w.ok ? ok(list) : storageFail(w) }
export const wishlistService = {
  ids, subscribe: (fn) => subscribe('wishlist', fn),
  has: (id) => ids().includes(id),
  toggle(id) { const l = ids(), on = !l.includes(id); const r = save(on ? [...l, id] : l.filter((x) => x !== id)); return r.ok ? { ok: true, on } : r },
  remove: (id) => save(ids().filter((x) => x !== id)),
  clear: () => save([]),
  prune() { const l = ids(), next = l.filter((id) => productService.get(id)); if (next.length !== l.length) save(next) }
}
