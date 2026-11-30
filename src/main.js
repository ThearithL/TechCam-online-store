import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './styles/main.css'
import { productService } from './services/productService'
import { cartService } from './services/cartService'
import { wishlistService } from './services/wishlistService'
import { userService } from './services/userService'
import { autoSeed } from './utils/autoSeed'

// Admin must sign in again on every page load or refresh.
// This ends only the admin session; customer sessions and the admin account stay.
userService.adminLogout()

// When a product is deleted, drop it from every saved cart/wishlist as well.
productService.subscribe(() => { cartService.prune(); wishlistService.prune() })

// Fill the shop with the bundled catalog on first visit, then start the app.
autoSeed().finally(() => createApp(App).use(createPinia()).use(router).mount('#app'))