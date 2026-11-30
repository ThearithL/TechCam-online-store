import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { userService } from '@/services/userService'

// SIMULATED authentication (see userService). Not secure.
export const useAuthStore = defineStore('auth', () => {
  const users = ref(userService.all())
  const user = ref(userService.customerSession())
  const admin = ref(userService.adminSession())
  const adminExists = ref(userService.hasAdmin())
  userService.subscribe(() => { users.value = userService.all(); user.value = userService.customerSession(); admin.value = userService.adminSession(); adminExists.value = userService.hasAdmin() })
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
    createFirstAdmin: (d) => wrap(userService.createFirstAdmin(d)),
    adminLogin: (e, p) => wrap(userService.adminLogin(e, p)),
    adminLogout: () => userService.adminLogout(),
    updateProfile: (patch) => (user.value ? wrap(userService.updateProfile(user.value.id, patch)) : { ok: false }),
    changePassword: (o, n) => (user.value ? wrap(userService.changePassword(user.value.id, o, n)) : { ok: false })
  }
})
