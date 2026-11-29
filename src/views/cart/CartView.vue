<script setup>
import { ref, onMounted } from 'vue'
import { ShoppingCart } from 'lucide-vue-next'
import CartItem from '@/components/cart/CartItem.vue'
import CartSummary from '@/components/cart/CartSummary.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import ConfirmDialog from '@/components/common/ConfirmDialog.vue'
import Breadcrumb from '@/components/common/Breadcrumb.vue'
import { useCartStore } from '@/stores/cart'
import { useToast } from '@/composables/useToast'
import { useI18n } from '@/composables/useI18n'
const cart = useCartStore(), toast = useToast(), { t } = useI18n()
const confirm = ref(false)
onMounted(() => { if (cart.checkStock()) toast.push(t('toast.cartAdjusted'), 'warning') })
</script>
<template>
  <div class="container-x py-6">
    <Breadcrumb :items="[{ label: t('nav.home'), to: '/' }, { label: t('cart') }]" />
    <h1 class="mb-5 text-3xl font-bold">{{ t('cartTitle') }}</h1>
    <EmptyState v-if="!cart.lines.length" :icon="ShoppingCart" :title="t('emptyCart')" :text="t('emptyCart.sub')"><RouterLink to="/shop" class="btn-primary">{{ t('shopNow') }}</RouterLink></EmptyState>
    <div v-else class="grid gap-6 lg:grid-cols-3">
      <div class="lg:col-span-2">
        <div class="card divide-y divide-slate-100"><CartItem v-for="l in cart.lines" :key="l.key" :line="l" /></div>
        <div class="mt-4 flex flex-wrap justify-between gap-2"><RouterLink to="/shop" class="btn-secondary">{{ t('continueShopping') }}</RouterLink><button class="btn-ghost text-red-600" @click="confirm = true">{{ t('clearCart') }}</button></div>
      </div>
      <aside class="card h-fit p-5 lg:sticky lg:top-24">
        <h2 class="mb-4 text-lg font-bold">{{ t('orderSummary') }}</h2>
        <CartSummary :totals="cart.totals('standard')" />
        <p class="mt-2 text-xs text-slate-500">{{ t('delivery.note') }}</p>
        <RouterLink to="/checkout" class="btn-primary btn-lg mt-4 w-full">{{ t('checkout') }}</RouterLink>
      </aside>
    </div>
    <ConfirmDialog v-model="confirm" :title="t('clearCart')" :message="t('clearCart.confirm')" :confirm-text="t('clearCart')" @confirm="cart.clear()" />
  </div>
</template>
