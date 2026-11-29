<script setup>
import { ref, watch } from 'vue'
const props = defineProps({ images: Array, alt: String })
const i = ref(0), origin = ref('50% 50%')
watch(() => props.images, () => { i.value = 0 })
const move = (e) => { const r = e.currentTarget.getBoundingClientRect(); origin.value = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%` }
</script>
<template>
  <div>
    <div class="group relative aspect-square overflow-hidden rounded-2xl border border-slate-200 bg-slate-50" @mousemove="move">
      <img :src="images[i]" :alt="alt" class="h-full w-full object-cover transition-transform duration-200 md:group-hover:scale-[1.8]" :style="{ transformOrigin: origin }" />
    </div>
    <div class="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
      <button v-for="(im, k) in images" :key="k" :aria-label="`Image ${k + 1}`" :aria-current="k === i" :class="['h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 sm:h-20 sm:w-20', k === i ? 'border-blue-600' : 'border-slate-200']" @click="i = k">
        <img :src="im" alt="" class="h-full w-full object-cover" loading="lazy" />
      </button>
    </div>
  </div>
</template>
