import Link from "next/link";
import { Contacts } from "@/components/Contacts";
import { GetApp } from "@/components/GetApp";
import { HomePlay } from "@/components/HomePlay";
import { Offers } from "@/components/Offers";
import styles from "./site.module.css";

export default function Home() {
  return (
    <HomePlay>
      <section className={styles.section}>
        <div className={styles.titleRow}>
          <h2 className={styles.title}>Bonuses</h2>
          <Link href="/bonuses#calculator">Try the cashout calculator</Link>
        </div>
        <Offers />
      </section>

      <section className={styles.section}>
        <h2 className={styles.title}>Contact us</h2>
        <p className={styles.lead}>
          Send us one message and we&apos;ll help you get set up to play.
        </p>
        <Contacts />
      </section>

      <section className={styles.section}>
        <h2 className={styles.title}>Get the app</h2>
        <p className={styles.lead}>
          Chat with us, spin the free wheel and know when we reply.
        </p>
        <GetApp />
      </section>
    </HomePlay>
  );
}
