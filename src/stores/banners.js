import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { bannerService } from '@/services/bannerService'

export const useBannerStore = defineStore('banners', () => {
  const banners = ref(bannerService.all())
  bannerService.subscribe(() => { banners.value = bannerService.all() })
  const ofType = (type) => banners.value.filter((b) => b.type === type)
  const activeHero = computed(() => ofType('hero').filter((b) => b.active))
  const activePromo = computed(() => ofType('promo').filter((b) => b.active))
  return {
    banners, ofType, activeHero, activePromo,
    add: (d) => bannerService.create(d), update: (id, d) => bannerService.update(id, d), remove: (id) => bannerService.remove(id),
    setActive: (id, v) => bannerService.setActive(id, v), move: (id, dir) => bannerService.move(id, dir)
  }
})
