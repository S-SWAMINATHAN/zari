# Environment report

**Verified:** 2026-12-05  
**Project:** `D:\GOD\Zari Web App`  
**Platform:** native Windows / PowerShell

## Runtime and tool checks

| Component | Result | Evidence / notes |
|---|---|---|
| Node.js | Passed | `v24.21.0` |
| npm | Passed | `11.19.0` |
| Bun | Passed | `1.4.5`; Reanimate scripts ran from PowerShell |
| Git | Passed | `2.55.0`; this project directory is not a Git repository |
| Playwright | Passed for Reanimate | Project-local Playwright `1.64.1` launched the installed browser |
| Chromium | Passed | Playwright Chromium `156.0.8078.4`; local capture and virtual-clock tests completed |
| FFmpeg | Passed | `ffmpeg-static` `5.3.0`; bundled Windows binary reports FFmpeg `6.1.1` |
| Pixelmatch | Passed | Project-local `8.0.0`; used by frame comparison |
| PNGJS | Passed | Project-local `7.0.0`; used by frame processing/sheets |
| Python | Available | `3.11.9`; Python Playwright is not installed |
| Native Chrome | Passed | Google Chrome `158.0.8127.38`; its headless screenshot fallback was tested |

No dependency installation or browser download was needed.

## Windows compatibility

- Reanimate's `scripts/lib.ts` now selects `ffmpeg.exe` on Windows instead of
  an extensionless executable. The resolved binary was used successfully for
  recording, frame extraction, and comparison.
- Reanimate capture, virtual-clock capture, video processing, and comparison
  all ran natively from PowerShell. Bash and WSL were not needed.
- MotionSites' `scripts/shoot.py` was updated to look in the standard Windows
  Chrome installation locations, accept `CHROME_PATH`, use an absolute output
  path, and place a temporary Chrome profile under the requested output
  directory. The profile is removed after the run and Chrome failures now
  return a non-zero error.
- The MotionSites Chrome fallback generated desktop and narrow-viewport
  screenshots from the local fixture. It is explicitly **screenshots only**:
  no browser QA report, real mobile-device emulation, or automated layout
  validation is provided by this fallback. The full QA path still needs
  Python Playwright.
- Reanimate's `setup.sh` is Bash-based and can install packages/download
  Chromium. It was reviewed but not executed; existing dependencies already
  supported the required tests.

## Reanimate functional evidence

The local fixture and all outputs are retained under
`.reanimate/stage2-functional-tests/`. Test details and results are in
[STAGE_2_REPORT.md](./STAGE_2_REPORT.md). These tests verify the local runtime,
not the remote Smoothie Slider animation.

## Reference access

The MotionSites and UI Discovery pages were captured for inspection under
`.reanimate/reference-check/`. The embedded UI Discovery video did not become
playable in the browser because its media request was blocked by the page's
Content Security Policy. No external media was downloaded or reused. See
[REFERENCE_ANALYSIS.md](./REFERENCE_ANALYSIS.md) for what was and was not
observable.

## Scope and next steps

- The project is still documentation-only. No Next.js app, application
  dependency manifest, backend, or prototype was created.
- `prototype/`, `references/images/`, and `references/videos/` remain reserved
  for later work.
- Before a prototype is authorized, obtain a playable reference recording or
  approve the published prompt as provisional, then use locally owned or
  clearly licensed assets.
- See [ADVANCED_ARCHITECTURE.md](./ADVANCED_ARCHITECTURE.md) and
  [STAGE_3_REPORT.md](./STAGE_3_REPORT.md) before initializing the app.
