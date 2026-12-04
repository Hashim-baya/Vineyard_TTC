import { faHouse } from "@fortawesome/free-solid-svg-icons";
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Error: 404 Page not found",
  robots: { index: false, follow: false },
};

/**
 * Reconstruction of the original Helix Ultimate error page (reference/states/joomla-404-desktop.png):
 * standalone (no header/footer), system font, centred "404" (96px, #00aeef), "Page not found" (24px),
 * grey "Home Page" button with a house icon.
 */
export default function NotFound() {
  return (
    <main
      className="flex min-h-screen items-center py-10 text-center text-[16px] leading-6 text-ink"
      style={{ fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", "Liberation Sans", Arial, sans-serif' }}
    >
      <div className="container-bs">
        <h1 className="mb-4 text-[96px] leading-[1.2] font-medium text-primary">404</h1>
        <h2 className="mb-12 text-[24px] leading-[1.2] font-medium">Page not found</h2>
        <Link
          href="/"
          className="inline-flex items-center gap-1 rounded-[6px] border border-[#6c757d] bg-[#6c757d] px-3 py-1.5 text-white hover:border-[#565e64] hover:bg-[#5c636a] hover:text-white focus:text-white"
        >
          <Icon icon={faHouse} /> Home Page
        </Link>
      </div>
    </main>
  );
}
