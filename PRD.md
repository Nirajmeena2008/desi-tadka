# Product Requirements Document (PRD): Desi Tadka Web App

**Project:** Official Responsive Web Application for **Desi Tadka** *(Unit of Bhagwati Sweets & Confectionery)*  
**Location:** IT Chowk, near Rajkumarganj, Kathalbari, Darbhanga, Bihar 846004  
**Reference Data:** [desi-tadka-info.md](./desi-tadka-info.md)  
**Target Launch:** MVP (Phase 1) → Enhanced Ordering & CMS (Phase 2)

---

## 1. Product Overview & Goals

### Problem Statement
Desi Tadka has strong local traction (**4.0★ across 1,528+ Google reviews**) and active delivery via Zomato and Swiggy, but currently has **no official website**. Potential dine-in and takeaway customers cannot browse the full menu, check private-booth availability, or order directly without marketplace fees.

### Objectives
1. **Establish Official Brand Presence:** Present Desi Tadka's identity, location, hours, and ambiance cleanly on mobile and desktop.
2. **Drive Direct Orders (Zero Commission MVP):** Let customers build a cart from an interactive menu and place pickup/local delivery orders via a structured WhatsApp checkout, while still offering Zomato/Swiggy links.
3. **Showcase Key Differentiators:** Highlight air-conditioned dining, semi-private wooden lattice booths, North Indian/Tandoor/Biryani/Indo-Chinese specialties, and strong value for money (₹200–₹400/person).
4. **Reduce Peak-Hour Friction:** Provide a quick table/booth reservation inquiry flow to help manage dinner-rush wait times.

---

## 2. Target Audience
- **Young Adults & Students:** Searching for budget-friendly Chinese starters, noodles, and a hangout spot in Darbhanga.
- **Couples & Small Groups:** Seeking cozy, semi-private booth seating in an AC environment.
- **Families & Local Residents:** Ordering North Indian curries, biryani, and combos for dine-in or takeaway.

---

## 3. Functional Requirements

### Phase 1: MVP (Launch Scope)

#### 3.1 Navigation & Mobile-First Chrome
- **Sticky Top Navbar:** Brand logo/name (*Desi Tadka*), section links (*Menu*, *Ambiance*, *Reviews*, *Location*), and primary CTAs (*Order Now*, *Book Table*).
- **Mobile Sticky Bottom Bar:** Quick-access buttons for **Call (`081023 53163`)**, **Menu / Cart**, and **Directions (Google Maps)**.

#### 3.2 Hero & Live Status
- **Hero Banner:** Headline, cuisine tagline (*North Indian • Tandoor • Biryani • Indo-Chinese*), *"Unit of Bhagwati Sweets & Confectionery"* sub-badge, and dual CTAs (*View Menu*, *Order Online*).
- **Live Open/Closed Indicator:** Calculated client-side in IST (`Asia/Kolkata`) against daily hours:
  - Mon–Fri & Sun: `10:30 AM – 10:30 PM`
  - Sat: `10:30 AM – 10:00 PM`

#### 3.3 Interactive Digital Menu
- **Category Tabs:**
  - *Chinese Starters (Veg)*
  - *Chinese Starters (Non-Veg)*
  - *Rice, Noodles & Gravy*
  - *Tandoor & Kebabs*
  - *North Indian Curries & Breads*
  - *Biryani & Soups*
- **Filters & Search:**
  - **Veg / Non-Veg** toggle switch (with standard green/red Indian dietary dot icons).
  - Instant keyword search (e.g., *"Paneer"*, *"Lollipop"*, *"Biryani"*).
- **Dish Cards:**
  - Item name, price in `₹` (supporting half/full variants where applicable, e.g., *Paneer Chilly ₹130 / ₹220*), dietary indicator, and *"Bestseller"* tags on top-reviewed dishes (*Chicken Lollipop*, *Paneer Tikka*, *Chicken Dum Biryani*).
  - **"Add +"** button with inline quantity stepper (`- 1 +`).

#### 3.4 Food Ordering & Cart Flow
- **Slide-Over Cart Drawer:**
  - Persisted in `localStorage` so users don't lose their order on refresh.
  - Item list with quantity controls, optional cooking note (e.g., *"less spicy"*), and itemized subtotal.
- **Checkout Options (Zero-Backend MVP):**
  1. **Direct Order via WhatsApp (Primary):** Form collects *Name*, *Phone*, *Order Type* (*Self-Pickup* or *Local Delivery*), and *Address* (if delivery). Submitting opens a pre-formatted `wa.me` message containing the full itemized order and total.
  2. **Order via Delivery Apps (Secondary):** Direct links to Desi Tadka on **Zomato** and **Swiggy**.

#### 3.5 Table & Private Booth Reservation
- **Quick Booking Modal / Section:**
  - Fields: *Name*, *Phone*, *Date*, *Time*, *Party Size*, and *Seating Preference* (*Standard Table* vs. *Semi-Private Wooden Lattice Booth*).
  - Submits via WhatsApp pre-filled message (or optional serverless form webhook for email/SMS alert).

#### 3.6 Ambiance, Social Proof & Location
- **Ambiance & Gallery:** Showcase AC indoor dining, laser-cut wooden lattice private booths, and brass kadhai / porcelain plating.
- **Reviews & Ratings:** Display **4.0 ★ (1,528+ Google Reviews)** summary badge alongside curated customer testimonials.
- **Location & Contact Footer:**
  - Embedded interactive Google Map (`26.1558123, 85.8988793`) + Plus Code (`5V4X+8H Darbhanga, Bihar`).
  - Tap-to-call phone link (`081023 53163`), daily hours table, and accessibility/parking notes (wheelchair-accessible seating & toilet, limited parking).

---

### Phase 2: Post-MVP Enhancements (Optional Future Scope)
- **Online Payments:** Razorpay / UPI checkout with order confirmation IDs.
- **Headless Menu Management:** Sync menu items and prices from Google Sheets or a lightweight CMS (e.g., Sanity) so staff can toggle out-of-stock items without developer help.
- **Bilingual Toggle:** English / Hindi (`देसी तड़का`) language switcher.

---

## 4. Non-Functional Requirements
- **Performance (Mobile-First):**
  - Lighthouse Performance score **≥ 95**, SEO **≥ 95**, Accessibility **≥ 95**.
  - First Contentful Paint **< 1.2s** on 4G mobile connections (critical for local Darbhanga users).
  - All images served in **WebP/AVIF** with lazy loading below the fold.
- **SEO & Local Discovery:**
  - JSON-LD `Restaurant` structured data (`PostalAddress`, `GeoCoordinates`, `OpeningHoursSpecification`, `AggregateRating`, `servesCuisine`).
  - Clean semantic HTML, Open Graph tags for WhatsApp/social link previews.
- **Accessibility:** WCAG 2.1 AA color contrast, keyboard-navigable tabs and cart drawer, `aria-label` on icon buttons.

---

## 5. Recommended Tech Stack (Performance + Simplicity)

| Layer | Choice | Why This Stack |
| --- | --- | --- |
| **Framework** | **Next.js (App Router) + TypeScript** *(configured with `output: 'export'` for static generation)* | Industry-standard, fast static HTML/CSS delivery, built-in SEO metadata API, and easy to upgrade to full-stack API routes in Phase 2. |
| **Styling** | **Tailwind CSS** | Rapid responsive UI development, tiny purged CSS bundle, consistent warm color tokens (terracotta red `#B91C1C`, cream `#FAF7F2`, charcoal `#1F2937`, warm wood `#92400E`). |
| **Icons** | **Lucide React** | Lightweight, tree-shakeable SVG icons. |
| **Data & State** | **Static TS/JSON (`src/data/menu.ts`)** + **React Context (`localStorage`)** | Zero database latency or hosting cost for menu reads; instant cart persistence. |
| **Ordering & Forms** | **WhatsApp Deep Links (`wa.me`)** + optional **Web3Forms / Formspree** | Zero backend required; fits how local Indian restaurants already manage direct orders and table inquiries. |
| **Hosting & CDN** | **Vercel** *(or Cloudflare Pages)* | Free tier covers bandwidth, automatic HTTPS, global edge CDN, and 1-click Git auto-deploys with zero server maintenance. |

---

## 6. Page & Section Architecture

1. **Header** (Logo, Nav Links, Cart Badge, *Book Table* CTA)
2. **Hero** (Tagline, Open/Closed Status, *Explore Menu* & *Order Online* CTAs)
3. **Highlights Strip** (4.0★ Rating • AC Private Booths • Dine-in & Delivery • Value ₹200–₹400/person)
4. **Interactive Menu & Cart** (Category Tabs, Veg/Non-Veg Filter, Search, Add-to-Cart)
5. **Ambiance & Dining Experience** (Private Booths, Gallery, Accessibility)
6. **Customer Reviews** (Rating Breakdown + Curated Testimonials)
7. **Book a Table / Order Online** (Reservation Form + Zomato/Swiggy Cards)
8. **Location & Footer** (Google Map Embed, Address, Hours, Phone, Attribution)

---

## 7. Pre-Launch Checklist (Owner Inputs Needed)
- [ ] Confirm official **WhatsApp Business number** for receiving direct orders & table bookings.
- [ ] Obtain **complete dine-in menu prices** for North Indian Curries, Tandoor/Kebabs, Breads, Biryani, and Soups/Beverages.
- [ ] Collect **high-resolution logo** and **original photos** (storefront, private booths, signature dishes).
- [ ] Confirm direct **Zomato** and **Swiggy** store URLs.
