import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { load, save } from '@/utils/storage'
import { useProductStore } from './products'

export const useWishlistStore = defineStore('wishlist', () => {
  const ps = useProductStore()
  const ids = ref(load('wishlist', []))
  watch(ids, (v) => save('wishlist', v), { deep: true })
  const products = computed(() => ids.value.map((id) => ps.byId(id)).filter(Boolean))
  const has = (id) => ids.value.includes(id)
  const count = computed(() => products.value.length)
  function toggle(id) { if (has(id)) { ids.value = ids.value.filter((x) => x !== id); return false } ids.value.push(id); return true }
  const remove = (id) => { ids.value = ids.value.filter((x) => x !== id) }
  const clear = () => { ids.value = [] }
  return { ids, products, count, has, toggle, remove, clear }
})
