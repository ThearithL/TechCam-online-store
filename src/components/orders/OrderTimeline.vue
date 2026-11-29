<script setup>
import { Check } from 'lucide-vue-next'
import { useI18n } from '@/composables/useI18n'
const props = defineProps({ order: Object })
const { t } = useI18n()
const steps = ['pending', 'confirmed', 'processing', 'shipped', 'delivered']
const idx = () => steps.indexOf(props.order.status)
</script>
<template>
  <div v-if="order.status === 'cancelled'" class="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{{ t('status.cancelled') }}</div>
  <ol v-else class="flex items-start justify-between gap-1">
    <li v-for="(s, i) in steps" :key="s" class="flex flex-1 flex-col items-center text-center">
      <span :class="['flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold', i <= idx() ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500']"><Check v-if="i < idx()" class="h-4 w-4" /><template v-else>{{ i + 1 }}</template></span>
      <span :class="['mt-1 text-[11px] sm:text-xs', i <= idx() ? 'font-semibold' : 'text-slate-400']">{{ t('status.' + s) }}</span>
    </li>
  </ol>
</template>
