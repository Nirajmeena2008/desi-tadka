# Desi Tadka (देसी तड़का)

Responsive web application for **Desi Tadka Restaurant**, Darbhanga — *Unit of Bhagwati Sweets & Confectionery*.

> *"Taste That's Worth Sharing ..."*  
> **North Indian • Tandoor • Biryani • Indo-Chinese**

---

## Brand & Location

- **Address:** IT Chowk, Rajkumarganj, Darbhanga (near Kathalbari, Bihar 846004, India)
- **Phone / WhatsApp:** `081023 53163` (`+91 81023 53163`)
- **Hours (IST):** Sun–Fri `10:30 AM – 10:30 PM`, Sat `10:30 AM – 10:00 PM`
- **Google Rating:** 4.0 / 5 (1,528 reviews)
- **Price Range:** ₹200–₹400 per person
- **Plus Code:** `5V4X+8H Darbhanga, Bihar`

---

## Key Features

- **40 Verified Printed Menu Prices:** Complete verified pricing from Desi Tadka's printed menu page across Veg/Non-Veg Chinese Starters and Rice, Noodles & Gravy. Confirmed specialties without printed rates (Biryani, Tandoor, Curries, Soups & Beverages) are clearly marked without invented prices.
- **Misspelling-Tolerant Fuzzy Search:** Instant dish search with closest-match hints, rotating preview thumbnails, and quick add-to-cart directly from results.
- **Pure Veg Switch & Saved Filter:** One-tap dietary toggle across the menu, combos, and search, plus a Saved favorites filter pill.
- **Verified Chef Combos:** Curated veg and non-veg meal combos calculated directly from verified printed menu items, with live `SAVE20` discount previews and one-tap cart addition.
- **3D WebGL Ambience & Flippable Menu Book:** Three.js brass jaali mandala and floating spice embers behind the hero banner, plus an interactive 3D flippable menu book showcasing Desi Tadka's real menu cover and printed menu page.
- **Split-the-Bill & Cart Utilities:** Floating bottom cart bar, `SAVE20` / `FIRST50` coupon support, group Split-the-Bill calculator (2–6 diners), and copyable WhatsApp-ready order summary.
- **WhatsApp Ordering & Live Order Tracking:** Direct WhatsApp checkout pre-filled with itemized order details, printable order receipt, and a live stylized Darbhanga IT Chowk SVG order-tracking simulation.
- **Customer Profile & Day/Night Mode:** Editable profile drawer with saved favorites, reservations, past orders with one-tap reorder, rewards, and warm parchment Day Mode vs. candlelit cardamom Night Mode.
- **Authentic Reviews & Delivery Links:** Rating distribution, verified diner quotes, amenities, Zomato & Swiggy delivery links, address copy, and share controls.

---

## Tech Stack

- **Framework:** React 19 + TypeScript 5.8
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4 with semantic CSS custom properties (`Day` / `Night` themes)
- **Motion:** Framer Motion 12 (with `reducedMotion="user"`)
- **3D Graphics:** Three.js
- **Icons:** Lucide React

---

## Local Development

### Prerequisites

- Node.js 18+ and npm

### Commands

```bash
# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev

# Type-check and build for production
npm run build

# Preview production build locally
npm run preview
```

---

## Deployment on Vercel

The repository includes [`vercel.json`](./vercel.json) configured for static Vite SPA deployment:

- **SPA Fallback Rewrite:** Routes all paths (`/(.*)`) to `/index.html`.
- **Immutable Caching:** Sets `Cache-Control: public, max-age=31536000, immutable` for `/assets/*` and `/images/*`.
- **Security Headers:** Adds `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin`.

### Option 1: GitHub Integration (Recommended)

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the detected Vite settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.

### Option 2: Vercel CLI

```bash
npm i -g vercel
vercel --prod
```

---

## Project Structure

```text
├── public/images/       # Dish photography and authentic restaurant photos
├── images/              # Source photography assets
├── src/
│   ├── components/      # UI sections, 3D WebGL scene, flippable menu book, modals
│   ├── config/brand.ts  # Verified brand, address, hours, reviews & coupon config
│   ├── context/         # StoreContext (cart, favorites, profile, orders, theme)
│   ├── data/menu.ts     # 40 verified menu items & specialty entries
│   └── utils/           # Fuzzy search engine
├── index.html           # App entry HTML & metadata
├── vercel.json          # Vercel SPA rewrites, caching & security headers
├── vite.config.ts       # Vite configuration & manual vendor chunks
└── *.md                 # Product, menu, brand info & design system specs
```
