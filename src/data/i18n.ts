import { IDEA_CATEGORIES, type IdeaCategory } from "@/data/campaign";
import type { TeamTier } from "@/data/team";

export type Locale = "en" | "fr" | "ar";

export const LOCALE_OPTIONS: {
  code: Locale;
  shortLabel: string;
  label: string;
  dir: "ltr" | "rtl";
}[] = [
  { code: "en", shortLabel: "EN", label: "English", dir: "ltr" },
  { code: "fr", shortLabel: "FR", label: "Français", dir: "ltr" },
  { code: "ar", shortLabel: "AR", label: "العربية", dir: "rtl" },
];

export interface LocalizedTeamMember {
  id: string;
  officeCode: string;
  name: string;
  position: string;
  department: string;
  tier: TeamTier;
  imagePath: string;
  description: string;
  mandate: string;
}

export interface TranslationDictionary {
  nav: {
    campaign: string;
    meetVini: string;
    thePlan: string;
    meetTeam: string;
    ideasBox: string;
    submitIdea: string;
    submitIdeasLong: string;
    menu: string;
    close: string;
    tagline: string;
  };
  hero: {
    eyebrow: string;
    clubBadge: string;
    platformLabel: string;
    slogan: string;
    headlineTop: string;
    headlineBottom: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    archiveLabel: string;
    archiveRight: string;
    scrollCue: string;
  };
  profile: {
    eyebrow: string;
    title: string;
    term: string;
    nameLabel: string;
    positionLabel: string;
    positionValue: string;
    orgLabel: string;
    orgValue: string;
    biography: string[];
  };
  agenda: {
    eyebrow: string;
    title: string;
    items: { number: string; statement: string; footnote: string }[];
  };
  promises: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      code: string;
      headline: string;
      detail: string;
      stamp: string;
    }[];
  };
  ideasBox: {
    eyebrow: string;
    title: string;
    supportingText: string;
    deskTitle: string;
    deskDesc: string;
    formCode: string;
    requiredNote: string;
    titleLabel: string;
    titlePlaceholder: string;
    categoryLabel: string;
    categories: Record<IdeaCategory, string>;
    descriptionLabel: string;
    descriptionPlaceholder: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    optionalTag: string;
    submitLabel: string;
    submittingLabel: string;
    successBadge: string;
    successMessage: string;
    dispatchRef: string;
    submitAnother: string;
    officeNotice: string;
    networkError: string;
  };
  footer: {
    headline: string;
    subtext: string;
    paidForBy: string;
    executiveOffice: string;
  };
  teamPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    rosterLabel: string;
    rosterCount: string;
    charter: string;
    submitIdeaLink: string;
    tier1Label: string;
    tier1Count: string;
    tier2Badge: string;
    tier2Title: string;
    openDoorLabel: string;
    openDoorTitle: string;
    openDoorCta: string;
    presidentBadge: string;
    readMandate: string;
    hideMandate: string;
    viewMandate: string;
    hideShortMandate: string;
    portraitPlaceholder: string;
    members: LocalizedTeamMember[];
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  en: {
    nav: {
      campaign: "Campaign",
      meetVini: "Meet Vini",
      thePlan: "The Plan",
      meetTeam: "Meet the Team",
      ideasBox: "Ideas Box",
      submitIdea: "Submit Idea",
      submitIdeasLong: "Submit Your Ideas →",
      menu: "Menu",
      close: "Close",
      tagline: "FOR PRESIDENT",
    },
    hero: {
      eyebrow: "THE FUTURE OF CFM STARTS HERE.",
      clubBadge: "CFM CLUB • EXECUTIVE CAMPAIGN",
      platformLabel: "OFFICIAL CAMPAIGN PLATFORM",
      slogan: "One Club. One Vision. Infinite Ideas.",
      headlineTop: "VINI",
      headlineBottom: "FOR PRESIDENT.",
      description:
        "For 10 years, CFM Club has been powered by bold ambition, late-night builds, and a refusal to settle for ordinary. Now it’s time to carry that legacy forward—louder, sharper, and dramatically less boring. Step up, bring your boldest ideas, and join us in shaping the Second Generation of CFM.",
      primaryCta: "MEET THE PRESIDENT",
      secondaryCta: "SUBMIT YOUR IDEAS",
      archiveLabel: "ARCHIVE // VINI-01",
      archiveRight: "CFM CLUB PRESIDENCY",
      scrollCue: "Scroll to inspect the platform",
    },
    profile: {
      eyebrow: "EXECUTIVE DOSSIER // 01",
      title: "THE MAN. THE VISION. THE PRESIDENT.",
      term: "2026–2027 Administration",
      nameLabel: "Name",
      positionLabel: "Position",
      positionValue: "President of CFM Club",
      orgLabel: "Organization",
      orgValue: "CFM Club",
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
      ],
    },
    promises: {
      eyebrow: "POLICY & PROCLAMATIONS",
      title: "WE HAVE A PLAN.",
      subtitle:
        "A five-point legislative blueprint drafted in good faith, high spirits, and questionable amounts of espresso.",
      items: [
        {
          code: "BILL NO. 01",
          headline:
            "Free coffee for revolutionary ideas (subject to presidential approval).",
          detail:
            "Submit a genuinely transformative club proposal and the executive branch will personally consider sponsoring your next cup.",
          stamp: "PROPOSED",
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
          headline: "A hackathon in every corner.",
          detail:
            "From first-time builders to seasoned finalists, every semester deserves flagship buildathons with real mentors, real demos, and zero filler.",
          stamp: "PRIORITY",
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
          headline: "A two-year plan to rise with our club's standards.",
          detail:
            "the image of our club is the image of us after all..",
          stamp: "MANDATE",
        },
      ],
    },
    ideasBox: {
      eyebrow: "THE CFM IDEAS BOX",
      title: "YOUR IDEA. OUR NEXT MOVE.",
      supportingText:
        "Every great movement starts with an idea. Tell us what CFM should do next.",
      deskTitle: "DIRECT TO EXECUTIVE DESK",
      deskDesc:
        "Every submission is logged directly into the official CFM Club ledger for review by Vini and the cabinet.",
      formCode: "FORM CFM-2026 // IDEA DISPATCH",
      requiredNote: "* REQUIRED",
      titleLabel: "Idea Title *",
      titlePlaceholder: "e.g., 24-Hour Campus Buildathon & Espresso Bar",
      categoryLabel: "Category *",
      categories: {
        Events: "Events",
        Workshops: "Workshops",
        Hackathons: "Hackathons",
        Competitions: "Competitions",
        Entertainment: "Entertainment",
        Partnerships: "Partnerships",
        Other: "Other",
      },
      descriptionLabel: "Idea Description *",
      descriptionPlaceholder:
        "Explain what CFM should do, who it helps, and why Vini should sign it into law...",
      nameLabel: "Your Name",
      namePlaceholder: "Citizen of CFM",
      emailLabel: "Email",
      emailPlaceholder: "you@university.edu",
      optionalTag: "(Optional)",
      submitLabel: "SUBMIT YOUR IDEA →",
      submittingLabel: "TRANSMITTING TO PRESIDENTIAL OFFICE...",
      successBadge: "RECEIVED & STAMPED",
      successMessage: "YOUR IDEA HAS BEEN DELIVERED TO THE PRESIDENTIAL OFFICE.",
      dispatchRef: "DISPATCH REFERENCE:",
      submitAnother: "SUBMIT ANOTHER IDEA →",
      officeNotice: "OFFICE NOTICE",
      networkError:
        "Network error while contacting the Presidential Office. Please check your connection and try again.",
    },
    footer: {
      headline: "VOTE VINI. BE PART OF THE MOVEMENT.",
      subtext: "An unofficial campaign for the future of CFM Club.",
      paidForBy: "PAID FOR BY THE COMMITTEE TO KEEP CFM INTERESTING",
      executiveOffice: "Executive Office",
    },
    teamPage: {
      eyebrow: "CFM CLUB • EXECUTIVE CABINET",
      title: "THE PEOPLE BEHIND THE MOVEMENT.",
      subtitle:
        "Great leadership is never a one-person show. Meet the team working together to make CFM bigger, better and bolder.",
      rosterLabel: "LEADERSHIP ROSTER",
      rosterCount: "3 Executive Offices",
      charter: "ORGANIZATIONAL CHARTER // 2026–2027",
      submitIdeaLink: "SUBMIT AN IDEA TO THE CABINET →",
      tier1Label: "TIER 01 // THE PRESIDENCY",
      tier1Count: "01 OF 03",
      tier2Badge: "TIER 02 // EXECUTIVE LEADERSHIP",
      tier2Title: "Vice President & Secretary General",
      openDoorLabel: "OPEN DOOR POLICY",
      openDoorTitle: "Have a bold idea for the executive team?",
      openDoorCta: "SUBMIT TO IDEAS BOX →",
      presidentBadge: "CFM PRESIDENT",
      readMandate: "Read Office Mandate",
      hideMandate: "Hide Office Mandate",
      viewMandate: "View Mandate",
      hideShortMandate: "Hide Mandate",
      portraitPlaceholder: "PORTRAIT PLACEHOLDER",
      members: [
        {
          id: "president",
          officeCode: "OFFICE 01 // COMMANDER-IN-CHIEF",
          name: "Belhadj Mohamed Houssam Eddine",
          position: "President",
          department: "Executive Office",
          tier: "president",
          imagePath: "/images/vini-portrait.jpg",
          description:
            "Leading CFM Club with high-conviction vision, questionable amounts of espresso, and an open-door policy for every bold idea on campus.",
          mandate:
            "Sets the strategic direction of CFM Club, signs off on flagship hackathons, and ensures no good idea is left behind.",
        },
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
      ],
    },
  },

  fr: {
    nav: {
      campaign: "Campagne",
      meetVini: "Rencontrer Vini",
      thePlan: "Le Plan",
      meetTeam: "L'Équipe",
      ideasBox: "Boîte à Idées",
      submitIdea: "Proposer",
      submitIdeasLong: "Soumettre vos Idées →",
      menu: "Menu",
      close: "Fermer",
      tagline: "POUR PRÉSIDENT",
    },
    hero: {
      eyebrow: "L'AVENIR DU CFM COMMENCE ICI.",
      clubBadge: "CLUB CFM • CAMPAGNE EXÉCUTIVE",
      platformLabel: "PROGRAMME OFFICIEL DE CAMPAGNE",
      slogan: "Un Club. Une Vision. Des Idées Infinies.",
      headlineTop: "VINI",
      headlineBottom: "PRÉSIDENT.",
      description:
        "Depuis 10 ans, le Club CFM est porté par une ambition audacieuse, des nuits de création et le refus de se contenter de l'ordinaire. Il est temps de porter cet héritage plus loin — plus fort, plus précis et infiniment moins ennuyeux. Passez à l'action, apportez vos idées les plus folles et façonnez avec nous la Deuxième Génération du CFM.",
      primaryCta: "RENCONTRER LE PRÉSIDENT",
      secondaryCta: "SOUMETTRE VOS IDÉES",
      archiveLabel: "ARCHIVE // VINI-01",
      archiveRight: "PRÉSIDENCE DU CLUB CFM",
      scrollCue: "Faites défiler pour découvrir le programme",
    },
    profile: {
      eyebrow: "DOSSIER EXÉCUTIF // 01",
      title: "L'HOMME. LA VISION. LE PRÉSIDENT.",
      term: "Mandat 2026–2027",
      nameLabel: "Nom",
      positionLabel: "Poste",
      positionValue: "Président du Club CFM",
      orgLabel: "Organisation",
      orgValue: "Club CFM",
      biography: [
        "Bien avant que les affiches de campagne ne soient imprimées et le pupitre poli, Vini avait une conviction radicale : un club universitaire ne doit jamais ressembler à un tableur du mardi après-midi.",
        "En tant que Président du Club CFM, Vini défend les initiatives audacieuses, les sprints de projets nocturnes et une politique de porte ouverte pour chaque membre ayant une grande idée — même griffonnée sur une serviette.",
        "Cette campagne repose sur une promesse simple : nous prenons le club au sérieux, nous prenons vos idées au sérieux, et nous refusons de laisser passer un autre semestre sans bâtir quelque chose d'inoubliable.",
      ],
    },
    agenda: {
      eyebrow: "PROGRAMME OFFICIEL",
      title: "L'AGENDA PRÉSIDENTIEL",
      items: [
        {
          number: "01",
          statement: "PLUS D'ÉVÉNEMENTS, MOINS DE JOURS ENNUYEUX.",
          footnote: "Décret sur l'Énergie du Campus",
        },
        {
          number: "02",
          statement: "DE MEILLEURES IDÉES, DE PLUS GRANDS PROJETS.",
          footnote: "Ministère des Projets Ambitieux",
        },
        {
          number: "03",
          statement: "PLUS DE HACKATHONS, PLUS D'INNOVATION.",
          footnote: "L'Accord Caféine de 48 Heures",
        },
        {
          number: "04",
          statement: "AUCUNE IDÉE LAISSÉE POUR COMPTE.",
          footnote: "Loi Universelle de Protection des Suggestions",
        },
        {
          number: "05",
          statement: "UN MEILLEUR CFM POUR TOUS.",
          footnote: "Article I de la Constitution du Club",
        },
      ],
    },
    promises: {
      eyebrow: "POLITIQUE & PROCLAMATIONS",
      title: "NOUS AVONS UN PLAN.",
      subtitle:
        "Un programme législatif en cinq points rédigé avec bonne foi, enthousiasme et des quantités discutables d'espresso.",
      items: [
        {
          code: "PROJET N° 01",
          headline:
            "Café gratuit pour les idées révolutionnaires (sous réserve d'approbation présidentielle).",
          detail:
            "Soumettez une proposition véritablement transformatrice et l'exécutif envisagera personnellement de sponsoriser votre prochain café.",
          stamp: "PROPOSÉ",
        },
        {
          code: "PROJET N° 02",
          headline: "Plus d'événements que d'excuses.",
          detail:
            "Si une semaine du calendrier semble suspectement vide, le Bureau Présidentiel se réserve le droit d'organiser une rencontre, une conférence ou un build jam.",
          stamp: "RATIFIÉ",
        },
        {
          code: "PROJET N° 03",
          headline: "Un hackathon à chaque coin du campus.",
          detail:
            "Des débutants aux finalistes aguerris, chaque semestre mérite des hackathons phares avec de vrais mentors, de vraies démos et zéro remplissage.",
          stamp: "PRIORITÉ",
        },
        {
          code: "PROJET N° 04",
          headline: "Plus d'ateliers, moins d'après-midis ennuyeux.",
          detail:
            "Des sessions pratiques animées par des bâtisseurs — des compétences concrètes, des retours en direct et zéro monologue de 90 diapositives.",
          stamp: "ACTIF",
        },
        {
          code: "PROJET N° 05",
          headline:
            "Un plan sur deux ans pour élever les standards de notre club.",
          detail:
            "Après tout, l'image de notre club est le reflet de notre propre image...",
          stamp: "MANDAT",
        },
      ],
    },
    ideasBox: {
      eyebrow: "LA BOÎTE À IDÉES CFM",
      title: "VOTRE IDÉE. NOTRE PROCHAIN COUP.",
      supportingText:
        "Chaque grand mouvement commence par une idée. Dites-nous ce que le CFM doit faire ensuite.",
      deskTitle: "DIRECTEMENT AU BUREAU EXÉCUTIF",
      deskDesc:
        "Chaque proposition est enregistrée directement dans le registre officiel du Club CFM pour examen par Vini et son cabinet.",
      formCode: "FORMULAIRE CFM-2026 // ENVOI D'IDÉE",
      requiredNote: "* OBLIGATOIRE",
      titleLabel: "Titre de l'idée *",
      titlePlaceholder: "ex. : Buildathon 24h & Bar à Espresso",
      categoryLabel: "Catégorie *",
      categories: {
        Events: "Événements",
        Workshops: "Ateliers",
        Hackathons: "Hackathons",
        Competitions: "Compétitions",
        Entertainment: "Divertissement",
        Partnerships: "Partenariats",
        Other: "Autre",
      },
      descriptionLabel: "Description de l'idée *",
      descriptionPlaceholder:
        "Expliquez ce que le CFM devrait faire, qui cela aide et pourquoi Vini devrait le signer...",
      nameLabel: "Votre Nom",
      namePlaceholder: "Citoyen du CFM",
      emailLabel: "E-mail",
      emailPlaceholder: "vous@universite.edu",
      optionalTag: "(Optionnel)",
      submitLabel: "SOUMETTRE VOTRE IDÉE →",
      submittingLabel: "TRANSMISSION AU BUREAU PRÉSIDENTIEL...",
      successBadge: "REÇUE & TAMPONNÉE",
      successMessage: "VOTRE IDÉE A ÉTÉ REMISE AU BUREAU PRÉSIDENTIEL.",
      dispatchRef: "RÉFÉRENCE D'ENVOI :",
      submitAnother: "SOUMETTRE UNE AUTRE IDÉE →",
      officeNotice: "AVIS DU BUREAU",
      networkError:
        "Erreur réseau lors de la connexion au Bureau Présidentiel. Veuillez vérifier votre connexion et réessayer.",
    },
    footer: {
      headline: "VOTEZ VINI. REJOIGNEZ LE MOUVEMENT.",
      subtext: "Une campagne non officielle pour l'avenir du Club CFM.",
      paidForBy: "FINANCÉ PAR LE COMITÉ POUR GARDER LE CFM INTÉRESSANT",
      executiveOffice: "Bureau Exécutif",
    },
    teamPage: {
      eyebrow: "CLUB CFM • CABINET EXÉCUTIF",
      title: "LES VISAGES DERRIÈRE LE MOUVEMENT.",
      subtitle:
        "Un grand leadership n'est jamais l'affaire d'une seule personne. Découvrez l'équipe qui œuvre ensemble pour rendre le CFM plus grand, meilleur et plus audacieux.",
      rosterLabel: "DIRECTION",
      rosterCount: "3 Postes Exécutifs",
      charter: "CHARTE ORGANISATIONNELLE // 2026–2027",
      submitIdeaLink: "SOUMETTRE UNE IDÉE AU CABINET →",
      tier1Label: "NIVEAU 01 // LA PRÉSIDENCE",
      tier1Count: "01 SUR 03",
      tier2Badge: "NIVEAU 02 // DIRECTION EXÉCUTIVE",
      tier2Title: "Vice-Président & Secrétaire Général",
      openDoorLabel: "POLITIQUE DE PORTE OUVERTE",
      openDoorTitle: "Une idée audacieuse pour l'équipe exécutive ?",
      openDoorCta: "ENVOYER À LA BOÎTE À IDÉES →",
      presidentBadge: "PRÉSIDENT CFM",
      readMandate: "Lire le Mandat",
      hideMandate: "Masquer le Mandat",
      viewMandate: "Voir le Mandat",
      hideShortMandate: "Masquer",
      portraitPlaceholder: "PORTRAIT À VENIR",
      members: [
        {
          id: "president",
          officeCode: "BUREAU 01 // COMMANDANT EN CHEF",
          name: "Belhadj Mohamed Houssam Eddine",
          position: "Président",
          department: "Bureau Exécutif",
          tier: "president",
          imagePath: "/images/vini-portrait.jpg",
          description:
            "Dirige le Club CFM avec une vision affirmée, des quantités discutables d'espresso et une politique de porte ouverte pour chaque idée audacieuse.",
          mandate:
            "Définit l'orientation stratégique du Club CFM, valide les hackathons phares et veille à ce qu'aucune bonne idée ne soit oubliée.",
        },
        {
          id: "vice-president",
          officeCode: "BUREAU 02 // EXÉCUTIF",
          name: "Haouem Haider",
          position: "Vice-Président",
          department: "Bureau Exécutif",
          tier: "executive",
          imagePath: "/images/team/vice-president.jpg",
          description:
            "Co-architecte de l'agenda présidentiel, assurant la coordination des initiatives et transformant les promesses en réalisations.",
          mandate:
            "Supervise l'exécution, prend le relais lorsque Vini est surbooké et soutient les initiatives des membres.",
        },
        {
          id: "secretary-general",
          officeCode: "BUREAU 03 // EXÉCUTIF",
          name: "Chaima Amrouche",
          position: "Secrétaire Général",
          department: "Secrétariat Exécutif",
          tier: "executive",
          imagePath: "/images/team/secretary-general.jpg",
          description:
            "Gardien du registre officiel du CFM, veillant à la rigueur des opérations sans réunions interminables.",
          mandate:
            "Gère les archives du club, les ordres du jour, les communications officielles et la continuité institutionnelle.",
        },
      ],
    },
  },

  ar: {
    nav: {
      campaign: "الحملة",
      meetVini: "تعرّف على فيني",
      thePlan: "الخطة",
      meetTeam: "فريق العمل",
      ideasBox: "صندوق الأفكار",
      submitIdea: "أرسل فكرة",
      submitIdeasLong: "أرسل أفكارك ←",
      menu: "القائمة",
      close: "إغلاق",
      tagline: "للرئاسة",
    },
    hero: {
      eyebrow: "مستقبل نادي CFM يبدأ هنا.",
      clubBadge: "نادي CFM • الحملة الرئاسية",
      platformLabel: "البرنامج الرسمي للحملة",
      slogan: "نادٍ واحد. رؤية واحدة. أفكار لا تنتهي.",
      headlineTop: "فيني",
      headlineBottom: "للرئاسة.",
      description:
        "منذ 10 سنوات، يستمد نادي CFM قوته من الطموح الجريء، وساعات البناء المتأخرة، ورفض الاكتفاء بالعادي. حان الوقت الآن لحمل هذا الإرث إلى الأمام — بصوت أعلى، ورؤية أحدّ، وملل أقل بكثير. بادر، شاركنا أفكارك الأكثر جرأة، وانضم إلينا في صناعة الجيل الثاني من CFM.",
      primaryCta: "تعرّف على الرئيس",
      secondaryCta: "أرسل أفكارك",
      archiveLabel: "الأرشيف // VINI-01",
      archiveRight: "رئاسة نادي CFM",
      scrollCue: "مرّر للأسفل لاستعراض البرنامج",
    },
    profile: {
      eyebrow: "الملف التنفيذي // 01",
      title: "الرجل. الرؤية. الرئيس.",
      term: "فترة 2026–2027",
      nameLabel: "الاسم",
      positionLabel: "المنصب",
      positionValue: "رئيس نادي CFM",
      orgLabel: "المنظمة",
      orgValue: "نادي CFM",
      biography: [
        "قبل تعليق ملصقات الحملة بوقت طويل، كان لدى فيني قناعة راسخة: النادي الجامعي لا يجب أن يبدو وكأنه جدول بيانات ممل بعد ظهر يوم الثلاثاء.",
        "بصفته رئيس نادي CFM، قاد فيني المبادرات الجريئة، وسباقات المشاريع الليلية، وسياسة الباب المفتوح لكل عضو يملك فكرة طموحة — حتى لو كانت مكتوبة على منديل ورقي.",
        "تقوم هذه الحملة على وعد بسيط: نأخذ النادي على محمل الجد، ونأخذ أفكاركم على محمل الجد، ونرفض أن يمر فصل دراسي آخر دون بناء شيء لا يُنسى.",
      ],
    },
    agenda: {
      eyebrow: "البرنامج الرسمي",
      title: "الأجندة الرئاسية",
      items: [
        {
          number: "01",
          statement: "فعاليات أكثر، أيام مملة أقل.",
          footnote: "مرسوم تنفيذي لطاقة الحرم الجامعي",
        },
        {
          number: "02",
          statement: "أفكار أفضل، مشاريع أكبر.",
          footnote: "إدارة الإنجاز والطموح",
        },
        {
          number: "03",
          statement: "هاكاثونات أكثر، ابتكار أكثر.",
          footnote: "اتفاقية الكافيين لـ 48 ساعة",
        },
        {
          number: "04",
          statement: "لا تُترك أي فكرة خلف الركب.",
          footnote: "قانون حماية المقترحات الشامل",
        },
        {
          number: "05",
          statement: "نادي CFM أفضل للجميع.",
          footnote: "المادة الأولى من دستور النادي",
        },
      ],
    },
    promises: {
      eyebrow: "السياسات والإعلانات",
      title: "لدينا خطة.",
      subtitle:
        "خطة تشريعية من خمس نقاط صيغت بحسن نية، وروح عالية، وكميات مشكوك فيها من الإسبريسو.",
      items: [
        {
          code: "مشروع 01",
          headline: "قهوة مجانية للأفكار الثورية (رهناً بموافقة الرئيس).",
          detail:
            "قدّم مقترحاً يغيّر قواعد اللعبة في النادي، وستنظر الرئاسة شخصياً في رعاية كوب قهوتك القادم.",
          stamp: "مقترح",
        },
        {
          code: "مشروع 02",
          headline: "فعاليات أكثر من الأعذار.",
          detail:
            "إذا بدا أي أسبوع في التقويم فارغاً بشكل مريب، يحتفظ مكتب الرئاسة بحق جدولة لقاء أو أمسية حوارية أو تحدّي بناء.",
          stamp: "مُعتمد",
        },
        {
          code: "مشروع 03",
          headline: "هاكاثون في كل زاوية.",
          detail:
            "من المبتدئين إلى المتنافسين المخضرمين، يستحق كل فصل دراسي هاكاثوناً رائداً مع مرشدين حقيقيين وعروض حقيقية بلا حشو.",
          stamp: "أولوية",
        },
        {
          code: "مشروع 04",
          headline: "ورش عمل أكثر، وأمسيات مملة أقل.",
          detail:
            "جلسات تطبيقية يقودها من يبنون المشاريع فعلاً — مهارات عملية، ونقد بنّاء، وصفر محاضرات من 90 شريحة.",
          stamp: "نشط",
        },
        {
          code: "مشروع 05",
          headline: "خطة لمدة عامين للارتقاء بمعايير نادينا.",
          detail:
            "فصورة نادينا هي صورتنا جميعاً في نهاية المطاف..",
          stamp: "تفويض",
        },
      ],
    },
    ideasBox: {
      eyebrow: "صندوق أفكار CFM",
      title: "فكرتك. خطوتنا القادمة.",
      supportingText:
        "كل حركة عظيمة تبدأ بفكرة. أخبرنا بما يجب أن يفعله نادي CFM تالياً.",
      deskTitle: "مباشرة إلى المكتب التنفيذي",
      deskDesc:
        "يتم تسجيل كل فكرة مباشرة في السجل الرسمي لنادي CFM لمراجعتها من قِبل فيني والفريق التنفيذي.",
      formCode: "نموذج CFM-2026 // إرسال فكرة",
      requiredNote: "* مطلوب",
      titleLabel: "عنوان الفكرة *",
      titlePlaceholder: "مثال: هاكاثون جامعي لمدة 24 ساعة مع ركن قهوة",
      categoryLabel: "الفئة *",
      categories: {
        Events: "الفعاليات",
        Workshops: "ورش العمل",
        Hackathons: "الهاكاثونات",
        Competitions: "المسابقات",
        Entertainment: "الترفيه",
        Partnerships: "الشراكات",
        Other: "أخرى",
      },
      descriptionLabel: "وصف الفكرة *",
      descriptionPlaceholder:
        "اشرح ما الذي يجب أن يفعله النادي، ومن سيستفيد، ولماذا يستحق توقيع فيني...",
      nameLabel: "اسمك",
      namePlaceholder: "عضو في CFM",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "you@university.edu",
      optionalTag: "(اختياري)",
      submitLabel: "أرسل فكرتك ←",
      submittingLabel: "جارٍ الإرسال إلى مكتب الرئاسة...",
      successBadge: "تم الاستلام والختم",
      successMessage: "تم تسليم فكرتك إلى مكتب الرئاسة بنجاح.",
      dispatchRef: "رقم المرجع:",
      submitAnother: "أرسل فكرة أخرى ←",
      officeNotice: "إشعار المكتب",
      networkError:
        "حدث خطأ في الشبكة أثناء الاتصال بمكتب الرئاسة. يرجى التحقق من اتصالك والمحاولة مجدداً.",
    },
    footer: {
      headline: "صوّت لفيني. كن جزءاً من الحركة.",
      subtext: "حملة غير رسمية لمستقبل نادي CFM.",
      paidForBy: "بدعم من لجنة إبقاء نادي CFM ممتعاً",
      executiveOffice: "المكتب التنفيذي",
    },
    teamPage: {
      eyebrow: "نادي CFM • المكتب التنفيذي",
      title: "الأشخاص خلف هذه الحركة.",
      subtitle:
        "القيادة العظيمة ليست عملاً فردياً أبداً. تعرّف على الفريق الذي يعمل معاً لجعل نادي CFM أكبر وأفضل وأكثر جرأة.",
      rosterLabel: "فريق القيادة",
      rosterCount: "3 مناصب تنفيذية",
      charter: "الميثاق التنظيمي // 2026–2027",
      submitIdeaLink: "أرسل فكرة إلى المكتب التنفيذي ←",
      tier1Label: "المستوى 01 // الرئاسة",
      tier1Count: "01 من 03",
      tier2Badge: "المستوى 02 // القيادة التنفيذية",
      tier2Title: "نائب الرئيس والأمين العام",
      openDoorLabel: "سياسة الباب المفتوح",
      openDoorTitle: "هل لديك فكرة جريئة للفريق التنفيذي؟",
      openDoorCta: "أرسل إلى صندوق الأفكار ←",
      presidentBadge: "رئيس CFM",
      readMandate: "اقرأ مهام المنصب",
      hideMandate: "إخفاء المهام",
      viewMandate: "عرض المهام",
      hideShortMandate: "إخفاء",
      portraitPlaceholder: "صورة قريباً",
      members: [
        {
          id: "president",
          officeCode: "المكتب 01 // القائد الأعلى",
          name: "بلحاج محمد حسام الدين",
          position: "الرئيس",
          department: "مكتب الرئاسة",
          tier: "president",
          imagePath: "/images/vini-portrait.jpg",
          description:
            "يقود نادي CFM برؤية واضحة، وكميات مشكوك فيها من الإسبريسو، وسياسة باب مفتوح لكل فكرة جريئة في الحرم الجامعي.",
          mandate:
            "يحدد التوجه الاستراتيجي لنادي CFM، ويعتمد الهاكاثونات الكبرى، ويضمن عدم ضياع أي فكرة جيدة.",
        },
        {
          id: "vice-president",
          officeCode: "المكتب 02 // تنفيذي",
          name: "هاوم حيدر",
          position: "نائب الرئيس",
          department: "المكتب التنفيذي",
          tier: "executive",
          imagePath: "/images/team/vice-president.jpg",
          description:
            "شريك في صياغة الأجندة الرئاسية، وتنسيق المبادرات وتحويل وعود الحملة الطموحة إلى واقع.",
          mandate:
            "يشرف على التنفيذ، وينوب عن فيني عند انشغاله، ويدعم مبادرات الأعضاء.",
        },
        {
          id: "secretary-general",
          officeCode: "المكتب 03 // تنفيذي",
          name: "شيماء عمروش",
          position: "الأمين العام",
          department: "الأمانة العامة",
          tier: "executive",
          imagePath: "/images/team/secretary-general.jpg",
          description:
            "حارس السجل الرسمي لنادي CFM، يضمن سير العمليات بدقة ومن دون اجتماعات مملة.",
          mandate:
            "يدير سجلات النادي وجداول الأعمال والمراسلات الرسمية واستمرارية العمل المؤسسي.",
        },
      ],
    },
  },
};

export { IDEA_CATEGORIES };

