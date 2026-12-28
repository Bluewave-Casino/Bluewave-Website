"use client";

import { useState } from "react";
import { choices } from "@/lib/choices";
import { GameCards } from "./GameCards";
import { MessageBar } from "./MessageBar";
import { Wheel } from "./Wheel";
import styles from "./Lobby.module.css";

/** The game cards and the wheel. Both write the message for you. */
export function Lobby() {
  const [picked, setPicked] = useState<number | null>(null);

  return (
    <>
      <section className={styles.games}>
        <h1 className={styles.title}>
          Our <span>games</span>
        </h1>
        <p className={styles.lead}>
          Tap a game and we&apos;ll write the message for you.
        </p>
        <GameCards picked={picked} onPick={setPicked} />
      </section>

      <section id="wheel" className={styles.wheelSection}>
        <p className={styles.tag}>Can&apos;t choose?</p>
        <h2 className={styles.wheelTitle}>
          Spin <span>&amp;</span> play
        </h2>
        <p className={styles.lead}>
          Let the wheel pick your game. It&apos;s just for fun: no bet and no
          prize.
        </p>
        <Wheel onPick={setPicked} />
      </section>

      <MessageBar
        choice={picked === null ? null : choices[picked]}
        onClear={() => setPicked(null)}
      />
    </>
  );
}
