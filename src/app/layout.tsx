import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Manrope } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import crest from "@/assets/crest.webp";
import logo from "@/assets/logo.webp";
import { BrandLogo } from "@/components/BrandLogo";
import { ContentProvider } from "@/components/ContentProvider";
import { Icon } from "@/components/Icon";
import { Marquee } from "@/components/Marquee";
import { MessengerButton } from "@/components/MessengerButton";
import { NavLinks, type NavItem } from "@/components/NavLinks";
import { getContent } from "@/lib/content";
import "./globals.css";
import styles from "./site.module.css";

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
  title: { default: "Blue Wave Gaming", template: "%s | Blue Wave Gaming" },
  description:
    "Casino games through Messenger and WhatsApp, for players in the USA. 18+ only.",
};

export const viewport: Viewport = {
  themeColor: "#040817",
};

const menu: NavItem[] = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/contact", label: "Contact us", icon: "chat" },
  { href: "/games", label: "Games", icon: "games" },
  { href: "/bonuses", label: "Bonuses", icon: "gift" },
  { href: "/get-the-app", label: "Get the app", icon: "download" },
  { href: "/how-to-play", label: "How to play", icon: "steps", heading: "Help" },
  { href: "/questions", label: "Questions", icon: "questions" },
];

const tabs: NavItem[] = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/games", label: "Games", icon: "games" },
  { href: "/contact", label: "Contact", icon: "phone" },
];

function Brand() {
  return (
    <Link className={styles.brand} href="/">
      <span className={styles.mark}>
        <Image src={crest} alt="" width={40} height={29} />
      </span>
      <span>
        Blue<b>wave</b>
      </span>
    </Link>
  );
}

function Menu() {
  return (
    <>
      <nav className={styles.menu} aria-label="Main">
        <NavLinks items={menu} />
      </nav>
      <div className={styles.menuFoot}>
        <MessengerButton small>Message us</MessengerButton>
        <p>18+ only. USA players only.</p>
      </div>
    </>
  );
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { contact, games, cashout, news } = await getContent();

  return (
    <html
      lang="en"
      className={`${bebas.variable} ${manrope.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <ContentProvider value={{ contact, games, cashout }}>
          {/* Covers the page for a moment, then fades by itself. */}
          <div className={styles.loader} aria-hidden="true">
            <span />
            <Image src={logo} alt="" sizes="150px" preload />
          </div>

          <Marquee className={styles.news} seconds={40}>
            {news.map(({ text }, index) => (
              <span key={index}>
                {text.replace("{games}", String(games.length))}
              </span>
            ))}
          </Marquee>

          <header className={styles.header}>
            <button
              type="button"
              className={styles.burger}
              popoverTarget="menu"
              aria-label="Menu"
            >
              <Icon name="menu" />
            </button>
            <Brand />
            <div className={styles.headerActions}>
              <Link className={styles.ghost} href="/contact">
                Contact us
              </Link>
              <MessengerButton small>Message us</MessengerButton>
            </div>
          </header>

          {/* Phone and tablet: opens from the menu button */}
          <div id="menu" popover="auto" className={styles.drawer}>
            <Menu />
          </div>

          <div className={styles.layout}>
            <aside className={styles.sidebar}>
              <Menu />
            </aside>

            <main className={styles.main}>{children}</main>
          </div>

          <footer className={styles.footer}>
            <Brand />
            <nav aria-label="Footer">
              <Link href="/contact">Contact us</Link>
              <Link href="/games">Games</Link>
              <Link href="/bonuses">Bonuses</Link>
              <Link href="/get-the-app">Get the app</Link>
              <Link href="/how-to-play">How to play</Link>
              <Link href="/questions">Questions</Link>
              <Link href="/questions#play-responsibly">Play responsibly</Link>
            </nav>
            <p>© 2026 Blue Wave Gaming, 18+</p>
          </footer>

          <a
            className={styles.chat}
            href={contact.messenger}
            target="_blank"
            rel="noopener"
            aria-label="Chat on Messenger"
          >
            <BrandLogo name="messenger" size={30} plain />
          </a>

          <nav className={styles.tabs} aria-label="Quick links">
            <NavLinks items={tabs} />
            <a
              className={styles.messageTab}
              href={contact.messenger}
              target="_blank"
              rel="noopener"
            >
              <BrandLogo name="messenger" plain />
              Message
            </a>
          </nav>
        </ContentProvider>
      </body>
    </html>
  );
}
