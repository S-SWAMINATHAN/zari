# Asset manifest

## Production assets

No paid, externally hosted, or generated reference media is used.

## Stage 5 supplied concept assets

The supplied ZARI cinematic asset pack was extracted locally to
`web/public/assets/stage5/`. The pack README states that its garments and
artwork are proposed concepts, not verified ZARI inventory or official
branding.

The typed registry is `web/lib/assets/fashion-assets.ts`. It includes provenance
and alt text for replaceable client images.

Extracted for the Stage 5 frontend:

- 4 garment PNGs
- 4 4K backgrounds
- 4 ribbon PNGs
- 4 swatch PNGs
- 4 silk texture JPGs
- 1 contact-shadow SVG

Do not present these concepts as actual ZARI products until the client
approves official product photography or releases.

## Procedural assets

| Asset | Type | Location | Rights |
|---|---|---|---|
| ZARI garment silhouettes | Inline SVG, four theme variants | `components/cinematic/ProceduralGarment.tsx` | Original project procedural placeholder |
| Fabric swatches | CSS gradients and borders | `components/cinematic/cinematic-hero.css` | Original project procedural placeholder |
| Fabric weave surface | GLSL procedural pattern | `components/fabric/FabricCanvas.tsx` | Original project procedural shader |
| Static WebGL fallback | CSS textile pattern | `components/fabric/fabric-experience.css` | Original project procedural placeholder |

## Identity placeholders

Royal Burgundy, Sage Green, Ivory Gold, and Peacock Green are provisional
visual themes. No uploaded ZARI product photography was available. Garments
and textiles must not be represented as actual client inventory.
