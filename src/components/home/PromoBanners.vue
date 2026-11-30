<script setup>
import { computed } from 'vue'
import SafeImage from '@/components/common/SafeImage.vue'
import SmartLink from '@/components/common/SmartLink.vue'
import { useBannerStore } from '@/stores/banners'
import { useI18n } from '@/composables/useI18n'
import { THEME_CLASS } from '@/utils/banner'
const { t } = useI18n(), bs = useBannerStore()
// Row pattern 2+1, then 3 - the last banner always fills its row.
const span = (i, n) => (i === n - 1 && i % 3 === 0 ? 'md:col-span-3' : ['md:col-span-2', '', 'md:col-span-3'][i % 3])
const items = computed(() => bs.activePromo)
</script>
<template>
  <div v-if="items.length" class="grid gap-4 md:grid-cols-3">
    <SmartLink v-for="(x, i) in items" :key="x.id" :to="x.link" :class="['group flex items-center justify-between gap-4 overflow-hidden rounded-2xl bg-gradient-to-br p-6 text-white', THEME_CLASS[x.theme], span(i, items.length)]">
      <div><h3 class="text-xl font-bold md:text-2xl">{{ x.title }}</h3><p v-if="x.subtitle" class="mt-1 text-sm text-blue-100">{{ x.subtitle }}</p><span v-if="x.link" class="btn mt-4 bg-white text-blue-700 group-hover:bg-blue-50">{{ x.buttonText || t('shopNow') }}</span></div>
      <SafeImage v-if="x.image" :src="x.image" :alt="x.title" loading="lazy" class="bg-white h-28 w-28 shrink-0 rounded-2xl object-contain md:h-36 md:w-36" />
    </SmartLink>
  </div>
</template>
