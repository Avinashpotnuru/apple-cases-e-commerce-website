# CaseAura

CaseAura is a modern e-commerce web application for premium iPhone cases. Built with Next.js and MongoDB, it includes a full storefront (catalog, collections, model filtering, search), cart and checkout, order tracking, account management, and an admin dashboard for managing orders.

## Highlights

This app is built end-to-end by **Avinash Potnuru** and demonstrates:

- **Full storefront experience** — product catalog with collections, iPhone model filtering, live search, and detailed product pages
- **Complete cart & checkout** — cart state management with Zustand, checkout flow with multiple payment options
- **Order tracking** — customers can look up the status of their orders
- **User accounts** — JWT-based authentication with secure password hashing and refresh tokens
- **Admin dashboard** — manage orders from a dedicated admin area
- **Database-driven** — all data lives in MongoDB with seeded sample products, orders, and an admin user
- **Modern Next.js architecture** — App Router with server-rendered pages, ISR-ready data fetching, and REST API routes

## Tech Stack

- **Framework:** Next.js 15 (App Router) with React 19
- **Language:** TypeScript
- **Database:** MongoDB (native `mongodb` driver)
- **Styling:** Tailwind CSS 3
- **Auth:** JWT access/refresh tokens, bcryptjs password hashing
- **Forms:** react-hook-form with zod validation
- **State:** Zustand
- **Other:** lucide-react icons, CVA + tailwind-merge, Prettier

## Getting Started

### Prerequisites

- Node.js 18.18+ (or 20+ recommended)
- npm
- A MongoDB database (local or MongoDB Atlas)

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

| Variable | Description |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string, e.g. `mongodb+srv://<username>:<password>@<cluster-url>` or `mongodb://localhost:27017` for a local instance |
| `MONGODB_DB` | Database name (defaults to `caseaura`) |
| `MONGODB_DNS_SERVER` | Optional; a public resolver to use when a local network blocks SRV lookups (e.g. `8.8.8.8`) |
| `APP_URL` | Public origin used by server components to call API routes (defaults to `http://localhost:3000`) |
| `JWT_SECRET` | Long random string used to sign access tokens |
| `JWT_REFRESH_SECRET` | Long random string, different from `JWT_SECRET`, used to sign refresh tokens |

Generate secrets with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

### 3. Seed the database

This populates products, sample orders, and the admin user:

```bash
npm run db:seed
```

The seeded admin user is:

- **Username:** `avinash`
- **Password:** `avinash@343`

> Note: change the default admin credentials in `scripts/seed.ts` before deploying.

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format all files with Prettier |
| `npm run format:check` | Check formatting without writing |
| `npm run db:seed` | Seed the database (uses `.env.local`) |

## Project Structure

```
app/                 # Next.js App Router pages and API routes
  api/               # REST API (auth, products, orders, contact, search)
  admin/             # Admin dashboard
  account/           # User account pages
  cart/ checkout/    # Cart and checkout flow
  shop/ collections/ product/ search/   # Storefront
components/          # Reusable React components
lib/                 # Data access, auth, MongoDB client, store, helpers
scripts/             # Database seeding
types/               # Shared TypeScript types
```

## Credits

Created by **Avinash Potnuru**.

## Notes

- Storefront pages are server-rendered and fetch from the internal `/api` routes using `APP_URL`.
- Product imagery is served from Unsplash (remote images are allowlisted in `next.config.ts`).
