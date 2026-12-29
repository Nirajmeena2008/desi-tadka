# Menu & Dish Catalog PRD — Desi Tadka Web App

**Restaurant:** Desi Tadka *(Unit of Bhagwati Sweets & Confectionery)*  
**Printed Menu Tagline:** *"Taste That's Worth Sharing ..."*  
**Source Data:** Google Maps Listing (Signed-out view: Printed Menu Cover, Printed Menu Page Photo 7, Genuine Food Photos/Videos 1–3 & 8, Review Photos & Topic Tags)

---

## 1. Purpose & Scope
This PRD defines the **data structure, exact verified catalog, UI/UX behavior, and content rules** for the digital menu and food ordering catalog of the Desi Tadka web application.

> [!IMPORTANT]
> **Data Integrity Rule:** Only prices directly observed on the photographed printed menu (Photo 7) are marked as `verified`. Dishes confirmed through Google Maps reviews/photos without a visible price (e.g., Biryani, Paneer Tikka, Curries, Soups, Beverages) are included in the catalog structure as `price_pending` so they can be populated once the owner provides the remaining menu pages.

---

## 2. Menu Data Model (TypeScript Schema)

Designed for a zero-backend static catalog (`src/data/menu.ts`) that supports single prices, Half/Full portions, and piece-count labels:

```ts
export type DietaryType = 'veg' | 'egg' | 'non-veg';

export interface PriceVariant {
  label: string;        // e.g., "Regular", "Half", "Full", "6 Pcs"
  price: number | null; // INR (₹); null if pending owner confirmation
}

export interface MenuItem {
  id: string;
  name: string;
  category:
    | 'chinese-starters-veg'
    | 'chinese-starters-non-veg'
    | 'rice-noodles-gravy'
    | 'biryani'
    | 'tandoor-kebabs'
    | 'north-indian-curries'
    | 'soups-beverages';
  dietary: DietaryType;
  variants: PriceVariant[];
  isBestseller?: boolean;
  isAvailable: boolean;
  priceVerified: boolean;
  description?: string;
}
```

---

## 3. Verified Menu Catalog (40 Items from Google Maps Photo 7)

### 3.1 Chinese Starters — Veg (10 Items)
| # | Dish Name | Dietary | Price (₹) | Notes |
| --- | --- | --- | --- | --- |
| 1 | Finger Chips | Veg | ₹105 | |
| 2 | Veg. Spring Roll | Veg | ₹180 | |
| 3 | Crispy Chilly Potato | Veg | ₹185 | |
| 4 | Crispy Chilly Baby Corn | Veg | ₹235 | |
| 5 | Mushroom Pepper Salt | Veg | ₹235 | |
| 6 | Corn Pepper Salt | Veg | ₹235 | |
| 7 | Paneer Cheese Ball | Veg | ₹255 | |
| 8 | Paneer Lamba | Veg | ₹265 | |
| 9 | Paneer Satay | Veg | ₹270 | |
| 10 | Paneer 65 | Veg | ₹275 | |

### 3.2 Chinese Starters — Non-Veg (10 Items)
| # | Dish Name | Dietary | Price (₹) | Notes |
| --- | --- | --- | --- | --- |
| 11 | Chicken Wings | Non-Veg | ₹195 | |
| 12 | Chicken Spring Roll | Non-Veg | ₹240 | |
| 13 | Crispy Chicken Chilly | Non-Veg | ₹240 | |
| 14 | Crispy Honey Chicken | Non-Veg | ₹255 | |
| 15 | Chicken 65 | Non-Veg | ₹285 | |
| 16 | Chicken Lolly Pop (6Pc) | Non-Veg | ₹285 | **Bestseller** (featured in reviews & Photo 3; foil-wrapped tips) |
| 17 | Chicken Lamba | Non-Veg | ₹295 | |
| 18 | Chicken Satay | Non-Veg | ₹310 | |
| 19 | Chicken Hong Kong | Non-Veg | ₹310 | |
| 20 | Drums of Heaven (6pc) | Non-Veg | ₹310 | |

### 3.3 Rice, Noodles & Gravy (20 Items)
| # | Dish Name | Dietary | Price (₹) | Notes |
| --- | --- | --- | --- | --- |
| 21 | Veg. Chowmein | Veg | ₹170 | |
| 22 | Veg. Hakka Noodles | Veg | ₹180 | *(Printed as "Noddles" on physical menu; normalize on web)* |
| 23 | Veg. Fried Rice | Veg | ₹190 | |
| 24 | Egg. Fried Rice | Egg | ₹190 | Tag as `egg` (or show under Egg/Non-Veg filter) |
| 25 | Chicken Chilly Bone | Non-Veg | ₹200 | |
| 26 | Paneer Chowmein | Veg | ₹205 | |
| 27 | Veg. Manchurian | Veg | ₹205 | |
| 28 | Chicken Fried Rice | Non-Veg | ₹210 | |
| 29 | Chicken Chowmein | Non-Veg | ₹220 | |
| 30 | Paneer Chilly | Veg | **₹130 / ₹220** | **Half / Full** variant selector |
| 31 | Chicken Chilly B/L (Boneless) | Non-Veg | **₹130 / ₹220** | **Half / Full** variant selector |
| 32 | Schejwan Fried Rice (Veg) | Veg | ₹230 | |
| 33 | Paneer Manchurian | Veg | ₹245 | |
| 34 | Veg American Chopsuey | Veg | ₹250 | |
| 35 | Mushroom Chilly | Veg | ₹250 | |
| 36 | Chicken Manchurian | Non-Veg | ₹250 | |
| 37 | Mix Fried Rice (Veg) | Veg | ₹260 | |
| 38 | Mix Chowmein Non-Veg | Non-Veg | ₹260 | |
| 39 | Chicken Garlic | Non-Veg | ₹270 | |
| 40 | Mix Fried Rice (Non-Veg) | Non-Veg | ₹290 | |

---

## 4. Additional Dishes Confirmed via Google Maps Photos & Reviews (`price_pending`)

Because Google Maps limits signed-out viewing to 10 media items, the remaining printed menu pages were not visible. These categories and dishes are confirmed from genuine Desi Tadka photos/videos and customer reviews, and should be priced with the owner before enabling "Add to Cart" on them:

| Category | Confirmed Items | Evidence Source |
| --- | --- | --- |
| **Biryani** | Chicken Biryani, Mutton Biryani, Chicken Matka Biryani | Review Photo 2 (basmati biryani with raita, red gravy & sliced onions) & Google Maps review highlights |
| **Tandoor & Kebabs** | Paneer Tikka | Google Maps Review Topic Chip (3 mentions) |
| **North Indian Curries** | Thick brown coriander-garnished Indian masala/chicken curry | Genuine Videos 2 & 8 (served in stainless-steel dish) |
| **Soups** | Veg / Non-Veg Soups | Google Maps featured review highlight |
| **Beverages & Desserts** | Thums Up / Cold Drinks, Bottled Water, Vadilal Ice Cream | Review Photos 2–3 & Storefront Photo 1 (Vadilal freezer at entrance) |

---

## 5. Menu UI/UX & Functional Requirements

1. **Sticky Category Navigation:**
   - Horizontal scrollable pills on mobile (`Chinese Starters (Veg)`, `Chinese Starters (Non-Veg)`, `Rice, Noodles & Gravy`, `Biryani`, `Tandoor & Curries`, `Beverages`).
2. **Dietary & Search Controls:**
   - Quick toggle pills: **All**, **Pure Veg** (green dot), **Non-Veg / Egg** (red/brown dot).
   - Instant search input filtering by dish name across all categories.
3. **Variant & Portion Handling:**
   - Items with Half/Full pricing (**Paneer Chilly**, **Chicken Chilly B/L**) must display a compact `Half ₹130 | Full ₹220` pill selector before adding to cart.
   - Items with piece counts (**Chicken Lolly Pop (6Pc)**, **Drums of Heaven (6pc)**) must clearly display the piece count on the card.
4. **Bestseller & Tagging:**
   - Highlight **Chicken Lolly Pop (6Pc)**, **Paneer Tikka**, and **Chicken/Mutton Biryani** with a subtle *"Popular"* badge based on Google Maps review frequency.
5. **Graceful Handling of Unpriced Categories:**
   - Until the owner supplies the remaining menu pages, `price_pending` items should either be hidden behind a feature flag (`isAvailable: false`) or shown in a *"More Specialties — Call / WhatsApp for Today's Menu & Prices"* section so users never encounter broken prices.

---

## 6. Photography & Visual Asset Rules

- **Use Genuine Desi Tadka Media Only:**
  - *Chicken Lollipop* (foil-wrapped tips on white plate), *Biryani* (basmati rice with raita & red chutney), and *Indian Curry* (coriander-garnished brown gravy) are authentic to Desi Tadka.
- **Exclude Misattributed Google Maps Photos:**
  - Do **not** use the 3 third-party aggregated photos currently appearing in Desi Tadka's top-10 Google Maps gallery, as they belong to other restaurants:
    1. Butter/cream kadhai curry attributed to *Kaara saaram Restaurant* (Zomato)
    2. Stir-fried mushroom starter attributed to *Atithi Restaurant* (Zomato)
    3. Egg/potato rice bowl attributed to *BLUE HEAVENS RESTAURANT* (Swiggy, AI-generated)
- **Photo Requests for Owner:** Capture clean, well-lit photos of top-selling dishes (Paneer Tikka, Biryani, Noodles, North Indian curries, and Tandoori breads) before launch.
