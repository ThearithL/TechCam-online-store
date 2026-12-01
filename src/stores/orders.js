import { defineStore } from 'pinia'
import { ref } from 'vue'
import { orderService, STATUSES } from '@/services/orderService'

export { STATUSES }
export const useOrderStore = defineStore('orders', () => {
  const orders = ref(orderService.all())
  orderService.subscribe(() => { orders.value = orderService.all() })
  const byId = (id) => orders.value.find((o) => o.id === id) || null
  const byUser = (uid) => orders.value.filter((o) => o.userId === uid).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  return {
    orders, byId, byUser,
    create: (d) => { const r = orderService.create(d); return r.ok ? { ok: true, order: r.data } : { ok: false, error: r.error, name: r.name, message: r.message } },
    nextStatuses: (o) => orderService.nextStatuses(o),
    updateStatus: (id, s) => orderService.updateStatus(id, s).ok,
    markPaid: (id) => orderService.markPaid(id).ok,
    cancelOwn: (id, uid) => orderService.cancelOwn(id, uid).ok
  }
})
