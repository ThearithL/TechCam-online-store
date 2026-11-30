<script setup>
import { ref, watch } from 'vue'
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router'
import {
  LayoutDashboard, Package, Tags, Image, FolderTree, ShoppingCart,
  Boxes, Settings, LogOut, Menu, X, Store
} from 'lucide-vue-next'
import { useAdminGuard } from '@/composables/useAdminGuard'

const auth = useAdminGuard()
const route = useRoute(), router = useRouter()
const open = ref(false)

const links = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { to: '/admin/products', label: 'Products', icon: Package },
  { to: '/admin/brands', label: 'Brands', icon: Tags },
  { to: '/admin/banners', label: 'Banners', icon: Image },
  { to: '/admin/categories', label: 'Categories', icon: FolderTree },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { to: '/admin/inventory', label: 'Inventory', icon: Boxes },
  { to: '/admin/settings', label: 'Settings', icon: Settings }
]

const active = (l) => (l.exact ? route.path === l.to : route.path.startsWith(l.to))

// Close the mobile menu after navigating
watch(() => route.path, () => { open.value = false })

function logout() {
  auth.adminLogout() // admin session only; the customer session is not touched
  router.replace('/admin/login')
}
</script>

<template>
  <!-- Content is rendered only for admins (second layer behind the router guard) -->
  <div v-if="auth.isAdmin" class="min-h-screen bg-slate-50">
    <!-- Mobile top bar -->
    <header class="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
      <button class="icon-btn" aria-label="Open menu" @click="open = true"><Menu class="h-5 w-5" /></button>
      <span class="font-bold">TechCam Admin</span>
      <span class="w-9"></span>
    </header>

    <!-- Overlay (mobile) -->
    <div v-if="open" class="fixed inset-0 z-40 bg-black/40 lg:hidden" @click="open = false"></div>

    <!-- Sidebar -->
    <aside
      class="fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform lg:translate-x-0"
      :class="open ? 'translate-x-0' : '-translate-x-full'"
    >
      <div class="flex items-center justify-between px-5 py-4">
        <RouterLink to="/admin" class="text-lg font-bold text-blue-600">TechCam Admin</RouterLink>
        <button class="icon-btn lg:hidden" aria-label="Close menu" @click="open = false"><X class="h-5 w-5" /></button>
      </div>

      <nav class="flex-1 space-y-1 overflow-y-auto px-3 py-2" aria-label="Admin">
        <RouterLink
          v-for="l in links" :key="l.to" :to="l.to"
          class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition"
          :class="active(l) ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-100'"
          :aria-current="active(l) ? 'page' : undefined"
        >
          <component :is="l.icon" class="h-5 w-5 shrink-0" /> {{ l.label }}
        </RouterLink>
      </nav>

      <div class="space-y-1 border-t border-slate-200 p-3">
        <RouterLink to="/" class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
          <Store class="h-5 w-5" /> View store
        </RouterLink>
        <button
          type="button"
          class="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
          @click="logout"
        >
          <LogOut class="h-5 w-5" /> Logout
        </button>
      </div>
    </aside>

    <!-- Main content -->
    <main class="lg:pl-64">
      <div class="p-4 sm:p-6">
        <RouterView />
      </div>
    </main>
  </div>
</template>