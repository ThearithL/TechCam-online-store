import { createCollection, ok, fail } from './collection'
import { productService } from './productService'
import { settingsService } from './settingsService'
import { buildOrder } from '@/utils/pricing'
import { newOrderId } from '@/utils/ids'

export const STATUSES = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']
const normalize = (o) => (o.id && Array.isArray(o.items) && o.customer && typeof o.customer === 'object' ? { statusHistory: [], ...o, status: STATUSES.includes(o.status) ? o.status : 'pending' } : null)
const col = createCollection('orders', { normalize })

export const orderService = {
  all: col.all, get: col.get, subscribe: col.subscribe,
  byUser: (uid) => col.all().filter((o) => o.userId === uid).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),

  // lines: [{ productId, color, qty }]. Stock is re-validated against the stored products, the order is
  // saved, then stock is deducted. If the stock write fails the order is rolled back.
  create({ user, customer, lines, method, payment }) {
    if (!lines.length) return fail('empty', 'Cart is empty')
    const fresh = []
    for (const l of lines) {
      const p = productService.get(l.productId)
      if (!p) return fail('missing', 'A product in your cart no longer exists', { name: l.productId })
      if (p.stock < l.qty) return fail('stock', `Not enough stock for ${p.name}`, { name: p.name })
      fresh.push({ product: p, qty: l.qty, color: l.color })
    }
    const order = buildOrder({ id: newOrderId(col.all().map((o) => o.id)), user, customer, lines: fresh, method, payment, settings: settingsService.get() })
    const saved = col.insert(order)
    if (!saved.ok) return saved
    const adj = productService.adjustMany(fresh.map((l) => ({ id: l.product.id, stockDelta: -l.qty, soldDelta: l.qty })))
    if (!adj.ok) { col.remove(order.id); return adj }
    return ok(order)
  },
  // Forward only; cancel allowed before shipping.
  nextStatuses(o) {
    if (o.status === 'delivered' || o.status === 'cancelled') return []
    const fwd = STATUSES.slice(STATUSES.indexOf(o.status) + 1, 5)
    return o.status === 'shipped' ? fwd : [...fwd, 'cancelled']
  },
  updateStatus(id, status) {
    const o = col.get(id)
    if (!o || !this.nextStatuses(o).includes(status)) return fail('invalid', 'Status change not allowed')
    const r = col.update(id, { status, statusHistory: [...o.statusHistory, { status, at: new Date().toISOString() }] })
    if (r.ok && status === 'cancelled') productService.adjustMany(o.items.map((i) => ({ id: i.productId, stockDelta: i.qty, soldDelta: -i.qty })))
    return r
  },
  cancelOwn(id, userId) { const o = col.get(id); return o && o.userId === userId && o.status === 'pending' ? this.updateStatus(id, 'cancelled') : fail('invalid', 'Order cannot be cancelled') }
}
