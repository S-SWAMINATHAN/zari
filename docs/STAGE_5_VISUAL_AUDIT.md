# Stage 5 Visual Quality Audit

## Capture basis

The existing homepage and `/animation-lab` were captured in Chromium at:
1920x1080, 1440x900, 1024x768, 768x1024, 430x932, 390x844,
360x640, and 320px minimum width.

Captures are preserved under `.reanimate/stage5/`.

## Baseline findings

- The homepage hero used a schematic garment and circular striped “fabric”
  objects that read as placeholders.
- The 1920px and mobile headlines clipped outside the composition.
- Mobile navigation showed weak hierarchy and competing engineering controls.
- The public homepage did not extend beyond the technical hero.
- `/animation-lab` appropriately exposed controls, but the engineering UI was
  visually mixed into the public route.
- The baseline implementation had no complete collection, story, wholesale,
  or contact experience.

## Stage 5 correction

- Replaced placeholder fruit/circular forms with garment, ribbon, and swatch
  layers supplied in the ZARI asset pack.
- Rebuilt the hero as a full-screen fashion composition with a restrained
  headline, portrait garment placement, local textile depth, and collection
  controls.
- Added an editorial homepage with collection introduction, garment studies,
  GPU textile experience, material exploration, gallery, story, wholesale,
  contact, and footer sections.
- Added three-layer design tokens and separate public/lab presentation rules.
- Added reduced-motion behavior and 44px+ interaction targets.
- Fixed 1024px fabric-control overflow and verified no horizontal overflow
  across the requested matrix.

## Remaining caveats

- Asset-pack garments and images are proposed concepts, not verified ZARI
  inventory or official product photography.
- The WhatsApp number remains provisional until client confirmation.
- The original Smoothie Slider reference still has no verified capture.
