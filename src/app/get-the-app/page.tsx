import type { Metadata } from "next";
import { GetApp } from "@/components/GetApp";
import styles from "../site.module.css";

export const metadata: Metadata = {
  title: "Get the app",
  description: "Chat with Blue Wave Gaming on your Android phone or iPhone.",
};

export default function GetTheApp() {
  return (
    <section className={styles.section}>
      <h1 className={styles.title}>Get the app</h1>
      <p className={styles.lead}>
        Chat with us, spin the free wheel and know when we reply.
      </p>
      <GetApp />
      <p className={styles.note}>
        <b>Only get it here.</b> We&apos;re not on Google Play or the App Store,
        so an app with our name there isn&apos;t ours.
      </p>
    </section>
  );
}
