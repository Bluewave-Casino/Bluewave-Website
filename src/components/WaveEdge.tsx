import styles from "./WaveEdge.module.css";

// Repeats every 600 units, so sliding it by 600 loops without a jump.
const WAVE =
  "M-600 40 q150 -56 300 0 t300 0 t300 0 t300 0 t300 0 t300 0 V80 H-600 Z";

/** A slow wave that joins the hero to the section below it. */
export function WaveEdge() {
  return (
    <svg
      className={styles.svg}
      viewBox="0 0 1200 80"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path className={styles.wave} d={WAVE} />
    </svg>
  );
}
