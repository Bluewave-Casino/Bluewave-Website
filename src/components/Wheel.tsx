"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import crest from "@/assets/crest.webp";
import { choices } from "@/lib/choices";
import { GamePicture } from "./GamePicture";
import styles from "./Wheel.module.css";

const slice = 360 / choices.length;
const spinSeconds = 4;
const lights = Array.from({ length: 24 }, (_, i) => i * 15);
const suits = ["♦", "♥", "♣", "♠"];
const burst = Array.from({ length: 20 }, (_, i) => ({
  angle: i * 18,
  far: i % 2 ? 210 : 150,
  suit: suits[i % 4],
}));

/** Picks a game at random. Calls `onPick` with null when a spin starts. */
export function Wheel({ onPick }: { onPick: (index: number | null) => void }) {
  const [angle, setAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [landed, setLanded] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function spin() {
    if (spinning) return;
    const index = Math.floor(Math.random() * choices.length);
    // Stop anywhere inside the slice, but not on its edge.
    const offset = (Math.random() - 0.5) * slice * 0.7;
    const stop = 360 - (index + 0.5) * slice + offset;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    onPick(null);
    setLanded(null);
    setSpinning(true);
    setAngle((now) => (Math.floor(now / 360) + 6) * 360 + stop);
    timer.current = setTimeout(
      () => {
        setSpinning(false);
        setLanded(index);
        onPick(index);
      },
      still ? 0 : spinSeconds * 1000 + 100,
    );
  }

  return (
    <div className={styles.box}>
      <div className={styles.wheelWrap} data-spinning={spinning || undefined}>
        <span className={styles.pointer} aria-hidden="true" />
        <div className={styles.rim}>
          {lights.map((turn) => (
            <span
              key={turn}
              className={styles.light}
              style={{ transform: `rotate(${turn}deg)` }}
              aria-hidden="true"
            />
          ))}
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
        {landed !== null && (
          <span className={styles.burst} aria-hidden="true">
            {burst.map(({ angle: way, far, suit }) => (
              <span
                key={way}
                style={{
                  ["--way" as string]: `${way}deg`,
                  ["--far" as string]: `${far}px`,
                }}
              >
                {suit}
              </span>
            ))}
          </span>
        )}
      </div>
      <p className={styles.result} aria-live="polite">
        {spinning && "Spinning..."}
        {landed !== null && (
          <>
            You got <b>{choices[landed].name}</b>
          </>
        )}
        {!spinning && landed === null && "Tap the middle to spin"}
      </p>
    </div>
  );
}
