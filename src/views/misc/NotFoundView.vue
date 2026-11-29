<script setup>
import { Compass } from 'lucide-vue-next'
import EmptyState from '@/components/common/EmptyState.vue'
import { useI18n } from '@/composables/useI18n'
const { t } = useI18n()
</script>
<template>
  <div class="container-x py-16"><EmptyState :icon="Compass" :title="t('notFound')" :text="t('notFound.sub')"><RouterLink to="/" class="btn-primary">{{ t('nav.home') }}</RouterLink><RouterLink to="/shop" class="btn-secondary">{{ t('nav.shop') }}</RouterLink></EmptyState></div>
</template>
