<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import FormField from '@/components/common/FormField.vue'
import { useAuthStore } from '@/stores/auth'
import { useToast } from '@/composables/useToast'
import { useI18n } from '@/composables/useI18n'
import { isEmail, isPhone } from '@/utils/validators'

// SIMULATED reset (not secure): the customer is verified by the email + phone number on the account, then sets a new password.
const auth = useAuthStore(), router = useRouter(), toast = useToast(), { t } = useI18n()
const step = ref(1)
const f = reactive({ email: '', phone: '', password: '', confirm: '' }), e = reactive({ email: '', phone: '', password: '', confirm: '', form: '' })
const clear = () => Object.keys(e).forEach((k) => (e[k] = ''))

function verify() {
  clear()
  if (!isEmail(f.email)) e.email = t('err.email')
  if (!isPhone(f.phone)) e.phone = t('err.phone')
  if (e.email || e.phone) return
  const r = auth.verifyReset(f.email, f.phone)
  if (!r.ok) { e.form = t(r.error); return }
  step.value = 2
}
function save() {
  clear()
  if (f.password.length < 6) e.password = t('err.password')
  if (f.confirm !== f.password) e.confirm = t('err.confirm')
  if (e.password || e.confirm) return
  const r = auth.resetPassword(f.email, f.phone, f.password)
  if (!r.ok) { e.form = t(r.error); step.value = 1; return }
  toast.push(t('forgot.done'))
  router.replace('/login')
}
</script>
<template>
  <div class="card p-6 sm:p-8">
    <h1 class="text-2xl font-bold">{{ t('forgot') }}</h1>
    <p class="mb-5 mt-1 text-sm text-slate-500">{{ step === 1 ? t('forgot.sub') : t('forgot.newSub') }}</p>
    <p v-if="e.form" class="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700" role="alert">{{ e.form }}</p>

    <form v-if="step === 1" class="mt-5 space-y-4" novalidate @submit.prevent="verify">
      <FormField id="f-email" :label="t('email')" :error="e.email"><input id="f-email" v-model="f.email" type="email" autocomplete="email" class="input" :class="e.email && 'input-error'" /></FormField>
      <FormField id="f-phone" :label="t('phone')" :error="e.phone"><input id="f-phone" v-model="f.phone" type="tel" placeholder="012 345 678" autocomplete="tel" class="input" :class="e.phone && 'input-error'" /></FormField>
      <button class="btn-primary btn-lg w-full" type="submit">{{ t('forgot.verify') }}</button>
    </form>

    <form v-else class="mt-5 space-y-4" novalidate @submit.prevent="save">
      <FormField id="f-pw" :label="t('newPassword')" :error="e.password"><input id="f-pw" v-model="f.password" type="password" autocomplete="new-password" class="input" :class="e.password && 'input-error'" /></FormField>
      <FormField id="f-cf" :label="t('confirmPassword')" :error="e.confirm"><input id="f-cf" v-model="f.confirm" type="password" autocomplete="new-password" class="input" :class="e.confirm && 'input-error'" /></FormField>
      <button class="btn-primary btn-lg w-full" type="submit">{{ t('forgot.save') }}</button>
    </form>

    <p class="mt-5 text-center text-sm"><RouterLink to="/login" class="font-semibold text-blue-600 hover:underline">{{ t('login') }}</RouterLink></p>
  </div>
</template>
