import { contacts } from "@/lib/site";
import { BrandLogo } from "./BrandLogo";
import styles from "./Contacts.module.css";

/** Every way to reach you. Tapping a card does the same as its first button. */
export function Contacts() {
  return (
    <ul className={styles.contacts}>
      {contacts.map(({ label, detail, logo, links }) => (
        <li key={label}>
          <BrandLogo name={logo} size={42} />
          <p className={styles.text}>
            <b>{label}</b>
            {detail}
          </p>
          <div className={styles.actions}>
            {links.map(({ action, url }) => (
              <a
                key={action}
                href={url}
                target="_blank"
                rel="noopener"
                aria-label={`${action}: ${label}, ${detail}`}
              >
                {action}
              </a>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}
