import { messengerUrl } from "@/lib/site";
import { BrandLogo } from "./BrandLogo";
import styles from "./MessengerButton.module.css";

type Props = {
  children?: string;
  small?: boolean;
  onClick?: () => void;
};

export function MessengerButton({
  children = "Message us on Messenger",
  small = false,
  onClick,
}: Props) {
  const size = small ? styles.small : styles.large;

  if (!messengerUrl) {
    return (
      <span className={`${styles.pending} ${size}`}>
        Messenger link coming soon
      </span>
    );
  }

  return (
    <a
      className={`${styles.button} ${size}`}
      href={messengerUrl}
      target="_blank"
      rel="noopener"
      onClick={onClick}
    >
      <BrandLogo name="messenger" size={small ? 18 : 22} plain />
      {children}
    </a>
  );
}
