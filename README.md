# Dar Attar Perfume Factory — Website

A single-page React/Vite site for Dar Attar Perfume Factory (Al Rawda 2, Ajman, UAE), built as a
B2B-focused preview: fragrance manufacturing, private label, custom/OEM production.

## Fact status — read before sending to the client

This build strictly separates **confirmed facts**, **generic/unverified copy**, and **placeholders**.

**Confirmed (provided by client / verified in Google listing):**
- Business name: Dar Attar Perfume Factory (مصنع دار عطار للعطور)
- Address: Al Rawda 2, Ajman, UAE
- Phone: +971 54 295 3337
- Google rating: 5.0 (~10 reviews)

**Not independently verifiable via web search** — this listing did not surface in general web
search during research, which is normal for a Google Maps-only listing. Confirm the address,
phone number and rating directly against the live Google Business Profile before publishing.

**Explicitly NOT used, per brief:**
- `persapura.com` — does not resolve, not linked or referenced anywhere in this build.
- `darattar.com` — confirmed to be an unrelated online perfume retailer; not referenced, copied,
  or linked.

**Placeholders / needs client confirmation** (all marked inline in the code with a dashed-border
note or `placeholder-note` class, and searchable via `placeholder-note` or `ImagePlaceholder`):
- Founding year, team size, factory size, production capacity
- Certifications (ISO, halal, etc.)
- Business hours
- Exact manufacturing capabilities (packaging options, QC process)
- Private label MOQ, turnaround time, packaging options
- All photography — every image slot is a labeled placeholder, not stock photography standing in
  for the real factory

Do not remove these markers until the client has confirmed the underlying fact.

## Stack

- React 18 + Vite
- No CSS framework — hand-written CSS with a token system in `src/index.css`
- No backend — the contact form is UI-only (see below)

## Design system

- **Palette:** ink `#17140F`, parchment `#F1E9D8`, brass `#A9812F`, oud `#4A2E1C`, oxblood `#5B231C`
  (oxblood is reserved for primary CTAs only)
- **Type:** Fraunces (display), Inter (body), IBM Plex Mono (labels/data)
- **Signature element:** the fragrance pyramid (top/heart/base note diagram) in
  `src/components/FragrancePyramid.jsx` — reused as the hero visual

## Project structure

```
src/
  constants.js          ← single source of truth for name/address/phone/WhatsApp link
  components/
    Header.jsx           Sticky nav, mobile menu
    Hero.jsx              
    About.jsx
    Manufacturing.jsx     Manufacturing capabilities
    PrivateLabel.jsx      Private label process + CTA
    Process.jsx           7-step manufacturing process
    Gallery.jsx            Placeholder photo grid
    WhyChoose.jsx
    Contact.jsx            Enquiry form UI + contact details + map slot
    Footer.jsx
    StickyCta.jsx          Mobile-only sticky WhatsApp/Call bar
    FragrancePyramid.jsx   Signature SVG graphic
    ImagePlaceholder.jsx   Reusable labeled placeholder for missing photography
```

To change the business phone number, address, or WhatsApp message, edit `src/constants.js` only —
every component reads from it.

## Setup

```bash
npm install
npm run dev       # local dev server
npm run build     # production build to dist/
npm run preview   # preview the production build locally
```

## Before deploying

- [ ] Replace every `<ImagePlaceholder>` with real photography from the Al Rawda 2 facility
- [ ] Add a real `og-image.jpg` (1200×630) to `public/` and confirm the `index.html` OG tags
- [ ] Confirm and fill in the placeholders listed above
- [ ] Connect the contact form (`src/components/Contact.jsx`) to a form backend — e.g.
      [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com) both work without a
      custom backend; replace the `handleSubmit` function with a `fetch` call to the chosen service
- [x] Google Maps embedded in `.contact__map` (verified pin — the embed URL confirms "Dar attar perfume factory" / مصنع دار عطار للعطور)
- [ ] Update `index.html` — canonical URL, OG URL, and the JSON-LD `url` field once the production
      domain is decided (currently placeholder `darattarfactory.com`)
- [ ] Run Lighthouse / PageSpeed Insights on the deployed preview

## Deploying to Vercel

1. Push this project to a Git repository.
2. In Vercel, "Add New Project" → import the repository.
3. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output directory `dist`.
4. No environment variables are required unless a form backend key is added later.
5. Deploy — Vercel will generate a preview URL for client review.

## Accessibility & performance notes

- All interactive elements have visible focus states (`:focus-visible`)
- `prefers-reduced-motion` is respected globally
- No autoplay video, no heavy animation libraries, no unused dependencies
- Images are placeholders now — when replaced, export as WebP/AVIF and add explicit
  `width`/`height` or `aspect-ratio` (already set via `ImagePlaceholder`'s `ratio` prop pattern) to
  avoid layout shift
