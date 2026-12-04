import { faFacebookF, faLinkedinIn, faTwitter } from "@fortawesome/free-brands-svg-icons";
import Image from "next/image";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import type { SiteImage } from "@/lib/images";
import s from "./PersonCard.module.css";

export type PersonSocial = { facebook?: string; twitter?: string; linkedin?: string };

const networks = [
  { key: "facebook", label: "Facebook", icon: faFacebookF },
  { key: "twitter", label: "Twitter", icon: faTwitter },
  { key: "linkedin", label: "LinkedIn", icon: faLinkedinIn },
] as const;

/**
 * SP Page Builder "Person" addon, layout "content position bottom-left": photo with a gradient overlay that
 * fades in on hover and shows the social icons, then the name and designation on white. Only links that belong
 * to the person on the card are rendered (Stage 4 decision on audit item I-11).
 */
export function PersonCard({
  image,
  name,
  designation,
  social,
  children,
}: {
  image: SiteImage;
  name: string;
  designation: string;
  social: PersonSocial;
  children?: ReactNode;
}) {
  const links = networks.filter((n) => social[n.key]);
  return (
    <div className={s.person}>
      <div className={s.image}>
        <Image
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt}
          sizes="(min-width: 1400px) 410px, (min-width: 1200px) 350px, (min-width: 992px) 290px, 100vw"
        />
        <div className={s.hover}>
          <div className={s.hoverWrap}>
            {links.length ? (
              <ul className={s.social} aria-label={`${name} on social media`}>
                {links.map((n) => (
                  <li key={n.key}>
                    <a href={social[n.key]} target="_blank" rel="noopener noreferrer" aria-label={n.label}>
                      <Icon icon={n.icon} />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </div>
      <div className={s.information}>
        <span className={s.name}>{name}</span>
        <span className={s.designation}>{designation}</span>
      </div>
      {children}
    </div>
  );
}
