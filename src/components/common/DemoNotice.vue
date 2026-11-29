<script setup>
import { Info } from 'lucide-vue-next'
</script>
<template>
  <div class="flex items-start gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs text-blue-800" role="note"><Info class="mt-0.5 h-4 w-4 shrink-0" /><p><slot /></p></div>
</template>
