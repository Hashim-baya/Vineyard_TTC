import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/images";
import { MainNav } from "./MainNav";
import { OffCanvas } from "./OffCanvas";
import { StickyHeader } from "./StickyHeader";

/**
 * Site header (Helix Ultimate #sp-header), same box structure as the original so the geometry matches:
 * a logo column (inline-flex box 86px tall, 50px below 992px, holding the 87px logo) and a right column that
 * vertically centres the main menu and the off-canvas toggler. Header height 86px / 50px (576–991px) / 40px.
 */
export function Header() {
  const logo = images.logo;
  return (
    <StickyHeader>
      <div className="container-bs">
        <div className="-mx-[15px] flex">
          <div className="flex-none px-[15px]">
            <div className="inline-flex h-[50px] items-center lg:h-[86px]">
              <Link href="/" className="block m-0 p-0 text-[24px] leading-[24px]">
                <Image
                  src={logo.src}
                  width={logo.width}
                  height={logo.height}
                  alt={logo.alt}
                  priority
                  sizes="210px"
                  className="block h-[87px] w-auto max-w-none align-middle"
                />
              </Link>
            </div>
          </div>
          <div className="flex flex-auto items-center justify-end px-[15px]">
            <MainNav />
            <OffCanvas />
          </div>
        </div>
      </div>
    </StickyHeader>
  );
}
