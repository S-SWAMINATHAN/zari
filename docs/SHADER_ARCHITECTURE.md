# Shader architecture

## Fabric scene

The reusable scene is implemented by `FabricCanvas.tsx` and
`FabricExperience.tsx`.

- One 5.1×6.6 plane uses 160×160 segments.
- A custom vertex shader combines low-frequency time waves, wind, pointer
  proximity, and configurable distortion.
- A custom fragment shader derives surface normals from derivatives and adds
  diffuse light, weave bands, sheen, roughness, and metallic response.
- One WebGL 2 draw call renders the plane.
- `uTime` advances in `useFrame` only while the scene is intersecting the
  viewport.
- Device pixel ratio is limited to 1.75, 1.35, or 1.0 by quality mode.

## Runtime controls

The laboratory exposes wind, distortion, roughness, and metallic controls.
Each uniform is attached to the shader material. Quality mode controls device
pixel ratio and anti-aliasing.

## Three.js trace

Reanimate identified:

- Three.js `r187`
- One `ShaderMaterial`
- Plane geometry with 25,921 vertices
- 153,600 triangle samples per draw
- Ambient and directional lights
- Fixed uniforms for time, wind, distortion, pointer, roughness, metallic,
  garment color, and accent color

## Scope

This is shader-based fabric deformation, not physically accurate cloth
simulation. It has no collision, bending-energy, or particle constraint
solver. The static fallback is a CSS procedural textile pattern.
