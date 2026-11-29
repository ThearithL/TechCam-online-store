<script setup>
import { reactive, ref } from 'vue'
import FormField from '@/components/common/FormField.vue'
import ConfirmDialog from '@/components/common/ConfirmDialog.vue'
import { useSettingsStore } from '@/stores/settings'
import { useAdminStore } from '@/stores/admin'
import { useToast } from '@/composables/useToast'
const st = useSettingsStore(), admin = useAdminStore(), toast = useToast(), confirm = ref(false)
const s = st.settings
const f = reactive({ rate: s.exchangeRate, free: s.freeShippingThreshold, std: s.deliveryFees.standard, exp: s.deliveryFees.express }), err = ref('')
function save() {
  if (![f.rate, f.free, f.std, f.exp].every((v) => Number(v) >= 0) || !(Number(f.rate) > 0)) { err.value = 'Enter valid positive numbers (exchange rate must be above 0).'; return }
  err.value = ''
  Object.assign(st.settings, { exchangeRate: Number(f.rate), freeShippingThreshold: Number(f.free), deliveryFees: { standard: Number(f.std), express: Number(f.exp) } })
  toast.push('Settings saved')
}
</script>
<template>
  <div class="max-w-2xl space-y-6">
    <form class="card space-y-4 p-5" novalidate @submit.prevent="save">
      <h2 class="font-bold">Store settings</h2>
      <p v-if="err" class="text-sm font-medium text-red-600" role="alert">{{ err }}</p>
      <div class="grid gap-4 sm:grid-cols-2">
        <FormField id="st-rate" label="Exchange rate (1 USD in KHR)"><input id="st-rate" v-model="f.rate" type="number" min="1" class="input" /></FormField>
        <FormField id="st-free" label="Free standard delivery over (USD)"><input id="st-free" v-model="f.free" type="number" min="0" class="input" /></FormField>
        <FormField id="st-std" label="Standard delivery fee (USD)"><input id="st-std" v-model="f.std" type="number" min="0" step="0.5" class="input" /></FormField>
        <FormField id="st-exp" label="Express delivery fee (USD)"><input id="st-exp" v-model="f.exp" type="number" min="0" step="0.5" class="input" /></FormField>
      </div>
      <button class="btn-primary" type="submit">Save settings</button>
    </form>
    <div class="card space-y-3 p-5"><h2 class="font-bold">Reset demo data</h2><button class="btn-danger" @click="confirm = true">Reset demo data</button></div>
    <ConfirmDialog v-model="confirm" title="Reset demo data" message="All changes will be lost. Continue?" confirm-text="Reset" @confirm="admin.reset()" />
  </div>
</template>
