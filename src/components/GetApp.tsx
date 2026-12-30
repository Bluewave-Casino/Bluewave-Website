import Image from "next/image";
import site from "@/app/site.module.css";
import home from "@/assets/app-home.webp";
import { apkUrl, appUrl, hasApk } from "@/lib/app";
import { BrandLogo } from "./BrandLogo";
import cards from "./Contacts.module.css";
import styles from "./GetApp.module.css";
import { OwnPhone } from "./OwnPhone";

/** The app for each phone. A phone only shows its own. */
export async function GetApp({ heading: Heading }: { heading: "h1" | "h2" }) {
  const apk = await hasApk();

  return (
    <div className={styles.box}>
      <div className={styles.intro}>
        <Heading className={site.title}>Get the app</Heading>
        <p className={site.lead}>
          Chat with us, spin the free wheel and know when we reply.
        </p>
      </div>
      <div className={styles.phone}>
        <Image src={home} alt="The Blue Wave app on a phone" sizes="230px" />
      </div>
      <OwnPhone className={`${cards.contacts} ${styles.phones}`}>
        <li data-for="android">
          <BrandLogo name="android" size={42} />
          <p className={cards.text}>
            <b>Android</b>
            {apk ? "Download and install it" : "Add it to your Home screen"}
          </p>
          <ol className={styles.steps}>
            {apk ? (
              <>
                <li>Tap the button and open the file.</li>
                <li>If your phone asks, allow installs from your browser.</li>
                <li>Tap Install, then open Blue Wave.</li>
              </>
            ) : (
              <>
                <li>Tap the button. It must open in Chrome.</li>
                <li>Tap the three dots at the top.</li>
                <li>Tap Add to Home screen, then Install.</li>
              </>
            )}
          </ol>
          <div className={cards.actions}>
            <a href={apk ? apkUrl : appUrl}>
              {apk ? "Download for Android" : "Get it for Android"}
            </a>
          </div>
        </li>
        <li data-for="iphone">
          <BrandLogo name="apple" size={42} />
          <p className={cards.text}>
            <b>iPhone</b>
            Add it to your Home Screen
          </p>
          <ol className={styles.steps}>
            <li>Tap the button. The app opens and shows you how.</li>
            <li>Tap Share. On newer iPhones, tap the three dots first.</li>
            <li>Tap Add to Home Screen, then Add.</li>
          </ol>
          <div className={cards.actions}>
            <a href={appUrl}>Get it for iPhone</a>
          </div>
        </li>
      </OwnPhone>
    </div>
  );
}
