<script setup>
import { heroImage } from '@/utils/images'
import { useI18n } from '@/composables/useI18n'
const { t } = useI18n()
const b = [
  { k: 'promo1', to: '/shop?category=laptops', img: heroImage('laptop', '#2563EB'), cls: 'from-navy-900 to-blue-700 md:col-span-2' },
  { k: 'promo2', to: '/shop?category=smartphones', img: heroImage('phone', '#06B6D4'), cls: 'from-blue-700 to-cyan-600' },
  { k: 'promo3', to: '/shop?category=computer-accessories', img: heroImage('hub', '#7C3AED'), cls: 'from-slate-800 to-navy-900 md:col-span-3' }
]
</script>
<template>
  <div class="grid gap-4 md:grid-cols-3">
    <RouterLink v-for="x in b" :key="x.k" :to="x.to" :class="['group flex items-center justify-between gap-4 overflow-hidden rounded-2xl bg-gradient-to-br p-6 text-white', x.cls]">
      <div><h3 class="text-xl font-bold md:text-2xl">{{ t(x.k + '.title') }}</h3><p class="mt-1 text-sm text-blue-100">{{ t(x.k + '.desc') }}</p><span class="btn mt-4 bg-white text-blue-700 group-hover:bg-blue-50">{{ t('shopNow') }}</span></div>
      <img :src="x.img" alt="" loading="lazy" class="h-28 w-28 shrink-0 rounded-2xl object-cover md:h-36 md:w-36" />
    </RouterLink>
  </div>
</template>
