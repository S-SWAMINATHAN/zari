# Motion engine architecture

## Centralized data

The implementation uses `lib/motion/motion-spec.ts` for themes, the 970 ms
provisional baseline, 2.6 s autoplay value, coverage points, and smoothstep
interpolation. Laboratory state lives in `lib/stores/lab-store.ts`.

## Hero choreography

`CinematicHero` owns the active slide, outgoing slide, incoming slide,
transition lock, pointer gesture, keyboard input, and autoplay lifecycle.

GSAP is used for opening sequence, UI reveal, and timeline lifecycle. The
directional wipe itself is driven per frame by a deterministic coverage
function from the published sample table. Incoming layers use independent
word, shadow, garment, fruit, and corner parallax factors. Outgoing layers
drift opposite the incoming direction.

The provisional transition remains 970 ms by default and can be changed only
in the `/animation-lab` route for engineering inspection.

## Deterministic test interface

After mounting, the hero exposes:

```text
window.__ZARI_LAB.play()
window.__ZARI_LAB.pause()
window.__ZARI_LAB.reverse()
window.__ZARI_LAB.seek(progress)
window.__ZARI_LAB.next()
window.__ZARI_LAB.previous()
window.__ZARI_LAB.goTo(index)
```

The stage also exposes `data-active-index`, `data-transition-duration`, and a
`data-transitioning` state element during the transition.

## Reduced motion

The system checks both laboratory state and the OS media preference. In
reduced-motion mode, transitions swap directly, fruit bobbing is disabled,
opening reveals are omitted, and the underline/control behavior is simplified.
Autoplay remains available.

## Lifecycle

GSAP contexts are scoped to the client component and reverted on unmount.
Fabric rendering pauses outside the viewport, and no React state update is used
for each animation frame. The hero transition lock prevents overlapping
interactions.
