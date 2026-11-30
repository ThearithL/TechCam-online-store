<script setup>
import { ChevronDown } from 'lucide-vue-next'
import Dropdown from '@/components/common/Dropdown.vue'
import { useCategoryStore } from '@/stores/categories'
import { useI18n } from '@/composables/useI18n'
import { iconFor } from '@/utils/icons'
const cs = useCategoryStore(), { t, loc } = useI18n()
const before = [{ to: '/', k: 'nav.home' }, { to: '/shop', k: 'nav.shop' }]
const after = [{ to: '/shop?discount=1', k: 'nav.deals' }, { to: '/shop?sort=newest', k: 'nav.new' }, { to: '/about', k: 'nav.about' }, { to: '/contact', k: 'nav.contact' }]
const link = 'flex h-12 items-center border-b-2 border-transparent px-3 text-sm font-medium text-slate-700 transition hover:text-blue-600'
</script>
<template>
  <nav class="hidden border-b border-slate-200 bg-white lg:block" aria-label="Main">
    <div class="container-x flex items-center">
      <RouterLink v-for="l in before" :key="l.to" :to="l.to" :class="link" exact-active-class="!border-blue-600 !text-blue-600">{{ t(l.k) }}</RouterLink>
      <Dropdown hover panel-class="w-[640px] grid grid-cols-3 gap-1">
        <template #trigger="{ toggle }">
          <button :class="link" aria-haspopup="true" @click="toggle">{{ t('nav.categories') }}<ChevronDown class="ml-1 h-4 w-4" /></button>
        </template>
        <RouterLink v-for="c in cs.categories" :key="c.id" :to="`/shop?category=${c.id}`" class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-blue-50 hover:text-blue-600">
          <component :is="iconFor(c.slug, c.name?.en)" class="h-4 w-4 text-cyan-500" />{{ loc(c.name) }}
        </RouterLink>
      </Dropdown>
      <RouterLink v-for="l in after" :key="l.to" :to="l.to" :class="link" exact-active-class="!border-blue-600 !text-blue-600">{{ t(l.k) }}</RouterLink>
    </div>
  </nav>
</template>
