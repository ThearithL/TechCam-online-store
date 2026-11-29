import { defineStore } from 'pinia'
import { computed } from 'vue'
import { useProductStore } from './products'
import { useOrderStore } from './orders'
import { useAuthStore } from './auth'
import { resetDemo } from '@/utils/seed'

// Dashboard aggregates are computed live from the other stores.
export const useAdminStore = defineStore('admin', () => {
  const ps = useProductStore(), os = useOrderStore(), auth = useAuthStore()
  const valid = computed(() => os.orders.filter((o) => o.status !== 'cancelled'))
  const stats = computed(() => ({
    products: ps.products.length,
    orders: os.orders.length,
    customers: auth.users.filter((u) => u.role === 'customer').length,
    revenue: valid.value.reduce((a, o) => a + o.total, 0)
  }))
  const popular = computed(() => [...ps.products].sort((a, b) => b.sold - a.sold).slice(0, 5))
  const recentOrders = computed(() => [...os.orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5))
  function series(days) {
    const out = []
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - i)
      const key = d.toDateString()
      const value = valid.value.filter((o) => new Date(o.createdAt).toDateString() === key).reduce((a, o) => a + o.total, 0)
      out.push({ label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), value })
    }
    return out
  }
  const lowStock = computed(() => ps.products.filter((p) => p.stock > 0 && p.stock <= p.lowStockThreshold))
  const outOfStock = computed(() => ps.products.filter((p) => p.stock < 1))
  function reset() { resetDemo(); window.location.href = '/' }
  return { stats, popular, recentOrders, series, lowStock, outOfStock, reset }
})
