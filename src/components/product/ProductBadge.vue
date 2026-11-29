<script setup>
defineProps({ type: { type: String, default: 'sale' } })
const cls = { sale: 'bg-red-600 text-white', new: 'bg-blue-600 text-white', best: 'bg-amber-500 text-navy-900' }
</script>
<template><span :class="['badge', cls[type]]"><slot /></span></template>
