import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ScrollToTop } from "@/components/layout/ScrollToTop";

/** Site chrome shared by every content page (header, footer, scroll-to-top). The 404 page renders without it, as on the original. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      <main id="sp-main">{children}</main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
