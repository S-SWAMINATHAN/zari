# Stage 2 — Reanimate verification report

**Verified:** 2026-12-05  
**Platform:** Windows / PowerShell  
**Outcome:** Reanimate's local capture and analysis pipeline works. The remote
Smoothie Slider animation itself was not captured.

## Environment

The Reanimate dependency set already present in the project was used without
reinstalling: Bun `1.4.5`, Playwright `1.64.1`, Chromium `156.0.8078.4`,
`ffmpeg-static` `5.3.0` (bundled FFmpeg `6.1.1`), Pixelmatch `8.0.0`, and
PNGJS `7.0.0`.

The existing Windows FFmpeg compatibility branch in
`.github/skills/reanimate/scripts/lib.ts` resolved `ffmpeg.exe`; recording,
frame extraction, and comparison successfully invoked it. Reanimate was run
from PowerShell without Bash.

## Functional test results

All tests below use the original local fixture at
`.reanimate/stage2-functional-tests/fixture.html`, not the Smoothie Slider
website.

| Test | Result and evidence |
|---|---|
| Reanimate command help | Passed for capture, frame extraction, sheets, comparison, and easing commands. Their documented CLI forms were used. |
| Browser screenshot and animation capture | Passed. A 640×360 local fixture was captured at 30 fps for 1,800 ms with a 250 ms pre-roll. The recording includes a WebM, final screenshot, inspect/track JSON, and numbered PNG frames. |
| Animation inspection/tracking | Passed. The fixture's CSS animation and keyframes were identified; the captured track contains 110 samples. |
| Video processing and PNG extraction | Passed. FFmpeg probed a 3.48 s, 640×360 WebM (25 fps source); `frames.ts` extracted 27 PNGs at 15 fps over the requested 0–1.8 s interval. |
| Filmstrip generation | Passed. `sheet.ts` generated two labelled sheets for the extracted sequence; the sheets were opened and visually inspected. |
| Deterministic frame comparison | Passed. Two virtual-clock captures with the same 640×360 viewport, 30 fps, 1,800 ms duration, 250 ms pre-roll, seed 23, and 60 Hz RAF were compared: 55/55 frames, 0.00% mean pixel mismatch, zero start/end/duration/peak timing error. |
| Easing analysis | Passed on the fixture track. 107 usable samples described 380 px of travel, an observed 183 ms delay, and 783 ms visible motion. Best fit: `cubic-bezier(0.22, 1, 0.36, 1)`, fitted duration 1,214 ms, RMSE 0.0025. |
| MotionSites helper on Windows | Passed on the local fixture. The screenshots-only Chrome fallback generated 1440×900 and 390×844 PNGs using system Chrome; its temporary profile was cleaned up. This fallback does not produce the helper's QA report or emulate a mobile device. |

The easing values are measurements of the **test fixture**, not the reference
animation. The 0.00% comparison verifies deterministic repeatability of that
fixture; it is not a Smoothie Slider fidelity result.

## Retained evidence

- Full test outputs: `.reanimate/stage2-functional-tests/`
- Real-clock recording: `real-capture/`
- Virtual-clock pair: `virtual-a/` and `virtual-b/`
- Frame comparison report and diffs: `frame-comparison/`
- Extracted PNGs and metadata: `extracted-frames/`
- Labelled filmstrips: `filmstrip/`
- Windows MotionSites fallback screenshots:
  `motionsites-shoot-fallback/`

## Compatibility changes and limits

- The Reanimate FFmpeg Windows branch was verified in place; no additional
  change was needed.
- The MotionSites `scripts/shoot.py` helper was adjusted to find `chrome.exe`
  in standard Windows locations, honor `CHROME_PATH`, resolve the output
  directory, use an output-local temporary profile, and surface Chrome
  failures. Its output remains screenshots-only when Python Playwright is
  absent.
- Python Playwright is not installed. This did not block the Reanimate
  Playwright workflow, which uses the installed JavaScript package.
- The MotionSites setup script was reviewed but not run. No dependency or
  browser installation was necessary.

## Conclusion

The requested local Reanimate functions—browser capture, animation recording,
video processing, PNG extraction, filmstrips, frame comparison, and easing
analysis—passed on Windows. The separate reference-access limitation is
documented in [REFERENCE_ANALYSIS.md](./REFERENCE_ANALYSIS.md). No app or
prototype was initialized.
