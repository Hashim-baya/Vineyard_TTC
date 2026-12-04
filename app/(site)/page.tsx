import { faCommentMedical, faUserPen } from "@fortawesome/free-solid-svg-icons";
import { faElementor } from "@fortawesome/free-brands-svg-icons";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HeroSlider } from "@/components/home/HeroSlider";
import { RichText } from "@/components/sections/RichText";
import { AnimatedNumber } from "@/components/sppb/AnimatedNumber";
import { Clients } from "@/components/sppb/Clients";
import { Divider } from "@/components/sppb/Divider";
import { OverlayCard } from "@/components/sppb/OverlayCard";
import { Wow } from "@/components/sppb/Wow";
import { Icon } from "@/components/ui/Icon";
import { WhatsAppNumber } from "@/components/ui/WhatsAppNumber";
import { home } from "@/lib/content/home";
import { whatsappBlock } from "@/lib/content/shared";
import { images } from "@/lib/images";
import { contact, site } from "@/lib/site";
import { isConfigured, socialLinks } from "@/lib/social";
import { sharedOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: home.title,
  alternates: { canonical: "/" },
  openGraph: { ...sharedOpenGraph, title: home.title, url: "/" },
};

const featureIcons = { "comment-medical": faCommentMedical, "user-pen": faUserPen, elementor: faElementor } as const;
/** Colours of the vertical dividers in "Why choose us" (inline CSS: teal, purple, teal, purple). */
const whyDividerColours = ["rgb(72, 153, 183)", "rgb(149, 21, 219)", "rgb(72, 153, 183)", "rgb(149, 21, 219)"];
const delays = [100, 300, 500, 700];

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

/** Home: the original SP Page Builder page, section by section (paddings and colours from its inline CSS). */
export default function HomePage() {
  const { hero, features, whyChooseUs, whoWeAre, whatWeOffer, counters, bookSession } = home;
  return (
    <>
      <script
        type="application/ld+json"
        // "<" is escaped so the JSON can never close the script element.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }}
      />
      {/* Hero slider (section padding 0 0 20px) */}
      <section className="sppb-section pb-[20px]">
        <HeroSlider slides={hero.slides} label="Highlights" />
      </section>

      {/* Three feature boxes (padding 30px 0 75px) */}
      <section className="sppb-section pt-[30px] pb-[75px]">
        <div className="container-bs">
          <div className="sppb-row">
            {features.map((f, i) => (
              <div key={f.title} className="sppb-col sppb-col-4 mb-[10px]">
                <Wow animation="fadeIn" duration={500} className="h-full rounded-[10px] border border-[#4eaac8]">
                  <Wow animation="fadeInUp" delay={100 + i * 200} className="p-[20px] text-center">
                    <span className="inline-block h-[55px] w-[55px] text-center text-[55px] leading-[55px] text-[rgb(78,170,200)]">
                      <Icon icon={featureIcons[f.icon]} />
                    </span>
                    <h3 className="mb-2">{f.title}</h3>
                    <div>{f.text}</div>
                  </Wow>
                </Wow>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us: heading (padding 75px 0 10px) */}
      <section className="sppb-section bg-section pt-[75px] pb-[10px]">
        <div className="container-bs">
          <div className="text-center">
            <Wow animation="fadeInUp" delay={100}>
              <h6>
                <span>{whyChooseUs.kicker}</span>
              </h6>
            </Wow>
            <Wow animation="fadeInUp" delay={300}>
              <h2>{whyChooseUs.heading}</h2>
            </Wow>
          </div>
          <Divider center />
        </div>
      </section>

      {/* Why choose us: four columns with coloured vertical dividers (padding 30px 0 75px) */}
      <section className="sppb-section bg-section pt-[30px] pb-[75px]">
        <div className="container-bs">
          <div className="sppb-row">
            {whyChooseUs.items.map((item, i) => (
              <div key={item.title} className="sppb-col sppb-col-3 mb-[10px]">
                <div className="relative">
                  <Wow animation="fadeInUp" delay={delays[i]} className="p-[20px]">
                    <h3 className="mb-2">{item.title}</h3>
                    <p>{item.text}</p>
                  </Wow>
                  <div className="absolute top-[-35px] mb-[10px]" aria-hidden="true">
                    <div className="my-[30px] h-[200px] w-[3px] border-l-[3px] border-solid" style={{ borderLeftColor: whyDividerColours[i] }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who we are (padding 75px) */}
      <section className="sppb-section py-[75px]">
        <div className="container-bs">
          <div className="sppb-row">
            <div className="sppb-col sppb-col-6 mb-[20px]">
              <Wow animation="fadeInLeft" delay={100}>
                <span className="sppb-image rounded">
                  <Image
                    src={images[whoWeAre.image].src}
                    width={images[whoWeAre.image].width}
                    height={images[whoWeAre.image].height}
                    alt={images[whoWeAre.image].alt}
                    sizes="(min-width: 1400px) 630px, (min-width: 768px) 50vw, 100vw"
                  />
                </span>
              </Wow>
            </div>
            <div className="sppb-col sppb-col-6">
              <Wow animation="fadeInRight" delay={100}>
                <p>{whoWeAre.kicker}</p>
                <h3 className="mb-2">{whoWeAre.heading}</h3>
              </Wow>
              <Divider />
              <Wow animation="fadeInRight" delay={300}>
                <p>{whoWeAre.text}</p>
              </Wow>
              <div className="h-[10px]" />
              <Wow animation="fadeInRight" delay={500}>
                <Link href={whoWeAre.button.href} className="sppb-btn">
                  {whoWeAre.button.label}
                </Link>
              </Wow>
            </div>
          </div>
        </div>
      </section>

      {/* What we offer for you: heading (padding 75px 0 0) */}
      <section className="sppb-section bg-section pt-[75px]">
        <div className="container-bs">
          <Wow animation="fadeInUp" delay={100} className="text-center">
            <p>{whatWeOffer.kicker}</p>
            <h3 className="mb-2">{whatWeOffer.heading}</h3>
          </Wow>
          <Divider center />
        </div>
      </section>

      {/* What we offer for you: four overlay cards (padding 20px 0 75px) */}
      <section className="sppb-section bg-section pt-[20px] pb-[75px]">
        <div className="container-bs">
          <div className="sppb-row">
            {whatWeOffer.cards.map((c, i) => (
              <div key={c.title} className="sppb-col sppb-col-3 mb-[10px]">
                <Wow animation="fadeInUp" delay={delays[i]}>
                  <OverlayCard image={images[c.image]} title={c.title} text={c.text} />
                </Wow>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Counters on the lnr-7 photo with a 60% black overlay (padding 75px) */}
      <section className="sppb-section overflow-hidden py-[75px]">
        <Image src={images[counters.background].src} alt="" fill sizes="100vw" className="object-cover object-center" />
        <div className="sppb-row-overlay bg-[rgba(0,0,0,0.6)]" />
        <div className="container-bs">
          <div className="sppb-row">
            {counters.items.map((c, i) => {
              const icon = images[c.icon];
              const width = [80, 60, 80, 70][i];
              return (
                <div key={c.label} className="sppb-col sppb-col-3 text-center">
                  <span className="sppb-image align-top" style={{ width }}>
                    <Image src={icon.src} width={icon.width} height={icon.height} alt={icon.alt} sizes={`${width}px`} />
                  </span>
                  <AnimatedNumber value={c.value} className="text-[45px] leading-[1.56] font-bold text-white tabular-nums" />
                  <div className="text-white">{c.label}</div>
                  {/* Empty-space addon (30px) in the first three columns only, as on the original. */}
                  {i < counters.items.length - 1 ? <div className="h-[30px]" /> : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Book session (padding 75px) */}
      <section className="sppb-section bg-section py-[75px]">
        <div className="container-bs">
          <div className="sppb-row">
            <div className="sppb-col sppb-col-6">
              <Wow animation="fadeInLeft" delay={100}>
                <div>{bookSession.kicker}</div>
              </Wow>
              <Wow animation="fadeInLeft" delay={300}>
                <h2 className="m-0 p-0 text-left">
                  <RichText value={bookSession.heading} />
                </h2>
              </Wow>
              <Divider />
              <Wow animation="fadeInLeft" delay={500}>
                <p>{bookSession.text}</p>
                <h1>{whatsappBlock.lead}</h1>
                <h1>
                  <WhatsAppNumber />
                </h1>
              </Wow>
              <div className="h-[40px]" />
              <Wow animation="fadeInLeft" delay={700}>
                <Link href={bookSession.button.href} className="sppb-btn sppb-btn-lg">
                  {bookSession.button.label}
                </Link>
              </Wow>
            </div>
            <div className="sppb-col sppb-col-6">
              <Wow animation="fadeInRight" delay={900}>
                <span className="sppb-image rounded">
                  <Image
                    src={images[bookSession.image].src}
                    width={images[bookSession.image].width}
                    height={images[bookSession.image].height}
                    alt={images[bookSession.image].alt}
                    sizes="(min-width: 1400px) 630px, (min-width: 768px) 50vw, 100vw"
                  />
                </span>
              </Wow>
            </div>
          </div>
        </div>
      </section>

      <Clients />
    </>
  );
}
