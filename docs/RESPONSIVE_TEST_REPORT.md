# Responsive test report

## Playwright matrix

The Playwright suite passed 10/10 tests:

- Homepage desktop and mobile
- Animation lab desktop and mobile
- Reduced-motion behavior
- 320×568
- 390×844
- 768×1024
- 844×390
- 1440×900
- 1920×1080

No tested viewport reported horizontal overflow.

## Desktop composition

At 1440×900 the hero uses a full-height cinematic stage, fixed viewport
navigation, independent central garment, oversized background typography,
floating swatches, and bottom controls.

## Mobile composition

At 390×844 and 320×568 the navigation, tabs, controls, garment, and word are
recomposed rather than simply reducing desktop distances. Mobile displays the
portrait stage and keeps the arrows and collection action reachable.

Landscape 844×390 was checked for horizontal overflow and remained usable.
At 768×1024 the tablet layout retains the mobile composition and no overflow.

## Stage 5 final matrix

Final captures and scripts additionally covered 1024×768, 430×932, and
360×640. The final result reported no horizontal overflow at:

- 1920×1080
- 1440×900
- 1024×768
- 768×1024
- 430×932
- 390×844
- 360×640
- 320×568

The final captures are preserved under `.reanimate/stage5/final-captures/`.

## Laboratory responsiveness

Below 980 px, the lab control panel moves below the hero stage. The 390 px
full-page capture confirms that the control panel, fabric preview, and shader
controls remain readable.
