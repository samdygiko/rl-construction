// Signature feature: hand-drawn, construction-themed SVG section dividers.
// Chosen because the craft is the product — the chrome should show a hand at work.
// Inline SVG only. No JS animation. Iron-oxide stroke on limewash, WCAG AA non-text contrast.

type Motif = "bricks" | "fence" | "trowel" | "level" | "tape";

const STROKE = "#8A3A2C";

function Bricks() {
  // A wobbly running-bond course of bricks.
  // Two rows offset by half a brick. Mortar gaps as short vertical ticks.
  const bricks: { x: number; y: number; w: number }[] = [];
  let x = 4;
  while (x < 1196) {
    const w = 80 + ((x * 13) % 11);
    bricks.push({ x, y: 6, w });
    x += w + 4;
  }
  let x2 = -36;
  const bricks2: { x: number; y: number; w: number }[] = [];
  while (x2 < 1196) {
    const w = 78 + ((x2 * 17) % 13);
    bricks2.push({ x: x2, y: 26, w });
    x2 += w + 4;
  }
  return (
    <svg
      className="divider-svg"
      viewBox="0 0 1200 48"
      preserveAspectRatio="none"
      aria-hidden="true"
      role="presentation"
    >
      <g
        fill="none"
        stroke={STROKE}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {bricks.map((b, i) => (
          <path
            key={`a${i}`}
            d={`M ${b.x} ${b.y + 0.5} q ${b.w / 2} -0.6 ${b.w} 0.2 l 0.4 14.4 q -${b.w / 2} 0.7 -${b.w} -0.1 z`}
          />
        ))}
        {bricks2.map((b, i) => (
          <path
            key={`b${i}`}
            d={`M ${b.x} ${b.y + 0.4} q ${b.w / 2} -0.5 ${b.w} 0.3 l 0.3 14.5 q -${b.w / 2} 0.6 -${b.w} 0 z`}
          />
        ))}
      </g>
    </svg>
  );
}

function Fence() {
  // Close-board fence: vertical palings of varying heights, plus a top and bottom rail.
  const palings: number[] = [];
  let x = 6;
  while (x < 1196) {
    palings.push(x);
    x += 16 + ((x * 7) % 5);
  }
  return (
    <svg
      className="divider-svg"
      viewBox="0 0 1200 48"
      preserveAspectRatio="none"
      aria-hidden="true"
      role="presentation"
    >
      <g
        fill="none"
        stroke={STROKE}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {palings.map((px, i) => {
          const top = 6 + ((i * 3) % 5);
          const bottom = 42 + ((i * 5) % 3);
          return (
            <path
              key={i}
              d={`M ${px} ${top} q -0.3 ${(bottom - top) / 2} 0.1 ${bottom - top}`}
            />
          );
        })}
        {/* Top rail (slightly wavy) */}
        <path d="M 4 14 Q 300 12.5 600 14 T 1196 14" />
        {/* Bottom rail */}
        <path d="M 4 38 Q 300 39.5 600 38 T 1196 38" />
      </g>
    </svg>
  );
}

function Trowel() {
  // One long, slightly curved mortar sweep with little ridge flicks off the top.
  return (
    <svg
      className="divider-svg"
      viewBox="0 0 1200 48"
      preserveAspectRatio="none"
      aria-hidden="true"
      role="presentation"
    >
      <g
        fill="none"
        stroke={STROKE}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* The sweep itself — gently curving */}
        <path d="M 6 30 C 200 18, 500 36, 800 24 S 1196 26 1196 26" />
        {/* Mortar ridges flicked off the top edge */}
        <path d="M 80 28 l 4 -8" />
        <path d="M 150 24 l 3 -7" />
        <path d="M 240 28 l 5 -9" />
        <path d="M 330 26 l 4 -8" />
        <path d="M 430 30 l 3 -8" />
        <path d="M 520 32 l 5 -9" />
        <path d="M 620 28 l 3 -7" />
        <path d="M 720 24 l 4 -8" />
        <path d="M 820 24 l 3 -7" />
        <path d="M 910 26 l 5 -8" />
        <path d="M 1010 26 l 3 -7" />
        <path d="M 1100 26 l 4 -8" />
      </g>
    </svg>
  );
}

function Level() {
  // Spirit level: long horizontal vial with a small offset bubble + bracket end caps.
  return (
    <svg
      className="divider-svg"
      viewBox="0 0 1200 48"
      preserveAspectRatio="none"
      aria-hidden="true"
      role="presentation"
    >
      <g
        fill="none"
        stroke={STROKE}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* End caps */}
        <path d="M 8 14 L 8 34 M 8 14 L 18 14 M 8 34 L 18 34" />
        <path d="M 1192 14 L 1192 34 M 1192 14 L 1182 14 M 1192 34 L 1182 34" />
        {/* Vial top */}
        <path d="M 18 18 Q 600 16.4 1182 18" />
        {/* Vial bottom */}
        <path d="M 18 30 Q 600 31.6 1182 30" />
        {/* Calibration ticks */}
        <path d="M 760 18 L 760 30" />
        <path d="M 820 18 L 820 30" />
        {/* Bubble (two-thirds along) */}
        <ellipse cx="790" cy="24" rx="22" ry="6" />
      </g>
    </svg>
  );
}

function Tape({ label }: { label?: string }) {
  // Tape measure: horizontal line with alternating tall/short ticks, optional left-end label.
  const ticks: { x: number; tall: boolean }[] = [];
  for (let i = 0; i < 110; i++) {
    ticks.push({ x: 40 + i * 10.5, tall: i % 5 === 0 });
  }
  return (
    <svg
      className="divider-svg"
      viewBox="0 0 1200 48"
      preserveAspectRatio="none"
      aria-hidden="true"
      role="presentation"
    >
      <g
        fill="none"
        stroke={STROKE}
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Main tape line */}
        <path d="M 6 24 Q 600 23.4 1194 24" />
        {/* Ticks */}
        {ticks.map((t, i) => (
          <path
            key={i}
            d={`M ${t.x} 24 L ${t.x} ${t.tall ? 14 : 19}`}
          />
        ))}
      </g>
      {label && (
        <text
          x="6"
          y="42"
          fill={STROKE}
          fontSize="11"
          fontFamily="var(--font-geist-sans), system-ui, sans-serif"
          fontWeight="500"
          letterSpacing="0.08em"
        >
          {label}
        </text>
      )}
    </svg>
  );
}

export default function Divider({
  motif,
  label,
}: {
  motif: Motif;
  label?: string;
}) {
  return (
    <div
      className="w-full px-6 md:px-10 py-2 md:py-3"
      aria-hidden="true"
    >
      {motif === "bricks" && <Bricks />}
      {motif === "fence" && <Fence />}
      {motif === "trowel" && <Trowel />}
      {motif === "level" && <Level />}
      {motif === "tape" && <Tape label={label} />}
    </div>
  );
}
