<script setup>
import { useI18n } from '@/composables/useI18n'
defineProps({ totals: Object })
const { t, money } = useI18n()
</script>
<template>
  <dl class="space-y-2 text-sm tabular-nums">
    <div class="flex justify-between"><dt class="text-slate-500">{{ t('subtotal') }}</dt><dd>{{ money(totals.subtotal) }}</dd></div>
    <div class="flex justify-between"><dt class="text-slate-500">{{ t('discount') }}</dt><dd class="text-green-600">-{{ money(totals.discount) }}</dd></div>
    <div class="flex justify-between"><dt class="text-slate-500">{{ t('delivery') }}</dt><dd>{{ totals.deliveryFee ? money(totals.deliveryFee) : t('free') }}</dd></div>
    <div class="flex justify-between border-t border-slate-200 pt-3 text-base font-bold"><dt>{{ t('total') }}</dt><dd>{{ money(totals.total) }}</dd></div>
  </dl>
</template>
