<script setup>
import { computed, watch } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import CustomerLayout from '@/components/layout/CustomerLayout.vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import AuthLayout from '@/components/layout/AuthLayout.vue'
import ToastContainer from '@/components/common/ToastContainer.vue'

const route = useRoute(), router = useRouter(), auth = useAuthStore()
const layouts = { customer: CustomerLayout, admin: AdminLayout, auth: AuthLayout }
const layout = computed(() => layouts[route.meta.layout || 'customer'])

// Second layer behind the router guard: the guard only runs when the URL changes, so these
// also cover a session that ends while the page is open (logout, another tab, expiry).

// A non-admin on any /admin page except the admin login: render nothing and redirect.
const adminBlocked = computed(() => {
  const inAdmin = route.path === '/admin' || route.path.startsWith('/admin/')
  return inAdmin && route.path !== '/admin/login' && !auth.isAdmin
})
watch(
  adminBlocked,
  (b) => { if (b) router.replace({ path: '/admin/login', query: { redirect: route.fullPath } }) },
  { immediate: true }
)

// A signed-out visitor on a customer page that needs login (account, orders, checkout...).
const customerBlocked = computed(() => !!route.meta.auth && !auth.isLoggedIn)
watch(
  customerBlocked,
  (b) => { if (b) router.replace({ path: '/login', query: { redirect: route.fullPath } }) }
)

const blocked = computed(() => adminBlocked.value || customerBlocked.value)
</script>

<template>
  <component :is="layout" v-if="!blocked">
    <RouterView :key="route.path" />
  </component>
  <ToastContainer />
</template>
