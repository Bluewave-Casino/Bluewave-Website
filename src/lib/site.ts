import type { StaticImageData } from "next/image";
import cashFrenzy from "@/assets/games/cash-frenzy.webp";
import cashMachine from "@/assets/games/cash-machine.webp";
import dragonFury from "@/assets/games/dragon-fury.webp";
import fireKirin from "@/assets/games/fire-kirin.webp";
import gameVault from "@/assets/games/game-vault.webp";
import juwa from "@/assets/games/juwa.webp";
import milkyWay from "@/assets/games/milky-way.webp";
import orionStars from "@/assets/games/orion-stars.webp";
import yolo777 from "@/assets/games/yolo-777.webp";
import type { ArtName } from "@/components/GameArt";

/**
 * Your Facebook Messenger link, for example "https://m.me/your-page-name".
 * While this is empty, the buttons say the link is coming soon.
 */
export const messengerUrl: string = "https://m.me/61593578620332";

export type Game = {
  name: string;
  art: ArtName;
  image?: StaticImageData;
  /** Shows behind an image that has a see-through background. */
  color?: string;
};

/**
 * The games on the site. A card shows `image`, or the `art` drawing from
 * GameArt.tsx when there is no image.
 */
export const games: Game[] = [
  { name: "Fire Kirin", art: "flame", image: fireKirin },
  { name: "Game Vault", art: "vault", image: gameVault },
  { name: "Juwa", art: "jewel", image: juwa },
  {
    name: "Orion Stars",
    art: "stars",
    image: orionStars,
    color: "#1c0f45",
  },
  {
    name: "Cash Machine",
    art: "slots",
    image: cashMachine,
    color: "#4a1080",
  },
  { name: "Milky Way", art: "galaxy", image: milkyWay },
  {
    name: "Dragon Fury",
    art: "dragon",
    image: dragonFury,
    color: "#14306e",
  },
  {
    name: "Yolo 777",
    art: "sevens",
    image: yolo777,
    color: "#6d1145",
  },
  { name: "Juwa 2.0", art: "jewels" },
  {
    name: "Cash Frenzy",
    art: "chips",
    image: cashFrenzy,
    color: "#3a0a63",
  },
  { name: "Game Room 777", art: "roulette" },
];

/** The moving line at the very top of the page. */
export const news = [
  "🌊 Welcome to Blue Wave Gaming",
  "💬 Play through Facebook Messenger",
  `🎰 ${games.length} games to choose from`,
  "🎡 Can't choose? Spin the wheel",
  "🔞 18+ and USA players only",
];

/** `chat` is an example message shown on the card. */
export const steps: { title: string; text: string; chat?: string }[] = [
  {
    title: "Pick your game",
    text: "Tap it, and we write the message for you.",
  },
  {
    title: "Send it on Messenger",
    text: "Paste the message into our Facebook chat and send it.",
    chat: "Hi! I'd like to play Fire Kirin.",
  },
  {
    title: "Get set up and play",
    text: "We reply in the same chat and help you get started.",
    chat: "Welcome! I'll help you get set up.",
  },
];

export const questions = [
  {
    question: "Who can play?",
    answer:
      "Players in the USA who are 18 or older. If your state sets a higher age, that age applies.",
  },
  {
    question: "Do I need to download anything to contact you?",
    answer:
      "No. Everything starts in Facebook Messenger, on your phone or your computer.",
  },
  {
    question: "How do I know I'm talking to the real Blue Wave?",
    answer:
      "Use the Messenger buttons on this site. They open our own chat. Other Facebook profiles can have similar names, so don't search for us by name.",
  },
  {
    question: "What if my game isn't listed?",
    answer: "Send us a message and ask. We'll tell you if we can offer it.",
  },
];
