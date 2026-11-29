// Deterministic DEMO reviews generated from product id.
const NAMES = ['Sokha Kim', 'Dara Vuth', 'Sophea Chan', 'Vannak Sok', 'Srey Neath', 'Bopha Lim', 'Rithy Heng', 'Chantha Pich', 'Visal Ou', 'Maly Sao']
const TEXT = [
  [5, 'Excellent quality and fast delivery to Phnom Penh. Exactly as described.'],
  [5, 'Great value for the price. Very happy with this purchase.'],
  [4, 'Works well. Packaging was good and the warranty card was included.'],
  [4, 'Good product. Delivery took two days.'],
  [5, 'Best price I found in Cambodia. Would buy again.'],
  [3, 'Decent, but I expected slightly better build quality.']
]
export function reviewsFor(id) {
  return Array.from({ length: 5 }, (_, i) => {
    const [rating, comment] = TEXT[(id * 3 + i * 5) % TEXT.length]
    return { id: `${id}-${i}`, author: NAMES[(id + i * 3) % NAMES.length], rating, comment, date: new Date(Date.now() - (((id * 7 + i * 23) % 120) + 3) * 864e5).toISOString() }
  })
}
