import type { Metadata } from "next";
import { Contacts } from "@/components/Contacts";
import { getContent } from "@/lib/content";
import styles from "../site.module.css";

export const metadata: Metadata = {
  title: "Questions",
  description:
    "Who can play, how to reach us, and how to know it is the real Blue Wave.",
};

export default async function Questions() {
  const { questions } = await getContent();

  return (
    <>
      <section className={styles.section}>
        <h1 className={styles.title}>Questions</h1>
        <div className={styles.questions}>
          {questions.map(({ question, answer }, index) => (
            <details key={index}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.title}>Contact us</h2>
        <Contacts />
      </section>

      <section id="play-responsibly" className={styles.section}>
        <h2 className={styles.title}>Play responsibly</h2>
        <div className={styles.legal}>
          <p>
            You must be 18 or older, or the legal age in your state if it is
            higher. Set a limit before you play. If gambling is causing you
            problems, call <a href="tel:18004262537">1-800-GAMBLER</a>.
          </p>
          <p>
            Blue Wave Gaming is independent. It is not affiliated with
            Facebook, Messenger or the makers of the games listed here. Game
            names and logos belong to their owners.
          </p>
        </div>
      </section>
    </>
  );
}
