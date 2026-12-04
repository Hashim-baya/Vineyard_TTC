import type { ImageKey } from "@/lib/images";

/** About page (/about). Source: reference/pages/index_php_about/ and reference/states/. Original section order. */
export const about = {
  title: "About",

  intro: {
    kicker: "WHO WE ARE",
    heading:
      "We are a successful, experienced and knowledgeable professionals with wealthy experience in providing and streamlining executive level administrative support.",
    text: "We have proven track records of managing multiple tasks simultaneously, accurately and efficiently. We are highly organized in prioritizing tasks effectively. We are reliable and committed team players, with excellent communication and interpersonal skills. We double up as Counselling Psychologists with several years of experience specializing in advocacy and behavioural interventions to promote positive change and improve overall well-being as service to humanity. We offer group facilitations, professional trainings and multidisciplinary collaborations. We are committed to fostering your personal growth and resiliency. We are equipped and adept to establish trusted relationships and empower clients to achieve meaningful outcomes.",
  },

  award: {
    image: "award" as ImageKey,
    caption: "PAYA 2019 Award Winner",
  },

  /** Accordion; the first panel is open on page load. */
  accordion: [
    { title: "Our Mission", paragraphs: ["Effortless energies to inspire humans by loving, caring and showing mercy"] },
    { title: "Our Vision", paragraphs: ["Living love, caring and showing mercy to humanity"] },
    {
      title: "Our Values",
      list: [
        "Expressing care to humankind",
        "Loving humanity by being supportive",
        "Prompting human beings to feel significant",
        "Regarding the good in humanity",
        "Donating our time to attend to humankind",
      ],
    },
  ] as readonly { title: string; paragraphs?: readonly string[]; list?: readonly string[] }[],

  team: {
    heading: "Meet The Team",
    text: "We are a team of experts, 3 Counselling Psychologists, 2 Medical Practioners and 2 Professional Secretaries that make a complete team to meet your need.",
    buttonLabel: "Learn More",
    /**
     * Hover social links are reproduced exactly as published on the original site.
     * Note (docs/website-audit.md I-11): the two doctors' cards reuse Susan Muga's Facebook/Twitter
     * and Dr Adeya's LinkedIn. Kept as-is pending owner confirmation.
     */
    members: [
      {
        name: "Susan Daisy Anyango Muga",
        role: "Professional Secretary/Counsellor",
        image: "teamSusan",
        social: {
          facebook: "https://www.facebook.com/daisy.muga.35",
          twitter: "https://twitter.com/daisymuga",
          linkedin: "https://www.linkedin.com/in/daisy-muga-1719795a/",
        },
        bio: {
          paragraphs: [
            "Susan Muga is a successful, experienced and knowledgeable professional secretary with a wealth of experience in providing and streamlining executive level administrative support. With a proven track record of managing multiple tasks simultaneously, she maintains high levels of accuracy and efficiency. Susan is highly organized and able to prioritize tasks effectively. She is a reliable and committed team player with excellent communication and interpersonal skills. Susan doubles up as a Licensed Counselling Psychologist with several years of experience specializing in advocacy and behavioral interventions to promote positive change and improve overall well-being as her service to humanity. She has a proficiency in group facilitation and multidisciplinary collaboration. To crown it all, Susan is an author of hands-on life changing titles. Committed to fostering personal growth and resiliency through compassionate and culturally responsive care; she is adept in establishing trusted relationships, empowering clients and achieving meaningful outcomes.",
          ],
          list: [] as readonly string[],
        },
      },
      {
        name: "Dr Favours Adeya, MBChB",
        role: "Medical Practioner",
        image: "teamAdeya",
        social: {
          facebook: "https://www.facebook.com/daisy.muga.35",
          twitter: "https://twitter.com/daisymuga",
          linkedin: "https://www.linkedin.com/in/favours-adeya-60a800184",
        },
        bio: {
          paragraphs: [
            "Patient-focused medical practitioner with background delivering attentive care. Focused on evaluating patients and making accurate diagnoses for proper treatment planning and disease prevention. Excellent problem-solver skilled at making high-risk decisions under immense pressure.",
            "Promoting self-care, general health education and practical advice for patients to maintain positive wellbeing.",
          ],
          list: ["Providing patient after-care such as counselling and rehabilitation plans.", "Evidence-based pain management plans"],
        },
      },
      {
        name: "Dr Saida Salim",
        role: "Medical Practitioner",
        image: "teamSaida",
        social: {
          facebook: "https://www.facebook.com/daisy.muga.35",
          twitter: "https://twitter.com/daisymuga",
          linkedin: "https://www.linkedin.com/in/favours-adeya-60a800184",
        },
        bio: {
          paragraphs: [
            "Patient-focused medical practitioner with background delivering attentive care. Focused on evaluating patients and making accurate diagnoses for proper treatment planning and disease prevention. Excellent problem-solver skilled at making high-risk decisions under immense pressure.",
            "Promoting self-care, general health education and practical advice for patients to maintain positive wellbeing.",
          ],
          list: ["Providing patient after-care such as counselling and rehabilitation plans.", "Evidence-based pain management plans"],
        },
      },
    ] satisfies readonly {
      name: string;
      role: string;
      image: ImageKey;
      social: { facebook: string; twitter: string; linkedin: string };
      bio: { paragraphs: readonly string[]; list: readonly string[] };
    }[],
  },
} as const;
