<script setup>
defineProps({ label: String, error: String, hint: String, id: String })
</script>
<template>
  <div>
    <label v-if="label" :for="id" class="mb-1.5 block text-sm font-medium text-slate-700">{{ label }}</label>
    <slot />
    <p v-if="error" class="mt-1 text-xs font-medium text-red-600" role="alert">{{ error }}</p>
    <p v-else-if="hint" class="mt-1 text-xs text-slate-500">{{ hint }}</p>
  </div>
</template>
