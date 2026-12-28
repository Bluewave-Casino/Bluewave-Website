"use client";

import { BrandLogo } from "./BrandLogo";
import { useContent } from "./ContentProvider";
import styles from "./MessengerButton.module.css";

/** Opens a WhatsApp chat. `message` is typed in for the player. */
export function WhatsAppButton({
  children = "Chat on WhatsApp",
  small = false,
  message,
}: {
  children?: string;
  small?: boolean;
  message?: string;
}) {
  const { whatsapp } = useContent().contact;

  return (
    <a
      className={`${styles.button} ${styles.whatsapp} ${small ? styles.small : styles.large}`}
      href={
        message
          ? `${whatsapp}?text=${encodeURIComponent(message)}`
          : whatsapp
      }
      target="_blank"
      rel="noopener"
    >
      <BrandLogo name="whatsapp" size={small ? 18 : 22} plain />
      {children}
    </a>
  );
}
