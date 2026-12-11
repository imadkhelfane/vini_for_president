import { CAMPAIGN_CONFIG } from "@/data/campaign";

export type TeamTier = "president" | "executive";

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
 * CENTRALIZED TEAM DIRECTORY (3 POSITIONS)
 * --------------------------------------
 * Update names, photographs, and descriptions here.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  // Row 1 — President
  {
    id: "president",
    officeCode: "OFFICE 01 // COMMANDER-IN-CHIEF",
    name: "Belhadj Mohamed Houssam Eddine",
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
    name: "Haouem Haider",
    position: "Vice President",
    department: "Executive Office",
    tier: "executive",
    imagePath: "/images/team/vice-president.jpg",
    description:
      "Co-architect of the presidential agenda, keeping initiatives aligned and turning ambitious campaign promises into reality.",
    mandate:
      "Oversees executive execution, steps in whenever Vini is double-booked, and champions member initiatives.",
  },
  {
    id: "secretary-general",
    officeCode: "OFFICE 03 // EXECUTIVE",
    name: "Chaima Amrouche",
    position: "Secretary General",
    department: "Executive Secretariat",
    tier: "executive",
    imagePath: "/images/team/secretary-general.jpg",
    description:
      "Keeper of the official CFM ledger, ensuring club operations run with precision and zero boring-meeting bloat.",
    mandate:
      "Manages club records, meeting agendas, official communications, and institutional continuity.",
  },
];
