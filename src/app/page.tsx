import { Contacts } from "@/components/Contacts";
import { HomePlay } from "@/components/HomePlay";
import styles from "./site.module.css";

export default function Home() {
  return (
    <HomePlay>
      <section className={styles.section}>
        <h2 className={styles.title}>Contact us</h2>
        <p className={styles.lead}>
          Send us one message and we&apos;ll help you get set up to play.
        </p>
        <Contacts />
      </section>
    </HomePlay>
  );
}
