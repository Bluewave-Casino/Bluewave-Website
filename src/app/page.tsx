import Image from "next/image";
import crest from "@/assets/crest.webp";
import logo from "@/assets/logo.webp";
import { MessengerButton } from "@/components/MessengerButton";
import { WaveEdge } from "@/components/WaveEdge";
import { games, steps } from "@/lib/site";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <header className={styles.header}>
        <span className={styles.brand}>
          <Image src={crest} alt="" width={56} height={40} />
          Blue Wave Gaming
        </span>
        <nav className={styles.nav} aria-label="Main">
          <a href="#games">Games</a>
          <a href="#how-to-play">How to play</a>
        </nav>
      </header>

      <main>
        <section className={styles.hero}>
          <div>
            <h1>Casino games, one message away</h1>
            <p className={styles.lead}>
              Blue Wave Gaming runs on Facebook Messenger for players in the
              USA. Pick a game, send us a message, and we&apos;ll help you get
              started.
            </p>
            <MessengerButton />
            <p className={styles.note}>18+ only. USA players only.</p>
          </div>
          <Image
            className={styles.logo}
            src={logo}
            alt="Blue Wave Gaming logo: an angry curling wave above the name"
            sizes="(max-width: 800px) 70vw, 45vw"
            preload
          />
        </section>

        <WaveEdge />

        <section id="games" className={styles.games}>
          <div className={styles.inner}>
            <h2>Games</h2>
            <ul className={styles.gameList}>
              {games.map((game) => (
                <li key={game}>{game}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="how-to-play" className={styles.inner}>
          <h2>How to play</h2>
          <ol className={styles.steps}>
            {steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <MessengerButton />
        </section>
      </main>

      <footer className={styles.footer}>
        <h2>Play responsibly</h2>
        <p>
          You must be 18 or older, or the legal age in your state if it is
          higher. Set a limit before you play. If gambling is causing you
          problems, call <a href="tel:18004262537">1-800-GAMBLER</a>.
        </p>
        <p>
          Blue Wave Gaming is independent. It is not affiliated with Facebook,
          Messenger or the makers of the games listed here.
        </p>
      </footer>
    </>
  );
}
