# Bechedaw.com

Bechedaw.com is a community buy-and-sell marketplace for pre-owned goods in Bangladesh. I built this frontend with Next.js (App Router) and plain JavaScript to give people a safer alternative to scattered Facebook buy-and-sell groups—where you actually know who you're buying from, listings are checked before going live, and payments don't depend on risky manual transfers.

- **Live Site:** https://bechedaw-ryne3.vercel.app *(replace with your active Vercel domain if using `bechedaw-seven.vercel.app`)*
- **Server Repository:** https://github.com/rashed-i-ryne/bechedaw-server

## Why I Built It

Buying second-hand stuff online around Dhaka usually means scrolling through messy social media posts with no real price filter, no way to verify a seller, and zero payment protection. Bechedaw.com fixes that by requiring admin approval before sellers can list items, moderating listings before they appear publicly, routing payments through Stripe, and limiting reviews strictly to buyers who actually received an order.

## Test Accounts

If you're testing the site right away, here are the seeded demo accounts for all three roles *(update these if you changed passwords in MongoDB Atlas)*:

| Role | Email | Password |
| :--- | :--- | :--- |
| Admin | `admin@bechedaw.com` | `Admin@1234` |
| Seller (Approved) | `seller@bechedaw.com` | `Seller@1234` |
| Buyer (User) | `buyer@bechedaw.com` | `Buyer@1234` |

## What You Can Do on the Site

**Public & Discovery**
- Browse featured approved listings, popular categories, and verified buyer reviews from the home page.
- Search and filter listings by keyword, category, condition (`new`, `like-new`, `used`, `refurbished`), location, and min/max price, then sort by newest, price, or views—all handled via backend MongoDB queries with pagination.
- Open any listing to view the image gallery, seller rating, view count, save to wishlist, or buy directly through Stripe Checkout.
- Chat with **Bechedaw Assistant**, a floating AI shopping assistant powered by Google Gemini. It only recommends real, approved listings from the database so it never makes up prices or fake stock.

**Authentication & Onboarding**
- Sign up with email/password (picking either **I want to Buy** or **I want to Sell**) or continue with Google.
- New seller accounts start as `pending` until an admin approves them. Existing buyers can also apply to upgrade through the **Become a Seller** page.

**Three Role-Based Dashboards**
- **Buyer Dashboard (`/dashboard/user`):** Order summary, total spend, wishlist count, full order timeline, downloadable payment receipt, notifications, delivery confirmation, one-time review form for delivered orders, and profile editing.
- **Seller Dashboard (`/dashboard/seller`):** Approval status gate for pending/rejected sellers, monthly revenue bar chart, create/edit/delete listings (listings with existing orders get archived safely instead of disappearing from history), order fulfillment (`shipped` / `delivered`), seller-as-buyer purchases, and business profile settings.
- **Admin Dashboard (`/dashboard/admin`):** Platform-wide analytics powered by MongoDB aggregation pipelines (line, bar, and pie charts), user search/ban/promote, seller application review, listing moderation and featuring, category CRUD, order refunds, transactions log, and review cleanup.

## Packages Used

- `next` (`16.5.3`) — App Router frontend, routing, and `next/image` optimization
- `react` & `react-dom` — UI library
- `better-auth` — Client auth hooks, Google OAuth, and short-lived JWT fetching
- `tailwindcss` (`4.3.3`) & `@tailwindcss/postcss` (`4.3.3`) — Styling with a custom Terracotta & Warm Slate theme (`#C2410C`, `#1E293B`, `#FAF9F6`)
- `lucide-react` — Icons (paired with inline SVG for the X, Facebook, and Instagram footer icons)
- `motion` — Subtle entrance and hover animations
- `recharts` — Revenue, category, and trend charts inside the dashboards
- `react-hot-toast` — Toast notifications for API actions and errors
- `eslint` & `eslint-config-next` (`16.5.3`) — Linting

## Running It Locally

1. Clone the repo and install dependencies:
   ```bash
   git clone [https://github.com/rashed-i-ryne/bechedaw-client.git](https://github.com/rashed-i-ryne/bechedaw-client.git)
   cd bechedaw-client
   npm install
   ```

2. Create a `.env.local` file in the root folder pointing to your running Express API:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```

3. Start the dev server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`. Make sure `bechedaw-server` is running on port `8000` first, otherwise listings and login calls will fail.

4. Before deploying or opening a PR, run:
   ```bash
   npm run lint && npm run build
   ```

## A Few Implementation Notes

- All React components are written as ES6 arrow functions in plain JavaScript (`.js`/`.jsx`) and use `next/image` for rendering images.
- Client routes reading query params (`useSearchParams`) are wrapped in `<Suspense>` so static builds don't break on Next.js 16.
- Auth tokens are requested on demand via `authClient.token()` and sent as `Authorization: Bearer <token>` on protected API calls—no secrets live in the client bundle.