# ZARI Stage 5 Design System

## Direction

The ZARI public experience uses an editorial, textile-led visual direction:
large literary serif typography, quiet ivory surfaces, burgundy and peacock
color, antique-gold highlights, asymmetric editorial spacing, and restrained
motion.

## Primitive palette

| Token | Value |
|---|---|
| Royal Burgundy | `#641C35` |
| Antique Gold | `#C5A46D` |
| Luxury Ivory | `#F8F3E9` |
| Soft Sage | `#82967C` |
| Peacock Green | `#174A48` |
| Charcoal | `#212121` |

## Typography

- Display: Cormorant Garamond through `next/font/google`
- Interface: Inter through `next/font/google`
- Display weight: 500 for editorial headlines, 600 for the ZARI wordmark
- Interface: 11-16px at public breakpoints

## Spacing

Tokens use a 8px-oriented base: 8, 16, 24, 32, 48, 64, 96, and 128px.
The gutter adapts from 20px on phones to 6rem on large screens.

## Elevation and borders

- Garment shadow: `0 2.5rem 3.5rem rgba(24,12,16,.24)`
- Textile shadow: `0 1.5rem 3rem rgba(24,12,16,.18)`
- Public sections use hairline borders instead of cards or glass surfaces.

## Motion

- Existing stage transition duration remains 970ms.
- Easing remains the existing provisional opening curve.
- CTA feedback: 160ms with `cubic-bezier(0.22,1,0.36,1)`.
- Editorial reveal: restrained 720ms GSAP.
- Reduced motion: disable spatial travel and keep final state visible.

## Responsive composition

- Desktop: large wordmarks, garment, independent cloth, and pointer parallax.
- Tablet: balanced two-column/stacked editorial layouts.
- Mobile: portrait garment placement, 44px+ arrows, native scrolling, and
  no duplicated desktop scaling.
