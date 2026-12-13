/**
 * Explore Dojos directory records aligned with DATAFIELD_PURI.docx Section C.
 * Unverified centre names, addresses, and contacts remain marked placeholders.
 */
export const DOJOS_PAGE_CONFIG = {
  heroImage:
    'dojos/hero-training-hall-mats.webp',
  heroImageAlt: 'Flagship Puri District Wushu Association training hall with competition mats',
  mapSectionHeading: 'Find a Dojo Near You',
  showDistrictMap: true,
  trainingStandardsImage:
    'dojos/training-standards-lei-tai.webp',
  trainingStandardsAlt: 'Elevated Sanda lei tai platform and weaponry wall inside Puri Wushu training facility',
};

export const DOJO_RECORDS = [
  {
    id: 'puri-sadar',
    slug: 'puri-sadar-central-dojo',
    centreName: '[Puri Sadar Central Dojo]',
    shortOverview:
      'Flagship district centre for sub-junior, junior, and senior state-team preparation.',
    detailedOverview:
      'Flagship district training headquarters for sub-junior, junior, and senior athletes preparing for Odisha State and National Wushu Championships.',
    address: '[Indoor Hall / Landmark, Puri Sadar, Odisha]',
    fullAddress: '[Indoor Hall / Landmark, Puri Sadar, Puri District, Odisha]',
    locationLocality: 'Puri Sadar',
    searchKeywords: 'Puri Sadar HQ Taolu Sanda Indoor Hall Flagship',
    cardPhotograph:
      'dojos/dojo-puri-sadar-hall.webp',
    cardAlt: 'Evening Taolu and Sanda class at Puri Sadar Wushu Dojo',
    contactPhone: '+91-XXXXXXXXXX',
    contactEmail: 'centre@example.org',
    mapLocationLink: 'https://maps.google.com/?q=Puri+Sadar,Puri,Odisha',
    disciplinesOffered: 'Both',
    disciplinesBadge: 'Taolu & Sanda',
    focusBadge: 'All Age Divisions',
    trainingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    trainingTimings: '[6:00 AM – 8:00 AM | 5:00 PM – 7:30 PM]',
    batches: [
      'Sub-Junior (U-12 / U-14): 6:00 AM – 7:30 AM',
      'Junior & Senior Taolu: 5:00 PM – 6:30 PM',
      'Sanda Combat Squad: 6:00 PM – 7:30 PM',
    ],
    facilities:
      'Regulation Taolu carpet & shock-absorbent mats; Elevated Sanda lei tai training platform & guards; Full weaponry rack (staff, broadsword, spear, taiji sword)',
    featuredOnDirectory: true,
    showOnHomepage: true,
    showOnDistrictMap: true,
    mapMarkerLabel: 'Puri Sadar Central Dojo HQ',
    mapRegionTag: 'HQ',
    mapCoords: { x: 270, y: 315 },
    detailPageDestination: '/dojos/puri-sadar-central-dojo',
    displayOrder: 1,
    publishListing: true,
  },
  {
    id: 'konark',
    slug: 'konark-coastal-wushu-centre',
    centreName: '[Konark Coastal Wushu Centre]',
    shortOverview:
      'Dedicated to traditional bare-hand forms, weapon routines, and foundational conditioning.',
    detailedOverview:
      'Dedicated coastal centre focused on foundational stance discipline, bare-hand Taolu routines, and beginner-friendly youth conditioning.',
    address: '[Training Centre Address, Konark, Puri]',
    fullAddress: '[Training Centre Address, Konark, Puri District, Odisha]',
    locationLocality: 'Konark',
    searchKeywords: 'Konark Coastal Taolu Basics Weapons Taiji Beginner',
    cardPhotograph:
      'dojos/dojo-konark-coastal.webp',
    cardAlt: 'Sunlit coastal Wushu training hall in Konark',
    contactPhone: '+91-XXXXXXXXXX',
    contactEmail: 'centre@example.org',
    mapLocationLink: 'https://maps.google.com/?q=Konark,Puri,Odisha',
    disciplinesOffered: 'Both',
    disciplinesBadge: 'Taolu & Basics',
    focusBadge: 'Beginner Friendly',
    trainingDays: ['Monday', 'Wednesday', 'Friday', 'Saturday'],
    trainingTimings: '[6:00 AM – 7:30 AM | 4:30 PM – 6:30 PM]',
    batches: [
      'Morning Fitness & Taiji: 6:00 AM – 7:30 AM',
      'Sub-Junior Evening Batch: 4:30 PM – 5:45 PM',
      'Junior Forms & Weapons: 5:45 PM – 6:30 PM',
    ],
    facilities:
      'Open-air ventilated coastal training floor; Beginner safety mats & kicking shields; Junior wooden & competition practice weapons',
    featuredOnDirectory: true,
    showOnHomepage: true,
    showOnDistrictMap: true,
    mapMarkerLabel: 'Konark Coastal Centre',
    mapRegionTag: 'East',
    mapCoords: { x: 575, y: 265 },
    detailPageDestination: '/dojos/konark-coastal-wushu-centre',
    displayOrder: 2,
    publishListing: true,
  },
  {
    id: 'pipili',
    slug: 'pipili-youth-wushu-academy',
    centreName: '[Pipili Youth Wushu Academy]',
    shortOverview:
      'Focused on school-age flexibility, stance discipline, and district championship readiness.',
    detailedOverview:
      'School-age development academy specializing in Sub-Junior agility, flexibility, stance discipline, and district championship readiness.',
    address: '[Academy Hall, Pipili, Puri District]',
    fullAddress: '[Academy Hall, Pipili, Puri District, Odisha]',
    locationLocality: 'Pipili',
    searchKeywords: 'Pipili Youth School Sub-Junior Taolu Flexibility',
    cardPhotograph:
      'dojos/dojo-pipili-youth.webp',
    cardAlt: 'Youth Wushu stretching and basics session in Pipili',
    contactPhone: '+91-XXXXXXXXXX',
    contactEmail: 'centre@example.org',
    mapLocationLink: 'https://maps.google.com/?q=Pipili,Puri,Odisha',
    disciplinesOffered: 'Taolu',
    disciplinesBadge: 'Youth & Taolu',
    focusBadge: 'Sub-Junior Focus',
    trainingDays: ['Tuesday', 'Thursday', 'Saturday', 'Sunday'],
    trainingTimings: '[4:00 PM – 6:30 PM | Sat–Sun Morning]',
    batches: [
      'Sub-Junior Beginners: 4:00 PM – 5:15 PM',
      'Intermediate & District Squad: 5:15 PM – 6:30 PM',
      'Weekend Special Clinic: Sat–Sun 6:30 AM – 8:30 AM',
    ],
    facilities:
      'Padded youth acrobatics & tumbling strip; Mirror wall for stance & posture alignment; First-aid station & parent viewing gallery',
    featuredOnDirectory: true,
    showOnHomepage: true,
    showOnDistrictMap: true,
    mapMarkerLabel: 'Pipili Youth Academy',
    mapRegionTag: 'North',
    mapCoords: { x: 235, y: 78 },
    detailPageDestination: '/dojos/pipili-youth-wushu-academy',
    displayOrder: 3,
    publishListing: true,
  },
  {
    id: 'nimapada',
    slug: 'nimapada-sanda-combat-hall',
    centreName: '[Nimapada Sanda Combat Hall]',
    shortOverview:
      'Equipped for Sanda kickboxing, takedown defense, padwork, and strength conditioning.',
    detailedOverview:
      'Combat-focused training hall equipped for Sanda kickboxing, takedown defense, heavy-bag padwork, and strength conditioning.',
    address: '[Combat Hall Address, Nimapada, Puri]',
    fullAddress: '[Combat Hall Address, Nimapada, Puri District, Odisha]',
    locationLocality: 'Nimapada',
    searchKeywords: 'Nimapada Sanda Combat Kickboxing Sparring Fitness',
    cardPhotograph:
      'dojos/dojo-nimapada-sanda.webp',
    cardAlt: 'Sanda heavy-bag and padwork conditioning area in Nimapada',
    contactPhone: '+91-XXXXXXXXXX',
    contactEmail: 'centre@example.org',
    mapLocationLink: 'https://maps.google.com/?q=Nimapada,Puri,Odisha',
    disciplinesOffered: 'Sanda',
    disciplinesBadge: 'Sanda & Fitness',
    focusBadge: 'Sanda & Sparring',
    trainingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    trainingTimings: '[5:30 AM – 7:30 AM | 5:30 PM – 8:00 PM]',
    batches: [
      'Morning Conditioning: 5:30 AM – 7:30 AM',
      'Junior Sanda Fundamentals: 5:30 PM – 6:45 PM',
      'Senior Sparring & Padwork: 6:45 PM – 8:00 PM',
    ],
    facilities:
      'Heavy punching bags, Thai pads & focus mitts; Full Sanda protective headgear, chest guards & gloves; Interlocking EVA combat floor mats',
    featuredOnDirectory: false,
    showOnHomepage: false,
    showOnDistrictMap: true,
    mapMarkerLabel: 'Nimapada Sanda Hall',
    mapRegionTag: 'NE',
    mapCoords: { x: 540, y: 135 },
    detailPageDestination: '/dojos/nimapada-sanda-combat-hall',
    displayOrder: 4,
    publishListing: true,
  },
];
