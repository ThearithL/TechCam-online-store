<script setup>
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { ChevronDown } from 'lucide-vue-next'
import Drawer from '@/components/common/Drawer.vue'
import Logo from '@/components/common/Logo.vue'
import LocaleSwitcher from '@/components/common/LocaleSwitcher.vue'
import { useCategoryStore } from '@/stores/categories'
import { useAuthStore } from '@/stores/auth'
import { useUi } from '@/composables/useUi'
import { useI18n } from '@/composables/useI18n'
const cs = useCategoryStore(), auth = useAuthStore(), ui = useUi(), route = useRoute(), { t, loc } = useI18n()
watch(() => route.fullPath, () => { ui.mobileNav.value = false })
const links = [{ to: '/', k: 'nav.home' }, { to: '/shop', k: 'nav.shop' }, { to: '/shop?discount=1', k: 'nav.deals' }, { to: '/shop?new=1&sort=newest', k: 'nav.new' }, { to: '/about', k: 'nav.about' }, { to: '/contact', k: 'nav.contact' }]
const cls = 'block rounded-lg px-3 py-3 text-sm font-medium hover:bg-slate-100'
</script>
<template>
  <Drawer v-model="ui.mobileNav.value" side="left" title="TechCam">
    <nav class="p-3" aria-label="Mobile">
      <RouterLink v-for="l in links.slice(0, 2)" :key="l.to" :to="l.to" :class="cls">{{ t(l.k) }}</RouterLink>
      <details class="group">
        <summary :class="[cls, 'flex cursor-pointer list-none items-center justify-between']">{{ t('nav.categories') }}<ChevronDown class="h-4 w-4 transition group-open:rotate-180" /></summary>
        <div class="ml-3 border-l border-slate-200 pl-2">
          <RouterLink v-for="c in cs.categories" :key="c.id" :to="`/shop?category=${c.id}`" :class="cls">{{ loc(c.name) }}</RouterLink>
          <RouterLink to="/categories" :class="[cls, 'text-blue-600']">{{ t('viewAll') }}</RouterLink>
        </div>
      </details>
      <RouterLink v-for="l in links.slice(2)" :key="l.to" :to="l.to" :class="cls">{{ t(l.k) }}</RouterLink>
      <hr class="my-2" />
      <RouterLink :to="auth.isLoggedIn ? '/account' : '/login'" :class="cls">{{ auth.isLoggedIn ? t('myProfile') : t('login') }}</RouterLink>
      <RouterLink to="/orders" :class="cls">{{ t('myOrders') }}</RouterLink>
      <RouterLink to="/wishlist" :class="cls">{{ t('wishlist') }}</RouterLink>
    </nav>
    <template #footer><LocaleSwitcher /></template>
  </Drawer>
</template>
