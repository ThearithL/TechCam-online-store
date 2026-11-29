import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { load, save } from '@/utils/storage'
import { buildOrder } from '@/utils/pricing'
import { newOrderId } from '@/utils/ids'
import { useProductStore } from './products'
import { useSettingsStore } from './settings'

export const STATUSES = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']
export const useOrderStore = defineStore('orders', () => {
  const ps = useProductStore(), st = useSettingsStore()
  const orders = ref(load('orders', []))
  watch(orders, (v) => save('orders', v), { deep: true })
  const byId = (id) => orders.value.find((o) => o.id === id)
  const byUser = (uid) => orders.value.filter((o) => o.userId === uid).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  function create({ user, customer, lines, method, payment }) {
    if (!lines.length) return { ok: false, error: 'empty' }
    const fresh = []
    for (const l of lines) {
      const p = ps.byId(l.product.id)
      if (!p || p.stock < l.qty) return { ok: false, error: 'stock', name: l.product.name }
      fresh.push({ ...l, product: p })
    }
    const order = buildOrder({ id: newOrderId(orders.value.map((o) => o.id)), user, customer, lines: fresh, method, payment, settings: st.settings })
    orders.value.unshift(order)
    fresh.forEach((l) => ps.sell(l.product.id, l.qty))
    return { ok: true, order }
  }
  // Allowed next statuses: forward only; cancel allowed before shipping.
  function nextStatuses(o) {
    if (o.status === 'delivered' || o.status === 'cancelled') return []
    const i = STATUSES.indexOf(o.status)
    const fwd = STATUSES.slice(i + 1, 5)
    return o.status === 'shipped' ? fwd : [...fwd, 'cancelled']
  }
  function updateStatus(id, status) {
    const o = byId(id)
    if (!o || !nextStatuses(o).includes(status)) return false
    o.status = status
    o.statusHistory.push({ status, at: new Date().toISOString() })
    if (status === 'cancelled') o.items.forEach((i) => ps.restock(i.productId, i.qty))
    return true
  }
  const cancelOwn = (id, userId) => { const o = byId(id); return !!o && o.userId === userId && o.status === 'pending' && updateStatus(id, 'cancelled') }
  return { orders, byId, byUser, create, nextStatuses, updateStatus, cancelOwn }
})
