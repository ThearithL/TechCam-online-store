<script setup>
import { ref, computed } from 'vue'
import { Upload, X, Star, RefreshCw } from 'lucide-vue-next'
import SafeImage from '@/components/common/SafeImage.vue'
import { fileToDataUrl, PRESETS } from '@/utils/imageUpload'

// Select -> preview -> save with the parent form. Images are resized, compressed and kept as Base64 data URLs.
// Single mode: v-model is a string ('' when empty). Multiple mode: v-model is an array of strings.
const props = defineProps({
  modelValue: { type: [String, Array], default: '' },
  multiple: Boolean, max: { type: Number, default: 6 },
  preset: { type: String, default: 'product' }, label: String, hint: String, rounded: { type: String, default: 'rounded-lg' }
})
const emit = defineEmits(['update:modelValue'])
const busy = ref(false), error = ref(''), uid = `up-${Math.random().toString(36).slice(2, 8)}`
const list = computed(() => (props.multiple ? props.modelValue : props.modelValue ? [props.modelValue] : []))
const set = (arr) => emit('update:modelValue', props.multiple ? arr : arr[0] || '')

async function onFiles(e, replaceIndex = -1) {
  error.value = ''
  const files = [...e.target.files]; e.target.value = ''
  if (!files.length) return
  const next = [...list.value]
  const room = replaceIndex >= 0 ? 1 : props.multiple ? props.max - next.length : 1
  if (files.length > room && props.multiple && replaceIndex < 0) error.value = `Up to ${props.max} images.`
  busy.value = true
  for (const f of files.slice(0, Math.max(1, room))) {
    try {
      const url = await fileToDataUrl(f, PRESETS[props.preset])
      if (replaceIndex >= 0) next[replaceIndex] = url
      else if (props.multiple) next.push(url)
      else next[0] = url
    } catch (err) { error.value = `${f.name}: ${err.message}` }
  }
  busy.value = false
  set(next)
}
const remove = (i) => { error.value = ''; set(list.value.filter((_, k) => k !== i)) }
const makeMain = (i) => { const a = [...list.value]; a.unshift(...a.splice(i, 1)); set(a) }
</script>
<template>
  <div>
    <p v-if="label" class="mb-1.5 text-sm font-medium text-slate-700">{{ label }} <span v-if="multiple" class="font-normal text-slate-400">({{ list.length }}/{{ max }})</span></p>
    <div class="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
      <div v-for="(im, i) in list" :key="i" :class="['group relative aspect-square overflow-hidden border border-slate-200 bg-slate-50', rounded]">
        <SafeImage :src="im" :alt="`${label || 'Image'} ${i + 1} preview`" class="h-full w-full object-cover" />
        <span v-if="multiple && i === 0" class="absolute left-1 top-1 rounded bg-blue-600 px-1.5 py-0.5 text-[10px] font-semibold text-white">Main</span>
        <button v-else-if="multiple" type="button" class="absolute bottom-1 left-1 flex h-7 items-center gap-1 rounded bg-white/90 px-1.5 text-[10px] font-semibold shadow-card" :aria-label="`Make image ${i + 1} the main image`" @click="makeMain(i)"><Star class="h-3 w-3" />Main</button>
        <label class="absolute bottom-1 right-1 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/90 text-blue-600 shadow-card" :title="'Replace image'">
          <RefreshCw class="h-3.5 w-3.5" /><span class="sr-only">Replace image {{ i + 1 }}</span>
          <input type="file" accept="image/*" class="sr-only" :disabled="busy" @change="onFiles($event, i)" />
        </label>
        <button type="button" class="absolute right-1 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-red-600 shadow-card" :aria-label="`Remove image ${i + 1}`" @click="remove(i)"><X class="h-4 w-4" /></button>
      </div>
      <label v-if="multiple ? list.length < max : !list.length" :for="uid" :class="['flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 border-2 border-dashed border-slate-300 text-xs text-slate-500 transition hover:border-blue-600 hover:text-blue-600', rounded]">
        <Upload class="h-5 w-5" />{{ busy ? 'Processing…' : 'Upload' }}
        <input :id="uid" type="file" accept="image/*" :multiple="multiple" class="sr-only" :disabled="busy" @change="onFiles($event)" />
      </label>
    </div>
    <p v-if="error" class="mt-1 text-xs font-medium text-red-600" role="alert">{{ error }}</p>
    <p v-else class="mt-1 text-xs text-slate-500">{{ hint || 'JPG, PNG or WebP. Images are resized and saved inside this browser (no server).' }}</p>
  </div>
</template>
