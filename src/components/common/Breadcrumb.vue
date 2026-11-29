<script setup>
import { ChevronRight } from 'lucide-vue-next'
defineProps({ items: { type: Array, default: () => [] } })
</script>
<template>
  <nav aria-label="Breadcrumb" class="mb-4 text-sm text-slate-500">
    <ol class="flex flex-wrap items-center gap-1">
      <li v-for="(it, i) in items" :key="i" class="flex items-center gap-1">
        <RouterLink v-if="it.to" :to="it.to" class="hover:text-blue-600">{{ it.label }}</RouterLink>
        <span v-else aria-current="page" class="text-slate-700">{{ it.label }}</span>
        <ChevronRight v-if="i < items.length - 1" class="h-4 w-4" />
      </li>
    </ol>
  </nav>
</template>
