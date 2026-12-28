import type { Metadata } from "next";
import { Calculator } from "@/components/Calculator";
import { Contacts } from "@/components/Contacts";
import { Offers } from "@/components/Offers";
import { cashoutRules, freePlay } from "@/lib/site";
import styles from "../site.module.css";

export const metadata: Metadata = {
  title: "Bonuses and cashouts",
  description:
    "Sign-up and referral bonuses, free play, and the cashout rules at Blue Wave Gaming.",
};

export default function Bonuses() {
  return (
    <>
      <section className={styles.section}>
        <h1 className={styles.title}>Bonuses</h1>
        <Offers />
      </section>

      <section className={styles.section}>
        <h2 className={styles.title}>Cashout rules</h2>
        <dl className={styles.rules}>
          {cashoutRules.map(({ name, value, text }) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>
                <b>{value}</b>
                {text}
              </dd>
            </div>
          ))}
        </dl>
        <p className={styles.note}>
          <b>Deposit</b> is the money you send us. <b>Loaded amount</b> is what
          we put in your game.
        </p>
        <p className={styles.note}>
          <b>Example with the 50% sign-up bonus:</b> you send $20 and we load
          $30. You can cash out once you reach $90, up to $240.
        </p>
      </section>

      <section id="calculator" className={styles.section}>
        <h2 className={styles.title}>Cashout calculator</h2>
        <p className={styles.lead}>
          Type your deposit and the amount loaded in your game.
        </p>
        <Calculator />
        <p className={styles.note}>
          These are the limits, not a promise that you will win.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.title}>Free play</h2>
        <dl className={styles.rules}>
          {freePlay.map(({ reach, cashout }) => (
            <div key={reach}>
              <dt>Reach {reach} in the game</dt>
              <dd>
                <b>Cash out {cashout}</b>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.section}>
        <h2 className={styles.title}>Ask about a bonus</h2>
        <Contacts />
        <p className={styles.note}>
          18+ only. Winning is never certain, so only play with money you can
          afford to lose. For help, call{" "}
          <a href="tel:18004262537">1-800-GAMBLER</a>.
        </p>
      </section>
    </>
  );
}
