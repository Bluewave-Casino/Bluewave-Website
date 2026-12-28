"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Content } from "@/lib/content";

/** The parts of the content that buttons and games need in the browser. */
type Shared = Pick<Content, "contact" | "games" | "cashout">;

const SharedContent = createContext<Shared | null>(null);

export function ContentProvider({
  value,
  children,
}: {
  value: Shared;
  children: ReactNode;
}) {
  return <SharedContent value={value}>{children}</SharedContent>;
}

export function useContent() {
  const content = useContext(SharedContent);
  if (!content) throw new Error("useContent needs the ContentProvider");
  return content;
}
