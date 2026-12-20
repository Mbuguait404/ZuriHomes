import { cn } from "@/lib/utils";

/**
 * Art-directed PLACEHOLDER imagery.
 *
 * These are abstract architectural drawings: deliberately NOT photographs
 * or renders, so nothing can be mistaken for real project work. Each frame
 * is labelled. Swap for real photography via <ArchImage> once the client
 * supplies licensed images or genuine renders.
 */
export type PlaceholderVariant = "villa" | "courtyard" | "tower" | "plan" | "interior" | "machine";
export type PlaceholderTone = "dusk" | "stone" | "clay" | "ivory";

const tones: Record<
  PlaceholderTone,
  { sky: string; far: string; mass: string; light: string; glass: string; accent: string; line: string; label: string }
> = {
  dusk: { sky: "#2d3431", far: "#38413d", mass: "#171b19", light: "#9a9e96", glass: "#4a5753", accent: "#c08a69", line: "#b9b6ac", label: "#d9d5ca" },
  stone: { sky: "#cfcbc0", far: "#bdb9ad", mass: "#222725", light: "#f5f2eb", glass: "#6f7a76", accent: "#a66e50", line: "#222725", label: "#222725" },
  clay: { sky: "#a66e50", far: "#8f5b40", mass: "#222725", light: "#f0e6da", glass: "#4a3a31", accent: "#f5f2eb", line: "#f5f2eb", label: "#f5f2eb" },
  ivory: { sky: "#ece7dc", far: "#ddd7c9", mass: "#2d3431", light: "#ffffff", glass: "#8a9490", accent: "#a66e50", line: "#222725", label: "#222725" },
};

type Props = {
  variant?: PlaceholderVariant;
  tone?: PlaceholderTone;
  alt: string;
  className?: string;
  label?: string | false;
  /** Vertical anchor of the drawing when the frame is cropped. */
  anchor?: "top" | "center" | "bottom";
  /** Override label placement, e.g. to keep it clear of overlapping copy. */
  labelClassName?: string;
};

export function PlaceholderFrame({
  variant = "villa",
  tone = "dusk",
  alt,
  className,
  label = "Placeholder · replace with client render",
  anchor = "bottom",
  labelClassName,
}: Props) {
  const t = tones[tone];
  const par = anchor === "top" ? "xMidYMin slice" : anchor === "center" ? "xMidYMid slice" : "xMidYMax slice";

  return (
    <div className={cn("relative h-full w-full overflow-hidden", className)} style={{ background: t.sky }}>
      <svg
        viewBox="0 0 1000 1000"
        preserveAspectRatio={par}
        role="img"
        aria-label={alt}
        className="absolute inset-0 h-full w-full"
      >
        <rect width="1000" height="1000" fill={t.sky} />
        {variant === "villa" && <Villa t={t} />}
        {variant === "courtyard" && <Courtyard t={t} />}
        {variant === "tower" && <Tower t={t} />}
        {variant === "plan" && <Plan t={t} />}
        {variant === "interior" && <Interior t={t} />}
        {variant === "machine" && <Machine t={t} />}
      </svg>
      {label && (
        <span
          className={cn("label absolute bottom-3 left-3 max-w-[85%] text-[0.58rem] opacity-70", labelClassName)}
          style={{ color: t.label }}
        >
          {label}
        </span>
      )}
    </div>
  );
}

type T = (typeof tones)[PlaceholderTone];

function Trees({ t, x, y, s = 1 }: { t: T; x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={t.far}>
      <rect x="-3" y="-10" width="6" height="40" fill={t.mass} opacity=".7" />
      <circle cx="0" cy="-48" r="44" />
      <circle cx="-30" cy="-22" r="30" />
      <circle cx="30" cy="-20" r="32" />
    </g>
  );
}

function Villa({ t }: { t: T }) {
  return (
    <g>
      <circle cx="790" cy="230" r="78" fill={t.accent} opacity=".9" />
      <rect y="742" width="1000" height="258" fill={t.far} />
      <rect y="702" width="1000" height="40" fill={t.far} opacity=".55" />
      <Trees t={t} x={920} y={742} s={1.5} />
      <Trees t={t} x={60} y={742} s={1.1} />
      {/* lower volume */}
      <rect x="110" y="520" width="520" height="222" fill={t.mass} />
      <rect x="150" y="562" width="310" height="180" fill={t.glass} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={150 + i * 103} y="562" width="3" height="180" fill={t.mass} />
      ))}
      {/* upper cantilever */}
      <rect x="290" y="440" width="520" height="120" fill={t.mass} />
      {Array.from({ length: 15 }).map((_, i) => (
        <rect key={i} x={304 + i * 34} y="440" width="6" height="120" fill={t.accent} opacity=".9" />
      ))}
      <rect x="240" y="398" width="660" height="42" fill={t.light} />
      <rect x="806" y="560" width="8" height="182" fill={t.light} />
      <rect x="880" y="440" width="4" height="302" fill={t.light} opacity=".0" />
      {/* ground + datum */}
      <rect x="90" y="742" width="580" height="8" fill={t.light} opacity=".5" />
      <line x1="0" y1="742" x2="1000" y2="742" stroke={t.line} strokeOpacity=".35" strokeWidth="1" />
      <line x1="240" y1="340" x2="240" y2="742" stroke={t.line} strokeOpacity=".25" strokeDasharray="2 6" />
      <line x1="900" y1="340" x2="900" y2="742" stroke={t.line} strokeOpacity=".25" strokeDasharray="2 6" />
    </g>
  );
}

function Courtyard({ t }: { t: T }) {
  return (
    <g>
      <rect y="690" width="1000" height="310" fill={t.far} />
      <circle cx="200" cy="260" r="58" fill={t.accent} opacity=".85" />
      <rect x="0" y="470" width="1000" height="34" fill={t.light} />
      <rect x="40" y="504" width="920" height="186" fill={t.mass} />
      {Array.from({ length: 9 }).map((_, i) => (
        <rect key={i} x={70 + i * 100} y="522" width="76" height="168" fill={i % 3 === 1 ? t.accent : t.glass} opacity={i % 3 === 1 ? 0.55 : 1} />
      ))}
      {Array.from({ length: 10 }).map((_, i) => (
        <rect key={i} x={56 + i * 100} y="504" width="6" height="186" fill={t.light} />
      ))}
      <rect x="0" y="690" width="1000" height="6" fill={t.light} opacity=".5" />
      <Trees t={t} x={150} y={690} s={1.2} />
      <Trees t={t} x={850} y={690} s={1.4} />
      <line x1="0" y1="690" x2="1000" y2="690" stroke={t.line} strokeOpacity=".35" />
    </g>
  );
}

function Tower({ t }: { t: T }) {
  const floors = Array.from({ length: 13 });
  return (
    <g>
      <rect y="800" width="1000" height="200" fill={t.far} />
      <rect x="610" y="260" width="200" height="540" fill={t.far} opacity=".6" />
      <rect x="270" y="130" width="330" height="670" fill={t.mass} />
      {floors.map((_, i) => (
        <g key={i}>
          <rect x="270" y={158 + i * 50} width="330" height="5" fill={t.light} opacity=".9" />
          <rect x="288" y={170 + i * 50} width="294" height="32" fill={t.glass} opacity={i % 4 === 2 ? 0.55 : 1} />
        </g>
      ))}
      <rect x="270" y="130" width="330" height="10" fill={t.light} />
      <rect x="590" y="130" width="10" height="670" fill={t.accent} />
      <rect x="170" y="716" width="540" height="84" fill={t.mass} />
      <rect x="170" y="710" width="540" height="10" fill={t.light} />
      <rect x="200" y="730" width="480" height="70" fill={t.glass} opacity=".8" />
      <line x1="0" y1="800" x2="1000" y2="800" stroke={t.line} strokeOpacity=".35" />
      <circle cx="840" cy="170" r="46" fill={t.accent} opacity=".85" />
    </g>
  );
}

function Plan({ t }: { t: T }) {
  const w = { stroke: t.mass, strokeWidth: 10, fill: "none", strokeLinejoin: "miter" as const };
  const p = { stroke: t.mass, strokeWidth: 4, fill: "none" };
  const d = { stroke: t.line, strokeWidth: 1, opacity: 0.55 };
  return (
    <g>
      {/* grid */}
      {Array.from({ length: 11 }).map((_, i) => (
        <g key={i}>
          <line x1={100 + i * 80} y1="120" x2={100 + i * 80} y2="880" {...d} strokeDasharray="1 7" />
          <line x1="80" y1={140 + i * 70} x2="920" y2={140 + i * 70} {...d} strokeDasharray="1 7" />
        </g>
      ))}
      {/* outer walls with openings */}
      <path d="M180 220 H520 M600 220 H820 V420 M820 500 V740 H640 M560 740 H180 V560 M180 480 V220" {...w} />
      {/* partitions */}
      <path d="M500 220 V420 H320 M180 420 H320" {...p} />
      <path d="M500 420 H650 M730 420 H820" {...p} />
      <path d="M420 740 V560 H180" {...p} />
      <path d="M420 560 H560 M640 560 H820" {...p} />
      {/* door swings */}
      <path d="M520 220 A80 80 0 0 1 600 300" stroke={t.accent} strokeWidth="2" fill="none" />
      <path d="M650 420 A80 80 0 0 0 730 340" stroke={t.accent} strokeWidth="2" fill="none" opacity=".0" />
      <path d="M560 740 A80 80 0 0 0 640 660" stroke={t.accent} strokeWidth="2" fill="none" />
      {/* furniture abstractions */}
      <rect x="220" y="250" width="150" height="110" fill="none" stroke={t.mass} strokeWidth="2" />
      <rect x="590" y="620" width="190" height="90" fill="none" stroke={t.mass} strokeWidth="2" />
      <circle cx="680" cy="330" r="34" fill="none" stroke={t.mass} strokeWidth="2" />
      {/* dimensions */}
      <g stroke={t.accent} strokeWidth="1.5" fill="none">
        <line x1="180" y1="170" x2="820" y2="170" />
        <line x1="180" y1="158" x2="180" y2="182" />
        <line x1="820" y1="158" x2="820" y2="182" />
        <line x1="180" y1="170" x2="196" y2="162" />
        <line x1="820" y1="170" x2="804" y2="178" />
      </g>
      <line x1="880" y1="220" x2="880" y2="740" stroke={t.accent} strokeWidth="1.5" />
      <line x1="868" y1="220" x2="892" y2="220" stroke={t.accent} strokeWidth="1.5" />
      <line x1="868" y1="740" x2="892" y2="740" stroke={t.accent} strokeWidth="1.5" />
    </g>
  );
}

function Interior({ t }: { t: T }) {
  return (
    <g>
      <rect y="760" width="1000" height="240" fill={t.far} />
      <rect x="560" y="140" width="330" height="560" fill={t.accent} opacity=".78" />
      <rect x="560" y="140" width="330" height="560" fill="none" stroke={t.light} strokeWidth="10" />
      <line x1="725" y1="140" x2="725" y2="700" stroke={t.light} strokeWidth="6" />
      <line x1="560" y1="420" x2="890" y2="420" stroke={t.light} strokeWidth="6" />
      <rect x="100" y="600" width="420" height="70" fill={t.mass} />
      <rect x="120" y="670" width="8" height="90" fill={t.mass} />
      <rect x="492" y="670" width="8" height="90" fill={t.mass} />
      <circle cx="200" cy="400" r="40" fill={t.light} />
      <line x1="200" y1="0" x2="200" y2="360" stroke={t.light} strokeWidth="3" />
      <rect x="320" y="540" width="120" height="60" fill={t.glass} />
      <polygon points="560,700 890,700 960,1000 480,1000" fill={t.accent} opacity=".25" />
      <line x1="0" y1="760" x2="1000" y2="760" stroke={t.line} strokeOpacity=".3" />
    </g>
  );
}

/** Line-drawn excavator in profile: same visual language as the architecture frames. */
function Machine({ t }: { t: T }) {
  return (
    <g>
      <circle cx="800" cy="230" r="62" fill={t.accent} opacity=".85" />
      <rect y="780" width="1000" height="220" fill={t.far} />
      <rect y="740" width="1000" height="40" fill={t.far} opacity=".55" />
      {/* tracks */}
      <rect x="200" y="700" width="420" height="84" rx="42" fill={t.mass} />
      {[250, 330, 410, 490, 570].map((x) => (
        <circle key={x} cx={x} cy="742" r="16" fill={t.glass} />
      ))}
      {/* body + counterweight */}
      <rect x="230" y="610" width="330" height="92" fill={t.mass} />
      <rect x="196" y="600" width="70" height="100" fill={t.light} opacity=".85" />
      {/* cab */}
      <rect x="340" y="500" width="150" height="110" fill={t.mass} />
      <rect x="356" y="516" width="86" height="64" fill={t.glass} />
      <rect x="330" y="490" width="170" height="14" fill={t.light} />
      {/* boom, arm, bucket */}
      <line x1="520" y1="610" x2="740" y2="400" stroke={t.mass} strokeWidth="34" strokeLinecap="square" />
      <line x1="740" y1="400" x2="850" y2="590" stroke={t.light} strokeWidth="24" strokeLinecap="square" />
      <polygon points="838,580 930,620 900,680 812,640" fill={t.accent} />
      {/* spoil heap + datum */}
      <polygon points="760,780 860,690 1000,780" fill={t.far} />
      <line x1="0" y1="780" x2="1000" y2="780" stroke={t.line} strokeOpacity=".35" />
      <line x1="740" y1="330" x2="740" y2="780" stroke={t.line} strokeOpacity=".25" strokeDasharray="2 6" />
    </g>
  );
}
