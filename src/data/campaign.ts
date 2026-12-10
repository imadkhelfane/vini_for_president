export const IDEA_CATEGORIES = [
  "Events",
  "Workshops",
  "Hackathons",
  "Competitions",
  "Entertainment",
  "Partnerships",
  "Other",
] as const;

export type IdeaCategory = (typeof IDEA_CATEGORIES)[number];

export interface ManifestoItem {
  number: string;
  statement: string;
  footnote: string;
}

export interface CampaignPromise {
  code: string;
  headline: string;
  detail: string;
  stamp: string;
}

/**
 * CENTRAL CAMPAIGN CONFIGURATION
 * ------------------------------
 * Edit this file to customize Vini's biography, portrait path,
 * presidential agenda, and campaign promises.
 */
export const CAMPAIGN_CONFIG = {
  siteTitle: "VINI FOR PRESIDENT — CFM Club",
  siteDescription:
    "One Club. One Vision. Infinite Ideas. The official-unofficial presidential campaign for Vini, President of CFM Club.",
  candidate: {
    name: "Vini",
    position: "President of CFM Club",
    organization: "CFM Club",
    term: "2026–2027 Administration",
    // Replace the file at public/images/vini-portrait.jpg with Vini's real photo.
    // Supported formats: .jpg, .jpeg, .png, .webp (update path below if extension changes).
    portraitPath: "/images/vini-portrait.jpg",
    portraitAlt: "Official campaign portrait of Vini, President of CFM Club",
  },
  hero: {
    eyebrow: "THE FUTURE OF CFM STARTS HERE.",
    headlineTop: "VINI",
    headlineBottom: "FOR PRESIDENT.",
    slogan: "One Club. One Vision. Infinite Ideas.",
    primaryCta: "MEET THE PRESIDENT",
    secondaryCta: "SUBMIT YOUR IDEAS",
  },
  profile: {
    eyebrow: "EXECUTIVE DOSSIER // 01",
    title: "THE MAN. THE VISION. THE PRESIDENT.",
    // Edit Vini's biography paragraphs below:
    biography: [
      "Long before the campaign posters went up and the podium was polished, Vini had one radical belief: a university club shouldn't feel like a Tuesday afternoon spreadsheet.",
      "As President of CFM Club, Vini has championed bold initiatives, late-night project sprints, and an open-door policy for every member with an ambitious idea — or even a half-baked one sketched on a napkin.",
      "This campaign is built on a simple promise: we take the club seriously, we take our ideas seriously, and we refuse to let another semester pass without building something unforgettable.",
    ],
  },
  agenda: {
    eyebrow: "OFFICIAL PLATFORM",
    title: "THE PRESIDENTIAL AGENDA",
    items: [
      {
        number: "01",
        statement: "MORE EVENTS, LESS BORING DAYS.",
        footnote: "Executive Order on Campus Energy",
      },
      {
        number: "02",
        statement: "BETTER IDEAS, BIGGER PROJECTS.",
        footnote: "Department of Ambitious Shipping",
      },
      {
        number: "03",
        statement: "MORE HACKATHONS, MORE INNOVATION.",
        footnote: "The 48-Hour Caffeine Accord",
      },
      {
        number: "04",
        statement: "NO BAD IDEAS LEFT BEHIND.",
        footnote: "Universal Suggestion Protection Act",
      },
      {
        number: "05",
        statement: "A BETTER CFM FOR EVERYONE.",
        footnote: "Article I of the Club Constitution",
      },
    ] satisfies ManifestoItem[],
  },
  promises: {
    eyebrow: "POLICY & PROCLAMATIONS",
    title: "WE HAVE A PLAN.",
    subtitle:
      "A five-point legislative blueprint drafted in good faith, high spirits, and questionable amounts of espresso.",
    items: [
      {
        code: "BILL NO. 01",
        headline: "A hackathon in every corner.",
        detail:
          "From first-time builders to seasoned finalists, every semester deserves flagship buildathons with real mentors, real demos, and zero filler.",
        stamp: "PRIORITY",
      },
      {
        code: "BILL NO. 02",
        headline: "More events than excuses.",
        detail:
          "If a calendar week looks suspiciously empty, the Presidential Office reserves the right to schedule a mixer, speaker night, or build jam.",
        stamp: "RATIFIED",
      },
      {
        code: "BILL NO. 03",
        headline:
          "Free coffee for revolutionary ideas (subject to presidential approval).",
        detail:
          "Submit a genuinely transformative club proposal and the executive branch will personally consider sponsoring your next cup.",
        stamp: "PROPOSED",
      },
      {
        code: "BILL NO. 04",
        headline: "More workshops, fewer boring afternoons.",
        detail:
          "Hands-on sessions led by people who actually build things — practical skills, live critiques, and zero 90-slide monologues.",
        stamp: "ACTIVE",
      },
      {
        code: "BILL NO. 05",
        headline: "A five-year plan to eliminate boring club meetings.",
        detail:
          "If a meeting could have been a two-line announcement, it will be. Club time belongs to creating, connecting, and shipping.",
        stamp: "MANDATE",
      },
    ] satisfies CampaignPromise[],
  },
  ideasBox: {
    eyebrow: "THE CFM IDEAS BOX",
    title: "YOUR IDEA. OUR NEXT MOVE.",
    supportingText:
      "Every great movement starts with an idea. Tell us what CFM should do next.",
    submitLabel: "SUBMIT YOUR IDEA →",
    successMessage: "YOUR IDEA HAS BEEN DELIVERED TO THE PRESIDENTIAL OFFICE.",
  },
  footer: {
    headline: "VOTE VINI. BE PART OF THE MOVEMENT.",
    subtext: "An unofficial campaign for the future of CFM Club.",
    paidForBy: "PAID FOR BY THE COMMITTEE TO KEEP CFM INTERESTING",
  },
  navigation: [
    { label: "Campaign", href: "/#hero" },
    { label: "Meet Vini", href: "/#meet-the-president" },
    { label: "The Plan", href: "/#the-plan" },
    { label: "Meet the Team", href: "/team" },
    { label: "Ideas Box", href: "/#ideas-box" },
  ],
} as const;
