"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useLabStore } from "@/lib/stores/lab-store";
import "./fabric-experience.css";

const FabricCanvas = dynamic(
  () => import("./FabricCanvas").then((module) => module.FabricCanvas),
  { ssr: false, loading: () => <div className="fabric-loading">Preparing fabric surface</div> },
);

export function FabricExperience({ variant = "lab" }: { variant?: "lab" | "editorial" }) {
  const quality = useLabStore((state) => state.quality);
  const [supported] = useState(() => {
    if (typeof document === "undefined") return true;
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  });
  const [visible, setVisible] = useState(true);
  const [wind, setWind] = useState(1);
  const [distortion, setDistortion] = useState(0.72);
  const [roughness, setRoughness] = useState(0.68);
  const [metallic, setMetallic] = useState(0.12);
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.08 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`fabric-experience${variant === "editorial" ? " fabric-experience-editorial" : ""}`}
      ref={containerRef}
      aria-labelledby="fabric-title"
    >
      <div className="fabric-preview">
        {supported ? (
          <FabricCanvas
            quality={quality}
            wind={wind}
            distortion={distortion}
            roughness={roughness}
            metallic={metallic}
            visible={visible}
          />
        ) : (
          <div className="fabric-static-fallback" role="img" aria-label="Static burgundy fabric pattern">
            <div className="fallback-fold fallback-fold-one" />
            <div className="fallback-fold fallback-fold-two" />
          </div>
        )}
      </div>

      <div className="fabric-controls">
        <p className="fabric-kicker">Procedural surface 01</p>
        <h2 id="fabric-title">Fabric in motion</h2>
        <p>
          GPU deformations respond to wind and pointer movement. This is a shader
          study, not a physically accurate cloth simulation.
        </p>
        <label>
          <span>Wind</span>
          <input type="range" min="0" max="2" step="0.05" value={wind} onChange={(event) => setWind(Number(event.target.value))} />
        </label>
        <label>
          <span>Distortion</span>
          <input type="range" min="0" max="1.4" step="0.05" value={distortion} onChange={(event) => setDistortion(Number(event.target.value))} />
        </label>
        <label>
          <span>Roughness</span>
          <input type="range" min="0" max="1" step="0.02" value={roughness} onChange={(event) => setRoughness(Number(event.target.value))} />
        </label>
        <label>
          <span>Metallic</span>
          <input type="range" min="0" max="1" step="0.02" value={metallic} onChange={(event) => setMetallic(Number(event.target.value))} />
        </label>
      </div>
    </section>
  );
}
