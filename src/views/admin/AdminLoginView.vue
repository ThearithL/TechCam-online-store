<script setup>
import { reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import FormField from '@/components/common/FormField.vue'
import { useAuthStore } from '@/stores/auth'
const auth = useAuthStore(), router = useRouter(), f = reactive({ email: '', password: '' }), e = reactive({ msg: '' })
onMounted(() => { if (auth.isAdmin) router.replace('/admin') })
function submit() { if (auth.adminLogin(f.email, f.password).ok) router.replace('/admin'); else e.msg = 'Invalid admin credentials.' }
</script>
<template>
  <div class="card p-6 sm:p-8">
    <h1 class="text-2xl font-bold">Admin login</h1>
    <form class="space-y-4" novalidate @submit.prevent="submit">
      <p v-if="e.msg" class="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700" role="alert">{{ e.msg }}</p>
      <FormField id="ad-e" label="Email"><input id="ad-e" v-model="f.email" type="email" class="input" autocomplete="username" /></FormField>
      <FormField id="ad-p" label="Password"><input id="ad-p" v-model="f.password" type="password" class="input" autocomplete="current-password" /></FormField>
      <button class="btn-primary btn-lg w-full" type="submit">Sign in</button>
    </form>
  </div>
</template>
