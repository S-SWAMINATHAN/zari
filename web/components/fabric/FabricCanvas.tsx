"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { RenderQuality } from "@/lib/stores/lab-store";

const vertexShader = `
  uniform float uTime;
  uniform float uWind;
  uniform float uDistortion;
  uniform float uDensity;
  uniform vec2 uPointer;
  varying vec2 vUv;
  varying float vWave;
  varying vec3 vWorldPosition;
  varying vec3 vWorldNormal;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float harmonicA = sin(pos.x * (1.8 + uDensity * 0.9) + uTime * 1.15);
    float harmonicB = cos(pos.y * (2.2 + uDensity * 0.8) - uTime * 0.72);
    float ripple = harmonicA * harmonicB;
    float wind = sin(pos.y * (2.1 + uDensity) + uTime * uWind) * 0.22 * uDistortion;
    float pointerWave = exp(-2.4 * length(uv - uPointer)) * uDistortion * 0.42;
    pos.z += ripple * 0.24 * uDistortion + wind + pointerWave;

    float dx = cos(pos.x * (1.8 + uDensity * 0.9) + uTime * 1.15) * 0.24 * uDistortion;
    float dy = sin(pos.y * (2.1 + uDensity) + uTime * uWind) * 0.22 * uDistortion;
    vWave = pos.z;
    vec4 world = modelMatrix * vec4(pos, 1.0);
    vWorldPosition = world.xyz;
    vWorldNormal = normalize(normalMatrix * vec3(-dx, -dy, 1.0));
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const fragmentShader = `
  uniform float uRoughness;
  uniform float uMetallic;
  uniform float uDensity;
  uniform vec3 uColor;
  uniform vec3 uAccent;
  varying vec2 vUv;
  varying float vWave;
  varying vec3 vWorldPosition;
  varying vec3 vWorldNormal;

  void main() {
    vec3 normal = normalize(vWorldNormal);
    vec3 lightDirection = normalize(vec3(-0.35, 0.65, 0.72));
    float diffuse = max(dot(normal, lightDirection), 0.0);
    float viewRim = pow(1.0 - max(dot(normalize(cameraPosition - vWorldPosition), normal), 0.0), 3.0);
    float fineWarp = sin(vUv.x * (92.0 + uDensity * 26.0) + vWave * 2.0);
    float fineWeft = sin(vUv.y * (118.0 + uDensity * 30.0) - vWave * 1.2);
    float sheenBand = smoothstep(0.48, 0.76, fineWarp * 0.5 + 0.5);
    float weave = smoothstep(0.42, 0.58, (fineWarp + fineWeft) * 0.25 + 0.5);
    vec3 base = mix(uColor, uAccent, sheenBand * 0.42);
    base *= 0.52 + diffuse * (1.0 - uRoughness * 0.34);
    base += uMetallic * sheenBand * vec3(0.38, 0.31, 0.18);
    base *= 0.82 + weave * 0.18;
    base += viewRim * vec3(0.12, 0.09, 0.04);
    gl_FragColor = vec4(base, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

type FabricMeshProps = {
  wind: number;
  distortion: number;
  roughness: number;
  metallic: number;
  density: number;
  visible: boolean;
};

function FabricMesh({ wind, distortion, roughness, metallic, density, visible }: FabricMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uWind: { value: wind },
      uDistortion: { value: distortion },
      uDensity: { value: density },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uRoughness: { value: roughness },
      uMetallic: { value: metallic },
      uColor: { value: new THREE.Color("#651f35") },
      uAccent: { value: new THREE.Color("#d4b16a") },
    }),
    [wind, distortion, roughness, metallic, density],
  );

  useFrame((state, delta) => {
    if (!visible) return;
    const material = meshRef.current?.material as THREE.ShaderMaterial | undefined;
    if (material) {
      material.uniforms.uTime.value += delta;
    }
    if (meshRef.current) {
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.16) * 0.025;
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={[0, 0, 0]}
      rotation={[-0.12, -0.18, 0]}
      onPointerMove={(event) => {
        uniforms.uPointer.value.set(
          THREE.MathUtils.clamp(event.uv?.x ?? 0.5, 0, 1),
          THREE.MathUtils.clamp(event.uv?.y ?? 0.5, 0, 1),
        );
      }}
    >
      <planeGeometry args={[5.1, 6.6, density >= 1.25 ? 180 : 120, density >= 1.25 ? 180 : 120]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function Scene({
  wind,
  distortion,
  roughness,
  metallic,
  density,
  visible,
}: {
  wind: number;
  distortion: number;
  roughness: number;
  metallic: number;
  density: number;
  visible: boolean;
}) {
  return (
    <>
      <color attach="background" args={["#15100f"]} />
      <ambientLight intensity={0.42} />
      <directionalLight position={[-3, 5, 4]} intensity={1.8} color="#f4ddb0" />
      <FabricMesh
        wind={wind}
        distortion={distortion}
        roughness={roughness}
        metallic={metallic}
        density={density}
        visible={visible}
      />
    </>
  );
}

export function FabricCanvas(props: {
  quality: RenderQuality;
  wind: number;
  distortion: number;
  roughness: number;
  metallic: number;
  visible: boolean;
}) {
  const dpr: [number, number] =
    props.quality === "high" ? [1, 1.75] : props.quality === "balanced" ? [1, 1.35] : [1, 1];
  const density = props.quality === "high" ? 1.4 : props.quality === "balanced" ? 1 : 0.65;

  return (
    <Canvas
      dpr={dpr}
      gl={{ antialias: props.quality !== "low", alpha: false, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 7], fov: 38 }}
      fallback={<div className="fabric-webgl-fallback">Fabric preview unavailable</div>}
    >
      <Scene
        wind={props.wind}
        distortion={props.distortion}
        roughness={props.roughness}
        metallic={props.metallic}
        density={density}
        visible={props.visible}
      />
    </Canvas>
  );
}
