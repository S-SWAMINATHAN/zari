import { create } from "zustand";

export type RenderQuality = "low" | "balanced" | "high";

type LabState = {
  duration: number;
  parallax: number;
  easing: string;
  quality: RenderQuality;
  reducedMotion: boolean;
  playing: boolean;
  scrubbing: number;
  setDuration: (value: number) => void;
  setParallax: (value: number) => void;
  setEasing: (value: string) => void;
  setQuality: (value: RenderQuality) => void;
  setReducedMotion: (value: boolean) => void;
  setPlaying: (value: boolean) => void;
  setScrubbing: (value: number) => void;
};

export const useLabStore = create<LabState>((set) => ({
  duration: 970,
  parallax: 1,
  easing: "cubic-bezier(0.22, 0.8, 0.3, 1)",
  quality: "balanced",
  reducedMotion: false,
  playing: true,
  scrubbing: 0,
  setDuration: (duration) => set({ duration }),
  setParallax: (parallax) => set({ parallax }),
  setEasing: (easing) => set({ easing }),
  setQuality: (quality) => set({ quality }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setPlaying: (playing) => set({ playing }),
  setScrubbing: (scrubbing) => set({ scrubbing }),
}));
