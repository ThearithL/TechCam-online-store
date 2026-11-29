<script setup>
import { User, Heart, ShoppingCart, Menu } from 'lucide-vue-next'
import Logo from '@/components/common/Logo.vue'
import SearchInput from '@/components/common/SearchInput.vue'
import LocaleSwitcher from '@/components/common/LocaleSwitcher.vue'
import { useCartStore } from '@/stores/cart'
import { useWishlistStore } from '@/stores/wishlist'
import { useUi } from '@/composables/useUi'
import { useI18n } from '@/composables/useI18n'
const cart = useCartStore(), wl = useWishlistStore(), ui = useUi(), { t } = useI18n()
</script>
<template>
  <header class="sticky top-0 z-40 border-b border-slate-200 bg-white">
    <div class="container-x flex h-[68px] items-center gap-2 lg:h-[72px] lg:gap-6">
      <button class="icon-btn lg:hidden" :aria-label="t('menu')" @click="ui.mobileNav.value = true"><Menu class="h-6 w-6" /></button>
      <RouterLink to="/" aria-label="TechCam home"><Logo /></RouterLink>
      <div class="mx-auto hidden max-w-2xl flex-1 lg:block"><SearchInput /></div>
      <div class="ml-auto flex items-center gap-1 lg:ml-0">
        <LocaleSwitcher class="mr-2 hidden lg:flex" />
        <RouterLink to="/account" class="icon-btn" :aria-label="t('account')"><User class="h-6 w-6" /></RouterLink>
        <RouterLink to="/wishlist" class="icon-btn" :aria-label="t('wishlist')">
          <Heart class="h-6 w-6" />
          <span v-if="wl.count" class="absolute right-0.5 top-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-600 px-1 text-[11px] font-bold text-white">{{ wl.count }}</span>
        </RouterLink>
        <RouterLink to="/cart" class="icon-btn" :aria-label="t('cart')">
          <ShoppingCart class="h-6 w-6" />
          <span v-if="cart.count" class="absolute right-0.5 top-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-blue-600 px-1 text-[11px] font-bold text-white">{{ cart.count }}</span>
        </RouterLink>
      </div>
    </div>
    <div class="container-x pb-3 lg:hidden"><SearchInput /></div>
  </header>
</template>
