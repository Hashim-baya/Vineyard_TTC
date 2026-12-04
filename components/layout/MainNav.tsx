"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/lib/site";

/** True when `href` is the current section (the original highlights the active top-level item). */
export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}

/**
 * Desktop menu (≥992px), Helix Ultimate ".sp-megamenu-parent": inline-block items in a block list (the line box
 * places them 4px lower, as on the original), 14px, 400 (active 500), padding 0 15px (0 10px below 1200px),
 * last item without right padding, line-height = header height.
 */
export function MainNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main Navigation" className="hidden lg:flex">
      <ul className="relative z-[99] -mx-[15px] my-0 block list-none p-0">
        {mainNav.map((item, i) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href} className="inline-block">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-block px-[10px] text-[14px] leading-[86px] xl:px-[15px] ${i === mainNav.length - 1 ? "pr-0 xl:pr-0" : ""} ${
                  active ? "font-medium text-primary" : "font-normal text-ink hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
