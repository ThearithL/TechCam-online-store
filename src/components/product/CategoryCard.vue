<script setup>
import { useCategoryStore } from '@/stores/categories'
import SafeImage from '@/components/common/SafeImage.vue'
import { useI18n } from '@/composables/useI18n'
import { iconFor } from '@/utils/icons'
import { toneFor } from '@/utils/brandStyle'
defineProps({ category: Object, compact: Boolean })
const cs = useCategoryStore(), { t, loc } = useI18n()
</script>
<template>
  <RouterLink v-if="compact" :to="`/shop?category=${category.id}`" class="card flex flex-col items-center gap-2 p-3 text-center transition hover:-translate-y-0.5 hover:shadow-hover">
    <SafeImage v-if="category.image" :src="category.image" :alt="loc(category.name)" loading="lazy" class="h-20 w-20 rounded-xl object-cover" />
    <span v-else :class="['flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-card', toneFor(category.slug)]" aria-hidden="true"><component :is="iconFor(category.slug, category.name?.en)" class="h-9 w-9" /></span>
    <span class="text-sm font-semibold leading-tight">{{ loc(category.name) }}</span>
  </RouterLink>
  <RouterLink v-else :to="`/shop?category=${category.id}`" class="card group flex h-full flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-hover">
    <div class="aspect-[4/3] bg-slate-50"><SafeImage v-if="category.image" :src="category.image" :alt="loc(category.name)" loading="lazy" class="h-full w-full object-cover" />
      <div v-else :class="['flex h-full w-full items-center justify-center bg-gradient-to-br text-white', toneFor(category.slug)]" aria-hidden="true"><component :is="iconFor(category.slug, category.name?.en)" class="h-14 w-14" /></div></div>
    <div class="flex flex-1 flex-col gap-1 p-4">
      <h2 class="flex items-center gap-2 text-lg font-bold"><component :is="iconFor(category.slug, category.name?.en)" class="h-5 w-5 text-cyan-500" />{{ loc(category.name) }}</h2>
      <p v-if="loc(category.description)" class="text-sm text-slate-500">{{ loc(category.description) }}</p>
      <p class="text-xs font-medium text-slate-400">{{ cs.countFor(category.id) }} {{ t('products') }}</p>
      <span class="btn-secondary btn-sm mt-auto w-full group-hover:bg-blue-50">{{ t('viewCategory') }}</span>
    </div>
  </RouterLink>
</template>
