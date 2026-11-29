import { read, write } from '@/utils/storage'
import { ok, storageFail } from './collection'
// Newsletter sign-ups and contact messages are only stored in this browser (there is no email backend).
export const messageService = {
  subscribeNewsletter(email) {
    const list = read('newsletter', [], Array.isArray), e = email.trim()
    if (list.includes(e)) return ok(true)
    const w = write('newsletter', [...list, e]); return w.ok ? ok(true) : storageFail(w)
  },
  addContact(m) {
    const w = write('messages', [...read('messages', [], Array.isArray), { ...m, at: new Date().toISOString() }])
    return w.ok ? ok(true) : storageFail(w)
  }
}
