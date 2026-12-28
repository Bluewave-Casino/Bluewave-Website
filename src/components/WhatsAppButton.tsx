import { whatsappUrl } from "@/lib/site";
import { BrandLogo } from "./BrandLogo";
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
  return (
    <a
      className={`${styles.button} ${styles.whatsapp} ${small ? styles.small : styles.large}`}
      href={
        message
          ? `${whatsappUrl}?text=${encodeURIComponent(message)}`
          : whatsappUrl
      }
      target="_blank"
      rel="noopener"
    >
      <BrandLogo name="whatsapp" size={small ? 18 : 22} plain />
      {children}
    </a>
  );
}
