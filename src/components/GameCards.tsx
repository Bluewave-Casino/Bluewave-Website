import { choicesFrom } from "@/lib/choices";
import { useContent } from "./ContentProvider";
import { GamePicture } from "./GamePicture";
import styles from "./Lobby.module.css";

/** Cards to pick a game from. Shows the first `count`, or all of them. */
export function GameCards({
  picked,
  onPick,
  count,
}: {
  picked: number | null;
  onPick: (index: number | null) => void;
  count?: number;
}) {
  const choices = choicesFrom(useContent().games);

  return (
    <ul className={styles.grid}>
      {choices.slice(0, count).map(({ name, game }, index) => (
        <li key={name}>
          <button
            type="button"
            className={styles.card}
            aria-pressed={index === picked}
            onClick={() => onPick(index === picked ? null : index)}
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
  );
}
