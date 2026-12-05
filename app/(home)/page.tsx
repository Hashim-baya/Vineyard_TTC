import type { Metadata } from "next";
import { Poster } from "@/components/landing/Poster";
import { home } from "@/lib/content/home";
import { images } from "@/lib/images";
import { contact, site } from "@/lib/site";
import { isConfigured, socialLinks } from "@/lib/social";
import { sharedOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: home.title,
  alternates: { canonical: "/" },
  openGraph: { ...sharedOpenGraph, title: home.title, url: "/" },
};

/**
 * schema.org Organization data. Only facts published on the site itself (name, address, logo, phone, email,
 * configured social profiles); no ratings, credentials or other claims are added.
 */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}${images.logo.src}`,
  email: contact.email,
  telephone: contact.phoneHref.replace("tel:", ""),
  sameAs: socialLinks.filter(isConfigured).map((s) => s.href),
};

/**
 * Home: one full-screen poster that does not scroll. The former home sections are components
 * (components/home/sections/) shown on the pages the poster links to: About and Services.
 */
export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // "<" is escaped so the JSON can never close the script element.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }}
      />
      <Poster />
    </>
  );
}
