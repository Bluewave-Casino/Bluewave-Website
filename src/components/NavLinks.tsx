"use client";

import { Fragment, useEffect, useState } from "react";
import { Icon, type IconName } from "./Icon";

export type NavItem = {
  id: string;
  label: string;
  icon: IconName;
  /** Starts a new group with this title. */
  heading?: string;
};

/** Links to parts of the page. Marks the part you are looking at. */
export function NavLinks({ items }: { items: NavItem[] }) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    function update() {
      const boxes = items.flatMap(({ id }) => {
        const box = document.getElementById(id)?.getBoundingClientRect();
        return box ? [{ id, top: box.top, bottom: box.bottom }] : [];
      });
      const page = document.documentElement;
      const atEnd = window.scrollY + window.innerHeight >= page.scrollHeight - 2;

      if (atEnd) {
        // The last parts share one screen, so prefer the link that was clicked.
        const clicked = boxes.find(
          ({ id, top, bottom }) =>
            `#${id}` === window.location.hash &&
            top < window.innerHeight &&
            bottom > 0,
        );
        setCurrent((clicked ?? boxes.at(-1))?.id ?? null);
        return;
      }

      // Otherwise it is the part a third of the way down the screen.
      const line = window.innerHeight / 3;
      const seen = boxes.find(({ top, bottom }) => top <= line && bottom > line);
      setCurrent(seen?.id ?? null);
    }

    const events = ["scroll", "resize", "hashchange"] as const;
    update();
    for (const name of events) {
      window.addEventListener(name, update, { passive: true });
    }
    return () => {
      for (const name of events) window.removeEventListener(name, update);
    };
  }, [items]);

  return items.map(({ id, label, icon, heading }) => (
    <Fragment key={id}>
      {heading && <p>{heading}</p>}
      <a
        href={`#${id}`}
        aria-current={current === id || undefined}
        onClick={(event) =>
          event.currentTarget.closest<HTMLElement>("[popover]")?.hidePopover()
        }
      >
        <Icon name={icon} />
        {label}
      </a>
    </Fragment>
  ));
}
