# Medicare — Landing Page

A pixel-oriented, fully responsive React landing page for a telemedicine/healthcare
brand, built from a design reference image.

## Tech Stack

- **React 18** (functional components + hooks)
- **Vite** for tooling/dev server
- **Tailwind CSS** for styling
- **Framer Motion** for scroll and hover animations
- **React Router DOM** (wired up for future multi-page routes)
- **lucide-react** for icons

## Folder Structure

```
src/
  components/
    Navbar/          Sticky nav with mobile menu
    Hero/             Split hero with floating "incoming call" card
    Features/         Bento-grid benefits/features section
    TrustedBy/         Logo trust bar
    Consultants/      3-card consultant grid
    ConsultCTA/        Centered CTA text block
    MapFeatures/       Map graphic + additional features checklist
    PromoBanner/       Gradient CTA banner
    Footer/            Newsletter + link columns + socials
    common/            Reusable Button, Badge, Card, SectionHeading
  styles/
    index.css          Tailwind directives + base styles
  App.jsx               Assembles all sections
  main.jsx              App entry point (Router + StrictMode)
```

## Getting Started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173` by default.

### Build for production

```bash
npm run build
npm run preview
```

## Design Notes

- Color tokens (primary purple, blush pink, lavender, footer navy) are defined
  centrally in `tailwind.config.js` so the palette stays consistent everywhere.
- All interactive elements (buttons, cards, nav links) have hover/transition
  states, and sections fade/slide in on scroll via Framer Motion.
- Layout is mobile-first: single-column stacks on small screens, 2–3 column
  grids from `sm`/`lg` breakpoints up, and the nav collapses into a hamburger
  menu below `md`.
- Image/photo areas (doctor photo, map, phone mockups) are built as styled
  placeholder blocks — swap in real assets by dropping images into
  `src/assets` and replacing the placeholder `div`s in the relevant component.

## Deployment

This is a standard Vite app, so it deploys directly to **Vercel** or
**Netlify**:

- **Vercel**: import the repo, framework preset "Vite", build command
  `npm run build`, output directory `dist`.
- **Netlify**: build command `npm run build`, publish directory `dist`.

## Accessibility & Performance

- Semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `footer`).
- Icon-only buttons include `aria-label`s; nav toggle exposes `aria-expanded`.
- No unused dependencies; images/animations are lightweight to keep Lighthouse
  scores high.
