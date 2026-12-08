import Image from "next/image";
import { ZARI_ASSETS } from "@/lib/assets/fashion-assets";
import type { ZariTheme } from "@/lib/motion/motion-spec";

export function ProceduralGarment({ theme }: { theme: ZariTheme }) {
  const asset = ZARI_ASSETS[theme.id].heroGarment;
  const patternId = `weave-${theme.id}`;
  const gradientId = `drape-${theme.id}`;

  if (asset.src) {
    return (
      <Image
        src={asset.src}
        alt={asset.alt}
        fill
        sizes="(max-width: 700px) 72vw, 36vw"
        className="garment-image"
        priority
      />
    );
  }

  return (
    <svg
      aria-label={`${asset.alt}. Illustrative development artwork, not a product photograph.`}
      role="img"
      viewBox="0 0 460 660"
      className="garment-svg"
    >
      <title>{asset.alt}</title>
      <desc>Original procedural editorial illustration; not an actual ZARI product.</desc>
      <defs>
        <linearGradient id={gradientId} x1=".08" x2=".92" y1=".1" y2=".88">
          <stop offset="0" stopColor={theme.lining} />
          <stop offset=".24" stopColor={theme.garment} />
          <stop offset=".53" stopColor={theme.accent} stopOpacity=".78" />
          <stop offset=".72" stopColor={theme.garment} />
          <stop offset="1" stopColor={theme.lining} />
        </linearGradient>
        <linearGradient id={`fold-${theme.id}`} x1="0" x2="1" y1="0" y2=".2">
          <stop offset="0" stopColor="#fff" stopOpacity=".02" />
          <stop offset=".42" stopColor="#fff" stopOpacity=".34" />
          <stop offset=".61" stopColor="#fff" stopOpacity=".02" />
          <stop offset="1" stopColor="#160d10" stopOpacity=".28" />
        </linearGradient>
        <pattern id={patternId} width="34" height="34" patternUnits="userSpaceOnUse">
          <path
            d="M17 2 C20 10 26 15 32 17 C25 20 20 25 17 32 C14 24 8 20 2 17 C9 14 14 9 17 2Z"
            fill="none"
            stroke={theme.accent}
            strokeWidth="1.1"
            opacity=".72"
          />
          <circle cx="17" cy="17" r="1.7" fill={theme.accent} opacity=".82" />
        </pattern>
        <filter id={`ground-${theme.id}`} x="-35%" y="-50%" width="170%" height="200%">
          <feGaussianBlur stdDeviation="13" />
        </filter>
        <clipPath id={`cloth-${theme.id}`}>
          <path d="M151 92 C173 72 202 62 230 62 C258 62 287 72 309 92 L365 153 L322 207 C331 324 356 457 397 584 C311 622 149 622 63 584 C104 457 129 324 138 207 L95 153Z" />
        </clipPath>
      </defs>

      <ellipse
        cx="230"
        cy="610"
        rx="158"
        ry="19"
        fill="#140b0d"
        opacity=".42"
        filter={`url(#ground-${theme.id})`}
      />
      <path
        d="M151 92 C173 72 202 62 230 62 C258 62 287 72 309 92 L365 153 L322 207 C331 324 356 457 397 584 C311 622 149 622 63 584 C104 457 129 324 138 207 L95 153Z"
        fill={`url(#${gradientId})`}
        stroke={theme.accent}
        strokeWidth="2"
        strokeOpacity=".76"
      />
      <g clipPath={`url(#cloth-${theme.id})`}>
        <path
          d="M80 133 C144 175 194 176 233 131 C274 84 316 115 379 177 L397 584 C304 625 170 625 63 584Z"
          fill={`url(#${patternId})`}
          opacity=".6"
        />
        <path d="M109 171 C170 215 198 296 137 584" fill="none" stroke="#180d10" strokeOpacity=".3" strokeWidth="20" />
        <path d="M165 183 C211 277 193 407 178 603" fill="none" stroke={`url(#fold-${theme.id})`} strokeWidth="28" />
        <path d="M230 138 C247 268 226 426 231 608" fill="none" stroke="#fff" strokeOpacity=".2" strokeWidth="2" />
        <path d="M284 171 C247 276 275 435 309 603" fill="none" stroke={`url(#fold-${theme.id})`} strokeWidth="30" />
        <path d="M339 180 C299 279 339 439 374 575" fill="none" stroke="#170d10" strokeOpacity=".2" strokeWidth="14" />
      </g>
      <path
        d="M151 92 C170 125 193 144 230 158 C267 144 290 125 309 92 L351 149 C319 199 284 232 230 255 C176 232 141 199 109 149Z"
        fill={theme.lining}
        fillOpacity=".76"
        stroke={theme.accent}
        strokeOpacity=".66"
        strokeWidth="1.5"
      />
      <path d="M155 96 C168 145 188 183 230 218 C272 183 292 145 305 96" fill="none" stroke={theme.accent} strokeWidth="2" strokeOpacity=".85" />
      <path d="M230 157 C213 208 212 261 230 312 C248 261 247 208 230 157Z" fill={theme.accent} opacity=".85" />
      <path d="M70 574 C158 600 302 600 390 574" fill="none" stroke={theme.accent} strokeWidth="3" strokeOpacity=".9" />
      <path d="M78 582 C164 608 296 608 382 582" fill="none" stroke="#fff" strokeWidth="1" strokeOpacity=".38" />
      <path d="M231 260 C226 369 229 487 230 577" fill="none" stroke={theme.accent} strokeWidth="1.3" strokeOpacity=".65" />
      {[290, 330, 370, 410].map((y) => (
        <circle key={y} cx="231" cy={y} r="3" fill={theme.accent} opacity=".9" />
      ))}
    </svg>
  );
}
