# ZARI animation architecture

**Status:** proposed only. No Next.js project or application dependencies
have been initialized.

## Principles

1. Preserve the Smoothie Slider's measured choreography before applying
   ZARI-specific imagery or additional effects.
2. Keep the animation lab isolated from future site pages and backend work.
3. Make the DOM/CSS scene the baseline; add WebGL only for a concrete,
   measured visual requirement.
4. Keep motion data deterministic and independently testable.
5. Support reduced motion, keyboard, touch, desktop/mobile layouts, and
   graceful fallbacks.
6. Use original, user-provided, or clearly licensed local assets only.

## Proposed App Router shape

```text
app/
  layout.tsx
  globals.css
  (lab)/
    animation-lab/
      page.tsx
      loading.tsx
components/
  animation-lab/
    AnimationLab.tsx
    SliderStage.tsx
    SlideLayers.tsx
    SliderControls.tsx
    MotionPreferences.tsx
lib/
  animation-lab/
    scene-data.ts
    motion-spec.ts
    timeline.ts
    input.ts
    reduced-motion.ts
    capture-markers.ts
public/
  animation-lab/
    (approved local assets only)
```

This is a future layout proposal, not a request to create these files now. The
route is `/animation-lab`; the rest of the website remains out of scope.

## Rendering and animation boundaries

- Use the App Router and React Server Components for the surrounding shell
  where possible. Make only the interactive animation lab a client component.
- Keep each flavour's content and measured geometry in typed scene data.
  Separate word, shadow, product, foreground-fruit, and corner layers so
  parallax factors remain independent.
- Build one transition timeline that takes current state, next state,
  direction, and a motion-spec object. It owns clipping, outgoing drift,
  incoming offsets, active-tab state, and cleanup. Avoid state changes that
  compete with GSAP while a transition is running.
- Scope GSAP work to the client component with a context and revert it during
  cleanup/unmount. Use CustomEase only for curves supported by captured
  evidence; do not silently infer source easings.
- Use SplitText and Flip only for demonstrated typography/layout transitions.
  ScrollTrigger is reserved for scroll-driven sections, not the fixed hero.
- Use `gsap.matchMedia()` for viewport-specific behavior and reduced-motion
  branches. Keep reduced-motion behavior explicit and testable.
- Keep touch swipe handling separate from desktop hover/mouse effects. Preserve
  native vertical scrolling if later pages scroll.

## Optional rendering and scroll libraries

- **Three.js / React Three Fiber / Drei / GLSL:** not baseline dependencies.
  Consider them only if a requested fabric/fiber effect cannot be achieved
  convincingly and efficiently with DOM/CSS. Load the scene lazily, cap device
  pixel ratio, pause offscreen work, provide a DOM fallback, and check reduced
  motion. No generated or externally hosted textures.
- **Lenis:** omit for the full-screen non-scrolling slider. Add only if a later
  page requires smooth document scrolling; synchronize its ticker with
  ScrollTrigger and verify keyboard/reduced-motion/native-scroll behavior.
- **Tailwind CSS:** use for layout and utility styling, while keeping reusable
  design tokens and motion-critical layer styles explicit.

## Verification plan

- **Reanimate:** capture source and prototype with identical viewport,
  trigger, duration, FPS, clock/seed, and crop; compare tracks and frames.
- **Playwright:** exercise tab/arrow/keyboard/touch paths, autoplay pause,
  resize, no horizontal overflow, reduced motion, console errors, failed
  assets, and focus visibility.
- **Responsive views:** at minimum 1440×900 desktop, 390×844 and 360×640
  portrait, and a short landscape phone.
- **Performance:** profile on desktop and a constrained mobile viewport.
  Measure frame time and resource use; do not claim a 60 fps result without
  collected measurements. Prefer transforms/opacity, minimize large blurred
  layers, and avoid unnecessary per-frame React state updates.
- **Acceptance:** compare transition start/end/duration, easing, travel, and
  parallax against the captured reference. Keep pixel similarity separate
  from motion timing and report remaining differences.

## Licensing and dependency posture

The requested libraries were checked at their published license sources:

| Library | Planned role | License / cost note |
|---|---|---|
| Next.js | App Router framework | MIT |
| React | UI | MIT |
| Tailwind CSS | Styling | MIT |
| GSAP (including requested web plugins) | Timelines and interaction | Currently no-charge under GSAP's standard web license; not MIT. Re-check current terms before use and exclude paid-only products. |
| Three.js | Optional renderer | MIT |
| React Three Fiber | Optional React renderer | MIT |
| Drei | Optional R3F helpers | MIT |
| Lenis | Optional smooth document scrolling | MIT |
| Playwright | Browser verification | Apache-2.0 |
| Reanimate | Capture/analysis workflow | Existing project-local skill and dependencies; not a production runtime dependency |

No package manifest changes or installs were made. Add only the dependencies
needed by the first authorized implementation, and keep the standard
no-charge licensing condition documented.

## Official license references

- [GSAP licensing](https://gsap.com/licensing/)
- [Next.js license](https://github.com/vercel/next.js/blob/canary/license.md)
- [React license](https://github.com/facebook/react/blob/main/LICENSE)
- [Tailwind CSS license](https://github.com/tailwindlabs/tailwindcss/blob/main/LICENSE)
- [Three.js license](https://github.com/mrdoob/three.js/blob/dev/LICENSE)
- [React Three Fiber license](https://github.com/pmndrs/react-three-fiber/blob/master/LICENSE)
- [Drei license](https://github.com/pmndrs/drei/blob/master/LICENSE)
- [Lenis license](https://github.com/darkroomengineering/lenis/blob/main/LICENSE)
- [Playwright license](https://github.com/microsoft/playwright/blob/main/LICENSE)
