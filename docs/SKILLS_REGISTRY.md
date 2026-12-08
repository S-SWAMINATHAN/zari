# Skills registry

The project-local skills and their relevant workflows were reviewed for this
project. Reanimate was functionally exercised on a local fixture; the
MotionSites helper's Windows screenshots-only fallback was also tested.

| Skill | Project-local entry point | Status |
|---|---|---|
| Reanimate | [`.github/skills/reanimate/SKILL.md`](../.github/skills/reanimate/SKILL.md) | Runtime verified on a local animated fixture. Live reference capture remains blocked by the remote demo's inaccessible video. |
| MotionSites Web Builder | [`.github/skills/motionsites-web-builder/SKILL.md`](../.github/skills/motionsites-web-builder/SKILL.md) | Design and review guidance read; Windows Chrome fallback fixed and screenshot-tested. Full Python Playwright QA path is unavailable. |

## Reanimate

- **Workflow reviewed:** scope → setup → capture → motion specification →
  implementation → compare/fix loop → report.
- **References reviewed:** `references/capture.md`, `analysis.md`,
  `implementation.md`, `verify.md`, and `webgl.md`.
- **Scripts reviewed:** setup, capture, frame extraction, filmstrip,
  comparison, easing, and GPU-analysis workflows.
- **Dependencies available:** Bun `1.4.5`; Playwright `1.64.1`; Chromium
  `156.0.8078.4`; `ffmpeg-static` `5.3.0`; Pixelmatch `8.0.0`; PNGJS `7.0.0`.
- **Windows result:** the Windows `.exe` path in `scripts/lib.ts` was used
  successfully. Capture and processing do not require Bash in this
  environment.
- **Evidence:** `.reanimate/stage2-functional-tests/`; results are summarized
  in [STAGE_2_REPORT.md](./STAGE_2_REPORT.md).

## MotionSites Web Builder

- **Workflow reviewed:** choose a reference → adapt its design language and
  interaction → build within scope → screenshot and inspect → fix blocking
  issues → deliver.
- **Relevant guidance reviewed:** `examples/smoothie-slider.md`,
  `examples/INDEX.md`, `references/assets.md`, `references/craft.md`, and
  `references/review.md`.
- **Helper requirements:** Python; preferably Python Playwright and a browser.
  Without Python Playwright, the helper falls back to native Chrome for
  screenshots only.
- **Windows update:** `scripts/shoot.py` now discovers standard Windows Chrome
  paths (or `CHROME_PATH`) and cleans up its output-local temporary profile.
  The fallback was run on the local fixture at desktop and narrow viewport
  sizes; it is not equivalent to the Playwright QA path.

## Reference and scope

- Primary: MotionSites' Smoothie Slider prompt; secondary: UI Discovery's
  Smoothie Slider page.
- The published example is available at
  `examples/smoothie-slider.md`. Its timings, positions, and interactions are
  provisional because the live demo could not be played and captured.
- No remote reference imagery or fonts were downloaded or approved for
  production.
- Stage 3 records architecture only. Do not initialize the Next.js app until
  a later task authorizes implementation.
