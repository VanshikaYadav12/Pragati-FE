# Pragati Impressions — Frontend

Marketing site for **Pragati Impressions** — illuminated LED badges, pendants,
conference pins, and event branding, hand-finished in India and shipped
worldwide.

Built with React 19, TypeScript, React Router 7, Tailwind CSS v4, and Vite.

## Tech stack

| Concern | Choice |
| --- | --- |
| Framework | React 19 + TypeScript |
| Routing | React Router 7 |
| Styling | Tailwind CSS v4 (design tokens defined in `src/index.css`) |
| Build | Vite 8 |
| SEO | `react-helmet-async` (per-page `<Seo>` component) |
| Testing | Vitest + Testing Library + jsdom |
| Linting | ESLint (flat config) + `typescript-eslint` |

## Getting started

Requires **Node 20+**.

```bash
npm install
npm run dev     # http://localhost:5173
```

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Type-check (`tsc -b`) and produce a production build |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint over `src/` |
| `npm run typecheck` | Strict TypeScript check, no emit |
| `npm test` | Run the Vitest suite once |
| `npm run test:watch` | Run the Vitest suite in watch mode |
| `npm run test:ui` | Launch the Vitest UI |

## Project layout

```
src/
  App.tsx              # Router shell + skip-link + global layout
  main.tsx             # React root + HelmetProvider
  index.css            # Tailwind v4 import + @theme design tokens
  assets/              # Static images bundled by Vite
  components/
    Hero.tsx           # Landing hero section
    FeaturesStrip.tsx  # 4-up feature row
    Collections.tsx    # Featured-products grid
    Process.tsx        # 4-step process timeline
    Faqs.tsx           # FAQ list (accessible accordions)
    Footer.tsx         # Site footer with real routed links
    Navbar.tsx         # Sticky header + mobile menu
    QuoteForm.tsx      # Validated quote-request form
    ProductCard.tsx    # Featured/catalog product card
    Seo.tsx            # Per-page <Helmet> wrapper
    ScrollToHash.tsx   # Smooth scroll on hash navigation
    ui/                # Design-system primitives
      Button.tsx       # Polymorphic <Button as={...}>
      Field.tsx        # input / textarea / select with error UI
      Icon.tsx         # Typed icon set with `IconName` union
      ImageUpload.tsx  # Drag/drop multi-file uploader
      LedBadgeMockup.tsx
      Logo.tsx
      Pill.tsx
      SectionHeading.tsx
  data/
    products.ts        # Typed product catalog + category union
  lib/
    cx.ts              # Tiny className join helper
    validateQuote.ts   # Pure validator for the quote form
  pages/
    Home.tsx
    Catalog.tsx        # With category filter chips
    NotFound.tsx       # Real 404 page (noindex)
  test/
    setup.ts           # jest-dom + jsdom polyfills
    test-utils.tsx     # `renderWithProviders` for tests
public/
  robots.txt
  sitemap.xml
  favicon.svg
```

## Design system

All colors, fonts, and shadows are declared as CSS variables inside
Tailwind v4's `@theme` block in `src/index.css`. Tailwind utility classes
like `bg-cream-50`, `text-brand-700`, or `shadow-soft` reference those
tokens — change a token once and the whole site updates.

## SEO

- A site-wide `<title>`, description, Open Graph, and Twitter Card meta
  tags live in `index.html`.
- Every page renders a `<Seo>` component that overrides title, description,
  canonical URL, and (optionally) `robots` via `react-helmet-async`.
- `public/robots.txt` allows crawling and points at `sitemap.xml`.
- `public/sitemap.xml` lists the public routes.
- Unknown routes render a real 404 page (`pages/NotFound.tsx`) that sets
  `noindex` instead of silently serving the home page.

## Accessibility

- Skip-to-content link in `App.tsx`.
- All icons are `aria-hidden`; interactive controls have visible focus rings.
- `FaqItem` uses `aria-expanded` / `aria-controls` / `role="region"`.
- `Navbar` mobile menu sets `aria-expanded` / `aria-controls` and locks
  body scroll while open.
- `Field` wires `aria-invalid` and `aria-describedby` to its error/hint nodes.
- `ImageUpload` uses a `sr-only` file input and per-item remove buttons
  with descriptive `aria-label`s.

## Quote form

`QuoteForm.tsx` is fully controlled with per-field validation in
`lib/validateQuote.ts` (covered by unit tests). It supports:

- Inline errors after blur, full validation on submit.
- Focus management — first invalid field is focused on submit.
- A submit lifecycle (`idle → submitting → success | error`) with
  inline status messaging.
- A hidden honeypot field for low-friction spam protection.
- An injectable `onSubmit` prop so the form is trivial to wire to a real
  backend or test in isolation.

## Testing

```bash
npm test
```

The suite covers:

- `Button` — polymorphic rendering, variant/size classes, click handling.
- `Icon` — known/unknown names, fill/stroke defaults.
- `Field` — input/textarea/select, error state, aria wiring.
- `FaqItem` — open/close, `aria-expanded`, panel role wiring.
- `Navbar` — mobile menu toggle, body scroll lock.
- `QuoteForm` — empty submit, valid submit, blur validation.
- `Catalog` — initial listing and category filtering.
- `validateQuote` — every validation branch.

## Production build

```bash
npm run build
npm run preview
```

The build runs `tsc -b` first so type errors fail the build, then emits a
Vite production bundle in `dist/`.
