<script setup>
defineProps({ mark: Boolean, light: Boolean })
</script>
<template>
  <span class="inline-flex items-center gap-2" aria-label="TechCam">
    <svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true">
      <defs><linearGradient id="tcg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2563EB" /><stop offset="1" stop-color="#06B6D4" /></linearGradient></defs>
      <rect width="40" height="40" rx="10" fill="url(#tcg)" />
      <path d="M10 14h14M17 14v16" stroke="#fff" stroke-width="4.5" stroke-linecap="round" fill="none" />
      <circle cx="29" cy="14" r="3.2" fill="none" stroke="#fff" stroke-width="2.4" />
    </svg>
    <span v-if="!mark" class="text-xl font-bold tracking-tight">
      <span :class="light ? 'text-white' : 'text-navy-900'">Tech</span><span :class="light ? 'text-cyan-400' : 'text-blue-600'">Cam</span>
    </span>
  </span>
</template>
