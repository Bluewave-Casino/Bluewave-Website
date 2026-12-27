import { messengerUrl } from "@/lib/site";
import styles from "./MessengerButton.module.css";

export function MessengerButton() {
  if (!messengerUrl) {
    return <span className={styles.pending}>Messenger link coming soon</span>;
  }

  return (
    <a className={styles.button} href={messengerUrl}>
      Message us on Messenger
    </a>
  );
}
