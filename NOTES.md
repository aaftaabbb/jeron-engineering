# NOTES.md — Jeron Engineering Works Website

## Assumptions Made

- **Business hours:** Assumed Mon–Sat, 9:00 AM – 6:00 PM IST. Confirm with the owner and update in `src/data/company.js` (`hours` field).
- **Email:** Used `info@jeronengineering.com` as a placeholder. Update in `src/data/company.js` if the actual address differs.
- **Map coordinates:** Used approximate center of Vasai Virar (19.3917, 72.8567). Confirm exact factory location and update in `src/data/company.js` (`mapCoordinates` field) and the Google Maps embed URL in `src/app/contact/page.js`.
- **Products:** All 20 products across 5 categories are realistic placeholders with fabricated part numbers and prices. The part number format (e.g., `CB-2050`, `FCP-M850`) is consistent but should be reviewed against actual inventory.
- **Product images:** No real images are included. Product cards show a placeholder with the first letter of the part number. See "Before Launch" section below.
- **WhatsApp pre-filled message:** Generic greeting text. Customizable per-page (product detail pages send product-specific messages).

## Before Launch Checklist

### 1. Replace placeholder product images
- Drop real product photos into `public/products/` matching the filenames in `src/data/products.js`
- Recommended: square format, 800×800px minimum, consistent background
- Each product object has an `image` field — update the path if filenames differ

### 2. Set up Formspree (contact form)
- Go to [formspree.io](https://formspree.io) and create a new form
- Copy the form ID (looks like `xdojzraq`)
- In `src/app/contact/page.js`, replace `YOUR_FORMSPREE_ID` on this line:
  ```js
  const res = await fetch("https://formspree.io/f/YOUR_FORMSPREE_ID", {
  ```
- Alternatively, switch to EmailJS by replacing the fetch logic with EmailJS SDK calls

### 3. Update domain in sitemap and robots.txt
- `public/robots.txt`: Replace `https://jeronengineering.com` with the actual domain
- `src/app/sitemap.js`: Replace `https://jeronengineering.com` with the actual domain

### 4. Update OpenGraph URL
- In `src/app/layout.js`, add the actual domain URL to the `openGraph` metadata:
  ```js
  openGraph: {
    url: "https://your-actual-domain.com",
    ...
  }
  ```

### 5. Confirm business details
- Phone number, address, founder name — verify against GST certificate
- Payment modes list — update if additional modes are accepted
- Employee count — currently "Up to 10", adjust if needed

## Project Structure

```
jeron-engineering/
├── src/
│   ├── app/
│   │   ├── layout.js          # Root layout (fonts, navbar, footer)
│   │   ├── page.js            # Home page
│   │   ├── globals.css        # Tailwind v4 + design tokens
│   │   ├── sitemap.js         # Auto-generated sitemap
│   │   ├── products/
│   │   │   ├── page.js        # Product catalog with filters
│   │   │   └── [id]/page.js   # Product detail (SSG)
│   │   ├── about/page.js      # About page
│   │   └── contact/page.js    # Contact form + details
│   ├── components/
│   │   ├── Navbar.js          # Sticky nav, mobile hamburger
│   │   ├── Footer.js          # Full footer with links
│   │   ├── WhatsAppFAB.js     # Floating WhatsApp button
│   │   ├── HeroSection.js     # Hero with rotating caster SVG
│   │   ├── TrustStrip.js      # Stats/badges row
│   │   ├── CategoryHighlights.js
│   │   ├── WhyJeron.js        # Value props
│   │   ├── FeaturedProducts.js
│   │   ├── CTABanner.js       # Pre-footer CTA
│   │   ├── ProductCard.js     # Reusable product card
│   │   └── ScrollReveal.js    # Intersection Observer animation
│   └── data/
│       ├── company.js         # All company info in one place
│       └── products.js        # Product catalog + helper functions
├── public/
│   ├── robots.txt
│   └── products/              # Product images go here
└── NOTES.md                   # This file
```

## Tech Notes

- **No TypeScript** — all plain JS/JSX as requested
- **No CMS** — edit `src/data/products.js` and `src/data/company.js` directly
- **Tailwind CSS v4** — uses `@theme inline` syntax in `globals.css` for design tokens
- **Fonts:** Barlow Condensed (headings), Inter (body), JetBrains Mono (specs/part numbers) via `next/font/google`
- **Animations:** CSS-based scroll reveals (IntersectionObserver), CSS keyframe for rotating caster SVG. Framer Motion is installed but hero/scroll animations use lightweight custom code to keep bundle small. Respects `prefers-reduced-motion`.
- **Build:** All pages are statically generated (SSG). Product detail pages use `generateStaticParams`.
- **Deployment:** Ready for Vercel — `npm run build` produces clean output.

## Color Reference

| Token | Hex | Usage |
|-------|-----|-------|
| ink | #14181C | Primary text, dark surfaces |
| plate | #EDEBE4 | Page background |
| shop-green | #3D5A4C | Secondary accent, hover states |
| safety | #C4451C | CTAs (used sparingly) |
| steel | #8A8F94 | Muted/secondary text |
| steel-line | #D8D4C9 | Hairline dividers |
| panel | #FFFFFF | Card/panel backgrounds |
