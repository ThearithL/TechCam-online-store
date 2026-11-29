// Neutral monogram styling for brands/categories without an uploaded image (complete Tailwind class names).
const TONES = ['from-blue-600 to-cyan-500', 'from-indigo-600 to-blue-500', 'from-cyan-600 to-teal-500', 'from-slate-700 to-slate-500', 'from-violet-600 to-indigo-500', 'from-sky-600 to-blue-400']
export const toneFor = (s) => TONES[[...String(s)].reduce((a, c) => a + c.charCodeAt(0), 0) % TONES.length]
export const initials = (name) => { const w = String(name).trim().split(/[\s-]+/).filter(Boolean); return (w.length > 1 ? w[0][0] + w[1][0] : String(name).trim().slice(0, 2)).toUpperCase() }
