<script setup>
defineProps({ icon: [Object, Function], title: String, text: String })
</script>
<template>
  <div class="flex flex-col items-center px-4 py-16 text-center">
    <div class="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600"><component :is="icon" class="h-8 w-8" /></div>
    <h2 class="text-xl font-bold">{{ title }}</h2>
    <p v-if="text" class="mt-1 max-w-md text-sm text-slate-500">{{ text }}</p>
    <div class="mt-5 flex flex-wrap justify-center gap-2"><slot /></div>
  </div>
</template>
