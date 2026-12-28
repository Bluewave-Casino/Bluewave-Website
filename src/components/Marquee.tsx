import type { ReactNode } from "react";
import styles from "./Marquee.module.css";

type Props = { children: ReactNode; seconds: number; className?: string };

/** A row that slides sideways forever. It repeats text found elsewhere, so
    screen readers skip it. */
export function Marquee({ children, seconds, className = "" }: Props) {
  return (
    <div className={`${styles.window} ${className}`} aria-hidden="true">
      <div className={styles.track} style={{ animationDuration: `${seconds}s` }}>
        {[0, 1, 2, 3].map((copy) => (
          <div key={copy} className={styles.copy}>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
