import type { ImageKey } from "@/lib/images";
import type { Link } from "./types";

export type HeroSlide = {
  image: ImageKey;
  kicker: string;
  heading: string;
  headingBold: boolean;
  overlay: string;
  /** First button is the filled blue one, the second the white one (original styles). */
  buttons: readonly Link[];
};

/** Home page (/). Source: reference/pages/root/ and reference/pages/index_php_home2/. Original section order. */
export const home = {
  title: "Home",

  hero: {
    slides: [
      {
        image: "heroSlide1",
        kicker: "EXPERIENCE EXCELLENCE WITH THE WORLD'S TOP",
        heading: "COUNSELING AND LIFE COACHING EXPERTS",
        /** Slide 1 wraps its heading in <strong>; slide 2 does not (original markup). */
        headingBold: true,
        /** ".sp-background:after" overlay from the slider's inline CSS. */
        overlay: "linear-gradient(90deg, rgba(0, 0, 0, 0.68) 31%, rgba(0, 0, 0, 0.61) 49%)",
        buttons: [
          { label: "LEARN MORE", href: "/about" },
          { label: "BOOK NOW", href: "/contact" },
        ],
      },
      {
        image: "heroSlide2",
        kicker: "ALLOWING WHAT WE KNOW, SKILLS AND ENCOUNTERS",
        heading: "TO BENEFIT OTHERS TO BLOSSOM AND ABOUND",
        headingBold: false,
        overlay: "linear-gradient(273deg, rgba(0, 0, 0, 0.7) 67%, rgba(0, 0, 0, 0.55) 100%)",
        buttons: [{ label: "LEARN MORE", href: "/services" }],
      },
    ] satisfies readonly HeroSlide[],
  },

  /** Three bordered boxes under the hero. No links on the original. Icons are Font Awesome glyphs. */
  features: [
    {
      icon: "comment-medical",
      title: "Counselling Psychology",
      text: "As counselling psychologists, we offer services to individuals of all ages and cultural backgrounds in groups, workplace, organizational, institutional, and community settings. We help our clients address disturbing issues and ameliorate their personal and interpersonal operations.",
    },
    {
      icon: "user-pen",
      title: "Training Consultancy",
      text: "As secretarial and administrative experts we bring our wealth of experience and professionalism on board to help you become better and your organization to be on the top as we instil professional skills and etiquette in you.",
    },
    {
      icon: "elementor",
      title: "Mentor & Coach",
      text: "You will benefit more from our coaches as they share their general advice gathered from their knowledge and training gathered over their years in public and private service as professionals. You will be re-focused on growing your set skills and get to know where you need to improve. Our mentors are ready to share their personal experiences to help you develop and learn.",
    },
  ],

  whyChooseUs: {
    kicker: "WHY CHOOSE US",
    heading: "Experience Unmatched Privacy, Dependable Competence, and Expert Solutions Tailored to Your Needs.",
    items: [
      { title: "Dependable", text: "You can count on us" },
      {
        title: "Privacy",
        text: "We value your information, the communication we engage with you and your individual space. We keep it true, secure, stable and responsibly confidential.",
      },
      {
        title: "Competence",
        text: "We have the required skills and knowledge as qualified professionals in the fields of psychology and office administration.",
      },
      {
        title: "Expertise",
        text: "Our exceptional expertise in secretarial management and knowledge of working in public and private organizations for 30+ years and counselling psychology.",
      },
    ],
  },

  whoWeAre: {
    image: "whoWeAre" as ImageKey,
    kicker: "WHO WE ARE",
    heading: "We are the Empathetic, Non-Judgemental, Qualified Psychologists, Life Coaches, Mentors & Mental Health Center.",
    text: "We are a successful, experienced and knowledgeable professionals with wealthy experience in providing and streamlining executive level administrative support. We have proven track records of managing multiple tasks simultaneously, accurately and efficiently. We are highly organized in prioritizing tasks effectively. We are reliable and committed team players, with excellent communication and interpersonal skills.",
    button: { label: "ABOUT US", href: "/about" },
  },

  whatWeOffer: {
    kicker: "WHAT WE OFFER FOR YOU",
    heading: "Training Consultancy, Coaching & Mentoring, Public Speaking, Counselling",
    cards: [
      {
        image: "heroSlide1",
        title: "TRAINING CONSULTANCY",
        text: "We offer corporate trainings to administrative and secretarial staff in both public and private organizations.",
      },
      {
        image: "heroSlide2",
        title: "COACHING & MENTORING",
        text: "Encounter a one on one with Daisy Muga’s Five-in-one mentorship and coaching program classics on the Nuggets of Life Show on Garden Tv every Saturday at 5.30P.M",
      },
      {
        image: "offerPublicSpeaking",
        title: "PUBLIC SPEAKING",
        text: "We speak to audiences across board: - Schools, Churches and group settings tailored for you.",
      },
      {
        image: "offerCounselling",
        title: "COUNSELLING",
        text: "We offer Psychological and Christian Counselling separately – visit our therapy room and we will help you through the counselling process as per your need.",
      },
    ] satisfies readonly { image: ImageKey; title: string; text: string }[],
  },

  counters: {
    background: "countersBackground" as ImageKey,
    items: [
      { icon: "iconYears", value: 30, label: "Years of Experience" },
      { icon: "iconPsychologists", value: 3, label: "Counselling Psychologists" },
      { icon: "iconLifeCoaches", value: 3, label: "Life Coaches" },
      { icon: "iconMedical", value: 3, label: "Medical Practioners" },
    ] satisfies readonly { icon: ImageKey; value: number; label: string }[],
  },

  bookSession: {
    image: "bookSession" as ImageKey,
    kicker: "BOOK SESSION",
    /** Rendered as: Get a Free <b>CONSULTATION Right Now</b> (original markup) */
    heading: ["Get a Free ", { b: "CONSULTATION Right Now" }] as const,
    text: "Most of the time, you just need someone to share. Our experienced psychologists and counsellors will listen to your concerns. So the first 20 minutes counselling is always absolutely free.",
    button: { label: "BOOK NOW", href: "/contact" },
  },
} as const;
