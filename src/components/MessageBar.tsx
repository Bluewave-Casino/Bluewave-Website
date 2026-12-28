"use client";

import { useState } from "react";
import type { Choice } from "@/lib/choices";
import { MessengerButton } from "./MessengerButton";
import { WhatsAppButton } from "./WhatsAppButton";
import styles from "./MessageBar.module.css";

const hints = {
  idle: "Your message is ready. Send it to play:",
  copied: "Copied. Paste it in the chat and send.",
  failed: "Couldn't copy it. Type this in the chat:",
};

/** The message for the picked game, with a button for each chat app. */
export function MessageBar({
  choice,
  onClear,
}: {
  choice: Choice | null;
  onClear: () => void;
}) {
  return (
    <div aria-live="polite">
      {choice && <Bar key={choice.name} choice={choice} onClear={onClear} />}
    </div>
  );
}

function Bar({ choice, onClear }: { choice: Choice; onClear: () => void }) {
  const [copy, setCopy] = useState<keyof typeof hints>("idle");

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(choice.message);
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
  }

  return (
    <div className={styles.bar} data-message-bar>
      <p className={styles.message}>
        <span>{hints[copy]}</span>
        <strong>{choice.message}</strong>
      </p>
      <div className={styles.actions}>
        <WhatsAppButton small message={choice.message}>
          Send on WhatsApp
        </WhatsAppButton>
        <MessengerButton small onClick={copyMessage}>
          Copy and open Messenger
        </MessengerButton>
        <button type="button" className={styles.clear} onClick={onClear}>
          Clear
        </button>
      </div>
    </div>
  );
}
