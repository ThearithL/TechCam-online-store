// Single access point for localStorage. All keys are prefixed with "techcam:".
// Every read is validated and every write reports success/failure, so callers never
// crash on missing keys, invalid JSON, a full quota or a browser with storage disabled.
const P = 'techcam:'
const listeners = new Map() // key -> Set<fn>

const notify = (key) => { listeners.get(key)?.forEach((fn) => { try { fn() } catch (e) { console.error(e) } }) }

export function read(key, fallback = null, validate) {
  try {
    const raw = localStorage.getItem(P + key)
    if (raw == null) return fallback
    const value = JSON.parse(raw)
    if (validate && !validate(value)) { console.warn(`[storage] "${key}" has an unexpected shape - using fallback`); return fallback }
    return value
  } catch (e) {
    console.warn(`[storage] "${key}" could not be read (invalid JSON or storage blocked) - using fallback`, e)
    return fallback
  }
}

// Returns { ok: true } or { ok: false, error: 'quota' | 'unavailable' }
export function write(key, value) {
  try {
    localStorage.setItem(P + key, JSON.stringify(value))
  } catch (e) {
    const quota = e?.name === 'QuotaExceededError' || e?.name === 'NS_ERROR_DOM_QUOTA_REACHED' || e?.code === 22 || e?.code === 1014
    console.warn(`[storage] write of "${key}" failed`, e)
    return { ok: false, error: quota ? 'quota' : 'unavailable' }
  }
  notify(key)
  return { ok: true }
}

export function removeKey(key) {
  try { localStorage.removeItem(P + key) } catch { /* ignore */ }
  notify(key)
}

// Calls fn whenever `key` changes in this tab or (via the "storage" event) in another tab.
export function subscribe(key, fn) {
  if (!listeners.has(key)) listeners.set(key, new Set())
  listeners.get(key).add(fn)
  return () => listeners.get(key)?.delete(fn)
}
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === null) listeners.forEach((_, k) => notify(k)) // localStorage.clear()
    else if (e.key.startsWith(P)) notify(e.key.slice(P.length))
  })
}

export function allKeys() {
  const out = []
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k?.startsWith(P)) out.push(k.slice(P.length)) } } catch { /* ignore */ }
  return out
}
// Removes every TechCam key (used by Admin → Settings → Clear all data).
export function clearAll() { allKeys().forEach(removeKey) }

// Approximate usage of this site's localStorage (UTF-16: 2 bytes per char). Browsers allow roughly 5 MB.
export const QUOTA_BYTES = 5 * 1024 * 1024
export function usage() {
  let chars = 0
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); chars += k.length + (localStorage.getItem(k) || '').length } } catch { /* ignore */ }
  return { bytes: chars * 2, quota: QUOTA_BYTES }
}
