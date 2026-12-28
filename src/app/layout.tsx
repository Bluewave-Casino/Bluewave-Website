import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Manrope } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Blue Wave Gaming",
  description:
    "Casino games through Facebook Messenger, for players in the USA. 18+ only.",
};

export const viewport: Viewport = {
  themeColor: "#040817",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bebas.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
