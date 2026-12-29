"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef } from "react";
import logo from "@/assets/logo.webp";
import { AppButton } from "./AppButton";
import { MoneyTile, type Amount } from "./MoneyTile";
import styles from "./MoneyWheel.module.css";
import { SpinWheel } from "./SpinWheel";

const amounts: Amount[] = [1, 5, 3, 10, 1, 5, 3, 10, 1, 5, 3, 10];

/** Only for show. The wheel in the app is the one that gives prizes. */
export function MoneyWheel() {
  const title = useId();
  const popup = useRef<HTMLDialogElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  /** Leaves a moment to see where the wheel stopped. */
  function landed(index: number | null) {
    clearTimeout(timer.current);
    if (index === null) return;
    timer.current = setTimeout(() => popup.current?.showModal(), 700);
  }

  return (
    <>
      <SpinWheel
        onLand={landed}
        slices={amounts.map((amount, index) => ({
          key: String(index),
          color: index % 2 ? "#17307a" : "#0a1436",
          picture: <MoneyTile amount={amount} />,
        }))}
        result={(index) => (
          <>
            It landed on <b>${amounts[index]}</b>
          </>
        )}
      />
      <p className={styles.note}>
        This one is just for fun and gives no prize.{" "}
        <Link href="/get-the-app">Get a real free spin every day in the app</Link>
      </p>
      <dialog
        ref={popup}
        className={styles.popup}
        aria-labelledby={title}
        // The dark part around the popup counts as the dialog itself.
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div>
          <Image src={logo} alt="" sizes="120px" />
          <h2 id={title}>Download the app to spin for real</h2>
          <p>
            This wheel is just for fun. In the app you get one free spin every
            day, with real free play to win.
          </p>
          <AppButton />
          <button type="button" onClick={() => popup.current?.close()}>
            Not now
          </button>
        </div>
      </dialog>
    </>
  );
}
