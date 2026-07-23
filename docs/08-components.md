# Components

Every component must be reusable and must draw its colors, type, spacing, and radii from [03-design-system.md](./03-design-system.md) — no one-off styling.

Target stack: **Next.js** (React components, Tailwind for styling per the token mapping in [03-design-system.md](./03-design-system.md)).

## Layout & Navigation

- **Navbar** — transparent → glassmorphism on scroll, sticky, logo left, primary nav + one CTA right
- **Footer** — brand statement, sitemap links, social, newsletter signup

## Marketing / Story Blocks

- **Hero** — full-viewport, photography-led, wordmark + tagline
- **Section Heading** — eyebrow + Playfair Display heading, used to open every content section
- **Story Block** — image + narrative copy, used for "Meet Our Kitchen," "Our Story," etc.
- **Feature Card** — icon (outline only) + short heading + copy, used for value props ("Homemade Promise," "Crafted in Small Batches")
- **Timeline** — for brand history / kitchen journey
- **Testimonials** — customer story cards, photography-first if real customer photos exist
- **Instagram Grid** — "Follow Our Journey" section
- **Newsletter** — single input + primary button, minimal

## Commerce

- **Category Card** — used on collection/category listing
- **Product Card** — product photo, name, badge(s), price, primary CTA
- **Badges** — "Homemade," "No Artificial Preservatives," "Freshly Packed," "Small Batch" — pill-shaped, olive or gold accent

## Buttons

- **Primary** — solid orange, white text
- **Secondary** — solid brown, cream text
- **Outline** — transparent, brown or orange border and text

All buttons: 56px height, 16px radius, soft shadow, per [05-ui-guidelines.md](./05-ui-guidelines.md).

## Forms

- **Input**
- **Textarea**
- **Dropdown**

Consistent radius, generous padding, cream/white fill, no harsh borders.

## Icons

Outline-only icon set: Search · Wishlist · Instagram · WhatsApp · Arrow · Chevron

## Component Rules

- Never introduce a one-off variant of an existing component — extend the shared component with a prop/variant instead.
- Every new component must be checked against [05-ui-guidelines.md](./05-ui-guidelines.md) and this file before being added to the design system.
