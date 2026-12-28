import { offers } from "@/lib/site";
import styles from "./Offers.module.css";

/** The offers as cards with one big figure each. */
export function Offers() {
  return (
    <ul className={styles.offers}>
      {offers.map(({ figure, title, text }) => (
        <li key={title}>
          <strong>{figure}</strong>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  );
}
