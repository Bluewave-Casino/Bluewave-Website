import type { Metadata, Viewport } from "next";
import { Figtree, Saira } from "next/font/google";
import "./globals.css";

const saira = Saira({
  variable: "--font-saira",
  subsets: ["latin"],
  axes: ["wdth"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Blue Wave Gaming",
  description:
    "Casino games through Facebook Messenger, for players in the USA. 18+ only.",
};

export const viewport: Viewport = {
  themeColor: "#03101f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${saira.variable} ${figtree.variable}`}>
      <body>{children}</body>
    </html>
  );
}
