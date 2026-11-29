// Real product photos: put files in public/products/ and run `npm run dev` / `npm run build`
// (they regenerate public/products/manifest.json). Matching products swap their generated
// illustration for the real photos. Images uploaded or edited in Admin are never overwritten.
export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

export async function applyRealImages(productStore) {
  try {
    const res = await fetch('/products/manifest.json', { cache: 'no-store' })
    if (!res.ok) return
    const manifest = await res.json()
    for (const p of productStore.products) {
      const files = manifest[slugify(p.name)]
      if (files?.length && String(p.images[0]).startsWith('data:image/svg')) {
        productStore.update(p.id, { images: files.map((f) => `/products/${encodeURI(f)}`) })
      }
    }
  } catch { /* no manifest: keep generated illustrations */ }
}
