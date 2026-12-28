"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import styles from "@/app/site.module.css";
import { choicesFrom } from "@/lib/choices";
import { useContent } from "./ContentProvider";
import { GameCards } from "./GameCards";
import { GamePicture } from "./GamePicture";
import { Headline } from "./Headline";
import { Marquee } from "./Marquee";
import { MessageBar } from "./MessageBar";
import { MessengerButton } from "./MessengerButton";
import { Wheel } from "./Wheel";
import { WhatsAppButton } from "./WhatsAppButton";

/** The home page. `children` sits between the wheel and the games. */
export function HomePlay({ children }: { children: ReactNode }) {
  const { games } = useContent();
  const [picked, setPicked] = useState<number | null>(null);

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroSplit}>
          <div className={styles.heroText}>
            <p className={styles.kicker}>Blue Wave Gaming</p>
            <Headline />
            <p className={styles.heroLead}>
              Spin the wheel or tap a game. We write the message, you send it
              and play.
            </p>
            <div className={styles.heroActions}>
              <MessengerButton />
              <WhatsAppButton />
            </div>
          </div>
          <div className={styles.heroWheel}>
            <Wheel onPick={setPicked} />
            <p className={styles.wheelNote}>
              Just picks a game: no bet and no prize.
            </p>
          </div>
        </div>
        <Marquee className={styles.strip} seconds={50}>
          {games.map((game) => (
            <span key={game.name} className={styles.tile}>
              <GamePicture game={game} sizes="90px" />
            </span>
          ))}
        </Marquee>
      </section>

      {children}

      <section className={styles.section}>
        <div className={styles.titleRow}>
          <h2 className={styles.title}>Tap a game to play</h2>
          <Link href="/games">See all {games.length} games</Link>
        </div>
        <GameCards picked={picked} onPick={setPicked} count={6} />
      </section>

      <MessageBar
        choice={picked === null ? null : choicesFrom(games)[picked]}
        onClear={() => setPicked(null)}
      />
    </>
  );
}
