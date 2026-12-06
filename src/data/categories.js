import { categoryImage } from '@/utils/images'
const C = [
  ['desktops', 'Desktop Computers', 'កុំព្យូទ័រលើតុ', 'Powerful tower and all-in-one PCs for home and office.'],
  ['laptops', 'Laptops', 'កុំព្យូទ័រយួរដៃ', 'Gaming, student and business laptops from top brands.'],
  ['smartphones', 'Smartphones', 'ស្មាតហ្វូន', 'Latest iPhone, Samsung, Xiaomi and OPPO phones.'],
  ['tablets', 'Tablets', 'ថេប្លេត', 'Tablets for learning, drawing and entertainment.'],
  ['monitors', 'Monitors', 'ម៉ូនីទ័រ', 'Gaming and productivity displays in every size.'],
  ['keyboards', 'Keyboards', 'ក្តារចុច', 'Mechanical and wireless keyboards.'],
  ['mouse', 'Mouse', 'កណ្តុរ', 'Wireless, ergonomic and gaming mice.'],
  ['headphones', 'Headphones', 'កាស', 'Noise-cancelling, wireless and gaming headsets.'],
  ['speakers', 'Speakers', 'ឧបករណ៍បំពងសំឡេង', 'Bluetooth and desktop speakers.'],
  ['pc-components', 'PC Components', 'គ្រឿងបន្លាស់កុំព្យូទ័រ', 'GPUs, CPUs, RAM and motherboards for custom builds.'],
  ['phone-accessories', 'Phone Accessories', 'គ្រឿងបន្លាស់ទូរសព្ទ', 'Cases, protectors and more for your phone.'],
  ['computer-accessories', 'Computer Accessories', 'គ្រឿងបន្ថែមកុំព្យូទ័រ', 'Webcams, hubs, bags and everyday add-ons.'],
  ['chargers', 'Chargers', 'ឧបករណ៍សាក', 'Fast chargers and power banks.'],
  ['cables', 'Cables', 'ខ្សែ', 'USB-C, Lightning and HDMI cables.'],
  ['storage', 'Storage Devices', 'ឧបករណ៍ផ្ទុកទិន្នន័យ', 'SSDs, portable drives and hard disks.']
]
export const buildCategories = () => C.map(([id, en, km, d], i) => ({ id, slug: id, name: { en, km }, description: { en: d }, image: categoryImage(id, i) }))
