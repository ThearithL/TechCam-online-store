<script setup>
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-vue-next'
import { useToast } from '@/composables/useToast'
const { toasts, remove } = useToast()
const icons = { success: CheckCircle2, error: AlertCircle, warning: AlertTriangle, info: Info }
const colors = { success: 'text-green-600', error: 'text-red-600', warning: 'text-amber-500', info: 'text-blue-600' }
</script>
<template>
  <div class="pointer-events-none fixed inset-x-0 top-3 z-[200] flex flex-col items-center gap-2 px-3 sm:inset-x-auto sm:bottom-4 sm:right-4 sm:top-auto sm:items-end" aria-live="polite">
    <TransitionGroup name="toast">
      <div v-for="t in toasts" :key="t.id" class="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-overlay" role="status">
        <component :is="icons[t.type]" :class="['mt-0.5 h-5 w-5 shrink-0', colors[t.type]]" />
        <p class="flex-1 text-sm">{{ t.message }}</p>
        <button class="text-slate-400 hover:text-slate-700" aria-label="Dismiss" @click="remove(t.id)"><X class="h-4 w-4" /></button>
      </div>
    </TransitionGroup>
  </div>
</template>
