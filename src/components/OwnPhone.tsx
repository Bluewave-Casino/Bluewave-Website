"use client";

import { useSyncExternalStore, type ReactNode } from "react";

function phone() {
  const { userAgent, platform, maxTouchPoints } = navigator;
  if (/Android/.test(userAgent)) return "android";
  // An iPad says it is a Mac, but a Mac has no touch screen.
  const ipad = platform === "MacIntel" && maxTouchPoints > 1;
  return ipad || /iPhone|iPad|iPod/.test(userAgent) ? "iphone" : "";
}

const never = () => () => {};

/** A list that knows which phone it is on, so its styles can hide the rest. */
export function OwnPhone({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const own = useSyncExternalStore(never, phone, () => "");
  return (
    <ul className={className} data-phone={own}>
      {children}
    </ul>
  );
}
