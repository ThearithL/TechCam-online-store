<script setup>
import { useI18n } from '@/composables/useI18n'
defineProps({ product: Object, large: Boolean })
const { money } = useI18n()
</script>
<template>
  <div class="flex flex-wrap items-baseline gap-x-2 tabular-nums">
    <span :class="['font-bold text-navy-900', large ? 'text-3xl' : 'text-lg']">{{ money(product.price) }}</span>
    <span v-if="product.originalPrice > product.price" :class="['text-slate-400 line-through', large ? 'text-lg' : 'text-sm']">{{ money(product.originalPrice) }}</span>
    <span v-if="large && product.discount" class="badge bg-red-600 text-white">-{{ product.discount }}%</span>
  </div>
</template>
