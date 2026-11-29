<script setup>
defineProps({ modelValue: [String, Number], options: { type: Array, default: () => [] }, label: String, id: String })
const emit = defineEmits(['update:modelValue'])
</script>
<template>
  <select :id="id" :value="modelValue" :aria-label="label" class="input pr-8" @change="emit('update:modelValue', $event.target.value)">
    <option v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</option>
  </select>
</template>
