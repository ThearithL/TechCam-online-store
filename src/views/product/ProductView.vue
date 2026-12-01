<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Heart, ShoppingCart, ShieldCheck, Truck, PackageX } from 'lucide-vue-next'
import Breadcrumb from '@/components/common/Breadcrumb.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import QuantitySelector from '@/components/common/QuantitySelector.vue'
import ProductGallery from '@/components/product/ProductGallery.vue'
import ProductPrice from '@/components/product/ProductPrice.vue'
import StockBadge from '@/components/product/StockBadge.vue'
import ProductGrid from '@/components/product/ProductGrid.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import { useProductStore } from '@/stores/products'
import { useCategoryStore } from '@/stores/categories'
import { useWishlistStore } from '@/stores/wishlist'
import { useShopActions } from '@/composables/useShopActions'
import { useI18n } from '@/composables/useI18n'
import { useSettingsStore } from '@/stores/settings'
import { useBrandStore } from '@/stores/brands'
import { unitPrice } from '@/utils/pricing'
const route = useRoute(), router = useRouter(), ps = useProductStore(), cs = useCategoryStore(), wl = useWishlistStore(), bs = useBrandStore()
const settings = useSettingsStore()
const { t, loc, money } = useI18n(), { addToCart, toggleWishlist } = useShopActions()
const product = computed(() => ps.byId(route.params.id))
const color = ref(''), qty = ref(1), tab = ref('description')
watch(() => product.value?.id, () => { const p = product.value; if (p) { color.value = p.colors?.[0]?.name || ''; qty.value = 1; tab.value = 'description'; ps.pushRecent(p.id) } }, { immediate: true })
const out = computed(() => !product.value || product.value.stock < 1)
const related = computed(() => ps.products.filter((p) => p.categoryId === product.value?.categoryId && p.id !== product.value?.id).slice(0, 4))
const recent = computed(() => ps.recent.filter((id) => id !== product.value?.id).map((id) => ps.byId(id)).filter(Boolean).slice(0, 4))
const cat = computed(() => cs.byId(product.value?.categoryId))
const hasSpecs = computed(() => Object.keys(product.value?.specifications || {}).length > 0)
const tabs = computed(() => ['description', ...(hasSpecs.value ? ['specs'] : []), ...(product.value?.warranty ? ['warranty'] : [])])
const add = () => addToCart(product.value, color.value, qty.value)
function buyNow() { const r = addToCart(product.value, color.value, qty.value); if (r.ok || r.reason === 'max') router.push('/checkout') }
</script>
<template>
  <div v-if="!product" class="container-x py-16"><EmptyState :icon="PackageX" :title="t('product.notFound')"><RouterLink to="/shop" class="btn-primary">{{ t('nav.shop') }}</RouterLink></EmptyState></div>
  <div v-else class="container-x py-6 pb-28 md:pb-10">
    <Breadcrumb :items="[{ label: t('nav.home'), to: '/' }, { label: t('nav.shop'), to: '/shop' }, { label: loc(cat?.name) || t('nav.shop'), to: cat ? `/shop?category=${cat.id}` : '/shop' }, { label: product.name }]" />
    <div class="grid gap-8 lg:grid-cols-2">
      <ProductGallery :images="product.images" :alt="product.name" />
      <div class="space-y-4">
        <p class="text-sm font-medium text-slate-500">{{ bs.nameOf(product.brandId) }}<span v-if="product.sku" class="ml-2 font-normal text-slate-400">SKU {{ product.sku }}</span></p>
        <h1 class="text-2xl font-bold md:text-3xl">{{ product.name }}</h1>
        <ProductPrice :product="product" large />
        <StockBadge :product="product" />
        <p v-if="product.description" class="line-clamp-3 text-sm text-slate-600">{{ product.description }}</p>
        <div v-if="product.colors?.length">
          <p class="mb-2 text-sm font-medium">{{ t('color') }}: <span class="font-normal text-slate-600">{{ color }}</span></p>
          <div class="flex flex-wrap gap-2">
            <button v-for="c in product.colors" :key="c.name" :aria-label="c.name" :aria-pressed="color === c.name" :class="['flex h-11 w-11 items-center justify-center rounded-full border-2', color === c.name ? 'border-blue-600' : 'border-transparent']" @click="color = c.name"><span class="h-8 w-8 rounded-full border border-slate-300" :style="{ background: c.hex }"></span></button>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <QuantitySelector v-model="qty" :max="product.stock" />
          <span v-if="!out" class="text-xs text-slate-500">{{ product.stock }} {{ t('available') }}</span>
        </div>
        <div class="grid grid-cols-1 gap-3">
          <button class="btn-primary btn-lg" :disabled="out" @click="add"><ShoppingCart class="h-5 w-5" />{{ t('addToCart') }}</button>
          <button class="btn-secondary btn-lg" :disabled="out" @click="buyNow">{{ t('buyNow') }}</button>
        </div>
        <div class="flex gap-2">
          <button class="btn-ghost border border-slate-200" :aria-pressed="wl.has(product.id)" @click="toggleWishlist(product)"><Heart :class="['h-5 w-5', wl.has(product.id) && 'fill-red-600 text-red-600']" />{{ t('wishlist') }}</button>
        </div>
        <div class="grid gap-2 rounded-xl bg-slate-100 p-3 text-sm sm:grid-cols-2">
          <p v-if="product.warranty" class="flex items-center gap-2"><ShieldCheck class="h-5 w-5 text-blue-600" />{{ product.warranty }}</p>
          <p v-if="settings.settings.freeShippingThreshold > 0" class="flex items-center gap-2"><Truck class="h-5 w-5 text-blue-600" />{{ t('trust.ship', { n: money(settings.settings.freeShippingThreshold) }) }}</p>
        </div>
      </div>
    </div>

    <section class="mt-10">
      <div role="tablist" class="no-scrollbar flex gap-1 overflow-x-auto border-b border-slate-200">
        <button v-for="k in tabs" :key="k" role="tab" :aria-selected="tab === k" :class="['min-h-[44px] whitespace-nowrap border-b-2 px-4 text-sm font-semibold', tab === k ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800']" @click="tab = k">{{ t('tab.' + k) }}</button>
      </div>
      <div class="card mt-4 p-4 sm:p-6" role="tabpanel">
        <p v-if="tab === 'description'" class="max-w-3xl whitespace-pre-line text-slate-700">{{ product.description || t('noDescription') }}</p>
        <div v-else-if="tab === 'specs'" class="overflow-x-auto"><table class="table-x"><tbody><tr v-for="(v, k) in product.specifications" :key="k" class="odd:bg-slate-50"><th class="w-1/3 !bg-transparent !text-slate-500">{{ k }}</th><td>{{ v }}</td></tr></tbody></table></div>
        <div v-else class="space-y-2 text-sm text-slate-700"><p class="font-semibold">{{ product.warranty }}</p><p>{{ t('warranty.text') }}</p></div>
      </div>
    </section>

    <section v-if="related.length" class="mt-12"><SectionHeader :title="t('related')" /><ProductGrid :products="related" cols="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" /></section>
    <section v-if="recent.length" class="mt-12"><SectionHeader :title="t('recent')" /><ProductGrid :products="recent" cols="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" /></section>

    <div class="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-slate-200 bg-white p-3 md:hidden">
      <div class="min-w-0 flex-1"><p class="truncate text-xs text-slate-500">{{ product.name }}</p><p class="font-bold">{{ money(unitPrice(product)) }}</p></div>
      <button class="btn-primary" :disabled="out" @click="add"><ShoppingCart class="h-4 w-4" />{{ t('addToCart') }}</button>
    </div>

  </div>
</template>