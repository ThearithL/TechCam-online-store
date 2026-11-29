<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { X } from 'lucide-vue-next'
import { useI18n } from '@/composables/useI18n'
const { t } = useI18n()
const i = ref(0), show = ref(true)
let timer
onMounted(() => { timer = setInterval(() => { i.value = (i.value + 1) % 3 }, 5000) })
onBeforeUnmount(() => clearInterval(timer))
</script>
<template>
  <div v-if="show" class="bg-navy-900 text-white">
    <div class="container-x relative flex h-9 items-center justify-center text-xs sm:text-sm">
      <Transition name="fade" mode="out-in"><p :key="i" class="truncate px-8 text-center">{{ t('announce' + (i + 1)) }}</p></Transition>
      <button class="absolute right-2 rounded p-1.5 text-slate-300 hover:text-white" aria-label="Dismiss" @click="show = false"><X class="h-4 w-4" /></button>
    </div>
  </div>
</template>
