/**
 * News Articles & Announcements/Notices data aligned with DATAFIELD_PURI.docx Section E.
 * Unverified dates and document links remain marked placeholders.
 */
export const NEWS_HERO_CONFIG = {
  headingPrimary: 'District Updates.',
  headingAccent: 'Every Victory Shared.',
  subtitle:
    'Official bulletins, championship notices, and training camp updates from Puri District Wushu Association.',
  heroImage:
    'news/hero-state-trials-warmup.webp',
  heroImageAlt: 'Puri Wushu athletes warming up for state selection trials',
};

export const NEWS_ARTICLES = [
  {
    id: 'state-championship',
    headline: 'Puri Contingent Prepares for Odisha State Wushu Championship',
    summary:
      'District championship qualifiers across sub-junior, junior, and senior categories conclude with official squad rosters finalized.',
    fullArticleContent: [
      'Following rigorous district-level selection trials across Puri Sadar, Konark, Pipili, and Nimapada, the Puri District Wushu Association has finalized its official contingent for the upcoming Odisha State Wushu Championship.',
      'Athletes have been selected across sub-junior, junior, and senior categories in both Taolu (Changquan, Nanquan, Taijiquan, and weapon routines) and Sanda (lei tai weight divisions).',
      'All selected squad members will report for mandatory pre-championship orientation, weigh-in verification, and uniform distribution at the Puri District Central Dojo prior to departure.',
    ],
    highlights: [
      'Categories: Sub-Junior, Junior & Senior (Taolu and Sanda)',
      'Affiliated Centres: Puri Sadar, Konark, Pipili & Nimapada',
      'Reporting: WAO athlete ID cards and medical clearance required',
    ],
    mainPhotograph:
      'news/article-state-championship-awards.webp',
    mainPhotoAlt: 'Puri Wushu team at State Championship awards',
    additionalPhotographs: [
      {
        src: 'about/hero-squad-formation.webp',
        alt: 'Puri District squad formation',
      },
      {
        src: 'achievements/district-subjunior-trophy-2025.webp',
        alt: 'State Championship team trophy',
      },
    ],
    publicationDate: '2026-12-10',
    displayDate: '[10 December 2026]',
    newsCategory: 'Competition',
    filterGroup: 'updates',
    relevantLink: '/events',
    videoLink: '/gallery#video-highlights',
    videoLabel: 'Squad Orientation & Final Sparring Highlights (01:45)',
    videoPoster:
      'gallery/video-district-championship-finals.webp',
    authorSourceCredit: 'Puri District Wushu Secretariat • Official Release',
    featuredArticle: true,
    publishArticle: true,
    showOnHomepage: true,
    relatedNoticeIds: ['notice-weigh-in', 'notice-athlete-id'],
    relatedArticleIds: ['sanda-camp', 'national-camp'],
  },
  {
    id: 'sanda-camp',
    headline: 'High-Intensity Sanda Conditioning Camp Concludes at Puri Central Hall',
    summary:
      'Two-week intensive sparring and footwork camp hosted at Puri central training hall.',
    fullArticleContent: [
      'The Puri District Wushu Association successfully hosted a two-week intensive Sanda conditioning and sparring camp at the Puri central training hall.',
      'Led by accredited district and state Sanda coaches, sessions focused on ring footwork, combination striking, takedown defense, and bout pacing under official WAI and IWUF rules.',
      'Athletes also participated in simulated lei tai bouts officiated by certified district referees to sharpen scoring awareness ahead of state-level selections.',
    ],
    highlights: [
      'Focus: Footwork, takedown defense, and lei tai bout strategy',
      'Officiating: Live scoring drills with accredited WAO referees',
      'Participants: Junior and senior Sanda squads across Puri',
    ],
    mainPhotograph:
      'news/article-sanda-sparring-camp.webp',
    mainPhotoAlt: 'Sanda sparring camp',
    additionalPhotographs: [
      {
        src: 'about/sanda-sparring-session.webp',
        alt: 'Sanda lei tai sparring drills',
      },
      {
        src: 'about/sanda-padwork-coaching.webp',
        alt: 'Heavy padwork conditioning',
      },
    ],
    publicationDate: '2026-12-06',
    displayDate: '[06 December 2026]',
    newsCategory: 'Training Camp',
    filterGroup: 'updates',
    relevantLink: '/events',
    videoLink: '/gallery#video-highlights',
    videoLabel: 'Lei Tai Footwork & Takedown Camp Reel (02:15)',
    videoPoster:
      'about/sanda-sparring-session.webp',
    authorSourceCredit: 'Technical & Sanda Coaching Desk',
    featuredArticle: false,
    publishArticle: true,
    showOnHomepage: true,
    relatedNoticeIds: ['notice-camp'],
    relatedArticleIds: ['state-championship', 'national-camp'],
  },
  {
    id: 'national-camp',
    headline: 'National Camp Selections Announced for Puri District Medalists',
    summary:
      'Selected Puri district athletes invited to join the upcoming Odisha state coaching camp.',
    fullArticleContent: [
      'Several standout medalists from Puri District Wushu Association have been invited to join the upcoming Odisha state coaching camp in preparation for the National Wushu Championships.',
      'Selection was based on consistent podium finishes at the Odisha State Wushu Championship and technical evaluations conducted by the WAO selection committee.',
      'The association congratulates all selected athletes and their dojo coaches for upholding Puri’s proud martial arts standard.',
    ],
    highlights: [
      'Selection Basis: State Championship medalists & technical trials',
      'Disciplines: Taolu bare-hand/weapon forms & Sanda weight classes',
      'Next Step: State squad reporting circular issued via WAO',
    ],
    mainPhotograph:
      'news/article-national-camp-selected.webp',
    mainPhotoAlt: 'Selected Odisha Wushu athletes at national camp',
    additionalPhotographs: [
      {
        src: 'achievements/hero-podium-celebration.webp',
        alt: 'Selected athletes on podium',
      },
      {
        src: 'about/coach-head-taolu.webp',
        alt: 'Taolu coaching staff',
      },
    ],
    publicationDate: '2026-12-01',
    displayDate: '[01 December 2026]',
    newsCategory: 'Selection',
    filterGroup: 'announcements',
    relevantLink: '/achievements',
    videoLink: '/gallery#video-highlights',
    videoLabel: 'National Camp Qualifiers Spotlight (01:30)',
    videoPoster:
      'gallery/video-state-podium-moments.webp',
    authorSourceCredit: 'Wushu Association of Odisha / Puri Media Desk',
    featuredArticle: false,
    publishArticle: true,
    showOnHomepage: true,
    relatedNoticeIds: ['notice-athlete-id'],
    relatedArticleIds: ['state-championship', 'sanda-camp'],
  },
];

export const ANNOUNCEMENTS_NOTICES = [
  {
    id: 'notice-camp',
    noticeTitle: 'District Training Camp Notice',
    noticeSummary:
      'Reporting instructions, gear checklist, and morning/evening session schedule for selected athletes and guardians.',
    noticeContent:
      'All affiliated dojo athletes registered for the Puri District Wushu Training Camp are requested to report 20 minutes prior to their scheduled batch with training uniform, water bottle, and parent consent slip.',
    noticeDate: '2026-12-12',
    displayDate: '[12 December 2026]',
    noticeCategory: 'Important Notice',
    attachmentPoster:
      'gallery/video-district-championship-finals.webp',
    relatedDocumentLink: '[Approved Notice PDF URL]',
    expiryDisplayUntilDate: '2027-03-31',
    pinToTop: true,
    publishNotice: true,
  },
  {
    id: 'notice-weigh-in',
    noticeTitle: 'Mandatory Weigh-in & Document Verification Circular',
    noticeSummary:
      'Age proof, Aadhaar/birth certificate verification, and WAO athlete ID checks for district championship entrants.',
    noticeContent:
      'Dojo coaches must submit verified entry forms and medical fitness declarations for all Sub-Junior, Junior, and Senior competitors prior to the official weigh-in window.',
    noticeDate: '2026-12-11',
    displayDate: '[11 December 2026]',
    noticeCategory: 'Registration',
    attachmentPoster: null,
    relatedDocumentLink: '[Approved Circular PDF URL]',
    expiryDisplayUntilDate: '2027-03-31',
    pinToTop: true,
    publishNotice: true,
  },
  {
    id: 'notice-athlete-id',
    noticeTitle: 'Annual Athlete ID Card & WAO Registration Notice',
    noticeSummary:
      'District athletes are advised to renew annual Wushu Association of Odisha registration through their respective dojos.',
    noticeContent:
      'Updated athlete ID cards are required for participation in all district and state-level Taolu and Sanda events. Contact your head coach or the association office for submission timelines.',
    noticeDate: '2026-12-08',
    displayDate: '[08 December 2026]',
    noticeCategory: 'Announcement',
    attachmentPoster: null,
    relatedDocumentLink: '[Approved Registration PDF URL]',
    expiryDisplayUntilDate: null,
    pinToTop: false,
    publishNotice: true,
  },
];
