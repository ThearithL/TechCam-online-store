// Reads an image file in the browser, downsizes it and returns a compressed JPEG data URL (Base64).
// There is no upload server, so images live inside localStorage (~5 MB total for the whole site).
// Each image is therefore resized and re-compressed until it fits `maxBytes`.
export const MAX_FILE_MB = 8
export const PRESETS = {
  product: { max: 800, maxBytes: 140 * 1024 },
  logo: { max: 400, maxBytes: 60 * 1024 },
  category: { max: 500, maxBytes: 80 * 1024 },
  banner: { max: 1000, maxBytes: 180 * 1024 }
}
const dataUrlBytes = (u) => Math.round((u.length - u.indexOf(',') - 1) * 0.75)

export function fileToDataUrl(file, { max = 800, maxBytes = 140 * 1024, quality = 0.82 } = {}) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type?.startsWith('image/')) return reject(new Error('Not an image file'))
    if (file.size > MAX_FILE_MB * 1024 * 1024) return reject(new Error(`File is larger than ${MAX_FILE_MB} MB`))
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Could not read the file'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Could not load the image'))
      img.onload = () => {
        let side = Math.min(1, max / Math.max(img.width, img.height)), q = quality, out = ''
        for (let attempt = 0; attempt < 8; attempt++) {
          const c = document.createElement('canvas')
          c.width = Math.max(1, Math.round(img.width * side)); c.height = Math.max(1, Math.round(img.height * side))
          const ctx = c.getContext('2d')
          ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height)
          ctx.drawImage(img, 0, 0, c.width, c.height)
          out = c.toDataURL('image/jpeg', q)
          if (dataUrlBytes(out) <= maxBytes) return resolve(out)
          if (q > 0.5) q -= 0.12; else side *= 0.8
        }
        reject(new Error('Image is too detailed to store in the browser. Use a smaller image.'))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}
