<script setup>
import { Trash2 } from 'lucide-vue-next'
import QuantitySelector from '@/components/common/QuantitySelector.vue'
import SafeImage from '@/components/common/SafeImage.vue'
import { useCartStore } from '@/stores/cart'
import { useI18n } from '@/composables/useI18n'
import { unitPrice } from '@/utils/pricing'
defineProps({ line: Object })
const cart = useCartStore(), { t, money } = useI18n()
</script>
<template>
  <div class="flex gap-3 p-3 sm:gap-4 sm:p-4">
    <RouterLink :to="`/product/${line.product.id}`" class="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-50 sm:h-24 sm:w-24"><SafeImage :src="line.product.images[0]" :alt="line.product.name" class="h-full w-full object-contain" /></RouterLink>
    <div class="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center">
      <div class="min-w-0 flex-1">
        <RouterLink :to="`/product/${line.product.id}`" class="line-clamp-2 text-sm font-semibold hover:text-blue-600">{{ line.product.name }}</RouterLink>
        <p v-if="line.color" class="text-xs text-slate-500">{{ t('color') }}: {{ line.color }}</p>
        <p class="mt-1 text-sm tabular-nums">{{ money(unitPrice(line.product)) }}</p>
      </div>
      <QuantitySelector :model-value="line.qty" :max="line.product.stock" @update:model-value="cart.setQty(line.key, $event)" />
      <p class="w-24 text-right text-sm font-bold tabular-nums sm:text-base">{{ money(unitPrice(line.product) * line.qty) }}</p>
      <button class="icon-btn text-slate-400 hover:text-red-600" :aria-label="t('remove')" @click="cart.remove(line.key)"><Trash2 class="h-5 w-5" /></button>
    </div>
  </div>
</template>
