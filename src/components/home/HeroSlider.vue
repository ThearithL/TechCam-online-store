<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { useI18n } from '@/composables/useI18n'
const { t } = useI18n()
// Put your photos in public/images/hero/ (served from /images/hero/...)
const slides = [
  { k: 'hero1', img: '/products/asus-rog-strix-g16.jpg',   to: '/shop?category=laptops',              bg: 'from-navy-900 via-blue-900 to-blue-600' },
  { k: 'hero2', img: '/products/iphone-17-1.jpg',    to: '/shop?category=smartphones',          bg: 'from-navy-900 via-indigo-900 to-cyan-600' },
  { k: 'hero3', img: '/products/razer-blackwidow-v4-1.jpg', to: '/shop?category=computer-accessories', bg: 'from-navy-900 via-slate-800 to-blue-600' }
]
const cur = ref(0), paused = ref(false)
let timer, x0 = 0
const go = (n) => { cur.value = (n + slides.length) % slides.length }
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = setInterval(() => { if (!paused.value) go(cur.value + 1) }, 6000)
})
onBeforeUnmount(() => clearInterval(timer))
const end = (e) => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) go(cur.value + (d < 0 ? 1 : -1)) }
</script>
<template>
  <section class="container-x pt-4" :aria-label="t('hero.label')" aria-roledescription="carousel" @mouseenter="paused = true" @mouseleave="paused = false" @focusin="paused = true" @focusout="paused = false">
    <div class="relative h-[460px] overflow-hidden rounded-2xl md:h-[420px] lg:h-[520px]" @touchstart.passive="x0 = $event.touches[0].clientX" @touchend.passive="end">
      <div v-for="(s, i) in slides" :key="s.k" :aria-hidden="i !== cur" :class="['absolute inset-0 bg-gradient-to-br transition-all duration-700 ease-out', s.bg, i === cur ? 'z-10 translate-x-0 opacity-100' : 'pointer-events-none translate-x-4 opacity-0']">
        <div class="grid h-full items-center gap-4 px-6 py-8 md:grid-cols-2 md:px-12 lg:px-16">
          <div class="text-white">
            <span class="badge bg-white/15 text-cyan-200">{{ t(s.k + '.tag') }}</span>
            <h2 class="mt-3 text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">{{ t(s.k + '.title') }}</h2>
            <p class="mt-3 max-w-md text-sm text-blue-100 md:text-base">{{ t(s.k + '.desc') }}</p>
            <div class="mt-6 flex flex-wrap gap-3">
              <RouterLink :to="s.to" :tabindex="i === cur ? 0 : -1" class="btn bg-white text-blue-700 hover:bg-blue-50">{{ t('shopNow') }}</RouterLink>
              <RouterLink to="/shop" :tabindex="i === cur ? 0 : -1" class="btn border border-white/60 text-white hover:bg-white/10">{{ t('explore') }}</RouterLink>
            </div>
          </div>
          <img :src="s.img" alt="" class="mx-auto h-40 w-40 rounded-3xl object-cover shadow-overlay md:h-72 md:w-72 lg:h-96 lg:w-96 bg-white" />
        </div>
      </div>
      <button class="absolute left-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-card hover:bg-white md:flex" aria-label="Previous slide" @click="go(cur - 1)"><ChevronLeft class="h-5 w-5" /></button>
      <button class="absolute right-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-card hover:bg-white md:flex" aria-label="Next slide" @click="go(cur + 1)"><ChevronRight class="h-5 w-5" /></button>
      <div class="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        <button v-for="(s, i) in slides" :key="s.k" :aria-label="`Slide ${i + 1}`" :aria-current="i === cur" class="flex h-6 items-center"><span :class="['h-2 rounded-full transition-all', i === cur ? 'w-7 bg-white' : 'w-2 bg-white/50']"></span></button>
      </div>
    </div>
  </section>
</template>