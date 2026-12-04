import type { ImageKey } from "@/lib/images";
import type { Rich } from "./types";

/** Services page (/services). Source: reference/pages/index_php_services/. Original section order. */
export const services = {
  title: "Services",

  hero: { image: "servicesHero" as ImageKey, heading: "Our Services" },

  whatWeOffer: {
    kicker: "WHAT WE OFFER",
    heading: "Experience Unmatched Privacy, Dependable Competence, and Expert Solutions Tailored to Your Needs.",
    image: "servicesAward" as ImageKey,
    /** 2×2 icon grid, in the original's column order (left column top/bottom, then right column top/bottom). */
    items: [
      {
        icon: "chalkboard-user",
        title: "Training Consultancy",
        text: ["We offer ", { b: "corporate trainings" }, " to administrative and secretarial staff in both public and private organizations."],
      },
      {
        icon: "book-open-reader",
        title: "Coaching & Mentoring",
        text: [
          "Encounter a one on one with Daisy Muga’s ",
          { b: "Five-in-one mentorship" },
          " and coaching program classics on the Nuggets of Life Show on Garden Tv every Saturday at 5.30P.M.: -",
          { br: true },
          "1.The Girl. ",
          { br: true },
          "2.The Wife. ",
          { br: true },
          "3.The Mum. ",
          { br: true },
          "4.The Secretary. ",
          { br: true },
          "5.The Counsellor",
        ],
      },
      {
        icon: "comment-medical",
        title: "Counselling Services",
        text: [
          "We offer ",
          { b: "Psychological and Christian Counselling " },
          "separately – visit our therapy room and we will help you through the counselling process as per your need.",
        ],
      },
      {
        icon: "bullhorn",
        title: "Public Speaking",
        text: ["We ", { b: "speak to audiences" }, " across board: - Schools, Churches and group settings tailored for you."],
      },
    ] satisfies readonly { icon: "chalkboard-user" | "book-open-reader" | "comment-medical" | "bullhorn"; title: string; text: Rich }[],
  },

  keyFocus: {
    kicker: "OUR KEY FOCUS AREA",
    heading: "Experience Unmatched Privacy, Dependable Competence, and Expert Solutions Tailored to Your Needs.",
    image: "servicesTraining" as ImageKey,
    items: [
      {
        number: "01",
        title: "Psychological Counselling",
        paragraphs: [
          "Our approach is unconditional positive regard to all our clientele and the world.  We use comprehensive socially conscious and thoughtful exercises to assist our clients enhance their comfort, avoid and reduce anguish and disturbance, settle dilemmas and grow their capacity of purpose for healthy living. Through talk therapy and our knowledge of expertise, we focuse on healthy characteristics and energies of our clientele, to configure their encounters and apprehensions on the function of occupation and labour in their existence. With the asset-based approach we help our clientele counter and improve psychological, physical and social dilemmas.",
          "As counselling psychologists, we offer services to individuals of all ages and cultural backgrounds in groups, workplace, organizational, institutional, and community settings. We help our clients address disturbing issues and ameliorate their personal and interpersonal operations.",
        ],
      },
      {
        number: "02",
        title: "Training Consultancy",
        paragraphs: [
          "As secretarial and administrative experts we bring our wealth of experience and professionalism on board to help you become better and your organization to be on the top as we instil professional skills and etiquette in you.",
        ],
      },
      {
        number: "03",
        title: "Mentor and Coach",
        paragraphs: [
          "You will benefit more from our coaches as they share their general advice gathered from their knowledge and training gathered over their years in public and private service as professionals. You will be re-focused on growing your set skills and get to know where you need to improve. Our mentors are ready to share their personal experiences to help you develop and learn.",
        ],
      },
    ],
  },

  getACopy: {
    kicker: "GET A COPY",
    /** Animated heading: before + typed word + after. The original word list is COPY, COPY, COPY. */
    headingBefore: "Grab yourself a",
    animatedWords: ["COPY", "COPY", "COPY"],
    headingAfter: "of these inspiring publications.",
    carousel: ["publication1", "publication2", "publication3", "publication4"] as const satisfies readonly ImageKey[],
  },
} as const;
