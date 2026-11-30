<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import SafeImage from '@/components/common/SafeImage.vue'
import SmartLink from '@/components/common/SmartLink.vue'
import { useBannerStore } from '@/stores/banners'
import { useI18n } from '@/composables/useI18n'
import { THEME_CLASS } from '@/utils/banner'
// Slides come from the "hero" banners saved in Admin → Banners (only enabled ones, in display order).
const { t } = useI18n(), bs = useBannerStore()
const cur = ref(0), paused = ref(false)
let timer, x0 = 0
const n = () => bs.activeHero.length
const go = (k) => { if (n()) cur.value = (k + n()) % n() }
watch(() => bs.activeHero.length, () => { if (cur.value >= n()) cur.value = 0 })
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = setInterval(() => { if (!paused.value && n() > 1) go(cur.value + 1) }, 6000)
})
onBeforeUnmount(() => clearInterval(timer))
const end = (e) => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) go(cur.value + (d < 0 ? 1 : -1)) }
</script>
<template>
  <section v-if="bs.activeHero.length" class="container-x pt-4" :aria-label="t('hero.label')" aria-roledescription="carousel" @mouseenter="paused = true" @mouseleave="paused = false" @focusin="paused = true" @focusout="paused = false">
    <div class="relative h-[460px] overflow-hidden rounded-2xl md:h-[420px] lg:h-[520px]" @touchstart.passive="x0 = $event.touches[0].clientX" @touchend.passive="end">
      <div v-for="(s, i) in bs.activeHero" :key="s.id" :aria-hidden="i !== cur" :class="['absolute inset-0 bg-gradient-to-br transition-all duration-700 ease-out', THEME_CLASS[s.theme], i === cur ? 'z-10 translate-x-0 opacity-100' : 'pointer-events-none translate-x-4 opacity-0']">
        <div :class="['grid h-full items-center gap-4 px-6 py-8 md:px-12 lg:px-16', s.image && 'md:grid-cols-2']">
          <div class="text-white">
            <span v-if="s.tag" class="badge bg-white/15 text-cyan-200">{{ s.tag }}</span>
            <h2 class="mt-3 text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">{{ s.title }}</h2>
            <p v-if="s.subtitle" class="mt-3 max-w-md text-sm text-blue-100 md:text-base">{{ s.subtitle }}</p>
            <div v-if="s.link" class="mt-6 flex flex-wrap gap-3">
              <SmartLink :to="s.link" :tabindex="i === cur ? 0 : -1" class="btn bg-white text-blue-700 hover:bg-blue-50">{{ s.buttonText || t('shopNow') }}</SmartLink>
            </div>
          </div>
          <SafeImage v-if="s.image" :src="s.image" :alt="s.title" class="mx-auto h-40 w-40 rounded-3xl bg-white object-contain p-3 shadow-overlay md:h-72 md:w-72 lg:h-96 lg:w-96" />
        </div>
      </div>
      <template v-if="bs.activeHero.length > 1">
        <button class="absolute left-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-card hover:bg-white md:flex" aria-label="Previous slide" @click="go(cur - 1)"><ChevronLeft class="h-5 w-5" /></button>
        <button class="absolute right-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-card hover:bg-white md:flex" aria-label="Next slide" @click="go(cur + 1)"><ChevronRight class="h-5 w-5" /></button>
        <div class="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          <button v-for="(s, i) in bs.activeHero" :key="s.id" :aria-label="`Slide ${i + 1}`" :aria-current="i === cur" class="flex h-6 items-center" @click="go(i)"><span :class="['h-2 rounded-full transition-all', i === cur ? 'w-7 bg-white' : 'w-2 bg-white/50']"></span></button>
        </div>
      </template>
    </div>
  </section>
</template>
