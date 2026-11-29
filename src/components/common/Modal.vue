<script setup>
import { ref, toRef } from 'vue'
import { X } from 'lucide-vue-next'
import { useOverlay } from '@/composables/useOverlay'
const props = defineProps({ modelValue: Boolean, title: String, size: { type: String, default: 'md' } })
const emit = defineEmits(['update:modelValue'])
const panel = ref(null)
const close = () => emit('update:modelValue', false)
useOverlay(toRef(props, 'modelValue'), close, panel)
</script>
<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="modelValue" class="fixed inset-0 z-[100] flex items-end justify-center bg-navy-900/50 sm:items-center sm:p-4" @mousedown.self="close">
        <div ref="panel" tabindex="-1" role="dialog" aria-modal="true" :aria-label="title" :class="['modal-panel flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-2xl bg-white shadow-overlay sm:rounded-2xl', size === 'lg' ? 'sm:max-w-3xl' : 'sm:max-w-lg']">
          <div class="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <h2 class="text-lg font-bold">{{ title }}</h2>
            <button class="icon-btn -mr-2" aria-label="Close" @click="close"><X class="h-5 w-5" /></button>
          </div>
          <div class="overflow-y-auto p-5"><slot /></div>
          <div v-if="$slots.footer" class="flex justify-end gap-2 border-t border-slate-200 p-4"><slot name="footer" /></div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
