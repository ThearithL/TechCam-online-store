import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const pages = import.meta.glob('../views/**/*.vue')
const V = (p) => pages[`../views/${p}.vue`]
const customer = { layout: 'customer' }
const admin = { layout: 'admin', admin: true }

const routes = [
  { path: '/', component: V('home/HomeView'), meta: { ...customer, title: 'Home' } },
  { path: '/shop', component: V('shop/ShopView'), meta: { ...customer, title: 'Shop' } },
  { path: '/categories', component: V('categories/CategoriesView'), meta: { ...customer, title: 'Categories' } },
  { path: '/product/:id', component: V('product/ProductView'), meta: customer },
  { path: '/cart', component: V('cart/CartView'), meta: { ...customer, title: 'Cart' } },
  { path: '/wishlist', component: V('wishlist/WishlistView'), meta: { ...customer, title: 'Wishlist' } },
  { path: '/checkout', component: V('checkout/CheckoutView'), meta: { ...customer, auth: true, title: 'Checkout' } },
  { path: '/order-success/:orderId', component: V('checkout/OrderSuccessView'), meta: { ...customer, auth: true, title: 'Order placed' } },
  { path: '/login', component: V('auth/LoginView'), meta: { layout: 'auth', guest: true, title: 'Login' } },
  { path: '/register', component: V('auth/RegisterView'), meta: { layout: 'auth', guest: true, title: 'Register' } },
  { path: '/forgot-password', component: V('auth/ForgotPasswordView'), meta: { layout: 'auth', guest: true, title: 'Forgot password' } },
  { path: '/account', component: V('account/AccountView'), meta: { ...customer, auth: true, tab: 'profile', title: 'My Profile' } },
  { path: '/account/settings', component: V('account/AccountView'), meta: { ...customer, auth: true, tab: 'settings', title: 'Account Settings' } },
  { path: '/orders', component: V('orders/OrdersView'), meta: { ...customer, auth: true, title: 'My Orders' } },
  { path: '/orders/:id', component: V('orders/OrderDetailView'), meta: { ...customer, auth: true, title: 'Order details' } },
  { path: '/about', component: V('about/AboutView'), meta: { ...customer, title: 'About Us' } },
  { path: '/contact', component: V('contact/ContactView'), meta: { ...customer, title: 'Contact' } },

  // Admin (client-side guard only - NOT real security)
  { path: '/admin/login', component: V('admin/AdminLoginView'), meta: { layout: 'auth', title: 'Admin login' } },
  { path: '/admin', component: V('admin/AdminDashboard'), meta: { ...admin, title: 'Dashboard' } },
  { path: '/admin/products', component: V('admin/AdminProducts'), meta: { ...admin, title: 'Products' } },
  { path: '/admin/brands', component: V('admin/AdminBrands'), meta: { ...admin, title: 'Brands' } },
  { path: '/admin/banners', component: V('admin/AdminBanners'), meta: { ...admin, title: 'Banners' } },
  { path: '/admin/categories', component: V('admin/AdminCategories'), meta: { ...admin, title: 'Categories' } },
  { path: '/admin/orders', component: V('admin/AdminOrders'), meta: { ...admin, title: 'Orders' } },
  { path: '/admin/orders/:id', component: V('admin/AdminOrderDetail'), meta: { ...admin, title: 'Order details' } },
  { path: '/admin/inventory', component: V('admin/AdminInventory'), meta: { ...admin, title: 'Inventory' } },
  { path: '/admin/settings', component: V('admin/AdminSettings'), meta: { ...admin, title: 'Settings' } },

  // Unknown /admin/... URLs go to the dashboard route, so the guard still applies
  { path: '/admin/:pathMatch(.*)*', redirect: '/admin' },

  // Catch-all must stay LAST
  { path: '/:pathMatch(.*)*', component: V('misc/NotFoundView'), meta: { ...customer, title: 'Not found' } }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: (to, from, saved) => saved || { top: 0 }
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  const inAdminArea = to.path === '/admin' || to.path.startsWith('/admin/')
  const isAdminLogin = to.path === '/admin/login'

  // Only the admin may enter the admin area
  if (((inAdminArea && !isAdminLogin) || to.meta.admin) && !auth.isAdmin) {
    return { path: '/admin/login', query: { redirect: to.fullPath } }
  }
  // Admin skips the admin login page
  if (isAdminLogin && auth.isAdmin) return '/admin'

  // Customer pages
  if (to.meta.auth && !auth.isLoggedIn) return { path: '/login', query: { redirect: to.fullPath } }
  if (to.meta.guest && auth.isLoggedIn) return '/account'
})

const isAdminPath = (p) => p === '/admin' || p.startsWith('/admin/')

router.afterEach((to, from) => {
  document.title = to.meta.title ? `${to.meta.title} | TechCam` : 'TechCam'
  // Leaving the admin area ends the admin session, so coming back always asks for the admin login.
  if (isAdminPath(from.path) && !isAdminPath(to.path)) useAuthStore().adminLogout()
})

export default router