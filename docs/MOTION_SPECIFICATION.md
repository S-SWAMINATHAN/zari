# Smoothie Slider — provisional motion specification

**Evidence class:** published prompt, not a live capture.  
**Source:** `.github/skills/motionsites-web-builder/examples/smoothie-slider.md`  
**Capture status:** the live demo was not playable; see
[REFERENCE_ANALYSIS.md](./REFERENCE_ANALYSIS.md).

> Every numeric value below is provisional. The running source animation was
> not available for measurement. Do not present these as verified motion or
> claim a match until a usable reference recording has been captured.

## Scene and state

- Four states, in order: Berry → Kiwi → Banana → Strawberry.
- Full-viewport solid-color backdrop, oversized white flavour word behind a
  centered product bottle, five sharp fruit pieces, and two blurred corner
  pieces. Shadows sit beneath the product and fruit.
- Published backdrop colors: Berry `#C2B0DC`, Kiwi `#B4D58A`, Banana
  `#F3DA8A`, Strawberry `#F2AFC0`.
- The prompt's design frame is 1440×900. It describes five independently
  translated layers in this order: word, shadow, bottle, fruit, corner.
- The example specifies transparent, externally hosted generated image
  sheets and hosted font sources. These are not approved project assets.
  Replace them with original or clearly licensed local media before
  implementation.

## Transition choreography — provisional

| Element / property | Published value | Status |
|---|---|---|
| Outgoing cover | 970 ms; coverage curve below, with a slow start, fast middle, and soft finish | Not measured; must recapture |
| Wipe | Forward: clip the outgoing slide from its right edge toward the left; backward: clip from its left edge toward the right | Not observed |
| Outgoing content | Each layer translates by `−direction × coverage × 0.14 × frameWidth` | Not observed |
| Incoming content start | Begins entering at about 50% of the cover; prompt normalizes progress over the next 42% of normalized time | Not observed |
| Incoming parallax factors | Word 0.40, shadow 0.30, bottle 0.15, fruit 0.55, corner 0.75 of frame width; offset is `direction × (1 − k) × factor × frameWidth`, where `k = easeOutQuad((t − 0.5) / 0.42)`, clamped to 0–1 | Not observed |
| Incoming settle | Prompt describes settling roughly 0.9 s after the click; this can extend beyond the 970 ms cover | Not observed |
| Concurrent input | Ignore further changes during a transition | Not tested |
| Direction | Next wraps forward; previous wraps backward; tab clicks choose direction based on tab order | Not tested |
| Active-tab underline | 600 ms, `cubic-bezier(0.65, 0, 0.35, 1)` | Not observed |

Published coverage samples (normalized time → coverage):

| t | 0 | .031 | .134 | .206 | .278 | .340 | .412 | .485 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| c | 0 | .006 | .012 | .023 | .047 | .070 | .105 | .158 |

| t | .546 | .583 | .620 | .690 | .790 | .850 | .930 | 1 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| c | .246 | .550 | .825 | .900 | .940 | .956 | .975 | 1 |

The prompt specifies smoothstep interpolation between the listed points.
Retain this table as provisional input until a captured reference can confirm
or replace it.

## Typography and placement — provisional

- The giant flavour word uses white Poppins 700, centered on a common cap line
  at design y=403.5 px. The base font size is 445 px with `0.005em` tracking.
  Long words use `−0.035em` tracking and shrink to fit the design frame.
- Prompt sizes at 1440×900: Berry and Kiwi 445 px, Banana about 372 px, and
  Strawberry about 257 px.
- Bottle placement in the 1440×900 frame is specified per flavour: Berry
  `(x=518, y=138, w=372)`, Kiwi `(504, 135, 403)`, Banana
  `(512, 135, 383)`, Strawberry `(512, 135, 386)`.
- Small controls use white text. The example uses Baloo 2 800 for the logo,
  Poppins 500 for tabs/account links, and Poppins 600 for the call to action.
- The source example contains the per-fruit crop boxes, positions, rotations,
  and shadow geometry. These remain unverified layout targets, not source
  measurements.

## Opening and idle motion — provisional

- After fonts load, the active slide's five layers enter from the right with
  offsets matching the incoming factors above, over 900 ms using
  `cubic-bezier(0.22, 0.8, 0.3, 1)`.
- Header and controls rise/fade in over 1,000 ms, staggered from 250 ms
  through 650 ms: logo 250 ms, tabs 330 ms, account links 410 ms, previous
  arrow 490 ms, call to action 570 ms, next arrow 650 ms. A 3 s failsafe
  completes any pending reveal.
- Fruit bobs between −7u and +7u and rotates ±3 degrees, alternating with
  ease-in-out. The example randomizes each piece's period from 3.2–5.0 s and
  negative delay from 0 to −4 s. The bottle remains still.

## Input and autoplay — provisional

- Autoplay advances every 2,600 ms while the page is visible.
- Any user action pauses autoplay for 6 s.
- Tabs and previous/next controls change flavour. Arrow keys mirror the
  controls.
- Pointer swipe/drag requires horizontal travel greater than 45 px and greater
  than vertical travel. Swipe left advances; swipe right goes back.

## Responsive and reduced-motion behavior — provisional

- Mobile mode applies at viewport width ≤820 px or portrait orientation.
- The example scales the 1440×900 scene into a mobile composition, nudged down
  8 px; the design scale uses `min(width / 640, (height − 200) / 620)`. The
  blurred corner fruit falls outside the visible design area.
- Mobile header and tabs become two rows; controls remain reachable at the
  bottom. The logo is 34 px; tabs and call to action are 15 px. The prompt
  calls for no horizontal overflow and gives 390×844 and 360×640 as phone
  acceptance sizes.
- Landscape phones keep the desktop composition and use fit-to-height scale.
- With `prefers-reduced-motion: reduce`, the prompt stops fruit bobbing,
  removes the opening reveal and transition wipe/parallax, jumps the
  underline, and keeps autoplay. This behavior is a prompt claim, not verified
  source behavior.

## Implementation verification boundary

The local Reanimate fixture's fitted easing (`cubic-bezier(0.22, 1, 0.36,
1)`, 1,214 ms, RMSE 0.0025) is **not part of this specification** and is not
evidence about the reference. Once a reference recording is available, add
measured start, duration, distance, direction, easing, and confidence for each
animated layer/property, then compare the prototype under identical capture
conditions.
