// Single access point for localStorage. All keys are prefixed with "techcam:".
const P = 'techcam:'
export const load = (key, fallback = null) => {
  try {
    const v = localStorage.getItem(P + key)
    return v == null ? fallback : JSON.parse(v)
  } catch { return fallback }
}
export const save = (key, value) => {
  try { localStorage.setItem(P + key, JSON.stringify(value)); return true } catch (e) { console.warn('localStorage write failed', e); return false }
}
export const remove = (key) => { try { localStorage.removeItem(P + key) } catch { /* ignore */ } }
