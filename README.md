# Anis Marketplace — Web Frontend

Modern **multivendor e-commerce marketplace** built with **Next.js 14**, **React 18**, and **TypeScript**.  
This is the customer-facing web app for browsing products, managing cart & checkout, reading blogs, and managing account settings.

> Based on the [UzMart](https://codecanyon.net/item/uzmart-multivendor-ecommerce-marketplace-ecommerce-mobile-app-web-seller-and-admin-panel/49335513) multivendor marketplace template, customized for **Anis Marketplace**.

---

## Screenshots

| Home & product catalog | Product quick view |
| --- | --- |
| ![Home page](./docs/screenshots/home.png) | ![Product detail modal](./docs/screenshots/product-detail.png) |

| Shopping cart | Blogs |
| --- | --- |
| ![Cart](./docs/screenshots/cart.png) | ![Blogs](./docs/screenshots/blogs.png) |

| App settings | Dark mode |
| --- | --- |
| ![Settings](./docs/screenshots/settings.png) | ![Dark mode](./docs/screenshots/dark-mode.png) |

| Login |
| --- |
| ![Login](./docs/screenshots/login.png) |

---

## Features

### Storefront
- Product catalog with **categories**, **filters**, and **search**
- **Sale** and **new arrivals** sections
- Product detail with images, sizes, stock status, reviews, and **Buy now / Add to cart**
- **Wishlist** (liked products) and **product compare**
- **Multi-vendor** support (products grouped by shop)
- **Stories**, banners, brands, and promotional sections
- **4 UI layouts** (UI types 1–4) configurable from backend or env

### Cart & orders
- Guest and authenticated cart
- Quantity controls, coupons, tax summary
- Checkout flow with delivery address and payment methods
- Order history, refunds, digital products, parcels & group orders

### User account
- Email/phone login, sign up, forgot password
- Social login (Google, Facebook, Apple) via Firebase
- Profile, wallet, notifications
- **Be a seller** onboarding

### Content & settings
- Blog listing and article pages
- Multi-language (i18n) and multi-currency
- Light / dark theme
- Location selector (country & city)
- Push notifications (Firebase Cloud Messaging)
- Help center, hotline, terms & privacy pages

---

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js 14](https://nextjs.org/) (App Router) |
| Language | TypeScript |
| UI | React 18, Tailwind CSS |
| State | Zustand (persisted stores) |
| Data fetching | TanStack React Query |
| Forms | React Hook Form + Yup |
| Auth | Firebase Auth + REST API token |
| i18n | i18next / react-i18next |
| Maps | Google Maps API |
| Animations | Framer Motion, Swiper, Lottie |

---

## Prerequisites

- **Node.js** 18+ (recommended: 20 LTS)
- **npm** or **yarn**
- Running **UzMart / Anis backend API** (Laravel)
- **Firebase** project (for auth & push notifications)

---

## Getting started

### 1. Clone and install

```bash
git clone <your-repo-url>
cd web_frontend
npm install
```

### 2. Environment variables

Create a `.env` file in the project root:

```env
# API
NEXT_PUBLIC_BASE_URL=http://127.0.0.1:8000/api/
NEXT_PUBLIC_PROJECT_NAME=Anis Marketplace
NEXT_PUBLIC_WEBSITE_URL=https://anis.org
NEXT_PUBLIC_ADMIN_PANEL_URL=https://admin.anis.org

# Optional: force a UI theme (1, 2, 3, or 4)
# NEXT_PUBLIC_UI_TYPE=1

# Firebase (from Firebase Console → Project settings)
NEXT_PUBLIC_API_KEY=your_firebase_api_key
NEXT_PUBLIC_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_PROJECT_ID=your-project-id
NEXT_PUBLIC_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_APP_ID=your_app_id
NEXT_PUBLIC_MEASUREMENT_ID=your_measurement_id
NEXT_PUBLIC_VAPID_KEY=your_vapid_key
```

> **Important:** Never commit real API keys or secrets to Git. Use `.env.local` for local overrides.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or `3001` if port 3000 is busy).

### 4. Production build

```bash
npm run build
npm start
```

---

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Run production server |
| `npm run lint` | Run ESLint |
| `npm run check-types` | TypeScript type check |
| `npm run prettier` | Check formatting |
| `npm run prettier:fix` | Fix formatting |
| `npm run analyze` | Bundle size analysis (`ANALYZE=true`) |

---

## Project structure

```
web_frontend/
├── app/                    # Next.js App Router pages & layouts
│   ├── (auth)/             # Login, sign-up, forgot password
│   ├── (store)/            # Main shop, cart, products, settings
│   ├── (initial)/          # Country selection onboarding
│   └── layout.tsx          # Root layout & providers
├── assets/                 # SVG icons & illustrations
├── components/             # Shared UI components
├── config/                 # App constants
├── global-store/           # Zustand stores (cart, user, settings…)
├── hook/                   # Custom React hooks
├── lib/                    # API fetcher, i18n, Firebase, caching
├── services/               # API service modules
├── types/                  # TypeScript types
├── utils/                  # Helpers
├── public/                 # Static assets
└── docs/screenshots/       # README screenshots
```

---

## Backend connection

The frontend talks to the REST API defined in `NEXT_PUBLIC_BASE_URL`.  
Make sure your Laravel backend is running, for example:

```bash
# In your backend project
php artisan serve
```

Default local API: `http://127.0.0.1:8000/api/`

Product images may be served from MinIO/S3 (e.g. `http://127.0.0.1:9000/uzmart/...`).  
Remote image hosts are configured in `next.config.js` under `images.remotePatterns`.

---

## UI themes

The app supports **4 header/home layouts**. The active theme is read from backend settings (`ui_type`) or can be forced with:

```env
NEXT_PUBLIC_UI_TYPE=1
```

| Type | Style |
| --- | --- |
| `1` | Classic — hamburger catalog + search bar |
| `2` | Rounded catalog button |
| `3` | Card-style header |
| `4` | Wide search + profile shortcuts |

---

## Performance tips

- Use **`npm run build && npm start`** for realistic speed (dev mode compiles on every navigation).
- Keep the backend API on the same machine/network to avoid slow settings/cart requests.
- Set `NEXT_PUBLIC_UI_TYPE` to skip extra middleware settings calls.
- Run `npm run analyze` to inspect bundle size.

---

## Deployment

Works on **Vercel**, **Netlify**, **Docker**, or any Node.js host.

1. Set all `NEXT_PUBLIC_*` environment variables in your hosting panel.
2. Point `NEXT_PUBLIC_BASE_URL` to your production API.
3. Build: `npm run build`
4. Start: `npm start`

---

## Related projects

| App | Description |
| --- | --- |
| Backend API | Laravel REST API (admin + seller + customer) |
| Admin panel | Store & marketplace management |
| Seller panel | Vendor dashboard |
| Mobile apps | Flutter customer & seller apps (UzMart bundle) |

---

## License

Private / commercial use — see your Codecanyon / project license agreement.
