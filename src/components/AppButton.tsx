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
      onClick={(event) =>
        event.currentTarget.closest<HTMLElement>("[popover]")?.hidePopover()
      }
    >
      <Icon name="download" size={small ? 18 : 22} />
      Download app
    </Link>
  );
}
