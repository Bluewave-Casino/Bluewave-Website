"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import crest from "@/assets/crest.webp";
import { games, type Game } from "@/lib/site";
import { GamePicture } from "./GamePicture";
import { MessengerButton } from "./MessengerButton";
import styles from "./Lobby.module.css";

const choices: { name: string; game?: Game; message: string }[] = [
  ...games.map((game) => ({
    name: game.name,
    game,
    message: `Hi! I'd like to play ${game.name}.`,
  })),
  { name: "Another game", message: "Hi! Do you have any other games?" },
];

const slice = 360 / choices.length;
const spinSeconds = 4;

type CopyState = "idle" | "copied" | "failed";

const hints: Record<CopyState, string> = {
  idle: "Your message",
  copied: "Copied. Paste it in the chat and send.",
  failed: "Couldn't copy it. Type this in the chat:",
};

/** The game cards and the wheel. Both write the Messenger message for you. */
export function Lobby() {
  const [picked, setPicked] = useState<number | null>(null);
  const [copy, setCopy] = useState<CopyState>("idle");
  const [angle, setAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [landed, setLanded] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const choice = picked === null ? null : choices[picked];

  useEffect(() => () => clearTimeout(timer.current), []);

  function pick(index: number | null) {
    setPicked(index);
    setCopy("idle");
  }

  function spin() {
    if (spinning) return;
    const index = Math.floor(Math.random() * choices.length);
    // Stop anywhere inside the slice, but not on its edge.
    const offset = (Math.random() - 0.5) * slice * 0.7;
    const stop = 360 - (index + 0.5) * slice + offset;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    pick(null);
    setLanded(null);
    setSpinning(true);
    setAngle((now) => (Math.floor(now / 360) + 6) * 360 + stop);
    timer.current = setTimeout(
      () => {
        setSpinning(false);
        setLanded(index);
        pick(index);
      },
      still ? 0 : spinSeconds * 1000 + 100,
    );
  }

  async function copyMessage(message: string) {
    try {
      await navigator.clipboard.writeText(message);
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
  }

  return (
    <>
      <section id="games" className={styles.games}>
        <h2 className={styles.title}>
          Our <span>games</span>
        </h2>
        <p className={styles.lead}>
          Tap a game and we&apos;ll write the message for you.
        </p>
        <ul className={styles.grid}>
          {choices.map(({ name, game }, index) => (
            <li key={name}>
              <button
                type="button"
                className={styles.card}
                aria-pressed={index === picked}
                onClick={() => pick(index === picked ? null : index)}
              >
                <span className={styles.picture}>
                  <GamePicture game={game} />
                </span>
                <span className={styles.badge} aria-hidden="true">
                  {index === picked ? "Picked" : "Play"}
                </span>
                <span className={styles.name}>{name}</span>
              </button>
            </li>
          ))}
        </ul>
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
        <div className={styles.wheelWrap}>
          <span className={styles.pointer} aria-hidden="true" />
          <div className={styles.rim}>
            <div
              className={styles.wheel}
              style={{
                transform: `rotate(${angle}deg)`,
                transitionDuration: `${spinSeconds}s`,
              }}
              aria-hidden="true"
            >
              {choices.map(({ name, game }, index) => (
                <span
                  key={name}
                  className={styles.slice}
                  style={{ transform: `rotate(${(index + 0.5) * slice}deg)` }}
                >
                  <span className={styles.prize}>
                    <GamePicture game={game} sizes="60px" />
                  </span>
                </span>
              ))}
            </div>
          </div>
          <button
            type="button"
            className={styles.hub}
            onClick={spin}
            aria-disabled={spinning}
            aria-label="Spin the wheel"
          >
            <Image src={crest} alt="" width={56} height={40} />
            Spin
          </button>
        </div>
        <p className={styles.result} aria-live="polite">
          {spinning && "Spinning..."}
          {landed !== null && `The wheel picked: ${choices[landed].name}`}
          {!spinning && landed === null && "Tap the middle to spin"}
        </p>
      </section>

      <div aria-live="polite">
        {choice && (
          <div className={styles.bar} data-message-bar>
            <p className={styles.message}>
              <span>{hints[copy]}</span>
              <strong>{choice.message}</strong>
            </p>
            <div className={styles.actions}>
              <MessengerButton
                small
                onClick={() => copyMessage(choice.message)}
              >
                Copy and open Messenger
              </MessengerButton>
              <button
                type="button"
                className={styles.clear}
                onClick={() => pick(null)}
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
