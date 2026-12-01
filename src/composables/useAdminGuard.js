import { watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

// Sends the user to the admin login as soon as the admin session ends while still inside the
// admin area (for example after clicking Logout on the dashboard). When the admin simply leaves
// for the storefront, the session is ended by router.afterEach and no redirect is needed.
export function useAdminGuard() {
  const auth = useAuthStore(), router = useRouter()
  watch(() => auth.isAdmin, (ok) => {
    const p = router.currentRoute.value.path
    if (!ok && (p === '/admin' || p.startsWith('/admin/')) && p !== '/admin/login') router.replace('/admin/login')
  })
  return auth
}
