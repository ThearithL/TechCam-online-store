<script setup>
import { useI18n } from '@/composables/useI18n'
defineProps({ title: String, to: [String, Object] })
const { t } = useI18n()
</script>
<template>
  <div class="mb-5 flex items-end justify-between gap-4">
    <h2 class="text-2xl font-bold md:text-3xl"><slot>{{ title }}</slot></h2>
    <RouterLink v-if="to" :to="to" class="shrink-0 text-sm font-semibold text-blue-600 hover:underline">{{ t('viewAll') }}</RouterLink>
  </div>
</template>
