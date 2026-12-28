import { getContent } from "@/lib/content";
import styles from "./Offers.module.css";

/** The offers as cards with one big figure each. */
export async function Offers() {
  const { offers } = await getContent();

  return (
    <ul className={styles.offers}>
      {offers.map(({ figure, title, text }, index) => (
        <li key={index}>
          <strong>{figure}</strong>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  );
}
