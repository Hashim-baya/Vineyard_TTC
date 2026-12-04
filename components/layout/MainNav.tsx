"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/lib/site";

/** True when `href` is the current section (the original highlights the active top-level item). */
export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}

/** Desktop menu (≥992px): Montserrat 14px/500, 0 15px (0 10px below 1200px), line-height = header height. */
export function MainNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main Navigation" className="hidden lg:flex">
      <ul className="m-0 flex list-none p-0">
        {mainNav.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-block px-[10px] text-[14px] leading-[86px] font-medium xl:px-[15px] ${
                  active ? "text-primary" : "text-ink hover:text-primary"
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
