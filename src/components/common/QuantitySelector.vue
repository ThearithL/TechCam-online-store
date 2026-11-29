<script setup>
import { Minus, Plus } from 'lucide-vue-next'
const props = defineProps({ modelValue: Number, max: { type: Number, default: 99 } })
const emit = defineEmits(['update:modelValue'])
const set = (v) => { v = Math.floor(Number(v)); if (!Number.isFinite(v) || v < 1) v = 1; emit('update:modelValue', Math.min(v, Math.max(1, props.max))) }
</script>
<template>
  <div class="inline-flex items-center rounded-lg border border-slate-200 bg-white">
    <button type="button" class="flex h-11 w-11 items-center justify-center rounded-l-lg hover:bg-slate-100 disabled:opacity-40" :disabled="modelValue <= 1" aria-label="Decrease quantity" @click="set(modelValue - 1)"><Minus class="h-4 w-4" /></button>
    <input :value="modelValue" type="number" min="1" :max="max" inputmode="numeric" aria-label="Quantity" class="h-11 w-12 border-x border-slate-200 text-center text-sm font-semibold [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none" @change="set($event.target.value)" />
    <button type="button" class="flex h-11 w-11 items-center justify-center rounded-r-lg hover:bg-slate-100 disabled:opacity-40" :disabled="modelValue >= max" aria-label="Increase quantity" @click="set(modelValue + 1)"><Plus class="h-4 w-4" /></button>
  </div>
</template>
