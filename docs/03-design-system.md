# Design System

## Overall Feel

Reference-grade for layout, spacing, and interaction polish (never for visual copying — see [07-references.md](./07-references.md)):

Apple · Country Delight · Farmley · Blue Tokai · The Whole Truth · Luxury Food Brand editorial sites

## Color Palette

| Name | Hex | CSS variable | Usage |
|---|---|---|---|
| Primary Brown | `#4A2E20` | `--color-brown` | Headings, primary text on light backgrounds, wordmark "Gharwali" |
| Primary Orange | `#F57C00` | `--color-orange` | Primary CTAs, accents, wordmark "बात" |
| Cream Background | `#FFF8F0` | `--color-cream` | Default page/section background |
| Olive Green | `#5B8A3C` | `--color-olive` | Secondary accents, "natural/no preservatives" badges |
| Gold Accent | `#D8A431` | `--color-gold` | Decorative accents, dividers, premium highlights |
| White | `#FFFFFF` | `--color-white` | Cards, elevated surfaces |
| Dark Text | `#2D2D2D` | `--color-text` | Body copy |

Never introduce colorful gradients. Never use colors outside this palette without updating this document first.

### Suggested Tailwind token mapping

```js
// tailwind.config.js (excerpt)
theme: {
  extend: {
    colors: {
      brown: '#4A2E20',
      orange: '#F57C00',
      cream: '#FFF8F0',
      olive: '#5B8A3C',
      gold: '#D8A431',
      text: '#2D2D2D',
    },
  },
}
```

## Typography

| Role | Typeface | Notes |
|---|---|---|
| Headings | Playfair Display | Serif, editorial, used for all H1–H3 |
| Body | Poppins | Latin body copy, UI labels, buttons |
| Hindi | Mukta | Any Devanagari text (tagline, wordmark accompaniment) |

Load via `next/font` for performance; do not use external `<link>` font tags.

## Spacing

- Use an **8pt spacing grid** throughout (multiples of 8px for margins, padding, gaps).
- Whitespace should be generous — when in doubt, add more space, not less.

## Corner Radius

Use only: `16px` · `24px` · `32px`

No sharp corners, no fully-pill/circular buttons unless the component is genuinely circular (e.g. an icon button).

## Buttons

- Large touch targets
- Rounded corners (16px)
- Soft shadow, no hard borders
- See exact height and CTA rules in [05-ui-guidelines.md](./05-ui-guidelines.md)

## Cards

- Minimal
- Soft shadow only — no hard borders
- 16px radius

## Icons

- Minimal outline icons only
- No cartoon or filled/colorful icon sets
- Photography is the hero of the interface — icons stay quiet and functional

## Animation

Use sparingly, always subtle and premium — never bouncy or playful:

- Fade
- Scale
- Parallax (hero/section backgrounds)
- Image zoom (on hover, product photography)
- Hover lift (cards, buttons)
