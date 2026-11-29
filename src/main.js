import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './styles/main.css'
import { productService } from './services/productService'
import { cartService } from './services/cartService'
import { wishlistService } from './services/wishlistService'

// When a product is deleted, drop it from every saved cart/wishlist as well.
productService.subscribe(() => { cartService.prune(); wishlistService.prune() })

createApp(App).use(createPinia()).use(router).mount('#app')
