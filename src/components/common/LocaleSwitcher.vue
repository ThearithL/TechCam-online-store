<script setup>
import { useSettingsStore } from '@/stores/settings'
const s = useSettingsStore()
</script>
<template>
  <div class="flex items-center gap-2">
    <select :value="s.language" aria-label="Language" class="h-9 rounded-lg border border-slate-200 bg-white px-2 text-xs font-semibold" @change="s.setLanguage($event.target.value)">
      <option value="en">EN</option><option value="km">ខ្មែរ</option>
    </select>
    <select :value="s.currency" aria-label="Currency" class="h-9 rounded-lg border border-slate-200 bg-white px-2 text-xs font-semibold" @change="s.setCurrency($event.target.value)">
      <option value="USD">USD $</option><option value="KHR">KHR ៛</option>
    </select>
  </div>
</template>
