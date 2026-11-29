import { defineStore } from 'pinia'
import { ref } from 'vue'
import { categoryService } from '@/services/categoryService'
import { useProductStore } from './products'

export const useCategoryStore = defineStore('categories', () => {
  const ps = useProductStore()
  const categories = ref(categoryService.all())
  categoryService.subscribe(() => { categories.value = categoryService.all() })
  const byId = (id) => categories.value.find((c) => c.id === id || c.slug === id) || null
  // Reads ps.products so the count re-computes when products change.
  const countFor = (id) => ps.products.filter((p) => p.categoryId === id).length
  return { categories, byId, countFor, add: (d) => categoryService.create(d), update: (id, d) => categoryService.update(id, d), remove: (id) => categoryService.remove(id) }
})
