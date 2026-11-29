<script setup>
import { Quote } from 'lucide-vue-next'
import ProductRating from '@/components/product/ProductRating.vue'
const reviews = [
  { n: 'Sokha Kim', p: 'MacBook Air M2', r: 5, c: 'Fast delivery to Phnom Penh and the laptop arrived sealed with warranty card. Great service.' },
  { n: 'Dara Vuth', p: 'ASUS TUF Gaming A15', r: 5, c: 'Best price I found for a gaming laptop. Runs every game I play without trouble.' },
  { n: 'Sophea Chan', p: 'Sony WH-1000XM5', r: 4, c: 'Noise cancelling is superb. Packaging was neat and the team answered all my questions.' }
]
</script>
<template>
  <div class="grid gap-4 md:grid-cols-3">
    <figure v-for="r in reviews" :key="r.n" class="card flex flex-col gap-3 p-5">
      <Quote class="h-6 w-6 text-cyan-500" />
      <ProductRating :value="r.r" />
      <blockquote class="flex-1 text-sm text-slate-700">{{ r.c }}</blockquote>
      <figcaption class="text-sm"><span class="font-semibold">{{ r.n }}</span><span class="text-slate-500"> · {{ r.p }}</span></figcaption>
    </figure>
  </div>
</template>
