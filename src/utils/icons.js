import { Server, Laptop, Smartphone, Tablet, Monitor, Keyboard, Mouse, Headphones, Speaker, Cpu, Plug, Usb, BatteryCharging, Cable, HardDrive, Package } from 'lucide-vue-next'
export const categoryIcons = {
  desktops: Server, laptops: Laptop, smartphones: Smartphone, tablets: Tablet, monitors: Monitor, keyboards: Keyboard,
  mouse: Mouse, headphones: Headphones, speakers: Speaker, 'pc-components': Cpu, 'phone-accessories': Plug,
  'computer-accessories': Usb, chargers: BatteryCharging, cables: Cable, storage: HardDrive
}
export const iconFor = (id) => categoryIcons[id] || Package
