<script setup>
import { RouterLink } from 'vue-router'
import { Loader2 } from 'lucide-vue-next'
defineProps({ to: [String, Object], loading: Boolean, disabled: Boolean, type: { type: String, default: 'button' }, block: Boolean, size: String })
</script>
<template>
  <component :is="to ? RouterLink : 'button'" :to="to" :type="to ? undefined : type" :disabled="!to && (disabled || loading)" :class="['btn-secondary', block && 'w-full', size === 'lg' && 'btn-lg', size === 'sm' && 'btn-sm']">
    <Loader2 v-if="loading" class="h-4 w-4 animate-spin" /><slot />
  </component>
</template>
