"use client";

import { useState, useSyncExternalStore } from "react";
import { apkUrl } from "@/lib/links";
import styles from "./GetApp.module.css";

const never = () => () => {};

/** Phones block downloads and Google inside apps such as Messenger. */
function insideOtherApp() {
  const { userAgent } = navigator;
  return (
    /FBAN|FBAV|FB_IAB|Instagram|Messenger|TikTok|Snapchat|; wv\)/.test(userAgent) ||
    // Every real browser on an iPhone says Safari too.
    (/iPhone|iPad|iPod/.test(userAgent) && !userAgent.includes("Safari/"))
  );
}

/** Asks the phone to open this page in Chrome or Safari. */
function leaveOtherApp() {
  const { href, host, pathname, protocol } = location;
  location.assign(
    navigator.userAgent.includes("Android")
      ? `intent://${host}${pathname}#Intent;scheme=${protocol.slice(0, -1)};package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(href)};end`
      : `x-safari-${href}`,
  );
}

export function LeaveOtherApp() {
  const inside = useSyncExternalStore(never, insideOtherApp, () => false);
  if (!inside) return null;
  return (
    <div className={styles.leave}>
      <button type="button" onClick={leaveOtherApp}>
        Open in your browser
      </button>
      <p>
        Do this first. If nothing happens, tap the three dots in the corner and
        choose to open this page in your browser.
      </p>
    </div>
  );
}

/**
 * Android gives a downloaded app no way to know its link. So the app looks for
 * this link among the copied text when it first opens, and the second button
 * opens the app with the code.
 */
export function AndroidInvite({ code }: { code: string }) {
  const [downloaded, setDownloaded] = useState(false);

  function open() {
    const page = encodeURIComponent(location.href);
    location.assign(
      `intent://invite?ref=${code}#Intent;scheme=com.bluewavegaming.app;package=com.bluewavegaming.app;S.browser_fallback_url=${page};end`,
    );
  }

  return (
    <>
      <a
        href={apkUrl}
        onClick={() => {
          setDownloaded(true);
          // If it can't, the second button still works.
          navigator.clipboard?.writeText(`https://bluewavecasino.com/invite/${code}`).catch(() => {});
        }}
      >
        {downloaded ? "Download again" : "Download"}
      </a>
      <button type="button" onClick={open}>
        Open the app
      </button>
    </>
  );
}
