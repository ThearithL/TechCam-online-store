<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { SlidersHorizontal, X, SearchX, PackageOpen } from 'lucide-vue-next'
import ProductFilter from '@/components/product/ProductFilter.vue'
import ProductGrid from '@/components/product/ProductGrid.vue'
import SkeletonCard from '@/components/common/SkeletonCard.vue'
import Pagination from '@/components/common/Pagination.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import Drawer from '@/components/common/Drawer.vue'
import SelectInput from '@/components/common/SelectInput.vue'
import Breadcrumb from '@/components/common/Breadcrumb.vue'
import { useProductStore } from '@/stores/products'
import { useAuthStore } from '@/stores/auth'
import { useCategoryStore } from '@/stores/categories'
import { useBrandStore } from '@/stores/brands'
import { filterProducts } from '@/utils/productQuery'
import { useI18n } from '@/composables/useI18n'
const PER = 12
const route = useRoute(), router = useRouter(), ps = useProductStore(), cs = useCategoryStore(), bs = useBrandStore(), auth = useAuthStore(), { t, loc, money } = useI18n()
const loading = ref(true), drawer = ref(false)
onMounted(() => setTimeout(() => { loading.value = false }, 300))

const f = computed(() => {
  const q = route.query
  return { q: q.q || '', category: q.category || '', brands: [].concat(q.brand || []), min: +q.min || 0, max: +q.max || 0, avail: q.avail || '', discount: q.discount === '1', sort: q.sort || 'featured', page: Math.max(1, +q.page || 1) }
})
const catName = (id) => { const c = cs.byId(id); return c ? `${c.name.en} ${c.name.km}` : '' }
const results = computed(() => filterProducts(ps.products, f.value, { catName, brandName: bs.nameOf }))
const pages = computed(() => Math.max(1, Math.ceil(results.value.length / PER)))
const page = computed(() => Math.min(f.value.page, pages.value))
const shown = computed(() => results.value.slice((page.value - 1) * PER, page.value * PER))

function apply(patch, resetPage = true) {
  const q = { ...route.query, ...patch }
  if (resetPage && !('page' in patch)) delete q.page
  for (const k of Object.keys(q)) {
    const v = q[k]
    if (v === '' || v == null || v === false || (Array.isArray(v) && !v.length) || (k === 'page' && +v === 1) || (k === 'sort' && v === 'featured')) delete q[k]
  }
  router.push({ path: '/shop', query: q })
}
const reset = () => router.push('/shop')
const chips = computed(() => {
  const F = f.value, c = []
  if (F.q) c.push({ l: `"${F.q}"`, p: { q: '' } })
  if (F.category) c.push({ l: loc(cs.byId(F.category)?.name) || F.category, p: { category: '' } })
  F.brands.forEach((b) => c.push({ l: bs.nameOf(b) || b, p: { brand: F.brands.filter((x) => x !== b) } }))
  if (F.min || F.max) c.push({ l: `${money(F.min || 0)} – ${F.max ? money(F.max) : '∞'}`, p: { min: '', max: '' } })
  if (F.avail) c.push({ l: t(F.avail === 'in' ? 'inStock' : 'outOfStock'), p: { avail: '' } })
  if (F.discount) c.push({ l: t('onSale'), p: { discount: '' } })
  return c
})
const sortOptions = computed(() => [['featured', 'sort.featured'], ['newest', 'sort.newest'], ['price-asc', 'sort.priceAsc'], ['price-desc', 'sort.priceDesc'], ['best', 'sort.best']].map(([value, k]) => ({ value, label: t(k) })))
const title = computed(() => (f.value.category ? loc(cs.byId(f.value.category)?.name) : t('nav.shop')))
</script>
<template>
  <div class="container-x py-6">
    <Breadcrumb :items="[{ label: t('nav.home'), to: '/' }, { label: title }]" />
    <div class="flex gap-8">
      <aside class="hidden w-64 shrink-0 lg:block"><div class="card sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto p-4"><ProductFilter :filters="f" :categories="cs.categories" :brands="bs.brands" @change="apply" @reset="reset" /></div></aside>
      <div class="min-w-0 flex-1">
        <div class="mb-4 flex flex-wrap items-center gap-3">
          <div class="mr-auto"><h1 class="text-2xl font-bold">{{ title }}</h1><p class="text-sm text-slate-500" aria-live="polite">{{ results.length }} {{ t('products') }}</p></div>
          <button class="btn-secondary lg:hidden" @click="drawer = true"><SlidersHorizontal class="h-4 w-4" />{{ t('filters') }}</button>
          <div class="w-52"><SelectInput :model-value="f.sort" :options="sortOptions" :label="t('sortBy')" @update:model-value="apply({ sort: $event })" /></div>
        </div>
        <div v-if="chips.length" class="mb-4 flex flex-wrap gap-2">
          <button v-for="c in chips" :key="c.l" class="inline-flex min-h-[32px] items-center gap-1 rounded-full bg-blue-50 px-3 text-xs font-semibold text-blue-700 hover:bg-blue-100" @click="apply(c.p)">{{ c.l }}<X class="h-3 w-3" /></button>
        </div>
        <div v-if="loading" class="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4"><SkeletonCard v-for="i in 8" :key="i" /></div>
        <EmptyState v-else-if="!ps.products.length" :icon="PackageOpen" :title="t('shop.empty')" :text="t('shop.empty.sub')"><RouterLink v-if="auth.isAdmin" to="/admin/products" class="btn-primary">{{ t('shop.addFirst') }}</RouterLink></EmptyState>
        <EmptyState v-else-if="!results.length" :icon="SearchX" :title="t('noResults')" :text="t('noResults.sub')"><button class="btn-primary" @click="reset">{{ t('clearAll') }}</button></EmptyState>
        <template v-else>
          <ProductGrid :products="shown" />
          <div class="mt-8"><Pagination :page="page" :pages="pages" @change="apply({ page: $event }, false)" /></div>
        </template>
      </div>
    </div>
    <Drawer v-model="drawer" :title="t('filters')">
      <div class="p-4"><ProductFilter :filters="f" :categories="cs.categories" :brands="bs.brands" @change="apply" @reset="reset" /></div>
      <template #footer><button class="btn-primary w-full" @click="drawer = false">{{ t('showResults', { n: results.length }) }}</button></template>
    </Drawer>
  </div>
</template>
