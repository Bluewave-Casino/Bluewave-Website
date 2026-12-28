import styles from "./Headline.module.css";

const lines = [
  ["Ready to ride", "the wave?"],
  ["Pick your", "game!"],
  ["Your casino host", "is here!"],
  ["Let's", "play!"],
];

/** The big headline. The lines fade from one to the next. */
export function Headline() {
  return (
    <h1 className={styles.headline}>
      <span className={styles.spoken}>
        Blue Wave Gaming: casino games through Facebook Messenger
      </span>
      {lines.map(([start, end], index) => (
        <span
          key={start}
          className={styles.line}
          style={{ animationDelay: `${index * 3}s` }}
          aria-hidden="true"
        >
          {start} <span className={styles.accent}>{end}</span>
        </span>
      ))}
    </h1>
  );
}
