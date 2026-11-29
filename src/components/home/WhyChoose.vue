<script setup>
import { BadgeCheck, Tag, ShieldCheck, Truck, Headset } from 'lucide-vue-next'
import { useI18n } from '@/composables/useI18n'
const { t } = useI18n()
const items = [[BadgeCheck, 'quality'], [Tag, 'prices'], [ShieldCheck, 'warranty'], [Truck, 'delivery'], [Headset, 'service']]
</script>
<template>
  <ul class="grid grid-cols-2 gap-4 md:grid-cols-5">
    <li v-for="i in items" :key="i[1]" class="card flex flex-col items-center gap-2 p-5 text-center last:col-span-2 md:last:col-span-1">
      <span class="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600"><component :is="i[0]" class="h-6 w-6" /></span>
      <h3 class="text-sm font-bold">{{ t('why.' + i[1]) }}</h3>
      <p class="text-xs text-slate-500">{{ t('why.' + i[1] + '.d') }}</p>
    </li>
  </ul>
</template>
