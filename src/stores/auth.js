import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { userService } from '@/services/userService'

// SIMULATED authentication. Not secure: the admin password is in the frontend code.

// The only admin account. Change these before you deploy.
const ADMIN = { name: 'Admin', email: 'admin@techcam.com', password: 'Admin@123' }
const KEY = 'techcam_admin_session'

// sessionStorage: the admin stays signed in on refresh, but must sign in again
// after closing the tab or browser.
function loadAdmin() {
  try { return JSON.parse(sessionStorage.getItem(KEY) || 'null') } catch { return null }
}

export const useAuthStore = defineStore('auth', () => {
  // ---- Customer side (unchanged, still uses userService) ----
  const users = ref(userService.all())
  const user = ref(userService.customerSession())
  userService.subscribe(() => {
    users.value = userService.all()
    user.value = userService.customerSession()
  })
  const isLoggedIn = computed(() => !!user.value)

  // ---- Admin side (self-contained) ----
  const admin = ref(loadAdmin())
  const isAdmin = computed(() => !!admin.value)
  const adminExists = computed(() => true) // the admin account is built in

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
    users, user, admin, isLoggedIn, isAdmin, adminExists,
    // customer
    register: (d) => wrap(userService.register(d)),
    login: (e, p, remember) => wrap(userService.login(e, p, remember)),
    logout: () => userService.logout(),
    verifyReset: (e, ph) => wrap(userService.verifyReset(e, ph)),
    resetPassword: (e, ph, pw) => wrap(userService.resetPassword(e, ph, pw)),
    updateProfile: (patch) => (user.value ? wrap(userService.updateProfile(user.value.id, patch)) : { ok: false }),
    changePassword: (o, n) => (user.value ? wrap(userService.changePassword(user.value.id, o, n)) : { ok: false }),
    // admin
    createFirstAdmin: () => ({ ok: false, message: 'Admin sign-up is disabled.' }),
    adminLogin,
    adminLogout
  }
})