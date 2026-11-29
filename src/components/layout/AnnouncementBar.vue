<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { X } from 'lucide-vue-next'
import { useSettingsStore } from '@/stores/settings'
// Messages are managed in Admin → Settings. With no messages the bar is not rendered.
const st = useSettingsStore()
const list = computed(() => st.settings.announcements)
const i = ref(0), show = ref(true)
let timer
watch(list, () => { i.value = 0 })
onMounted(() => { timer = setInterval(() => { if (list.value.length > 1) i.value = (i.value + 1) % list.value.length }, 5000) })
onBeforeUnmount(() => clearInterval(timer))
</script>
<template>
  <div v-if="show && list.length" class="bg-navy-900 text-white">
    <div class="container-x relative flex h-9 items-center justify-center text-xs sm:text-sm">
      <Transition name="fade" mode="out-in"><p :key="i" class="truncate px-8 text-center">{{ list[i % list.length] }}</p></Transition>
      <button class="absolute right-2 rounded p-1.5 text-slate-300 hover:text-white" aria-label="Dismiss" @click="show = false"><X class="h-4 w-4" /></button>
    </div>
  </div>
</template>
