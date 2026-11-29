<script setup>
import CategoryCard from '@/components/product/CategoryCard.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import { Tags } from 'lucide-vue-next'
import Breadcrumb from '@/components/common/Breadcrumb.vue'
import { useCategoryStore } from '@/stores/categories'
import { useI18n } from '@/composables/useI18n'
const cs = useCategoryStore(), { t } = useI18n()
</script>
<template>
  <div class="container-x py-6">
    <Breadcrumb :items="[{ label: t('nav.home'), to: '/' }, { label: t('nav.categories') }]" />
    <h1 class="text-3xl font-bold">{{ t('nav.categories') }}</h1>
    <p class="mb-6 mt-1 text-slate-500">{{ t('categories.sub') }}</p>
    <EmptyState v-if="!cs.categories.length" :icon="Tags" :title="t('categories.empty')" :text="t('categories.empty.sub')"><RouterLink to="/shop" class="btn-primary">{{ t('nav.shop') }}</RouterLink></EmptyState>
    <div v-else class="grid grid-cols-2 gap-3 md:grid-cols-2 lg:grid-cols-3 lg:gap-5"><CategoryCard v-for="c in cs.categories" :key="c.id" :category="c" /></div>
  </div>
</template>
