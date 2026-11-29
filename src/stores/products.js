import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { load, save } from '@/utils/storage'
import { discountPct } from '@/utils/pricing'

export const useProductStore = defineStore('products', () => {
  const products = ref(load('products', []))
  const recent = ref(load('recent', []))
  watch(products, (v) => save('products', v), { deep: true })
  watch(recent, (v) => save('recent', v), { deep: true })

  const byId = (id) => products.value.find((p) => p.id === Number(id))
  const brands = computed(() => [...new Set(products.value.map((p) => p.brand))].sort())

  function add(data) {
    const id = Math.max(0, ...products.value.map((p) => p.id)) + 1
    const p = { sold: 0, rating: 4.5, reviewCount: 0, featured: false, bestSelling: false, newArrival: true, lowStockThreshold: 5, warranty: '1 Year Official Warranty', specifications: {}, colors: [{ name: 'Black', hex: '#111827' }], ...data, id, createdAt: new Date().toISOString() }
    p.discount = discountPct(p.price, p.originalPrice)
    products.value.push(p)
    return p
  }
  function update(id, patch) {
    const i = products.value.findIndex((p) => p.id === id)
    if (i < 0) return
    const p = { ...products.value[i], ...patch }
    p.discount = discountPct(p.price, p.originalPrice)
    products.value[i] = p
  }
  const remove = (id) => { products.value = products.value.filter((p) => p.id !== id); recent.value = recent.value.filter((x) => x !== id) }
  function sell(id, qty) { const p = byId(id); if (p) { p.stock = Math.max(0, p.stock - qty); p.sold += qty } }
  function restock(id, qty) { const p = byId(id); if (p) { p.stock += qty; p.sold = Math.max(0, p.sold - qty) } }
  const pushRecent = (id) => { recent.value = [id, ...recent.value.filter((x) => x !== id)].slice(0, 8) }
  return { products, recent, byId, brands, add, update, remove, sell, restock, pushRecent }
})
