# Trainor Benefit Solutions — Website Redesign Prototype

A responsive, multi-page React.js + Tailwind CSS prototype showcasing **two complete UI/UX design directions** for [Trainor Benefit Solutions](https://trainorbenefits.com/), built for client visual and content review prior to WordPress implementation.

## Design Versions Included

Switch between both design directions at any time using the top **Client Review Prototype** bar or via URL query parameters:

- **Design A — Modern People-First (`?design=modern`, default)**: Bright crisp canvas with soft mint/slate surfaces, bold contemporary sans-serif typography (`Outfit` + `Inter`), compact split hero, industry Bento grid, modular card grids, 2-up horizontal testimonial carousel, quick-connect contact cards, and rounded pill CTAs.
- **Design B — Strategic Editorial (`?design=editorial`)**: Deep forest/evergreen tones, warm ivory canvas, refined serif display typography (`Fraunces` + `Plus Jakarta Sans`), masthead editorial hero, numbered advisory index, interactive tabbed service explorer, sticky-sidebar About & FAQ layouts, horizontal case-study rows, spotlight quote carousel, and executive briefing contact desk.

## Page Inventory & Routes

- `/` — Home
- `/about` — About ("Meet Hamida, The Florida Benefits Guru")
- `/services` — Services (all 5 core categories with anchor navigation)
- `/testimonials` — Client Reviews / Testimonials (governance-compliant placeholder slots)
- `/case-studies` — Portfolio / Case Studies listing (template placeholders)
- `/case-studies/:slug` — Individual Case Study detail template
- `/faq` — FAQ (accessible keyboard/mouse/touch accordions)
- `/contact` — Contact (client-side validated demonstration form + Calendly external link)
- `*` — Designed 404 page

## Setup & Local Development

```bash
cd trainor-benefits-prototype
npm install
npm run dev
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Content Governance & WordPress Handoff Notes

- **No fabricated proof:** Testimonials and case-study outcomes use clearly labeled neutral placeholders until client-approved content, names, and metrics are provided.
- **Local assets:** Approved brand artwork, photography, and Benefits Guru illustrations from `trainorbenefits.com` are stored locally under `public/assets/`.
- **Data separation:** Navigation, site copy, services, FAQs, testimonials, and case studies live in `src/data/` for straightforward mapping to WordPress blocks, ACF fields, and custom post types.
- **Mandatory footer credit:** Every page and both design versions display **Designed and Developed by MOBRILZ.com** linked to `https://mobrilz.com/`.
  Mobrilz.comMobrilz.com
