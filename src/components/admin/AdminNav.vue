<script setup>
import { LayoutDashboard, Package, Tags, BadgeCheck, Images, ShoppingBag, Boxes, Settings, LogOut } from 'lucide-vue-next'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
const auth = useAuthStore(), router = useRouter()
const nav = [['/admin', 'Dashboard', LayoutDashboard], ['/admin/products', 'Products', Package], ['/admin/categories', 'Categories', Tags], ['/admin/brands', 'Brands', BadgeCheck], ['/admin/banners', 'Banners', Images], ['/admin/orders', 'Orders', ShoppingBag], ['/admin/inventory', 'Inventory', Boxes], ['/admin/settings', 'Settings', Settings]]
const logout = () => { auth.adminLogout(); router.push('/admin/login') }
</script>
<template>
  <nav class="flex flex-col gap-1 p-3" aria-label="Admin">
    <RouterLink v-for="n in nav" :key="n[0]" :to="n[0]" class="flex min-h-[44px] items-center gap-3 rounded-lg px-3 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white" exact-active-class="!bg-blue-600 !text-white">
      <component :is="n[2]" class="h-5 w-5" />{{ n[1] }}
    </RouterLink>
    <button class="mt-2 flex min-h-[44px] items-center gap-3 rounded-lg px-3 text-sm font-medium text-slate-300 hover:bg-white/10 hover:text-white" @click="logout"><LogOut class="h-5 w-5" />Logout</button>
  </nav>
</template>
