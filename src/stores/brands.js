import { defineStore } from 'pinia'
import { ref } from 'vue'
import { brandService } from '@/services/brandService'
import { useProductStore } from './products'

export const useBrandStore = defineStore('brands', () => {
  const ps = useProductStore()
  const brands = ref(brandService.all())
  brandService.subscribe(() => { brands.value = brandService.all() })
  const byId = (id) => brands.value.find((b) => b.id === id) || null
  const nameOf = (id) => byId(id)?.name || ''
  const countFor = (id) => ps.products.filter((p) => p.brandId === id).length
  return { brands, byId, nameOf, countFor, add: (d) => brandService.create(d), update: (id, d) => brandService.update(id, d), remove: (id) => brandService.remove(id) }
})
