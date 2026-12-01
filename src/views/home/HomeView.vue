<script setup>
import { computed } from 'vue'
import { Truck, RotateCcw, ShieldCheck, Headset, Store } from 'lucide-vue-next'
import EmptyState from '@/components/common/EmptyState.vue'
import HeroSlider from '@/components/home/HeroSlider.vue'
import PromoBanners from '@/components/home/PromoBanners.vue'
import WhyChoose from '@/components/home/WhyChoose.vue'
import BrandsSection from '@/components/home/BrandsSection.vue'
import NewsletterForm from '@/components/home/NewsletterForm.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import { iconFor } from '@/utils/icons'
import ProductGrid from '@/components/product/ProductGrid.vue'
import ProductCard from '@/components/product/ProductCard.vue'
import { useProductStore } from '@/stores/products'
import { useCategoryStore } from '@/stores/categories'
import { useBrandStore } from '@/stores/brands'
import { useBannerStore } from '@/stores/banners'
import { useAuthStore } from '@/stores/auth'
import { useSettingsStore } from '@/stores/settings'
import { useI18n } from '@/composables/useI18n'
import { hasDiscount, discountPct } from '@/utils/pricing'
const ps = useProductStore(), cs = useCategoryStore(), brands = useBrandStore(), banners = useBannerStore(), auth = useAuthStore(), st = useSettingsStore(), { t, loc, money } = useI18n()
// Every section reads the stored records; nothing is hardcoded. Empty sections are simply not rendered.
const featured = computed(() => ps.featured.slice(0, 4))
const best = computed(() => ps.bestSelling.slice(0, 8))
const fresh = computed(() => ps.latest.slice(0, 4))
const offers = computed(() => ps.products.filter(hasDiscount).sort((a, b) => discountPct(b) - discountPct(a)).slice(0, 4))
const maxOff = computed(() => Math.max(0, ...ps.products.map(discountPct)))
const HOME_CATS = 5 // homepage shows only the first 5 categories; "View all" opens /categories with every one
const homeCats = computed(() => cs.categories.slice(0, HOME_CATS))
const storeEmpty = computed(() => !ps.products.length && !cs.categories.length && !brands.brands.length && !banners.banners.length)
const trust = [[Truck, 'trust.ship'], [RotateCcw, 'trust.return'], [ShieldCheck, 'trust.warranty'], [Headset, 'trust.support']]
const freeFrom = computed(() => money(st.settings.freeShippingThreshold))
const trustText = (k) => t(k, { n: freeFrom.value })
const trustItems = computed(() => (st.settings.freeShippingThreshold > 0 ? trust : trust.slice(1)))
</script>
<template>
  <EmptyState v-if="storeEmpty" :icon="Store" :title="t('home.empty')" :text="t('home.empty.sub')">
    <RouterLink v-if="auth.isAdmin" to="/admin" class="btn-primary">{{ t('home.openAdmin') }}</RouterLink>
    <RouterLink v-else to="/contact" class="btn-secondary">{{ t('nav.contact') }}</RouterLink>
  </EmptyState>
  <div v-else>
    <HeroSlider />
     <section class="container-x mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
      <div v-for="x in trustItems" :key="x[1]" class="flex items-center gap-3 rounded-xl bg-white p-3 text-sm font-medium shadow-card"><component :is="x[0]" class="h-6 w-6 shrink-0 text-blue-600" />{{ trustText(x[1]) }}</div>
    </section>
  
    <!-- <section v-if="cs.categories.length" class="container-x py-10 md:py-16">
      <SectionHeader :title="t('shopByCat')" to="/categories" />
      <ul class="card grid grid-cols-1 gap-2 p-3 sm:grid-cols-2 md:grid-cols-3 md:p-4">
        <li v-for="c in homeCats" :key="c.id">
          <RouterLink :to="`/shop?category=${c.id}`" class="group flex items-center gap-5 rounded-xl px-4 py-4 text-lg font-semibold transition hover:bg-blue-50 hover:text-blue-600">
            <span class="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-500 transition group-hover:bg-cyan-100"><component :is="iconFor(c.slug, c.name?.en)" class="h-9 w-9" stroke-width="1.75" /></span>{{ loc(c.name) }}
          </RouterLink>
        </li>
      </ul>
    </section> -->
    <section v-if="featured.length" class="container-x pb-10 md:pb-16"><SectionHeader :title="t('featured')" to="/shop" /><ProductGrid :products="featured" cols="grid-cols-1 lg:grid-cols-4" /></section>
    <section v-if="best.length" class="container-x pb-10 md:pb-16">
      <SectionHeader :title="t('bestSelling')" to="/shop?sort=best" />
      <div class="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-4 md:gap-4 md:overflow-visible md:px-0">
        <div v-for="p in best" :key="p.id" class="w-[200px] shrink-0 snap-start md:w-auto"><ProductCard :product="p" /></div>
      </div>
    </section>
    <section v-if="banners.activePromo.length" class="container-x pb-10 md:pb-16"><PromoBanners /></section>
    <section v-if="fresh.length" class="container-x pb-10 md:pb-16"><SectionHeader :title="t('newArrivals')" to="/shop?sort=newest" /><ProductGrid :products="fresh" cols="grid-cols-1 lg:grid-cols-4" /></section>
    <section v-if="offers.length" class="bg-gradient-to-r from-navy-900 to-blue-700 py-10 text-white md:py-14">
      <div class="container-x">
        <div class="mb-6 flex flex-wrap items-end justify-between gap-3"><div><h2 class="text-2xl font-bold md:text-4xl">{{ t('offers.upto', { n: maxOff }) }}</h2><p class="mt-1 text-blue-100">{{ t('offers.sub') }}</p></div><RouterLink to="/shop?discount=1" class="btn bg-white text-blue-700 hover:bg-blue-50">{{ t('viewAll') }}</RouterLink></div>
        <ProductGrid :products="offers" cols="grid-cols-1 lg:grid-cols-4" />
      </div>
    </section>
    <section class="container-x py-10 md:py-16"><SectionHeader :title="t('whyChoose')" /><WhyChoose /></section>
    <section v-if="brands.brands.length" class="container-x pb-10 md:pb-16"><SectionHeader :title="t('brands')" to="/shop" /><BrandsSection /></section>
    <section class="bg-navy-900 py-12 text-center text-white"><div class="container-x"><h2 class="mb-1 text-2xl font-bold">{{ t('newsletter') }}</h2><p class="mb-5 text-sm text-slate-300">{{ t('newsletter.sub') }}</p><NewsletterForm /></div></section>
  </div>
</template>
