import type { Game } from "@/lib/site";
import { GamePicture } from "./GamePicture";
import styles from "./PlayingCard.module.css";

export function PlayingCard({ game }: { game: Game }) {
  return (
    <span className={styles.card}>
      <span className={styles.face}>
        <GamePicture game={game} />
      </span>
      <span className={styles.name}>{game.name}</span>
    </span>
  );
}
