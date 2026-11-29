<script setup>
import Modal from './Modal.vue'
import { useI18n } from '@/composables/useI18n'
defineProps({ modelValue: Boolean, title: String, message: String, confirmText: String, danger: { type: Boolean, default: true } })
const emit = defineEmits(['update:modelValue', 'confirm'])
const { t } = useI18n()
const ok = () => { emit('confirm'); emit('update:modelValue', false) }
</script>
<template>
  <Modal :model-value="modelValue" :title="title" @update:model-value="emit('update:modelValue', $event)">
    <p class="text-sm text-slate-600">{{ message }}</p>
    <template #footer>
      <button class="btn-ghost" @click="emit('update:modelValue', false)">{{ t('cancel') }}</button>
      <button :class="danger ? 'btn-danger' : 'btn-primary'" @click="ok">{{ confirmText || t('confirm') }}</button>
    </template>
  </Modal>
</template>
