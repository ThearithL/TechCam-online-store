import { imagesFor } from '@/utils/images'
import { discountPct } from '@/utils/pricing'

const LABELS = {
  laptops: ['Processor', 'Memory', 'Storage', 'Display', 'Graphics'],
  desktops: ['Processor', 'Memory', 'Storage', 'Display', 'Graphics'],
  smartphones: ['Chipset', 'Memory', 'Storage', 'Display', 'Battery'],
  tablets: ['Chipset', 'Memory', 'Storage', 'Display', 'Battery'],
  monitors: ['Panel', 'Size', 'Resolution', 'Refresh Rate', 'Ports'],
  keyboards: ['Switch', 'Layout', 'Connectivity', 'Backlight', 'Material'],
  mouse: ['Sensor', 'DPI', 'Connectivity', 'Buttons', 'Battery'],
  headphones: ['Driver', 'Connectivity', 'Battery', 'Microphone', 'Features'],
  speakers: ['Output', 'Connectivity', 'Battery', 'Water Resistance', 'Features'],
  'pc-components': ['Type', 'Capacity / Model', 'Interface', 'Speed', 'Features'],
  'phone-accessories': ['Type', 'Compatibility', 'Material', 'Features', 'Color'],
  'computer-accessories': ['Type', 'Compatibility', 'Material', 'Features', 'Color'],
  chargers: ['Output', 'Ports', 'Protocol', 'Input', 'Features'],
  cables: ['Type', 'Length', 'Speed', 'Material', 'Features'],
  storage: ['Type', 'Capacity', 'Interface', 'Read Speed', 'Write Speed']
}
const BLURB = {
  laptops: 'Fast, portable and built for everyday work, study and play.',
  desktops: 'Reliable desktop performance with room to upgrade.',
  smartphones: 'A flagship-class smartphone experience with a great camera and all-day battery.',
  tablets: 'A bright, lightweight tablet for learning, drawing and entertainment.',
  monitors: 'A sharp, colour-accurate display that makes work and games look their best.',
  keyboards: 'A comfortable keyboard with satisfying typing feel and solid build.',
  mouse: 'Precise tracking and all-day comfort.',
  headphones: 'Clear sound and comfortable fit for long listening sessions.',
  speakers: 'Room-filling sound in a compact design.',
  'pc-components': 'Genuine PC hardware for custom builds and upgrades.',
  'phone-accessories': 'Protect and personalise your phone.',
  'computer-accessories': 'Useful add-ons that make your setup more productive.',
  chargers: 'Safe, fast charging with modern protocols.',
  cables: 'Durable cables with reliable transfer speeds.',
  storage: 'Fast, dependable storage for your files and games.'
}
const WARRANTY = { laptops: 2, desktops: 2, monitors: 3, storage: 3, 'pc-components': 3, smartphones: 1, tablets: 1 }

// name;brand;category;price;originalPrice;rating;reviews;stock;flags(f=featured,b=bestSelling,n=new);colors(Name:#hex,...);specs(|)
const ROWS = `
ASUS TUF Gaming A15;ASUS;laptops;999;1199;4.7;214;12;fb;Graphite Black:#374151,Mecha Gray:#9CA3AF;Ryzen 7 7735HS|16GB DDR5|512GB NVMe SSD|15.6" FHD 144Hz|NVIDIA RTX 4050 6GB
ASUS ROG Strix G16;ASUS;laptops;1499;1699;4.8;132;6;fn;Eclipse Gray:#4B5563,Volt Green:#84CC16;Intel Core i9-13980HX|16GB DDR5|1TB NVMe SSD|16" QHD+ 240Hz|NVIDIA RTX 4060 8GB
Acer Nitro 5;Acer;laptops;849;999;4.5;188;15;b;Shale Black:#1F2937;Intel Core i5-12500H|16GB DDR4|512GB SSD|15.6" FHD 144Hz|NVIDIA RTX 3050 4GB
Lenovo Legion 5;Lenovo;laptops;1199;1399;4.7;97;8;f;Phantom Blue:#1E3A8A,Storm Grey:#6B7280;Ryzen 7 7745HX|16GB DDR5|1TB NVMe SSD|16" WQXGA 165Hz|NVIDIA RTX 4060 8GB
MacBook Air M2;Apple;laptops;999;1249;4.9;412;20;fbn;Midnight:#1E293B,Starlight:#E7E5E4,Silver:#D1D5DB;Apple M2 8-core|8GB Unified Memory|256GB SSD|13.6" Liquid Retina|8-core GPU
Dell XPS 13;Dell;laptops;1199;1399;4.6;156;9;fn;Platinum Silver:#D1D5DB,Graphite:#374151;Intel Core Ultra 7|16GB LPDDR5X|512GB SSD|13.4" FHD+ InfinityEdge|Intel Arc Graphics
HP Pavilion 15;HP;laptops;599;699;4.3;204;25;b;Natural Silver:#D1D5DB;Intel Core i5-1335U|8GB DDR4|512GB SSD|15.6" FHD IPS|Intel Iris Xe
Dell OptiPlex 7010 Tower;Dell;desktops;549;599;4.4;61;10;;Black:#111827;Intel Core i5-13500|8GB DDR4|256GB SSD|Monitor not included|Intel UHD 770
HP Omen 25L Gaming Desktop;HP;desktops;1399;1599;4.6;74;5;fn;Shadow Black:#111827;Intel Core i7-13700F|16GB DDR5|1TB SSD|Tempered glass panel|NVIDIA RTX 4060 Ti 8GB
Lenovo IdeaCentre AIO 3;Lenovo;desktops;699;799;4.2;48;7;;Cloud Grey:#E5E7EB;Ryzen 5 5500U|8GB DDR4|512GB SSD|23.8" FHD IPS|AMD Radeon Graphics
iPhone 17;Apple;smartphones;799;799;4.8;530;4;fb;Black:#111827,White:#F8FAFC,Mist Blue:#A8C5DA,Sage:#9CAF88,Lavender:#C4B5E0;Apple A19|8GB|256GB|6.3" Super Retina XDR OLED 120Hz
Samsung Galaxy S26;Samsung;smartphones;899.99;899.99;4.7;341;18;fbn;Black:#111827,White:#F8FAFC,Cobalt Violet:#6D5BD0,Sky Blue:#7DB9E8;Exynos / Snapdragon (varies by region)|12GB|256GB|6.3" 1080 x 2340 AMOLED, up to 120Hz
Xiaomi 14T;Xiaomi;smartphones;499;599;4.5;166;22;bn;Titan Black:#1F2937,Titan Blue:#3B82F6;MediaTek Dimensity 8300 Ultra|12GB|256GB|6.67" AMOLED 144Hz|5000 mAh
OPPO Reno 11;OPPO;smartphones;399;449;4.4;120;30;;Wave Green:#34D399,Rock Grey:#6B7280;MediaTek Dimensity 7050|8GB|256GB|6.7" AMOLED 120Hz|5000 mAh
iPad 10th Gen;Apple;tablets;349;449;4.7;287;16;fb;Silver:#D1D5DB,Blue:#60A5FA,Pink:#F9A8D4;Apple A14 Bionic|4GB|64GB|10.9" Liquid Retina|Up to 10 hours
Samsung Galaxy Tab S9 FE;Samsung;tablets;399;449;4.5;92;11;n;Gray:#6B7280,Mint:#6EE7B7;Exynos 1380|6GB|128GB|10.9" TFT 90Hz|8000 mAh
Xiaomi Pad 6;Xiaomi;tablets;299;349;4.5;110;14;;Gravity Gray:#4B5563,Mist Blue:#93C5FD;Snapdragon 870|6GB|128GB|11" 2.8K 144Hz|8840 mAh
Dell S2722QC 27" 4K Monitor;Dell;monitors;199;279;4.6;143;40;fb;Black:#111827;IPS|27 inch|3840 x 2160 (4K)|60Hz|USB-C, HDMI x2
ASUS TUF VG27 Gaming Monitor;ASUS;monitors;249;299;4.6;175;19;bn;Black:#111827;IPS|27 inch|1920 x 1080 (FHD)|165Hz|HDMI, DisplayPort
LG UltraGear 27GP850;LG;monitors;349;429;4.7;88;9;f;Black:#111827;Nano IPS|27 inch|2560 x 1440 (QHD)|180Hz|HDMI x2, DisplayPort
Samsung Odyssey G5 32" Curved;Samsung;monitors;279;349;4.4;101;3;;Black:#111827,White:#F8FAFC;VA Curved 1000R|32 inch|2560 x 1440 (QHD)|165Hz|HDMI, DisplayPort
Keychron K2 Mechanical Keyboard;Keychron;keyboards;89;99;4.6;260;35;fb;Gray:#6B7280,Black:#111827;Gateron Brown|75% Compact|Bluetooth 5.1 / USB-C|White LED|ABS Keycaps
Logitech MX Keys;Logitech;keyboards;99;119;4.7;198;27;;Graphite:#374151,Pale Grey:#E5E7EB;Low-profile scissor|Full-size|Bluetooth / Logi Bolt|Smart backlight|Aluminum plate
Razer BlackWidow V4;Razer;keyboards;139;169;4.5;77;0;;Black:#111827;Razer Green Mechanical|Full-size|USB-C Wired|Razer Chroma RGB|ABS doubleshot
Logitech MX Master 3S;Logitech;mouse;99;119;4.8;322;24;fb;Graphite:#374151,Pale Gray:#E5E7EB;Darkfield|Up to 8000 DPI|Bluetooth / Logi Bolt|7 buttons|Up to 70 days
Razer DeathAdder V3;Razer;mouse;69;89;4.6;145;17;n;Black:#111827,White:#F8FAFC;Focus Pro 30K|30000 DPI|USB Wired|6 buttons|Not applicable (wired)
Logitech M330 Wireless Mouse;Logitech;mouse;19;24;4.4;410;60;b;Black:#111827,Blue:#2563EB,Red:#DC2626;Optical|1000 DPI|2.4GHz Wireless|3 buttons|Up to 24 months
Sony WH-1000XM5;Sony;headphones;349;399;4.8;389;14;fb;Black:#111827,Silver:#D1D5DB;30mm|Bluetooth 5.2 / 3.5mm|30 hours|Beamforming microphones|Industry-leading noise cancelling
AirPods Pro 2;Apple;headphones;249;249;4.8;610;33;b;White:#F8FAFC;Apple H2|Bluetooth 5.3|6h (30h with case)|Built-in|Active Noise Cancellation
HyperX Cloud II Gaming Headset;HyperX;headphones;79;99;4.6;270;28;fb;Red:#DC2626,Gray:#6B7280;53mm|USB / 3.5mm|Wired|Detachable noise-cancelling|7.1 virtual surround
JBL Tune 520BT;JBL;headphones;49;59;4.3;212;42;n;Black:#111827,Blue:#3B82F6,White:#F8FAFC;32mm|Bluetooth 5.3|57 hours|Built-in|JBL Pure Bass Sound
JBL Flip 6;JBL;speakers;119;129;4.7;301;21;fb;Black:#111827,Blue:#2563EB,Red:#DC2626;30W RMS|Bluetooth 5.1|12 hours|IP67 waterproof|PartyBoost
Logitech Z313 2.1 Speakers;Logitech;speakers;49;59;4.3;118;26;;Black:#111827;25W RMS|3.5mm|Wired (mains)|Not water resistant|Subwoofer + headphone jack
ASUS Dual GeForce RTX 4060 Graphics Card;ASUS;pc-components;329;379;4.7;93;8;fb;Black:#111827;Graphics Card|8GB GDDR6|PCIe 4.0 x8|2460 MHz boost|DLSS 3, Ray Tracing
Corsair Vengeance 16GB DDR5 RAM;Corsair;pc-components;69;89;4.7;204;45;b;Black:#111827,White:#F8FAFC;Memory|16GB (2x8GB)|DDR5 DIMM|5600 MHz|Intel XMP 3.0
AMD Ryzen 5 7600X Processor;AMD;pc-components;229;299;4.8;86;12;n;Silver:#D1D5DB;Processor|6 cores / 12 threads|Socket AM5|Up to 5.3 GHz|105W TDP
MSI MAG B650 Tomahawk WiFi;MSI;pc-components;199;229;4.6;54;6;;Black:#111827;Motherboard|ATX, AM5|PCIe 5.0|DDR5 up to 6400MHz|WiFi 6E, 2.5G LAN
Spigen Ultra Hybrid Case for iPhone 15;Spigen;phone-accessories;19;24;4.6;180;80;;Clear:#E5E7EB,Black:#111827;Phone Case|iPhone 15|Crystal-clear TPU + PC|Air Cushion Technology|Clear
Belkin Tempered Glass Screen Protector;Belkin;phone-accessories;15;19;4.4;97;70;n;Clear:#E5E7EB;Screen Protector|iPhone 15 / 15 Pro|Tempered glass|Easy-align tray|Clear
Logitech C920 HD Pro Webcam;Logitech;computer-accessories;69;89;4.6;240;32;b;Black:#111827;Webcam|Windows, macOS|Plastic|1080p 30fps, dual microphones|Black
Anker 7-in-1 USB-C Hub;Anker;computer-accessories;39;49;4.5;166;50;f;Gray:#6B7280;USB-C Hub|USB-C laptops|Aluminum|4K HDMI, SD/microSD, USB-A x2|Gray
Targus 15.6" Laptop Backpack;Targus;computer-accessories;35;45;4.4;73;38;;Black:#111827,Navy:#1E3A8A;Backpack|Laptops up to 15.6"|Water-resistant polyester|Padded laptop compartment|Black
Anker 735 GaN 65W Charger;Anker;chargers;45;59;4.7;190;44;fb;White:#F8FAFC,Black:#111827;65W max|2x USB-C, 1x USB-A|PD 3.0, PPS|100-240V|GaNPrime technology
Apple 20W USB-C Power Adapter;Apple;chargers;19;19;4.6;260;55;b;White:#F8FAFC;20W|1x USB-C|USB Power Delivery|100-240V|Fast charging for iPhone
Anker PowerCore 20000mAh Power Bank;Anker;chargers;39;49;4.5;215;31;n;Black:#111827;20000 mAh|USB-C + 2x USB-A|PowerIQ 3.0|Input 18W|Dual-device charging
Anker USB-C to Lightning Cable 1.8m;Anker;cables;15;19;4.6;250;90;;White:#F8FAFC,Black:#111827;USB-C to Lightning|1.8 m|USB 2.0 (480 Mbps)|Nylon braided|MFi certified
Ugreen HDMI 2.1 Cable 2m;Ugreen;cables;12;16;4.4;130;75;n;Black:#111827;HDMI 2.1|2 m|48 Gbps|Braided nylon|8K@60Hz, 4K@120Hz
Samsung 980 Pro 1TB NVMe SSD;Samsung;storage;99;129;4.8;275;27;fb;Black:#111827;NVMe SSD|1 TB|PCIe 4.0 x4|7,000 MB/s|5,000 MB/s
SanDisk Extreme Portable SSD 1TB;SanDisk;storage;89;119;4.7;310;36;b;Black:#111827;Portable SSD|1 TB|USB 3.2 Gen 2|1,050 MB/s|1,000 MB/s
WD Blue 2TB Hard Drive;WD;storage;59;69;4.4;156;29;;Blue:#2563EB;HDD|2 TB|SATA III 6 Gb/s|Up to 180 MB/s|5400 RPM
`

export function buildProducts() {
  const now = Date.now()
  return ROWS.trim().split('\n').map((line, i) => {
    const [name, brand, category, price, orig, rating, reviews, stock, flags, colors, specs] = line.split(';')
    const id = i + 1
    const labels = LABELS[category]
    const w = WARRANTY[category] || 1
    return {
      id, name, brand, category,
      description: `${name} by ${brand}. ${BLURB[category]} Backed by official TechCam warranty and fast delivery across Cambodia.`,
      price: +price, originalPrice: +orig, discount: discountPct(+price, +orig),
      images: imagesFor(category, id, brand),
      rating: +rating, reviewCount: +reviews, stock: +stock, lowStockThreshold: 5,
      warranty: `${w} Year${w > 1 ? 's' : ''} Official Warranty`,
      specifications: Object.fromEntries(specs.split('|').map((v, j) => [labels[j], v])),
      colors: colors.split(',').map((c) => { const [n, hex] = c.split(':'); return { name: n, hex } }),
      featured: flags.includes('f'), bestSelling: flags.includes('b'), newArrival: flags.includes('n'),
      sold: Math.round(+reviews * 3.2 + (flags.includes('b') ? 200 : 0)),
      createdAt: new Date(now - (flags.includes('n') ? 1 + (i % 20) : 45 + i * 3) * 864e5).toISOString()
    }
  })
}
