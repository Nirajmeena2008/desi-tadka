# Restaurant Website Template — Master Design System & Specification

> **Document Purpose:** Complete, developer-ready visual and UX design specification (**v1.1 — Builder-Reviewed**) synthesizing both uploaded reference designs into one unified, responsive restaurant website template (**Hybrid Default:** *Taste Haven* editorial luxury aesthetic + *GoMeal* complete 11-screen ordering, reservation, and live tracking workflow). Also includes a WCAG-verified alternate vibrant *GoMeal* theme token set for fast-casual/delivery brands.

---

## Reference Sources Analyzed

| Source | Brand Concept | Core Strength | Visual Reference |
| :--- | :--- | :--- | :--- |
| **Image 1** | **Taste Haven • Restaurant •** | Editorial luxury, deep forest green + antique gold palette, refined serif hierarchy, dish badges, promo banners, table reservation focus | ![Taste Haven reference](file:///C:/Users/Anime/.gemini/antigravity/brain/27255b00-9059-4001-94f6-8adeaebf29e6/.user_uploaded/media_1798553450354_6b0743f8.jpg) |
| **Image 2** | **GoMeal** | Complete end-to-end ordering UX: onboarding, discovery, tabbed menu, dish detail, cart, checkout, order confirmation, live map tracking, profile | ![GoMeal reference](file:///C:/Users/Anime/.gemini/antigravity/brain/27255b00-9059-4001-94f6-8adeaebf29e6/.user_uploaded/media_1798553574166_5e401d18.jpg) |

---

## 1. Strategic Architecture & Brainstorming Summary

### Intent & Why
A single reusable restaurant website template that works seamlessly on **desktop browsers**, **tablets**, and **mobile web/PWA**—elevating perceived brand quality with fine-casual visual storytelling while maximizing online conversion through a frictionless ordering and reservation flow.

### Goals, Non-Goals & Anti-Goals
- **Goals:**
  - Unify editorial brand trust (reservations, chef's picks, photography) with modern ordering speed (search, filters, quick `+` add, coupons, checkout, live status).
  - Support two WCAG-verified, switchable theme presets via semantic CSS custom properties (**Theme A: Botanical Fine-Casual [Default]** and **Theme B: Vibrant Express Delivery**).
  - Deliver pixel-clear specifications for tokens, typography, icons, shapes, effects, motion, photography, and exact responsive placements.
- **Non-Goals:**
  - Backend payment gateway integration, real GPS dispatch server, Mapbox billing/API keys, or native iOS/Android binary packaging.
  - Multi-vendor marketplace administration dashboard or multi-branch switcher in v1 (single-location by default; multi-branch noted as optional v2 extension).
- **Anti-Goals (What would ruin the design):**
  - Mixing harsh neon orange (`#F58220`) into the default forest-green & gold theme.
  - Failing WCAG AA contrast on Theme B orange surfaces or light-background gold accents.
  - Overcrowded, shadow-heavy cards or inconsistent corner radii.
  - Unreadable text placed over raw food photography without directional scrims.
  - Clunky multi-page reloads during cart/filter interactions.

### Approaches Considered

| Approach | Summary | Trade-off | Verdict |
| :--- | :--- | :--- | :--- |
| **1. Hybrid (Taste Haven Visuals + GoMeal UX Flow)** | Forest green & gold editorial UI extended across all 11 screens/views + desktop reservation layout | More initial screens to build than a static landing page, highest real-world usability | **Selected (Recommended Default)** |
| **2. Taste Haven Pure (Dine-In Showcase)** | Marketing homepage, menu grid, offers, and table reservation modal only | Lighter build, misses full cart/checkout/live-tracking depth | Optional subset config (`enableOrdering: false`) |
| **3. GoMeal Pure (Vibrant Delivery App)** | Tangerine orange fast-casual theme with high-density discovery & delivery flow | Great for QSR/food delivery, feels less upscale for dine-in restaurants | Supported via **Theme B (`data-theme="express"`)** |

### Key Builder Decisions & Defaults *(Editable by Stakeholder)*
- **Default brand identity:** `TASTE HAVEN • RESTAURANT •` *(placeholder, swap via config)*
- **Default currency:** `$` USD (`$14.99`) with locale-aware toggle to `₹` INR (`₹149`) — switches currency symbol, 10× demo pricing, and region-specific payment options (`UPI` shown for `₹` INR, hidden for `$` USD).
- **Fulfillment modes:** Supports **Delivery** (address + fee + live tracking), **Pickup / Takeaway** (hides address & delivery fee; tracking uses *Order Placed → Preparing → Ready for Pickup → Picked Up*), and **Table Reservations** (standalone dine-in booking modal).
- **Authentication:** **Guest checkout & guest reservation** work without signing in; Sign-In / Profile sub-views are lightweight interactive mock screens.
- **Location scope:** **Single-location** in v1 (no header outlet switcher or `Top Outlets` carousel required until multi-branch v2).
- **Tracking map:** **Zero-dependency stylized inline SVG map** (works offline, deterministic Bezier rider animation, zero API keys).
- **Default target stack:** Framework-agnostic CSS Custom Properties + Tailwind-compatible token names; works with plain HTML/CSS/JS, React/Vite, or Next.js.

---

## 2. Color System & Dual Theme Tokens

### 2.1 Theme A (Default) — Botanical Fine-Casual *(Taste Haven Aesthetic)*

| Token | Hex | RGB | Role & Placement | Verified Contrast Ratio |
| :--- | :--- | :--- | :--- | :--- |
| `--brand-primary` | `#0D2B1D` | `13, 43, 29` | Hero card bg, active category circle, filter button, `+` quick-add buttons, elevated center nav button, cart badge, primary checkout CTA | `--on-primary` `#FFFFFF` on `#0D2B1D` = **15.21:1 (AAA)** |
| `--on-primary` | `#FFFFFF` | `255, 255, 255` | Text/icons rendered on `--brand-primary` surfaces | **15.21:1 (AAA)** |
| `--brand-primary-deep` | `#06180F` | `6, 24, 15` | Hero vignette edge, pressed button state, gradient terminal stop | `#FFFFFF` on `#06180F` = **18.34:1 (AAA)** |
| `--brand-primary-hover` | `#16422D` | `22, 66, 45` | Hover state for primary green buttons & active pills | `#FFFFFF` on `#16422D` = **11.34:1 (AAA)** |
| `--brand-primary-soft` | `#E8F0EC` | `232, 240, 236` | Subtle icon backgrounds, tag hover fill, order summary tint | `#0D2B1D` on `#E8F0EC` = **13.12:1 (AAA)** |
| `--accent-gold` | `#B89143` | `184, 145, 67` | Decorative gold accents, hero highlight `"GREAT MEMORIES."`, `"BOOK A TABLE"` / `"ORDER NOW"` pill CTA fills, rating stars *(decorative)* | `--on-accent` `#0D2B1D` on `#B89143` = **5.19:1 (AA)** |
| `--on-accent` | `#0D2B1D` | `13, 43, 29` | Text/arrow icon rendered on `--accent-gold` button fills | **5.19:1 (AA)** |
| `--accent-gold-bright` | `#C9A457` | `201, 164, 87` | Hover state for gold CTAs, active border glow, map rider pin halo | `#0D2B1D` on `#C9A457` = **6.47:1 (AA)** |
| `--accent-gold-text` | `#8A6822` | `138, 104, 34` | **Accessible gold for text, icons & focus rings on light backgrounds** (coupon icon, focus outline, gold links) | `#8A6822` on `#FFFFFF` = **5.14:1 (AA)**; on `#FAF9F5` = **4.88:1 (AA)** |
| `--accent-gold-soft` | `#F8F2E4` | `248, 242, 228` | Coupon promo strip bg, highlighted info callout, active subtle badge fill | `#5D4310` on `#F8F2E4` = **8.27:1 (AAA)**; `#7A5B1D` = **5.63:1 (AA)** |
| `--surface-canvas` | `#FAF9F5` | `250, 249, 245` | Main page background (warm ivory linen) | — |
| `--surface-card` | `#FFFFFF` | `255, 255, 255` | Dish cards, search bar, bottom nav bar, drawers, modals, checkout sheet | — |
| `--surface-subtle` | `#F2F0EA` | `242, 240, 234` | Image skeleton shimmer base, inactive pill bg, divider container | — |
| `--border-hairline` | `#E6E2D8` | `230, 226, 216` | Default structural borders, inactive category circles, pill outlines | — |
| `--border-card` | `#ECE9E1` | `236, 233, 225` | Subtle dish card & summary card outline | — |
| `--border-input` | `#D9D4C8` | `217, 212, 200` | Text/select form input borders | — |
| `--border-divider` | `#EFECE4` | `239, 236, 228` | Soft internal list & bill summary dividers | — |
| `--text-primary` | `#122018` | `18, 32, 24` | Page headings, dish titles, prices, active nav labels | `#122018` on `#FFFFFF` = **16.86:1 (AAA)** |
| `--text-secondary` | `#556159` | `85, 97, 89` | Dish descriptions, subtitles, inactive nav labels, metadata | `#556159` on `#FFFFFF` = **6.48:1 (AA)** |
| `--text-muted` | `#616D65` | `97, 109, 101` | Search placeholder, review counts `(1.2K+)`, inactive stepper icons *(WCAG AA compliant)* | `#616D65` on `#FAF9F5` = **5.13:1 (AA)**; on `#FFFFFF` = **5.41:1 (AA)** |
| `--text-inverse` | `#FFFFFF` | `255, 255, 255` | Text on deep forest-green hero/promo cards | — |
| `--text-inverse-muted` | `#C7D0CA` | `199, 208, 202` | Subtitle copy on dark forest-green hero banners | `#C7D0CA` on `#0D2B1D` = **9.64:1 (AAA)** |
| `--status-success` | `#1E8E5A` | `30, 142, 90` | Live `"On the way"` dot, veg indicator, graphic ring | Decorative/dot only |
| `--status-success-dark` | `#157347` | `21, 115, 71` | High-contrast green fill for white text / confirmation checkmark circle | `#FFFFFF` on `#157347` = **5.87:1 (AA)** |
| `--status-warning` | `#C88A1E` | `200, 138, 30` | Preparing stage accent ring, decorative icon dot | Decorative only |
| `--status-warning-dark` | `#946200` | `148, 98, 0` | High-contrast warning badge fill & text on light surfaces | `#FFFFFF` on `#946200` = **5.24:1 (AA)** |
| `--status-danger` | `#C93B3B` | `201, 59, 59` | `"Log Out"`, remove item trash icon, form validation errors, spicy indicator | `#C93B3B` on `#FFFFFF` = **5.03:1 (AA)** |
| `--status-info` | `#2B6CB0` | `43, 108, 176` | Informational toast, reservation confirmed note | — |

### 2.2 Theme B (Optional Alternate) — Vibrant Express Delivery *(GoMeal Aesthetic, WCAG-Verified)*

Adding `data-theme="express"` to `<html>` switches the entire template to fast-casual / food-delivery mode **while maintaining WCAG 2.1 AA contrast** by pairing dark charcoal foregrounds (`#1A1A1A`) on bright orange fills and a darkened burnt-orange text token (`#B55200`) on light surfaces:

| Token | Theme B Hex | Role & Verified Contrast |
| :--- | :--- | :--- |
| `--brand-primary` | `#F58220` | Vibrant tangerine orange — primary CTAs, splash bg, active `+` buttons, stepper dots |
| `--on-primary` | `#1A1A1A` | **Charcoal text/icons on orange buttons** (`#1A1A1A` on `#F58220` = **6.71:1 AA**) |
| `--brand-primary-text` | `#B55200` | Burnt orange for text links, active tab underline, & icons on white/cream (**5.03:1 on `#FFFFFF`**, **4.61:1 on `#FFF3E8`**) |
| `--brand-primary-deep` | `#D9680C` | Pressed state, hero gradient end |
| `--brand-primary-hover` | `#FF9338` | Hover highlight (`#1A1A1A` on `#FF9338` = **>7.5:1 AAA**) |
| `--brand-primary-soft` | `#FFF3E8` | Coupon promo strip, ETA highlight block, soft icon fills |
| `--accent-gold` | `#FF9F1C` | Decorative rating stars & sparkle accents |
| `--on-accent` | `#1A1A1A` | Foreground on accent fills (**8.48:1 AAA**) |
| `--accent-gold-bright` | `#FFB443` | Hover state for accent elements |
| `--accent-gold-text` | `#B55200` | Accessible accent text/icons/focus ring on light surfaces (**5.03:1 AA**) |
| `--accent-gold-soft` | `#FFF8EC` | Subtle offer badge background |
| `--surface-canvas` | `#FFFFFF` | Crisp pure white primary background |
| `--surface-card` | `#FFFFFF` | Cards, drawers, modals |
| `--surface-subtle` | `#F7F7F7` | Input field bg, secondary card dividers |
| `--border-hairline` | `#ECECEC` | Structural borders |
| `--border-card` | `#EAEAEA` | Card borders |
| `--border-input` | `#D6D6D6` | Input borders |
| `--border-divider` | `#F0F0F0` | Dividers |
| `--text-primary` | `#1A1A1A` | Ultra-crisp charcoal headings and price numerals |
| `--text-secondary` | `#595959` | Descriptions and metadata (**7.0:1 AAA**) |
| `--text-muted` | `#6E6E6E` | Placeholders & review counts (**5.10:1 AA**) |
| `--text-inverse` | `#1A1A1A` | Hero headline text on bright orange Theme B banners |
| `--text-inverse-muted` | `#3D240B` | Hero subtitle on bright orange banners |
| `--status-success` | `#22B14C` | Live rider dot (`#1A1A1A` on `#22B14C` = **6.18:1 AA**) |
| `--status-success-dark` | `#177B35` | White-text success badges & confirmation circle (**5.36:1 AA**) |
| `--status-warning-dark` | `#946200` | Accessible warning text/badge fill (**5.24:1 AA**) |

### 2.3 Signature Theme-Scoped Gradients & Overlays

| Token / Name | Theme A (Forest & Gold) | Theme B (Express Orange) | Usage |
| :--- | :--- | :--- | :--- |
| `--grad-hero` | `linear-gradient(95deg, #06180F 0%, rgba(13,43,29,0.94) 38%, rgba(13,43,29,0.55) 62%, rgba(13,43,29,0.08) 100%)` | `linear-gradient(95deg, #D9680C 0%, rgba(245,130,32,0.92) 48%, rgba(245,130,32,0.22) 100%)` | Hero banner left-to-right readability scrim |
| `--grad-promo` | `linear-gradient(90deg, #071A11 0%, rgba(13,43,29,0.92) 48%, rgba(13,43,29,0.12) 100%)` | `linear-gradient(90deg, #FF9338 0%, #F58220 55%, rgba(245,130,32,0.15) 100%)` | Weekend Special promo banner |
| `--grad-card-top` | `linear-gradient(180deg, rgba(6,24,15,0.48) 0%, rgba(6,24,15,0) 42%)` | `linear-gradient(180deg, rgba(26,26,26,0.45) 0%, rgba(26,26,26,0) 42%)` | Contrast behind `BESTSELLER` / heart / back icons |
| **Gold CTA Sheen** | `linear-gradient(135deg, #C9A457 0%, #B89143 60%, #A67E32 100%)` | `linear-gradient(135deg, #FFB443 0%, #F58220 100%)` | Optional subtle finish on hero pill CTAs |
| **Image Skeleton Shimmer** | `linear-gradient(90deg, #F2F0EA 0%, #FAF9F5 50%, #F2F0EA 100%)` | `linear-gradient(90deg, #F2F2F2 0%, #FAFAFA 50%, #F2F2F2 100%)` | Loading placeholder animation for photos |
| **Order Success Radial Glow** | `radial-gradient(circle, rgba(21,115,71,0.18) 0%, rgba(21,115,71,0) 70%)` | `radial-gradient(circle, rgba(34,177,76,0.2) 0%, rgba(34,177,76,0) 70%)` | Soft halo behind confirmation checkmark |

---

## 3. Typography System

### 3.1 Font Pairing *(Google Fonts)*

| Role | Family | Fallback Stack | Loaded Weights | Personality |
| :--- | :--- | :--- | :--- | :--- |
| **Display / Brand Serif** | `Playfair Display` | `'Cormorant Garamond', Georgia, serif` | `500, 600, 700` | Upscale editorial heritage (brand logo, hero headlines, promo titles) |
| **Script Accent** | `Great Vibes` *(or `Allura`)* | `'Brush Script MT', cursive` | `400` | Used sparingly (1–2 words only, e.g., `"Good Food"`) for warmth |
| **UI & Body Sans-Serif** | `Plus Jakarta Sans` | `'Inter', system-ui, -apple-system, sans-serif` | `400, 500, 600, 700, 800` | Geometric, crisp readability for menus, buttons, prices, steppers |
| **Tabular Numerals** | `Plus Jakarta Sans` + `font-variant-numeric: tabular-nums;` | — | `600, 700` | Keeps prices (`$14.99`), cart totals, ratings, and countdown ETA (`12 min`) aligned without jitter |

> **Theme B Font Swap:** Replace `Playfair Display` with `Poppins` (`600, 700, 800`) and omit the script accent for the energetic GoMeal delivery vibe.

### 3.2 Responsive Type Scale

| Token | Desktop (`≥1024px`) | Mobile (`<640px`) | Line Height | Letter Spacing | Weight / Family | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `logo-mark` | `26px` | `20px` | `1.1` | `+0.14em` | `600` Playfair Display | `TASTE HAVEN` wordmark |
| `logo-sub` | `10px` | `9px` | `1.2` | `+0.28em` | `500` Plus Jakarta Sans | `• RESTAURANT •` subtitle |
| `display-script` | `28px` | `20px` | `1.0` | `0` | `400` Great Vibes | `"Good Food"` accent |
| `display-hero` | `52px` (`clamp(2rem, 4.2vw, 3.25rem)`) | `28px` | `1.08` | `+0.02em` | `600` Playfair Display | `GOOD FOOD. GOOD MOOD. GREAT MEMORIES.` |
| `h1-promo` | `36px` | `22px` | `1.15` | `+0.01em` | `600` Playfair Display | `ENJOY 20% OFF` |
| `h2-section` | `28px` | `20px` | `1.25` | `-0.01em` | `700` Plus Jakarta Sans | `Popular Dishes`, `Your Cart`, `Checkout` |
| `h3-card` | `17px` | `15px` | `1.3` | `-0.01em` | `700` Plus Jakarta Sans | Dish card titles |
| `body-base` | `15px` | `14px` | `1.55` | `0` | `400` Plus Jakarta Sans | Dish detail description, hero copy |
| `body-card` | `13px` | `12px` | `1.45` | `0` | `400` Plus Jakarta Sans | 2-line dish card blurbs |
| `price-lg` | `26px` | `22px` | `1.1` | `-0.01em` | `800` Plus Jakarta Sans (tabular) | Dish detail / checkout total |
| `price-card` | `17px` | `15px` | `1.1` | `0` | `700` Plus Jakarta Sans (tabular) | Card prices (`$14.99`) |
| `label-btn` | `13px` | `12px` | `1.0` | `+0.06em` | `700` Plus Jakarta Sans | Uppercase pill CTAs (`BOOK A TABLE`, `ORDER NOW`) |
| `label-nav` | `13px` | `10.5px` | `1.2` | `+0.01em` | `500/600` Plus Jakarta Sans | Top nav / bottom nav labels |
| `badge-micro` | `10.5px` | `9.5px` | `1.0` | `+0.08em` | `700` Plus Jakarta Sans | `BESTSELLER`, `CHEF'S PICK`, `POPULAR` |

---

## 4. Iconography System

- **Library:** `Lucide Icons` (clean uniform rounded geometric strokes) supplemented by **2 custom inline SVGs**:
  1. **Brand Botanical Laurel Sprig** (3–5 delicate leaves curving diagonally above `TASTE HAVEN`, colored `#B89143`, `24–32px`).
  2. **Takeout Bag Cloche Illustration** (used on Order Confirmation screen; forest green & gold minimalist vector or crisp PNG).
- **Default Stroke Rules:** `stroke-width: 1.75px` (1.5px inside circular category icons for airy elegance), `stroke-linecap: round`, `stroke-linejoin: round`.
- **Active Fill Rule:** Selected nav tab (`Home`) and rating stars (`Star`) switch to **solid filled**. Inactive icons remain **outline**.

### Complete Icon Mapping

| Context | Icon Name (`lucide`) | Size | Default Color | Active Color |
| :--- | :--- | :--- | :--- | :--- |
| Hamburger Menu | `menu` | `22px` | `#122018` | `#0D2B1D` |
| Search Input | `search` | `18px` | `#556159` | `#0D2B1D` |
| Filter Toggle | `sliders-horizontal` | `18px` | `#FFFFFF` (on `#0D2B1D` circle) | `#B89143` |
| User Profile | `user-round` | `21px` | `#122018` | `#0D2B1D` |
| Cart / Bag Header | `shopping-cart` | `21px` | `#122018` | `#0D2B1D` |
| Location Selector | `map-pin` + `chevron-down` | `18px / 14px` | `#0D2B1D` | — |
| Notifications | `bell` | `20px` | `#122018` | `#0D2B1D` |
| Category: All Menu | `concierge-bell` (cloche) | `24px` | `#122018` | `#B89143` (on `#0D2B1D` circle) |
| Category: Starters | `croissant` | `24px` | `#122018` | `#B89143` |
| Category: Main Course | `soup` / `utensils-crossed` | `24px` | `#122018` | `#B89143` |
| Category: Beverages | `cup-soda` | `24px` | `#122018` | `#B89143` |
| Category: Desserts | `cake-slice` | `24px` | `#122018` | `#B89143` |
| Category: Offers | `badge-percent` | `24px` | `#122018` | `#B89143` |
| Rating Star | `star` *(filled)* | `14px` | `#B89143` | `#B89143` |
| Quick Add / Stepper | `plus` / `minus` | `16px` | `#FFFFFF` / `#122018` | — |
| CTA Arrow | `arrow-right` | `14px` | `#0D2B1D` (inside white circle) | translates `+3px` right |
| Favorite Toggle | `heart` | `18px` | `#FFFFFF` / `#556159` | `#C93B3B` filled |
| Bottom Nav: Home | `home` | `22px` | `#556159` | `#0D2B1D` filled |
| Bottom Nav: Menu | `utensils` | `22px` | `#556159` | `#0D2B1D` |
| Bottom Nav: Order Online | `shopping-bag` | `24px` | `#FFFFFF` (floating circle) | `#B89143` ring |
| Bottom Nav: Reservations | `calendar-days` | `22px` | `#556159` | `#0D2B1D` |
| Bottom Nav: More | `more-horizontal` | `22px` | `#556159` | `#0D2B1D` |
| Coupon Row | `ticket-percent` | `20px` | `#B89143` | — |
| Delete / Clear Cart | `trash-2` | `19px` | `#C93B3B` | — |
| Delivery Address / Time / Pay | `map-pin` / `clock-3` / `credit-card` | `18px` | `#0D2B1D` | — |
| Rider Call | `phone` | `18px` | `#0D2B1D` | `#1E8E5A` |
| Tracking Stepper Icons | `receipt`, `chef-hat`, `bike`, `check-circle-2` | `16px` | `#7A857E` | `#FFFFFF` on `#0D2B1D` |
| Profile List | `clipboard-list`, `map-pin`, `wallet`, `gift`, `help-circle`, `info`, `log-out` | `19px` | `#122018` (`#C93B3B` logout) | — |

---

## 5. Shapes, Radii & Borders

Consistent rounded-editorial geometry prevents visual harshness while remaining crisp and high-end:

| Element | Border Radius | Border Style | Notes |
| :--- | :--- | :--- | :--- |
| **Hero Banner & Promo Cards** | `20px` mobile / `24px` tablet / `28px` desktop (`--radius-hero`) | None (uses shadow + photo bleed) | Signature container curvature |
| **Bottom Sheets & Modals** | `28px 28px 0 0` (top corners) | Top hairline `var(--border-hairline)` | Slide-up Dish Detail / Cart / Tracking sheets |
| **Dish Cards & Checkout Summary** | `18px` | `1px solid var(--border-card)` | Crisp ivory separation |
| **Card Inner Image Frame** | `14px` *(if inset)* or `18px 18px 0 0` *(flush)* | None | Default: **flush top** matching card top radius |
| **List Row Thumbnails** | `12px` | None | `72×72px` square ratio |
| **Search Input, CTAs, Badges, Filter Pills** | `9999px` *(full pill)* | Input: `1px solid var(--border-hairline)` | Unified pill interaction language |
| **Category Icon Buttons** | `50%` *(circle)* | Inactive: `1px solid var(--border-hairline)` | `56px` mobile, `68px` desktop |
| **Quick-Add `+` Buttons & Nav FAB** | `50%` *(circle)* | FAB: `4px solid var(--surface-card)` halo cutout | Creates floating notch illusion |
| **Quantity Stepper Container** | `9999px` | `1px solid var(--border-hairline)` | `-  1  +` compact inline capsule |
| **Form Inputs (Reservation / Address)** | `12px` | `1px solid var(--border-input)` → focus `var(--brand-primary)` | High tap target `48px` height |
| **Dividers** | `0` | `1px solid var(--border-divider)` | Soft warm divider, never stark `#000` |

---

## 6. Spacing, Grid & Responsive Placements

### 6.1 Base Spacing Unit (`4px` Grid)
`4px` (`1`) • `8px` (`2`) • `12px` (`3`) • `16px` (`4`) • `20px` (`5`) • `24px` (`6`) • `32px` (`8`) • `40px` (`10`) • `48px` (`12`) • `64px` (`16`) • `80px` (`20`)

### 6.2 Breakpoints & Container Grid

| Breakpoint | Range | Columns | Gutter | Horizontal Padding | Max Width | Navigation Pattern |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Mobile** | `<640px` | `4` (horizontal scroll for popular dishes) | `12px` | `16px` | `100%` | Minimal top bar + **fixed 5-item bottom nav** with raised center `Order Online` FAB |
| **Tablet** | `640px – 1023px` | `8` (2–3 dish cards/row) | `16px` | `24px` | `100%` | **Sticky top bar + inline links** (no bottom nav) |
| **Desktop** | `1024px – 1439px` | `12` (3–4 dish cards/row) | `24px` | `32px` | `1280px` | **Sticky top navbar** (no bottom bar) + **slide-over right Cart Drawer** |
| **Wide Desktop** | `≥1440px` | `12` (4 dish cards/row) | `24px` | `40px` | `1360px` | Sticky top navbar, centered editorial frame |

### 6.3 Structural Wireframe — Desktop Homepage (`1280px`)

```text
+------------------------------------------------------------------------------+
| [Leaf] TASTE HAVEN   Home  Menu  Order  Reserve  About  [Search...] [U] [C3] |  76px rest / 64px scrolled
+------------------------------------------------------------------------------+
|                                                                              |
|  +------------------------------------------------------------------------+  |
|  | Good Food  [leaf]                           .--------------------.     |  |
|  | GOOD FOOD.                                 /   Moody Plated       \    |  |  460px height
|  | GOOD MOOD.                                |    Glazed Salmon       |   |  |  28px radius
|  | GREAT MEMORIES.                            \   Asparagus & Lemon  /    |  |
|  | Fresh ingredients, unique flavors...        '--------------------'     |  |
|  | [ BOOK A TABLE (→) ]  ( ORDER ONLINE )             o  *  o  o          |  |
|  +------------------------------------------------------------------------+  |
|                                                                              |
|       (O)        (o)        (o)        (o)        (o)        (o)             |  68px circles
|     All Menu   Starters  Main Course Beverages  Desserts   Offers            |  32px gap
|                                                                              |
|  Popular Dishes                                                 View All ->  |
|  +-------------------+  +-------------------+  +-------------------+  +---+  |
|  | [BESTSELLER]      |  | [CHEF'S PICK]     |  | [POPULAR]         |  |...|  |  4-col grid
|  |   (Pasta Photo)   |  |   (Steak Photo)   |  |  (Quinoa Photo)   |  |   |  |  24px gap
|  | Creamy Alfredo    |  | Grilled Ribeye    |  | Healthy Quinoa    |  |   |  |
|  | ★ 4.8 (1.2K+)     |  | ★ 4.9 (856+)      |  | ★ 4.7 (743+)      |  |   |  |
|  | $14.99        (+) |  | $24.99        (+) |  | $12.99        (+) |  |   |  |
|  +-------------------+  +-------------------+  +-------------------+  +---+  |
|                                                                              |
|  +------------------------------------------------------------------------+  |
|  | WEEKEND SPECIAL                            [ Chocolate Lava Cake +     |  |  260px height
|  | ENJOY 20% OFF ON ALL ORDERS                  Vanilla Ice Cream ]       |  |  24px radius
|  | [ ORDER NOW (→) ]                                                      |  |
|  +------------------------------------------------------------------------+  |
|                                                                              |
|  +-------------------- 3-Col Story / Dine-In / Hours Footer -------------+  |
+------------------------------------------------------------------------------+
```

### 6.4 Structural Wireframe — Mobile Homepage (`390×844px`)

```text
+-----------------------------------+
| [=]      [Leaf] TASTE HAVEN  [U][C3]| 56px header
|          • RESTAURANT •            |
| ( 🔍 Search dishes, cuisines... )(≡)| 44px bar + 44px circle
+-----------------------------------+
| +-------------------------------+ |
| | Good Food [leaf]  [Salmon]    | | 210px height
| | GOOD FOOD. GOOD MOOD.         | | 20px radius
| | GREAT MEMORIES.               | |
| | [BOOK A TABLE ->]   o * o o   | |
| +-------------------------------+ |
| (O)   (o)   (o)   (o)   (o)   (o) | h-scroll row
| All  Start Main  Bev  Dess Offer  |
| Popular Dishes         View All ->|
| +---------------+ +-------------+ | h-scroll snap
| | [BESTSELLER]  | | [CHEF'S]    | | cards ~156px wide
| | Alfredo Pasta | | Ribeye      | |
| | $14.99    (+) | | $24.99  (+) | |
| +---------------+ +-------------+ |
| +-------------------------------+ |
| | WEEKEND SPECIAL [Lava Cake]   | | 132px banner
| | ENJOY 20% OFF   [ORDER NOW ->]| |
| +-------------------------------+ |
+-----------------------------------+
| Home  Menu   (BAG)   Reserve More | 64px fixed + 16px FAB lift
+-----------------------------------+
```

### 6.5 Complete 11-Screen & Modal Placement Inventory

> **Navigation Routing Clarity:**
> - **Desktop `Order` / Mobile Center `Order Online` FAB:** Opens the **Full Menu** in ordering mode (header cart badge `[C3]` opens the Cart Drawer directly).
> - **Mobile `[=]` Hamburger Drawer:** Full site links (`Home`, `Menu`, `Reservations`, `Offers`, `About`), plus **Theme Toggle (`Botanical / Express`)** and **Currency Toggle (`$ USD / ₹ INR`)**.
> - **Mobile `More` Tab:** Compact sheet with `Offers & Rewards`, `Help & Support`, `About`, `Theme / Currency`.
> - **Mobile `[U]` Icon:** Opens **Profile & Account** (works as guest view with optional mock Sign-In).

| # | Screen / View | Scope (v1) | Desktop Layout | Mobile Layout | Primary Elements & Placement |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **Brand Splash / Intro** | Optional PWA | Skipped (loads Home directly) | Full-bleed `var(--brand-primary)` | Centered gold laurel + wordmark + cloche + tagline + dish hero cutout |
| **2** | **Onboarding** | Optional first-launch | Skipped | Full-screen canvas | Top skip link, circular dish visual + floating leaves, dots, `Get Started`, `Sign In` |
| **3** | **Home / Discovery** | **Core** | Full 12-col editorial layout | Vertical stack + sticky bottom nav | Header, search + filter, hero carousel, category strip, Popular Dishes, side-split promo banner, 3-col footer |
| **4** | **Full Menu & Restaurant Info** | **Core** | 2-col (`260px` sticky filter sidebar + 3-col dish grid) | Hero banner → tabs (`Menu / Reviews / About`) → category pills → dish rows | Dietary toggles (`Veg`, `Vegan`, `Gluten-Free`, `Spicy`), price sort, live search |
| **5** | **Dish Detail** | **Core** | Centered modal (`780px` wide, 2-col photo left / options right) | Full-height slide-up sheet | Hero photo, favorite heart, rating, price, description, modifier checkboxes/radios, optional special note, `- 1 +` stepper, sticky `Add to Cart • $XX.XX` |
| **6** | **Your Cart** | **Core** | Right slide-over drawer (`420px` wide) | Full screen | Item rows w/ inline steppers (different modifiers = distinct rows), clear-all trash icon, `Apply Coupon` row, fulfillment toggle (`Delivery / Pickup`), bill summary, sticky `Proceed to Checkout →` |
| **7** | **Checkout** | **Core** | 2-col (`7-col` forms left + `5-col` sticky bill summary right) | Vertical single column | Toggle `Delivery / Pickup`; editable Address *(Delivery only)* / Time Slot / Payment Method (`Card / Wallet / Cash` + `UPI` for `₹` INR), coupon strip, bill breakdown, `Place Order` |
| **8** | **Order Confirmation** | **Core** | Centered celebration card (`540px` max) | Full screen | Confetti burst, emerald checkmark w/ halo, takeout bag graphic, order ID (`#TH-4821`), `Track Order` & `Order More` |
| **9** | **Live Order Tracking** | **Core** | Split view (left 60% SVG map, right 40% live timeline card) | Top 52% SVG map + draggable bottom sheet | Stylized light SVG map (`Delivery`) or Kitchen Status Card (`Pickup`), driver avatar + `"On the way"` dot + call CTA, `"Arriving in 12 min"`, 4-stage horizontal stepper |
| **10** | **Table Reservation** | **Core** | Centered split card (ambience photo left, booking form right) | Full screen/modal | Guest count pills (`2, 4, 6, 8+`), date picker, time slot chips (`6:30 PM`, `7:00 PM`, `7:30 PM`, `8:00 PM`), seating preference (`Indoor / Patio / Booth`), confirm button |
| **11** | **Profile & Account** | **Core (lightweight tabs)** | Sidebar tab view (`240px` nav + content panel) | Vertical settings list | Avatar, name/email, `My Orders`, `Saved Addresses`, `Payment Methods`, `Offers & Rewards`, `Reservations`, `Help & Support`, `About`, `Log Out` |

---

## 7. Effects, Elevation & Depth

Use subtle, warm-tinted botanical shadows (derived from `#0D2B1D`, **never** harsh pure black `#000000`):

| Level | CSS Value | Usage |
| :--- | :--- | :--- |
| **Elevation 0 (Flat)** | `none` | Page canvas, inactive pills, dividers |
| **Elevation 1 (Card Rest)** | `0 4px 16px -4px rgba(13, 43, 29, 0.06), 0 1px 3px rgba(13, 43, 29, 0.04)` | Dish cards, search bar, list summary cards |
| **Elevation 2 (Card Hover / Dropdown)** | `0 12px 28px -6px rgba(13, 43, 29, 0.12), 0 4px 10px rgba(13, 43, 29, 0.06)` | Hovered dish card, location dropdown, promo banners |
| **Elevation 3 (Hero & Sticky Bars)** | `0 -6px 24px rgba(13, 43, 29, 0.08)` *(bottom nav)* / `0 18px 40px -12px rgba(6, 24, 15, 0.35)` *(hero banner)* | Bottom nav bar, hero carousel, right Cart drawer |
| **Elevation 4 (Floating FAB & Modal)** | `0 10px 24px rgba(13, 43, 29, 0.28)` | Raised `Order Online` bottom FAB, modals, toast notifications |
| **Gold Glow Focus / Hover** | `0 6px 20px rgba(184, 145, 67, 0.38)` | Hover accent on `BOOK A TABLE` / `ORDER NOW` gold pill buttons |
| **Glassmorphism Blur** | `backdrop-filter: blur(12px) saturate(140%); background: rgba(250, 249, 245, 0.86);` | Sticky desktop header on scroll, floating back/heart buttons over photos (`rgba(13,43,29,0.45)`) |
| **Noise / Grain Overlay** *(optional)* | SVG `feTurbulence` at `2.5%` opacity | Subtle fine-dining linen paper feel inside deep green hero cards |
| **Focus Ring (A11y)** | `outline: 2px solid var(--accent-gold-text); outline-offset: 2px;` | Keyboard navigation visibility (≥4.8:1 on light surfaces; use `#C9A457` on dark surfaces) |

---

## 8. Animations, Micro-Interactions & Transitions

### 8.1 Timing & Easing Tokens

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--ease-editorial` | `cubic-bezier(0.22, 1, 0.36, 1)` | Smooth luxurious deceleration (drawers, hero slides, card reveals) |
| `--ease-snappy` | `cubic-bezier(0.2, 0, 0, 1)` | Crisp button presses, active pills, stepper ticks |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Playful badge pops, cart counter bounce, favorite heart burst |
| `--dur-fast` | `150ms` | Hover colors, icon scale, tap feedback |
| `--dur-base` | `260ms` | Card lift, tab indicator slide, filter crossfade |
| `--dur-slow` | `420ms` | Drawers, modals, hero cross-fade |
| `--dur-celebrate` | `750ms` | Confirmation checkmark stroke draw & confetti burst |

### 8.2 Complete Motion Choreography

| Interaction / Element | Trigger | Animation Spec |
| :--- | :--- | :--- |
| **Hero Carousel Auto-Slide** | Every `6000ms` (paused on hover/focus) | Current photo crossfades (`opacity 1→0`, `scale 1→1.04`) while incoming text staggers up (`translateY(14px)→0`, `60ms` between script, headline, subtitle, CTA). Active dot widens into a `24px` pill (`width` transition `260ms`). |
| **Sticky Header Scroll State** | `scrollY > 24px` | Background shifts from transparent/ivory to frosted glass (`blur(12px)`) + subtle hairline border bottom + height tightens `76px → 64px` (`220ms`). |
| **Category Icon Switch** | Click/tap category | Active dark green circle background morphs smoothly (`scale 0.85 → 1`), gold icon bounces subtly, dish grid below cross-fades out (`120ms`) and staggers in (`40ms` per card, max 6 cards). |
| **Dish Card Hover (Desktop)** | Pointer enter | Card translates `translateY(-4px)`, elevation shifts `L1 → L2`, food photo gently zooms `scale(1.06)` inside `overflow: hidden` frame (`420ms --ease-editorial`). |
| **Quick-Add `+` Button → Cart Feedback** | Click `+` | Button squishes `scale(0.88)` → springs `scale(1.08) → 1`, icon morphs `+` → checkmark (`180ms`), header cart badge bounces (`scale 1→1.35→1`, `--ease-spring`), optional mini toast slides in bottom-right (`"Added Creamy Alfredo Pasta • View Cart"`). |
| **Favorite Heart Toggle** | Click heart | Outline swaps to `#C93B3B` filled with quick spring pop (`scale 0.7 → 1.25 → 1`, `320ms`). |
| **CTA Arrow Nudge** | Hover pill button | Inner white arrow circle shifts `translateX(3px)`, button brightness lifts `+4%` with subtle Gold Glow shadow (`200ms`). |
| **Tab Underline Indicator** | Switch `Menu / Reviews / About` | Shared sliding underline bar (`layout` / `transform: translateX`) glides smoothly to active tab width (`260ms --ease-editorial`). |
| **Cart Drawer & Dish Modal** | Open / Close | Backdrop fades `0→1` (`rgba(6,24,15,0.48)` + `blur(4px)`), drawer slides `translateX(100%)→0` (desktop) or bottom sheet slides `translateY(100%)→0` (mobile) over `360ms --ease-editorial`. |
| **Coupon Applied** | Valid code entered | Input flashes soft emerald border, savings line slides open smoothly (`grid-template-rows: 0fr→1fr`), total numeral ticks down (`count-up` / opacity slide). |
| **Order Confirmation** | Order placed | Checkmark circle scales in (`--ease-spring`), inner SVG path draws via `stroke-dashoffset` (`500ms`), 18–24 subtle gold/emerald/cream confetti rectangles drift & fade over `1.4s` (no heavy canvas library needed). |
| **Live Order Tracking** | Screen active | Rider scooter marker translates smoothly along SVG cubic-Bezier route path; active stage dot pulses softly (`scale 1→1.45→1`, `opacity 0.6→0`, `1.8s infinite`); `"On the way"` emerald dot breathes (`2s infinite`). |
| **Scroll Reveal** | IntersectionObserver (`15%` visible) | Sections rise cleanly once (`opacity 0→1`, `translateY(20px)→0`, `500ms --ease-editorial`). Never hide above-the-fold hero content! |
| **Loading State** | Async fetch | Smooth horizontal shimmer skeleton matching exact card heights (prevents CLS layout shift). |
| **Reduced Motion Compliance** | `@media (prefers-reduced-motion: reduce)` | Disable parallax, confetti, auto-carousel, and translate distances; retain gentle `150ms` opacity fades only. |

---

## 9. Photography, Illustration & Media Art Direction

### 9.1 Photographic Style Rules
- **Lighting:** Warm directional side/backlight (golden-hour or candlelit bistro ambience), highlighting glossy sauces, sear marks, melted textures, and fresh herbs.
- **Plating & Color Harmony:** Matte charcoal/dark stoneware plates for **hero & promo banners** (blends seamlessly into `#0D2B1D` forest green); soft cream/warm ceramic bowls for **dish cards** (pops cleanly against `#FFFFFF` surfaces).
- **Color Grading:** Warm highlights, rich natural greens (basil, asparagus, avocado, rosemary), zero overly desaturated Instagram filters, zero harsh cold blue flash lighting.
- **Negative Space Rule:** Hero and promo images must reserve **left 40–45%** dark/uncluttered space for crisp typography placement.

### 9.2 Image Slot Specifications

| Slot | Aspect Ratio | Recommended Resolution | Format / Compression | Object Fit & Treatment |
| :--- | :--- | :--- | :--- | :--- |
| **Desktop Hero Banner** | `16:6` (`~2.6:1`) | `1920×740px` | WebP/AVIF `<220KB` | `object-cover object-right`, left scrim overlay |
| **Mobile Hero Banner** | `16:10` | `960×600px` | WebP/AVIF `<110KB` | `object-cover`, stronger left-bottom scrim |
| **Popular Dish Cards** | `4:3` | `800×600px` | WebP `<90KB` | `object-cover object-center`, subtle zoom on hover |
| **Menu List Thumbnails** | `1:1` | `320×320px` | WebP `<35KB` | `object-cover`, rounded `12px` |
| **Dish Detail Hero** | `4:3` (desktop) / `16:11` (mobile) | `1200×900px` | WebP `<160KB` | `object-cover`, top dark vignette for overlay buttons |
| **Weekend Promo Banner** | **Side-split** (`52%` copy / `48%` photo; photo `16:10` desktop, `4:3` mobile) | `960×600px` | WebP `<140KB` | Avoids awkward vertical crop inside `260px` desktop / `132px` mobile banners |
| **Restaurant Story / Ambience** | `4:5` or `3:2` | `1000×750px` | WebP `<130KB` | Candlelit interior, chef plating, cocktail bar |
| **Profile Avatar** | `1:1` | `200×200px` | WebP `<25KB` | `rounded-full object-cover` |
| **Tracking Map Background** | **Inline Vector SVG** | Responsive `viewBox` | Inline SVG `<15KB` | Zero API key, offline-ready; cream/sage land (`#F4F2EC`), white roads, `#DCE5DD` parks, `var(--brand-primary)` route |

### 9.3 Curated Starter Dish Photography Shots
1. **Hero Slide 1:** Pan-seared glazed Atlantic salmon on creamy mashed potatoes with charred asparagus, halved cherry tomato, microgreens, lemon wheel on dark matte plate.
2. **Hero Slide 2:** Wood-fired artisan Margherita/burrata pizza with blistered crust & fresh basil over dark slate table.
3. **Hero Slide 3:** Candlelit table spread with signature craft cocktails & shared appetizer boards.
4. **Popular Card 1:** Creamy Fettuccine Alfredo Pasta with shaved parmesan, cracked black pepper, and fresh herb garnish in warm white bowl.
5. **Popular Card 2:** Grilled Ribeye Steak sliced slightly with garlic-herb compound butter, rosemary sprig, and roasted cherry tomatoes.
6. **Popular Card 3:** Healthy Quinoa & Avocado Power Bowl with crisp cucumber, edamame, roasted peppers, pomegranate/seeds, lemon dressing.
7. **Promo Banner:** Warm molten Chocolate Lava Cake with glossy chocolate drizzle, fresh halved strawberry, mint sprig, and scoop of vanilla bean ice cream.

---

## 10. Component State Matrix

| Component | Default | Hover / Focus | Active / Pressed | Disabled / Loading |
| :--- | :--- | :--- | :--- | :--- |
| **Gold Pill CTA** (`BOOK A TABLE`, `ORDER NOW`) | `#B89143` bg, `#0D2B1D` text/arrow | `#C9A457` bg, gold glow shadow, arrow `+3px` | `scale(0.97)`, `#A67E32` bg | `opacity: 0.45`, no pointer |
| **Primary Forest CTA** (`Place Order`) | `#0D2B1D` bg, `#FFFFFF` text | `#16422D` bg, slight lift | `scale(0.98)`, `#06180F` bg | `#E6E2D8` bg, `#7A857E` text, spinner |
| **Category Circle** | `#FFFFFF` bg, `#E6E2D8` border, dark icon | Soft tint `#F8F2E4`, gold border | `#0D2B1D` bg, `#B89143` icon, semibold label | N/A |
| **Quick-Add `+` Button** | `#0D2B1D` circle, `#FFFFFF` `+` | `#16422D`, `scale(1.06)` | Morphs into inline `- 1 +` pill once item qty ≥ 1 *(optional enhanced UX)* | Out-of-stock: muted `#E6E2D8` `"Sold out"` tag |
| **Input Field** | `#FFFFFF` bg, `#E6E2D8` border | Border `#B89143` | Border `#0D2B1D`, ring `rgba(13,43,29,0.1)` | Error: border `#C93B3B` + helper text |
| **Nav Item (Mobile Bottom)** | `#556159` outline | `#0D2B1D` | `#0D2B1D` filled + subtle `4px` dot beneath label | N/A |
| **Badge (`BESTSELLER`, etc.)** | `rgba(13,43,29,0.92)` + `#FFFFFF` text *(or `#B89143` for `CHEF'S PICK` variant)* | Static | Static | Static |

---

## 11. Interactive Flow Diagram

```mermaid
flowchart LR
    Home["Home / Discovery"] --> Menu["Full Menu & Filters"]
    Home --> Reserve["Table Reservation Modal"]
    Home --> QuickAdd["Quick-Add (+)"]
    Menu --> Dish["Dish Detail Modal / Sheet"]
    Dish --> Cart["Cart Drawer / Screen"]
    QuickAdd --> Cart
    Cart --> Coupon["Apply Coupon (SAVE20)"]
    Coupon --> Checkout["Checkout (Address, Time, Payment)"]
    Checkout --> Confirm["Order Confirmation"]
    Confirm --> Track["Live Order Tracking (4-Stage)"]
    Home --> Profile["Profile / Orders / Saved"]
    Profile --> Track
```

### Quick-Add, Coupon & Pricing Calculation Rules
- **Quick-Add `+` with modifiers:** If a dish has **required modifiers** (e.g., steak doneness, size), tapping `+` opens the Dish Detail modal/sheet; otherwise `+` adds 1 default item immediately. Identical dishes with different modifier sets become separate cart rows.
- **Single-coupon policy:** One promo code active per order (no stacking). Clicking `ORDER NOW` on the Weekend Special banner auto-applies `SAVE20`.
- **Promo Codes:**
  - `SAVE20` — `20% OFF` item subtotal.
  - `FIRST50` — `50% OFF` item subtotal, capped at `$15.00` / `₹150`.
- **Order Math (post-discount):**
  1. `Discounted Subtotal = max(0, Item Total − Promo Discount)`
  2. `Delivery Fee = $0` for **Pickup** or if `Discounted Subtotal ≥ $40` (`₹400`); otherwise `$3.99` (`₹40`).
  3. `Tax / Platform Fee` calculated on `Discounted Subtotal` (default demo rate `8%` / `₹10` flat platform fee).
  4. **`Total = Discounted Subtotal + Delivery Fee + Tax / Platform Fee`**.

---

## 12. Accessibility & Quality Checklist

- [ ] **Color Contrast:** All body/button combinations meet **WCAG 2.1 AA (≥4.5:1)**; large display text meets **≥3:1**.
- [ ] **Touch Targets:** Minimum `44×44px` interactive hit area for mobile `+` buttons, steppers, category circles, and back/heart overlay icons.
- [ ] **Keyboard Navigation:** Logical `Tab` order, `Escape` closes modals/drawers, arrow keys move carousel slides & category tabs, visible gold focus ring.
- [ ] **ARIA Semantics:** `aria-live="polite"` on cart count badge and order status updates; `aria-label` on icon-only buttons (`Add Creamy Alfredo Pasta to cart`, `Remove item`, `Filter menu`).
- [ ] **Motion Respect:** Global `@media (prefers-reduced-motion: reduce)` override.
- [ ] **Dietary Clarity:** Never rely on color alone for Veg/Vegan/Spicy badges—pair dot/color with explicit text tooltip or label.
- [ ] **Performance Targets:** Lazy-load below-the-fold dish photos (`loading="lazy"`), explicit `aspect-ratio` containers (zero CLS), preload hero font weights (`Playfair Display 600`, `Plus Jakarta Sans 400/700`).

---

## 13. Copy-Ready CSS Custom Properties (`tokens.css`)

```css
/* =========================================================
   TASTE HAVEN HYBRID — DESIGN TOKENS
   Default: Theme A (Botanical Fine-Casual: Forest Green & Gold)
   Add [data-theme="express"] to <html> for Theme B (GoMeal Orange)
   ========================================================= */

:root {
  /* Fonts */
  --font-display: 'Playfair Display', 'Cormorant Garamond', Georgia, serif;
  --font-script: 'Great Vibes', 'Brush Script MT', cursive;
  --font-sans: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif;

  /* Theme A: Botanical Fine-Casual (Default) */
  --brand-primary: #0D2B1D;
  --on-primary: #FFFFFF;
  --brand-primary-deep: #06180F;
  --brand-primary-hover: #16422D;
  --brand-primary-soft: #E8F0EC;
  --brand-primary-text: #0D2B1D;

  --accent-gold: #B89143;
  --on-accent: #0D2B1D;
  --accent-gold-bright: #C9A457;
  --accent-gold-text: #8A6822;
  --accent-gold-soft: #F8F2E4;

  --surface-canvas: #FAF9F5;
  --surface-card: #FFFFFF;
  --surface-subtle: #F2F0EA;
  --border-hairline: #E6E2D8;
  --border-card: #ECE9E1;
  --border-input: #D9D4C8;
  --border-divider: #EFECE4;

  --text-primary: #122018;
  --text-secondary: #556159;
  --text-muted: #616D65;
  --text-inverse: #FFFFFF;
  --text-inverse-muted: #C7D0CA;

  --status-success: #1E8E5A;
  --status-success-dark: #157347;
  --status-warning: #C88A1E;
  --status-warning-dark: #946200;
  --status-danger: #C93B3B;
  --status-info: #2B6CB0;

  /* Theme-Scoped Gradients */
  --grad-hero: linear-gradient(95deg, #06180F 0%, rgba(13,43,29,0.94) 38%, rgba(13,43,29,0.55) 62%, rgba(13,43,29,0.08) 100%);
  --grad-promo: linear-gradient(90deg, #071A11 0%, rgba(13,43,29,0.92) 48%, rgba(13,43,29,0.12) 100%);
  --grad-card-top: linear-gradient(180deg, rgba(6,24,15,0.48) 0%, rgba(6,24,15,0) 42%);

  /* Radii */
  --radius-hero-mobile: 20px;
  --radius-hero-tablet: 24px;
  --radius-hero: 28px;
  --radius-sheet: 28px;
  --radius-card: 18px;
  --radius-thumb: 12px;
  --radius-input: 12px;
  --radius-pill: 9999px;

  /* Elevation (warm forest tint) */
  --shadow-card: 0 4px 16px -4px rgba(13, 43, 29, 0.06), 0 1px 3px rgba(13, 43, 29, 0.04);
  --shadow-hover: 0 12px 28px -6px rgba(13, 43, 29, 0.12), 0 4px 10px rgba(13, 43, 29, 0.06);
  --shadow-hero: 0 18px 40px -12px rgba(6, 24, 15, 0.35);
  --shadow-nav-bottom: 0 -6px 24px rgba(13, 43, 29, 0.08);
  --shadow-fab: 0 10px 24px rgba(13, 43, 29, 0.28);
  --shadow-gold-glow: 0 6px 20px rgba(184, 145, 67, 0.38);

  /* Motion */
  --ease-editorial: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-snappy: cubic-bezier(0.2, 0, 0, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --dur-fast: 150ms;
  --dur-base: 260ms;
  --dur-slow: 420ms;
  --dur-celebrate: 750ms;

  /* Spacing & Layout */
  --container-max: 1280px;
  --nav-height-desktop: 76px;
  --nav-height-desktop-scrolled: 64px;
  --nav-height-mobile: 64px;
}

/* Alternate Theme B: Vibrant Express Delivery (GoMeal Style, WCAG-Verified) */
[data-theme="express"] {
  --font-display: 'Poppins', 'Plus Jakarta Sans', system-ui, sans-serif;
  --brand-primary: #F58220;
  --on-primary: #1A1A1A;
  --brand-primary-deep: #D9680C;
  --brand-primary-hover: #FF9338;
  --brand-primary-soft: #FFF3E8;
  --brand-primary-text: #B55200;

  --accent-gold: #FF9F1C;
  --on-accent: #1A1A1A;
  --accent-gold-bright: #FFB443;
  --accent-gold-text: #B55200;
  --accent-gold-soft: #FFF8EC;

  --surface-canvas: #FFFFFF;
  --surface-card: #FFFFFF;
  --surface-subtle: #F7F7F7;
  --border-hairline: #ECECEC;
  --border-card: #EAEAEA;
  --border-input: #D6D6D6;
  --border-divider: #F0F0F0;

  --text-primary: #1A1A1A;
  --text-secondary: #595959;
  --text-muted: #6E6E6E;
  --text-inverse: #1A1A1A;
  --text-inverse-muted: #3D240B;

  --status-success: #22B14C;
  --status-success-dark: #177B35;
  --status-warning-dark: #946200;

  --grad-hero: linear-gradient(95deg, #D9680C 0%, rgba(245,130,32,0.92) 48%, rgba(245,130,32,0.22) 100%);
  --grad-promo: linear-gradient(90deg, #FF9338 0%, #F58220 55%, rgba(245,130,32,0.15) 100%);
  --grad-card-top: linear-gradient(180deg, rgba(26,26,26,0.45) 0%, rgba(26,26,26,0) 42%);

  --shadow-card: 0 4px 16px -4px rgba(0, 0, 0, 0.06);
  --shadow-hover: 0 10px 24px -6px rgba(245, 130, 32, 0.18);
  --shadow-hero: 0 16px 36px -10px rgba(217, 104, 12, 0.28);
  --shadow-nav-bottom: 0 -6px 24px rgba(0, 0, 0, 0.07);
  --shadow-fab: 0 10px 24px rgba(217, 104, 12, 0.32);
  --shadow-gold-glow: 0 6px 18px rgba(245, 130, 32, 0.35);
}

/* Omit decorative script eyebrow in Theme B Express mode */
[data-theme="express"] .font-script {
  display: none;
}

/* Accessible Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 150ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 14. Left to the Builder / Implementation Handoff
- Choice of frontend build tool (vanilla HTML/CSS/JS, Vite + React, or Next.js).
- Client-side persistence mechanism (`localStorage` recommended for cart, favorites, recent orders, and theme toggle).
- Exact sample menu JSON schema (fields: `id`, `name`, `category`, `description`, `price`, `rating`, `reviewCount`, `badge`, `dietary[]`, `imageUrl`, `prepTime`, `modifiers[]`).
- Mock live-tracking timer simulation (auto-advance stages every 8–12 seconds during preview/demo mode).
- Optional brand swap config object (`brandName`, `tagline`, `currencySymbol`, `defaultTheme`, `deliveryFee`, `freeDeliveryThreshold`).
