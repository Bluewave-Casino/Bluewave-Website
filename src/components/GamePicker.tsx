"use client";

import { useState } from "react";
import { games, type Game } from "@/lib/site";
import { GamePicture } from "./GamePicture";
import { Icon } from "./Icon";
import { MessengerButton } from "./MessengerButton";
import styles from "./GamePicker.module.css";

const choices: { name: string; game?: Game; message: string }[] = [
  ...games.map((game) => ({
    name: game.name,
    game,
    message: `Hi! I'd like to play ${game.name}.`,
  })),
  { name: "Another game", message: "Hi! Do you have any other games?" },
];

type CopyState = "idle" | "copied" | "failed";

const hints: Record<CopyState, string> = {
  idle: "Your message",
  copied: "Copied. Paste it in the chat and send.",
  failed: "Couldn't copy it. Type this in the chat:",
};

/** The game lobby, plus a bar that writes the Messenger message for you. */
export function GamePicker() {
  const [picked, setPicked] = useState<number | null>(null);
  const [copy, setCopy] = useState<CopyState>("idle");
  const choice = picked === null ? null : choices[picked];

  function pick(index: number | null) {
    setPicked(index === picked ? null : index);
    setCopy("idle");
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
      <ul className={styles.grid}>
        {choices.map(({ name, game }, index) => (
          <li key={name}>
            <button
              type="button"
              className={styles.choice}
              aria-pressed={index === picked}
              onClick={() => pick(index)}
            >
              <GamePicture game={game} />
              <span className={styles.label}>
                <span className={styles.name}>{name}</span>
                <Icon name={index === picked ? "check" : "chat"} size={20} />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div aria-live="polite">
        {choice && (
          <div className={styles.bar}>
            <div className={styles.barInner}>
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
          </div>
        )}
      </div>
    </>
  );
}
