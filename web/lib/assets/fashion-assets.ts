import type { ThemeId } from "@/lib/motion/motion-spec";

export type FashionAsset =
  | {
      kind: "procedural-vector";
      src: null;
      alt: string;
      provenance: "Original ZARI development artwork";
    }
  | {
      kind: "client-image";
      src: `/assets/${string}`;
      alt: string;
      provenance: "Client-provided" | "User-supplied concept asset; not verified ZARI inventory";
    };

export type CollectionAssets = {
  heroGarment: FashionAsset;
  fabricStudy: FashionAsset;
  textilePattern: "diamond-weave" | "fine-stripe" | "woven-grid" | "floral-jacquard";
};

export const ZARI_ASSETS: Record<ThemeId, CollectionAssets> = {
  burgundy: {
    heroGarment: {
      kind: "client-image",
      src: "/assets/stage5/01_garments/elegance_garment_4k.png",
      alt: "Supplied Elegance concept garment artwork",
      provenance: "User-supplied concept asset; not verified ZARI inventory",
    },
    fabricStudy: {
      kind: "procedural-vector",
      src: null,
      alt: "Original burgundy textile study with a woven gold border",
      provenance: "Original ZARI development artwork",
    },
    textilePattern: "diamond-weave",
  },
  sage: {
    heroGarment: {
      kind: "client-image",
      src: "/assets/stage5/01_garments/heritage_garment_4k.png",
      alt: "Supplied Heritage concept garment artwork",
      provenance: "User-supplied concept asset; not verified ZARI inventory",
    },
    fabricStudy: {
      kind: "procedural-vector",
      src: null,
      alt: "Original sage textile study with a pale woven border",
      provenance: "Original ZARI development artwork",
    },
    textilePattern: "fine-stripe",
  },
  ivory: {
    heroGarment: {
      kind: "client-image",
      src: "/assets/stage5/01_garments/grace_garment_4k.png",
      alt: "Supplied Grace concept garment artwork",
      provenance: "User-supplied concept asset; not verified ZARI inventory",
    },
    fabricStudy: {
      kind: "procedural-vector",
      src: null,
      alt: "Original ivory textile study with a muted-gold woven border",
      provenance: "Original ZARI development artwork",
    },
    textilePattern: "woven-grid",
  },
  peacock: {
    heroGarment: {
      kind: "client-image",
      src: "/assets/stage5/01_garments/timeless_garment_4k.png",
      alt: "Supplied Timeless concept garment artwork",
      provenance: "User-supplied concept asset; not verified ZARI inventory",
    },
    fabricStudy: {
      kind: "procedural-vector",
      src: null,
      alt: "Original peacock-green textile study with a gold woven border",
      provenance: "Original ZARI development artwork",
    },
    textilePattern: "floral-jacquard",
  },
};

export const EDITORIAL_STUDIES = [
  {
    id: "colour",
    title: "Colour, held in light",
    description: "A study in saturated tones and the way they soften across a fold.",
    asset: ZARI_ASSETS.burgundy.fabricStudy,
    palette: ["#64243c", "#a45b62", "#c5a46d"],
  },
  {
    id: "weave",
    title: "The detail of a weave",
    description: "A close look at structure, surface and quiet variation.",
    asset: ZARI_ASSETS.sage.fabricStudy,
    palette: ["#82967c", "#b8b99a", "#e7d9bb"],
  },
  {
    id: "drape",
    title: "Form in motion",
    description: "An original illustration exploring the shape of a falling drape.",
    asset: ZARI_ASSETS.peacock.heroGarment,
    palette: ["#174a48", "#31756a", "#c5a46d"],
  },
] as const;
