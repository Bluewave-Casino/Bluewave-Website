"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, Suspense } from "react";
import { Icon, type IconName } from "./Icon";

export type NavItem = {
  href: string;
  label: string;
  icon: IconName;
  /** Starts a new group with this title. */
  heading?: string;
};

/** Links to the pages. Marks the page you are on. */
export function NavLinks({ items }: { items: NavItem[] }) {
  // An invite page only knows its address once someone opens it.
  return (
    <Suspense fallback={<Links items={items} />}>
      <MarkedLinks items={items} />
    </Suspense>
  );
}

function MarkedLinks({ items }: { items: NavItem[] }) {
  return <Links items={items} pathname={usePathname()} />;
}

function Links({ items, pathname }: { items: NavItem[]; pathname?: string }) {
  return items.map(({ href, label, icon, heading }) => (
    <Fragment key={href}>
      {heading && <p>{heading}</p>}
      <Link
        href={href}
        aria-current={pathname === href ? "page" : undefined}
        onClick={(event) =>
          event.currentTarget.closest<HTMLElement>("[popover]")?.hidePopover()
        }
      >
        <Icon name={icon} />
        {label}
      </Link>
    </Fragment>
  ));
}
