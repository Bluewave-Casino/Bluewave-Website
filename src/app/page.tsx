import Image from "next/image";
import crest from "@/assets/crest.webp";
import logo from "@/assets/logo.webp";
import { GamePicture } from "@/components/GamePicture";
import { Headline } from "@/components/Headline";
import { Icon } from "@/components/Icon";
import { Lobby } from "@/components/Lobby";
import { Marquee } from "@/components/Marquee";
import { MessengerButton } from "@/components/MessengerButton";
import { NavLinks, type NavItem } from "@/components/NavLinks";
import { games, messengerUrl, news, questions, steps } from "@/lib/site";
import styles from "./page.module.css";

const menu: NavItem[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "how-to-play", label: "How to play", icon: "steps" },
  { id: "games", label: "Games", icon: "games" },
  { id: "wheel", label: "Spin the wheel", icon: "wheel" },
  { id: "questions", label: "Questions", icon: "questions", heading: "Help" },
  { id: "play-responsibly", label: "Play responsibly", icon: "shield" },
];

const tabs: NavItem[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "games", label: "Games", icon: "games" },
  { id: "wheel", label: "Spin", icon: "wheel" },
];

function Brand() {
  return (
    <a className={styles.brand} href="#home">
      <span className={styles.mark}>
        <Image src={crest} alt="" width={40} height={29} />
      </span>
      <span>
        Blue<b>wave</b>
      </span>
    </a>
  );
}

function Menu() {
  return (
    <>
      <nav className={styles.menu} aria-label="Main">
        <NavLinks items={menu} />
      </nav>
      <div className={styles.menuFoot}>
        <MessengerButton small>Message us</MessengerButton>
        <p>18+ only. USA players only.</p>
      </div>
    </>
  );
}

export default function Home() {
  return (
    <>
      {/* Covers the page for a moment, then fades by itself. */}
      <div className={styles.loader} aria-hidden="true">
        <span />
        <Image src={logo} alt="" sizes="150px" preload />
      </div>

      <Marquee className={styles.news} seconds={40}>
        {news.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </Marquee>

      <header className={styles.header}>
        <button
          type="button"
          className={styles.burger}
          popoverTarget="menu"
          aria-label="Menu"
        >
          <Icon name="menu" />
        </button>
        <Brand />
        <div className={styles.headerActions}>
          <a className={styles.ghost} href="#how-to-play">
            How to play
          </a>
          <MessengerButton small>Message us</MessengerButton>
        </div>
      </header>

      {/* Phone and tablet: opens from the menu button */}
      <div id="menu" popover="auto" className={styles.drawer}>
        <Menu />
      </div>

      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <Menu />
        </aside>

        <main className={styles.main}>
          <div className={styles.promo}>
            <span className={styles.promoIcon} aria-hidden="true">
              💬
            </span>
            <p>
              <small>Play through Messenger</small>
              Pick a game and send us <b>one message</b> to get{" "}
              <b>set up to play</b>.
            </p>
            <MessengerButton small>Message us →</MessengerButton>
          </div>

          <section id="home" className={styles.hero}>
            <p className={styles.kicker}>Blue Wave Gaming</p>
            <Headline />
            <ul className={styles.pills}>
              <li>💬 Facebook chat</li>
              <li>🎰 {games.length} games</li>
              <li>🔞 18+ only</li>
            </ul>
            <Marquee className={styles.strip} seconds={50}>
              {games.map((game) => (
                <span key={game.name} className={styles.tile}>
                  <GamePicture game={game} sizes="90px" />
                </span>
              ))}
            </Marquee>
            <p className={styles.kicker}>
              Pick a game. Send a message. Play.{" "}
              <span aria-hidden="true">♦ ♥ ♣ ♠</span>
            </p>
          </section>

          <Marquee className={styles.gameNews} seconds={45}>
            {games.map(({ name }) => (
              <span key={name}>
                🎰 {name} <b>on Messenger</b>
              </span>
            ))}
          </Marquee>

          <section id="how-to-play" className={styles.section}>
            <h2 className={styles.tag}>How to play</h2>
            <ol className={styles.stories}>
              {steps.map(({ title, text, chat }, index) => (
                <li key={title} className={styles.story}>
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

          <Lobby />

          <section id="questions" className={styles.section}>
            <h2 className={styles.tag}>Questions</h2>
            <div className={styles.questions}>
              {questions.map(({ question, answer }) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section id="play-responsibly" className={styles.section}>
            <h2 className={styles.tag}>Play responsibly</h2>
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
        </main>
      </div>

      <footer className={styles.footer}>
        <Brand />
        <nav aria-label="Footer">
          <a href="#home">Home</a>
          <a href="#games">Games</a>
          <a href="#questions">Questions</a>
        </nav>
        <p>© 2026 Blue Wave Gaming, 18+</p>
      </footer>

      {messengerUrl && (
        <a
          className={styles.chat}
          href={messengerUrl}
          target="_blank"
          rel="noopener"
          aria-label="Chat on Messenger"
        >
          <Icon name="chat" size={28} />
        </a>
      )}

      <nav className={styles.tabs} aria-label="Quick links">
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
    </>
  );
}
