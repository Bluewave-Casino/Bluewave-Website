import Image from "next/image";
import crest from "@/assets/crest.webp";
import type { Game } from "@/lib/site";
import { GameArt } from "./GameArt";
import styles from "./GamePicture.module.css";

/** A square game picture: its image, its drawing, or the Blue Wave crest. */
export function GamePicture({
  game,
  sizes = "(max-width: 700px) 31vw, 180px",
}: {
  game?: Game;
  sizes?: string;
}) {
  if (!game) {
    return (
      <span className={`${styles.picture} ${styles.crest}`}>
        <Image src={crest} alt="" sizes={sizes} />
      </span>
    );
  }

  if (!game.image) {
    return <GameArt className={styles.picture} name={game.art} />;
  }

  return (
    <Image
      className={styles.picture}
      style={{ background: game.color }}
      src={game.image}
      alt=""
      sizes={sizes}
    />
  );
}
