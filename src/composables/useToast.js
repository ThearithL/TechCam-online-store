import { ref } from 'vue'
const toasts = ref([])
let n = 0
export function useToast() {
  const remove = (id) => { toasts.value = toasts.value.filter((t) => t.id !== id) }
  const push = (message, type = 'success', ms = 3500) => {
    const id = ++n
    toasts.value.push({ id, message, type })
    setTimeout(() => remove(id), ms)
  }
  return { toasts, push, remove }
}
