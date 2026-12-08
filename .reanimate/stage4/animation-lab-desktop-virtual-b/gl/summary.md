# GPU trace: D:\GOD\Zari Web App\.reanimate\stage4\animation-lab-desktop-virtual-b

renderer: ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) · 170 frames traced · 1 draw calls per frame

## Canvases
- c1 webgl2 on canvas: 300×150 px, css 0×0 at 0,0 (pixel ratio null), antialias true, alpha true, premultipliedAlpha true, preserveDrawingBuffer false
- c2 webgl2 on canvas: 300×150 px, css 0×0 at 0,0 (pixel ratio null), antialias true, alpha true, premultipliedAlpha true, preserveDrawingBuffer false
- c3 webgl2 on canvas: 1043×900 px, css 1043×900 at 0,900 (pixel ratio 1), antialias true, alpha true, premultipliedAlpha true, preserveDrawingBuffer false
- c4 2d on OffscreenCanvas: 1×1 px

## three.js r187
- WebGLRenderer on canvas: pixelRatio 1, size 1043×900, outputColorSpace srgb, toneMapping 4 (exposure 1), clear [0,0,0] α1, autoClear true
- scene 0: 4 objects, full JSON in three/scene-0.json (THREE.ObjectLoader)
    - AmbientLight#2 AmbientLight pos [0,0,0] rot [0,0,0]
    - DirectionalLight#3 DirectionalLight pos [-3,5,4] rot [0,0,0]
    - Mesh#4 Mesh PlaneGeometry{"width":5.1,"height":6.6,"widthSegments":160,"heightSegments":160} 25921 verts · ShaderMaterial uniforms[uTime,uWind,uDistortion,uPointer,uRoughness,uMetallic,uColor,uAccent] pos [0,0,0] rot [-0.12,-0.18,0]

## Programs (shaders in gl/shaders/)
- **p1:ShaderMaterial**: 1/frame, TRIANGLES up to 153600 verts, no-blend depth (gl/shaders/p1-ShaderMaterial.vert, gl/shaders/p1-ShaderMaterial.frag)
  - three.js: three:s0/mat:ShaderMaterial#5 on Mesh#4
  - fixed: uTime=0, uWind=1, uDistortion=0.72, uPointer=[0.5,0.5], uRoughness=0.68, uMetallic=0.12, uColor=[0.130136,0.0137021,0.0356013], uAccent=[0.658375,0.439657,0.144128]
  - attributes: position 3×FLOAT buf b1, uv 2×FLOAT buf b3

## One frame per canvas, in draw order (render target: draws)
- c3 canvas → screen: p1:ShaderMaterial TRIANGLES 153600 samples t4 [no-blend depth]
