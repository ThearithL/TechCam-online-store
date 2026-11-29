<script setup>
import { reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import FormField from '@/components/common/FormField.vue'
import { useAuthStore } from '@/stores/auth'
import { isEmail } from '@/utils/validators'
const auth = useAuthStore(), router = useRouter(), f = reactive({ name: '', email: '', password: '', confirm: '' }), e = reactive({ msg: '', name: '', email: '', password: '', confirm: '' })
// With no admin yet (fresh browser / cleared data) this page creates the first admin instead of logging in.
const setup = computed(() => !auth.adminExists)
onMounted(() => { if (auth.isAdmin) router.replace('/admin') })
function submit() {
  e.msg = e.name = e.email = e.password = e.confirm = ''
  if (setup.value) {
    if (!f.name.trim()) e.name = 'Required'
    if (!isEmail(f.email)) e.email = 'Enter a valid email'
    if (f.password.length < 6) e.password = 'At least 6 characters'
    if (f.confirm !== f.password) e.confirm = 'Passwords do not match'
    if (e.name || e.email || e.password || e.confirm) return
    const r = auth.createFirstAdmin(f)
    if (!r.ok) { e.msg = r.message || 'Could not create the admin account.'; return }
    router.replace('/admin')
  } else if (auth.adminLogin(f.email, f.password).ok) router.replace('/admin')
  else e.msg = 'Invalid admin credentials.'
}
</script>
<template>
  <div class="card p-6 sm:p-8">
    <h1 class="text-2xl font-bold">{{ setup ? 'Create admin account' : 'Admin login' }}</h1>
    <p v-if="setup" class="mb-4 mt-1 text-sm text-slate-500">No admin exists in this browser yet. Create the first one to start managing the store. (Stored in this browser only, not secure.)</p>
    <form class="mt-4 space-y-4" novalidate @submit.prevent="submit">
      <p v-if="e.msg" class="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700" role="alert">{{ e.msg }}</p>
      <FormField v-if="setup" id="ad-n" label="Name" :error="e.name"><input id="ad-n" v-model="f.name" class="input" :class="e.name && 'input-error'" autocomplete="name" /></FormField>
      <FormField id="ad-e" label="Email" :error="e.email"><input id="ad-e" v-model="f.email" type="email" class="input" :class="e.email && 'input-error'" autocomplete="username" /></FormField>
      <FormField id="ad-p" label="Password" :error="e.password"><input id="ad-p" v-model="f.password" type="password" class="input" :class="e.password && 'input-error'" :autocomplete="setup ? 'new-password' : 'current-password'" /></FormField>
      <FormField v-if="setup" id="ad-c" label="Confirm password" :error="e.confirm"><input id="ad-c" v-model="f.confirm" type="password" class="input" :class="e.confirm && 'input-error'" autocomplete="new-password" /></FormField>
      <button class="btn-primary btn-lg w-full" type="submit">{{ setup ? 'Create admin & continue' : 'Sign in' }}</button>
    </form>
  </div>
</template>
