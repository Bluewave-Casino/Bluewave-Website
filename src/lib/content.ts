import { cacheLife } from "next/cache";
import type { BrandName } from "@/components/BrandLogo";
import builtIn from "./content.json";

export type Game = {
  name: string;
  /** A file name. See GamePicture.tsx. */
  image: string;
  /** Shows behind a picture that has a see-through background. */
  color: string;
};

export type Content = {
  contact: {
    /** The "Message us" buttons. The Messenger card has its own link. */
    messenger: string;
    whatsapp: string;
    cards: {
      label: string;
      detail: string;
      logo: BrandName;
      /** The buttons. Tapping the card opens the first one. */
      links: { action: string; url: string }[];
    }[];
  };
  games: Game[];
  offers: { figure: string; title: string; text: string }[];
  cashout: {
    /** Times the loaded amount. */
    minimum: number;
    /** Times the deposit. */
    maximum: number;
    /** Deposits above this many dollars have no maximum. */
    noMaximumOver: number;
    /** Percent, for the example on the bonuses page. */
    signUpBonus: number;
    /** What the calculator starts with. */
    deposit: number;
    load: number;
  };
  /** Percent of what a player makes with a bonus, and the most in dollars. 0 is no limit. */
  bonusPlay: { share: number; most: number };
  /** "next" is the percent of every deposit after a friend's first one. */
  referrals: { on: boolean; next?: number };
  freePlay: { reach: string; cashout: string }[];
  news: { text: string }[];
  steps: { title: string; text: string; chat?: string }[];
  questions: { question: string; answer: string }[];
};

/**
 * Everything the super admin site can change. It comes from the database, at
 * most a minute old. Without CONTENT_URL, such as while building, it comes from
 * content.json.
 */
export async function getContent(): Promise<Content> {
  "use cache";
  // Next.js needs the 5 minutes (300) to keep page changes instant.
  cacheLife({ stale: 300, revalidate: 60 });

  const url = process.env.CONTENT_URL;
  if (!url) return builtIn as Content;

  // An error here is fine: players keep seeing the last page that worked.
  const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
  if (!response.ok) throw new Error(`Content: ${response.status}`);
  const rows: { key: string; value: unknown }[] = await response.json();
  return { ...builtIn, ...Object.fromEntries(rows.map((row) => [row.key, row.value])) } as Content;
}
