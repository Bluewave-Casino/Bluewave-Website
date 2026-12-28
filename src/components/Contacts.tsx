import { contacts } from "@/lib/site";
import { BrandLogo } from "./BrandLogo";
import styles from "./Contacts.module.css";

/** Every way to reach you, as cards that open the chat or the account. */
export function Contacts() {
  return (
    <ul className={styles.contacts}>
      {contacts.map(({ label, detail, action, url, logo }) => (
        <li key={label}>
          <a href={url} target="_blank" rel="noopener">
            <BrandLogo name={logo} size={42} />
            <span className={styles.text}>
              <b>{label}</b>
              {detail}
            </span>
            <span className={styles.action}>{action}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
