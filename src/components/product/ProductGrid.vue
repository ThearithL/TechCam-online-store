<script setup>
import ProductCard from './ProductCard.vue'
defineProps({ products: { type: Array, default: () => [] }, cols: { type: String, default: 'grid-cols-1 md:grid-cols-3 xl:grid-cols-4' } })
</script>
<template>
  <div :class="['grid gap-3 sm:gap-4', cols]"><ProductCard v-for="p in products" :key="p.id" :product="p" /></div>
</template>
