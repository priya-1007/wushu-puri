import { fetchCmsManyList } from '../../../services/adminCmsService.js';

export const ACHIEVEMENT_MEDAL_STATS_ONE_SCHEMA = {
  word: 'achievement_medal_stats',
  title: 'Medal Statistics Overview',
  subtitle: 'Display configuration for Medals summary.',
  sharedNote:
    'Medal totals, discipline breakdown, and competition year are automatically calculated from visible Achievements records (never entered manually).',
  fields: [
    {
      path: 'statisticsHeading',
      label: 'Statistics Section Heading',
      required: true,
      maxLength: 120,
    },
    {
      path: 'statisticsIntroduction',
      label: 'Introduction Text',
      type: 'textarea',
      maxLength: 350,
    },
    {
      path: 'displayModes',
      label:
        'Enabled Display Modes (comma-separated: Medal Type, Competition Level, Age Category, Discipline)',
      type: 'tags',
    },
  ],
};

export const ACHIEVEMENTS_SCHEMA = {
  word: 'achievements',
  title: 'Achievements & Medal Archive',
  singularLabel: 'Achievement Record',
  columns: [
    { key: 'athleteDisplayName', label: 'Athlete' },
    { key: 'competitionName', label: 'Competition' },
    { key: 'medalType', label: 'Medal' },
    { key: 'disciplineType', label: 'Discipline' },
  ],
  getItemLabel: (item) => `${item.athleteDisplayName} — ${item.achievementTitle}`,
  loadParentOptions: async () => {
    const res = await fetchCmsManyList('events', { page: 1 });
    return (res.items || []).map((ev) => ({ value: ev._id, label: ev.eventName }));
  },
  fields: [
    { key: 'achievementTitle', label: 'Achievement Title', required: true, maxLength: 180 },
    { key: 'athleteDisplayName', label: 'Athlete Display Name', required: true, maxLength: 120 },
    { key: 'competitionName', label: 'Competition Name', required: true, maxLength: 160 },
    {
      key: 'relatedEventId',
      label: 'Related District Event (Optional)',
      type: 'select',
      nullable: true,
      dynamicParentOptions: true,
      emptyOption: 'External / Independent Competition',
    },
    {
      key: 'achievementCategory',
      label: 'Competition Level',
      type: 'select',
      required: true,
      options: ['International', 'National', 'State', 'District'],
    },
    {
      key: 'ageCategory',
      label: 'Age Category',
      type: 'select',
      required: true,
      options: ['Super Junior', 'Sub-Junior', 'Junior', 'Senior'],
    },
    {
      key: 'medalType',
      label: 'Medal Type',
      type: 'select',
      required: true,
      options: ['Gold', 'Silver', 'Bronze', 'Participation'],
    },
    {
      key: 'disciplineType',
      label: 'Discipline',
      type: 'select',
      required: true,
      options: ['Taolu', 'Sanda', 'Other'],
    },
    { key: 'disciplineEvent', label: 'Event / Weight Category', required: true, maxLength: 100 },
    { key: 'competitionDate', label: 'Competition Date', type: 'date', required: true },
    { key: 'competitionLocation', label: 'Venue / City', maxLength: 140 },
    {
      key: 'shortAchievementSummary',
      label: 'Short Summary',
      type: 'textarea',
      required: true,
      maxLength: 350,
    },
    { key: 'isMinor', label: 'Minor Athlete (Under 18)', type: 'checkbox' },
    {
      key: 'guardianConsentConfirmed',
      label: 'Signed Guardian/Athlete Consent Confirmed',
      type: 'checkbox',
    },
    {
      key: 'achievementPhotograph',
      altKey: 'achievementPhotographAlt',
      label: 'Achievement Photograph',
      type: 'image',
      preset: 'card',
      required: true,
    },
  ],
};

export const RECOGNITIONS_SCHEMA = {
  word: 'recognitions',
  title: 'Association Recognitions',
  singularLabel: 'Recognition',
  columns: [
    { key: 'recognitionAffiliationName', label: 'Affiliation / Recognition' },
    { key: 'issuingOrganisation', label: 'Issuer' },
    { key: 'displayOrder', label: 'Order' },
  ],
  getItemLabel: (item) => item.recognitionAffiliationName,
  fields: [
    {
      key: 'recognitionAffiliationName',
      label: 'Recognition / Affiliation Name',
      required: true,
      maxLength: 160,
    },
    { key: 'issuingOrganisation', label: 'Issuing Organisation', required: true, maxLength: 160 },
    { key: 'recognitionType', label: 'Type', maxLength: 80 },
    { key: 'eyebrow', label: 'Eyebrow Label', maxLength: 80 },
    { key: 'modalTitle', label: 'Detail Modal Title', maxLength: 160 },
    { key: 'description', label: 'Description', type: 'textarea', required: true, maxLength: 1200 },
    { key: 'effectiveDate', label: 'Effective Date', type: 'date' },
    { key: 'expiryDate', label: 'Expiry Date (Optional)', type: 'date' },
    { key: 'officialReferenceLink', label: 'Official Reference URL', maxLength: 300 },
    {
      key: 'evidenceCertificateImage',
      altKey: 'evidenceCertificateAlt',
      label: 'Certificate Photograph',
      type: 'image',
      preset: 'card',
    },
    { key: 'displayOrder', label: 'Display Order', type: 'number' },
  ],
};

export const SPOTLIGHTS_SCHEMA = {
  word: 'spotlights',
  title: 'Athlete Spotlights',
  singularLabel: 'Athlete Spotlight',
  subtitle: 'New spotlights start Hidden until guardian consent is confirmed.',
  columns: [
    { key: 'spotlightDisplayName', label: 'Athlete Name' },
    { key: 'spotlightCategoryLevel', label: 'Level' },
    { key: 'disciplineEvent', label: 'Discipline' },
  ],
  getItemLabel: (item) => item.spotlightDisplayName,
  fields: [
    { key: 'spotlightDisplayName', label: 'Athlete Display Name', required: true, maxLength: 120 },
    { key: 'spotlightCategoryLevel', label: 'Level / Category', required: true, maxLength: 80 },
    { key: 'disciplineEvent', label: 'Discipline & Event', required: true, maxLength: 100 },
    { key: 'dojoSquadLocality', label: 'Dojo / Locality', maxLength: 120 },
    { key: 'achievementHighlightBadge', label: 'Highlight Badge', maxLength: 100 },
    {
      key: 'shortProfileSummary',
      label: 'Summary',
      type: 'textarea',
      required: true,
      maxLength: 350,
    },
    { key: 'isMinor', label: 'Minor Athlete (Under 18)', type: 'checkbox' },
    {
      key: 'guardianConsentConfirmed',
      label: 'Signed Guardian/Athlete Consent Confirmed',
      type: 'checkbox',
    },
    {
      key: 'profilePhotograph',
      altKey: 'profilePhotographAlt',
      label: 'Athlete Portrait Photo',
      type: 'image',
      preset: 'portrait',
      required: true,
    },
    { key: 'displayOrder', label: 'Display Order', type: 'number' },
  ],
};

export const ALBUMS_SCHEMA = {
  word: 'albums',
  title: 'Gallery Albums',
  singularLabel: 'Album',
  cascadeWarning: 'Deleting this album permanently deletes every photo uploaded inside it.',
  columns: [
    { key: 'albumTitle', label: 'Album Title' },
    { key: 'albumCategory', label: 'Category' },
    { key: 'displayOrder', label: 'Order' },
  ],
  getItemLabel: (item) => item.albumTitle,
  fields: [
    { key: 'albumTitle', label: 'Album Title', required: true, maxLength: 150 },
    { key: 'slug', label: 'URL Slug', maxLength: 120 },
    {
      key: 'albumCategory',
      label: 'Album Category',
      type: 'select',
      required: true,
      options: [
        'Championships',
        'Training Camps',
        'Grading & Seminars',
        'Community & Demonstrations',
      ],
    },
    { key: 'albumDate', label: 'Album Date', type: 'date', required: true },
    { key: 'albumDescription', label: 'Description', type: 'textarea', maxLength: 400 },
    {
      key: 'coverImage',
      altKey: 'coverAlt',
      label: 'Album Cover Photo',
      type: 'image',
      preset: 'card',
      required: true,
    },
    { key: 'displayOrder', label: 'Display Order', type: 'number' },
  ],
};

export const GALLERY_PHOTOS_SCHEMA = {
  word: 'gallery_photos',
  title: 'Gallery Photos',
  singularLabel: 'Gallery Photo',
  subtitle: 'Photos only — video uploads remain deferred until approved.',
  parentFilterLabel: 'Filter by Album',
  columns: [
    { key: 'mediaTitle', label: 'Photo Title' },
    { key: 'mediaCredit', label: 'Credit' },
    { key: 'displayOrder', label: 'Order' },
  ],
  getItemLabel: (item) => item.mediaTitle,
  loadParentOptions: async () => {
    const res = await fetchCmsManyList('albums', { page: 1 });
    return (res.items || []).map((a) => ({ value: a._id, label: a.albumTitle }));
  },
  fields: [
    {
      key: 'parentAlbumId',
      label: 'Album',
      type: 'select',
      required: true,
      dynamicParentOptions: true,
    },
    { key: 'mediaTitle', label: 'Photo Title', required: true, maxLength: 140 },
    { key: 'caption', label: 'Caption', type: 'textarea', maxLength: 300 },
    { key: 'mediaCredit', label: 'Photo Credit', maxLength: 120 },
    {
      key: 'photographFile',
      altKey: 'alternativeText',
      label: 'Photograph',
      type: 'image',
      preset: 'card',
      required: true,
    },
    { key: 'displayOrder', label: 'Display Order', type: 'number' },
  ],
};
