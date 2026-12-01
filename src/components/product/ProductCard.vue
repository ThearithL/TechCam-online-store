<script setup>
import { computed } from 'vue'
import { Heart, ShoppingCart, Eye } from 'lucide-vue-next'
import ProductPrice from './ProductPrice.vue'
import ProductBadge from './ProductBadge.vue'
import StockBadge from './StockBadge.vue'
import SafeImage from '@/components/common/SafeImage.vue'
import { useWishlistStore } from '@/stores/wishlist'
import { useBrandStore } from '@/stores/brands'
import { useShopActions } from '@/composables/useShopActions'
import { useI18n } from '@/composables/useI18n'
import { hasDiscount, discountPct } from '@/utils/pricing'
const props = defineProps({ product: Object })
const { t } = useI18n(), { addToCart, toggleWishlist } = useShopActions(), wl = useWishlistStore(), bs = useBrandStore()
const out = computed(() => props.product.stock < 1)
// "New" = added in the last 14 days (derived from the created date, not a stored flag).
const isNew = computed(() => Date.now() - new Date(props.product.createdAt).getTime() < 14 * 864e5)
</script>
<template>
  <article class="card group flex h-full flex-col overflow-hidden transition duration-200 hover:-translate-y-0.5 hover:shadow-hover">
    <div class="relative aspect-[4/3] bg-white sm:aspect-square">
      <RouterLink :to="`/product/${product.id}`" tabindex="-1" aria-hidden="true" class="block h-full w-full">
        <SafeImage :src="product.images[0]" :alt="product.name" loading="lazy" :class="['h-full w-full object-contain p-3', out && 'opacity-60 grayscale']" />
      </RouterLink>
      <div class="absolute left-2 top-2 flex flex-col items-start gap-1">
        <ProductBadge v-if="hasDiscount(product)" type="sale">-{{ discountPct(product) }}%</ProductBadge>
        <ProductBadge v-if="isNew" type="new">{{ t('badge.new') }}</ProductBadge>
      </div>
      <button class="absolute right-1 top-1 flex h-11 w-11 items-center justify-center rounded-full" :aria-label="t('wishlist')" :aria-pressed="wl.has(product.id)" @click="toggleWishlist(product)">
        <span class="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-card"><Heart :class="['h-4 w-4', wl.has(product.id) ? 'fill-red-600 text-red-600' : 'text-slate-500']" /></span>
      </button>
    </div>
    <div class="flex flex-1 flex-col gap-1.5 p-3">
      <p class="text-xs text-slate-500">{{ bs.nameOf(product.brandId) }}</p>
      <h3 class="line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-5"><RouterLink :to="`/product/${product.id}`" class="hover:text-blue-600">{{ product.name }}</RouterLink></h3>
      <ProductPrice :product="product" />
      <div><StockBadge :product="product" /></div>
      <div class="mt-auto flex gap-2 pt-2">
        <button class="btn-primary btn-sm flex-1" :disabled="out" @click="addToCart(product)"><ShoppingCart class="h-4 w-4" /><span class="truncate">{{ t('addToCart') }}</span></button>
        <RouterLink :to="`/product/${product.id}`" class="btn-secondary btn-sm !px-2.5" :aria-label="t('viewDetails')"><Eye class="h-4 w-4" /></RouterLink>
      </div>
    </div>
  </article>
</template>