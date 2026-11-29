<script setup>
import { Target, Eye, Lightbulb, ShieldCheck, Users, Zap } from 'lucide-vue-next'
import WhyChoose from '@/components/home/WhyChoose.vue'
import { heroImage } from '@/utils/images'
import { useI18n } from '@/composables/useI18n'
const { t } = useI18n(), img = heroImage('laptop', '#2563EB')
const values = [[Lightbulb, 'innovation'], [ShieldCheck, 'reliability'], [Users, 'customer'], [Zap, 'speed']]
</script>
<template>
  <div>
    <section class="bg-gradient-to-br from-navy-900 to-blue-700 py-14 text-white md:py-20">
      <div class="container-x grid items-center gap-8 md:grid-cols-2"><div><h1 class="text-3xl font-bold md:text-5xl">{{ t('about.title') }}</h1><p class="mt-4 max-w-lg text-blue-100">{{ t('about.intro') }}</p></div><img :src="img" alt="" class="mx-auto w-56 rounded-3xl md:w-80" /></div>
    </section>
    <section class="container-x grid gap-4 py-12 md:grid-cols-2">
      <div class="card p-6"><Target class="mb-3 h-8 w-8 text-blue-600" /><h2 class="text-xl font-bold">{{ t('about.mission') }}</h2><p class="mt-2 text-slate-600">{{ t('about.mission.text') }}</p></div>
      <div class="card p-6"><Eye class="mb-3 h-8 w-8 text-cyan-500" /><h2 class="text-xl font-bold">{{ t('about.vision') }}</h2><p class="mt-2 text-slate-600">{{ t('about.vision.text') }}</p></div>
    </section>
    <section class="container-x pb-12"><h2 class="mb-5 text-2xl font-bold">{{ t('about.values') }}</h2>
      <div class="grid grid-cols-2 gap-4 lg:grid-cols-4"><div v-for="v in values" :key="v[1]" class="card p-5"><component :is="v[0]" class="mb-2 h-6 w-6 text-blue-600" /><h3 class="font-bold">{{ t('val.' + v[1]) }}</h3><p class="mt-1 text-sm text-slate-500">{{ t('val.' + v[1] + '.d') }}</p></div></div>
    </section>
    <section class="container-x pb-12"><h2 class="mb-5 text-2xl font-bold">{{ t('whyChoose') }}</h2><WhyChoose /></section>
    <section class="container-x pb-4 text-center"><RouterLink to="/shop" class="btn-primary btn-lg">{{ t('shopNow') }}</RouterLink></section>
  </div>
</template>
