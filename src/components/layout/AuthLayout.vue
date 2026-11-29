<script setup>
import { Check } from 'lucide-vue-next'
import Logo from '@/components/common/Logo.vue'
import { useI18n } from '@/composables/useI18n'
const { t } = useI18n()
const img = '/products/laptop.jpg' // file at public/products/laptop.jpg
</script>
<template>
  <div class="grid min-h-screen lg:grid-cols-2">
    <aside class="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-navy-900 via-blue-900 to-blue-600 p-10 text-white lg:flex">
      <RouterLink to="/"><Logo light /></RouterLink>
      <div>
        <img :src="img" alt="" class="mx-auto mb-8 w-64 rounded-2xl opacity-95" />
        <h2 class="text-3xl font-bold">{{ t('tagline') }}</h2>
        <ul class="mt-5 space-y-2 text-sm text-blue-100">
          <li v-for="k in ['auth.b1', 'auth.b2', 'auth.b3']" :key="k" class="flex items-center gap-2"><Check class="h-4 w-4 text-cyan-300" />{{ t(k) }}</li>
        </ul>
      </div>
      <p class="text-xs text-blue-200">© 2026 TechCam</p>
    </aside>
    <main class="flex items-center justify-center p-4 sm:p-8">
      <div class="w-full max-w-md">
        <RouterLink to="/" class="mb-6 inline-block lg:hidden"><Logo /></RouterLink>
        <slot />
      </div>
    </main>
  </div>
</template>