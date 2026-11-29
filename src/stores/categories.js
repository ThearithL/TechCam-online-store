import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { load, save } from '@/utils/storage'
import { categoryImage } from '@/utils/images'
import { useProductStore } from './products'

export const useCategoryStore = defineStore('categories', () => {
  const ps = useProductStore()
  const categories = ref(load('categories', []))
  watch(categories, (v) => save('categories', v), { deep: true })
  const byId = (id) => categories.value.find((c) => c.id === id)
  const counts = computed(() => { const m = {}; ps.products.forEach((p) => { m[p.category] = (m[p.category] || 0) + 1 }); return m })
  const countFor = (id) => counts.value[id] || 0

  function add({ en, km, description }) {
    let id = en.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `cat-${Date.now()}`
    while (byId(id)) id += '-x'
    categories.value.push({ id, slug: id, name: { en: en.trim(), km: (km || en).trim() }, description: { en: description || '' }, image: categoryImage(id, categories.value.length) })
    return id
  }
  function update(id, { en, km, description }) {
    const c = byId(id)
    if (!c) return
    c.name = { en: en.trim(), km: (km || en).trim() }
    c.description = { en: description || '' }
  }
  function remove(id) {
    if (countFor(id) > 0) return { ok: false, count: countFor(id) }
    categories.value = categories.value.filter((c) => c.id !== id)
    return { ok: true }
  }
  return { categories, byId, countFor, add, update, remove }
})
