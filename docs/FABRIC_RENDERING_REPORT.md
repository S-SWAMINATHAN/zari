# Stage 5 Fabric Rendering Report

## Implementation

The React Three Fiber surface remains a custom GLSL deformation study. It now
includes density-sensitive geometry, wind harmonics, pointer distortion,
procedural normals, roughness, metallic sheen, rim response, adaptive DPR,
offscreen suspension, and a static fallback.

The public homepage uses it as an editorial textile experience. `/animation-lab`
retains the separate engineering controls.

## Boundary

This is shader-based deformation, not physical cloth simulation. It does not
model fabric mass, collision, self-interaction, or garment dynamics.
