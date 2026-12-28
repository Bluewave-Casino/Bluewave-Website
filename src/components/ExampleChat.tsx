import Image from "next/image";
import crest from "@/assets/crest.webp";
import styles from "./ExampleChat.module.css";

const chat = [
  { from: "you", text: "Hi! I'd like to play Fire Kirin." },
  { from: "us", text: "Welcome! Are you 18 or older and in the USA?" },
  { from: "you", text: "Yes, I am." },
  { from: "us", text: "Great. I'll help you get set up." },
];

export function ExampleChat() {
  return (
    <figure className={styles.phone}>
      <figcaption className={styles.top}>
        <Image src={crest} alt="" width={50} height={36} />
        Example chat
      </figcaption>
      <ul className={styles.messages}>
        {chat.map(({ from, text }) => (
          <li key={text} className={from === "you" ? styles.you : styles.us}>
            {text}
          </li>
        ))}
      </ul>
    </figure>
  );
}
