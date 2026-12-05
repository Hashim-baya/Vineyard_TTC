import { faAngleRight } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import type { Link as NavLink } from "@/lib/content/types";
import s from "./Poster.module.css";

/** Bottom-right: the call-to-action pill. */
export function PosterCta({ cta }: { cta: NavLink }) {
  return (
    <div className={s.cta}>
      <Link href={cta.href} className={s.ctaPill}>
        {cta.label}
        <Icon icon={faAngleRight} />
      </Link>
    </div>
  );
}
