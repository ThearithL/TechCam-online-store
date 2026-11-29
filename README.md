# TechCam: Technology for Everyone.

A frontend-only e-commerce demo store for computers, laptops, smartphones and accessories in Cambodia.
Built with **Vue 3 + Vite + JavaScript + Tailwind CSS + Pinia + Vue Router + Lucide Vue Next**.
No backend, no database, no real payments, no real authentication. Everything persists in `localStorage`.

## Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # preview the production build
```

## Demo accounts (simulated, NOT secure)

| Role     | Email               | Password  | Where        |
|----------|---------------------|-----------|--------------|
| Customer | demo@techcam.com    | demo1234  | `/login`     |
| Admin    | admin@techcam.com   | admin1234 | `/admin/login` (not linked from the customer site) |

Admin → Settings → **Reset  data** restores the original sample data.

## What is included

- **Customer site:** Home (auto-playing hero), Shop (URL-synced filters, search, sort, pagination), Categories, Product details, Cart, Wishlist, 3-step Checkout, Order success, Login / Register / Forgot password, Account (profile + settings), Order history + detail, About, Contact, 404.
- **Admin (`/admin`):** Dashboard (stats, SVG sales chart, popular products, recent orders), Products CRUD, Categories CRUD, Orders (status updates, cancel), Inventory (inline stock, low/out-of-stock), Settings (exchange rate, delivery fees).
- **Languages:** English and Khmer (UI text). **Currencies:** USD and KHR (display conversion, orders stored in USD).
- ~50 mock products in 15 categories, seeded users and 6 orders covering every status.

## Architecture

- `src/stores/`: Pinia stores: `products`, `categories`, `cart`, `wishlist`, `auth`, `orders`, `admin`, `settings`.
- Cart and wishlist store only ids/quantities. Prices, names and stock are always read from the product store, so admin edits reach customer pages immediately and totals are recomputed (`src/utils/pricing.js`).
- Stock is validated when adding to cart, in the cart, and again when placing an order. A successful order decrements stock; cancelling restores it.
- `src/utils/storage.js` is the single localStorage wrapper (keys prefixed `techcam:`). `src/utils/seed.js` seeds data on first load.
- Product images are generated SVG illustrations (`src/utils/images.js`). To use real photos, put files in `public/products/` and paste their paths (e.g. `/products/a.jpg`) in Admin → Products → Image URLs.

## Real product photos

Put photos in `public/products/` named after the product (see `public/products/README.md` for the exact file name of every product). `npm run dev` and `npm run build` pick them up automatically; products without photos keep a generated illustration. Photos uploaded through Admin are never overwritten.

The sample prices and specs are illustrative, not a live price list. Update them in Admin or in `src/data/products.js` before going live.

## Honest limitations

- **Authentication and admin protection are simulated.** Passwords are stored in plain text in localStorage and route guards run in the browser. This is not production security.
- Payments are demo only. Newsletter and contact messages are saved only in this browser.
- Product descriptions, reviews and admin screens are English only. The customer UI is translated to Khmer. Please have a native speaker review the Khmer text.
- Fonts (Inter, Noto Sans Khmer) load from Google Fonts in `index.html`. To self-host, download the `woff2` files into `public/fonts/` and replace the `<link>` with `@font-face` rules.
- Social links point to the networks' home pages. Replace them with TechCam's real profiles.
- Clearing browser data wipes the demo data.
