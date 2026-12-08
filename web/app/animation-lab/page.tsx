"use client";

import { useRef } from "react";
import {
  CinematicHero,
  type CinematicHeroHandle,
} from "@/components/cinematic/CinematicHero";
import { FabricExperience } from "@/components/fabric/FabricExperience";
import { useLabStore, type RenderQuality } from "@/lib/stores/lab-store";
import "./animation-lab.css";

export default function AnimationLabPage() {
  const heroRef = useRef<CinematicHeroHandle>(null);
  const duration = useLabStore((state) => state.duration);
  const parallax = useLabStore((state) => state.parallax);
  const easing = useLabStore((state) => state.easing);
  const quality = useLabStore((state) => state.quality);
  const reducedMotion = useLabStore((state) => state.reducedMotion);
  const scrubbing = useLabStore((state) => state.scrubbing);
  const setDuration = useLabStore((state) => state.setDuration);
  const setParallax = useLabStore((state) => state.setParallax);
  const setEasing = useLabStore((state) => state.setEasing);
  const setQuality = useLabStore((state) => state.setQuality);
  const setReducedMotion = useLabStore((state) => state.setReducedMotion);
  const setScrubbing = useLabStore((state) => state.setScrubbing);

  const seek = (value: number) => {
    setScrubbing(value);
    heroRef.current?.seek(value);
  };

  return (
    <main className="animation-lab">
      <section className="lab-hero-shell" aria-label="Cinematic transition laboratory">
        <CinematicHero ref={heroRef} mode="lab" />

        <aside className="lab-controls" aria-label="Animation controls">
          <div className="lab-controls-head">
            <div>
              <span>Engineering lab</span>
              <strong>ZARI / 04</strong>
            </div>
            <span className="lab-live">Deterministic</span>
          </div>

          <div className="lab-actions" aria-label="Timeline transport">
            <button type="button" onClick={() => heroRef.current?.reverse()}>
              Reverse
            </button>
            <button type="button" onClick={() => heroRef.current?.play()}>
              Play
            </button>
            <button type="button" onClick={() => heroRef.current?.pause()}>
              Pause
            </button>
            <button type="button" onClick={() => heroRef.current?.previous()}>
              Previous
            </button>
            <button type="button" onClick={() => heroRef.current?.next()}>
              Next
            </button>
          </div>

          <label>
            <span>Timeline</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.001"
              value={scrubbing}
              onChange={(event) => seek(Number(event.target.value))}
              aria-label="Timeline scrubber"
            />
          </label>

          <label>
            <span>Duration · {duration} ms</span>
            <input
              type="range"
              min="300"
              max="1800"
              step="10"
              value={duration}
              onChange={(event) => setDuration(Number(event.target.value))}
            />
          </label>

          <label>
            <span>Parallax · {parallax.toFixed(2)}×</span>
            <input
              type="range"
              min="0"
              max="1.8"
              step="0.05"
              value={parallax}
              onChange={(event) => setParallax(Number(event.target.value))}
            />
          </label>

          <label>
            <span>Easing</span>
            <select value={easing} onChange={(event) => setEasing(event.target.value)}>
              <option value="cubic-bezier(0.22, 0.8, 0.3, 1)">Provisional opening</option>
              <option value="cubic-bezier(0.65, 0, 0.35, 1)">Measured prompt underline</option>
              <option value="easeOut">GSAP easeOut</option>
              <option value="none">Linear inspection</option>
            </select>
          </label>

          <fieldset>
            <legend>Rendering quality</legend>
            <div className="lab-quality">
              {(["low", "balanced", "high"] as RenderQuality[]).map((value) => (
                <button
                  key={value}
                  type="button"
                  className={quality === value ? "active" : ""}
                  onClick={() => setQuality(value)}
                >
                  {value}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="lab-toggle">
            <span>Reduced motion</span>
            <input
              type="checkbox"
              checked={reducedMotion}
              onChange={(event) => setReducedMotion(event.target.checked)}
            />
          </label>
        </aside>
      </section>

      <FabricExperience />
    </main>
  );
}
