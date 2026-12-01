import { read, write } from './storage'
import { productService } from '@/services/productService'
import { categoryService } from '@/services/categoryService'
import { brandService } from '@/services/brandService'
import { bannerService } from '@/services/bannerService'
import { parseFile, buildPlan, runImport } from '@/services/importService'

// First-visit auto setup: if this browser has no products yet, load the bundled catalog
// (public/catalog/products.csv + public/catalog/photos) and the category icons (public/data/techcam-data.json)
// into localStorage. Runs once per browser; after that it never touches your data again
// (so products you delete or edit in Admin do not come back).
const FLAG = 'autoSeeded'   // true = first 50 products loaded; 2 = full 200-product catalog loaded
const ORIGINAL = 50         // the first 50 rows of products.csv are the original catalog
const getJson = async (url) => { const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); return r.json() }

export async function autoSeed() {
  await seedCatalog()
  await seedCategoryImages()
  await repairProductImages()
  removeNoLogoBrands()
  seedAssets()
  seedLogos()
}

async function seedCatalog() {
  try {
    const flag = read(FLAG)
    if (flag === 2) return
    const fresh = !flag
    if (fresh && productService.all().length) { write(FLAG, 2); return }

    // 1) categories (Khmer + English names, icon images) - first visit only
    if (fresh) {
      try {
        const seed = (await getJson('/data/techcam-data.json'))['techcam:categories'] || []
        for (const c of seed) {
          const have = categoryService.all().find((x) => x.name.en.toLowerCase() === c.name.en.toLowerCase())
          if (!have) categoryService.create({ en: c.name.en, km: c.name.km, image: c.image })
          else if (!have.image && c.image) categoryService.update(have.id, { en: have.name.en, km: have.name.km, description: have.description.en, image: c.image })
        }
      } catch (e) { console.warn('[autoSeed] categories skipped:', e.message) }
    }

    // 2) products. Photos are stored as file paths (not Base64) so they do not fill the ~5 MB localStorage.
    //    Browsers that already have the first 50 products only get the extra ones (never duplicates).
    const res = await fetch('/catalog/products.csv')
    if (!res.ok) return
    let rows = parseFile(await res.text(), 'products.csv')
    if (!fresh) {
      const have = new Set(productService.all().map((p) => p.name.toLowerCase()))
      rows = rows.slice(ORIGINAL).filter((r) => !have.has(String(r.name).trim().toLowerCase()))
    }
    const names = new Set(rows.flatMap((r) => String(r.images || '').split('|').map((s) => s.trim()).filter(Boolean)))
    const out = await runImport(buildPlan(rows, names), async (n) => (n.startsWith('/') ? n : '/catalog/photos/' + n))
    if (!out.stopped || out.added > 0) write(FLAG, 2)
    console.info(`[autoSeed] loaded ${out.added} products` + (out.failed.length ? `, ${out.failed.length} failed` : ''))
  } catch (e) { console.warn('[autoSeed] failed:', e) }
}

// Brand logos (public/catalog/logos/<brand>.png) and the home-page hero + promo banners.
// Separate flag, so browsers that already loaded the catalog get these too. Fills only what is
// empty, never overwrites a logo or banner you set in Admin, and runs once per browser.
const ASSET_FLAG = 'assetsSeeded'
// Logo files that really exist in public/catalog/logos (key = brand name lowercased, letters/digits only).
// A brand NOT listed here has no real logo, so it is not sold in the shop (see removeNoLogoBrands below).
const LOGO_FILE = Object.fromEntries(Object.entries({
  acer: 'acer.png', akko: 'akko.ico', amd: 'amd.png', anker: 'anker.png', aoc: 'aoc.png', apple: 'apple.png', asrock: 'asrock.png',
  asus: 'asus.png', baseus: 'baseus.png', beelink: 'beelink.png', belkin: 'belkin.png', corsair: 'corsair.png', crucial: 'crucial.png',
  dell: 'dell.png', ducky: 'ducky.png', evga: 'evga.png', gainward: 'gainward.png', gigabyte: 'gigabyte.png', glorious: 'glorious.png',
  hp: 'hp.png', hyperx: 'hyperx.png', intel: 'intel.png', jbl: 'jbl.png', keychron: 'keychron.png', kingston: 'kingston.png',
  lenovo: 'lenovo.png', lg: 'lg.png', lianli: 'lian_li.png', logitech: 'logitech.png', microsoft: 'microsoft.ico', msi: 'msi.png',
  nothing: 'nothing.png', nvidia: 'nvidia.png', nzxt: 'nzxt.svg', oppo: 'oppo.png', palit: 'palit.png', pny: 'pny.png',
  powercolor: 'powercolor.png', razer: 'razer.png', redragon: 'redragon.png', royalkludge: 'royal_kludge.png', samsung: 'samsung.png',
  sandisk: 'sandisk.png', sapphire: 'sapphire.png', sony: 'sony.png', spigen: 'spigen.png', targus: 'targus.png',
  thermaltake: 'thermaltake.png', ugreen: 'ugreen.png', viewsonic: 'viewsonic.png', wd: 'wd.png', xfx: 'xfx.png', xiaomi: 'xiaomi.png', zotac: 'zotac.png'
}))
const logoFor = (name) => LOGO_FILE[String(name).toLowerCase().replace(/[^a-z0-9]/g, '')]
const P = '/catalog/photos/'
const cat = (slug) => categoryService.all().find((c) => c.slug === slug || c.name.en.toLowerCase().replace(/\s+/g, '-') === slug)
const shop = (slug) => (cat(slug) ? `/shop?category=${cat(slug).id}` : '/shop')

function seedAssets() {
  try {
    if (read(ASSET_FLAG)) return
    // banners (only when none exist yet)
    if (!bannerService.all().length) {
      const hero = [
        { tag: 'New arrival', title: 'iPhone 17 is here', subtitle: 'The newest smartphones at TechCam, with official warranty.', buttonText: 'Shop smartphones', link: shop('smartphones'), image: P + 'iphone-17-1.jpg', theme: 'blue' },
        { tag: 'Gaming', title: 'Gaming laptops built to win', subtitle: 'ASUS ROG, Lenovo Legion, Acer Nitro and more.', buttonText: 'Shop laptops', link: shop('laptops'), image: P + 'asus-rog-strix-g16-1.jpg', theme: 'indigo' },
        { tag: 'Audio', title: 'Premium sound, all day', subtitle: 'Headphones and speakers from Sony, JBL, HyperX and more.', buttonText: 'Shop headphones', link: shop('headphones'), image: P + 'sony-wh-1000xm5-1.jpg', theme: 'cyan' }
      ]
      const promo = [
        { title: 'Free delivery over $100', subtitle: 'Fast delivery across Cambodia.', buttonText: 'Shop now', link: '/shop', image: P + 'anker-735-gan-65w-charger-1.jpg', theme: 'slate' },
        { title: 'Deals on monitors', subtitle: 'Gaming and 4K displays.', buttonText: 'View monitors', link: shop('monitors'), image: P + 'dell-s2722qc-27-4k-monitor-1.jpg', theme: 'blue' },
        { title: 'Upgrade your setup', subtitle: 'Keyboards, mice and storage.', buttonText: 'View keyboards', link: shop('keyboards'), image: P + 'logitech-mx-keys-1.jpg', theme: 'indigo' }
      ]
      hero.forEach((b) => bannerService.create({ ...b, type: 'hero' }))
      promo.forEach((b) => bannerService.create({ ...b, type: 'promo' }))
    }
    write(ASSET_FLAG, true)
  } catch (e) { console.warn('[autoSeed] assets failed:', e) }
}

// Sets every brand's logo from the real file list above. It also repairs old links that pointed to files that do not exist
// (e.g. /catalog/logos/intel.svg). Own flag (3), so browsers that were set up earlier get the fix too.
function seedLogos() {
  try {
    if (read('logosSeeded') === 3) return
    for (const b of brandService.all()) {
      const file = logoFor(b.name)
      if (file) brandService.update(b.id, { name: b.name, logo: '/catalog/logos/' + file })
    }
    write('logosSeeded', 3)
  } catch (e) { console.warn('[autoSeed] logos failed:', e) }
}

// Products whose brand has no real logo are removed (and the empty brand with them). Runs once per browser.
// Only the original catalog brands named below are removed; brands you added yourself in Admin are never deleted.
const NO_LOGO_BRANDS = ['BenQ', 'Blue', 'Bose', 'Cooler Master', 'Elgato', 'Google', 'Motorola', 'OnePlus', 'Seagate', 'Sennheiser', 'SteelSeries', 'TP-Link', 'Ubiquiti', 'vivo']
function removeNoLogoBrands() {
  try {
    if (read('noLogoRemoved') === 1) return
    const bad = new Set(NO_LOGO_BRANDS.map((n) => n.toLowerCase()))
    for (const b of brandService.all()) {
      if (!bad.has(b.name.toLowerCase())) continue
      for (const p of productService.all().filter((x) => x.brandId === b.id)) productService.remove(p.id)
      brandService.remove(b.id)
    }
    write('noLogoRemoved', 1)
  } catch (e) { console.warn('[autoSeed] no-logo cleanup failed:', e) }
}

// Repair 1: categories created before the icon files were bundled have no image, so the card showed
// only a Lucide icon. Fills ONLY empty category images (never overwrites one you set in Admin). Runs once.
async function seedCategoryImages() {
  try {
    if (read('catImagesSeeded') === 1) return
    const seed = (await getJson('/data/techcam-data.json'))['techcam:categories'] || []
    for (const c of seed) {
      const have = categoryService.all().find((x) => x.name.en.toLowerCase() === c.name.en.toLowerCase())
      if (have && !have.image && c.image) categoryService.update(have.id, { en: have.name.en, km: have.name.km, description: have.description.en, image: c.image })
    }
    write('catImagesSeeded', 1)
  } catch (e) { console.warn('[autoSeed] category images failed:', e) }
}

// Repair 2: products saved with no picture, an old generated SVG, or an old /products/ path get their
// real photo from public/catalog/products.csv (matched by product name). Products with a photo path or an
// image you uploaded in Admin are left alone. Runs once.
async function repairProductImages() {
  try {
    if (read('productImagesFixed') === 1) return
    const res = await fetch('/catalog/products.csv')
    if (!res.ok) return
    const rows = parseFile(await res.text(), 'products.csv')
    const byName = new Map(rows.map((r) => [String(r.name).trim().toLowerCase(), String(r.images || '').split('|').map((s) => s.trim()).filter(Boolean)]))
    for (const p of productService.all()) {
      const first = String(p.images?.[0] || '')
      if (first && !first.startsWith('data:image/svg') && !first.startsWith('/products/')) continue
      const files = byName.get(String(p.name).trim().toLowerCase())
      if (files?.length) productService.update(p.id, { images: files.map((n) => (n.startsWith('/') ? n : '/catalog/photos/' + n)) })
    }
    write('productImagesFixed', 1)
  } catch (e) { console.warn('[autoSeed] product images repair failed:', e) }
}