# TechCam Online Store

A bilingual (English / Khmer) online store for tech products such as laptops, monitors, keyboards and PC parts, built by a team of 7 members. It has a customer storefront and an admin panel.

Live demo: https://tech-cam-online-store.vercel.app

> This is a demo project. All data (products, cart, orders, users) is saved in the browser's `localStorage`. There is no real backend and no real payment.

## Tech Stack

- [Vue 3](https://vuejs.org/) (Composition API, `<script setup>`)
- [Vite 5](https://vitejs.dev/)
- [Vue Router 4](https://router.vuejs.org/)
- [Pinia](https://pinia.vuejs.org/) (state stores)
- [Tailwind CSS 3](https://tailwindcss.com/) with PostCSS and Autoprefixer
- [lucide-vue-next](https://lucide.dev/) (icons)
- `localStorage` for all data (keys start with `techcam:`)
- `@supabase/supabase-js` is installed, but only an unrouted page (`ResetPasswordView`) uses it. The shop does not need it to run.

## Features

### Customer storefront
- Home page with Hero Slider, Promo Banners, Brands, Why Choose Us, Reviews and Newsletter
- Shop page with search, filters (category, brand, price range) and sorting (featured, price low/high and more)
- Categories page and Product Details page (gallery, colors, price, rating, stock badge)
- Shopping Cart (add, remove, change quantity, totals) and Wishlist
- Register, Login, Forgot Password
- My Profile, Account Settings, My Orders and Order Details with timeline
- Checkout with delivery options (standard / express, free shipping above a threshold), cash on delivery and order confirmation
- English and Khmer language switch, announcement bar, toast messages, loading skeletons
- Responsive design (mobile and desktop)

### Admin panel (`/admin`)
- Dashboard with sales chart
- Products (add, edit, delete, image upload, CSV import)
- Categories, Brands and Banners
- Orders list and Order Details (change order status and payment status)
- Inventory (stock levels)
- Settings (language, currency, exchange rate, delivery fees, store contact details, announcements)

### First visit
On the first visit, `autoSeed` loads the bundled catalog (`public/catalog/products.csv`, photos and logos) into `localStorage`. After that it does not touch your data again, so products you edit or delete do not come back.

## Getting Started

### Requirements

- [Node.js](https://nodejs.org/) 18 or newer
- [Git](https://git-scm.com/)

### Installation

```
git clone https://github.com/ThearithL/TechCam-online-store.git
cd TechCam-online-store
npm install
npm run dev
```

Open the link shown in the terminal, usually `http://localhost:5173`.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the project for production (`dist/`) |
| `npm run preview` | Preview the production build |

### Environment variables (optional)

Create a `.env` file only if you use the Supabase client. It is ignored by Git and must never be committed.

```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

## Project Structure

```
TechCam-online-store/
├── public/
│   ├── catalog/           # products.csv, photos, logos (auto-seeded on first visit)
│   ├── category-icons/
│   └── data/
├── scripts/
│   └── build-manifest.mjs # Builds an image manifest from public/products
├── src/
│   ├── components/
│   │   ├── admin/         # AdminNav, ImageUploader, SalesChart
│   │   ├── cart/          # CartItem, CartSummary
│   │   ├── checkout/      # OrderSummary
│   │   ├── common/        # Buttons, Modal, Drawer, Toast, Pagination, FormField...
│   │   ├── home/          # HeroSlider, PromoBanners, BrandsSection, ReviewsSection...
│   │   ├── layout/        # CustomerLayout, AdminLayout, AuthLayout, header, footer, navigation
│   │   ├── orders/        # OrderDetailBody, OrderTimeline
│   │   └── product/       # ProductCard, ProductGrid, ProductFilter, ProductGallery...
│   ├── composables/       # useAdminGuard, useI18n, useToast, useShopActions...
│   ├── data/              # Sample data (products, categories, orders, reviews, users)
│   ├── i18n/              # en.js and km.js translations
│   ├── lib/               # Supabase client
│   ├── router/            # index.js (routes and guards)
│   ├── services/          # Data access on top of localStorage (products, cart, orders...)
│   ├── stores/            # Pinia stores (auth, cart, products, orders, settings...)
│   ├── styles/            # main.css (Tailwind)
│   ├── utils/             # storage, pricing, validators, seed, images...
│   ├── views/             # One folder per page group
│   ├── App.vue
│   └── main.js
├── index.html
├── package.json
├── tailwind.config.js
├── vercel.json            # Sends all URLs to index.html (SPA)
└── vite.config.js
```

## How It Works

1. `main.js` runs `autoSeed()`, then creates the Vue app with Pinia and the router.
2. `router/index.js` maps URLs to views and sets a layout (`customer`, `auth` or `admin`) in each route's `meta`.
3. Views call **stores** (Pinia), and stores call **services**. Services read and write `localStorage` through `utils/storage.js` and validate every record.
4. Translations come from `useI18n()`, which reads the language from the settings store.

## Routes

| Page | Route | Login needed |
| --- | --- | --- |
| Home | `/` | No |
| Shop | `/shop` | No |
| Categories | `/categories` | No |
| Product Details | `/product/:id` | No |
| Cart | `/cart` | No |
| Wishlist | `/wishlist` | No |
| About, Contact | `/about`, `/contact` | No |
| Login, Register, Forgot Password | `/login`, `/register`, `/forgot-password` | Guests only |
| Checkout | `/checkout` | Yes |
| Order Success | `/order-success/:orderId` | Yes |
| My Profile, Account Settings | `/account`, `/account/settings` | Yes |
| My Orders, Order Details | `/orders`, `/orders/:id` | Yes |
| Admin login | `/admin/login` | No |
| Admin Dashboard | `/admin` | Admin |
| Admin Products, Brands, Banners, Categories, Inventory, Settings | `/admin/products`, `/admin/brands`, `/admin/banners`, `/admin/categories`, `/admin/inventory`, `/admin/settings` | Admin |
| Admin Orders, Order Details | `/admin/orders`, `/admin/orders/:id` | Admin |
| Not Found (404) | any other URL | No |

## Orders

- Order statuses: `pending`, `confirmed`, `processing`, `shipped`, `delivered`, `cancelled`
- Payment statuses: `unpaid`, `paid`
- When an order is placed, stock is checked again and then deducted. If saving the stock fails, the order is rolled back.

## Important Notes

- **Not secure by design.** Login is simulated in the browser. The admin account is defined in `src/stores/auth.js` and is readable by anyone who opens the site's JavaScript. Change it before you deploy, and use a real backend for a real store.
- The admin session is kept in memory only, so the admin login is asked again after a refresh or after leaving the admin area.
- Data is stored per browser. Two visitors, or two devices, do not share products, carts or orders.
- Do not commit `.env` or `dist/`. Both are listed in `.gitignore`.

## Team

| Member | Role | Responsibility |
| --- | --- | --- |
| 1 | Team Leader | Project plan, GitHub repo, router setup, merging code, deployment |
| 2 | UI/UX Designer | Logo, colors, fonts, Figma design |
| 3 | Homepage Developer | Homepage, Navbar, Hero Banner, Footer |
| 4 | Product Developer | Shop page, Product Card, Search, Product Details |
| 5 | Shopping Cart Developer | Cart, Wishlist, localStorage |
| 6 | Customer & Checkout Developer | Login, Register, My Account, Checkout |
| 7 | Tester & Documentation | Testing report, documentation, screenshots |

## Git Workflow

1. Pull the latest code before you start working:

   ```
   git pull origin main
   ```

2. Create your own branch:

   ```
   git checkout -b member-3-home
   ```

3. Work only on your own files to avoid conflicts.
4. Commit and push your branch:

   ```
   git add .
   git commit -m "Add homepage hero banner"
   git push origin member-3-home
   ```

5. Open a Pull Request on GitHub. The Team Leader reviews and merges it.
