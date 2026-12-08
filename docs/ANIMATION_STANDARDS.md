# ZARI animation standards

These standards apply to the future animation prototype only. They do not
authorize full website development.

## Reference target

- Primary: <https://motionsites.ai/?prompt=smoothie-slider>
- Secondary prompt copy: <https://uidiscovery.com/motionsites/smoothie-slider>
- Skill example: `../.github/skills/motionsites-web-builder/examples/smoothie-slider.md`

The reference prompt describes a full-viewport flavour slider, not a generic
carousel: solid-colour panels, oversized type behind a centred product, fruit
at several depths, and a directional wipe with different parallax distances.
The specific timing and layout values in the prompt are starting hypotheses;
capture and inspect the live source with Reanimate before treating any as
ground truth.

## Fidelity evidence

- Declare the target, scope, viewport, trigger, frame rate, and fidelity level
  before a capture.
- Capture the source before implementing the prototype. Preserve the raw
  recording, numbered frames, inspection data, tracked elements, and labelled
  frame sheets under the Reanimate evidence directory.
- Use identical viewport, crop, trigger, duration, frame rate, and deterministic
  clock/seed settings for reference and clone captures.
- Record a spec row for every animated element/property, including start,
  duration, direction, distance, easing, and stagger. Distinguish source
  measurements from estimates.
- Inspect every generated sheet, not just first and last frames. Keep each
  verification round and its comparison report.
- Never call the result a 100% match. Report measured pass/fail results and
  remaining differences.

## Motion acceptance targets

For a motion-faithful comparison, use Reanimate's documented thresholds:

- Start, end, and duration error: at most **80 ms** per spec row.
- Easing: same best-fit family and RMSE at most **0.05**, or track mean error
  at most **5%** of travel distance.
- Stagger order and gaps: within **40 ms**.
- Travel distance: within **10%** of the reference relative to element size,
  in the same direction.
- No extra movement in the clone where the reference is still, or vice versa.

If pixel fidelity is later requested, separately report mean frame mismatch
and worst-frame mismatch; do not use pixel similarity as a substitute for
motion timing evidence.

## Design and implementation constraints

- Preserve the signature: multi-layer transitions with measured directional
  cover and depth-dependent parallax. Do not reduce the motion to a generic
  carousel, a simple crossfade, or a single uniform slide.
- Prefer CSS/vanilla JavaScript and the Web Animations API. Add only free
  libraries when measured behavior or implementation needs justify them.
- No paid animation APIs, templates, image-generation APIs, or video-generation
  APIs.
- Use original, user-provided, or clearly licensed local assets. The prompt's
  externally hosted image sheets and fonts are not approved project assets.
- Match the captured source's sequence and timing first. Brand adaptation for
  ZARI comes after the reference motion has been analyzed and verified.
- Respect `prefers-reduced-motion`, touch input, visible focus, and mobile
  composition without changing the desktop capture target.

## Prompt-provided values to validate

The included Smoothie Slider prompt claims four flavour states, a 970 ms wipe,
a 900 ms opening product transition, 2.6 s autoplay, a 6 s interaction pause,
and fruit bobbing. These values have not been independently measured in this
environment. Confirm each value from the live capture or label it as an
approximation in the future report.
