<script setup>
import { ref } from 'vue'
import { isEmail } from '@/utils/validators'
import { messageService } from '@/services/messageService'
import { useI18n } from '@/composables/useI18n'
const { t } = useI18n()
const email = ref(''), error = ref(''), done = ref(false)
function submit() {
  if (!isEmail(email.value)) { error.value = t('err.email'); done.value = false; return }
  error.value = ''
  const r = messageService.subscribeNewsletter(email.value)
  if (!r.ok) { error.value = r.message; done.value = false; return }
  done.value = true; email.value = ''
}
</script>
<template>
  <form class="mx-auto max-w-xl" novalidate @submit.prevent="submit">
    <div class="flex flex-col gap-2 sm:flex-row">
      <input v-model="email" type="email" :placeholder="t('emailPh')" :aria-label="t('email')" :aria-invalid="!!error" class="input flex-1" />
      <button class="btn-primary" type="submit">{{ t('subscribe') }}</button>
    </div>
    <p v-if="error" class="mt-2 text-sm font-medium text-red-300" role="alert">{{ error }}</p>
    <p v-if="done" class="mt-2 text-sm font-medium text-green-300" role="status">{{ t('newsletter.ok') }}</p>
  </form>
</template>
