# Stage 3 — Animation engineering report

**Completed:** 2026-12-05  
**Outcome:** Architecture and implementation boundaries documented; the
Next.js application has **not** been initialized.

## Architecture prepared

The planned application is a Next.js App Router project with strict
TypeScript, React, and Tailwind CSS. A reusable `/animation-lab` route will
host the isolated Smoothie Slider study and shared motion primitives. The
architecture separates React composition, deterministic scene data, animation
timelines, and optional WebGL effects. Details and a proposed file layout are
in [ADVANCED_ARCHITECTURE.md](./ADVANCED_ARCHITECTURE.md).

The motion stack is planned as follows:

- GSAP for the measured layer choreography; ScrollTrigger only for
  scroll-driven sections; SplitText, Flip, and CustomEase only where the
  captured design requires them.
- Three.js, React Three Fiber, Drei, and GLSL/WebGL only for a specific
  visual requirement that cannot be met cleanly with DOM/CSS. Fabric-like
  movement is an optional later effect, not part of the baseline slider.
- Lenis only if a future route needs smooth page scrolling, synchronized with
  ScrollTrigger. It is not needed for the non-scrolling full-screen slider.
- Reanimate for motion capture and frame comparison; Playwright for browser
  interaction, responsive, and accessibility checks. Neither is a runtime
  animation dependency.
- CSS and reduced-motion behavior remain available as a lightweight fallback.

## No-charge/library status

The planned libraries were checked against their published licensing
information. GSAP and its listed web plugins are currently available at no
charge under the standard web license; this is not an MIT/open-source grant,
so the published terms must be rechecked before implementation. The listed
framework and rendering libraries use permissive licenses (primarily MIT);
Playwright is Apache-2.0. The dependency list remains a plan, not an
installation request. Do not add paid Club-only products or paid media
services.

## Reference status and limitation

The target page could be inspected, but the embedded UI Discovery demo video
was blocked by its Content Security Policy. No playable clip or source
transition was available for Reanimate analysis. As a result:

- No live transition duration, easing, wipe direction, layer displacement,
  parallax, typography, autoplay interval, or touch threshold is independently
  measured.
- The detailed values in the skill's published Smoothie Slider prompt are
  provisional only. Do not describe them as captured measurements.
- No reference media was downloaded or approved as project content.

See [REFERENCE_ANALYSIS.md](./REFERENCE_ANALYSIS.md) and
[MOTION_SPECIFICATION.md](./MOTION_SPECIFICATION.md).

## Blockers before application initialization

1. Decide whether to provide an accessible reference recording or authorize
   an implementation based on the provisional prompt specification.
2. Provide original ZARI product/fabric imagery or identify assets with
   clearly documented usage rights. The reference's hosted/generated assets
   are not approved.
3. Explicitly authorize initializing the Next.js application. Stage 3 was
   documentation-only, as requested.

## Next steps after authorization

1. Initialize the App Router with strict TypeScript and Tailwind, without
   adding optional 3D or smooth-scroll packages preemptively.
2. Implement the measured slider choreography in `/animation-lab`, preserving
   the original sequence before adding ZARI-specific visuals.
3. Capture the reference and the prototype at the same viewport, trigger,
   duration, and frame rate; compare tracks and frames with Reanimate.
4. Verify desktop, mobile/touch, reduced motion, keyboard behavior, and
   performance with Playwright before delivery.

No backend, production site, prototype, or new application dependency was
created during this stage.
