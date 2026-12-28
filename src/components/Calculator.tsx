"use client";

import { useState } from "react";
import { rates } from "@/lib/site";
import { MessengerButton } from "./MessengerButton";
import { WhatsAppButton } from "./WhatsAppButton";
import styles from "./Calculator.module.css";

const largest = 100000;

/** The typed amount in dollars, or null when it can't be used. */
function read(typed: string) {
  const amount = Math.round(Number(typed) * 100) / 100;
  return amount > 0 && amount <= largest ? amount : null;
}

const money = (amount: number) =>
  amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  });

function Amount({
  id,
  label,
  value,
  onChange,
  error,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  /** The id of the note that says what is wrong. */
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <div className={styles.amount}>
        <span aria-hidden="true">$</span>
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min="0"
          max={largest}
          step="any"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={error !== undefined}
          aria-describedby={error}
        />
      </div>
    </div>
  );
}

/** Shows the cashout limits for a deposit and the amount loaded in the game. */
export function Calculator() {
  const [depositText, setDepositText] = useState("20");
  const [loadText, setLoadText] = useState("22");
  const deposit = read(depositText);
  const load = read(loadText);
  // We never load less than the player sends.
  const tooLow = deposit !== null && load !== null && load < deposit;

  let maximum = "–";
  if (deposit !== null) {
    maximum =
      deposit > rates.noMaximumOver
        ? "No maximum"
        : money(deposit * rates.maximum);
  }

  return (
    <div className={styles.frame}>
      <div className={styles.calculator}>
        <div className={styles.pair}>
          <Amount
            id="deposit"
            label="Your deposit"
            value={depositText}
            onChange={setDepositText}
          />
          <Amount
            id="load"
            label="In-game load"
            value={loadText}
            onChange={setLoadText}
            error={tooLow ? "load-note" : undefined}
          />
          <p id="load-note" className={styles.note} aria-live="polite">
            {tooLow &&
              `The in-game load can't be less than your ${money(deposit)} deposit.`}
          </p>
        </div>

        <dl className={`${styles.pair} ${styles.results}`} aria-live="polite">
          <div>
            <dt>Minimum cashout</dt>
            <dd>{load === null || tooLow ? "–" : money(load * rates.minimum)}</dd>
          </div>
          <div>
            <dt>Maximum cashout</dt>
            <dd>{maximum}</dd>
          </div>
        </dl>

        <div className={styles.actions}>
          <WhatsAppButton
            small
            message={
              deposit === null
                ? undefined
                : `Hi! I'd like to deposit ${money(deposit)} and play.`
            }
          >
            Start on WhatsApp
          </WhatsAppButton>
          <MessengerButton small>Start on Messenger</MessengerButton>
        </div>
      </div>
    </div>
  );
}
