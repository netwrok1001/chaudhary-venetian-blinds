# Chaudhary Vatican Blinds

Premium window-blinds website built with React and Vite.

## Run locally

```sh
npm install
npm run dev
```

## Architecture

```text
src/
├── app/App/                         # React Router setup and application root
├── assets/                          # Existing project assets
├── components/
│   ├── common/                      # Buttons, reveal, accordion, modal, locale and WhatsApp
│   ├── forms/                       # Quote request and contact enquiry forms
│   ├── home/                        # One component/CSS pair per homepage section
│   │   └── HomeHero/                # Preserved Version 1 hero
│   ├── layout/                     # Shared header, footer and route layout
│   └── products/                   # Product/category cards and product listing
├── data/
│   ├── aboutContent.js              # Brand approach and cautious service copy
│   ├── businessProfile.js           # Client-brief facts and direction
│   ├── contactPlaceholders.js       # Central contact and WhatsApp configuration
│   ├── leadOptions.js               # Customer and request category options
│   ├── demo/                        # Illustrative products, FAQs, projects and testimonials
│   └── locales/                     # English, Hindi and Marathi UI dictionaries
├── hooks/                           # Locale context consumer
├── pages/                           # Page component/style pairs
├── styles/                          # Global CSS and design tokens
└── utils/                           # Route metadata and WhatsApp message helpers
```

## Homepage

The homepage composes the existing Version 1 hero first, followed by collection cards, featured products, brand introduction, consultation banner, room filters, process, colour filters, installation information, project inspiration, demonstration reviews, FAQs and the final enquiry CTA. The shared footer follows the page layout.

The Version 1 hero remains isolated in `src/components/home/HomeHero/`; its headline, image URL, buttons, split composition and responsive layout are preserved. Its image and text now use a short, reduced-motion-aware entrance, with restrained desktop-only scroll movement. The shared header sticks without changing height, gains a soft surface and shadow while scrolling, and provides an animated, keyboard-accessible mobile menu. Each new homepage section is a separate component with its own stylesheet.

Collection cards link to category routes. Product cards have product and quote actions and list indicative colours; prices are shown as “Price on request.” Space and colour links apply `space` and `color` query filters on `/shop`. Project filters update the gallery and open an accessible image viewer. Motion respects reduced-motion preferences.

## Shop and product discovery

The shop and category routes share `ProductListing`, with URL-backed search and combined category, colour, material, feature and space filters. Results include sorting, a mobile filter drawer, load-more pagination, quick view and a wishlist persisted in local storage. Category pages add a category image, category-specific results and related category links.

`src/data/demo/products.js` contains 12 illustrative records, clearly flagged as demo content. Prices are intentionally unset, so price-range filtering and price-based sort choices are not shown; cards display “Price on request.” Product specifications, options, colours and images are examples to be confirmed, not inventory or verified availability.

## Product details and enquiries

Each `/product/:slug` page loads its product from the same centralized catalogue and shows a thumbnail-switching gallery with an image lightbox, supported colour/material/operation/light-control options, approximate measurements and quantity. It includes product details, specifications, suitable spaces, measurement guidance, FAQs and related products. Product-specific title, description, canonical URL, Open Graph and Twitter metadata are generated from the record; unknown slugs show a not-found state.

The WhatsApp enquiry message includes the product URL and selected options/measurements. The quote CTA carries those selections into the enquiry form. No price is calculated, and gallery imagery/specifications are labelled as illustrative pending confirmation.

## Lead generation and contact

The quote form collects customer, location, project, product preference, approximate measurement, consultation date and optional reference-image details. Product category choices conditionally filter applicable blind types and options. The contact form uses the same explicit draft-only behavior.

Form submissions are validated in the browser only; there is no backend or form provider configured, and no data or uploaded image is transmitted or stored by the site. After validation, users can review a prefilled WhatsApp message and choose whether to send it. The client-provided WhatsApp number is configured centrally in `src/data/contactPlaceholders.js` and shared by product, quote, contact, footer and floating links.

The projects page reuses the filterable gallery and lightbox. Project images and descriptions remain labelled as illustrative. The FAQ page groups answers by products, measurements, installation, customization, motorization, quotations and after-sales.

## Design tokens

- Forest green: `#183D27` (primary actions)
- Warm cream: `#F4F1E7`
- Off-white: `#FAFAF7`
- Charcoal: `#242424`
- Muted sage: `#DCE5CB`
- Supporting muted beige: `#E8DFD0`
- Playfair Display headings, DM Sans body and interface text
- Shared radius, spacing, width and soft-shadow tokens

Tokens and global resets are centralized in `src/styles/`; component and page styles remain local.

## Motion system

Shared Framer Motion variants and timings live in `src/utils/motionVariants.js`. The common `RevealSection`, `RevealText`, `ImageReveal`, `StaggerContainer`/`StaggerItem` and `AnimatedButton` components use those variants, reveal content once as it enters view, and honor reduced-motion preferences. Existing `Reveal` and `MotionButton` imports remain compatible with the shared components.

## Routes and libraries

React Router DOM prepares `/`, `/shop`, `/shop/:category`, `/product/:slug`, `/about`, `/projects`, `/contact`, `/request-quote` and `/faq`, with a shared layout and not-found route. The production host should rewrite these paths to the Vite app entry point.

React Helmet Async supplies route metadata. Framer Motion provides subtle reveal and interaction motion, and Lucide React supplies interface icons.

## Content and launch notes

The shared navigation/footer UI has English, Hindi and Marathi dictionaries in `src/data/locales/`, with locale selection persisted in browser storage. Homepage copy is currently English; localized copy can be added from approved translations.

Client-provided brand, market and service ambition are kept separate from illustrative content in `src/data/demo/`. Demo testimonials and project imagery are visibly labelled as illustrative, not verified customer reviews or completed client work. The WhatsApp/contact number is client-provided. Business email, exact street address, working hours and social profiles remain unconfirmed; forms are not connected to a live inbox.

## Validation

```sh
npm run build
npm run lint
```
