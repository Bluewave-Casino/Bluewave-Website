import Image from "next/image";
import site from "@/app/site.module.css";
import home from "@/assets/app-home.webp";
import { hasApk } from "@/lib/app";
import { apkUrl, appUrl } from "@/lib/links";
import { BrandLogo } from "./BrandLogo";
import cards from "./Contacts.module.css";
import styles from "./GetApp.module.css";
import { AndroidInvite, LeaveOtherApp } from "./InviteActions";
import { OwnPhone } from "./OwnPhone";

/** The app for each phone. A phone only shows its own. */
export async function GetApp({
  heading: Heading,
  invite,
}: {
  heading: "h1" | "h2";
  /** A friend's code, which goes along into the app. */
  invite?: string;
}) {
  const apk = await hasApk();
  const webApp = invite ? `${appUrl}/?ref=${invite}` : appUrl;

  return (
    <div className={styles.box}>
      <div className={styles.intro}>
        <Heading className={site.title}>
          {invite ? "A friend invited you" : "Get the app"}
        </Heading>
        <p className={site.lead}>
          {invite
            ? "Get the app and continue with Google. Your code is added for you."
            : "Chat with us, spin the free wheel and know when we reply."}
        </p>
        {invite && (
          <p className={styles.code}>
            Invite code <b>{invite}</b>
          </p>
        )}
      </div>
      <div className={styles.phone}>
        <Image src={home} alt="The Blue Wave app on a phone" sizes="230px" />
      </div>
      {invite && <LeaveOtherApp />}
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
                <li>
                  {invite
                    ? "Tap Install. Then come back here and tap Open the app."
                    : "Tap Install, then open Blue Wave."}
                </li>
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
            {apk && invite ? (
              <AndroidInvite code={invite} />
            ) : (
              <a href={apk ? apkUrl : webApp}>
                {apk ? "Download for Android" : "Get it for Android"}
              </a>
            )}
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
            <a href={webApp}>Get it for iPhone</a>
          </div>
        </li>
      </OwnPhone>
    </div>
  );
}
