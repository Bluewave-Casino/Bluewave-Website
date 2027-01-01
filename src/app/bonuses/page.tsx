import type { Metadata } from "next";
import { Calculator } from "@/components/Calculator";
import { Contacts } from "@/components/Contacts";
import { Offers } from "@/components/Offers";
import { cashoutRules, maximumFor, money } from "@/lib/cashout";
import { getContent } from "@/lib/content";
import styles from "../site.module.css";

export const metadata: Metadata = {
  title: "Bonuses and cashouts",
  description:
    "Sign-up and referral bonuses, free play, and the cashout rules at Blue Wave Gaming.",
};

export default async function Bonuses() {
  const { cashout, bonusPlay, freePlay } = await getContent();
  const { deposit, signUpBonus } = cashout;
  const load = deposit * (1 + signUpBonus / 100);
  const maximum = maximumFor(deposit, cashout);
  const made = bonusPlay.most > 0 ? (bonusPlay.most * 100) / bonusPlay.share : 200;

  return (
    <>
      <section className={styles.section}>
        <h1 className={styles.title}>Bonuses</h1>
        <Offers />
      </section>

      <section className={styles.section}>
        <h2 className={styles.title}>Cashout rules</h2>
        <dl className={styles.rules}>
          {cashoutRules(cashout).map(({ name, value, text }) => (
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
        {signUpBonus > 0 && (
          <p className={styles.note}>
            <b>Example with the {signUpBonus}% sign-up bonus:</b> you send{" "}
            {money(deposit)} and we load {money(load)}. You can cash out once
            you reach {money(load * cashout.minimum)}
            {maximum === "No maximum" ? ", with no maximum" : `, up to ${maximum}`}
            .
          </p>
        )}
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
        <h2 className={styles.title}>Bonus play</h2>
        <p className={styles.lead}>When you play with a bonus.</p>
        <dl className={styles.rules}>
          <div>
            <dt>You can cash out</dt>
            <dd>
              <b>{bonusPlay.share === 50 ? "Half" : `${bonusPlay.share}%`} of what you make</b>
            </dd>
          </div>
          <div>
            <dt>Maximum cashout</dt>
            <dd>
              <b>{bonusPlay.most > 0 ? money(bonusPlay.most) : "No maximum"}</b>
            </dd>
          </div>
        </dl>
        <p className={styles.note}>
          <b>Example:</b> you make {money(made)} and cash out{" "}
          {money((made * bonusPlay.share) / 100)}.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.title}>Free play</h2>
        <dl className={styles.rules}>
          {freePlay.map(({ reach, cashout: amount }, index) => (
            <div key={index}>
              <dt>Reach {reach} in the game</dt>
              <dd>
                <b>Cash out {amount}</b>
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
