<script setup>
import { useI18n } from '@/composables/useI18n'
defineProps({ status: String })
const { t } = useI18n()
const cls = { pending: 'bg-amber-100 text-amber-800', confirmed: 'bg-blue-100 text-blue-700', processing: 'bg-cyan-100 text-cyan-900', shipped: 'bg-indigo-100 text-indigo-700', delivered: 'bg-green-100 text-green-700', cancelled: 'bg-red-100 text-red-700' }
</script>
<template><span :class="['badge', cls[status]]">{{ t('status.' + status) }}</span></template>
