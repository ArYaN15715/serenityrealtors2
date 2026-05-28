# Serenity Realtors — Premium Real Estate Advisory

**Purpose** | Position premium RERA-verified property consultancy for Pune West. Lead generation + trust authority. Cinematic, peaceful luxury feel.
**Tone** | Peaceful, professional, premium, transparent. Trust-focused. Minimal luxury aesthetic—no templates, no cheap effects.
**Visual Identity** | Navy/steel blue + champagne gold + emerald trust accent. Glassmorphism UI. Architectural layouts. Premium spacing. High-end property visuals.

## Color Palette (OKLCH)

| Token | OKLCH | Usage |
|-------|-------|-------|
| Primary Navy | 0.15 0.04 260 | Hero, navbar, primary CTAs, trust elements |
| Steel Blue | 0.35 0.08 260 | Secondary accents, feature cards |
| Champagne Gold | 0.65 0.18 52 | CTA buttons, badges, premium highlights, hover glow |
| Emerald Trust | 0.55 0.15 140 | RERA badges, trust signals, verified tags |
| Background White | 0.99 0.002 260 | Page background, card surfaces |
| Foreground Dark | 0.12 0.01 260 | Text, headings, hierarchy |
| Border Subtle | 0.9 0.005 260 | Dividers, input edges, glass borders |
| Glass Overlay | 0.98/0.18 | Glassmorphism backdrop + borders |

## Typography

| Role | Font | Usage |
|------|------|-------|
| Display | Poppins 700 | Hero, section titles, premium headings (bold, architectural) |
| Body | Inter 400 | Copy, descriptions, form text |
| Mono | System | Edge cases (minimal usage) |

## Animation System — Premium Finishing Touches

### Easing Variables (Reusable cubic-bezier curves)

| Variable | Curve | Purpose |
|----------|-------|----------|
| `--ease-premium` | `cubic-bezier(0.4, 0, 0.2, 1)` | Smooth, professional scrolls & reveals |
| `--ease-bounce` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Springy, playful lift & pop effects |
| `--ease-smooth-out` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Natural ease-out for text/heading reveals |
| `--ease-subtle` | `cubic-bezier(0.43, 0.13, 0.23, 0.96)` | Nuanced, luxury micro-interactions |

### Keyframe Animations

| Keyframe | Motion | Duration | Purpose |
|----------|--------|----------|----------|
| `shimmerSweep` | `left: -100% → 100%` | 600ms | Button light-sweep micro-interaction |
| `floatBob` | `translateY: 0 → -8px → 4px → 0` | 3s infinite | Continuous gentle bob for testimonial/trust elements |
| `lightSweep` | Background shift `200% → -200%` | 2.5s infinite | Feature card shine effect, subtle luxury |

### Utility Classes

| Class | Behavior | Use Case |
|-------|----------|----------|
| `.btn-shimmer` | Hover-triggered light-sweep with ::before pseudo | CTA buttons: instant visual feedback |
| `.glass-card-premium` | Dual-layer gold glow (outer + radial ::after) on hover | Featured properties, feature cards |
| `.icon-hover` | scale(1.12) + rotate(3deg) + gold drop-shadow | Feature icons, trust badges, interactive elements |
| `.focus-ring-gold` | Triple-layer gold focus shadow (glow + inner) | Form inputs, smooth focus state |
| `.animate-float-bob` | Perpetual 3s float motion | Testimonial cards, trust indicators |
| `.animate-light-sweep` | Perpetual 2.5s shine effect | Feature cards, premium highlights |
| `.scroll-reveal-premium` | Fade + translateY with premium easing | Staggered section reveals on scroll (800ms) |

## Structural Zones

| Zone | Treatment | Motion |
|------|-----------|--------|
| Navbar | Floating glassmorphism, sticky shrink | Smooth blur transition, soft shadow build |
| Hero | Split layout — text left, glass cards right | Staggered text fade-in (100ms delays), subtle parallax |
| Trust Indicators | Horizontal scroll badges | Gentle float bob motion |
| Featured Properties | Premium glass cards, RERA badges | Card lift on hover, gold glow layers, light sweep shine |
| RERA Advantage | Split-screen architectural layout | Scroll-triggered reveal with premium easing |
| Why Choose Us | 6x glassmorphism feature cards | Stagger entry (100-600ms), icon micro-hover |
| Pune West Authority | Location grid + interactive map | Smooth map zoom, location card reveal |
| Testimonials | Glassmorphism carousel | Perpetual float bob (3s), smooth transitions |
| Lead Form | Minimal, premium spacing | Gold focus-ring glow, smooth animations |
| Footer | Dark luxury background | Subtle text reveal |

## Component Patterns

| Component | Style | Hover/Focus |
|-----------|-------|-------------|
| CTA Button | Navy/gold gradient, px-6 py-3, `btn-shimmer` | Scale(1.05) + light-sweep shimmer + gold-glow |
| Property Card | `glass-card-premium`, RERA/Emerald badge | Card lift (-6px), dual-layer gold glow |
| Feature Card | `glass-card`, icon + title, `icon-hover` mixin | Icon scale(1.12)+rotate(3deg) + gold drop-shadow |
| Trust Badge | Emerald bg, white text, `animate-float-bob` | Perpetual gentle float motion |
| Form Input | `focus-ring-gold`, navy border, 48px min height | Triple-layer gold focus shadow |
| Testimonial | `glass-card`, avatar, `animate-float-bob` | Perpetual float + smooth carousel transition |

## Spacing & Grid

- **Hero Title:** 40px+ mobile, 56px+ desktop
- **Section Padding:** 32px mobile, 48px+ desktop
- **Card Gap:** 16px mobile gutters, 24px desktop
- **Touch Targets:** 44px minimum (buttons), 48px preferred (inputs)
- **Whitespace:** Generous — premium luxury depends on breathing room

## Motion Philosophy

- **Subtle + Luxurious:** No flashy effects. Every animation serves premium positioning.
- **Micro-interactions:** Buttons shimmer, icons scale+rotate, inputs glow on focus.
- **Continuous Motion:** Testimonials float, trust badges bob, feature cards shimmer.
- **Stagger & Reveal:** Hero text 100ms delays, sections scroll-reveal (800ms).
- **Easing Consistency:** Standard curves (premium/bounce/smooth-out) for cohesion.
- **Accessibility:** `prefers-reduced-motion` support (0.01ms animation fallback).

## Constraints & Guardrails

- No default Tailwind colors — all OKLCH custom tokens.
- No heavy shadows — only premium-sm/md/lg + glass-specific.
- No animations on first paint (defer to scroll/interaction).
- Mobile-first: 375px baseline, scale gracefully to 768px+.
- All CTAs sticky on mobile (`pb-mobile-bar` padding).
- Glassmorphism: backdrop-blur + rgba overlays (browser-safe).
- All animations respect `prefers-reduced-motion`.

## Signature Details

- **Navy + Gold:** Navy authority, gold luxury highlight.
- **Glassmorphism:** Floating navbar, glass cards, premium features.
- **Shimmer + Float:** Button shimmer + testimonial float + feature shine = continuous subtle luxury motion.
- **Emerald Trust:** RERA badges use emerald — distinct trust signal separate from gold CTAs.
- **Peaceful Pacing:** All animations 300-800ms, staggered 100ms apart. Premium advisory feeling.

## Next Steps (Out of Scope)

- Real WhatsApp lead tracking integration.
- Interactive property markers on Google Maps with hover details.
- Live chat widget for instant consultation.
- Individual property detail pages with photo galleries.
- Backend inquiry form submission logging.
