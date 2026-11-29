// Scans public/products and writes manifest.json: { "<product-slug>": ["file1.jpg", ...] }
// Accepted layouts:  public/products/<slug>-1.jpg, <slug>-2.jpg ...   or   public/products/<slug>/1.jpg, 2.jpg ...
import fs from 'node:fs'
import path from 'node:path'
const dir = 'public/products'
const ext = /\.(jpe?g|png|webp|avif)$/i
const nat = (a, b) => a.localeCompare(b, undefined, { numeric: true })
fs.mkdirSync(dir, { recursive: true })
const m = {}
const add = (slug, file) => { (m[slug] ||= []).push(file) }
for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
  if (e.isDirectory()) fs.readdirSync(path.join(dir, e.name)).filter((f) => ext.test(f)).forEach((f) => add(e.name, `${e.name}/${f}`))
  else if (ext.test(e.name)) add(e.name.replace(ext, '').replace(/-\d+$/, ''), e.name)
}
for (const k of Object.keys(m)) m[k].sort(nat)
fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify(m, null, 2))
console.log(`[images] ${Object.keys(m).length} product(s) with real photos`)
