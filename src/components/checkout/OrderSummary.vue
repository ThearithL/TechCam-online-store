<script setup>
import CartSummary from '@/components/cart/CartSummary.vue'
import SafeImage from '@/components/common/SafeImage.vue'
import { useI18n } from '@/composables/useI18n'
defineProps({ items: Array, totals: Object })
const { money } = useI18n()
</script>
<template>
  <div>
    <ul class="max-h-72 space-y-3 overflow-y-auto">
      <li v-for="(i, k) in items" :key="k" class="flex items-center gap-3">
        <SafeImage :src="i.image" :alt="i.name" class="h-14 w-14 rounded-lg bg-slate-50 object-contain" />
        <div class="min-w-0 flex-1"><p class="line-clamp-1 text-sm font-medium">{{ i.name }}</p><p class="text-xs text-slate-500">{{ i.color ? i.color + ' × ' : '× ' }}{{ i.qty }}</p></div>
        <p class="text-sm font-semibold tabular-nums">{{ money(i.price * i.qty) }}</p>
      </li>
    </ul>
    <div class="mt-4 border-t border-slate-200 pt-4"><CartSummary :totals="totals" /></div>
  </div>
</template>
