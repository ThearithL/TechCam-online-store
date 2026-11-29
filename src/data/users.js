// DEMO ONLY: plain-text passwords in localStorage are insecure by design.
export const buildUsers = () => [
  { id: 1, name: 'Demo Customer', email: 'demo@techcam.com', phone: '012345678', password: 'demo1234', role: 'customer', address: { province: 'Phnom Penh', district: 'Chamkar Mon', line: '#12, Street 51' }, createdAt: new Date().toISOString() },
  { id: 2, name: 'TechCam Admin', email: 'admin@techcam.com', phone: '012000000', password: 'admin1234', role: 'admin', address: { province: 'Phnom Penh', district: 'Daun Penh', line: 'TechCam HQ' }, createdAt: new Date().toISOString() },
  { id: 3, name: 'Sokha Kim', email: 'sokha@example.com', phone: '097111222', password: 'demo1234', role: 'customer', address: { province: 'Siem Reap', district: 'Siem Reap', line: 'Sala Kamreuk' }, createdAt: new Date().toISOString() },
  { id: 4, name: 'Dara Vuth', email: 'dara@example.com', phone: '096333444', password: 'demo1234', role: 'customer', address: { province: 'Battambang', district: 'Battambang', line: 'Street 3' }, createdAt: new Date().toISOString() }
]
