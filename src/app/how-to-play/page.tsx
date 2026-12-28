import type { Metadata } from "next";
import { Contacts } from "@/components/Contacts";
import { GamePicture } from "@/components/GamePicture";
import { getContent } from "@/lib/content";
import styles from "../site.module.css";

export const metadata: Metadata = {
  title: "How to play",
  description: "Pick a game, send us one message and get set up to play.",
};

export default async function HowToPlay() {
  const { games, steps } = await getContent();

  return (
    <>
      <section className={styles.section}>
        <h1 className={styles.title}>How to play</h1>
        <ol className={styles.stories}>
          {steps.map(({ title, text, chat }, index) => (
            <li key={index} className={styles.story}>
              <div className={styles.scene} aria-hidden="true">
                {chat ? (
                  <span className={index === 1 ? styles.you : styles.us}>
                    {chat}
                  </span>
                ) : (
                  games.slice(0, 3).map((game) => (
                    <span key={game.name} className={styles.tile}>
                      <GamePicture game={game} sizes="90px" />
                    </span>
                  ))
                )}
              </div>
              <div className={styles.storyText}>
                <span className={styles.number}>{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.section}>
        <h2 className={styles.title}>Contact us</h2>
        <Contacts />
      </section>
    </>
  );
}
