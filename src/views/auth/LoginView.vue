<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Eye, EyeOff } from 'lucide-vue-next'
import FormField from '@/components/common/FormField.vue'
import { useAuthStore } from '@/stores/auth'
import { useToast } from '@/composables/useToast'
import { useI18n } from '@/composables/useI18n'
import { isEmail, req } from '@/utils/validators'
const auth = useAuthStore(), router = useRouter(), route = useRoute(), toast = useToast(), { t } = useI18n()
const f = reactive({ email: '', password: '', remember: false }), e = reactive({ email: '', password: '', form: '' }), show = ref(false)
function submit() {
  e.email = isEmail(f.email) ? '' : t('err.email'); e.password = req(f.password) ? '' : t('err.required'); e.form = ''
  if (e.email || e.password) return
  const r = auth.login(f.email, f.password, f.remember)
  if (!r.ok) { e.form = t(r.error); return }
  toast.push(t('toast.welcome'))
  const to = String(route.query.redirect || '/account')
  router.replace(to.startsWith('/') && !to.startsWith('//') ? to : '/account')
}
</script>
<template>
  <div class="card p-6 sm:p-8">
    <h1 class="text-2xl font-bold">{{ t('login') }}</h1>
    <p class="mb-5 mt-1 text-sm text-slate-500">{{ t('login.sub') }}</p>
    <form class="mt-5 space-y-4" novalidate @submit.prevent="submit">
      <p v-if="e.form" class="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700" role="alert">{{ e.form }}</p>
      <FormField id="l-email" :label="t('email')" :error="e.email"><input id="l-email" v-model="f.email" type="email" autocomplete="email" class="input" :class="e.email && 'input-error'" :aria-invalid="!!e.email" /></FormField>
      <FormField id="l-pw" :label="t('password')" :error="e.password">
        <div class="relative"><input id="l-pw" v-model="f.password" :type="show ? 'text' : 'password'" autocomplete="current-password" class="input pr-11" :class="e.password && 'input-error'" :aria-invalid="!!e.password" /><button type="button" class="absolute right-0 top-0 flex h-11 w-11 items-center justify-center text-slate-500" :aria-label="show ? 'Hide password' : 'Show password'" @click="show = !show"><component :is="show ? EyeOff : Eye" class="h-5 w-5" /></button></div>
      </FormField>
      <div class="flex items-center justify-between text-sm"><label class="flex min-h-[44px] items-center gap-2"><input v-model="f.remember" type="checkbox" class="h-4 w-4 rounded border-slate-300 text-blue-600" />{{ t('remember') }}</label><RouterLink to="/forgot-password" class="font-semibold text-blue-600 hover:underline">{{ t('forgot') }}</RouterLink></div>
      <button class="btn-primary btn-lg w-full" type="submit">{{ t('login') }}</button>
    </form>
    <p class="mt-5 text-center text-sm text-slate-600">{{ t('noAccount') }} <RouterLink to="/register" class="font-semibold text-blue-600 hover:underline">{{ t('register') }}</RouterLink></p>
  </div>
</template>
