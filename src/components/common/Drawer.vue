<script setup>
import { ref, toRef } from 'vue'
import { X } from 'lucide-vue-next'
import { useOverlay } from '@/composables/useOverlay'
const props = defineProps({ modelValue: Boolean, title: String, side: { type: String, default: 'left' }, dark: Boolean })
const emit = defineEmits(['update:modelValue'])
const panel = ref(null)
const close = () => emit('update:modelValue', false)
useOverlay(toRef(props, 'modelValue'), close, panel)
</script>
<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="modelValue" class="fixed inset-0 z-[90] bg-navy-900/50" :class="side === 'right' ? 'flex justify-end' : ''" @mousedown.self="close">
        <aside ref="panel" tabindex="-1" role="dialog" aria-modal="true" :aria-label="title" :class="['drawer-panel flex h-full w-[86%] max-w-sm flex-col shadow-overlay', side === 'right' ? 'drawer-right' : 'drawer-left', dark ? 'bg-navy-900 text-white' : 'bg-white']">
          <div v-if="title" class="flex items-center justify-between border-b px-4 py-3" :class="dark ? 'border-white/10' : 'border-slate-200'">
            <h2 class="font-bold">{{ title }}</h2>
            <button class="icon-btn" aria-label="Close" @click="close"><X class="h-5 w-5" /></button>
          </div>
          <div class="flex-1 overflow-y-auto"><slot /></div>
          <div v-if="$slots.footer" class="border-t border-slate-200 p-4"><slot name="footer" /></div>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>
