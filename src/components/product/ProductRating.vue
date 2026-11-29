<script setup>
import { Star } from 'lucide-vue-next'
defineProps({ value: Number, count: Number, size: { type: String, default: 'h-4 w-4' } })
</script>
<template>
  <div class="flex items-center gap-1" :aria-label="`Rated ${value} out of 5`">
    <Star v-for="i in 5" :key="i" :class="[size, i <= Math.round(value) ? 'fill-amber-400 text-amber-400' : 'text-slate-300']" />
    <span v-if="count != null" class="text-xs text-slate-500">({{ count }})</span>
  </div>
</template>
