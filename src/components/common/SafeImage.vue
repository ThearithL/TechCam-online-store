<script setup>
import { ref, watch } from 'vue'
import { ImageOff } from 'lucide-vue-next'
// <img> that never shows a broken-image icon: when there is no src, or it fails to load,
// a neutral placeholder block (same classes/size) is rendered instead.
defineOptions({ inheritAttrs: false })
const props = defineProps({ src: { type: String, default: '' }, alt: { type: String, default: '' } })
const failed = ref(false)
watch(() => props.src, () => { failed.value = false })
</script>
<template>
  <img v-if="src && !failed" v-bind="$attrs" :src="src" :alt="alt" @error="failed = true" />
  <div v-else v-bind="$attrs" role="img" :aria-label="alt || 'No image'" class="flex items-center justify-center bg-slate-100 text-slate-300"><ImageOff class="h-1/3 max-h-10 w-1/3 max-w-[2.5rem]" /></div>
</template>
