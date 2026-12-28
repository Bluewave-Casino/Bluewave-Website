import { getContent } from "@/lib/content";
import { BrandLogo } from "./BrandLogo";
import styles from "./Contacts.module.css";

/** Every way to reach you. Tapping a card does the same as its first button. */
export async function Contacts() {
  const { contact } = await getContent();

  return (
    <ul className={styles.contacts}>
      {contact.cards.map(({ label, detail, logo, links }, index) => (
        <li key={index}>
          <BrandLogo name={logo} size={42} />
          <p className={styles.text}>
            <b>{label}</b>
            {detail}
          </p>
          <div className={styles.actions}>
            {links.map(({ action, url }, at) => (
              <a
                key={at}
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
