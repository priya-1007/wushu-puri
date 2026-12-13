import emblemLogo from '../assets/images/emblem-logo.webp';

/**
 * About Us Page data aligned with DATAFIELD_PURI.docx Section B.
 * Unverified official names, years, and document links remain marked placeholders.
 */
export const ABOUT_ASSOCIATION_DATA = {
  pageHeadingPrimary: 'Forging Champions.',
  pageHeadingAccent: 'Honoring Tradition.',
  heroSubtitle:
    'The official district governing body dedicated to nurturing Taolu and Sanda martial artists across Puri, Odisha.',
  heroImage:
    'about/hero-squad-formation.webp',
  heroImageAlt: 'Puri District Wushu Association squad in disciplined formation',
  officialAssociationName: 'Puri District Wushu Association',
  associationLogo: emblemLogo,
  profileEyebrow: 'District Governing Body • WAO & WAI',
  profileHeading: 'The Official Home of Wushu in Puri District',
  associationIntroduction:
    'Operating as the recognized district unit under the Wushu Association of Odisha (WAO) and aligned with the Wushu Association of India (WAI), Puri District Wushu Association governs athlete registration, coach accreditation, referee certification, and official district championships.',
  foundationHistoryNarrative:
    'Our curriculum spans both competitive Taolu (Changquan, Nanquan, Taijiquan, and traditional weaponry) and Sanda (lei tai sparring), building clear athlete pathways across Puri Sadar, Konark, Pipili, and Nimapada.',
  profileStats: [
    { value: '[XX+]', label: 'Dojos', accent: 'text-heritage-red dark:text-temple-gold' },
    { value: '[XX+]', label: 'Coaches', accent: 'text-ocean-teal dark:text-temple-gold' },
    { value: '[XXX+]', label: 'Athletes', accent: 'text-deep-dark-teal dark:text-temple-gold' },
  ],
  profileImages: {
    primary:
      'about/taolu-sword-training.webp',
    primaryAlt: 'Wushu Taolu straight sword form training inside Puri dojo',
    secondary:
      'about/sanda-padwork-coaching.webp',
    secondaryAlt: 'Wushu Sanda padwork coaching session',
  },
  mission: {
    eyebrow: '01 • Our Mission',
    title: 'Grassroots to Greatness',
    statement:
      'To make structured Wushu training accessible across every block of Puri district—equipping youth with world-class Taolu and Sanda coaching, ethical sportsmanship, and competitive readiness.',
    points: [
      'Block-level dojo access across Puri Sadar, Konark, Pipili & Nimapada',
      'Structured Taolu forms and Sanda lei tai coaching',
      'Ethical sportsmanship, character, and youth fitness',
    ],
    image:
      'about/youth-athletes-bowing.webp',
    imageAlt: 'Young Wushu athletes bowing in discipline at Puri dojo',
    imageCaption: 'Grassroots Dojo Network • Puri District',
  },
  vision: {
    eyebrow: '02 • Our Vision',
    title: 'Odisha’s Premier Wushu Hub',
    statement:
      'To establish Puri as Odisha’s premier hub for Wushu excellence—producing national and international medalists while fostering lifelong discipline, resilience, and community pride.',
    points: [
      { icon: 'emoji_events', text: 'Consistent state, national & international medal pipeline' },
      { icon: 'verified', text: 'WAO & WAI accredited referee and coaching cadre' },
      { icon: 'workspace_premium', text: 'A proud, lifelong martial arts culture across Puri district' },
    ],
    image:
      'about/coastal-sunset-training.webp',
    imageAlt: 'Puri Wushu athletes training along the Puri coast at sunset',
    imageCaption: 'State, National & International Podiums',
  },
  historyMilestones: [
    {
      id: 'hist-1',
      milestoneYear: '[Year Founded]',
      historyMilestone: 'Foundation',
      milestoneDescription:
        'Established by dedicated martial arts pioneers in Puri to unify local Wushu practitioners.',
    },
    {
      id: 'hist-2',
      milestoneYear: '[Year]',
      historyMilestone: 'State Affiliation',
      milestoneDescription:
        'Recognized as the official district unit under the Wushu Association of Odisha.',
    },
    {
      id: 'hist-3',
      milestoneYear: '[Year]',
      historyMilestone: 'District Championships',
      milestoneDescription:
        'Launched annual Puri District Taolu & Sanda Championships for junior and senior athletes.',
    },
    {
      id: 'hist-4',
      milestoneYear: 'Present Day',
      historyMilestone: 'National Presence',
      milestoneDescription:
        'Puri athletes consistently representing Odisha at national and international podiums.',
    },
  ],
  coreValues: [
    {
      coreValueTitle: 'Discipline',
      coreValueExplanation: 'Consistent daily practice and mental composure on and off the mat.',
      icon: 'self_improvement',
      iconColor: 'text-ocean-teal dark:text-temple-gold',
    },
    {
      coreValueTitle: 'Respect',
      coreValueExplanation: 'Honoring coaches, opponents, officials, and the martial arts lineage.',
      icon: 'handshake',
      iconColor: 'text-heritage-red dark:text-temple-gold',
    },
    {
      coreValueTitle: 'Excellence',
      coreValueExplanation: 'Pursuing technical precision, peak conditioning, and competitive mastery.',
      icon: 'emoji_events',
      iconColor: 'text-temple-gold',
    },
    {
      coreValueTitle: 'Unity',
      coreValueExplanation: 'Standing together as one Puri Wushu family across every dojo.',
      icon: 'groups',
      iconColor: 'text-deep-dark-teal dark:text-temple-gold',
    },
  ],
  trainingGalleryStrip: [
    {
      src: 'about/traditional-weapon-rack.webp',
      alt: 'Traditional Wushu wooden weapon rack',
    },
    {
      src: 'about/judges-coaches-briefing.webp',
      alt: 'Certified Wushu judges and coaches briefing',
    },
    {
      src: 'about/youth-athletes-bowing.webp',
      alt: 'Young Wushu students performing respectful salute bow',
    },
  ],
};

export const ABOUT_WUSHU_DATA = {
  eyebrow: 'The Martial Art • IWUF & WAI Standard',
  sectionHeading: 'About Wushu',
  wushuOverview:
    'Wushu is the modern, internationally standardized Chinese martial art governed worldwide by the International Wushu Federation (IWUF) and in India by the Wushu Association of India (WAI). Combining explosive athleticism, traditional weapon mastery, and full-contact sparring, Wushu develops balance, agility, self-defense, and lifelong discipline.',
  taoluDescription:
    'Choreographed bare-hand routines—including Changquan, Nanquan, and Taijiquan—alongside traditional weaponry (Jian, Dao, Gun, Qiang) scored on stance precision, power, and speed.',
  sandaDescription:
    'Full-contact lei tai sparring integrating crisp boxing punches, dynamic kicks, and wrestling takedowns under strict protective gear and weight-division rules.',
  wushuFeatureImage:
    'about/taolu-sword-training.webp',
  wushuFeatureAlt: 'Wushu athlete performing Taolu sword routine',
  additionalWushuPhotographs: [
    {
      src: 'about/sanda-sparring-session.webp',
      alt: 'Wushu Sanda lei tai sparring session',
    },
    {
      src: 'about/sanda-padwork-coaching.webp',
      alt: 'Athletes practicing Sanda kick and padwork drills',
    },
  ],
  externalWushuInformationLink: 'https://www.iwuf.org',
  externalWushuLinkLabel: 'Learn More at IWUF',
};

export const ASSOCIATION_MEMBERS = [
  {
    id: 'president',
    memberDisplayName: '[President Name]',
    designation: 'President',
    subtitle: 'Executive Head • Puri District',
    shortProfile:
      'Leads strategic governance, official representation with the Wushu Association of Odisha (WAO), and district-wide championship oversight across all Puri blocks.',
    memberPhotograph:
      'about/member-president.webp',
    zone: 'Puri District (All Blocks)',
    tenure: '[2024–2028]',
    credentials: 'WAO Executive Council Member',
    contact: '[president@puriwushu.org]',
    displayOrder: 1,
    showMemberProfile: true,
    reportsTo: null,
    externalReportingNote: 'Wushu Association of Odisha (State Executive)',
  },
  {
    id: 'vice-president',
    memberDisplayName: '[Vice President Name]',
    designation: 'Vice President',
    subtitle: 'Administration & Outreach',
    shortProfile:
      'Oversees inter-school Wushu outreach, dojo affiliation reviews, and community sports partnerships across coastal and rural blocks of Puri.',
    memberPhotograph:
      'about/member-vice-president.webp',
    zone: 'Puri Sadar & Konark',
    tenure: '[2024–2028]',
    credentials: 'Senior District Sports Administrator',
    contact: '[vp@puriwushu.org]',
    displayOrder: 2,
    showMemberProfile: true,
    reportsTo: 'president',
  },
  {
    id: 'general-secretary',
    memberDisplayName: '[Secretary Name]',
    designation: 'Secretary',
    roleTitle: 'General Secretary',
    subtitle: 'State Liaison & Operations',
    shortProfile:
      'Manages athlete registration, official WAO/WAI correspondence, district championship schedules, and tournament sanctioning.',
    memberPhotograph:
      'about/member-general-secretary.webp',
    zone: 'Puri District Headquarters',
    tenure: '[2024–2028]',
    credentials: 'WAO Certified District Secretary',
    contact: '[secretary@puriwushu.org]',
    displayOrder: 3,
    showMemberProfile: true,
    reportsTo: 'president',
  },
  {
    id: 'treasurer',
    memberDisplayName: '[Treasurer Name]',
    designation: 'Treasurer',
    subtitle: 'Finance & Grants',
    shortProfile:
      'Handles association financial governance, championship travel grants for state/national medalists, and equipment procurement for grassroots dojos.',
    memberPhotograph:
      'about/member-treasurer.webp',
    zone: 'Puri District',
    tenure: '[2024–2028]',
    credentials: 'Certified Sports Finance Officer',
    contact: '[treasurer@puriwushu.org]',
    displayOrder: 4,
    showMemberProfile: true,
    reportsTo: 'president',
  },
  {
    id: 'chief-coach-taolu',
    memberDisplayName: '[Coach Name]',
    designation: 'Other',
    roleTitle: 'Chief Coach (Taolu)',
    subtitle: 'Forms, Weaponry & Technical Curriculum',
    shortProfile:
      'Directs Changquan, Nanquan, Taijiquan, and traditional weaponry training programs, preparing junior and senior squads for state and national championships.',
    memberPhotograph:
      'about/coach-head-taolu.webp',
    zone: 'Puri Sadar & Pipili',
    tenure: '[2024–2028]',
    credentials: 'WAI NIS Certified Taolu Coach',
    contact: '[taolu@puriwushu.org]',
    displayOrder: 5,
    showMemberProfile: true,
    reportsTo: 'general-secretary',
  },
  {
    id: 'head-coach-sanda',
    memberDisplayName: '[Coach Name]',
    designation: 'Other',
    roleTitle: 'Head Coach (Sanda)',
    subtitle: 'Lei Tai Combat & Conditioning',
    shortProfile:
      'Leads full-contact Sanda sparring camps, weight-division conditioning, and protective-gear safety protocols for district and state combat athletes.',
    memberPhotograph:
      'about/coach-head-sanda.webp',
    zone: 'Puri Sadar & Nimapada',
    tenure: '[2024–2028]',
    credentials: 'WAI National Sanda Coach & Judge',
    contact: '[sanda@puriwushu.org]',
    displayOrder: 6,
    showMemberProfile: true,
    reportsTo: 'general-secretary',
  },
  {
    id: 'technical-director',
    memberDisplayName: '[Director Name]',
    designation: 'Other',
    roleTitle: 'Technical Director',
    subtitle: 'Referee Panel & Rules Compliance',
    shortProfile:
      'Coordinates certified referee briefings, scoring table standards, and IWUF/WAI rulebook compliance across all Puri District Wushu tournaments.',
    memberPhotograph:
      'about/official-technical-referee.webp',
    zone: 'Puri District',
    tenure: '[2024–2028]',
    credentials: 'National Grade-A Wushu Referee',
    contact: '[technical@puriwushu.org]',
    displayOrder: 7,
    showMemberProfile: true,
    reportsTo: 'general-secretary',
  },
  {
    id: 'joint-secretary',
    memberDisplayName: '[Member Name]',
    designation: 'Executive Member',
    roleTitle: 'Joint Secretary',
    subtitle: 'Athlete Welfare & Grassroots Development',
    shortProfile:
      'Supports women’s wing initiatives, junior talent scouting, and block-level dojo coordination across Konark, Pipili, and Nimapada.',
    memberPhotograph:
      'about/member-womens-coordinator.webp',
    zone: 'Konark & Nimapada',
    tenure: '[2024–2028]',
    credentials: 'WAO Accredited Coordinator',
    contact: '[jointsec@puriwushu.org]',
    displayOrder: 8,
    showMemberProfile: true,
    reportsTo: 'general-secretary',
  },
  {
    id: 'secretary-records',
    memberDisplayName: '[Secretary Name]',
    designation: 'Secretary',
    roleTitle: 'Secretary • Records',
    subtitle: 'Tournament Coordination & Records',
    shortProfile:
      'Coordinates district event entries, athlete eligibility verification, and official tournament documentation across Puri dojos.',
    memberPhotograph:
      'about/member-general-secretary.webp',
    zone: 'Puri District',
    tenure: '[2024–2028]',
    credentials: 'WAO District Records Officer',
    contact: '[records@puriwushu.org]',
    displayOrder: 9,
    showMemberProfile: true,
    reportsTo: 'general-secretary',
  },
  {
    id: 'executive-member-1',
    memberDisplayName: '[Exec Member Name]',
    designation: 'Executive Member',
    subtitle: 'School & Youth Outreach Committee',
    shortProfile:
      'Supports school-level Wushu demonstrations, sub-junior festival coordination, and parent-athlete orientation.',
    memberPhotograph:
      'about/member-executive-events.webp',
    zone: 'Puri Sadar & Pipili',
    tenure: '[2024–2028]',
    credentials: 'Executive Council Member',
    contact: '[exec1@puriwushu.org]',
    displayOrder: 10,
    showMemberProfile: true,
    reportsTo: 'president',
  },
  {
    id: 'executive-member-2',
    memberDisplayName: '[Exec Member Name]',
    designation: 'Executive Member',
    subtitle: 'Dojo Infrastructure & Equipment',
    shortProfile:
      'Assists with mat safety audits, protective gear distribution, and district training camp logistics.',
    memberPhotograph:
      'about/member-executive-logistics.webp',
    zone: 'Konark & Nimapada',
    tenure: '[2024–2028]',
    credentials: 'Executive Council Member',
    contact: '[exec2@puriwushu.org]',
    displayOrder: 11,
    showMemberProfile: true,
    reportsTo: 'vice-president',
  },
  {
    id: 'other-advisor',
    memberDisplayName: '[Advisor Name]',
    designation: 'Other',
    roleTitle: 'Other • Advisor',
    subtitle: 'Senior Technical & Governance Advisor',
    shortProfile:
      'Provides advisory guidance on athlete welfare, medical support at championships, and long-term district sports development.',
    memberPhotograph:
      'about/advisor-sports-welfare.webp',
    zone: 'Puri District',
    tenure: '[2024–2028]',
    credentials: 'Honorary District Sports Advisor',
    contact: '[advisor@puriwushu.org]',
    displayOrder: 12,
    showMemberProfile: true,
    reportsTo: 'president',
  },
];

export const ASSOCIATION_BROCHURE_DATA = {
  brochureTitle: 'Puri District Wushu Association – Brochure',
  brochureCover:
    'about/association-brochure-cover.webp',
  brochureFileLink: '[Approved PDF File URL]',
  shortDescription:
    'Complete overview of Puri District Wushu Association’s governance, WAO & WAI affiliation, Taolu and Sanda training curriculum, district dojo network, and athlete registration pathway.',
  buttonLabel: 'View Brochure',
};
