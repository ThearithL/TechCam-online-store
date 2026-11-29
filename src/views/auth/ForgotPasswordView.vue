<script setup>
import { ref } from 'vue'
import FormField from '@/components/common/FormField.vue'
import { useI18n } from '@/composables/useI18n'
import { isEmail } from '@/utils/validators'
import { supabase } from '@/lib/supabase'

const { t } = useI18n()
const email = ref(''), sentTo = ref(''), err = ref(''), done = ref(false), loading = ref(false)

async function submit() {
  err.value = isEmail(email.value) ? '' : t('err.email')
  if (err.value) return
  loading.value = true
  const { error } = await supabase.auth.resetPasswordForEmail(email.value.trim(), {
    redirectTo: `${window.location.origin}/reset-password`
  })
  loading.value = false
  if (error) {
    // 429 = too many emails sent; show a real message for it
    err.value = error.status === 429 ? 'Too many requests. Try again later.' : error.message
    return
  }
  sentTo.value = email.value.trim()
  done.value = true // same message whether or not the email exists (no account leak)
}
</script>
<template>
  <div class="card p-6 sm:p-8">
    <h1 class="text-2xl font-bold">{{ t('forgot') }}</h1>
    <p class="mb-5 mt-1 text-sm text-slate-500">{{ t('forgot.sub') }}</p>

    <div v-if="done" class="mt-5 rounded-lg bg-green-50 px-4 py-4 text-sm text-green-700" role="status">
      <p class="font-semibold">Check your email</p>
      <p class="mt-1">
        If <strong>{{ sentTo }}</strong> is registered, we've sent a password reset link.
        Please check your inbox and spam folder.
      </p>
     
    </div>

    <form v-else class="mt-5 space-y-4" novalidate @submit.prevent="submit">
      <FormField id="f-email" :label="t('email')" :error="err"><input id="f-email" v-model="email" type="email" class="input" :class="err && 'input-error'" /></FormField>
      <button class="btn-primary btn-lg w-full" type="submit" :disabled="loading">{{ loading ? '...' : t('forgot.btn') }}</button>
    </form>
    <p class="mt-5 text-center text-sm"><RouterLink to="/login" class="font-semibold text-blue-600 hover:underline">{{ t('login') }}</RouterLink></p>
  </div>
</template>