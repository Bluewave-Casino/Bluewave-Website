import { games, type Game } from "./site";

export type Choice = { name: string; game?: Game; message: string };

/** What a player can pick, and the message we write for each. */
export const choices: Choice[] = [
  ...games.map((game) => ({
    name: game.name,
    game,
    message: `Hi! I'd like to play ${game.name}.`,
  })),
  { name: "Another game", message: "Hi! Do you have any other games?" },
];
