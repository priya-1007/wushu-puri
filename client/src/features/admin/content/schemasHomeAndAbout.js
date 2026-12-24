import { fetchCmsManyList } from '../../../services/adminCmsService.js';
import DojoStructuredEditor from './DojoStructuredEditor.jsx';

export const HOME_ONE_SCHEMA = {
  word: 'home',
  title: 'Home Page',
  subtitle: 'Hero headline, Wushu overview, and section headings for /.',
  fields: [
    {
      path: 'hero.heroHeadingPrimary',
      label: 'Hero Heading (Line 1)',
      required: true,
      maxLength: 80,
    },
    { path: 'hero.heroHeadingAccent', label: 'Hero Accent Word', required: true, maxLength: 60 },
    {
      path: 'hero.supportingStatement',
      label: 'Hero Supporting Statement',
      type: 'textarea',
      maxLength: 260,
    },
    {
      path: 'hero.heroBackgroundVisual',
      altPath: 'hero.heroBackgroundAlt',
      label: 'Hero Banner Photograph',
      type: 'image',
      preset: 'hero',
    },
    { path: 'aboutPreview.sectionHeading', label: 'About Preview Heading', maxLength: 100 },
    {
      path: 'aboutPreview.previewText',
      label: 'About Preview Summary',
      type: 'textarea',
      maxLength: 400,
    },
    {
      path: 'aboutPreview.previewImage',
      altPath: 'aboutPreview.previewImageAlt',
      label: 'About Preview Image',
      type: 'image',
      preset: 'card',
    },
  ],
};

export const BROCHURE_ONE_SCHEMA = {
  word: 'brochure',
  title: 'Association Brochure',
  subtitle: 'Shown exclusively on /about-us (never on Home).',
  fields: [
    { path: 'brochureTitle', label: 'Brochure Title', required: true, maxLength: 120 },
    { path: 'shortDescription', label: 'Short Description', type: 'textarea', maxLength: 350 },
    { path: 'brochureFileLink', label: 'Brochure PDF Link', maxLength: 300 },
    { path: 'buttonLabel', label: 'Download Button Label', maxLength: 40 },
    {
      path: 'brochureCover',
      altPath: 'brochureCoverAlt',
      label: 'Brochure Cover Photograph',
      type: 'image',
      preset: 'card',
    },
  ],
};

export const LIVE_UPDATES_SCHEMA = {
  word: 'live_updates',
  title: 'Live Updates Ticker',
  singularLabel: 'Live Update',
  columns: [
    { key: 'title', label: 'Update Message' },
    { key: 'category', label: 'Category' },
    { key: 'displayOrder', label: 'Order' },
  ],
  getItemLabel: (item) => item.title,
  fields: [
    { key: 'title', label: 'Ticker Text', required: true, maxLength: 160 },
    {
      key: 'category',
      label: 'Category',
      type: 'select',
      options: ['General', 'News', 'Event', 'Notice'],
    },
    { key: 'link', label: 'Target Route / URL', maxLength: 300 },
    { key: 'displayOrder', label: 'Display Order', type: 'number' },
  ],
};

export const TESTIMONIALS_SCHEMA = {
  word: 'testimonials',
  title: 'Home Testimonials',
  singularLabel: 'Testimonial',
  subtitle: 'New testimonials start Hidden until verified for public display.',
  columns: [
    { key: 'personDisplayName', label: 'Person' },
    { key: 'roleLabel', label: 'Role' },
    { key: 'displayOrder', label: 'Order' },
  ],
  getItemLabel: (item) => item.personDisplayName,
  fields: [
    { key: 'personDisplayName', label: 'Display Name', required: true, maxLength: 100 },
    { key: 'roleLabel', label: 'Role / Relation', required: true, maxLength: 100 },
    { key: 'contextLine', label: 'Context Line', maxLength: 140 },
    { key: 'testimonialText', label: 'Quote', type: 'textarea', required: true, maxLength: 600 },
    {
      key: 'profilePhotograph',
      altKey: 'profilePhotographAlt',
      label: 'Portrait Photo (Optional)',
      type: 'image',
      preset: 'portrait',
    },
    { key: 'darkCard', label: 'Dark Highlight Card', type: 'checkbox' },
    { key: 'displayOrder', label: 'Display Order', type: 'number' },
  ],
};

export const PARTNERS_SCHEMA = {
  word: 'partners',
  title: 'Partners & Sponsors',
  singularLabel: 'Partner',
  columns: [
    { key: 'partnerName', label: 'Partner Name' },
    { key: 'partnerType', label: 'Type' },
    { key: 'displayOrder', label: 'Order' },
  ],
  getItemLabel: (item) => item.partnerName,
  fields: [
    { key: 'partnerName', label: 'Partner / Sponsor Name', required: true, maxLength: 140 },
    {
      key: 'partnerType',
      label: 'Type',
      type: 'select',
      options: ['Sponsor', 'Institutional', 'Community'],
    },
    { key: 'logoImage', altKey: 'logoAlt', label: 'Partner Logo', type: 'image', preset: 'card' },
    { key: 'websiteUrl', label: 'Website Link', maxLength: 300 },
    { key: 'shortNote', label: 'Short Note (Optional)', maxLength: 220 },
    { key: 'displayOrder', label: 'Display Order', type: 'number' },
  ],
};

export const MEMBERS_SCHEMA = {
  word: 'members',
  title: 'Association Members',
  singularLabel: 'Member',
  cascadeWarning:
    'Deleting this member automatically reassigns any direct subordinates up to their supervisor.',
  columns: [
    { key: 'memberDisplayName', label: 'Member Name' },
    { key: 'designation', label: 'Designation' },
    { key: 'zone', label: 'Zone' },
  ],
  getItemLabel: (item) => item.memberDisplayName,
  loadParentOptions: async () => {
    const res = await fetchCmsManyList('members', { page: 1 });
    return (res.items || []).map((m) => ({
      value: m._id,
      label: `${m.memberDisplayName} (${m.designation})`,
    }));
  },
  initExtraValues: (item) => ({
    cred1: item?.credentials?.[0] || '',
    cred2: item?.credentials?.[1] || '',
    cred3: item?.credentials?.[2] || '',
  }),
  transformExtraPayload: (vals) => ({
    credentials: [vals.cred1, vals.cred2, vals.cred3]
      .map((s) => String(s || '').trim())
      .filter(Boolean),
  }),
  fields: [
    { key: 'memberDisplayName', label: 'Member Name', required: true, maxLength: 120 },
    { key: 'designation', label: 'Designation', required: true, maxLength: 120 },
    { key: 'zone', label: 'Zone', maxLength: 80 },
    { key: 'tenure', label: 'Tenure (e.g. 2024–2028)', maxLength: 60 },
    { key: 'cred1', label: 'Credential 1', maxLength: 120 },
    { key: 'cred2', label: 'Credential 2', maxLength: 120 },
    { key: 'cred3', label: 'Credential 3', maxLength: 120 },
    { key: 'shortProfile', label: 'Short Profile', type: 'textarea', maxLength: 600 },
    {
      key: 'reportsTo',
      label: 'Reports To (Supervisor)',
      type: 'select',
      nullable: true,
      dynamicParentOptions: true,
      emptyOption: 'None (Top-Level Executive)',
    },
    { key: 'externalReportingNote', label: 'External Reporting Note', maxLength: 200 },
    {
      key: 'memberPhotograph',
      altKey: 'memberPhotographAlt',
      label: 'Member Portrait',
      type: 'image',
      preset: 'portrait',
      required: true,
    },
    { key: 'displayOrder', label: 'Display Order', type: 'number' },
  ],
};

export const DOJOS_SCHEMA = {
  word: 'dojos',
  title: 'Explore Dojos',
  singularLabel: 'Dojo',
  cascadeWarning:
    'Deleting this dojo permanently removes all linked Dojo Gallery photos and Dojo Testimonials.',
  columns: [
    { key: 'centreName', label: 'Centre Name' },
    { key: 'locationLocality', label: 'Locality' },
    { key: 'slug', label: 'Slug' },
  ],
  getItemLabel: (item) => item.centreName,
  initExtraValues: (item) => ({
    batches: item?.batches || [],
    coaches: item?.coaches || [],
    mapX: item?.mapCoords?.x ?? '',
    mapY: item?.mapCoords?.y ?? '',
  }),
  transformExtraPayload: (vals) => ({
    batches: vals.batches || [],
    coaches: vals.coaches || [],
    mapCoords:
      vals.mapX !== '' && vals.mapY !== '' ? { x: Number(vals.mapX), y: Number(vals.mapY) } : null,
  }),
  renderExtraFields: (props) => DojoStructuredEditor(props),
  fields: [
    { key: 'slug', label: 'URL Slug', required: true, maxLength: 100 },
    { key: 'centreName', label: 'Centre Name', required: true, maxLength: 150 },
    { key: 'locationLocality', label: 'Locality', required: true, maxLength: 100 },
    { key: 'address', label: 'Short Address', required: true, maxLength: 200 },
    {
      key: 'shortOverview',
      label: 'Short Overview',
      type: 'textarea',
      required: true,
      maxLength: 350,
    },
    { key: 'disciplinesBadge', label: 'Disciplines Badge', maxLength: 80 },
    { key: 'focusBadge', label: 'Focus Badge', maxLength: 80 },
    { key: 'mapRegionTag', label: 'Map Region Tag', maxLength: 60 },
    { key: 'trainingDays', label: 'Training Days (comma-separated)', type: 'tags' },
    { key: 'trainingTimings', label: 'Training Timings', maxLength: 120 },
    {
      key: 'cardPhotograph',
      altKey: 'cardAlt',
      label: 'Card Photo',
      type: 'image',
      preset: 'card',
      required: true,
    },
    { key: 'displayOrder', label: 'Display Order', type: 'number' },
  ],
};

export const DOJO_GALLERY_SCHEMA = {
  word: 'dojo_gallery',
  title: 'Dojo Gallery Photos',
  singularLabel: 'Dojo Photo',
  parentFilterLabel: 'Filter by Dojo',
  columns: [
    { key: 'galleryItemTitle', label: 'Photo Title' },
    { key: 'displayOrder', label: 'Order' },
  ],
  getItemLabel: (item) => item.galleryItemTitle,
  loadParentOptions: async () => {
    const res = await fetchCmsManyList('dojos', { page: 1 });
    return (res.items || []).map((d) => ({ value: d._id, label: d.centreName }));
  },
  fields: [
    {
      key: 'dojoId',
      label: 'Dojo Centre',
      type: 'select',
      required: true,
      dynamicParentOptions: true,
    },
    { key: 'galleryItemTitle', label: 'Photo Title', required: true, maxLength: 140 },
    {
      key: 'mediaThumbnail',
      altKey: 'mediaAlt',
      label: 'Facility Photo',
      type: 'image',
      preset: 'card',
      required: true,
    },
    { key: 'displayOrder', label: 'Display Order', type: 'number' },
  ],
};

export const DOJO_TESTIMONIALS_SCHEMA = {
  word: 'dojo_testimonials',
  title: 'Dojo Testimonials',
  singularLabel: 'Dojo Testimonial',
  parentFilterLabel: 'Filter by Dojo',
  columns: [
    { key: 'personDisplayName', label: 'Name' },
    { key: 'role', label: 'Role' },
  ],
  getItemLabel: (item) => item.personDisplayName,
  loadParentOptions: async () => {
    const res = await fetchCmsManyList('dojos', { page: 1 });
    return (res.items || []).map((d) => ({ value: d._id, label: d.centreName }));
  },
  fields: [
    {
      key: 'dojoId',
      label: 'Dojo Centre',
      type: 'select',
      required: true,
      dynamicParentOptions: true,
    },
    { key: 'personDisplayName', label: 'Person Name', required: true, maxLength: 100 },
    { key: 'role', label: 'Role (Student / Parent)', required: true, maxLength: 80 },
    { key: 'testimonialText', label: 'Quote', type: 'textarea', required: true, maxLength: 500 },
    { key: 'displayOrder', label: 'Display Order', type: 'number' },
  ],
};
