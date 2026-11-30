import { createCollection, ok, fail } from './collection'
import { read, write, removeKey, subscribe } from '@/utils/storage'
import { uid } from '@/utils/ids'

// NOT SECURE: passwords are stored in plain text in localStorage and sessions are
// client-side. This is NOT secure authentication and must not be used for real customers.
const DAY = 864e5
const normalize = (u) => (u.id && u.email && (u.role === 'customer' || u.role === 'admin') ? {
  id: String(u.id), name: String(u.name || ''), email: String(u.email), phone: String(u.phone || ''), password: String(u.password || ''), role: u.role,
  address: { province: '', district: '', line: '', ...(u.address && typeof u.address === 'object' ? u.address : {}) }, createdAt: u.createdAt || new Date().toISOString()
} : null)
const col = createCollection('users', { normalize })
const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase()
const emailTaken = (email, exceptId) => col.all().some((u) => same(u.email, email) && u.id !== exceptId)
// Phone numbers compared in one form: digits only, +855 / 855 prefix turned into a leading 0 (+855 12 345 678 == 012345678).
const digits = (v) => { const d = String(v || '').replace(/\D/g, ''); return d.startsWith('855') ? '0' + d.slice(3) : d }
const MAX_TRIES = 5, LOCK_MS = 5 * 60 * 1000
const alive = (s) => !!s && typeof s === 'object' && typeof s.userId === 'string' && s.expires > Date.now()
const session = (key) => { const s = read(key, null); return alive(s) ? s : null }

export const userService = {
  all: col.all, subscribe: (fn) => { const a = col.subscribe(fn), b = subscribe('session', fn), c = subscribe('adminSession', fn); return () => { a(); b(); c() } },
  hasAdmin: () => col.all().some((u) => u.role === 'admin'),
  customerSession: () => { const s = session('session'); return s ? col.all().find((u) => u.id === s.userId && u.role === 'customer') || null : null },
  adminSession: () => { const s = session('adminSession'); return s ? col.all().find((u) => u.id === s.userId && u.role === 'admin') || null : null },

  register({ name, email, phone, password }) {
    if (emailTaken(email)) return fail('err.emailTaken', 'Email already registered')
    const u = normalize({ id: uid('u'), name: name.trim(), email: email.trim(), phone: phone.trim(), password, role: 'customer', createdAt: new Date().toISOString() })
    const r = col.insert(u)
    if (!r.ok) return r
    write('session', { userId: u.id, expires: Date.now() + DAY })
    return ok(u)
  },
  login(email, password, remember) {
    const u = col.all().find((x) => x.role === 'customer' && same(x.email, email) && x.password === password)
    if (!u) return fail('err.invalidLogin', 'Invalid email or password')
    write('session', { userId: u.id, expires: Date.now() + (remember ? 30 : 1) * DAY })
    return ok(u)
  },
  logout: () => removeKey('session'),

  // The very first admin is created from /admin/login while no admin exists (there is no seeded account).
  createFirstAdmin({ name, email, password }) {
    if (this.hasAdmin()) return fail('exists', 'An admin account already exists')
    if (emailTaken(email)) return fail('err.emailTaken', 'Email already registered')
    const u = normalize({ id: uid('u'), name: name.trim(), email: email.trim(), phone: '', password, role: 'admin', createdAt: new Date().toISOString() })
    const r = col.insert(u)
    if (!r.ok) return r
    write('adminSession', { userId: u.id, expires: Date.now() + DAY })
    return ok(u)
  },
  adminLogin(email, password) {
    const u = col.all().find((x) => x.role === 'admin' && same(x.email, email) && x.password === password)
    if (!u) return fail('invalid', 'Invalid admin credentials')
    write('adminSession', { userId: u.id, expires: Date.now() + DAY })
    return ok(u)
  },
  adminLogout: () => removeKey('adminSession'),

  // Forgot password (SIMULATED, not secure): the customer proves who they are with the email AND phone number on the account.
  // After 5 wrong tries this browser is locked out for 5 minutes.
  verifyReset(email, phone) {
    const lock = read('resetLock', { n: 0, until: 0 })
    if (lock.until > Date.now()) return fail('err.resetLocked', 'Too many attempts')
    const u = col.all().find((x) => x.role === 'customer' && same(x.email, email) && x.phone && digits(x.phone) === digits(phone))
    if (!u) {
      const n = (lock.until && lock.until <= Date.now() ? 0 : lock.n) + 1
      write('resetLock', n >= MAX_TRIES ? { n: 0, until: Date.now() + LOCK_MS } : { n, until: 0 })
      return fail('err.resetMismatch', 'Email and phone number do not match an account')
    }
    return ok(u)
  },
  resetPassword(email, phone, newPw) {
    const r = this.verifyReset(email, phone)
    if (!r.ok) return r
    removeKey('resetLock')
    return col.update(r.data.id, { password: newPw })
  },

  updateProfile(id, patch) {
    if (patch.email && emailTaken(patch.email, id)) return fail('err.emailTaken', 'Email already registered')
    return col.update(id, { name: patch.name.trim(), email: patch.email.trim(), phone: patch.phone.trim(), address: { ...patch.address } })
  },
  changePassword(id, oldPw, newPw) {
    const u = col.get(id)
    if (!u || u.password !== oldPw) return fail('err.wrongPassword', 'Current password is incorrect')
    return col.update(id, { password: newPw })
  }
}
