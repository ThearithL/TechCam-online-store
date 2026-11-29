import {
  Server, Laptop, Smartphone, Tablet, Monitor, Keyboard, Mouse, Headphones, Speaker, Cpu, Plug, Usb,
  BatteryCharging, Cable, HardDrive, Package, Camera, Watch, Gamepad2, Printer, Wifi, Tv, Mic, Webcam,
  MemoryStick, Router, Shield, Lightbulb, Briefcase
} from 'lucide-vue-next'

// Automatic icon: the first keyword found in the category slug/name wins (order matters: specific first).
// Unknown categories fall back to a generic package icon. Add a line here for new product types.
const RULES = [
  [['headphone', 'headset', 'earphone', 'earbud', 'airpod'], Headphones],
  [['phone-acc', 'phone acc', 'case', 'cover', 'protector'], Plug],
  [['smartphone', 'phone', 'mobile', 'iphone'], Smartphone],
  [['tablet', 'ipad'], Tablet],
  [['laptop', 'notebook', 'macbook'], Laptop],
  [['desktop', 'server', 'workstation'], Server],
  [['monitor', 'display', 'screen'], Monitor],
  [['tv', 'television'], Tv],
  [['keyboard'], Keyboard],
  [['mouse', 'mice'], Mouse],
  [['speaker', 'audio', 'soundbar'], Speaker],
  [['microphone', 'mic'], Mic],
  [['webcam'], Webcam],
  [['camera', 'photo'], Camera],
  [['watch', 'wearable', 'band'], Watch],
  [['game', 'gaming', 'console', 'controller'], Gamepad2],
  [['printer', 'scanner'], Printer],
  [['router', 'network', 'modem'], Router],
  [['wifi', 'wireless'], Wifi],
  [['ram', 'memory'], MemoryStick],
  [['storage', 'ssd', 'hdd', 'drive', 'disk', 'flash'], HardDrive],
  [['component', 'cpu', 'processor', 'gpu', 'graphic', 'motherboard'], Cpu],
  [['charger', 'battery', 'power'], BatteryCharging],
  [['cable', 'adapter', 'hub', 'dock'], Cable],
  [['usb'], Usb],
  [['bag', 'backpack', 'sleeve'], Briefcase],
  [['security', 'protect'], Shield],
  [['light', 'lamp', 'smart-home'], Lightbulb],
  [['accessor'], Usb]
]

export const iconFor = (slug = '', name = '') => {
  const text = `${slug} ${name}`.toLowerCase()
  const hit = RULES.find(([keys]) => keys.some(k => text.includes(k)))
  return hit ? hit[1] : Package
}