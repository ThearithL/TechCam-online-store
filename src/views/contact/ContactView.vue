<script setup>
import { reactive, ref } from 'vue'
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Send } from 'lucide-vue-next'
import FormField from '@/components/common/FormField.vue'
import { messageService } from '@/services/messageService'
import { useSettingsStore } from '@/stores/settings'
import { computed } from 'vue'
import { isEmail, req } from '@/utils/validators'
import { useI18n } from '@/composables/useI18n'
const { t } = useI18n(), st = useSettingsStore(), f = reactive({ name: '', email: '', subject: '', message: '' }), e = reactive({}), done = ref(false)
function submit() {
  const x = {}
  if (!req(f.name)) x.name = t('err.required'); if (!isEmail(f.email)) x.email = t('err.email'); if (!req(f.subject)) x.subject = t('err.required'); if (f.message.trim().length < 10) x.message = t('err.message')
  Object.keys(e).forEach((k) => delete e[k]); Object.assign(e, x)
  if (Object.keys(x).length) { done.value = false; return }
  const r = messageService.addContact({ ...f })
  if (!r.ok) { e.message = r.message; return }
  Object.assign(f, { name: '', email: '', subject: '', message: '' }); done.value = true
}
const info = computed(() => [[Phone, st.settings.store.phone], [Mail, st.settings.store.email], [MapPin, st.settings.store.address], [Clock, st.settings.store.hours]].filter((x) => x[1]))
const social = computed(() => [[Facebook, st.settings.store.facebook, 'Facebook'], [Instagram, st.settings.store.instagram, 'Instagram']].filter((x) => x[1]))
</script>
<template>
  <div class="container-x py-8">
    <h1 class="text-3xl font-bold">{{ t('nav.contact') }}</h1><p class="mb-6 mt-1 text-slate-500">{{ t('contact.sub') }}</p>
    <div class="grid gap-6 lg:grid-cols-5">
      <div class="space-y-3 lg:col-span-2">
        <p v-if="!info.length && !social.length" class="card p-4 text-sm text-slate-500">{{ t('contact.noInfo') }}</p>
        <div v-for="i in info" :key="i[1]" class="card flex items-center gap-3 p-4"><span class="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600"><component :is="i[0]" class="h-5 w-5" /></span><span class="text-sm">{{ i[1] }}</span></div>
        <div v-if="social.length" class="flex gap-2"><a v-for="s in social" :key="s[2]" :href="s[1]" target="_blank" rel="noopener noreferrer" class="icon-btn border border-slate-200 bg-white" :aria-label="s[2]"><component :is="s[0]" class="h-5 w-5" /></a></div>
      </div>
      <form class="card space-y-4 p-4 sm:p-6 lg:col-span-3" novalidate @submit.prevent="submit">
        <p v-if="done" class="rounded-lg bg-green-50 px-3 py-3 text-sm font-medium text-green-700" role="status">{{ t('contact.ok') }}</p>
        <div class="grid gap-4 sm:grid-cols-2">
          <FormField id="m-name" :label="t('fullName')" :error="e.name"><input id="m-name" v-model="f.name" class="input" :class="e.name && 'input-error'" /></FormField>
          <FormField id="m-email" :label="t('email')" :error="e.email"><input id="m-email" v-model="f.email" type="email" class="input" :class="e.email && 'input-error'" /></FormField>
        </div>
        <FormField id="m-sub" :label="t('subject')" :error="e.subject"><input id="m-sub" v-model="f.subject" class="input" :class="e.subject && 'input-error'" /></FormField>
        <FormField id="m-msg" :label="t('message')" :error="e.message"><textarea id="m-msg" v-model="f.message" rows="5" class="input py-2" :class="e.message && 'input-error'"></textarea></FormField>
        <button class="btn-primary btn-lg" type="submit">{{ t('send') }}</button>
      </form>
    </div>
  </div>
</template>
