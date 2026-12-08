# Animation verification

## Live Next.js captures

Reanimate captured the live application:

| Capture | Result |
|---|---|
| Desktop homepage | 61 frames at 30 fps; 73 tracked samples; 12 detected animations |
| Mobile homepage | 61 frames at 30 fps; 173 tracked samples; 12 detected animations |
| Desktop animation lab virtual A | 62 frames at 30 fps; 170 tracked samples; WebGL trace |
| Desktop animation lab virtual B | 62 frames at 30 fps; 170 tracked samples; WebGL trace |

Desktop and mobile filmstrips were generated under `.reanimate/stage4/`.

## Deterministic repeatability

Virtual captures used the same 1440×900 viewport, 30 fps, 1,800 ms duration,
250 ms pre-roll, seed 23, 60 Hz RAF, software GPU, Next.js lab URL, and Next
button trigger.

The comparison of virtual A against virtual B produced:

- 62/62 frames compared
- 0.34% mean mismatch
- 33 ms end/duration timing error
- 0 ms peak timing error
- Worst-frame mismatch 15.5%, threshold PASS at 5.0% mean

The result establishes repeatability of the local implementation. It does not
establish conformance to the inaccessible original reference.

## Easing track

A `.zari-word` desktop track was fitted after capture:

- 73 samples
- 807 ms observed delay
- 2,886 ms visible-duration estimate
- 18.1% overshoot
- `spring-like / back easing` verdict

The word track spans opening, idle, and transition behavior and did not produce
a clean single-easing match. It is not presented as a verified reference easing.

## Specification conformance boundary

The 970 ms cover baseline, coverage table, parallax factors, opening sequence,
autoplay cadence, and interaction thresholds are published-prompt provisional
values. Frame-by-frame conformance to those values was not claimed because the
live original motion was inaccessible and no approved original capture exists.
 
## Stage 5 verification

The 970ms provisional transition and independent layer engine remain present.
Manual homepage Next/Previous actions include a 15-second interaction cooldown
to prevent immediate autoplay override. Desktop/mobile homepage and lab
interactions passed focused Playwright checks after the supplied asset integration.
