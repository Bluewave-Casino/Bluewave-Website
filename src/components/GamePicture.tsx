import Image, { type StaticImageData } from "next/image";
import cashFrenzy from "@/assets/games/cash-frenzy.webp";
import cashMachine from "@/assets/games/cash-machine.webp";
import dragonFury from "@/assets/games/dragon-fury.webp";
import fireKirin from "@/assets/games/fire-kirin.webp";
import gameVault from "@/assets/games/game-vault.webp";
import juwa from "@/assets/games/juwa.webp";
import milkyWay from "@/assets/games/milky-way.webp";
import orionStars from "@/assets/games/orion-stars.webp";
import yolo777 from "@/assets/games/yolo-777.webp";
import crest from "@/assets/crest.webp";
import type { Game } from "@/lib/content";
import { GameArt, type ArtName } from "./GameArt";
import styles from "./GamePicture.module.css";

/** Pictures that come with the site, so they load fastest. */
const pictures: Record<string, StaticImageData | undefined> = {
  "cash-frenzy.webp": cashFrenzy,
  "cash-machine.webp": cashMachine,
  "dragon-fury.webp": dragonFury,
  "fire-kirin.webp": fireKirin,
  "game-vault.webp": gameVault,
  "juwa.webp": juwa,
  "milky-way.webp": milkyWay,
  "orion-stars.webp": orionStars,
  "yolo-777.webp": yolo777,
};

/** Games we drew ourselves, in GameArt.tsx. */
const drawings: Record<string, ArtName | undefined> = {
  "juwa-2.webp": "jewels",
  "game-room-777.webp": "roulette",
};

/** A square game picture, or the Blue Wave crest when there is no game. */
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

  const drawing = drawings[game.image];
  if (drawing) return <GameArt className={styles.picture} name={drawing} />;

  const picture = pictures[game.image];
  return (
    <Image
      className={styles.picture}
      style={{ background: game.color }}
      alt=""
      sizes={sizes}
      // Added on the super admin site, which already made it small.
      {...(picture
        ? { src: picture }
        : { src: `/pictures/${game.image}`, width: 512, height: 512, unoptimized: true })}
    />
  );
}
