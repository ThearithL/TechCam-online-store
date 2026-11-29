export const req = (v) => String(v ?? '').trim().length > 0
export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || '').trim())
// Cambodian numbers: +855 or leading 0, 8-9 digits after
export const isPhone = (v) => /^(\+855|0)[1-9]\d{7,8}$/.test(String(v || '').replace(/[\s-]/g, ''))
