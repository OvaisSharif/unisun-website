# UNISUN Website

A responsive React + Vite marketing and equipment-enquiry website for **UNISUN Auto Machines and Equipments Trading L.L.C.**

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

Vite writes the production build to `dist/`.

## Vercel settings

- Framework preset: Vite
- Root directory: `./`
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`

## Brand and design

The design uses the supplied UNISUN logo and a restrained logo-derived palette:

- Charcoal: `#202321`
- Green: `#159447` (primary action/accent)
- Blue: `#238EC8` (secondary accent)
- Red: reserved for very small highlights only
- Warm white / light grey surfaces for contrast and readability

The visual direction is original and uses general automotive-equipment ecommerce patterns: category discovery, a featured product, searchable equipment cards, service explanation, company story and a clear enquiry path. It is not a copy of another company's website.

## Included

- React 18 + Vite application.
- Responsive navigation, hero, category discovery, equipment catalogue, solutions, about, CTA, enquiry form and footer.
- English / Arabic language switch with RTL document direction.
- Product search and category filtering.
- Product-specific enquiry modal and contact form.
- Accessible button labels, keyboard escape to close the enquiry modal, visible focus states and reduced-motion support.
- Lazy-loaded supporting imagery, high-priority featured product image, page metadata and web manifest.

## Required before public launch

1. In `src/main.jsx`, replace `BRAND.enquiryEmail` with a monitored company email address. The current form uses a `mailto:` hand-off and does not store enquiries on a server. For a more reliable production form, connect a secure form endpoint or CRM.
2. Add the verified company WhatsApp number to `BRAND.whatsapp` using digits only (country code included) to enable the floating WhatsApp button.
3. Confirm the complete product catalogue, actual product names, model numbers, specifications, brands, warranty, availability and pricing. Only the nitrogen / air inflation machine image is supplied as an actual UNISUN product image; other category imagery is illustrative.
4. Replace illustrative category and workshop photos with licensed company/product photography where possible. Supporting images currently load from Unsplash and require an internet connection.
5. Confirm the company's approved address, contact details and official domain before publishing business schema, a sitemap or canonical URL.
6. Check all content with the client, test mobile/tablet/desktop devices and run Lighthouse / PageSpeed after deployment.

Search rankings cannot be guaranteed by design or metadata alone. They depend on useful original content, crawlability, performance, reputation and ongoing SEO work.
