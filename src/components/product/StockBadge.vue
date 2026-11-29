<script setup>
import { useI18n } from '@/composables/useI18n'
defineProps({ product: Object })
const { t } = useI18n()
</script>
<template>
  <span v-if="product.stock < 1" class="badge bg-red-100 text-red-700">{{ t('outOfStock') }}</span>
  <span v-else-if="product.stock <= product.lowStockThreshold" class="badge bg-amber-100 text-amber-800">{{ t('lowStock', { n: product.stock }) }}</span>
  <span v-else class="badge bg-green-100 text-green-700">{{ t('inStock') }}</span>
</template>
