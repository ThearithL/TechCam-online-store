<script setup>
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube, Send } from 'lucide-vue-next'
import Logo from '@/components/common/Logo.vue'
import { useCategoryStore } from '@/stores/categories'
import { useSettingsStore } from '@/stores/settings'
import { computed } from 'vue'
import { useI18n } from '@/composables/useI18n'
const cs = useCategoryStore(), st = useSettingsStore(), { t, loc } = useI18n()
const quick = [['/', 'nav.home'], ['/shop', 'nav.shop'], ['/categories', 'nav.categories'], ['/shop?discount=1', 'nav.deals'], ['/about', 'nav.about'], ['/contact', 'nav.contact']]
const support = [['/account', 'myProfile'], ['/orders', 'myOrders'], ['/wishlist', 'wishlist'], ['/cart', 'cart'], ['/contact', 'nav.contact']]
const social = computed(() => [[Facebook, st.settings.store.facebook, 'Facebook'], [Instagram, st.settings.store.instagram, 'Instagram'], [Youtube, st.settings.store.youtube, 'YouTube'], [Send, st.settings.store.telegram, 'Telegram']].filter((x) => x[1]))
const info = computed(() => [[Phone, st.settings.store.phone], [Mail, st.settings.store.email], [MapPin, st.settings.store.address], [Clock, st.settings.store.hours]].filter((x) => x[1]))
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
        <div v-if="social.length" class="mt-4 flex gap-2">
          <a v-for="s in social" :key="s[2]" :href="s[1]" target="_blank" rel="noopener noreferrer" :aria-label="s[2]" class="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 transition hover:bg-blue-600"><component :is="s[0]" class="h-5 w-5" /></a>
        </div>
      </div>
      <div><h3 :class="h">{{ t('quickLinks') }}</h3><RouterLink v-for="l in quick" :key="l[1]" :to="l[0]" :class="a">{{ t(l[1]) }}</RouterLink></div>
      <div v-if="cs.categories.length"><h3 :class="h">{{ t('nav.categories') }}</h3><RouterLink v-for="c in cs.categories.slice(0, 6)" :key="c.id" :to="`/shop?category=${c.id}`" :class="a">{{ loc(c.name) }}</RouterLink></div>
      <div><h3 :class="h">{{ t('support') }}</h3><RouterLink v-for="l in support" :key="l[1]" :to="l[0]" :class="a">{{ t(l[1]) }}</RouterLink></div>
      <div v-if="info.length">
        <h3 :class="h">{{ t('contactInfo') }}</h3>
        <p v-for="i in info" :key="i[1]" class="flex gap-2 py-1 text-sm text-slate-400"><component :is="i[0]" class="mt-0.5 h-4 w-4 shrink-0" />{{ i[1] }}</p>
      </div>
    </div>
    <div class="border-t border-white/10">
      <div class="container-x flex flex-col items-center justify-between gap-2 py-4 text-xs text-slate-400 sm:flex-row">
        <p>© {{ new Date().getFullYear() }} TechCam. {{ t('footer.rights') }}</p>
      </div>
    </div>
  </footer>
</template>
