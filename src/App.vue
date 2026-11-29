<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import CustomerLayout from '@/components/layout/CustomerLayout.vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import AuthLayout from '@/components/layout/AuthLayout.vue'
import ToastContainer from '@/components/common/ToastContainer.vue'

const route = useRoute()
const layouts = { customer: CustomerLayout, admin: AdminLayout, auth: AuthLayout }
const layout = computed(() => layouts[route.meta.layout || 'customer'])
</script>

<template>
  <component :is="layout">
    <RouterView :key="route.path" />
  </component>
  <ToastContainer />
</template>
