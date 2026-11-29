import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './styles/main.css'
import { ensureSeed } from './utils/seed'
import { useProductStore } from './stores/products'
import { applyRealImages } from './utils/realImages'

ensureSeed()
const pinia = createPinia()
createApp(App).use(pinia).use(router).mount('#app')
applyRealImages(useProductStore(pinia))
