import type { Metadata } from "next";
import { Contacts } from "@/components/Contacts";
import styles from "../site.module.css";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Reach Blue Wave Gaming on Messenger, Facebook or WhatsApp.",
};

export default function Contact() {
  return (
    <section className={styles.section}>
      <h1 className={styles.title}>Contact us</h1>
      <p className={styles.lead}>
        Message us on Messenger or WhatsApp and we&apos;ll help you get set up.
      </p>
      <Contacts />
      <p className={styles.note}>
        <b>Use the links on this page.</b> Other profiles can have similar
        names, so don&apos;t search for us by name.
      </p>
    </section>
  );
}
