<script setup>
import { useI18n } from '@/composables/useI18n'
import { unitPrice, hasDiscount, discountPct } from '@/utils/pricing'
defineProps({ product: Object, large: Boolean })
const { money } = useI18n()
</script>
<template>
  <div class="flex flex-wrap items-baseline gap-x-2 tabular-nums">
    <span :class="['font-bold text-navy-900', large ? 'text-3xl' : 'text-lg']">{{ money(unitPrice(product)) }}</span>
    <span v-if="hasDiscount(product)" :class="['text-slate-400 line-through', large ? 'text-lg' : 'text-sm']">{{ money(product.price) }}</span>
    <span v-if="large && hasDiscount(product)" class="badge bg-red-600 text-white">-{{ discountPct(product) }}%</span>
  </div>
</template>
