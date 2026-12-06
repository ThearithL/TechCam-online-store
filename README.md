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
=======
# 🖥️ TechCam Online Store

### Your Trusted Technology Shopping Experience

A modern, responsive, bilingual (English 🇬🇧 / Khmer 🇰🇭) e-commerce website for technology products, including laptops, desktop PCs, monitors, keyboards, mice, smartphones, and computer accessories.

Built with **Vue 3**, **Vite**, **Pinia**, and **Tailwind CSS** by a team of 7 members.

\<p align="center">
&#x20; \<a href="[https://tech-cam-online-store.vercel.app](https://tech-cam-online-store.vercel.app)">
&#x20;   \<img src="[https://img.shields.io/badge/Live%20Demo-Visit%20Website-2563EB?style=for-the-badge&logo=vercel&logoColor=white](https://img.shields.io/badge/Live%20Demo-Visit%20Website-2563EB?style=for-the-badge\&logo=vercel\&logoColor=white)" alt="Live Demo">
&#x20; \</a>
&#x20; \<a href="[https://github.com/ThearithL/TechCam-online-store](https://github.com/ThearithL/TechCam-online-store)">
&#x20;   \<img src="[https://img.shields.io/badge/GitHub-Source%20Code-181717?style=for-the-badge&logo=github](https://img.shields.io/badge/GitHub-Source%20Code-181717?style=for-the-badge\&logo=github)" alt="GitHub">
&#x20; \</a>
\</p>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Live Demo](#-live-demo)
- [Tech Stack](#-tech-stack)
- [Features](#-features)
- [Project Screenshots](#-project-screenshots)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Project Structure](#-project-structure)
- [How It Works](#-how-it-works)
- [Application Routes](#-application-routes)
- [Order Management](#-order-management)
- [Data Storage](#-data-storage)
- [Important Notes](#-important-notes)
- [Team Members](#-team-members)
- [Git Workflow](#-git-workflow)
- [Future Improvements](#-future-improvements)

---

## 🌟 Overview

**TechCam Online Store** is a technology e-commerce web application designed to provide customers with a convenient and user-friendly online shopping experience.

The application includes two main sections:

1. **Customer Storefront** – Customers can browse products, search, filter, manage their shopping cart, place orders, and manage their accounts.
2. **Admin Dashboard** – Administrators can manage products, categories, brands, banners, inventory, orders, and store settings.

The website supports both English and Khmer languages and provides a responsive interface for desktop, tablet, and mobile devices.

> **Project Type:** Academic / Team Development Project
> **Team Size:** 7 Members
> **Data Storage:** Browser LocalStorage
> **Backend:** Not implemented

## 🚀 Live Demo

| Item              | Link                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------ |
| Live Website      | [https://tech-cam-online-store.vercel.app](https://tech-cam-online-store.vercel.app)                   |
| GitHub Repository | [https://github.com/ThearithL/TechCam-online-store](https://github.com/ThearithL/TechCam-online-store) |
| Admin Panel       | `/admin`                                                                                               |

---

## 🛠️ Tech Stack

The project uses modern frontend technologies to build a responsive and maintainable application.

| Technology      | Purpose                           |
| --------------- | --------------------------------- |
| Vue 3           | Frontend framework                |
| Vite 5          | Development server and build tool |
| Vue Router 4    | Page navigation and routing       |
| Pinia           | State management                  |
| Tailwind CSS 3  | UI styling                        |
| PostCSS         | CSS processing                    |
| Autoprefixer    | CSS browser compatibility         |
| Lucide Vue Next | Icons                             |
| LocalStorage    | Browser-based data storage        |
| JavaScript      | Application programming language  |

### Architecture

- **Composition API:** Organizes component logic.
- **`<script setup>`:** Simplifies Vue component development.
- **Pinia Stores:** Manages application state.
- **Services:** Handles data access and business logic.
- **LocalStorage:** Persists application data in the browser.

**Note:** `@supabase/supabase-js` is installed as a dependency, but the main shopping application does not require Supabase. An unrouted `ResetPasswordView` currently uses it.

---

## ✨ Features

### 🛍️ 1. Customer Storefront

| Feature           | Description                                                       |
| ----------------- | ----------------------------------------------------------------- |
| Homepage          | Hero slider, promotional banners, brands, reviews, and newsletter |
| Product Shop      | Browse all available products                                     |
| Search            | Search products by name                                           |
| Filters           | Filter by category, brand, and price                              |
| Sorting           | Featured, price low-to-high, price high-to-low, and more          |
| Categories        | Browse products by category                                       |
| Product Details   | Images, colors, prices, ratings, and stock information            |
| Shopping Cart     | Add, remove, and update product quantities                        |
| Wishlist          | Save favorite products                                            |
| Responsive Design | Optimized for desktop, tablet, and mobile                         |

### 👤 2. Customer Account

- User registration and login
- Forgot password page
- My Profile
- Account Settings
- My Orders
- Order Details
- Order status timeline
- Customer account management

### 💳 3. Checkout & Orders

- Shopping cart summary
- Delivery options:
  - Standard Delivery
  - Express Delivery
- Free shipping above a configured threshold
- Cash on Delivery (COD)
- Order confirmation
- Order history
- Order tracking timeline

### 🌐 4. Language & User Experience

- English language support
- Khmer language support
- Language switching
- Announcement bar
- Toast notifications
- Loading skeletons
- Responsive navigation
- Mobile-friendly layout

### 🔐 5. Admin Dashboard

The admin panel provides management tools for store operations.

| Module     | Functionality                                    |
| ---------- | ------------------------------------------------ |
| Dashboard  | Sales chart and overview                         |
| Products   | Add, edit, delete, upload images, and import CSV |
| Categories | Manage product categories                        |
| Brands     | Manage product brands                            |
| Banners    | Manage promotional banners                       |
| Orders     | View and manage customer orders                  |
| Inventory  | Monitor product stock levels                     |
| Settings   | Configure store information and preferences      |

**Admin Order Management:**

- Update order status
- Update payment status
- View order details
- Monitor customer orders

**Store Settings:**

- Language
- Currency
- Exchange rate
- Delivery fees
- Store contact information
- Announcement messages

---

## 📸 Project Screenshots

Add your actual project screenshots here.

```text
screenshots/
├── homepage.png
├── shop.png
├── product-details.png
├── shopping-cart.png
├── checkout.png
├── login.png
├── admin-dashboard.png
├── admin-products.png
└── admin-orders.png
```

Example:

```markdown
![Homepage](screenshots/homepage.png)
![Shop Page](screenshots/shop.png)
![Admin Dashboard](screenshots/admin-dashboard.png)
```

---

## ⚙️ Getting Started

Follow these steps to run TechCam Online Store on your local computer.

### 1. Requirements

Make sure you have installed:

- [Node.js](https://nodejs.org/) (Version 18 or newer)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/) (Recommended)

### 2. Clone the Repository

```bash
git clone https://github.com/ThearithL/TechCam-online-store.git
```

### 3. Open the Project Folder

```bash
cd TechCam-online-store
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Run Development Server

```bash
npm run dev
```

### 6. Open in Browser

Visit:

```text
http://localhost:5173
```

### 📦 Available Scripts

| Command           | Description                  |
| ----------------- | ---------------------------- |
| `npm run dev`     | Start development server     |
| `npm run build`   | Build production application |
| `npm run preview` | Preview production build     |

---

## 🔑 Environment Variables

The main shopping application does not require environment variables.

However, if you use the Supabase client, create a `.env` file in the project root:

```env
>>>>>>> 6620579 (Update Readme)
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

<<<<<<< HEAD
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
=======
**Security Notes:**

- Never commit `.env` files to GitHub.
- Never expose Supabase service role keys in frontend code.
- `.env` is already listed in `.gitignore`.

---

## 📁 Project Structure

```text
TechCam-online-store/
│
├── public/
│   ├── catalog/
│   │   ├── products.csv
│   │   ├── photos/
│   │   └── logos/
│   ├── category-icons/
│   └── data/
│
├── scripts/
│   └── build-manifest.mjs
│
├── src/
│   ├── components/
│   │   ├── admin/
│   │   ├── cart/
│   │   ├── checkout/
│   │   ├── common/
│   │   ├── home/
│   │   ├── layout/
│   │   ├── orders/
│   │   └── product/
│   │
│   ├── composables/
│   ├── data/
│   ├── i18n/
│   ├── lib/
│   ├── router/
│   ├── services/
│   ├── stores/
│   ├── styles/
│   ├── utils/
│   ├── views/
│   │
│   ├── App.vue
│   └── main.js
│
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
├── vercel.json
└── .gitignore
```

### Folder Responsibilities

| Folder         | Responsibility                           |
| -------------- | ---------------------------------------- |
| `components/`  | Reusable UI components                   |
| `composables/` | Reusable Vue Composition API logic       |
| `data/`        | Initial sample data                      |
| `i18n/`        | English and Khmer translations           |
| `lib/`         | External library configurations          |
| `router/`      | Application routes and navigation guards |
| `services/`    | LocalStorage data operations             |
| `stores/`      | Pinia state management                   |
| `styles/`      | Global CSS and Tailwind styles           |
| `utils/`       | Helper functions and validation          |
| `views/`       | Application pages                        |

---

## 🔄 How It Works

The application follows a layered frontend architecture.

```text
          User Interface
                |
                v
          Vue Components
                |
                v
             Views
                |
                v
          Pinia Stores
                |
                v
             Services
                |
                v
          LocalStorage
                |
                v
          Browser Storage
```

### Application Initialization

1. `main.js` executes `autoSeed()`.
2. Initial catalog data is loaded if the browser has not been seeded.
3. Vue application is created.
4. Pinia is registered for state management.
5. Vue Router is registered for navigation.
6. The application renders the selected page.

### Data Flow

- Components display data and handle user interactions.
- Views communicate with Pinia stores.
- Stores call services to perform data operations.
- Services read and write data through `utils/storage.js`.
- Data is persisted in browser LocalStorage.

### Automatic Catalog Initialization

On the first visit, `autoSeed()` loads the bundled catalog from:

```text
public/catalog/
```

After initialization, existing user data is preserved. Editing or deleting products does not automatically restore the deleted products.

---

## 🧭 Application Routes

### Customer Pages

| Page            | Route          | Authentication |
| --------------- | -------------- | -------------- |
| Home            | `/`            | Not required   |
| Shop            | `/shop`        | Not required   |
| Categories      | `/categories`  | Not required   |
| Product Details | `/product/:id` | Not required   |
| Shopping Cart   | `/cart`        | Not required   |
| Wishlist        | `/wishlist`    | Not required   |
| About           | `/about`       | Not required   |
| Contact         | `/contact`     | Not required   |

### Authentication Pages

| Page            | Route              | Access      |
| --------------- | ------------------ | ----------- |
| Login           | `/login`           | Guests only |
| Register        | `/register`        | Guests only |
| Forgot Password | `/forgot-password` | Guests only |

### Customer Account Pages

| Page             | Route                     | Access   |
| ---------------- | ------------------------- | -------- |
| Checkout         | `/checkout`               | Customer |
| Order Success    | `/order-success/:orderId` | Customer |
| My Profile       | `/account`                | Customer |
| Account Settings | `/account/settings`       | Customer |
| My Orders        | `/orders`                 | Customer |
| Order Details    | `/orders/:id`             | Customer |

### Admin Pages

| Page          | Route               | Access |
| ------------- | ------------------- | ------ |
| Admin Login   | `/admin/login`      | Guests |
| Dashboard     | `/admin`            | Admin  |
| Products      | `/admin/products`   | Admin  |
| Brands        | `/admin/brands`     | Admin  |
| Banners       | `/admin/banners`    | Admin  |
| Categories    | `/admin/categories` | Admin  |
| Inventory     | `/admin/inventory`  | Admin  |
| Orders        | `/admin/orders`     | Admin  |
| Order Details | `/admin/orders/:id` | Admin  |
| Settings      | `/admin/settings`   | Admin  |

**Additional Route:** Any unmatched URL displays the 404 Not Found page.

---

## 📦 Order Management

### Order Status

| Status       | Description              |
| ------------ | ------------------------ |
| `pending`    | Order has been placed    |
| `confirmed`  | Order has been confirmed |
| `processing` | Order is being prepared  |
| `shipped`    | Order has been shipped   |
| `delivered`  | Order has been delivered |
| `cancelled`  | Order has been cancelled |

### Payment Status

| Status   | Description                     |
| -------- | ------------------------------- |
| `unpaid` | Payment has not been completed  |
| `paid`   | Payment has been marked as paid |

### Stock Management

When a customer places an order:

1. The system checks product availability.
2. Stock is checked again before order placement.
3. Available stock is deducted.
4. The order is saved.
5. If saving stock fails, the order operation is rolled back.

---

## 💾 Data Storage

TechCam uses browser `localStorage` instead of a backend database.

All application data is stored locally using keys beginning with:

```text
techcam:
```

### Stored Data

- Products
- Categories
- Brands
- Shopping cart
- Wishlist
- Customer accounts
- Orders
- Store settings
- Other application data

### Important Characteristics

| Item           | Current Implementation            |
| -------------- | --------------------------------- |
| Database       | None                              |
| Backend API    | None                              |
| Storage        | Browser LocalStorage              |
| Authentication | Simulated frontend authentication |
| Payment        | Cash on Delivery simulation       |
| Data Sharing   | Not shared between browsers       |
| Persistence    | Remains in browser until cleared  |

---

## ⚠️ Important Notes & Limitations

This project is designed as a frontend demonstration, not a production-ready e-commerce system.

### Security

- Authentication is simulated in the browser.
- The admin account is defined in `src/stores/auth.js`.
- Frontend JavaScript can be inspected by visitors.
- Admin access guards are not a replacement for server-side authorization.

### Data Limitations

- Data belongs to the current browser.
- Different devices do not share products, accounts, carts, or orders.
- Clearing browser storage may remove saved application data.
- There is no centralized database or backup.

### Payment Limitations

- Cash on Delivery is simulated.
- No real payment gateway is connected.
- No actual financial transactions are processed.

### Admin Session

The admin session is kept in memory only. Refreshing the page or leaving the admin area requires logging in again.

> **Important:** Do not use the current authentication and storage implementation for a real online business without adding a secure backend, database, and server-side authorization.

---

## 👨‍💻 Team Members

This project was developed collaboratively by a team of seven members.

| # | Role                          | Responsibilities                                                            |
| - | ----------------------------- | --------------------------------------------------------------------------- |
| 1 | Team Leader                   | Project planning, GitHub repository, router setup, code merging, deployment |
| 2 | UI/UX Designer                | Logo, color palette, typography, Figma design                               |
| 3 | Homepage Developer            | Homepage, Navbar, Hero Banner, Footer                                       |
| 4 | Product Developer             | Shop, Product Cards, Search, Product Details                                |
| 5 | Shopping Cart Developer       | Shopping Cart, Wishlist, LocalStorage                                       |
| 6 | Customer & Checkout Developer | Login, Register, My Account, Checkout                                       |
| 7 | Tester & Documentation        | Testing, documentation, screenshots                                         |

---

## 🌿 Git Workflow

To keep development organized, each team member should work on their own branch.

### 1. Clone Repository

```bash
git clone https://github.com/ThearithL/TechCam-online-store.git
cd TechCam-online-store
```

### 2. Get Latest Changes

```bash
git pull origin main
```

### 3. Create Your Own Branch

Example for Member 3:

```bash
git checkout -b member-3-home
```

### 4. Work on Your Assigned Files

Avoid modifying another member's files unless coordinated with the team.

### 5. Commit Your Changes

```bash
git add .
git commit -m "Add homepage hero banner"
```

### 6. Push Your Branch

```bash
git push origin member-3-home
```

### 7. Create Pull Request

1. Open the GitHub repository.
2. Select your pushed branch.
3. Click **Compare & Pull Request**.
4. Describe your changes.
5. Submit the Pull Request.
6. The Team Leader reviews and merges the code into `main`.

### Branch Naming Convention

| Member   | Example Branch      |
| -------- | ------------------- |
| Member 1 | `team-leader`       |
| Member 2 | `ui-ux-design`      |
| Member 3 | `member-3-home`     |
| Member 4 | `member-4-product`  |
| Member 5 | `member-5-cart`     |
| Member 6 | `member-6-checkout` |
| Member 7 | `member-7-testing`  |

---

## 🔮 Future Improvements

Possible improvements for future development:

- [ ] Connect a real backend API.
- [ ] Integrate a database such as PostgreSQL or Supabase.
- [ ] Implement secure authentication and authorization.
- [ ] Add Google Login.
- [ ] Integrate real payment gateways.
- [ ] Add email notifications.
- [ ] Implement real-time order tracking.
- [ ] Add product reviews and ratings.
- [ ] Improve admin analytics and reporting.
- [ ] Add centralized inventory management.
- [ ] Implement automated testing.
- [ ] Add product recommendations.

---

## 📄 License

This project was developed for educational and demonstration purposes.

Please contact the project owner before reusing or redistributing the project commercially.

---

## ❤️ Acknowledgements

Thanks to all seven team members for their collaboration, contributions, and hard work in developing **TechCam Online Store**.

\<p align="center">
&#x20; \<strong>TechCam Online Store\</strong>\<br>
&#x20; Making Technology Shopping Easier.
\</p>

\<p align="center">
&#x20; ⭐ If you like this project, consider giving the repository a star!
\</p>
>>>>>>> 6620579 (Update Readme)
