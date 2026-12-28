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
import type { BrandName } from "@/components/BrandLogo";

/**
 * Opens a chat with the Blue Edge Casino page: https://m.me/ and the page id.
 * While this is empty, the buttons say the link is coming soon.
 */
export const messengerUrl: string = "https://m.me/61588853343099";

/** Your WhatsApp link: https://wa.me/ and the number with its country code. */
export const whatsappUrl = "https://wa.me/15804400627";

/** Every way to reach you, in the order the cards appear. */
export const contacts: {
  label: string;
  detail: string;
  /** The buttons. Tapping the card opens the first one. */
  links: { action: string; url: string }[];
  logo: BrandName;
}[] = [
  {
    label: "Messenger",
    detail: "Our main chat",
    // The Facebook account's own chat, not the page's.
    links: [{ action: "Message", url: "https://m.me/61593578620332" }],
    logo: "messenger",
  },
  {
    label: "WhatsApp",
    detail: "+1 (580) 440-0627",
    links: [{ action: "Chat", url: whatsappUrl }],
    logo: "whatsapp",
  },
  {
    label: "Facebook page",
    detail: "Blue Edge Casino",
    links: [
      { action: "Message", url: messengerUrl },
      {
        action: "Visit",
        url: "https://www.facebook.com/profile.php?id=61588853343099",
      },
    ],
    logo: "facebook",
  },
  {
    label: "Backup Facebook",
    detail: "If you can't reach our main account",
    links: [
      {
        action: "Visit",
        url: "https://www.facebook.com/profile.php?id=61596539992861",
      },
    ],
    logo: "facebook",
  },
];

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

/** The big offers on the home page and the bonuses page. */
export const offers = [
  {
    figure: "50%",
    title: "Sign-up bonus",
    text: "Extra when you join us.",
  },
  {
    figure: "50%",
    title: "Referral bonus",
    text: "Bring a friend and get 50% of what they deposit.",
  },
  {
    figure: "No limit",
    title: "Unlimited cashout",
    text: "When you deposit more than $50.",
  },
];

/**
 * The numbers the cashout calculator uses. If you change them, also change the
 * offers, the rules, the cashout question and the example on the bonuses page.
 */
export const rates = {
  /** Times the loaded amount. */
  minimum: 3,
  /** Times the deposit. */
  maximum: 12,
  /** Deposits above this many dollars have no maximum. */
  noMaximumOver: 50,
};

export const cashoutRules = [
  {
    name: "Minimum cashout",
    value: "3x",
    text: "the loaded amount",
  },
  {
    name: "Maximum cashout",
    value: "12x",
    text: "your deposit",
  },
  {
    name: "Deposit more than $50",
    value: "No maximum",
    text: "on cashouts",
  },
];

export const freePlay = [
  { reach: "40", cashout: "$10" },
  { reach: "80", cashout: "$20" },
];

/** The moving line at the very top of the page. */
export const news = [
  "🌊 Welcome to Blue Wave Gaming",
  "🎁 50% sign-up bonus",
  "💬 Message us on Messenger or WhatsApp",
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
      "Use the Messenger buttons and the contact links on this site. They open our own accounts. Other Facebook profiles can have similar names, so don't search for us by name.",
  },
  {
    question: "How do cashouts work?",
    answer:
      "The minimum cashout is 3x the amount we load in your game. The maximum is 12x your deposit, and there is no maximum when you deposit more than $50. Free play has its own amounts. See the Bonuses page.",
  },
  {
    question: "What if my game isn't listed?",
    answer: "Send us a message and ask. We'll tell you if we can offer it.",
  },
];
