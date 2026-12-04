import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

/** The original loads Montserrat (all weights, normal + italic) from Google Fonts; next/font self-hosts it. */
const montserrat = Montserrat({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Original <title> elements are the bare page titles ("Home", "About", …) with no site-name suffix.
  title: { default: "Home", template: "%s" },
  description: site.description,
  robots: { index: true, follow: true },
  openGraph: {
    siteName: site.name,
    locale: site.locale,
    type: "website",
  },
  twitter: { card: "summary" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={montserrat.variable}>
      <body id="top">{children}</body>
    </html>
  );
}
