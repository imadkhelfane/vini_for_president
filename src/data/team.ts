import { CAMPAIGN_CONFIG } from "@/data/campaign";

export type TeamTier = "president" | "executive" | "department";

export interface TeamMember {
  id: string;
  officeCode: string;
  name: string;
  position: string;
  department?: string;
  tier: TeamTier;
  /**
   * Place member photos inside public/images/team/ (or update path below).
   * Until a real photo is added, the card displays a neutral archival placeholder.
   */
  imagePath: string;
  description: string;
  mandate: string;
}

export const TEAM_PAGE_CONFIG = {
  eyebrow: "CFM CLUB • EXECUTIVE CABINET",
  title: "THE PEOPLE BEHIND THE MOVEMENT.",
  subtitle:
    "Great leadership is never a one-person show. Meet the team working together to make CFM bigger, better and bolder.",
} as const;

/**
 * CENTRALIZED TEAM DIRECTORY (8 POSITIONS)
 * --------------------------------------
 * Update names, photographs, departments, and descriptions here.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  // Row 1 — President
  {
    id: "president",
    officeCode: "OFFICE 01 // COMMANDER-IN-CHIEF",
    name: CAMPAIGN_CONFIG.candidate.name,
    position: "President",
    department: "Executive Office",
    tier: "president",
    imagePath: CAMPAIGN_CONFIG.candidate.portraitPath,
    description:
      "Leading CFM Club with high-conviction vision, questionable amounts of espresso, and an open-door policy for every bold idea on campus.",
    mandate:
      "Sets the strategic direction of CFM Club, signs off on flagship hackathons, and ensures no good idea is left behind.",
  },

  // Row 2 — Executive Leadership
  {
    id: "vice-president",
    officeCode: "OFFICE 02 // EXECUTIVE",
    name: "Name to be announced",
    position: "Vice President",
    department: "Executive Office",
    tier: "executive",
    imagePath: "/images/team/vice-president.jpg",
    description:
      "Co-architect of the presidential agenda, keeping departments aligned and turning ambitious campaign promises into reality.",
    mandate:
      "Oversees cross-departmental execution, steps in whenever Vini is double-booked, and champions member initiatives.",
  },
  {
    id: "secretary-general",
    officeCode: "OFFICE 03 // EXECUTIVE",
    name: "Name to be announced",
    position: "Secretary General",
    department: "Executive Secretariat",
    tier: "executive",
    imagePath: "/images/team/secretary-general.jpg",
    description:
      "Keeper of the official CFM ledger, ensuring club operations run with precision and zero boring-meeting bloat.",
    mandate:
      "Manages club records, meeting agendas, official communications, and institutional continuity.",
  },

  // Row 3 — Department Heads
  {
    id: "events-head",
    officeCode: "DEPT 01 // OPERATIONS",
    name: "Name to be announced",
    position: "Head of Events Department",
    department: "Events Department",
    tier: "department",
    imagePath: "/images/team/events-head.jpg",
    description:
      "Responsible for making sure no calendar week looks suspiciously empty—from mixers to flagship hackathons.",
    mandate:
      "Plans, schedules, and executes CFM workshops, buildathons, competitions, and campus socials.",
  },
  {
    id: "marketing-head",
    officeCode: "DEPT 02 // COMMUNICATIONS",
    name: "Name to be announced",
    position: "Head of Marketing Department",
    department: "Marketing Department",
    tier: "department",
    imagePath: "/images/team/marketing-head.jpg",
    description:
      "Shapes the campaign voice, visual storytelling, and campus-wide hype for every CFM announcement.",
    mandate:
      "Leads brand identity, social campaigns, event promotion, and creative direction.",
  },
  {
    id: "external-relations-head",
    officeCode: "DEPT 03 // PARTNERSHIPS",
    name: "Name to be announced",
    position: "Head of External Relations Department",
    department: "External Relations Department",
    tier: "department",
    imagePath: "/images/team/external-relations-head.jpg",
    description:
      "Builds bridges with industry sponsors, guest speakers, and partner organizations beyond campus.",
    mandate:
      "Cultivates sponsorships, speaker outreach, alumni ties, and inter-club collaborations.",
  },
  {
    id: "hr-head",
    officeCode: "DEPT 04 // PEOPLE",
    name: "Name to be announced",
    position: "Head of Human Resources Department",
    department: "Human Resources Department",
    tier: "department",
    imagePath: "/images/team/hr-head.jpg",
    description:
      "Dedicated to member onboarding, team culture, and making sure every newcomer feels at home in CFM.",
    mandate:
      "Drives recruitment, member engagement, internal team health, and leadership development.",
  },
  {
    id: "it-head",
    officeCode: "DEPT 05 // TECHNOLOGY",
    name: "Name to be announced",
    position: "Head of IT Department",
    department: "IT Department",
    tier: "department",
    imagePath: "/images/team/it-head.jpg",
    description:
      "Keeps the digital infrastructure, campaign platforms, and technical tooling fast, secure, and online.",
    mandate:
      "Maintains CFM websites, automation pipelines, technical workshops, and hackathon infrastructure.",
  },
];
