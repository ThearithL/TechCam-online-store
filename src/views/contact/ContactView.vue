<script setup>
import { reactive, ref } from 'vue'
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Send } from 'lucide-vue-next'
import FormField from '@/components/common/FormField.vue'
import { load, save } from '@/utils/storage'
import { isEmail, req } from '@/utils/validators'
import { useI18n } from '@/composables/useI18n'
const { t } = useI18n(), f = reactive({ name: '', email: '', subject: '', message: '' }), e = reactive({}), done = ref(false)
function submit() {
  const x = {}
  if (!req(f.name)) x.name = t('err.required'); if (!isEmail(f.email)) x.email = t('err.email'); if (!req(f.subject)) x.subject = t('err.required'); if (f.message.trim().length < 10) x.message = t('err.message')
  Object.keys(e).forEach((k) => delete e[k]); Object.assign(e, x)
  if (Object.keys(x).length) { done.value = false; return }
  save('messages', [...load('messages', []), { ...f, at: new Date().toISOString() }])
  Object.assign(f, { name: '', email: '', subject: '', message: '' }); done.value = true
}
const info = [[Phone, '+855 12 345 678'], [Mail, 'hello@techcam.com'], [MapPin, 'Phnom Penh, Cambodia'], [Clock, 'Mon–Sat 8:00–19:00 · Sun 9:00–17:00']]
</script>
<template>
  <div class="container-x py-8">
    <h1 class="text-3xl font-bold">{{ t('nav.contact') }}</h1><p class="mb-6 mt-1 text-slate-500">{{ t('contact.sub') }}</p>
    <div class="grid gap-6 lg:grid-cols-5">
      <div class="space-y-3 lg:col-span-2">
        <div v-for="i in info" :key="i[1]" class="card flex items-center gap-3 p-4"><span class="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600"><component :is="i[0]" class="h-5 w-5" /></span><span class="text-sm">{{ i[1] }}</span></div>
        <div class="flex gap-2"><a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" class="icon-btn border border-slate-200 bg-white" aria-label="Facebook"><Facebook class="h-5 w-5" /></a><a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" class="icon-btn border border-slate-200 bg-white" aria-label="Instagram"><Instagram class="h-5 w-5" /></a><a href="https://t.me" target="_blank" rel="noopener noreferrer" class="icon-btn border border-slate-200 bg-white" aria-label="Telegram"><Send class="h-5 w-5" /></a></div>
        <div class="flex h-30 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-100 text-sm text-slate-400"><iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62543.49980905413!2d104.89826065688523!3d11.554098827812613!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109519fe4077d69%3A0x20138e822e434660!2z4Z6f4Z624Z6A4Z6b4Z6c4Z634Z6R4Z-S4Z6Z4Z624Z6b4Z-Q4Z6Z4Z6X4Z684Z6Y4Z634Z6T4Z-S4Z6R4Z6X4Z-S4Z6T4Z-G4Z6W4Z-B4Z6J!5e0!3m2!1skm!2skh!4v1795919004449!5m2!1skm!2skh" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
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
