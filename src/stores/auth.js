import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { load, save } from '@/utils/storage'

// SIMULATED authentication. Not secure: passwords are stored in plain text in localStorage.
const DAY = 864e5
export const useAuthStore = defineStore('auth', () => {
  const users = ref(load('users', []))
  const session = ref(load('session', null))
  const adminSession = ref(load('adminSession', null))
  const alive = (s) => !!s && s.expires > Date.now()
  if (!alive(session.value)) session.value = null
  if (!alive(adminSession.value)) adminSession.value = null
  watch(users, (v) => save('users', v), { deep: true })
  watch(session, (v) => save('session', v), { deep: true })
  watch(adminSession, (v) => save('adminSession', v), { deep: true })

  const user = computed(() => (alive(session.value) ? users.value.find((u) => u.id === session.value.userId && u.role === 'customer') || null : null))
  const admin = computed(() => (alive(adminSession.value) ? users.value.find((u) => u.id === adminSession.value.userId && u.role === 'admin') || null : null))
  const isLoggedIn = computed(() => !!user.value)
  const isAdmin = computed(() => !!admin.value)
  const emailTaken = (email, exceptId) => users.value.some((u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.id !== exceptId)

  function register({ name, email, phone, password }) {
    if (emailTaken(email)) return { ok: false, error: 'err.emailTaken' }
    const u = { id: Math.max(0, ...users.value.map((x) => x.id)) + 1, name: name.trim(), email: email.trim(), phone: phone.trim(), password, role: 'customer', address: { province: '', district: '', line: '' }, createdAt: new Date().toISOString() }
    users.value.push(u)
    session.value = { userId: u.id, expires: Date.now() + DAY }
    return { ok: true }
  }
  function login(email, password, remember) {
    const u = users.value.find((x) => x.role === 'customer' && x.email.toLowerCase() === email.trim().toLowerCase() && x.password === password)
    if (!u) return { ok: false, error: 'err.invalidLogin' }
    session.value = { userId: u.id, expires: Date.now() + (remember ? 30 : 1) * DAY }
    return { ok: true }
  }
  const logout = () => { session.value = null }
  function adminLogin(email, password) {
    const u = users.value.find((x) => x.role === 'admin' && x.email.toLowerCase() === email.trim().toLowerCase() && x.password === password)
    if (!u) return { ok: false }
    adminSession.value = { userId: u.id, expires: Date.now() + DAY }
    return { ok: true }
  }
  const adminLogout = () => { adminSession.value = null }
  function updateProfile(patch) {
    const u = user.value
    if (!u) return { ok: false }
    if (patch.email && emailTaken(patch.email, u.id)) return { ok: false, error: 'err.emailTaken' }
    Object.assign(u, { name: patch.name.trim(), email: patch.email.trim(), phone: patch.phone.trim(), address: { ...patch.address } })
    return { ok: true }
  }
  function changePassword(oldPw, newPw) {
    const u = user.value
    if (!u || u.password !== oldPw) return { ok: false, error: 'err.wrongPassword' }
    u.password = newPw
    return { ok: true }
  }
  return { users, user, admin, isLoggedIn, isAdmin, register, login, logout, adminLogin, adminLogout, updateProfile, changePassword }
})
