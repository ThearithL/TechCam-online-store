<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
defineProps({ hover: Boolean, align: { type: String, default: 'left' }, panelClass: String })
const open = ref(false), root = ref(null)
const out = (e) => { if (root.value && !root.value.contains(e.target)) open.value = false }
onMounted(() => document.addEventListener('click', out))
onBeforeUnmount(() => document.removeEventListener('click', out))
</script>
<template>
  <div ref="root" class="relative" @mouseenter="hover && (open = true)" @mouseleave="hover && (open = false)" @keydown.esc="open = false">
    <slot name="trigger" :open="open" :toggle="() => (open = !open)" />
    <Transition name="pop">
      <div v-show="open" :class="['absolute z-50 mt-1 rounded-xl border border-slate-200 bg-white p-2 shadow-overlay', align === 'right' ? 'right-0' : 'left-0', panelClass]" @click="open = false"><slot /></div>
    </Transition>
  </div>
</template>
