<script setup>
import { ChevronDown, MapPin, Phone, Mail, Facebook, Instagram, Youtube, Send } from 'lucide-vue-next'
import Logo from '@/components/common/Logo.vue'
import { useCategoryStore } from '@/stores/categories'
import { useI18n } from '@/composables/useI18n'
const cs = useCategoryStore(), { t, loc } = useI18n()
const quick = [['/', 'nav.home'], ['/shop', 'nav.shop'], ['/categories', 'nav.categories'], ['/shop?discount=1', 'nav.deals'], ['/about', 'nav.about'], ['/contact', 'nav.contact']]
const support = [['/account', 'myProfile'], ['/orders', 'myOrders'], ['/wishlist', 'wishlist'], ['/cart', 'cart'], ['/contact', 'nav.contact']]
const social = [[Facebook, 'https://www.facebook.com', 'Facebook'], [Instagram, 'https://www.instagram.com', 'Instagram'], [Youtube, 'https://www.youtube.com', 'YouTube'], [Send, 'https://t.me', 'Telegram']]
const h = 'mb-3 text-sm font-semibold text-white'
const a = 'block py-1 text-sm text-slate-400 transition hover:text-white'
</script>
<template>
  <footer class="mt-16 bg-navy-900 text-slate-300">
    <div class="container-x grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-5">
      <div class="sm:col-span-2 lg:col-span-1">
        <Logo light />
        <p class="mt-3 text-sm font-medium text-cyan-400">{{ t('tagline') }}</p>
        <p class="mt-2 text-sm text-slate-400">{{ t('footer.about') }}</p>
        <div class="mt-4 flex gap-2">
          <a v-for="s in social" :key="s[2]" :href="s[1]" target="_blank" rel="noopener noreferrer" :aria-label="s[2]" class="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 transition hover:bg-blue-600"><component :is="s[0]" class="h-5 w-5" /></a>
        </div>
      </div>
      <div><h3 :class="h">{{ t('quickLinks') }}</h3><RouterLink v-for="l in quick" :key="l[1]" :to="l[0]" :class="a">{{ t(l[1]) }}</RouterLink></div>
      <div><h3 :class="h">{{ t('nav.categories') }}</h3><RouterLink v-for="c in cs.categories.slice(0, 6)" :key="c.id" :to="`/shop?category=${c.id}`" :class="a">{{ loc(c.name) }}</RouterLink></div>
      <div><h3 :class="h">{{ t('support') }}</h3><RouterLink v-for="l in support" :key="l[1]" :to="l[0]" :class="a">{{ t(l[1]) }}</RouterLink></div>
      <div>
        <h3 :class="h">{{ t('contactInfo') }}</h3>
        <p class="flex gap-2 py-1 text-sm text-slate-400"><Phone class="mt-0.5 h-4 w-4 shrink-0" />+855 12 345 678</p>
        <p class="flex gap-2 py-1 text-sm text-slate-400"><Mail class="mt-0.5 h-4 w-4 shrink-0" />hello@techcam.example</p>
        <p class="flex gap-2 py-1 text-sm text-slate-400"><MapPin class="mt-0.5 h-4 w-4 shrink-0" />Phnom Penh, Cambodia</p>
      </div>
    </div>
    <div class="border-t border-white/10">
      <div class="container-x flex flex-col items-center justify-between gap-2 py-4 text-xs text-slate-400 sm:flex-row">
        <p>© 2026 TechCam. {{ t('footer.rights') }}</p>
      </div>
    </div>
  </footer>
</template>
