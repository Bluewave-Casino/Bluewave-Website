"use client";

import { BrandLogo } from "./BrandLogo";
import { useContent } from "./ContentProvider";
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
  const { messenger } = useContent().contact;
  const size = small ? styles.small : styles.large;

  return (
    <a
      className={`${styles.button} ${size}`}
      href={messenger}
      target="_blank"
      rel="noopener"
      onClick={onClick}
    >
      <BrandLogo name="messenger" size={small ? 18 : 22} plain />
      {children}
    </a>
  );
}
