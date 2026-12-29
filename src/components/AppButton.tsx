"use client";

import Link from "next/link";
import { Icon } from "./Icon";
import styles from "./MessengerButton.module.css";

/** Goes to the app page, which shows the right steps for each phone. */
export function AppButton({ small = false }: { small?: boolean }) {
  return (
    <Link
      className={`${styles.button} ${small ? styles.small : styles.large}`}
      href="/get-the-app"
      onClick={({ currentTarget: link }) => {
        // It can be in the side menu or in a popup.
        link.closest<HTMLElement>("[popover]")?.hidePopover();
        link.closest("dialog")?.close();
      }}
    >
      <Icon name="download" size={small ? 18 : 22} />
      Download app
    </Link>
  );
}
