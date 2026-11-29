<script setup>
import { ref, watch } from 'vue'
import { useI18n } from '@/composables/useI18n'
const props = defineProps({ filters: Object, categories: Array, brands: Array })
const emit = defineEmits(['change', 'reset'])
const { t, loc } = useI18n()
const min = ref(props.filters.min || ''), max = ref(props.filters.max || '')
watch(() => [props.filters.min, props.filters.max], ([a, b]) => { min.value = a || ''; max.value = b || '' })
const applyPrice = () => emit('change', { min: Math.max(0, +min.value) || '', max: Math.max(0, +max.value) || '' })
const toggleBrand = (b) => { const s = new Set(props.filters.brands); s.has(b) ? s.delete(b) : s.add(b); emit('change', { brand: [...s] }) }
const h = 'mb-2 text-sm font-semibold'
</script>
<template>
  <div class="space-y-6 text-sm">
    <div class="flex items-center justify-between"><h2 class="text-base font-bold">{{ t('filters') }}</h2><button class="text-xs font-semibold text-blue-600 hover:underline" @click="emit('reset')">{{ t('clearAll') }}</button></div>
    <fieldset>
      <legend :class="h">{{ t('category') }}</legend>
      <div class="max-h-60 space-y-0.5 overflow-y-auto pr-1">
        <button :class="['block w-full rounded-lg px-2 py-2 text-left', !filters.category ? 'bg-blue-50 font-semibold text-blue-600' : 'hover:bg-slate-100']" @click="emit('change', { category: '' })">{{ t('all') }}</button>
        <button v-for="c in categories" :key="c.id" :class="['block w-full rounded-lg px-2 py-2 text-left', filters.category === c.id ? 'bg-blue-50 font-semibold text-blue-600' : 'hover:bg-slate-100']" @click="emit('change', { category: c.id })">{{ loc(c.name) }}</button>
      </div>
    </fieldset>
    <fieldset>
      <legend :class="h">{{ t('price') }} (USD)</legend>
      <div class="flex items-center gap-2">
        <input v-model="min" type="number" min="0" placeholder="Min" aria-label="Minimum price" class="input" @change="applyPrice" />
        <span class="text-slate-400">–</span>
        <input v-model="max" type="number" min="0" placeholder="Max" aria-label="Maximum price" class="input" @change="applyPrice" />
      </div>
    </fieldset>
    <fieldset>
      <legend :class="h">{{ t('brand') }}</legend>
      <div class="max-h-48 space-y-1 overflow-y-auto">
        <label v-for="b in brands" :key="b" class="flex min-h-[36px] cursor-pointer items-center gap-2"><input type="checkbox" class="h-4 w-4 rounded border-slate-300 text-blue-600" :checked="filters.brands.includes(b)" @change="toggleBrand(b)" />{{ b }}</label>
      </div>
    </fieldset>
    <fieldset>
      <legend :class="h">{{ t('rating') }}</legend>
      <label v-for="r in [0, 4.5, 4, 3]" :key="r" class="flex min-h-[36px] cursor-pointer items-center gap-2"><input type="radio" name="rating" class="h-4 w-4 text-blue-600" :checked="filters.rating === r" @change="emit('change', { rating: r || '' })" />{{ r ? `${r}★ & up` : t('all') }}</label>
    </fieldset>
    <fieldset>
      <legend :class="h">{{ t('availability') }}</legend>
      <label v-for="a in [['', 'all'], ['in', 'inStock'], ['out', 'outOfStock']]" :key="a[0]" class="flex min-h-[36px] cursor-pointer items-center gap-2"><input type="radio" name="avail" class="h-4 w-4 text-blue-600" :checked="filters.avail === a[0]" @change="emit('change', { avail: a[0] })" />{{ t(a[1]) }}</label>
    </fieldset>
    <label class="flex min-h-[36px] cursor-pointer items-center gap-2 font-medium"><input type="checkbox" class="h-4 w-4 rounded border-slate-300 text-blue-600" :checked="filters.discount" @change="emit('change', { discount: $event.target.checked ? '1' : '' })" />{{ t('onSale') }}</label>
  </div>
</template>
