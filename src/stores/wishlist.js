import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { wishlistService } from '@/services/wishlistService'
import { useProductStore } from './products'

export const useWishlistStore = defineStore('wishlist', () => {
  const ps = useProductStore()
  wishlistService.prune()
  const ids = ref(wishlistService.ids())
  wishlistService.subscribe(() => { ids.value = wishlistService.ids() })
  const products = computed(() => ids.value.map((id) => ps.byId(id)).filter(Boolean))
  const has = (id) => ids.value.includes(id)
  const count = computed(() => products.value.length)
  return { ids, products, count, has, toggle: (id) => { const r = wishlistService.toggle(id); return r.ok ? r.on : has(id) }, remove: (id) => wishlistService.remove(id), clear: () => wishlistService.clear() }
})
