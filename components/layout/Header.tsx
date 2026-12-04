import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/images";
import { MainNav } from "./MainNav";
import { OffCanvas } from "./OffCanvas";
import { StickyHeader } from "./StickyHeader";

/**
 * Site header (Helix Ultimate #sp-header): logo left (87px tall), main menu and off-canvas toggler right.
 * Height 86px (≥992px), 50px (576–991px), 40px (<576px); the logo keeps 87px at every width, as on the original.
 */
export function Header() {
  const logo = images.logo;
  return (
    <StickyHeader>
      <div className="container-bs">
        <div className="relative flex items-start justify-between">
          <div className="flex h-[50px] items-center lg:h-[86px]">
            <Link href="/" className="m-0 p-0 text-[24px] leading-none">
              <Image
                src={logo.src}
                width={logo.width}
                height={logo.height}
                alt={logo.alt}
                priority
                sizes="210px"
                className="h-[87px] w-auto max-w-none"
              />
            </Link>
          </div>
          <div className="flex flex-auto items-center justify-end">
            <MainNav />
            <OffCanvas />
          </div>
        </div>
      </div>
    </StickyHeader>
  );
}
