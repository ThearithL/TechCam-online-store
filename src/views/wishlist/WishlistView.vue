<script setup>
import { ref } from 'vue'
import { Heart, ShoppingCart, Trash2 } from 'lucide-vue-next'
import EmptyState from '@/components/common/EmptyState.vue'
import ConfirmDialog from '@/components/common/ConfirmDialog.vue'
import ProductPrice from '@/components/product/ProductPrice.vue'
import StockBadge from '@/components/product/StockBadge.vue'
import SafeImage from '@/components/common/SafeImage.vue'
import Breadcrumb from '@/components/common/Breadcrumb.vue'
import { useWishlistStore } from '@/stores/wishlist'
import { useShopActions } from '@/composables/useShopActions'
import { useI18n } from '@/composables/useI18n'
const wl = useWishlistStore(), { moveToCart } = useShopActions(), { t } = useI18n(), confirm = ref(false)
</script>
<template>
  <div class="container-x py-6">
    <Breadcrumb :items="[{ label: t('nav.home'), to: '/' }, { label: t('wishlist') }]" />
    <div class="mb-5 flex items-center justify-between"><h1 class="text-3xl font-bold">{{ t('wishlist') }}</h1><button v-if="wl.count" class="btn-ghost text-red-600" @click="confirm = true">{{ t('clearWishlist') }}</button></div>
    <EmptyState v-if="!wl.count" :icon="Heart" :title="t('emptyWishlist')" :text="t('emptyWishlist.sub')"><RouterLink to="/shop" class="btn-primary">{{ t('shopNow') }}</RouterLink></EmptyState>
    <div v-else class="grid gap-3 md:grid-cols-2">
      <div v-for="p in wl.products" :key="p.id" class="card flex gap-3 p-3 sm:gap-4 sm:p-4">
        <RouterLink :to="`/product/${p.id}`" class="h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-slate-50"><SafeImage :src="p.images[0]" :alt="p.name" class="h-full w-full object-contain" /></RouterLink>
        <div class="flex min-w-0 flex-1 flex-col gap-1">
          <RouterLink :to="`/product/${p.id}`" class="line-clamp-2 text-sm font-semibold hover:text-blue-600">{{ p.name }}</RouterLink>
          <ProductPrice :product="p" /><div><StockBadge :product="p" /></div>
          <div class="mt-auto flex gap-2 pt-1"><button class="btn-primary btn-sm" :disabled="p.stock < 1" @click="moveToCart(p)"><ShoppingCart class="h-4 w-4" />{{ t('moveToCart') }}</button><button class="icon-btn !h-9 !w-9 text-slate-400 hover:text-red-600" :aria-label="t('remove')" @click="wl.remove(p.id)"><Trash2 class="h-4 w-4" /></button></div>
        </div>
      </div>
    </div>
    <ConfirmDialog v-model="confirm" :title="t('clearWishlist')" :message="t('clearWishlist.confirm')" :confirm-text="t('clearWishlist')" @confirm="wl.clear()" />
  </div>
</template>
