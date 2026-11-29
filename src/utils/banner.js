// Tailwind needs complete class names, so the selectable banner colour themes are listed here.
export const THEME_CLASS = {
  blue: 'from-navy-900 via-blue-900 to-blue-600',
  indigo: 'from-navy-900 via-indigo-900 to-cyan-600',
  cyan: 'from-blue-700 to-cyan-600',
  slate: 'from-navy-900 via-slate-800 to-blue-600'
}
export const isExternal = (l) => /^https?:\/\//i.test(l || '')
