import { read, write, subscribe } from '@/utils/storage'
import { productService } from './productService'
import { ok, fail, storageFail } from './collection'

// The cart stores ONLY { productId, color, qty }. Price, name and stock are always read from the product record.
const clean = (list) => list.filter((i) => i && typeof i.productId === 'string' && Number(i.qty) >= 1).map((i) => ({ productId: i.productId, color: String(i.color || ''), qty: Math.floor(Number(i.qty)) }))
const items = () => clean(read('cart', [], Array.isArray))
const save = (list) => { const w = write('cart', list); return w.ok ? ok(list) : storageFail(w) }

export const cartService = {
  items, subscribe: (fn) => subscribe('cart', fn),
  add(productId, color = '', qty = 1) {
    const p = productService.get(productId)
    qty = Math.floor(Number(qty))
    if (!p || p.stock < 1) return fail('out', 'Out of stock')
    if (!Number.isFinite(qty) || qty < 1) qty = 1
    const list = items(), it = list.find((i) => i.productId === productId && i.color === color)
    const want = (it ? it.qty : 0) + qty, final = Math.min(want, p.stock)
    if (it) it.qty = final; else list.push({ productId, color, qty: final })
    const r = save(list)
    return r.ok ? { ok: true, capped: want > p.stock, data: list } : r
  },
  setQty(productId, color, qty) {
    const p = productService.get(productId), list = items(), it = list.find((i) => i.productId === productId && i.color === color)
    if (!p || !it) return fail('notFound', 'Item not in cart')
    qty = Math.floor(Number(qty))
    it.qty = Math.min(Number.isFinite(qty) && qty >= 1 ? qty : 1, Math.max(1, p.stock))
    return save(list)
  },
  remove: (productId, color) => save(items().filter((i) => !(i.productId === productId && i.color === color))),
  clear: () => save([]),
  // Drop deleted/out-of-stock products and clamp quantities. Returns number of lines changed.
  reconcile() {
    let n = 0
    const next = items().filter((i) => {
      const p = productService.get(i.productId)
      if (!p || p.stock < 1) { n++; return false }
      if (i.qty > p.stock) { i.qty = p.stock; n++ }
      return true
    })
    if (n) save(next)
    return n
  },
  // Silent removal of lines whose product no longer exists.
  prune() { const list = items(), next = list.filter((i) => productService.get(i.productId)); if (next.length !== list.length) save(next) }
}
