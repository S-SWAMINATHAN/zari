# Smoothie Slider — reference analysis

**Status:** source pages inspected; animation not measurable in this session.  
**Primary:** <https://motionsites.ai/?prompt=smoothie-slider>  
**Secondary:** <https://uidiscovery.com/motionsites/smoothie-slider>

## What was inspected

Both URLs were opened and captured with Reanimate. Evidence is retained in
`.reanimate/reference-check/`:

- `motionsites/` and `motionsites-mobile/`: primary page captures at desktop
  and mobile-sized viewports.
- `uidiscovery/`: secondary page capture.
- `uidiscovery-video/`: a 1440×900, 30 fps, 3.5 s page capture made after
  activating the page's video area, including numbered frames and inspection
  data.

The MotionSites page exposed a static Smoothie Slider preview and animated
site chrome. Detected opacity, shimmer, and spin effects belonged to the
surrounding page, not verifiably to the slider. The UI Discovery page contained
a video element, but the demo's media request was blocked by the page's
Content Security Policy (`default-src 'self'`). The element remained paused
with `readyState=0`, `currentTime=0`, and zero decoded video dimensions.
Capturing the surrounding page therefore did not capture the slider's motion.

No CSP bypass was attempted, and no externally hosted video, image sheet, or
font was downloaded.

## What can and cannot be concluded

| Topic | Evidence status |
|---|---|
| Overall concept | The published prompt describes a full-screen, four-flavour product slider with a panel wipe, oversized background word, centered bottle, and fruit at multiple depths. |
| Wipe timing, direction, and easing | Not measured from the running reference. Published prompt values only. |
| Layer motion and parallax | Not measured from a transition recording. Published factors only. |
| Typography and element placement | Detailed values exist in the published prompt, but were not verified against a live rendered slider. |
| Autoplay and user-interaction timing | Not observed. The demo video did not play. |
| Keyboard, pointer, swipe, and touch behavior | Not observed on the live slider. |
| Responsive layout | The surrounding pages were captured at desktop and mobile-sized viewports; the slider itself was not playable, so its responsive behavior is unknown. |
| Reduced-motion behavior | Not observed. |

The `real-capture/`, `virtual-a/`, and `virtual-b/` evidence under
`.reanimate/stage2-functional-tests/` is from a **separate local test fixture**.
Its timings and successful 0.00% comparison must not be attributed to the
Smoothie Slider.

## Provisional source specification

The project-local
`.github/skills/motionsites-web-builder/examples/smoothie-slider.md` contains
a detailed published prompt. Its 970 ms wipe, 900 ms opening sequence,
2.6 s autoplay interval, 6 s interaction pause, parallax ratios, responsive
measurements, and other values are transcribed as **published-prompt
provisional values** in [MOTION_SPECIFICATION.md](./MOTION_SPECIFICATION.md).
They are not independent measurements, despite the source prompt's wording.

## To obtain measured evidence

1. Provide a playable local recording of the reference or an authorized,
   accessible source page.
2. Record fixed desktop and mobile viewports, the same interaction trigger,
   and at least one complete transition in Reanimate.
3. Preserve the raw recording, extracted frames, inspect/track data, and
   labelled filmstrips under `.reanimate/`.
4. Measure every layer/property and interaction, then replace or explicitly
   retain each provisional row in the motion specification.
5. Only claim fidelity after comparing the implementation and reference with
   identical capture settings and reporting the measured errors.
