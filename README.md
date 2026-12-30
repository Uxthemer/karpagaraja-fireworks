# Karpagaraja Fireworks — Winner Catalogue (React)

Public catalogue / landing site for **Karpagaraja Fireworks, Elayirampannai**
(Winner brand). 87 varieties across Aerial, Fancy, Fountains,
Sparklers & Kids, Sound Crackers and Gift Boxes. No login/admin — that stays
in the existing e-commerce app; this module is built to integrate with it.

## Stack

- React 18 + Vite 5 + TypeScript 5
- Tailwind CSS 3 (PostCSS + Autoprefixer)
- React Router 6

## Run / build

```bash
npm install
npm run dev      # local dev server (http://localhost:5173)
npm run build    # type-check + production build into dist/
npm run preview  # preview the production build
```

## Routes

| Route | Page |
|---|---|
| `/` | Home — animated hero, categories, all products, Why Winner, About, How to Order, Safety, celebration CTA, Contact |
| `/products` | Full catalogue with search + category filters |
| `/category/:slug` | One category (e.g. `/category/aerial`) |
| `/product/:id` | Product details (e.g. `/product/boom-candle`) with prev/next + related |
| `/about` | About / Why Winner / Safety |
| `/contact` | Enquiry form (copies a ready-to-send message; no backend) |

## Project structure

```
src/
  config/site.config.ts     Site name, location, contact placeholders (TODO: phone/WhatsApp/address)
  data/catalog.config.ts    ★ Categories + products — order & category assignment live here
  data/catalogService.ts    Data adapter interface (swap for e-commerce API later)
  components/               Hero (canvas fireworks), CategoryGrid, ProductCard, ProductGrid,
                            Sections (WhyWinner/About/Safety/HowToOrder/CelebrationCTA),
                            Contact, Layout, BrandName — exported via components/index.ts
  pages/Pages.tsx           Route pages
  App.tsx                   CatalogueRoutes + App shell
public/
  products/*.jpg            Cropped product pack images (one per product id)
  brand/                    Winner logo, trade mark seal, Jagajalan 2027 + Happy Diwali posters
```

## Changing categories / order (configuration)

Everything is in `src/data/catalog.config.ts` — no component changes:

- **Category order:** change each category's `order`.
- **Move a product:** change its `categoryId`.
- **Product order inside a category:** change each product's `order`.
- **Add a product:** add an entry + drop its image in `public/products/`.

## Integrating into the existing e-commerce app

1. **Compatibility check first** (share the codebase): React version, router
   (React Router vs Next.js), CSS framework, product API shape, bundler.
2. **Mount as a route module:** copy `src/components`, `src/pages`,
   `src/data`, `src/config`, `src/hooks.ts` into the host app, then render
   `CatalogueRoutes` from `src/App.tsx` under a parent route, e.g.
   `<Route path="/catalogue/*" element={<CatalogueRoutes />} />`.
   Drop `src/main.tsx` / `<BrowserRouter>` — the host provides the router.
   For Next.js, convert route pages to `app/` segments; components are
   client components (`'use client'`).
3. **Swap the data source:** implement `CatalogService`
   (`src/data/catalogService.ts`) against the e-commerce API
   (products/stock/prices) and change the `catalogService` export.
   Components never import the config directly, so nothing else changes.
   Map API fields to the `Product` type; set `priceLabel` from real prices
   when ready (currently "Price on enquiry" everywhere).
4. **Tailwind merge:** merge the `theme.extend` colours/fonts from
   `tailwind.config.js` into the host config and add this module's paths to
   its `content` array. Utility classes are used throughout, so styles
   won't clash with admin/dashboard CSS.
5. **Assets:** copy `public/products/` and `public/brand/` into the host
   app's public/static folder (or serve from the API/CDN and update the
   `image` paths). Paths are absolute (`/products/<id>.jpg`) — prefix them
   if the catalogue is mounted under a sub-path.
6. **Contact details:** fill in `src/config/site.config.ts`
   (phone, WhatsApp, full address, email) — currently TODO placeholders.
   **Enquiry email:** set `contactEmail` in `src/config/site.config.ts` to
   the recipient inbox. The form then sends via FormSubmit AJAX
   (https://formsubmit.co — free, no API key/backend). The FIRST submission
   triggers a FormSubmit activation email to that inbox; click
   "Activate Form" once, after which enquiries arrive by email. Until
   `contactEmail` is set (or if sending fails) the form falls back to
   copy-to-clipboard. When integrating, this can be swapped for the host
   app's enquiry/order API.

## Notes

- Product images were cropped from the supplied catalogue sheets; a few
  multi-variant sheets were split by layout, so check pack framing when
  replacing with studio photos.
- No prices are shown — "Price on enquiry" until real prices/API are connected.
- Security: static catalogue, no auth, no secrets, no stored customer data.
  Admin/configuration editing must live behind the e-commerce app's login.
