<script setup>
import { useCategoryStore } from '@/stores/categories'
import { useI18n } from '@/composables/useI18n'
import { iconFor } from '@/utils/icons'
defineProps({ category: Object, compact: Boolean })
const cs = useCategoryStore(), { t, loc } = useI18n()
</script>
<template>
  <RouterLink v-if="compact" :to="`/shop?category=${category.id}`" class="card flex flex-col items-center gap-2 p-3 text-center transition hover:-translate-y-0.5 hover:shadow-hover">
    <img :src="category.image" :alt="loc(category.name)" loading="lazy" class="h-20 w-20 rounded-xl object-cover" />
    <span class="text-sm font-semibold leading-tight">{{ loc(category.name) }}</span>
  </RouterLink>
  <RouterLink v-else :to="`/shop?category=${category.id}`" class="card group flex h-full flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-hover">
    <div class="aspect-[4/3] bg-slate-50"><img :src="category.image" :alt="loc(category.name)" loading="lazy" class="h-full w-full object-cover" /></div>
    <div class="flex flex-1 flex-col gap-1 p-4">
      <h2 class="flex items-center gap-2 text-lg font-bold"><component :is="iconFor(category.id)" class="h-5 w-5 text-cyan-500" />{{ loc(category.name) }}</h2>
      <p class="text-sm text-slate-500">{{ loc(category.description) }}</p>
      <p class="text-xs font-medium text-slate-400">{{ cs.countFor(category.id) }} {{ t('products') }}</p>
      <span class="btn-secondary btn-sm mt-auto w-full group-hover:bg-blue-50">{{ t('viewCategory') }}</span>
    </div>
  </RouterLink>
</template>
