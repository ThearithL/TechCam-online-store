<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Menu } from 'lucide-vue-next'
import Logo from '@/components/common/Logo.vue'
import Drawer from '@/components/common/Drawer.vue'
import AdminNav from '@/components/admin/AdminNav.vue'
import { useAdminGuard } from '@/composables/useAdminGuard'
const auth = useAdminGuard(), route = useRoute(), open = ref(false)
watch(() => route.fullPath, () => { open.value = false })
</script>
<template>
  <!-- Nothing below renders unless the admin is signed in (router guard + App.vue are the other layers). -->
  <div v-if="auth.isAdmin" class="min-h-screen bg-slate-50 lg:flex">
    <aside class="hidden w-60 shrink-0 bg-navy-900 lg:sticky lg:top-0 lg:block lg:h-screen">
      <div class="flex h-16 items-center gap-2 px-4"><Logo light /><span class="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-slate-300">Admin</span></div>
      <AdminNav />
    </aside>
    <Drawer v-model="open" side="left" dark title="TechCam Admin"><AdminNav /></Drawer>
    <div class="min-w-0 flex-1">
      <header class="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-200 bg-white px-4 lg:px-6">
        <button class="icon-btn lg:hidden" aria-label="Open menu" @click="open = true"><Menu class="h-6 w-6" /></button>
        <h1 class="text-lg font-bold">{{ route.meta.title }}</h1>
        <span class="ml-auto hidden text-sm text-slate-500 sm:block">{{ auth.admin?.name }}</span>
        <RouterLink to="/" class="btn-ghost btn-sm">View store</RouterLink>
      </header>
      <main class="p-4 lg:p-6"><slot /></main>
    </div>
  </div>
</template>
