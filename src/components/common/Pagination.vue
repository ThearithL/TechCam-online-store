<script setup>
import { computed } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
const props = defineProps({ page: Number, pages: Number })
const emit = defineEmits(['change'])
const list = computed(() => {
  const out = []
  for (let i = 1; i <= props.pages; i++) if (i === 1 || i === props.pages || Math.abs(i - props.page) <= 1) out.push(i); else if (out[out.length - 1] !== '…') out.push('…')
  return out
})
</script>
<template>
  <nav v-if="pages > 1" class="flex items-center justify-center gap-1" aria-label="Pagination">
    <button class="icon-btn" :disabled="page <= 1" aria-label="Previous page" @click="emit('change', page - 1)"><ChevronLeft class="h-5 w-5" /></button>
    <template v-for="(p, i) in list" :key="i">
      <span v-if="p === '…'" class="px-1 text-slate-400">…</span>
      <button v-else :aria-current="p === page ? 'page' : undefined" :class="['h-11 min-w-[44px] rounded-lg px-3 text-sm font-semibold transition', p === page ? 'bg-blue-600 text-white' : 'text-slate-700 hover:bg-slate-100']" @click="emit('change', p)">{{ p }}</button>
    </template>
    <button class="icon-btn" :disabled="page >= pages" aria-label="Next page" @click="emit('change', page + 1)"><ChevronRight class="h-5 w-5" /></button>
  </nav>
</template>
