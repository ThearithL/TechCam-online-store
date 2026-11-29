<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import FormField from '@/components/common/FormField.vue'
import { supabase } from '@/lib/supabase'

const router = useRouter()
const password = ref(''), confirm = ref(''), err = ref(''), ready = ref(false), loading = ref(false), done = ref(false)
let sub

onMounted(async () => {
  // The link in the email signs the user in temporarily (recovery session)
  const { data } = supabase.auth.onAuthStateChange((event) => {
    if (event === 'PASSWORD_RECOVERY') ready.value = true
  })
  sub = data.subscription
  const { data: s } = await supabase.auth.getSession()
  if (s.session) ready.value = true
})
onBeforeUnmount(() => sub?.unsubscribe())

async function submit() {
  err.value = ''
  if (password.value.length < 8) { err.value = 'Password must be at least 8 characters'; return }
  if (password.value !== confirm.value) { err.value = 'Passwords do not match'; return }
  loading.value = true
  const { error } = await supabase.auth.updateUser({ password: password.value })
  loading.value = false
  if (error) { err.value = error.message; return }
  done.value = true
  await supabase.auth.signOut()
  setTimeout(() => router.push('/login'), 1500)
}
</script>
<template>
  <div class="card p-6 sm:p-8">
    <h1 class="text-2xl font-bold">Set new password</h1>
    <p v-if="done" class="mt-5 rounded-lg bg-green-50 px-3 py-3 text-sm font-medium text-green-700" role="status">Password updated. Redirecting to login...</p>
    <p v-else-if="!ready" class="mt-5 text-sm text-slate-500">
      Invalid or expired link. <RouterLink to="/forgot-password" class="font-semibold text-blue-600 hover:underline">Request a new one</RouterLink>
    </p>
    <form v-else class="mt-5 space-y-4" novalidate @submit.prevent="submit">
      <FormField id="r-pass" label="New password"><input id="r-pass" v-model="password" type="password" class="input" autocomplete="new-password" /></FormField>
      <FormField id="r-conf" label="Confirm password" :error="err"><input id="r-conf" v-model="confirm" type="password" class="input" :class="err && 'input-error'" autocomplete="new-password" /></FormField>
      <button class="btn-primary btn-lg w-full" type="submit" :disabled="loading">{{ loading ? '...' : 'Update password' }}</button>
    </form>
  </div>
</template>
