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
  seedAssets()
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
const LOGO_BRANDS = new Set('acer amd anker apple asus belkin corsair dell hp hyperx jbl keychron lenovo lg logitech msi oppo razer samsung sandisk sony spigen targus ugreen wd xiaomi'.split(' '))
const P = '/catalog/photos/'
const cat = (slug) => categoryService.all().find((c) => c.slug === slug || c.name.en.toLowerCase().replace(/\s+/g, '-') === slug)
const shop = (slug) => (cat(slug) ? `/shop?category=${cat(slug).id}` : '/shop')

function seedAssets() {
  try {
    if (read(ASSET_FLAG)) return
    // brand logos: "Logitech" -> /catalog/logos/logitech.png
    for (const b of brandService.all()) {
      if (b.logo || !LOGO_BRANDS.has(b.name.toLowerCase().replace(/[^a-z0-9]/g, ''))) continue
      brandService.update(b.id, { name: b.name, logo: `/catalog/logos/${b.name.toLowerCase().replace(/[^a-z0-9]/g, '')}.png` })
    }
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
