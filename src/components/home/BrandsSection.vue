<script setup>
import SafeImage from '@/components/common/SafeImage.vue'
import { useBrandStore } from '@/stores/brands'
import { toneFor, initials } from '@/utils/brandStyle'
const bs = useBrandStore()
</script>
<template>
  <ul class="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
    <li v-for="b in bs.brands" :key="b.id">
      <RouterLink :to="`/shop?brand=${b.id}`" class="card group flex h-28 flex-col items-center justify-center gap-2 p-3 text-center transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-hover" :aria-label="b.name">
        <SafeImage v-if="b.logo" :src="b.logo" :alt="b.name" loading="lazy" class="max-h-16 max-w-full object-contain" />
        <template v-else>
          <span :class="['flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold tracking-wide text-white shadow-card transition group-hover:scale-105', toneFor(b.name)]" aria-hidden="true">{{ initials(b.name) }}</span>
          <span class="line-clamp-1 text-sm font-semibold text-navy-900">{{ b.name }}</span>
        </template>
      </RouterLink>
    </li>
  </ul>
</template>
