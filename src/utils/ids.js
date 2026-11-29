export function newOrderId(existing = []) {
  const d = new Date().toISOString().slice(0, 10).replace(/-/g, '')
  let id
  do { id = `TC-${d}-${Math.floor(1000 + Math.random() * 9000)}` } while (existing.includes(id))
  return id
}
