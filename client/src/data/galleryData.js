/**
 * Gallery Albums, Media Items (Photographs & Videos), and Hero Sliders
 * aligned with DATAFIELD_PURI.docx Section G.
 */
export const GALLERY_HERO_CONFIG = {
  headingPrimary: 'Moments in',
  headingAccent: 'Motion',
  subtitle:
    'Action photography, dojo training, championship podiums, and workshops from Puri District Wushu Association.',
  backgroundImage:
    'gallery/hero-taiji-sword-temple.webp',
  backgroundAlt: 'Wushu Taiji sword form at golden hour near Puri temple stonework',
  sliderOne: [
    {
      src: 'gallery/butterfly-kick-midair.webp',
      alt: 'Jumping butterfly kick in mid-air',
    },
    {
      src: 'gallery/jianshu-sword-form-leap.webp',
      alt: 'Taolu sword form leap',
    },
    {
      src: 'events/poster-taolu-training-camp.webp',
      alt: 'Taolu intensive training camp',
    },
  ],
  sliderTwo: [
    {
      src: 'gallery/sanda-leitai-side-kick.webp',
      alt: 'Wushu Sanda lei tai side-kick exchange',
    },
    {
      src: 'gallery/sanda-championship-exchange.webp',
      alt: 'Wushu Sanda sparring action',
    },
    {
      src: 'gallery/state-podium-celebration.webp',
      alt: 'Championship podium ceremony',
    },
  ],
};

export const GALLERY_ALBUMS = [
  {
    id: 'competitions',
    albumTitle: 'Competitions Gallery',
    albumDescription:
      'Official action photography from Puri District and Odisha State Taolu & Sanda championships.',
    albumCategory: 'Championships',
    filterKey: 'competitions',
    coverImage:
      'gallery/taolu-aerial-kick-finals.webp',
    albumDate: 'Season 2025 – 2026',
    relatedEventId: 'district-championship',
    relatedEventLabel: 'View Puri District Championship',
    displayOrder: 1,
    publishAlbum: true,
    showOnHomepage: true,
  },
  {
    id: 'training',
    albumTitle: 'Training Gallery',
    albumDescription:
      'Daily dojo conditioning, weapon drills, and seasonal intensive camps across Puri affiliated centres.',
    albumCategory: 'Training Sessions',
    filterKey: 'training',
    coverImage:
      'gallery/dojo-weapon-form-practice.webp',
    albumDate: 'Ongoing Dojo Sessions',
    relatedEventId: 'taolu-camp',
    relatedEventLabel: 'View Taolu Intensive Camp',
    displayOrder: 2,
    publishAlbum: true,
    showOnHomepage: true,
  },
  {
    id: 'achievements',
    albumTitle: 'Achievements Gallery',
    albumDescription:
      'Podium finishes, state championship trophies, and medal-winning moments for Puri District athletes.',
    albumCategory: 'Events',
    filterKey: 'achievements',
    coverImage:
      'gallery/award-ceremony-trophies.webp',
    albumDate: '2024 – 2026 Honours',
    relatedEventId: 'state-trials',
    relatedEventLabel: 'View State Championship Trials',
    displayOrder: 3,
    publishAlbum: true,
    showOnHomepage: true,
  },
  {
    id: 'workshops',
    albumTitle: 'Workshops & Clinics Gallery',
    albumDescription:
      'Referee accreditation seminars, coaching clinics, and technical rules briefings in Puri.',
    albumCategory: 'Association Gatherings',
    filterKey: 'workshops',
    coverImage:
      'gallery/coaches-referees-workshop.webp',
    albumDate: 'Technical Calendar 2026',
    relatedEventId: 'referee-clinic',
    relatedEventLabel: 'View Referee Workshop Notice',
    displayOrder: 4,
    publishAlbum: true,
    showOnHomepage: true,
  },
];

export const ALBUM_MEDIA_ITEMS = [
  // Competitions photos
  {
    id: 'comp-1',
    parentAlbumId: 'competitions',
    mediaTitle: 'Taolu Aerial Kick — State Finals',
    mediaType: 'Photograph',
    photographFile:
      'gallery/taolu-aerial-kick-finals.webp',
    caption: 'Taolu Aerial Kick — State Finals',
    alternativeText: 'Puri athlete executing an aerial jump kick on the championship carpet',
    mediaCredit: 'Photo: PWA Media Wing',
    displayOrder: 1,
  },
  {
    id: 'comp-2',
    parentAlbumId: 'competitions',
    mediaTitle: 'Championship Taolu Competition Floor',
    mediaType: 'Photograph',
    photographFile:
      'gallery/taolu-competition-floor.webp',
    caption: 'Championship Taolu Competition Floor',
    alternativeText: 'Athletes performing synchronized Taolu routines on the main competition floor',
    mediaCredit: 'Photo: Coastal Sports Desk',
    displayOrder: 2,
  },
  {
    id: 'comp-3',
    parentAlbumId: 'competitions',
    mediaTitle: 'Sanda Lei Tai Sparring Bout',
    mediaType: 'Photograph',
    photographFile:
      'gallery/sanda-leitai-sparring-bout.webp',
    caption: 'Sanda Lei Tai Sparring Bout',
    alternativeText: 'Two Sanda fighters exchanging strikes on the elevated Lei Tai platform',
    mediaCredit: 'Photo: PWA Media Wing',
    displayOrder: 3,
  },
  {
    id: 'comp-4',
    parentAlbumId: 'competitions',
    mediaTitle: 'Taolu Sword Form Leap',
    mediaType: 'Photograph',
    photographFile:
      'gallery/jianshu-sword-form-leap.webp',
    caption: 'Taolu Sword Form Leap',
    alternativeText: 'Athlete mid-leap executing a Jianshu straight-sword form',
    mediaCredit: 'Photo: R. Mohanty',
    displayOrder: 4,
  },
  {
    id: 'comp-5',
    parentAlbumId: 'competitions',
    mediaTitle: 'Sanda Championship Exchange',
    mediaType: 'Photograph',
    photographFile:
      'gallery/sanda-championship-exchange.webp',
    caption: 'Sanda Championship Exchange',
    alternativeText: 'District Sanda finalist landing a clean side-kick during state trials',
    mediaCredit: 'Photo: PWA Media Wing',
    displayOrder: 5,
  },
  // Training photos
  {
    id: 'train-1',
    parentAlbumId: 'training',
    mediaTitle: 'Dojo Weapon & Form Practice',
    mediaType: 'Photograph',
    photographFile:
      'gallery/dojo-weapon-form-practice.webp',
    caption: 'Dojo Weapon & Form Practice',
    alternativeText: 'Athletes practicing Gunshu staff and Daoshu broadsword drills inside the dojo',
    mediaCredit: 'Photo: Puri Sadar Dojo',
    displayOrder: 1,
  },
  {
    id: 'train-2',
    parentAlbumId: 'training',
    mediaTitle: 'Puri District Wushu Squad Formation',
    mediaType: 'Photograph',
    photographFile:
      'gallery/puri-squad-formation.webp',
    caption: 'Puri District Wushu Squad Formation',
    alternativeText: 'Full Puri District Wushu squad standing in uniform formation after morning practice',
    mediaCredit: 'Photo: PWA Media Wing',
    displayOrder: 2,
  },
  {
    id: 'train-3',
    parentAlbumId: 'training',
    mediaTitle: 'Taolu Intensive Training Camp',
    mediaType: 'Photograph',
    photographFile:
      'events/poster-taolu-training-camp.webp',
    caption: 'Taolu Intensive Training Camp',
    alternativeText: 'Junior and senior athletes refining stance transitions during the Konark camp',
    mediaCredit: 'Photo: Konark Sun Arena',
    displayOrder: 3,
  },
  {
    id: 'train-4',
    parentAlbumId: 'training',
    mediaTitle: 'Sanda Conditioning & Sparring',
    mediaType: 'Photograph',
    photographFile:
      'about/sanda-sparring-session.webp',
    caption: 'Sanda Conditioning & Sparring',
    alternativeText: 'Sanda athletes wearing protective gear during pad-work and sparring',
    mediaCredit: 'Photo: PWA Media Wing',
    displayOrder: 4,
  },
  // Achievements photos
  {
    id: 'ach-1',
    parentAlbumId: 'achievements',
    mediaTitle: 'Award Ceremony with Trophies & Medals',
    mediaType: 'Photograph',
    photographFile:
      'gallery/award-ceremony-trophies.webp',
    caption: 'Award Ceremony with Trophies & Medals',
    alternativeText: 'Puri Wushu medalists holding trophies and gold medals on the stage',
    mediaCredit: 'Photo: Odisha Wushu Press',
    displayOrder: 1,
  },
  {
    id: 'ach-2',
    parentAlbumId: 'achievements',
    mediaTitle: 'State Championship Podium Celebration',
    mediaType: 'Photograph',
    photographFile:
      'gallery/state-podium-celebration.webp',
    caption: 'State Championship Podium Celebration',
    alternativeText: 'Athletes celebrating on the podium after winning state medals',
    mediaCredit: 'Photo: PWA Media Wing',
    displayOrder: 2,
  },
  {
    id: 'ach-3',
    parentAlbumId: 'achievements',
    mediaTitle: 'Championship Medals Showcase',
    mediaType: 'Photograph',
    photographFile:
      'achievements/championship-medals-showcase.webp',
    caption: 'Championship Medals Showcase',
    alternativeText: 'Close-up of gold, silver, and bronze championship medals won by Puri athletes',
    mediaCredit: 'Photo: PWA Archive',
    displayOrder: 3,
  },
  // Workshops photos
  {
    id: 'work-1',
    parentAlbumId: 'workshops',
    mediaTitle: 'Coaches & Referees Technical Workshop',
    mediaType: 'Photograph',
    photographFile:
      'gallery/coaches-referees-workshop.webp',
    caption: 'Coaches & Referees Technical Workshop',
    alternativeText: 'District coaches and technical officials attending a Wushu rules seminar',
    mediaCredit: 'Photo: PWA Technical Wing',
    displayOrder: 1,
  },
  {
    id: 'work-2',
    parentAlbumId: 'workshops',
    mediaTitle: 'WAO Judging & Scoring Seminar',
    mediaType: 'Photograph',
    photographFile:
      'events/poster-referee-seminar.webp',
    caption: 'WAO Judging & Scoring Seminar',
    alternativeText: 'Panel of referees reviewing Taolu deduction sheets during the workshop',
    mediaCredit: 'Photo: WAO Media',
    displayOrder: 2,
  },
  {
    id: 'work-3',
    parentAlbumId: 'workshops',
    mediaTitle: 'Pre-Bout Referee Briefing',
    mediaType: 'Photograph',
    photographFile:
      'about/judges-coaches-briefing.webp',
    caption: 'Pre-Bout Referee Briefing',
    alternativeText: 'Chief referee briefing corner judges before the start of championship bouts',
    mediaCredit: 'Photo: PWA Media Wing',
    displayOrder: 3,
  },
  // Video Highlights
  {
    id: 'vid-1',
    parentAlbumId: 'competitions',
    mediaTitle: 'District Championship Finals',
    mediaType: 'Video',
    photographFile:
      'gallery/video-district-championship-finals.webp',
    videoLink: '#highlight-reel-1',
    durationLabel: '[02:45] • Taolu & Sanda',
    caption: 'Highlight reel from District Championship finals at Puri Sadar Arena.',
    alternativeText: 'State Championship Highlight Reel',
    mediaCredit: 'Video: PWA Media Wing',
    displayOrder: 10,
  },
  {
    id: 'vid-2',
    parentAlbumId: 'training',
    mediaTitle: 'Puri Coastal Taiji Showcase',
    mediaType: 'Video',
    photographFile:
      'gallery/video-coastal-taiji-showcase.webp',
    videoLink: '#highlight-reel-2',
    durationLabel: '[01:50] • Exhibition',
    caption: 'Morning Taiji exhibition along Puri shoreline.',
    alternativeText: 'Sunrise Taiji Exhibition',
    mediaCredit: 'Video: PWA Media Wing',
    displayOrder: 11,
  },
  {
    id: 'vid-3',
    parentAlbumId: 'achievements',
    mediaTitle: 'Odisha State Podium Moments',
    mediaType: 'Video',
    photographFile:
      'gallery/video-state-podium-moments.webp',
    videoLink: '#highlight-reel-3',
    durationLabel: '[03:15] • Awards',
    caption: 'Medal ceremonies and podium moments from Odisha State Championships.',
    alternativeText: 'Podium Celebration',
    mediaCredit: 'Video: Odisha Wushu Press',
    displayOrder: 12,
  },
  {
    id: 'vid-4',
    parentAlbumId: 'training',
    mediaTitle: 'Sub-Junior Taolu Selection',
    mediaType: 'Video',
    photographFile:
      'about/youth-athletes-bowing.webp',
    videoLink: '#highlight-reel-4',
    durationLabel: '[02:10] • Youth Squad',
    caption: 'District Sub-Junior Taolu selection trial routines.',
    alternativeText: 'Sub-Junior Taolu Selection Reel',
    mediaCredit: 'Video: Pipili Dojo',
    displayOrder: 13,
  },
  {
    id: 'vid-5',
    parentAlbumId: 'competitions',
    mediaTitle: 'Sanda Lei Tai Sparring Camp',
    mediaType: 'Video',
    photographFile:
      'about/sanda-sparring-session.webp',
    videoLink: '#highlight-reel-5',
    durationLabel: '[02:55] • Combat',
    caption: 'Sparring and pad-conditioning drills at Nimapada Sanda Hall.',
    alternativeText: 'Sanda Lei Tai Sparring Camp',
    mediaCredit: 'Video: PWA Media Wing',
    displayOrder: 14,
  },
  {
    id: 'vid-6',
    parentAlbumId: 'workshops',
    mediaTitle: 'Beachfront Sunrise Demo',
    mediaType: 'Video',
    photographFile:
      'events/poster-beachfront-sunrise-demo.webp',
    videoLink: '#highlight-reel-6',
    durationLabel: '[01:40] • Community',
    caption: 'Community awareness demonstration held along Puri Golden Beach.',
    alternativeText: 'Puri Beach Sunrise Wushu Demo',
    mediaCredit: 'Video: PWA Media Wing',
    displayOrder: 15,
  },
];
