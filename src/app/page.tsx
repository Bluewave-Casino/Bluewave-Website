import Image from "next/image";
import crest from "@/assets/crest.webp";
import { ExampleChat } from "@/components/ExampleChat";
import { GamePicker } from "@/components/GamePicker";
import { HeroHand } from "@/components/HeroHand";
import { Icon } from "@/components/Icon";
import { MessengerButton } from "@/components/MessengerButton";
import { NavLinks, type NavItem } from "@/components/NavLinks";
import { messengerUrl, questions, steps } from "@/lib/site";
import styles from "./page.module.css";

const tabs: NavItem[] = [
  { id: "games", label: "Games", icon: "games" },
  { id: "how-to-play", label: "How to play", icon: "steps" },
  { id: "questions", label: "Questions", icon: "questions" },
];

const menu: NavItem[] = [
  ...tabs,
  { id: "play-responsibly", label: "Play responsibly", icon: "shield" },
];

function Brand() {
  return (
    <a className={styles.brand} href="#top">
      <Image src={crest} alt="" width={67} height={48} />
      Blue Wave Gaming
    </a>
  );
}

export default function Home() {
  return (
    <>
      {/* Desktop: side menu */}
      <aside className={styles.sidebar}>
        <Brand />
        <nav className={styles.menu} aria-label="Main">
          <NavLinks items={menu} />
        </nav>
        <div className={styles.sidebarFoot}>
          <MessengerButton small>Message us</MessengerButton>
          <p>18+ only. USA players only.</p>
        </div>
      </aside>

      {/* Phone and tablet: top bar and tabs */}
      <header className={styles.topbar}>
        <Brand />
        <span>18+ only</span>
      </header>
      <nav className={styles.tabs} aria-label="Main">
        <NavLinks items={tabs} />
        {messengerUrl && (
          <a
            className={styles.messageTab}
            href={messengerUrl}
            target="_blank"
            rel="noopener"
          >
            <Icon name="chat" />
            Message
          </a>
        )}
      </nav>

      <main id="top" className={styles.main}>
        <section className={styles.hero}>
                      <div className={styles.pitch}>
              <h1>Your casino host is on Messenger</h1>
              <p>
                Pick a game, send us one message on Facebook, and we&apos;ll
                help you get set up to play.
              </p>
              <div className={styles.heroActions}>
                <MessengerButton />
                <a className={styles.seeGames} href="#games">
                  See the games
                </a>
              </div>
            </div>
            <HeroHand />
        </section>

        <section id="games" className={styles.section}>
          <div className={styles.intro}>
            <h2>Pick your game</h2>
            <p>Tap a game and we&apos;ll write the message for you.</p>
          </div>
          <GamePicker />
        </section>

        <section id="how-to-play" className={styles.section}>
          <div className={styles.howTo}>
            <div>
              <h2>How to play</h2>
              <ol className={styles.steps}>
                {steps.map((step) => (
                  <li key={step.title}>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <ExampleChat />
          </div>
        </section>

        <section id="questions" className={`${styles.section} ${styles.help}`}>
          <div className={styles.helpIntro}>
            <h2>Questions</h2>
            <p>Can&apos;t find your answer? Ask us in the chat.</p>
            <MessengerButton />
          </div>
          <div>
            {questions.map(({ question, answer }) => (
              <details key={question} className={styles.question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <footer id="play-responsibly" className={styles.footer}>
          <div>
            <h2>Play responsibly</h2>
            <p>
              You must be 18 or older, or the legal age in your state if it is
              higher. Set a limit before you play. If gambling is causing you
              problems, call <a href="tel:18004262537">1-800-GAMBLER</a>.
            </p>
          </div>
          <p>
            Blue Wave Gaming is independent. It is not affiliated with Facebook,
            Messenger or the makers of the games listed here. Game names and
            logos belong to their owners.
          </p>
        </footer>
      </main>
    </>
  );
}
