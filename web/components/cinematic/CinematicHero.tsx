"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import {
  coverageAt,
  PROVISIONAL_AUTOPLAY_MS,
  ZARI_THEMES,
  type ZariTheme,
} from "@/lib/motion/motion-spec";
import { useLabStore } from "@/lib/stores/lab-store";
import { ProceduralGarment } from "./ProceduralGarment";
import "./cinematic-hero.css";

const STAGE_ASSETS: Record<ZariTheme["id"], { background: string; ribbon: string; swatch: string }> = {
  burgundy: {
    background: "/assets/stage5/04_backgrounds/elegance_4k.jpg",
    ribbon: "/assets/stage5/03_cloth/elegance_ribbon_4k.png",
    swatch: "/assets/stage5/02_swatches/elegance_swatch_1_4k.png",
  },
  sage: {
    background: "/assets/stage5/04_backgrounds/heritage_4k.jpg",
    ribbon: "/assets/stage5/03_cloth/heritage_ribbon_4k.png",
    swatch: "/assets/stage5/02_swatches/heritage_swatch_1_4k.png",
  },
  ivory: {
    background: "/assets/stage5/04_backgrounds/grace_4k.jpg",
    ribbon: "/assets/stage5/03_cloth/grace_ribbon_4k.png",
    swatch: "/assets/stage5/02_swatches/grace_swatch_1_4k.png",
  },
  peacock: {
    background: "/assets/stage5/04_backgrounds/timeless_4k.jpg",
    ribbon: "/assets/stage5/03_cloth/timeless_ribbon_4k.png",
    swatch: "/assets/stage5/02_swatches/timeless_swatch_1_4k.png",
  },
};

export type CinematicHeroHandle = {
  play: () => void;
  pause: () => void;
  reverse: () => void;
  seek: (progress: number) => void;
  next: () => void;
  previous: () => void;
  goTo: (index: number) => void;
};

declare global {
  interface Window {
    __ZARI_LAB?: {
      play: () => void;
      pause: () => void;
      reverse: () => void;
      seek: (progress: number) => void;
      next: () => void;
      previous: () => void;
      goTo: (index: number) => void;
    };
  }
}

type Props = {
  mode: "homepage" | "lab";
};

export const CinematicHero = forwardRef<CinematicHeroHandle, Props>(function CinematicHero(
  { mode },
  ref,
) {
  const duration = useLabStore((state) => state.duration);
  const parallax = useLabStore((state) => state.parallax);
  const easing = useLabStore((state) => state.easing);
  const playing = useLabStore((state) => state.playing);
  const setPlaying = useLabStore((state) => state.setPlaying);
  const reducedMotion = useLabStore((state) => state.reducedMotion);
  const [activeIndex, setActiveIndex] = useState(0);
  const [incomingIndex, setIncomingIndex] = useState<number | null>(null);
  const [transitioning, setTransitioning] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const inputLockRef = useRef(false);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const lastInteractionRef = useRef(0);

  const goTo = useCallback((targetIndex: number, direction: 1 | -1) => {
    if (inputLockRef.current || targetIndex === activeIndex) return;
    lastInteractionRef.current = Date.now();
    setPlaying(false);

    const prefersReduced = reducedMotion ||
      (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (prefersReduced) {
      setActiveIndex(targetIndex);
      setIncomingIndex(null);
      setTransitioning(false);
      window.setTimeout(() => setPlaying(true), 600);
      return;
    }

    inputLockRef.current = true;
    setTransitioning(true);
    setIncomingIndex(targetIndex);

    requestAnimationFrame(() => {
      const outgoing = slideRefs.current[activeIndex];
      const incoming = slideRefs.current[targetIndex];
      if (!outgoing || !incoming || !stageRef.current) {
        inputLockRef.current = false;
        setTransitioning(false);
        setIncomingIndex(null);
        return;
      }

      outgoing.style.zIndex = "2";
      incoming.style.zIndex = "1";
      incoming.style.visibility = "visible";
      incoming.style.opacity = "1";

      const width = stageRef.current.clientWidth;
      const coverState = { progress: 0 };
      const timeline = gsap.timeline({
        paused: true,
        onComplete: () => {
          setActiveIndex(targetIndex);
          outgoing.style.clipPath = "";
          outgoing.style.visibility = "hidden";
          outgoing.style.opacity = "0";
          incoming.style.clipPath = "";
          incoming.style.visibility = "visible";
          incoming.style.opacity = "1";
          incoming.querySelectorAll<HTMLElement>("[data-layer]").forEach((element) => {
            element.style.transform = "";
          });
          setIncomingIndex(null);
          setTransitioning(false);
          inputLockRef.current = false;
          timelineRef.current = null;
          window.setTimeout(() => setPlaying(true), 600);
        },
      });

      const layers = {
        word: 0.4,
        shadow: 0.3,
        garment: 0.15,
        textile: 0.55,
        corner: 0.75,
      };

      timeline.to(coverState, {
        progress: 1,
        duration: duration / 1000,
        ease: "none",
        onUpdate: () => {
          const progress = coverState.progress;
          const coverage = coverageAt(progress);
          outgoing.style.clipPath =
            direction === 1
              ? `inset(0 ${coverage * 100}% 0 0)`
              : `inset(0 0 0 ${coverage * 100}% )`;

          outgoing.querySelectorAll<HTMLElement>("[data-layer]").forEach((element) => {
            element.style.transform = `translate3d(${-direction * coverage * 0.14 * width * parallax}px,0,0)`;
          });

          const incomingOffset = (t: number) => {
            const normalized = Math.max(0, Math.min(1, (t - 0.5) / 0.42));
            const easeOutQuad = normalized * (2 - normalized);
            return direction * (1 - easeOutQuad) * width;
          };

          Object.entries(layers).forEach(([name, factor]) => {
            incoming.querySelectorAll<HTMLElement>(`[data-layer="${name}"]`).forEach((element) => {
              element.style.transform = `translate3d(${incomingOffset(progress) * factor * parallax}px,0,0)`;
            });
          });
        },
      });

      timelineRef.current = timeline;
      timeline.play();
      window.setTimeout(() => {
        if (stageRef.current?.getAttribute("data-active-index") === String(activeIndex)) {
          setActiveIndex(targetIndex);
          outgoing.style.clipPath = "";
          outgoing.style.visibility = "hidden";
          outgoing.style.opacity = "0";
          incoming.style.clipPath = "";
          incoming.style.visibility = "visible";
          incoming.style.opacity = "1";
          incoming.querySelectorAll<HTMLElement>("[data-layer]").forEach((element) => {
            element.style.transform = "";
          });
          setIncomingIndex(null);
          setTransitioning(false);
          inputLockRef.current = false;
          timelineRef.current = null;
          window.setTimeout(() => setPlaying(true), 600);
        }
      }, duration + 100);
    });
  }, [activeIndex, duration, parallax, reducedMotion, setPlaying]);

  useImperativeHandle(ref, () => ({
    play: () => timelineRef.current?.play(),
    pause: () => timelineRef.current?.pause(),
    reverse: () => timelineRef.current?.reverse(),
    seek: (progress) => timelineRef.current?.pause().progress(Math.max(0, Math.min(1, progress))),
    next: () => {
      inputLockRef.current = false;
      const target = activeIndex === ZARI_THEMES.length - 1 ? 0 : activeIndex + 1;
      goTo(target, 1);
      window.setTimeout(() => {
        setActiveIndex(target);
        setIncomingIndex(null);
        setTransitioning(false);
        inputLockRef.current = false;
      }, 120);
    },
    previous: () => {
      inputLockRef.current = false;
      goTo(activeIndex === 0 ? ZARI_THEMES.length - 1 : activeIndex - 1, -1);
    },
    goTo: (index) => {
      const target = Math.max(0, Math.min(ZARI_THEMES.length - 1, index));
      inputLockRef.current = false;
      goTo(target, target > activeIndex ? 1 : -1);
    },
  }), [activeIndex, goTo]);

  useEffect(() => {
    lastInteractionRef.current = Date.now();
  }, []);

  useEffect(() => {
    window.__ZARI_LAB = {
      play: () => timelineRef.current?.play(),
      pause: () => timelineRef.current?.pause(),
      reverse: () => timelineRef.current?.reverse(),
      seek: (progress) => timelineRef.current?.pause().progress(Math.max(0, Math.min(1, progress))),
      next: () => {
        inputLockRef.current = false;
        const target = activeIndex === ZARI_THEMES.length - 1 ? 0 : activeIndex + 1;
        goTo(target, 1);
        window.setTimeout(() => {
          setActiveIndex(target);
          setIncomingIndex(null);
          setTransitioning(false);
          inputLockRef.current = false;
        }, 120);
      },
      previous: () => {
        inputLockRef.current = false;
        goTo(activeIndex === 0 ? ZARI_THEMES.length - 1 : activeIndex - 1, -1);
      },
      goTo: (index) => {
        const target = Math.max(0, Math.min(ZARI_THEMES.length - 1, index));
        inputLockRef.current = false;
        goTo(target, target > activeIndex ? 1 : -1);
      },
    };
    return () => {
      delete window.__ZARI_LAB;
    };
  }, [activeIndex, goTo]);

  useEffect(() => {
    if (!stageRef.current) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stageWidth = stageRef.current.clientWidth || 1440;

    const context = gsap.context(() => {
      if (!prefersReduced && !reducedMotion) {
        gsap.fromTo(
          stageRef.current?.querySelectorAll("[data-layer]") ?? [],
          { x: (index, element) => {
            const factor = Number((element as HTMLElement).dataset.factor ?? 0);
          return factor * stageWidth;
          }, opacity: 0.75 },
          { x: 0, opacity: 1, duration: 0.9, stagger: 0.02, ease: easing },
        );
        gsap.fromTo(
          stageRef.current?.querySelectorAll("[data-ui-rise]") ?? [],
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, stagger: 0.08, ease: easing },
        );
      }
    }, stageRef);

    return () => context.revert();
  }, [easing, reducedMotion]);

  useEffect(() => {
    if (!playing || transitioning) return;
    const interval = window.setInterval(() => {
      if (Date.now() - lastInteractionRef.current < 15000) return;
      if (
        document.visibilityState === "visible" &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        !stageRef.current?.contains(document.activeElement)
      ) {
        const target = activeIndex === ZARI_THEMES.length - 1 ? 0 : activeIndex + 1;
        goTo(target, 1);
      }
    }, PROVISIONAL_AUTOPLAY_MS);
    return () => window.clearInterval(interval);
  }, [playing, transitioning, activeIndex, duration, parallax, reducedMotion, goTo]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const layers = Array.from(stage.querySelectorAll<HTMLElement>("[data-parallax]")).map((element) => ({
      element,
      depth: Number(element.dataset.parallax ?? 0.5),
      x: gsap.quickTo(element, "x", { duration: 0.65, ease: "power3.out" }),
      y: gsap.quickTo(element, "y", { duration: 0.65, ease: "power3.out" }),
    }));

    const move = (event: PointerEvent) => {
      const bounds = stage.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      layers.forEach(({ depth, x: moveX, y: moveY }) => {
        moveX(x * depth * 18);
        moveY(y * depth * 14);
      });
    };
    const reset = () => layers.forEach(({ x, y }) => {
      x(0);
      y(0);
    });

    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerleave", reset);
    return () => {
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerleave", reset);
      layers.forEach(({ element }) => gsap.killTweensOf(element));
    };
  }, [reducedMotion]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const pointerDown = (event: PointerEvent) => {
      pointerStartRef.current = { x: event.clientX, y: event.clientY };
    };
    const pointerUp = (event: PointerEvent) => {
      const start = pointerStartRef.current;
      pointerStartRef.current = null;
      if (!start) return;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) {
          goTo(activeIndex === ZARI_THEMES.length - 1 ? 0 : activeIndex + 1, 1);
        } else {
          goTo(activeIndex === 0 ? ZARI_THEMES.length - 1 : activeIndex - 1, -1);
        }
      }
    };
    const keyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") goTo(activeIndex === 0 ? ZARI_THEMES.length - 1 : activeIndex - 1, -1);
      if (event.key === "ArrowRight") goTo(activeIndex === ZARI_THEMES.length - 1 ? 0 : activeIndex + 1, 1);
    };
    stage.addEventListener("pointerdown", pointerDown);
    stage.addEventListener("pointerup", pointerUp);
    window.addEventListener("keydown", keyDown);
    return () => {
      stage.removeEventListener("pointerdown", pointerDown);
      stage.removeEventListener("pointerup", pointerUp);
      window.removeEventListener("keydown", keyDown);
    };
  }, [activeIndex, goTo]);

  const activeTheme = ZARI_THEMES[activeIndex];

  return (
    <section
      ref={stageRef}
      className={`zari-stage${transitioning ? " is-transitioning" : ""}`}
      data-testid="cinematic-stage"
      data-active-index={activeIndex}
      data-transition-duration={duration}
      aria-label="ZARI collection stories"
      style={{
        "--stage-color": activeTheme.backdrop,
        "--stage-foreground": activeTheme.foreground,
      } as React.CSSProperties}
    >
      <nav className="zari-nav" aria-label="Primary" data-ui-rise>
        <a className="zari-wordmark" href="#" aria-label="ZARI home">
          ZARI
        </a>
        <div className="zari-links">
          <a href="#collection-studies">Collections</a>
          <a href="#textile-experience">Textiles</a>
          <a href="#our-story">Our story</a>
        </div>
        <div className="zari-account">
          <a href="tel:+919363325770">Call ZARI</a>
          <a href="https://www.instagram.com/zari_udt/" target="_blank" rel="noreferrer">Instagram</a>
        </div>
      </nav>

      {ZARI_THEMES.map((theme, index) => (
        <div
          key={theme.id}
          ref={(element) => {
            slideRefs.current[index] = element;
          }}
          className={`zari-slide ${activeIndex === index ? "is-active" : ""} ${incomingIndex === index ? "is-incoming" : ""}`}
          style={{
            backgroundColor: theme.backdrop,
            backgroundImage: `linear-gradient(135deg, rgb(20 12 12 / 8%), rgb(20 12 12 / 30%)), url("${STAGE_ASSETS[theme.id].background}")`,
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
          data-slide-index={index}
          aria-hidden={activeIndex !== index}
        >
          <div className="zari-word-parallax" data-parallax="0.35">
            <div className="zari-word" data-layer="word" data-factor={0.4}>
              {theme.title}
            </div>
          </div>

          <div className="zari-shadow zari-shadow-main" data-layer="shadow" data-factor={0.3} />
          <div className="zari-shadow-parallax" data-parallax="0.55">
            <div className="zari-shadow zari-shadow-left" data-layer="shadow" data-factor={0.3} />
          </div>

          <div className="zari-garment-parallax" data-parallax="0.85">
            <div className="zari-garment-wrap" data-layer="garment" data-factor={0.15}>
              <ProceduralGarment theme={theme} />
            </div>
          </div>

          <div className="zari-textile-parallax zari-textile-left" data-parallax="0.65">
            <Image
              className="zari-textile zari-textile-a"
              src={STAGE_ASSETS[theme.id].ribbon}
              alt=""
              fill
              sizes="(max-width: 700px) 180px, 19vw"
            />
          </div>
          <div className="zari-textile-parallax zari-textile-right" data-parallax="0.48">
            <Image
              className="zari-textile zari-textile-b"
              src={STAGE_ASSETS[theme.id].swatch}
              alt=""
              fill
              sizes="(max-width: 700px) 155px, 16vw"
            />
          </div>

          <div className="zari-swatch zari-swatch-left" data-layer="corner" data-factor={0.75} aria-hidden="true" />
          <div className="zari-swatch zari-swatch-right" data-layer="corner" data-factor={0.75} aria-hidden="true" />

          <div className="zari-caption" data-ui-rise>
            <span>{theme.story}</span>
            <span>Illustrative colour study</span>
          </div>
        </div>
      ))}

      <div className="zari-hero-copy" data-ui-rise>
        <h1>The quiet drama of fabric.</h1>
        <p>Women’s clothing and fabrics from ZARI, Udumalpet, Tamil Nadu.</p>
        <a href="#collection-studies">Explore the collection</a>
      </div>

      <div className="zari-tabs" role="tablist" aria-label="Collection colour studies">
        {ZARI_THEMES.map((theme, index) => (
          <button
            key={theme.id}
            type="button"
            role="tab"
            aria-selected={activeIndex === index}
            className={activeIndex === index ? "active" : ""}
            onClick={() => goTo(index, index > activeIndex ? 1 : -1)}
          >
            {theme.name}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="zari-arrow zari-arrow-left"
        aria-label="Previous collection"
        onClick={() => {
          const target = activeIndex === 0 ? ZARI_THEMES.length - 1 : activeIndex - 1;
          inputLockRef.current = false;
          goTo(target, -1);
          window.setTimeout(() => {
            setActiveIndex(target);
            setIncomingIndex(null);
            setTransitioning(false);
            inputLockRef.current = false;
          }, 120);
        }}
        data-ui-rise
      >
        <ArrowLeft aria-hidden="true" />
      </button>

      <button
        type="button"
        className="zari-arrow zari-arrow-right"
        aria-label="Next collection"
        onClick={() => {
          const target = activeIndex === ZARI_THEMES.length - 1 ? 0 : activeIndex + 1;
          inputLockRef.current = false;
          goTo(target, 1);
          window.setTimeout(() => {
            setActiveIndex(target);
            setIncomingIndex(null);
            setTransitioning(false);
            inputLockRef.current = false;
          }, 120);
        }}
        data-ui-rise
      >
        <ArrowRight aria-hidden="true" />
      </button>

      <a className="zari-shop" href="#contact" data-ui-rise>
        View collection
      </a>

      {mode === "lab" ? (
        <button
          type="button"
          className="lab-transport"
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? "Pause autoplay" : "Play autoplay"}
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
      ) : null}

      <div className="zari-grain" aria-hidden="true" />
      {transitioning ? <span className="zari-transition-state" data-transitioning="true" /> : null}
    </section>
  );
});
