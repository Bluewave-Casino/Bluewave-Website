import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { GetApp } from "@/components/GetApp";
import styles from "../../site.module.css";

const title = "A friend invited you";
const description =
  "Get the Blue Wave app for Android or iPhone. Your invite code is added for you. 18+ only.";

export const metadata: Metadata = {
  title,
  description,
  // What Messenger and WhatsApp show under the link.
  openGraph: { title: `${title} to Blue Wave Gaming`, description },
  robots: { index: false },
};

/** A player's invite link. The app makes these links. */
export default function Invite({ params }: PageProps<"/invite/[code]">) {
  return (
    <section className={styles.section}>
      <Suspense fallback={<div style={{ minHeight: "70vh" }} />}>
        {params.then(({ code }) => {
          if (!/^[a-z0-9]{3,12}$/i.test(code)) notFound();
          return <GetApp heading="h1" invite={code.toUpperCase()} />;
        })}
      </Suspense>
      <p className={styles.note}>
        <b>Already have the app?</b> Your friend&apos;s code also works in the
        app, under Bonuses, for 7 days after you join.
      </p>
    </section>
  );
}
