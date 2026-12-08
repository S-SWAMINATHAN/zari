export type ThemeId = "burgundy" | "sage" | "ivory" | "peacock";

export type ZariTheme = {
  id: ThemeId;
  name: string;
  story: string;
  title: string;
  backdrop: string;
  foreground: string;
  accent: string;
  garment: string;
  lining: string;
};

export const ZARI_THEMES: ZariTheme[] = [
  {
    id: "burgundy",
    name: "Festive",
    story: "Royal Burgundy",
    title: "Burgundy",
    backdrop: "#651f35",
    foreground: "#fffaf2",
    accent: "#d4b16a",
    garment: "#741f3c",
    lining: "#2e101a",
  },
  {
    id: "sage",
    name: "Fabric Stories",
    story: "Sage Green",
    title: "Sage green",
    backdrop: "#6b7b63",
    foreground: "#fffaf2",
    accent: "#d9c7a1",
    garment: "#9aa58d",
    lining: "#52604f",
  },
  {
    id: "ivory",
    name: "Timeless",
    story: "Ivory Gold",
    title: "Ivory",
    backdrop: "#c8b78e",
    foreground: "#28231d",
    accent: "#8f6c32",
    garment: "#ece1c8",
    lining: "#ad9a70",
  },
  {
    id: "peacock",
    name: "Modern",
    story: "Peacock Green",
    title: "Peacock",
    backdrop: "#176157",
    foreground: "#fffaf2",
    accent: "#e1b95f",
    garment: "#1d7769",
    lining: "#0b3d39",
  },
];

export const COVERAGE_POINTS = [
  [0, 0],
  [0.031, 0.006],
  [0.134, 0.012],
  [0.206, 0.023],
  [0.278, 0.047],
  [0.34, 0.07],
  [0.412, 0.105],
  [0.485, 0.158],
  [0.546, 0.246],
  [0.583, 0.55],
  [0.62, 0.825],
  [0.69, 0.9],
  [0.79, 0.94],
  [0.85, 0.956],
  [0.93, 0.975],
  [1, 1],
] as const;

export function smoothstep(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

export function coverageAt(progress: number) {
  const p = Math.max(0, Math.min(1, progress));
  for (let index = 1; index < COVERAGE_POINTS.length; index += 1) {
    const [x0, y0] = COVERAGE_POINTS[index - 1];
    const [x1, y1] = COVERAGE_POINTS[index];
    if (p <= x1) {
      const segment = smoothstep((p - x0) / (x1 - x0));
      return y0 + (y1 - y0) * segment;
    }
  }
  return 1;
}

export const PROVISIONAL_TRANSITION_MS = 970;
export const PROVISIONAL_AUTOPLAY_MS = 2600;
