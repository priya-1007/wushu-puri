/**
 * Home Page content & preview configurations aligned with DATAFIELD_PURI.docx Section A.
 * Association Brochure is intentionally excluded from Home (appears only on About Us).
 */
export const HERO_CONFIG = {
  heroHeadingPrimary: 'THE SPIRIT OF WUSHU.',
  heroHeadingAccent: 'THE PRIDE OF PURI.',
  supportingStatement:
    'Official district governing body nurturing disciplined Taolu and Sanda martial artists across Puri, affiliated with the Wushu Association of Odisha.',
  heroBackgroundVisual: 'home/hero-golden-duel-motion.webp',
  heroBackgroundAlt: 'Two Wushu martial artists in golden duel in motion',
  primaryButtonLabel: 'Explore Association',
  primaryButtonDestination: '/about-us',
  secondaryButtonLabel: 'Upcoming Events',
  secondaryButtonDestination: '/events',
  heroTextAlignment: 'Left',
  showSecondaryButton: true,
};

export const LIVE_UPDATES_CONFIG = {
  updateSource: 'Automatic',
  automaticallyIncludeNewPublishedUpdates: true,
  manualItems: [
    {
      id: 'ticker-1',
      tickerMessage: 'Puri Contingent Prepares for Odisha State Wushu Championship',
      relatedDestination: '/news',
      messageCategory: 'News',
      displayPriority: 1,
      showInTicker: true,
      startDisplayDate: null,
      endDisplayDate: null,
    },
    {
      id: 'ticker-2',
      tickerMessage: 'District Selection Trials & Sanda Conditioning Camp Open for Registration',
      relatedDestination: '/events',
      messageCategory: 'Event',
      displayPriority: 2,
      showInTicker: true,
      startDisplayDate: null,
      endDisplayDate: null,
    },
    {
      id: 'ticker-3',
      tickerMessage: 'Annual Athlete ID Card & WAO Registration Notice Released',
      relatedDestination: '/news',
      messageCategory: 'Notice',
      displayPriority: 3,
      showInTicker: true,
      startDisplayDate: null,
      endDisplayDate: null,
    },
  ],
};

export const ABOUT_PREVIEW_CONFIG = {
  sectionHeading: 'About Puri Wushu Association',
  previewText:
    'The Puri Wushu Association (or Puri District Wushu Association) is the district-level governing body responsible for promoting, training, and organizing Wushu athletes across the Puri district of Odisha. It operates as an affiliated district unit under the Wushu Association of Odisha (WAO).',
  previewImage: 'about/sanda-sparring-session.webp',
  buttonLabel: 'Explore More',
  buttonDestination: '/about-us',
};

export const ABOUT_SLIDES = [
  {
    src: ABOUT_PREVIEW_CONFIG.previewImage,
    alt: 'Wushu Sanda athletes competing on lei tai platform',
  },
  {
    src: 'about/taolu-sword-training.webp',
    alt: 'Wushu Taolu straight sword form training inside Puri dojo',
  },
  {
    src: 'about/hero-squad-formation.webp',
    alt: 'Puri District Wushu Association squad in disciplined formation',
  },
  {
    src: 'home/group-training-dojos.webp',
    alt: 'Puri Wushu athletes during group training session',
  },
];

export const ABOUT_WUSHU_PREVIEW_CONFIG = {
  sectionHeading: 'Discover Puri Wushu',
  sectionSubtitle:
    'Understand the martial art of Wushu and explore our association, training centres, and official recognitions.',
  eyebrow: 'About Wushu • The Martial Art',
  cardHeading: 'Speed, Precision, and Full-Contact Discipline',
  introductoryText:
    'Wushu is the internationally recognized Chinese martial art blending athletic acrobatics, fluid forms, and real-time combat strategy. Practiced across two competitive pillars—Taolu and Sanda—it builds agility, balance, focus, and self-defense for youth and senior athletes alike.',
  wushuImage: null,
  buttonLabel: 'Read Full Wushu & Association Profile',
  buttonDestination: '/about-us#about-wushu',
};

export const WUSHU_PILLARS = [
  {
    icon: 'self_improvement',
    title: 'Taolu (Forms)',
    description:
      'Choreographed bare-hand routines (Changquan, Nanquan, Taijiquan) and traditional weaponry judged on stance, power, and precision.',
  },
  {
    icon: 'sports_mma',
    title: 'Sanda (Combat)',
    description:
      'Full-contact lei tai sparring combining crisp punches, dynamic kicks, and wrestling takedowns with protective gear.',
  },
];

export const QUICK_NAV_CARDS = [
  {
    id: 'quick-members',
    cardTitle: 'Association Members',
    cardDescription: 'Meet the people who lead and support Puri Wushu Association.',
    ctaLabel: 'Meet Members',
    cardDestination: '/about-us#hierarchy',
    cardImage: 'home/card-association-leadership.webp',
    alt: 'Puri Wushu Association leadership and members',
    displayOrder: 1,
    showCard: true,
  },
  {
    id: 'quick-dojos',
    cardTitle: 'Explore Dojos',
    cardDescription: 'Find Wushu training centres across Puri district.',
    ctaLabel: 'Explore Dojos',
    cardDestination: '/explore-dojos',
    cardImage: 'home/group-training-dojos.webp',
    alt: 'Wushu training centres across Puri district',
    displayOrder: 2,
    showCard: true,
  },
  {
    id: 'quick-recognitions',
    cardTitle: 'Recognitions',
    cardDescription: 'Discover the official recognitions and affiliations of our association.',
    ctaLabel: 'View Recognitions',
    cardDestination: '/achievements#recognitions',
    cardImage: 'home/card-official-recognitions.webp',
    alt: 'Official recognitions and affiliations',
    displayOrder: 3,
    showCard: true,
  },
];

export const NEWS_EVENTS_PREVIEW_CONFIG = {
  sectionHeading: 'Latest News & Events',
  latestNewsLabel: 'Latest News',
  latestNewsDestination: '/news',
  latestNewsImage: 'home/preview-latest-news.webp',
  latestNewsAlt: 'Latest News from Puri Wushu Association',
  upcomingEventsLabel: 'Upcoming Events',
  upcomingEventsDestination: '/events',
  upcomingEventsImage: 'home/preview-upcoming-events.webp',
  upcomingEventsAlt: 'Upcoming Wushu Events and Championships',
  numberOfItemsToShow: 3,
};

export const ACHIEVEMENTS_PREVIEW_CONFIG = {
  sectionHeading: 'Pride of Puri – Our Achievements',
  subtitle:
    'Honoring Puri district medalists across state, national, and international Wushu championships.',
  viewAllButtonLabel: 'Achievements',
  viewAllDestination: '/achievements',
  numberOfItemsToShow: 3,
};

export const ACHIEVEMENT_SLIDES = [
  {
    src: 'home/achievement-trophy-celebration.webp',
    alt: 'Puri Wushu athletes celebrating with championship trophy',
  },
  {
    src: 'achievements/hero-podium-celebration.webp',
    alt: 'Puri Wushu athletes celebrating on championship podium',
  },
  {
    src: 'achievements/championship-medals-showcase.webp',
    alt: 'Championship gold, silver, and bronze medals showcase',
  },
  {
    src: 'achievements/district-subjunior-trophy-2025.webp',
    alt: 'Odisha State Championship team trophy celebration',
  },
];

export const GALLERY_PREVIEW_CONFIG = {
  eyebrow: 'Visual Highlights',
  sectionHeading: 'Featured Gallery Albums',
  subtitle:
    'Moments from district championships, Taolu form sessions, and Sanda sparring camps across Puri.',
  viewAllButtonLabel: 'View Gallery',
  viewAllDestination: '/gallery',
  numberOfItemsToShow: 3,
};

export const GALLERY_ALBUMS_FALLBACK = [
  {
    id: 'album-meets',
    badge: 'Championships',
    title: 'District & State Meets',
    description:
      'Podium moments, opening ceremonies, and medal presentations from Odisha tournaments.',
    image: 'gallery/butterfly-kick-midair.webp',
    alt: 'District and State Championship highlights album',
  },
  {
    id: 'album-taolu',
    badge: 'Taolu & Weapons',
    title: 'Taolu & Weaponry',
    description: 'Changquan, Taijiquan, straight sword, and staff routines captured in Puri dojos.',
    image: 'gallery/dojo-weapon-form-practice.webp',
    alt: 'Taolu forms and traditional weaponry album',
  },
  {
    id: 'album-sanda',
    badge: 'Sanda Combat',
    title: 'Sanda Sparring & Camps',
    description:
      'High-intensity lei tai bouts, padwork drills, and district selection training camps.',
    image: 'gallery/sanda-leitai-sparring-bout.webp',
    alt: 'Sanda lei tai sparring and conditioning camps album',
  },
];

export const HOME_TESTIMONIALS = [
  {
    id: 'test-1',
    personDisplayName: '[Athlete Name]',
    roleLabel: 'Athlete',
    contextLine: 'Senior Taolu Medalist • Puri Sadar',
    tag: 'Taolu • National Squad',
    tagVariant: 'teal',
    testimonialText:
      '“Training at Puri Sadar Central Dojo gave me the technical foundation and mental focus to represent Odisha at the National Wushu Championship.”',
    profilePhotograph: 'achievements/spotlight-taolu-champion.webp',
    displayOrder: 1,
    showTestimonialOnHomepage: true,
    darkCard: false,
  },
  {
    id: 'test-2',
    personDisplayName: '[Parent Name]',
    roleLabel: 'Parent',
    contextLine: 'Sub-Junior Athlete Parent • Konark',
    tag: 'Parent Review',
    tagVariant: 'red',
    testimonialText:
      '“The coaches prioritize safety, respect, and steady fitness. My son’s posture, focus in school, and confidence have transformed since joining.”',
    profilePhotograph: 'about/advisor-sports-welfare.webp',
    displayOrder: 2,
    showTestimonialOnHomepage: true,
    darkCard: false,
  },
  {
    id: 'test-3',
    personDisplayName: '[Athlete Name]',
    roleLabel: 'Athlete',
    contextLine: 'Junior Sanda Champion • Nimapada',
    tag: 'Sanda • Combat',
    tagVariant: 'gold',
    testimonialText:
      '“Structured lei tai sparring camps and accredited referee guidance helped me step into state-level Sanda competition completely prepared.”',
    profilePhotograph: 'achievements/spotlight-sanda-champion.webp',
    displayOrder: 3,
    showTestimonialOnHomepage: true,
    darkCard: true,
  },
  {
    id: 'test-4',
    personDisplayName: '[Athlete Name]',
    roleLabel: 'Athlete',
    contextLine: 'Sub-Junior State Finalist • Pipili',
    tag: 'Youth • Pipili',
    tagVariant: 'teal',
    testimonialText:
      '“Starting Wushu in Pipili taught me flexibility, patience, and how to perform Changquan routines with confidence in front of state judges.”',
    profilePhotograph: 'about/coach-head-taolu.webp',
    displayOrder: 4,
    showTestimonialOnHomepage: true,
    darkCard: false,
  },
  {
    id: 'test-5',
    personDisplayName: '[Parent Name]',
    roleLabel: 'Parent',
    contextLine: 'Junior Squad Parent • Puri Sadar',
    tag: 'Parent Review',
    tagVariant: 'red',
    testimonialText:
      '“Having WAO-affiliated coaching right in Puri district gives our children a clear, safe pathway from school sports to state championships.”',
    profilePhotograph: 'about/member-vice-president.webp',
    displayOrder: 5,
    showTestimonialOnHomepage: true,
    darkCard: false,
  },
  {
    id: 'test-6',
    personDisplayName: '[Coach Name]',
    roleLabel: 'Coach',
    contextLine: 'District Technical Coach • Konark',
    tag: 'Coaching • Konark',
    tagVariant: 'gold',
    testimonialText:
      '“Our district workshops keep every dojo aligned with WAI and IWUF rules so athletes transition seamlessly onto national mats.”',
    profilePhotograph: 'about/coach-head-sanda.webp',
    displayOrder: 6,
    showTestimonialOnHomepage: true,
    darkCard: true,
  },
];

export const TESTIMONIALS_SECTION_CONFIG = {
  eyebrow: 'Community Voices',
  title: 'What Our Athletes & Parents Say',
  subtitle:
    'Stories of discipline, confidence, and championship growth across Puri district dojos.',
};

export const PARTNERS_AND_SPONSORS = {
  sectionHeading: 'Our Sponsors & Partners',
  stripImage: 'home/sponsors-strip.webp',
  stripAlt:
    'Our Sponsors and Partners: Odisha Sports, Sports and Youth Services Department, WAI, Ministry of Youth Affairs and Sports, SAI, International Olympic Committee, Indian Olympic Association',
  items: [
    {
      id: 'partner-wao',
      partnerSponsorName: 'Wushu Association of Odisha',
      partnerType: 'Institutional',
      websiteLink: null,
      displayOrder: 1,
      showLogo: true,
    },
    {
      id: 'partner-wai',
      partnerSponsorName: 'Wushu Association of India',
      partnerType: 'Institutional',
      websiteLink: null,
      displayOrder: 2,
      showLogo: true,
    },
  ],
};
