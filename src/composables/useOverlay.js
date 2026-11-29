import { watch, nextTick, onBeforeUnmount } from 'vue'
// Shared behaviour for Modal and Drawer: Esc to close, focus trap, scroll lock, focus restore.
export function useOverlay(isOpen, close, panel) {
  let prev = null
  const onKey = (e) => {
    if (e.key === 'Escape') return close()
    if (e.key !== 'Tab' || !panel.value) return
    const f = [...panel.value.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])')]
    if (!f.length) return
    const a = f[0], z = f[f.length - 1]
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() }
  }
  const stop = () => { document.body.style.overflow = ''; document.removeEventListener('keydown', onKey) }
  watch(isOpen, async (o) => {
    if (o) {
      prev = document.activeElement
      document.body.style.overflow = 'hidden'
      document.addEventListener('keydown', onKey)
      await nextTick()
      panel.value?.focus()
    } else { stop(); prev?.focus?.() }
  })
  onBeforeUnmount(stop)
}
