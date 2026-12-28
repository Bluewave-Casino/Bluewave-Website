import type { Metadata } from "next";
import { Lobby } from "@/components/Lobby";

export const metadata: Metadata = {
  title: "Games",
  description: "Pick a game or spin the wheel, and we write the message for you.",
};

export default function Games() {
  return <Lobby />;
}
