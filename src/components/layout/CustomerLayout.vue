<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AnnouncementBar from './AnnouncementBar.vue'
import MainHeader from './MainHeader.vue'
import NavigationBar from './NavigationBar.vue'
import MobileNavigation from './MobileNavigation.vue'
import MainFooter from './MainFooter.vue'
import { useI18n } from '@/composables/useI18n'
const { t } = useI18n()
const route = useRoute()
// sticky only on Home (/) and Shop (/shop, /shop?category=...)
const stickyNav = computed(() => route.path === '/' || route.path.startsWith('/shop'))
const skip = () => { const m = document.getElementById('main'); m?.focus(); m?.scrollIntoView() }
</script>
<template>
  <div class="flex min-h-screen flex-col">
    <button class="sr-only z-[300] rounded bg-white px-3 py-2 focus:not-sr-only focus:absolute focus:left-2 focus:top-2" @click="skip">{{ t('skip') }}</button>
    <AnnouncementBar />
    <div :class="['z-40 w-full bg-white shadow-sm', stickyNav ? 'sticky top-0' : 'relative']">
      <MainHeader /><NavigationBar />
    </div>
    <MobileNavigation />
    <main id="main" tabindex="-1" class="flex-1 outline-none"><slot /></main>
    <MainFooter />
  </div>
</template>