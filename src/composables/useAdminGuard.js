import { watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

// Sends the user to the admin login as soon as the admin session ends
// (for example after clicking Logout while still on the dashboard).
export function useAdminGuard() {
  const auth = useAuthStore(), router = useRouter()
  watch(() => auth.isAdmin, (ok) => { if (!ok) router.replace('/admin/login') })
  return auth
}
