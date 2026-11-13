# Design System

## Overall Feel

Reference-grade for layout, spacing, and interaction polish (never for visual copying — see [07-references.md](./07-references.md)):

Apple · Country Delight · Farmley · Blue Tokai · The Whole Truth · Luxury Food Brand editorial sites

## Color Palette

Direction (Nov 2026): **"Traditional Indian Taste. Premium Modern Experience."** Maroon is the primary brand colour; gold is a restrained highlight; ivory gives breathing space; green signals freshness. The logo keeps its original brown + orange wordmark.

| Name | Hex | Tailwind token | Usage |
|---|---|---|---|
| Deep Maroon | `#701F32` | `maroon` | Primary brand colour, CTAs, footer, announcement bar |
| Royal Maroon | `#8B2635` | `wine` | Hover states, secondary emphasis |
| Warm Ivory | `#F9F6EF` | `ivory` | Default page background, text on dark surfaces |
| Antique Gold | `#C9A227` | `gold` | Subtle premium highlights, hairlines, accent type — never large fills |
| Forest Green | `#556B2F` | `forest` | Freshness / natural cues (e.g. verified badges) |
| Chocolate Brown | `#3B2416` | `chocolate` | Body text, dark sections |
| Soft Beige | `#EDE3D3` | `beige` | Alternate section background, image placeholders |

Tokens live in `src/app/globals.css` (`@theme`). No decorative gradients — dark scrims over photography for text legibility are the only exception.

## Typography

| Role | Typeface | Notes |
|---|---|---|
| Headings | Playfair Display | H1–H3, regular weight — avoid heavy bold |
| Editorial accent | Cormorant Garamond (italic) | Second line of headings, pull quotes |
| Body / UI | DM Sans | Body copy, labels, buttons (uppercase + tracking for small labels) |
| Hindi | Mukta | Any Devanagari text — always with `lang="hi"` |

Loaded via `next/font`; never external `<link>` tags.

## Corner Radius

Restrained, editorial: `4px` (cards, buttons — `rounded-card`) and `8px` (panels, modals — `rounded-panel`). Fully round only for genuinely circular controls (icon buttons, chips).

## Motion

All motion is built from the shared primitives in `src/components/motion/primitives.tsx` (Reveal, SplitText, Parallax, MaskReveal, DrawRule, LineArt) using one easing curve, `cubic-bezier(0.22, 1, 0.36, 1)`. Slow and soft, never bouncy. `prefers-reduced-motion` is respected globally.

## Spacing

- Use an **8pt spacing grid** throughout (multiples of 8px for margins, padding, gaps).
- Whitespace should be generous — when in doubt, add more space, not less.

## Buttons & Cards

- Buttons: 52px height, 4px radius, uppercase tracked label; one primary CTA per section.
- Cards: minimal, 4px radius, hairline dividers over heavy shadows; image zoom on hover.

## Icons

- Minimal outline icons only
- No cartoon or filled/colorful icon sets
- Photography is the hero of the interface — icons stay quiet and functional
