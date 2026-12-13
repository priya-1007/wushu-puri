import sponsorsStrip from '../assets/images/sponsors-strip.png';

/**
 * Home Page content & preview configurations aligned with DATAFIELD_PURI.docx Section A.
 * Association Brochure is intentionally excluded from Home (appears only on About Us).
 */
export const HERO_CONFIG = {
  heroHeadingPrimary: 'THE SPIRIT OF WUSHU.',
  heroHeadingAccent: 'THE PRIDE OF PURI.',
  supportingStatement:
    'Official district governing body nurturing disciplined Taolu and Sanda martial artists across Puri, affiliated with the Wushu Association of Odisha.',
  heroBackgroundVisual:
    'https://lh3.googleusercontent.com/aida/ALJJyrAVU19dRGywSBAZXscJTYdIs8_mxSioHTQAhvwDuMvaYDyt67XJOFYgccOkZNCUyfPJeGfKU2YchFdc9RYcPebo7uIlgXUbCYg7dllT-boy2ye-ynLn7apNK7nJBtmHdacsAGYlE4tmuhrTUgdTCQb1hyzH2JPWUWMQITGtNJuQB7QJtTin72H3N_RrAErCuzsB9HVNLtA13KIMYQfA5S-u1oF95UnxmxCnt9pCG3bVI95vzmBpW0KqBaiG',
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
  previewImage:
    'https://lh3.googleusercontent.com/aida/ALJJyrCGX0pl_uLBt1jqlZ0P2VibQ0pHOIN91jYNo6VIpwRwDe67-4UNWKLt4iIl0GevkqVidKTaWv5WedFDFlRutRQqKIC6qZIfVB57P2OoqOGgQ4XyUTFuqcVGR110sxEUpWdazg38lcRBN6_wcHq_-RGf3ibpFb26RQ2yPYOj6GbrJzP5oThNpUxJk6KOXpUszuWnanHgOwwrENIKJLZzMMPcceCEbWRhpiRv7Gm89G3Gmvu3ThpHrtTuddIRvILaXA',
  buttonLabel: 'Explore More',
  buttonDestination: '/about-us',
};

export const ABOUT_SLIDES = [
  {
    src: ABOUT_PREVIEW_CONFIG.previewImage,
    alt: 'Wushu Sanda athletes competing on lei tai platform',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrACTdEJQ-hMBwlFHH7uTDu-CzH3ZAw0O2HGsWdTFZIe5Ni8OK9RvsC2ExVg9U6kOizF2kEYID_ZwacRrzlzjvXKHTH4hPbUgCaUCDSz2czIs426ar2fRGDMlkh2GiNK1tQWRZO0gbW_wl_-2maPYTE3XZu5rnsfF7pPe8d5d19fmd6MBaTz7DfZ9LLZV1oWNldeuAAuzIYRVD9TOoWDaSPbADFhdvct3uBoXNuk_SWwbZ493zfC0GYr7c1oXZRpAwqQ',
    alt: 'Wushu Taolu straight sword form training inside Puri dojo',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAMDFJk0egrGnaeHq7jIWcdKj2p1ejyJXt4arkziYefsxsxl3Mr6gE_pGaSkxF5bIkPigRLQYPoUPOfvxghrTxipz7FVtIg8nYgtNQm_ZRvc3Iee2TNfuuCyrR53KB5eYFdh_97BIG8L4WiBgmseVA6QZKFpCkW-DIUAFi-Hpd2XQwMl0hJTQTrTpmSdPUiVM-hjhiLtJtHIOE5eMZ_kjAdTUffBuhss3KlO8DPvtixvuePb89gizv8jRkZlTRgs2qI-giR',
    alt: 'Puri District Wushu Association squad in disciplined formation',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCr6H9FvHOPGlKn4xAJoSU1_njaqTAhMQh-CGkdvtkpRsro0G-y7LKlb8szlrbMMH36jxLvHSe1Wsoxba_U7gJLYvlPQC_9LjiZ-JSvrhsEN3ZcQGWvd0BG79aSInKMaWZYkEgC34etMzwtovxuj0VgbDnyyr25WCa_NoJ6H4vwgs9AL1FwNFaVwIR7REPspGgEmQDEfI_God6mSoB22uSjwwsqPw6BfiNCPGOvp7cccOqzGx5p_uCn5rbENo_rX8kL',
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
    cardImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrDVM14pXqJlevWhq91B3ib1I8Ex0PdYzvCGqjhdDowNwFnvcEFRrYrg-lTqcmfPFOhop6xwlWYq9VuMfYskmUuy2m_JAAFIyixQAFXbwb-T6mC8A9C9yqGwhvN0wd_LkHnM6TUizrGYsPLAS1_XDuiXUJI5vhl71yYdFDVOCzFCcibxSfDx73yHVUNkrBsOW166VySUnLtUpZoztVI7PhE1lVFG1J5oio_cpAv-0xdltQvaLsNN4jcLiw0',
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
    cardImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrCr6H9FvHOPGlKn4xAJoSU1_njaqTAhMQh-CGkdvtkpRsro0G-y7LKlb8szlrbMMH36jxLvHSe1Wsoxba_U7gJLYvlPQC_9LjiZ-JSvrhsEN3ZcQGWvd0BG79aSInKMaWZYkEgC34etMzwtovxuj0VgbDnyyr25WCa_NoJ6H4vwgs9AL1FwNFaVwIR7REPspGgEmQDEfI_God6mSoB22uSjwwsqPw6BfiNCPGOvp7cccOqzGx5p_uCn5rbENo_rX8kL',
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
    cardImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrCgpkAsdAbwI3bkFUX6jDsnuiRm2oH5vwfTQefFWorFdL7DoUAgQxnEOGMS1qj1RY2RsFFqR41Kf7W3hkpCP4Tt6ENHKqklAc4Dz5wVwtdi9hhWerYcGiDAh2UTzjoNiGYMBuqAEG70OECDcmRTvXgMhL_aHXdVfIVHZkSZ1JztUyCvHoUE8XKB2iU10ozv5Sc9AQwHDCPcpYTs-kjo4XeoRlNpFFF1d_AiaaD6HiwanYaAdptnw5bSdDrMRuI',
    alt: 'Official recognitions and affiliations',
    displayOrder: 3,
    showCard: true,
  },
];

export const NEWS_EVENTS_PREVIEW_CONFIG = {
  sectionHeading: 'Latest News & Events',
  latestNewsLabel: 'Latest News',
  latestNewsDestination: '/news',
  latestNewsImage:
    'https://lh3.googleusercontent.com/aida/ALJJyrBcNbVhQJztu0lroGlzJ_DCBRCDnxBY4kiifuVkI4D3C0S-q8cGuJujzu6Dse5FshJsKSLEHlmUogMtzEC2Af4RCowDD-KD-_6Q6142GpNEIVpCY8b8dJo7zNQf2OOIUYBRhgAyGcaT_9k5JKv0S38fvpHezzCTUP3iSGWJfazZgPN3Je-S-TSZYQ8Ss_RbQsA4J-aRMA_oPUrwOk5fbvNulqzad7JSJJl39Qj93lqNCwy-EdX_XEZFwMDXxKo',
  latestNewsAlt: 'Latest News from Puri Wushu Association',
  upcomingEventsLabel: 'Upcoming Events',
  upcomingEventsDestination: '/events',
  upcomingEventsImage:
    'https://lh3.googleusercontent.com/aida/ALJJyrBMhRflWrOKREA3ZJffb9HxJlD0lpZ5f_OahF_DziY8yN9kNyrYlZdievXggCqhnr8oCOTD1OW2bI7qXY4pU5XvA2WZAzIis7G8uJ_kHQKLn3IJZyHgYsUqJa6WIlVe5JzLUNx5YLWgsvn8o-lHqvkd7GMpfp6s8_1r9mwVEPiCXqhy5pYnxvilI-kyAKmvLXvAf3nH-dsbej2WKI1doywx0QnUd6DFAOpxyb8qyKdNE0ljNhxN8bNHGz0Vsg',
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
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAq83WplS6wRAnmdV1aCTsJAmQk1K0psx6p2ql_UTuWN4cuOreyR33dCpLRexA0Fmz61cXSZOU3hgaluWetjvWN9EvaR_U6L-lUSn40ZaYvnYThTB-KWODuXmDNoop-JhGhDxZWDqxfgwt2H0EQbzi8BsYHH_veOdMONYmlt3zvOPH0PXMvP4cENBYcqDdAHwHvnt80TCp5wth5R3DOmZeS_mHj0JXpoJRUNiohe9C-qkAmALRnG7MhSMMKIFhUGIxZ',
    alt: 'Puri Wushu athletes celebrating with championship trophy',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrB5VDSALwK_Gx36TAUXDrhR_8gMf9MRwOTD4R6jJRHmJ5x6h4HHNS1WGIop-O_P-GAg3KvXN9lKgMrlcKus7TMz6aGnrkI7lnTq6NS_8nFLkw6NcKw50c4woIFewhwaV8XlbuNOMuORAq7WcfjEOCu2ZueapiuLG1tJ46XMgNV7OFez7SLtAlzpBa0VfiAlY5Pvb-djKlnjqVc_yM6wABlt0caUUEMGJdiiDc2r1qcZav24iOcl5qiXmBM',
    alt: 'Puri Wushu athletes celebrating on championship podium',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAZAr9OhG73b7oivuCDON1MKbkohkEQ93Mil04IOz-dRdPqhJ9GsH3g9sKpiNWIUtdEQuqWFbZS4qKgDJW3BcgMZeyHYQ1nXS8B-r6Thter2VU2c1iJlurqd-T19SIBFH66mLDXn4p9FUq22MQAh6Yy46RIrpNj6Wrbff4uVztYtEIqt7Fn353-hNkIKf_5XfchIKo5YAhC1b4xrR5eUzghTVR9U8UrV3bTkeGZXCJ_AL3BpAlwN4Msq7w',
    alt: 'Championship gold, silver, and bronze medals showcase',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBOFmnmmmQGoUxv1kkbahrtEka7YFGzrYujmjwmEXuAf9yh11EVevTOJWOj7pEAWJGpxLMaPw78y0n87_4FsUqJaWiowfDUcRMgF9NEih87ypvHX8Lcvb4oE0rK8IpDwFXVHRn5qxWtiG3BOBT1lGm7Z3j7qeRxheGJ7y_wBGC5cmmmF_dE_ksJxIYj7UOh9b5D23WhXzofWx4tf1OSd3lDrxwH-MyT46qk0FowNr7Y6xa401OcxXjPg4Y',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCgFIaXRQvsVJE2x8302DZI1Vy_g2HXIlcQEJzACGA-3-uMV1H8yOo_Obzj02M7Ab47puZcxKJQsHYaiT0A0eZ2wt4TJC9LurVBkEQaP-zRSelvCUBTGI7XHlpixAknlIPvLEKgidJIJxwgsPIWmAfsnAndUHX3FZJD-Jqm1Bm0zzxS6FrDaGh40687uEZlDlz007kcs26uhQbbpN1ohLOxC0LS3HUpyxhBM6GKMdmLD34lcsfce0VNl3s',
    alt: 'District and State Championship highlights album',
  },
  {
    id: 'album-taolu',
    badge: 'Taolu & Weapons',
    title: 'Taolu & Weaponry',
    description:
      'Changquan, Taijiquan, straight sword, and staff routines captured in Puri dojos.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAhrxvGvuBx5q5JrVqKzfB4efa2KD0wYnjAQ5y8RyNPJ7Ap4GV-Zq_9N8CYqtD_C6EPC1iX4ohAMsOFfE5tBwlGfCOYU5Wmplrz-ediUli-g2d6fIdf-I9Y9T39kNjhQG3CvX3DGXe6JYWQBoy8aGIiHLyszAOK1GTy3cEO7xPJoHESvTOAZvPEWdPh-PVETkdMPbWNsfIfEBSnON7viaLtEYBy1WGfDYuANpCofNU_WyW7DhaMvOtcuA',
    alt: 'Taolu forms and traditional weaponry album',
  },
  {
    id: 'album-sanda',
    badge: 'Sanda Combat',
    title: 'Sanda Sparring & Camps',
    description:
      'High-intensity lei tai bouts, padwork drills, and district selection training camps.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAUQBCYUKM2RZIklCc2fpJeFDF3Zo5LKbk4h-jQyu7U3QAnqPDEiNQy1vxMiysWz1vcDf2-5ulkpquZXRczyehWrYt9gYpoXY29X6LOC4tA4ljlKpzSmO-IlB0hU0sVGzG7sYG9IW1xgyHDER6W8I661oV1gp6F3Y_JWjiINfDSGmHDlCh6L5tW9nzTdwz5vgv1rhzRywteE6yFqBYRPz8vWYxu4wKxsKvQhA70_s3Fajy8_wc5gx44nQ',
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
    profilePhotograph:
      'https://lh3.googleusercontent.com/aida/ALJJyrBF_7yaUKEs-hiyc8PiE8QM2sxFi7Svk06swDJdCMz4EKwIDtMwIFnnR-0u3uRK0ZcHwz6liIP_i7oW9NRcqWvIteTMBwQ8iXO_8fOyhJx8-PnL-3fYAkjaVuj8mh5mObrFoil4sieeaOitjfSAeeavpiV22EC2mSieeL1f2YGM_7y-t_idd1OD2XG0ayT_dSpzLpRc4FvwmfvTMpqJM27azG_y3Sj1-Jw-JNz_ZPB1UOVuwTFIhqRHxJ-SEmZcRqJvU4w',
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
    profilePhotograph:
      'https://lh3.googleusercontent.com/aida/ALJJyrAMhJbqGZLRp-wLUp28w0X3Jgm2mJ2T6mq4UKfnRdUquk_Q_tmSDJJWvbZnBb1KWLncBhdLuOJY0CMS8EiBLy6uA3Ce7N1QVQC6dE0zjsJEg4GEDEuOebwhl7O5Fxs6SXZ-kJniOGBYjhFGm_K8DgviVxnT1_kkondyR0cOY0snnzTQOL9Qq06hdfRbqTPm3k2Z4QsqHBQ553fCUi7jfhjjmvc38H1jfqxJZ5EUbi7TizLCdeT57yFFVZFzOA0x',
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
    profilePhotograph:
      'https://lh3.googleusercontent.com/aida/ALJJyrD7QJvuYuTPgeRpKZuvccRzWcShFf-g2vxgyaqekkwB7zHSumWmQ5qIcdRoYP03eY5VKCAfy-7no3FaUwi43Ga7RirLBPCxXKZJDZ6St-Lj_bVWnnHzHsuGE6YRfRxsn0REXYxpmwuY6QDDyvT4RW93iB0MViiULxqxhkTi7OqkdcLI8upoZpsI-LngLNbKqyNh64QNSN24ISsLduAeHXcdReWeLw38B8ZwTSJvCzwYm3-ujXD7CPNAmJ55r4qxb9H7ZQI',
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
    profilePhotograph:
      'https://lh3.googleusercontent.com/aida/ALJJyrCNEd49RhNbW1r3sMiizfQQGlbayLMz7PtGBcG4kuE1w9InJw2j-8VRF0MA45BdDiCdgN-3fK-W1pE5FwpdekCe0Vvgwkb9Z0aK1k5Kkl-V39vWDHzAndLaK5ZMpW_tvZZicuSX5XMnRYKVvKFrh6XWNN-npVD0_5wH7xxUiXMuXXGvCf3AObKDFQXKRh4ryhdX6gtDpwrMQPrma4_goLRdxBl_2jhZgCAiR06UG9qzVsi-fKOpb7kfgWMkGg',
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
    profilePhotograph:
      'https://lh3.googleusercontent.com/aida/ALJJyrDx6z0uqy2Orwxoz4f-_PN_PGhcS7KOBW0JFhojTUpDvtpBNAsrGuUPKxygBVCH8j0DU8pedxelwCroVKVK0FN5TbPkXa8vEeviHAUcz3JpVszjiYxFTJGkf1SQSTPTpyJ6OHaCTspxhrPwrtS62v0ggCAZPB5RDCC-KOM7ux1FmF0c0Z7Qi9xnxpt_fW2ZwBuhBIV0Fi0TTt9ygQ6CcMe7yRcjBxitY1AXYUxwJgahyaIqUu6OEDPV46U',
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
    profilePhotograph:
      'https://lh3.googleusercontent.com/aida/ALJJyrDTPObyMG-efEqXKxY5Kp9i8-jHoTwBf8JFO9EZISYBoxSZo_Jj3xZdoo0A3aq6q7F3SzYTqBjE8W_fWmyqXnmlmC23sGeTLT_5kqYoixiXiaQ8oH1AA7tThOtpM6546ZOnpGe8RbCO1muWQVWNELleMEHZPzyNTgIXBv3h7KignqMnNwa8efhLKGep0l7mlvQWl1pruDqjnGLgiFlN61RsItMwzI0hDjeX3M1-k3Z0RbThdanpfVV63aAfDQ',
    displayOrder: 6,
    showTestimonialOnHomepage: true,
    darkCard: true,
  },
];

export const PARTNERS_AND_SPONSORS = {
  sectionHeading: 'Our Sponsors & Partners',
  stripImage: sponsorsStrip,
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
