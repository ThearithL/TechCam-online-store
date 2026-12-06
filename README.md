# TechCam Online Store

A beginner-friendly e-commerce website for tech products (laptops, monitors and more), built by a team of 7 members.

Live demo: https://tech-cam-online-store.vercel.app

## Tech Stack

- [Vue 3](https://vuejs.org/) (Composition API, `<script setup>`)
- [Vite](https://vitejs.dev/)
- [Vue Router](https://router.vuejs.org/)
- [Tailwind CSS v4](https://tailwindcss.com/) (via `@tailwindcss/vite`)

## Current Status

The project is in progress. This is what is working in the `main` branch today.

| Feature | Status | File |
| --- | --- | --- |
| Responsive Navbar (logo, menu, search box, wishlist/cart/login links, mobile menu) | Done | `src/views/Home.vue` |
| Hero Slider (3 slides, auto-play, previous/next buttons, fade animation) | Done | `src/components/HeroSection.vue` |
| Router with Home, About and Contact routes | Done | `src/router/index.js` |
| About page | Placeholder | `src/views/About.vue` |
| Contact page | Placeholder | `src/views/Contact.vue` |
| Shop, Product Details, Cart, Wishlist, Login, Register, Checkout | Planned | not added yet |

## Features

### Navbar
- Sticky at the top of the page
- Menu items are generated from a `menuItems` array (Home, Products, About, Contact)
- Search box: press Enter or click the button to go to `/product?search=<text>`
- Hamburger menu on mobile that closes automatically when the page changes
- Icons for Wishlist and Cart, and a Login button

### Hero Slider
- Slide data is stored in a `slides` array (badge, title, subtitle, description, image, discount, link)
- Slides change automatically every 5 seconds
- Auto-play pauses while the mouse is over the slider
- Previous/Next buttons wrap around (last slide goes back to the first)
- Timer is cleaned up when the component is removed

## Getting Started

### Requirements

- [Node.js](https://nodejs.org/) 20 or newer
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
| `npm run build` | Build the project for production |
| `npm run preview` | Preview the production build |

## Project Structure

```
TechCam-online-store/
├── public/
│   └── images/          # Hero slider images
├── src/
│   ├── assets/          # Static assets
│   ├── components/
│   │   └── HeroSection.vue   # Hero slider
│   ├── router/
│   │   └── index.js     # All routes
│   ├── views/
│   │   ├── Home.vue     # Navbar
│   │   ├── About.vue    # About page (placeholder)
│   │   └── Contact.vue  # Contact page (placeholder)
│   ├── App.vue          # Root component (RouterView + HeroSection)
│   ├── main.js          # App entry point
│   └── style.css        # Tailwind import
├── index.html
├── package.json
└── vite.config.js
```

## How It Works

1. `index.html` loads `src/main.js`.
2. `main.js` creates the Vue app, adds the router and Tailwind styles, and mounts it to `#app`.
3. `App.vue` renders `<RouterView />` (the page for the current URL) and `<HeroSection />`.
4. `router/index.js` maps each URL to a view component.

## Routes

| Page | Route | File | Status |
| --- | --- | --- | --- |
| Home | `/` | `Home.vue` | Done |
| About | `/about` | `About.vue` | Placeholder |
| Contact | `/contact` | `Contact.vue` | Placeholder |

The Navbar also links to `/product`, `/wishlist`, `/cart` and `/login`. These routes are not created yet.

## Known Issues / To Do

- Add routes and pages for Products, Cart, Wishlist and Login
- Cart badge in the Navbar is hardcoded to `2`; connect it to real cart data (localStorage)
- `HeroSection` is rendered in `App.vue`, so it appears on every page; move it to the Home page only
- The Navbar file is named `Home.vue`; rename it to `Navbar.vue` and move it to `components/`
- Desktop search icon is empty (the `<svg>` has no shape)
- Slide indicator buttons are invisible because their content is commented out
- Third slide ("Premium Monitors") uses a MacBook image
- Replace `index.html` title with "TechCam Online Store"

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

## Notes

- This is a demo project. There is no backend or payment system.
- If you deploy to GitHub Pages, use `createWebHashHistory()` in the router to avoid 404 errors on refresh.