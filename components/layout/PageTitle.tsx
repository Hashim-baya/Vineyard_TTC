import Link from "next/link";
import type { ReactNode } from "react";
import { breadcrumbLead } from "@/lib/content/shared";

export type Crumb = { label: string; href: string | null };

/**
 * Helix Ultimate page-title banner used on inner Joomla pages: #00aeef, padding 30px 0,
 * white 24px heading, and the Joomla breadcrumb ("You are here: Home / …", px-3 py-2, 10px top margin).
 * Pass `crumbs`, or `breadcrumb` for a breadcrumb that is rendered separately (e.g. inside a Suspense boundary).
 */
export function PageTitle({ title, crumbs, breadcrumb }: { title: string; crumbs?: readonly Crumb[]; breadcrumb?: ReactNode }) {
  return (
    <section className="bg-primary py-[30px]">
      <div className="container-bs">
        <h2 className="m-0 p-0 text-[24px] leading-none font-medium text-white">{title}</h2>
        {breadcrumb ?? (crumbs ? <Breadcrumbs crumbs={crumbs} /> : null)}
      </div>
    </section>
  );
}

export function Breadcrumbs({ crumbs }: { crumbs: readonly Crumb[] }) {
  return (
    <nav aria-label="Breadcrumbs">
      <ol className="m-0 mt-[10px] flex list-none flex-wrap px-4 py-2 text-white">
        <li className="float-left">{breadcrumbLead}&nbsp;&nbsp;</li>
        {crumbs.map((c, i) => (
          <li
            key={`${c.label}-${i}`}
            aria-current={c.href === null ? "page" : undefined}
            className={`${i > 0 ? "pl-2 before:float-left before:pr-2 before:text-white before:content-['/']" : ""} ${
              c.href === null ? "text-white/80" : ""
            }`}
          >
            {c.href === null ? c.label : (
              <Link href={c.href} className="text-white hover:text-white">
                {c.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
