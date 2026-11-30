<script setup>
import { reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import FormField from '@/components/common/FormField.vue'
import { useAuthStore } from '@/stores/auth'
import { isEmail } from '@/utils/validators'

const auth = useAuthStore(), route = useRoute(), router = useRouter()
const f = reactive({ email: '', password: '' })
const e = reactive({ msg: '', email: '', password: '' })

// Return to the admin page the user wanted (only /admin/* is allowed)
function goNext() {
  const r = route.query.redirect
  const ok = typeof r === 'string' && r.startsWith('/admin') && r !== '/admin/login'
  router.replace(ok ? r : '/admin')
}

function submit() {
  e.msg = e.email = e.password = ''
  if (!isEmail(f.email)) e.email = 'Enter a valid email'
  if (!f.password) e.password = 'Required'
  if (e.email || e.password) return
  if (auth.adminLogin(f.email, f.password).ok) goNext()
  else e.msg = 'Invalid admin credentials.'
}
</script>

<template>
  <div class="card p-6 sm:p-8">
    <h1 class="text-2xl font-bold">Admin login</h1>
    <form class="mt-4 space-y-4" novalidate @submit.prevent="submit">
      <p v-if="e.msg" class="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700" role="alert">{{ e.msg }}</p>

      <FormField id="ad-e" label="Email" :error="e.email">
        <input id="ad-e" v-model="f.email" type="email" class="input" :class="e.email && 'input-error'" autocomplete="username" />
      </FormField>

      <FormField id="ad-p" label="Password" :error="e.password">
        <input id="ad-p" v-model="f.password" type="password" class="input" :class="e.password && 'input-error'" autocomplete="current-password" />
      </FormField>

      <button class="btn-primary btn-lg w-full" type="submit">Sign in</button>
    </form>
  </div>
</template>