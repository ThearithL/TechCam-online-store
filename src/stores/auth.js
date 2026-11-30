import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { userService } from '@/services/userService'

// SIMULATED authentication (see userService). Not secure.

// The only admin account. Change these before you deploy.
const ADMIN = { name: 'Admin', email: 'admin@techcam.com', password: 'Admin@123' }

export const useAuthStore = defineStore('auth', () => {
  // Seed the admin once per browser, so nobody can create their own admin.
  if (!userService.hasAdmin()) {
    userService.createFirstAdmin({ ...ADMIN, confirm: ADMIN.password })
  }

  const users = ref(userService.all())
  const user = ref(userService.customerSession())
  const admin = ref(userService.adminSession())
  const adminExists = ref(userService.hasAdmin())
  userService.subscribe(() => {
    users.value = userService.all()
    user.value = userService.customerSession()
    admin.value = userService.adminSession()
    adminExists.value = userService.hasAdmin()
  })
  const isLoggedIn = computed(() => !!user.value)
  const isAdmin = computed(() => !!admin.value)
  const wrap = (r) => (r.ok ? { ok: true } : { ok: false, error: r.error, message: r.message })
  return {
    users, user, admin, isLoggedIn, isAdmin, adminExists,
    register: (d) => wrap(userService.register(d)),
    login: (e, p, remember) => wrap(userService.login(e, p, remember)),
    logout: () => userService.logout(),
    verifyReset: (e, ph) => wrap(userService.verifyReset(e, ph)),
    resetPassword: (e, ph, pw) => wrap(userService.resetPassword(e, ph, pw)),
    // Public admin sign-up is disabled
    createFirstAdmin: () => ({ ok: false, message: 'Admin sign-up is disabled.' }),
    adminLogin: (e, p) => wrap(userService.adminLogin(e, p)),
    adminLogout: () => userService.adminLogout(),
    updateProfile: (patch) => (user.value ? wrap(userService.updateProfile(user.value.id, patch)) : { ok: false }),
    changePassword: (o, n) => (user.value ? wrap(userService.changePassword(user.value.id, o, n)) : { ok: false })
  }
})