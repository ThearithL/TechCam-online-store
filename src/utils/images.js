// Locally generated SVG product illustrations (no network, never broken).
// Replace with real photos by adding photos to public/catalog/photos/ and listing them in public/catalog/products.csv.
const KIND = { laptops: 'laptop', desktops: 'desktop', smartphones: 'phone', tablets: 'tablet', monitors: 'monitor', keyboards: 'keyboard', mouse: 'mouse', headphones: 'headphones', speakers: 'speaker', 'pc-components': 'chip', 'phone-accessories': 'case', 'computer-accessories': 'hub', chargers: 'charger', cables: 'cable', storage: 'drive' }
const ACC = ['#2563EB', '#06B6D4', '#7C3AED', '#F59E0B', '#16A34A', '#DC2626']
const keys = () => { let s = ''; for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) s += `<rect x="${47 + c * 18.5}" y="${115 + r * 19}" width="15" height="14" rx="3" fill="#475569"/>`; return s }
const pins = () => Array.from({ length: 5 }, (_, i) => `<rect x="${108 + i * 20}" y="82" width="6" height="13" fill="#94A3B8"/><rect x="${108 + i * 20}" y="205" width="6" height="13" fill="#94A3B8"/>`).join('')
const ports = (c) => Array.from({ length: 4 }, (_, i) => `<rect x="${88 + i * 34}" y="140" width="22" height="14" rx="3" fill="${c}"/>`).join('')
const SHAPES = {
  laptop: (c) => `<rect x="70" y="60" width="160" height="105" rx="8" fill="#0F172A"/><rect x="78" y="68" width="144" height="89" rx="3" fill="${c}"/><path d="M45 172h210l-14 14H59z" fill="#CBD5E1"/>`,
  desktop: (c) => `<rect x="105" y="50" width="90" height="190" rx="10" fill="#1E293B"/><rect x="115" y="62" width="70" height="8" rx="4" fill="${c}"/><rect x="120" y="85" width="60" height="4" rx="2" fill="#475569"/><circle cx="150" cy="200" r="18" fill="${c}"/>`,
  phone: (c) => `<rect x="105" y="35" width="90" height="190" rx="16" fill="#0F172A"/><rect x="111" y="43" width="78" height="174" rx="10" fill="${c}"/><circle cx="150" cy="52" r="3" fill="#0F172A"/>`,
  tablet: (c) => `<rect x="60" y="70" width="180" height="140" rx="14" fill="#0F172A"/><rect x="68" y="78" width="164" height="124" rx="8" fill="${c}"/>`,
  monitor: (c) => `<rect x="50" y="55" width="200" height="125" rx="8" fill="#0F172A"/><rect x="58" y="63" width="184" height="109" rx="3" fill="${c}"/><rect x="140" y="180" width="20" height="35" fill="#94A3B8"/><rect x="105" y="212" width="90" height="10" rx="5" fill="#64748B"/>`,
  keyboard: (c) => `<rect x="35" y="105" width="230" height="90" rx="10" fill="#1E293B"/>${keys()}<rect x="47" y="100" width="40" height="4" rx="2" fill="${c}"/>`,
  mouse: (c) => `<rect x="115" y="60" width="70" height="120" rx="35" fill="#1E293B"/><rect x="147" y="70" width="6" height="26" rx="3" fill="${c}"/><path d="M115 100h70" stroke="#475569" stroke-width="2"/>`,
  headphones: (c) => `<path d="M80 170v-25a70 70 0 0 1 140 0v25" fill="none" stroke="#1E293B" stroke-width="12" stroke-linecap="round"/><rect x="62" y="160" width="36" height="62" rx="16" fill="${c}"/><rect x="202" y="160" width="36" height="62" rx="16" fill="${c}"/>`,
  speaker: (c) => `<rect x="95" y="50" width="110" height="180" rx="22" fill="#1E293B"/><circle cx="150" cy="105" r="28" fill="${c}"/><circle cx="150" cy="180" r="22" fill="${c}" opacity=".8"/>`,
  chip: (c) => `<rect x="95" y="95" width="110" height="110" rx="10" fill="#1E293B"/><rect x="120" y="120" width="60" height="60" rx="6" fill="${c}"/>${pins()}`,
  case: (c) => `<rect x="100" y="45" width="100" height="180" rx="22" fill="${c}" opacity=".85"/><rect x="112" y="58" width="40" height="40" rx="12" fill="#0F172A"/>`,
  hub: (c) => `<rect x="70" y="120" width="160" height="60" rx="14" fill="#1E293B"/>${ports(c)}`,
  charger: (c) => `<rect x="110" y="80" width="80" height="100" rx="14" fill="#F8FAFC" stroke="#94A3B8" stroke-width="3"/><rect x="128" y="50" width="12" height="30" fill="#64748B"/><rect x="160" y="50" width="12" height="30" fill="#64748B"/><circle cx="150" cy="140" r="12" fill="${c}"/>`,
  cable: (c) => `<path d="M60 200c60-120 120 40 180-80" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/><rect x="45" y="192" width="24" height="18" rx="4" fill="#1E293B"/><rect x="232" y="102" width="24" height="18" rx="4" fill="#1E293B"/>`,
  drive: (c) => `<rect x="80" y="85" width="140" height="110" rx="14" fill="#1E293B"/><rect x="95" y="100" width="110" height="10" rx="5" fill="${c}"/><circle cx="195" cy="175" r="6" fill="#16A34A"/>`
}
const BG = [['#F1F5F9', '#E2E8F0'], ['#EFF6FF', '#DBEAFE'], ['#ECFEFF', '#CFFAFE'], ['#F8FAFC', '#E2E8F0']]
const TF = ['', 'rotate(-6 150 150)', 'rotate(6 150 150)', 'translate(-45 -45) scale(1.3)']

export function makeImage(kind, accent, v = 0, label = '') {
  const [a, b] = BG[v % 4]
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="300" height="300" fill="url(#g)"/><ellipse cx="150" cy="248" rx="85" ry="9" fill="#0F172A" opacity=".08"/><g transform="${TF[v % 4]}">${SHAPES[kind](accent)}</g>${label ? `<text x="150" y="282" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#64748B">${label}</text>` : ''}</svg>`
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
}
export const accentFor = (id) => ACC[Math.abs(id) % ACC.length]
export const imagesFor = (category, id, brand) => [0, 1, 2, 3].map((v) => makeImage(KIND[category] || 'hub', accentFor(id), v, brand))
export const categoryImage = (slug, i = 0) => makeImage(KIND[slug] || 'hub', ACC[i % 6], 0, '')
export const heroImage = (kind, accent) => makeImage(kind, accent, 0, '')