import type { Metadata, Viewport } from "next";
import { Saira } from "next/font/google";
import "./globals.css";

const saira = Saira({
  variable: "--font-saira",
  subsets: ["latin"],
  axes: ["wdth"],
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
    <html lang="en" className={saira.variable}>
      <body>{children}</body>
    </html>
  );
}
