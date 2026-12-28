import type { Content } from "./content";

export const money = (amount: number) =>
  amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  });

/** The most a player can cash out from a deposit. */
export const maximumFor = (deposit: number, rates: Content["cashout"]) =>
  deposit > rates.noMaximumOver ? "No maximum" : money(deposit * rates.maximum);

export const cashoutRules = (rates: Content["cashout"]) => [
  { name: "Minimum cashout", value: `${rates.minimum}x`, text: "the loaded amount" },
  { name: "Maximum cashout", value: `${rates.maximum}x`, text: "your deposit" },
  {
    name: `Deposit more than ${money(rates.noMaximumOver)}`,
    value: "No maximum",
    text: "on cashouts",
  },
];
