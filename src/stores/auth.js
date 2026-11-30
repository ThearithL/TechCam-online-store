import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { userService } from '@/services/userService'

// SIMULATED authentication. Not secure: everything here runs in the browser, and the admin
// password below is readable by anyone who opens the site's JavaScript. For a real store the
// admin role must be checked by a backend on every request.

// The only admin account. Change these before you deploy.
const ADMIN = { name: 'Admin', email: 'admin@techcam.com', password: 'Admin@123' }
const KEY = 'techcam_admin_session'

// sessionStorage: the admin stays signed in on refresh, but must sign in again
// after closing the tab or browser.
function loadAdmin() {
  try {
    const s = JSON.parse(sessionStorage.getItem(KEY) || 'null')
    // Only trust a session that matches the built-in admin account exactly.
    return s && s.email === ADMIN.email ? { name: ADMIN.name, email: ADMIN.email } : null
  } catch { return null }
}

export const useAuthStore = defineStore('auth', () => {
  // ---- Customer side (userService, stored in localStorage) ----
  const users = ref(userService.all())
  const user = ref(userService.customerSession())
  userService.subscribe(() => {
    users.value = userService.all()
    user.value = userService.customerSession()
  })
  const isLoggedIn = computed(() => !!user.value)

  // ---- Admin side (self-contained, separate from customers) ----
  const admin = ref(loadAdmin())
  const isAdmin = computed(() => !!admin.value)

  function adminLogin(email, password) {
    const ok = String(email || '').trim().toLowerCase() === ADMIN.email && password === ADMIN.password
    if (!ok) return { ok: false, message: 'Invalid admin credentials.' }
    admin.value = { name: ADMIN.name, email: ADMIN.email }
    try { sessionStorage.setItem(KEY, JSON.stringify(admin.value)) } catch { /* ignore */ }
    return { ok: true }
  }

  function adminLogout() {
    admin.value = null
    try { sessionStorage.removeItem(KEY) } catch { /* ignore */ }
  }

  const wrap = (r) => (r.ok ? { ok: true } : { ok: false, error: r.error, message: r.message })

  return {
    users, user, admin, isLoggedIn, isAdmin,
    // customer
    register: (d) => wrap(userService.register(d)),
    login: (e, p, remember) => wrap(userService.login(e, p, remember)),
    logout: () => userService.logout(),
    verifyReset: (e, ph) => wrap(userService.verifyReset(e, ph)),
    resetPassword: (e, ph, pw) => wrap(userService.resetPassword(e, ph, pw)),
    updateProfile: (patch) => (user.value ? wrap(userService.updateProfile(user.value.id, patch)) : { ok: false }),
    changePassword: (o, n) => (user.value ? wrap(userService.changePassword(user.value.id, o, n)) : { ok: false }),
    // admin
    adminLogin,
    adminLogout
  }
})
