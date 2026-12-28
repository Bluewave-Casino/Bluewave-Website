import type { ReactNode } from "react";

/*
 * Original drawings for the game cards, in the thick-outline style of the
 * Blue Wave logo. Every drawing fills a 200 x 220 frame.
 */

const INK = "#03101f";
const line = {
  stroke: INK,
  strokeWidth: 6,
  strokeLinejoin: "round",
  strokeLinecap: "round",
} as const;

/** Wedges spreading from the middle of the card. */
function Rays({ fill }: { fill: string }) {
  return Array.from({ length: 12 }, (_, i) => (
    <path
      key={i}
      d="M100 112 L74 -90 H126 Z"
      fill={fill}
      transform={`rotate(${i * 30} 100 112)`}
    />
  ));
}

function Star({ x, y, r, fill }: { x: number; y: number; r: number; fill: string }) {
  return (
    <path
      d="M0 -10 Q1.6 -1.6 10 0 Q1.6 1.6 0 10 Q-1.6 1.6 -10 0 Q-1.6 -1.6 0 -10Z"
      fill={fill}
      transform={`translate(${x} ${y}) scale(${r / 10})`}
    />
  );
}

/** A cut gem, 144 wide and 124 tall, centred on 0,0. */
function Gem({
  tones: [light, mid, base, dark],
  transform,
}: {
  tones: [string, string, string, string];
  transform: string;
}) {
  return (
    <g transform={transform}>
      <path d="M-44 -62 H44 L72 -24 L0 62 L-72 -24Z" fill={base} {...line} />
      <path d="M-44 -62 L-30 -24 H-72Z" fill={mid} />
      <path d="M-44 -62 H0 L-30 -24Z" fill={light} />
      <path d="M0 -62 L30 -24 H-30Z" fill={mid} />
      <path d="M0 -62 H44 L30 -24Z" fill={base} />
      <path d="M44 -62 L72 -24 H30Z" fill={dark} />
      <path d="M-72 -24 H-30 L0 62Z" fill={base} />
      <path d="M-30 -24 H30 L0 62Z" fill={mid} />
      <path d="M30 -24 H72 L0 62Z" fill={dark} />
      <path d="M-44 -62 H44 L72 -24 L0 62 L-72 -24Z" fill="none" {...line} />
    </g>
  );
}

function Seven({ transform, fill, shade }: { transform: string; fill: string; shade: string }) {
  return (
    <g transform={transform}>
      <path
        d="M-32 -46 H34 V-26 C14 -2 6 20 4 48 H-24 C-22 22 -12 -2 4 -20 H-16 V-10 H-32Z"
        fill={fill}
        {...line}
      />
      <path d="M34 -34 V-26 C14 -2 6 20 4 48 H-6 C-4 18 6 -8 26 -34Z" fill={shade} />
    </g>
  );
}

function Chip({ x, y, fill }: { x: number; y: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-46 0 V16 A46 20 0 0 0 46 16 V0Z" fill={fill} {...line} />
      <path d="M-20 18 V34 M20 18 V34" stroke="#fff" strokeWidth={11} />
      <ellipse rx={46} ry={20} fill={fill} {...line} />
      <ellipse rx={28} ry={11} fill="#fff" />
      <ellipse rx={19} ry={7} fill={fill} />
    </g>
  );
}

const drawings = {
  flame: (
    <>
      <rect width="200" height="220" fill="#a3161c" />
      <Rays fill="#bf2420" />
      <path
        d="M104 18 C122 56 164 80 164 134 C164 176 136 204 100 204 C64 204 36 176 36 134 C36 106 52 90 62 68 C68 88 76 96 86 98 C80 70 86 42 104 18Z"
        fill="#ff6a1c"
        {...line}
      />
      <path
        d="M104 84 C114 106 138 120 138 152 C138 178 122 194 100 194 C78 194 62 178 62 154 C62 136 72 126 78 114 C82 126 88 130 94 130 C92 114 94 98 104 84Z"
        fill="#ffb52b"
      />
      <path
        d="M102 138 C110 150 120 156 120 170 C120 184 112 192 100 192 C88 192 80 184 80 172 C80 160 94 154 102 138Z"
        fill="#fff3c4"
      />
    </>
  ),
  vault: (
    <>
      <rect width="200" height="220" fill="#0c5a63" />
      <path d="M0 40 H200 M0 110 H200 M0 180 H200 M60 0 V40 M140 40 V110 M60 110 V180 M140 180 V220" stroke="#0a4750" strokeWidth={5} />
      <circle cx="100" cy="110" r="82" fill="#7f9bb0" {...line} />
      <circle cx="100" cy="110" r="62" fill="#c4d6e2" {...line} />
      {Array.from({ length: 8 }, (_, i) => (
        <circle key={i} cx="100" cy="38" r="5" fill={INK} transform={`rotate(${i * 45 + 22.5} 100 110)`} />
      ))}
      {Array.from({ length: 3 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 60} 100 110)`}>
          <path d="M100 66 V154" stroke={INK} strokeWidth={18} strokeLinecap="round" />
          <path d="M100 66 V154" stroke="#ffc83d" strokeWidth={8} strokeLinecap="round" />
        </g>
      ))}
      <circle cx="100" cy="110" r="19" fill="#ffc83d" {...line} />
    </>
  ),
  jewel: (
    <>
      <rect width="200" height="220" fill="#4b1a7d" />
      <Rays fill="#5b2494" />
      <Gem tones={["#ffe3f6", "#ff8fd2", "#ef4fb0", "#b4237f"]} transform="translate(100 114) scale(1.08)" />
      <Star x={44} y={44} r={15} fill="#fff" />
      <Star x={160} y={176} r={11} fill="#fff" />
    </>
  ),
  jewels: (
    <>
      <rect width="200" height="220" fill="#0a6048" />
      <Rays fill="#0d7156" />
      <Gem tones={["#fff6cf", "#ffdf6e", "#ffc02e", "#d28a0c"]} transform="translate(132 78) rotate(14) scale(0.7)" />
      <Gem tones={["#dffff3", "#7df0c4", "#2fcf98", "#128a63"]} transform="translate(80 138) rotate(-10) scale(0.86)" />
      <Star x={36} y={48} r={13} fill="#fff" />
    </>
  ),
  stars: (
    <>
      <rect width="200" height="220" fill="#122a7c" />
      <path d="M0 150 Q100 90 200 130 V220 H0Z" fill="#19379a" />
      <path
        d="M58 48 L76 122 L70 184 M140 58 L126 98 L146 176 M76 122 L101 110 L126 98 M58 48 L140 58 M70 184 L146 176"
        fill="none"
        stroke="#7fa8ff"
        strokeWidth={3}
      />
      <Star x={58} y={48} r={24} fill="#ffc83d" />
      <Star x={140} y={58} r={19} fill="#fff" />
      <Star x={76} y={122} r={13} fill="#fff" />
      <Star x={101} y={110} r={13} fill="#fff" />
      <Star x={126} y={98} r={13} fill="#fff" />
      <Star x={70} y={184} r={17} fill="#fff" />
      <Star x={146} y={176} r={26} fill="#9ed0ff" />
      <g fill="#7fa8ff">
        <circle cx="28" cy="96" r="2.5" />
        <circle cx="174" cy="112" r="2.5" />
        <circle cx="100" cy="28" r="2.5" />
        <circle cx="106" cy="204" r="2.5" />
        <circle cx="28" cy="156" r="2" />
        <circle cx="178" cy="26" r="2" />
      </g>
    </>
  ),
  slots: (
    <>
      <rect width="200" height="220" fill="#14507f" />
      <Rays fill="#1a5f95" />
      <path d="M166 122 H182 V82" fill="none" stroke={INK} strokeWidth={14} strokeLinejoin="round" />
      <circle cx="182" cy="76" r="12" fill="#ffc83d" {...line} />
      <path d="M46 74 C46 34 154 34 154 74Z" fill="#ffc83d" {...line} />
      <rect x="28" y="70" width="140" height="124" rx="14" fill="#d5262f" {...line} />
      <rect x="42" y="88" width="112" height="60" rx="6" fill="#fff" {...line} />
      <path d="M79 88 V148 M117 88 V148" stroke={INK} strokeWidth={5} />
      {[60, 98, 136].map((x) => (
        <path
          key={x}
          d="M-11 -17 H12 V-9 C5 0 2 8 1 18 H-9 C-8 8 -4 0 2 -8 H-11Z"
          fill="#d5262f"
          transform={`translate(${x} 118)`}
        />
      ))}
      <rect x="62" y="164" width="72" height="14" rx="7" fill={INK} />
    </>
  ),
  galaxy: (
    <>
      <rect width="200" height="220" fill="#24104f" />
      <g transform="translate(100 112) rotate(-24) scale(1 0.62)" fill="none" strokeLinecap="round">
        {[0, 180].map((turn) => (
          <g key={turn} transform={`rotate(${turn})`}>
            <path d="M10 -14 C60 -40 92 6 66 48 C44 84 -20 92 -62 66" stroke="#6b3fd4" strokeWidth={26} />
            <path d="M10 -14 C58 -36 84 6 60 42 C40 74 -14 82 -50 62" stroke="#b58cff" strokeWidth={11} />
            <path d="M14 -12 C50 -24 68 6 50 34" stroke="#fff" strokeWidth={5} />
          </g>
        ))}
        <circle r="26" fill="#ffd98a" />
        <circle r="15" fill="#fff" />
      </g>
      <Star x={36} y={40} r={13} fill="#fff" />
      <Star x={166} y={186} r={15} fill="#ffc83d" />
      <Star x={160} y={34} r={8} fill="#b58cff" />
      <Star x={34} y={184} r={8} fill="#b58cff" />
    </>
  ),
  dragon: (
    <>
      <rect width="200" height="220" fill="#0f5b3a" />
      {Array.from({ length: 8 }, (_, row) =>
        Array.from({ length: 6 }, (_, col) => (
          <path
            key={`${row}-${col}`}
            d="M-20 -14 V2 A20 20 0 0 0 20 2 V-14Z"
            fill={(row + col) % 2 ? "#178a54" : "#13734a"}
            stroke="#0a3d29"
            strokeWidth={3}
            transform={`translate(${col * 40 + (row % 2 ? 20 : 0)} ${(7 - row) * 30 + 6})`}
          />
        )),
      )}
      <path d="M10 118 C44 62 128 50 190 88 C178 146 84 186 10 118Z" fill={INK} />
      <path d="M26 117 C58 78 126 70 176 94 C160 136 84 162 26 117Z" fill="#ffb52b" />
      <path d="M58 122 C76 92 116 84 142 98 C138 128 92 146 58 122Z" fill="#ff7a1c" />
      <path d="M104 74 C120 94 118 124 98 146 C86 126 88 94 104 74Z" fill={INK} />
      <circle cx="122" cy="96" r="7" fill="#fff" />
      <path d="M4 96 C44 40 126 26 212 70 L212 94 C136 52 60 60 12 112Z" fill="#0a3d29" {...line} />
    </>
  ),
  sevens: (
    <>
      <rect width="200" height="220" fill="#c01b57" />
      <Rays fill="#d42d69" />
      <Seven transform="translate(56 104) rotate(-12) scale(0.96)" fill="#ffc83d" shade="#ee9a12" />
      <Seven transform="translate(146 104) rotate(12) scale(0.96)" fill="#ffc83d" shade="#ee9a12" />
      <Seven transform="translate(100 124) scale(1.34)" fill="#fff" shade="#cfe0ee" />
    </>
  ),
  chips: (
    <>
      <rect width="200" height="220" fill="#0d6f4c" />
      <Rays fill="#108059" />
      <g transform="rotate(-16 62 56)">
        <rect x="18" y="32" width="88" height="48" rx="5" fill="#c8f0d4" {...line} />
        <circle cx="62" cy="56" r="13" fill="#2f9e63" />
      </g>
      <g transform="rotate(18 146 60)">
        <rect x="102" y="36" width="84" height="46" rx="5" fill="#e6fbec" {...line} />
        <circle cx="144" cy="59" r="12" fill="#2f9e63" />
      </g>
      <Chip x={66} y={170} fill="#1f7fd1" />
      <Chip x={66} y={150} fill="#d5262f" />
      <Chip x={136} y={176} fill="#d5262f" />
      <Chip x={136} y={156} fill="#1f7fd1" />
      <Chip x={136} y={136} fill="#7a2bc0" />
      <Chip x={136} y={116} fill="#d5262f" />
    </>
  ),
  roulette: (
    <>
      <rect width="200" height="220" fill="#5c2a12" />
      <path d="M0 24 H200 M0 68 H200 M0 112 H200 M0 156 H200 M0 200 H200" stroke="#6f3518" strokeWidth={14} />
      <circle cx="100" cy="110" r="86" fill="#ffc83d" {...line} />
      {Array.from({ length: 18 }, (_, i) => (
        <path
          key={i}
          d="M100 110 L86.8 35.2 A76 76 0 0 1 113.2 35.2Z"
          fill={i === 0 ? "#17995c" : i % 2 ? "#d5262f" : INK}
          stroke="#ffe9ad"
          strokeWidth={1.5}
          transform={`rotate(${i * 20} 100 110)`}
        />
      ))}
      <circle cx="100" cy="110" r="46" fill="#8a4420" {...line} />
      {[0, 90].map((turn) => (
        <path key={turn} d="M100 82 V138" stroke="#ffc83d" strokeWidth={9} strokeLinecap="round" transform={`rotate(${turn + 20} 100 110)`} />
      ))}
      <circle cx="100" cy="110" r="13" fill="#ffc83d" {...line} />
      <circle cx="146" cy="68" r="8" fill="#fff" {...line} strokeWidth={4} />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type ArtName = keyof typeof drawings;

export function GameArt({ name, className }: { name: ArtName; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 220"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {drawings[name]}
    </svg>
  );
}
