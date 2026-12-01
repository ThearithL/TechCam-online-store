<script setup>
import OrderTimeline from './OrderTimeline.vue'
import StatusBadge from '@/components/common/StatusBadge.vue'
import CartSummary from '@/components/cart/CartSummary.vue'
import SafeImage from '@/components/common/SafeImage.vue'
import { useProductStore } from '@/stores/products'
import { useI18n } from '@/composables/useI18n'
defineProps({ order: Object })
const { t, date, money } = useI18n(), ps = useProductStore()
</script>
<template>
  <div class="space-y-5">
    <div class="card p-4 sm:p-5">
      <div class="mb-4 flex flex-wrap items-center justify-between gap-2"><div><p class="text-xs text-slate-500">{{ t('orderId') }}</p><p class="font-bold">{{ order.id }}</p></div><div class="text-right"><p class="text-xs text-slate-500">{{ date(order.createdAt) }}</p><StatusBadge :status="order.status" /></div></div>
      <OrderTimeline :order="order" />
    </div>
    <div class="grid gap-5 md:grid-cols-2">
      <div class="card p-4 sm:p-5">
        <h2 class="mb-3 font-bold">{{ t('deliveryInfo') }}</h2>
        <p class="text-sm font-medium">{{ order.customer.name }}</p>
        <p class="text-sm text-slate-600">{{ order.customer.phone }} · {{ order.customer.email }}</p>
        <p class="text-sm text-slate-600">{{ order.customer.address }}, {{ order.customer.district }}, {{ order.customer.province }}</p>
        <p v-if="order.customer.notes" class="mt-1 text-sm text-slate-500">“{{ order.customer.notes }}”</p>
        <p class="mt-3 text-sm"><span class="text-slate-500">{{ t('deliveryMethod') }}:</span> {{ t('del.' + order.deliveryMethod) }}</p>
        <p class="text-sm"><span class="text-slate-500">{{ t('paymentMethod') }}:</span> {{ t('pay.' + order.paymentMethod) }}</p>
        <p class="text-sm"><span class="text-slate-500">{{ t('paymentStatus') }}:</span> <span :class="order.paymentStatus === 'paid' ? 'font-semibold text-green-700' : 'font-semibold text-amber-700'">{{ t('payStatus.' + (order.paymentStatus || 'unpaid')) }}</span></p>
      </div>
      <div class="card p-4 sm:p-5"><h2 class="mb-3 font-bold">{{ t('total') }}</h2><CartSummary :totals="order" /></div>
    </div>
    <div class="card divide-y divide-slate-100">
      <div v-for="(i, k) in order.items" :key="k" class="flex items-center gap-3 p-3 sm:p-4">
        <SafeImage :src="ps.byId(i.productId)?.images[0]" :alt="i.name" class="h-16 w-16 rounded-lg bg-slate-50 object-contain" />
        <div class="min-w-0 flex-1"><RouterLink :to="`/product/${i.productId}`" class="line-clamp-2 text-sm font-semibold hover:text-blue-600">{{ i.name }}</RouterLink><p class="text-xs text-slate-500">{{ i.color ? i.color + ' × ' : '× ' }}{{ i.qty }}</p></div>
        <p class="text-sm font-bold tabular-nums">{{ money(i.unitPrice * i.qty) }}</p>
      </div>
    </div>
  </div>
</template>
