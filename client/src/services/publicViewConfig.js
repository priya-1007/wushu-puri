/**
 * Static UI filter labels, gallery tile presets, and section chrome defaults
 * kept client-side without bundling server seed content records.
 */
export const ROLL_OF_HONOR_CONFIG = {
  eyebrow: 'Explore Achievements',
  title: 'Roll of Honor',
  subtitle: 'Browse verified competition records. Select a level and age group to narrow the list.',
  emptyTitle: 'No matching achievements',
  emptyMessage: 'No featured cards match that exact competition level and age group combination.',
  emptyActionLabel: 'Show All Achievements',
  levelOptions: [
    { value: 'all', label: 'All' },
    { value: 'International', label: 'International' },
    { value: 'National', label: 'National' },
    { value: 'State', label: 'State' },
    { value: 'District', label: 'District' },
  ],
  ageOptions: [
    { value: 'all', label: 'All' },
    { value: 'Sub-Junior', label: 'Sub-Junior' },
    { value: 'Junior', label: 'Junior' },
    { value: 'Senior', label: 'Senior' },
  ],
};

export const RECOGNITIONS_SECTION_CONFIG = {
  heading: 'Official Recognitions & Affiliations',
  description:
    'Puri District Wushu Association operates under recognized state and national governing bodies, ensuring every district medal, belt grading, and referee credential carries official standing. Click any card to view certifications.',
  overviewImage: 'achievements/recognition-certificates-plaques.webp',
  overviewAlt:
    'Official recognition certificates and affiliation plaques of Puri District Wushu Association',
};

export const SPOTLIGHTS_SECTION_CONFIG = {
  sectionHeading: 'Athlete & Student Spotlights',
  sectionIntroduction:
    'Meet the dedicated Puri Wushu athletes leading the district on state, national, and international mats.',
};

export const FAQ_CATEGORIES = [
  'Admissions & Training',
  'Competitions & Trials',
  'Dojos & Timings',
  'Governance & Affiliation',
];

export const GALLERY_FILTER_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'training', label: 'Training' },
  { value: 'competitions', label: 'Competitions' },
  { value: 'achievements', label: 'Achievements' },
  { value: 'workshops', label: 'Workshops' },
];

export const FEATURED_GALLERY_SLIDES = [
  {
    mediaItemId: 'comp-1',
    tag: 'Competitions',
    title: 'Taolu Aerial Kick',
    alt: 'Wushu athlete executing high-flying aerial kick',
  },
  {
    mediaItemId: 'comp-4',
    tag: 'Taolu Sword',
    title: 'Jianshu Form Leap',
    alt: 'Taolu competition sword leap',
  },
  {
    mediaItemId: 'comp-5',
    tag: 'Sanda Finals',
    title: 'Sanda Championship Exchange',
    alt: 'Sanda championship bout exchange',
  },
  {
    mediaItemId: 'ach-2',
    tag: 'Podium',
    title: 'State Medal Presentation',
    alt: 'State championship medal presentation',
  },
];

export const GALLERY_MASONRY_TILES = [
  {
    id: 'tile-floor',
    mediaItemId: 'comp-2',
    badge: 'Competitions',
    spanClass: 'md:col-span-7',
  },
  {
    id: 'tile-weapon',
    mediaItemId: 'train-1',
    badge: 'Training',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'tile-sanda',
    mediaItemId: 'comp-3',
    badge: 'Sanda',
    spanClass: 'md:col-span-3',
  },
  {
    id: 'tile-awards',
    mediaItemId: 'ach-1',
    badge: 'Achievements',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'tile-workshop',
    mediaItemId: 'work-1',
    badge: 'Workshops',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'tile-squad',
    mediaItemId: 'train-2',
    badge: 'Team Puri',
    spanClass: 'md:col-span-4',
  },
];
