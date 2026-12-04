import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ScrollToTop } from "@/components/layout/ScrollToTop";

/** Site chrome shared by every content page (header, footer, scroll-to-top). The 404 page renders without it, as on the original. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      {/* overflow-x: clip, like Helix's .body-innerwrapper (overflow-x: hidden): reveal animations never widen the page. */}
      <main id="sp-main" className="overflow-x-clip">
        {children}
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
