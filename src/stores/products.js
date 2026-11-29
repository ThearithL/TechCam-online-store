import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { productService } from '@/services/productService'

// Reactive mirror of the product records in localStorage. Every change goes through productService
// (which writes localStorage), and the service notifies this store, so all pages update without a refresh.
export const useProductStore = defineStore('products', () => {
  const products = ref(productService.all())
  const recent = ref(productService.recent())
  productService.subscribe(() => { products.value = productService.all(); recent.value = productService.recent() })

  const byId = (idOrSlug) => products.value.find((p) => p.id === idOrSlug || p.slug === idOrSlug) || null
  const featured = computed(() => products.value.filter((p) => p.featured))
  const latest = computed(() => [...products.value].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)))
  const bestSelling = computed(() => products.value.filter((p) => p.sold > 0).sort((a, b) => b.sold - a.sold))
  const lowStock = computed(() => products.value.filter((p) => p.stock > 0 && p.stock <= p.lowStockThreshold))
  const outOfStock = computed(() => products.value.filter((p) => p.stock < 1))
  return {
    products, recent, byId, featured, latest, bestSelling, lowStock, outOfStock,
    add: (d) => productService.create(d),
    update: (id, patch) => productService.update(id, patch),
    remove: (id) => productService.remove(id),
    setStock: (id, n) => productService.setStock(id, n),
    pushRecent: (id) => productService.pushRecent(id)
  }
})
