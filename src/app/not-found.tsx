import type { Metadata } from "next";
import Link from "next/link";
import styles from "./site.module.css";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className={styles.section}>
      <h1 className={styles.title}>Page not found</h1>
      <p className={styles.lead}>
        This page moved or never existed. Go to the{" "}
        <Link href="/">home page</Link>, see the{" "}
        <Link href="/games">games</Link> or{" "}
        <Link href="/contact">message us</Link>.
      </p>
    </section>
  );
}
