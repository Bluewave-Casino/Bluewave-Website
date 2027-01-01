import { getContent } from "@/lib/content";
import styles from "./Offers.module.css";

/** The offers as cards with one big figure each. */
export async function Offers() {
  const { offers: written, referrals } = await getContent();
  const offers = [...written];
  // Friends' later deposits have their own card, next to the one about friends.
  if (referrals.on && referrals.next) {
    const place = offers.findIndex(({ title }) => title.toLowerCase().includes("referral"));
    offers.splice(place < 0 ? offers.length : place + 1, 0, {
      figure: `${referrals.next}%`,
      title: "Friends' deposits",
      text: "Yours from every deposit a friend makes after their first.",
    });
  }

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
