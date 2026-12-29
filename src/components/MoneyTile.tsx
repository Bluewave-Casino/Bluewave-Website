import { useId } from "react";

// The light and dark color behind each amount.
const looks = {
  1: ["#12b886", "#04382f"],
  3: ["#8f4df0", "#2a0f63"],
  5: ["#ee3350", "#5a0820"],
  10: ["#3f8bff", "#0a1f66"],
} as const;

export type Amount = keyof typeof looks;

const rays = Array.from({ length: 12 }, (_, i) => i * 30);

/** An amount drawn like the picture of a game: rays, coins and gold letters. */
export function MoneyTile({ amount }: { amount: Amount }) {
  const id = useId();
  const [light, dark] = looks[amount];
  const coins = Math.min(amount, 5);

  return (
    <svg viewBox="0 0 100 100" display="block" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}back`} cy="45%" r="70%">
          <stop offset="0" stopColor={light} />
          <stop offset="1" stopColor={dark} />
        </radialGradient>
        <linearGradient id={`${id}gold`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffbe0" />
          <stop offset=".45" stopColor="#ffd659" />
          <stop offset="1" stopColor="#e08a00" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill={`url(#${id}back)`} />
      {rays.map((turn) => (
        <path
          key={turn}
          d="M50 45 41-40h18z"
          fill="#fff"
          opacity=".13"
          transform={`rotate(${turn} 50 45)`}
        />
      ))}
      <text
        x="50"
        y={amount === 10 ? 66 : 69}
        textAnchor="middle"
        fontFamily="var(--display)"
        fontSize={amount === 10 ? 64 : 74}
        fill={`url(#${id}gold)`}
        stroke="#2b1200"
        strokeWidth="8"
        strokeLinejoin="round"
        paintOrder="stroke"
      >
        ${amount}
      </text>
      {Array.from({ length: coins }, (_, i) => (
        <circle
          key={i}
          cx={50 + (i - (coins - 1) / 2) * 14}
          cy="85"
          r="7"
          fill={`url(#${id}gold)`}
          stroke="#2b1200"
          strokeWidth="2.5"
        />
      ))}
      <rect
        x="2"
        y="2"
        width="96"
        height="96"
        rx="15"
        fill="none"
        stroke={`url(#${id}gold)`}
        strokeWidth="4"
      />
    </svg>
  );
}
