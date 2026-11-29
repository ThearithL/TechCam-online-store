<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import FormField from '@/components/common/FormField.vue'
import { useAuthStore } from '@/stores/auth'
import { useToast } from '@/composables/useToast'
import { useI18n } from '@/composables/useI18n'
import { isEmail, isPhone, req } from '@/utils/validators'
const auth = useAuthStore(), router = useRouter(), toast = useToast(), { t } = useI18n()
const f = reactive({ name: '', email: '', phone: '', password: '', confirm: '' }), e = reactive({})
function submit() {
  const x = {}
  if (!req(f.name)) x.name = t('err.required')
  if (!isEmail(f.email)) x.email = t('err.email')
  if (!isPhone(f.phone)) x.phone = t('err.phone')
  if (f.password.length < 6) x.password = t('err.password')
  if (f.confirm !== f.password) x.confirm = t('err.confirm')
  Object.keys(e).forEach((k) => delete e[k]); Object.assign(e, x)
  if (Object.keys(x).length) return
  const r = auth.register(f)
  if (!r.ok) { e.email = t(r.error); return }
  toast.push(t('toast.welcome')); router.replace('/account')
}
</script>
<template>
  <div class="card p-6 sm:p-8">
    <h1 class="text-2xl font-bold">{{ t('register') }}</h1>
    <form class="mt-5 space-y-4" novalidate @submit.prevent="submit">
      <FormField id="r-name" :label="t('fullName')" :error="e.name"><input id="r-name" v-model="f.name" autocomplete="name" class="input" :class="e.name && 'input-error'" /></FormField>
      <FormField id="r-email" :label="t('email')" :error="e.email"><input id="r-email" v-model="f.email" type="email" autocomplete="email" class="input" :class="e.email && 'input-error'" /></FormField>
      <FormField id="r-phone" :label="t('phone')" :error="e.phone"><input id="r-phone" v-model="f.phone" type="tel" placeholder="012 345 678" autocomplete="tel" class="input" :class="e.phone && 'input-error'" /></FormField>
      <FormField id="r-pw" :label="t('password')" :error="e.password"><input id="r-pw" v-model="f.password" type="password" autocomplete="new-password" class="input" :class="e.password && 'input-error'" /></FormField>
      <FormField id="r-cf" :label="t('confirmPassword')" :error="e.confirm"><input id="r-cf" v-model="f.confirm" type="password" autocomplete="new-password" class="input" :class="e.confirm && 'input-error'" /></FormField>
      <button class="btn-primary btn-lg w-full" type="submit">{{ t('register') }}</button>
    </form>
    <p class="mt-5 text-center text-sm text-slate-600">{{ t('haveAccount') }} <RouterLink to="/login" class="font-semibold text-blue-600 hover:underline">{{ t('login') }}</RouterLink></p>
  </div>
</template>
