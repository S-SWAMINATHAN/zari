# Dependency registry

All packages in the application were installed through npm with the existing
lockfile preserved. No paid package or paid API was used.

## Runtime

| Package | Version | Role |
|---|---:|---|
| next | 16.5.0 | App Router, server rendering, Turbopack build |
| react | 19.3.1 | Application UI |
| react-dom | 19.3.1 | React DOM renderer |
| gsap | 3.15.1 | Main motion timeline engine |
| @gsap/react | 2.1.2 | GSAP React lifecycle support |
| three | 0.187.0 | WebGL renderer and scene primitives |
| @react-three/fiber | 9.8.2 | React Three.js integration |
| @react-three/drei | 10.7.9 | Three.js helpers; available but not required by the baseline |
| zustand | 5.1.0 | Laboratory state |
| lucide-react | 1.88.0 | Interface icons |

## Styling and tooling

| Package | Version | Role |
|---|---:|---|
| tailwindcss | 4.3.3 | Utility CSS foundation |
| @tailwindcss/turbopack | 4.3.3 | Turbopack/Tailwind integration |
| typescript | 5.9.3 | Strict type checking |
| eslint | 9.39.5 | Compatible linting peer set |
| eslint-config-next | 16.5.0 | Next.js lint rules |
| @types/react | 19.3.3 | React types |
| @types/react-dom | 19.3.0 | React DOM types |
| @types/three | 0.187.0 | Three.js types |
| @playwright/test | 1.65.2 | Browser tests and screenshots |

## Chromium

The application Playwright package is `1.65.2`. The Playwright Chromium used
for browser tests was installed for that package. Reanimate's existing
Chromium/FFmpeg dependencies were not reinstalled or replaced.

## License posture

Next.js, React, Tailwind CSS, Three.js, React Three Fiber, Drei, and Zustand
use permissive licenses. Playwright is Apache-2.0. GSAP remains governed by
the standard no-charge web license and must not be used for a prohibited
competitive animation-builder product.

Lenis and post-processing packages were not installed because the current
scrolling and visual requirements do not justify them.
