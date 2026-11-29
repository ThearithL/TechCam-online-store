<script setup>
import { computed } from 'vue'
import { isExternal } from '@/utils/banner'
// Internal paths use the router, http(s) URLs open normally. An empty link renders a non-clickable element.
const props = defineProps({ to: { type: String, default: '' }, tag: { type: String, default: 'div' } })
const kind = computed(() => (!props.to ? 'none' : isExternal(props.to) ? 'ext' : 'int'))
</script>
<template>
  <RouterLink v-if="kind === 'int'" :to="to"><slot /></RouterLink>
  <a v-else-if="kind === 'ext'" :href="to" target="_blank" rel="noopener noreferrer"><slot /></a>
  <component :is="tag" v-else><slot /></component>
</template>
