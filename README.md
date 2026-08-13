# Helixa.bio — Animated Biotech Landing Page

A premium, animation-driven landing page for a fictional programmable-biology company.
Built with React 19 + TypeScript on TanStack Start (Vite 7), Tailwind CSS v4 and Motion.

> Note on stack: this project runs on TanStack Start (full-stack React with SSR and
> file-based routing) rather than Next.js — the platform this repo is built on fixes the
> router. All React/TypeScript/Tailwind/Motion code ports to Next.js unchanged.

## Setup

```bash
bun install      # or npm install
bun run dev      # dev server on http://localhost:8080
bun run build    # production build
bun run preview  # preview the production build
```

## Structure

```
src/routes/index.tsx          page composition + SEO head metadata
src/components/site/
  Nav.tsx                     sticky nav, scroll progress bar, mobile drawer
  Hero.tsx                    headline, CTAs, parallax visual, marquee ticker
  HelixCanvas.tsx             interactive canvas DNA helix
  Partners.tsx                co-development trust strip
  Innovation.tsx              about / innovation, scroll-drawn timeline
  Technology.tsx              research tracks with animated tab highlight
  Capabilities.tsx            services grid
  Impact.tsx                  statistics with in-view count-up + animated fill rails
  Insights.tsx                newsroom / blog grid with hover-zoom cards
  FinalCta.tsx                closing CTA, briefing form, multi-column footer
  Reveal.tsx                  reusable scroll-reveal + per-word headline reveal

src/styles.css                design system (tokens, utilities, keyframes)
```

## Design approach

- **Identity:** "bio-noir" — a near-black teal canvas so that bioluminescent mint
  (`--bio`) and cyan (`--cyanide`) read as light emitted by living matter rather than
  as decoration. Deliberately avoids the generic purple-on-white SaaS look.
- **Type:** Space Grotesk for display (tight tracking, large clamp-based scale), DM Sans
  for body, IBM Plex Mono for lab-style eyebrows and data labels.
- **System over ad-hoc styling:** every colour, radius, shadow, gradient and easing curve
  is an oklch/CSS token in `src/styles.css`, surfaced through Tailwind v4 `@theme inline`
  and custom `@utility` classes (`glass-panel`, `bio-veil`, `grid-lines`, `eyebrow`,
  `text-bio-gradient`). Components contain no hardcoded colours.
- **Hierarchy:** one H1, generous vertical rhythm, hairline rules and mono micro-labels
  to imply instrumentation and precision.

## Animation approach

- **Scroll reveals:** a single `Reveal` primitive (opacity/translate, `once: true`) and a
  `RevealWords` masked per-word headline reveal keep motion consistent and cheap.
- **Scroll-linked motion:** `useScroll`/`useTransform` drive hero parallax and fade, an
  image scale-in, a progress line drawn down the innovation timeline, and the nav
  progress bar (spring-smoothed).
- **Interactive visual:** `HelixCanvas` draws a double helix on 2D canvas — it rotates
  continuously, accelerates with scroll velocity, bends toward the pointer, and pauses
  via `IntersectionObserver` when off-screen. DPR-capped at 2 for performance.
- **Micro-interactions:** hover-lifted capability cards with a wiping top rule, shared
  `layoutId` highlight across research tracks, count-up statistics on first view,
  scaling CTAs, animated marquee.
- **Accessibility & performance:** all motion respects `prefers-reduced-motion`, canvas
  work is skipped off-screen, images are lazy-loaded with explicit dimensions, nav uses
  proper tab/expanded ARIA state, and the canvas is labelled as an image.
