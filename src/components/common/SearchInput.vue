<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { Search } from 'lucide-vue-next'
import { useProductStore } from '@/stores/products'
import { useCategoryStore } from '@/stores/categories'
import { useBrandStore } from '@/stores/brands'
import SafeImage from '@/components/common/SafeImage.vue'
import { unitPrice } from '@/utils/pricing'
import { filterProducts } from '@/utils/productQuery'
import { useI18n } from '@/composables/useI18n'
const { t, money } = useI18n()
const router = useRouter(), ps = useProductStore(), cs = useCategoryStore(), bs = useBrandStore()
const q = ref(''), focused = ref(false)
const catName = (id) => { const c = cs.byId(id); return c ? `${c.name.en} ${c.name.km}` : '' }
const sugg = computed(() => (q.value.trim() ? filterProducts(ps.products, { q: q.value, brands: [], sort: 'featured' }, { catName, brandName: bs.nameOf }).slice(0, 5) : []))
function go() { const v = q.value.trim(); router.push({ path: '/shop', query: v ? { q: v } : {} }); focused.value = false }
const out = (e) => { if (!e.currentTarget.contains(e.relatedTarget)) focused.value = false }
</script>
<template>
  <div class="relative w-full" @focusout="out">
    <form role="search" @submit.prevent="go">
      <Search class="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
      <input v-model="q" type="search" :placeholder="t('search.ph')" :aria-label="t('search.ph')" class="input pl-10" @focus="focused = true" />
    </form>
    <div v-if="focused && q.trim()" class="absolute left-0 right-0 top-full z-50 mt-1 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-overlay">
      <RouterLink v-for="p in sugg" :key="p.id" :to="`/product/${p.id}`" class="flex items-center gap-3 px-3 py-2 hover:bg-slate-50" @click="focused = false; q = ''">
        <SafeImage :src="p.images[0]" :alt="p.name" class="h-10 w-10 rounded-md bg-slate-50 object-contain" />
        <span class="min-w-0 flex-1 truncate text-sm">{{ p.name }}</span>
        <span class="text-sm font-semibold">{{ money(unitPrice(p)) }}</span>
      </RouterLink>
      <p v-if="!sugg.length" class="px-3 py-3 text-sm text-slate-500">{{ t('noResults') }}</p>
      <button v-else class="w-full border-t border-slate-100 px-3 py-2.5 text-left text-sm font-semibold text-blue-600 hover:bg-slate-50" @click="go">{{ t('seeAll') }}</button>
    </div>
  </div>
</template>
