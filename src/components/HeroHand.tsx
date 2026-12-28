import Image from "next/image";
import logo from "@/assets/logo.webp";
import { games } from "@/lib/site";
import { PlayingCard } from "./PlayingCard";
import styles from "./HeroHand.module.css";

const names = ["Game Vault", "Juwa", "Cash Machine", "Fire Kirin", "Milky Way"];
const hand = games.filter((game) => names.includes(game.name));

/** The logo on the table with a hand of game cards fanned out behind it. */
export function HeroHand() {
  return (
    <div className={styles.table}>
      <div aria-hidden="true">
        {hand.map((card, index) => (
          <div
            key={card.name}
            className={styles.card}
            style={{ "--turn": `${(index - (hand.length - 1) / 2) * 19}deg` } as React.CSSProperties}
          >
            <PlayingCard game={card} />
          </div>
        ))}
      </div>
      <Image
        className={styles.logo}
        src={logo}
        alt="Blue Wave Gaming"
        sizes="(max-width: 700px) 50vw, 240px"
        preload
      />
      {/* The house rule, printed on the felt in an arc like a real table. */}
      <svg className={styles.rule} viewBox="0 0 560 120">
        <path className={styles.printed} d="M12 8 Q280 108 548 8" />
        <path id="rule-arc" fill="none" d="M12 42 Q280 142 548 42" />
        <text textAnchor="middle">
          <textPath href="#rule-arc" startOffset="50%">
            Players must be 18 or older and in the USA
          </textPath>
        </text>
      </svg>
    </div>
  );
}
