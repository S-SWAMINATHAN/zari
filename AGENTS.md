# ZARI project guidance

## Current stage

Stage 4 implementation is complete. The Next.js application is in `web/`.
Stage 4 reports and verification evidence are preserved under `docs/` and
`.reanimate/stage4/`.

Keep `prototype/`, `references/images/`, and `references/videos/` reserved and
empty unless later work explicitly needs them. Preserve test and capture
evidence under `.reanimate/`.

## Scope and constraints

- Keep all changes and generated files inside this project directory.
- Do not install dependencies unless a later task requires them and the
  dependency is not already available.
- Do not use paid animation APIs, templates, image-generation services, or
  video-generation services.
- Prefer CSS and the Web Animations API for simple effects; use the planned
  animation stack only where the measured choreography justifies it.
- Use only original, user-provided, or clearly licensed media. Do not depend
  on externally hosted reference assets as production assets.
- Do not claim a visual or motion match without frame-by-frame measurements.
- Respect reduced-motion preferences and verify desktop and mobile layouts
  before delivering any future prototype.
- Do not add a backend or full website unless explicitly requested.

## Skills and evidence

- Follow `.github/skills/reanimate/SKILL.md` for reference capture, motion
  analysis, reconstruction, and measured verification.
- Follow `.github/skills/motionsites-web-builder/SKILL.md` for visual craft,
  responsive presentation, and screenshot review.
- Read `docs/ENVIRONMENT_REPORT.md` before running either skill's tools.
- Treat the published Smoothie Slider prompt values as provisional until the
  live animation can be captured and measured. See
  `docs/REFERENCE_ANALYSIS.md` and `docs/MOTION_SPECIFICATION.md`.

## Stage boundaries

Stage 2 verified the local Reanimate workflow on a deterministic test fixture;
this is not evidence that the remote Smoothie Slider animation was captured.
Stage 3 documents the proposed Next.js architecture but does not create an app.

A future fidelity pass must obtain a playable reference capture, record its
measured motion specification, and compare it against the prototype. The live
Smoothie Slider reference remains inaccessible, so all published-spec
conformance is provisional until a recording is available.
