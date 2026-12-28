import type { Game } from "./content";

export type Choice = { name: string; game?: Game; message: string };

/** What a player can pick, and the message we write for each. */
export const choicesFrom = (games: Game[]): Choice[] => [
  ...games.map((game) => ({
    name: game.name,
    game,
    message: `Hi! I'd like to play ${game.name}.`,
  })),
  { name: "Another game", message: "Hi! Do you have any other games?" },
];
