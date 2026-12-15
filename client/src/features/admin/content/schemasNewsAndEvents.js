import { fetchCmsManyList } from '../../../services/adminCmsService.js';

export const NEWS_SCHEMA = {
  word: 'news',
  title: 'News Articles',
  singularLabel: 'News Article',
  subtitle: 'Photos and articles only (video publishing deferred).',
  columns: [
    { key: 'headline', label: 'Headline' },
    { key: 'newsCategory', label: 'Category' },
    {
      key: 'publicationDate',
      label: 'Date',
      render: (item) => (item.publicationDate ? String(item.publicationDate).slice(0, 10) : '—'),
    },
  ],
  getItemLabel: (item) => item.headline,
  fields: [
    { key: 'headline', label: 'Headline', required: true, maxLength: 180 },
    { key: 'slug', label: 'URL Slug', maxLength: 120 },
    {
      key: 'newsCategory',
      label: 'Category',
      type: 'select',
      required: true,
      options: ['Competition', 'Training Camp', 'Selection', 'Announcements & Notices'],
    },
    { key: 'publicationDate', label: 'Publication Date', type: 'date', required: true },
    { key: 'summary', label: 'Summary', type: 'textarea', required: true, maxLength: 400 },
    {
      key: 'fullArticleContent',
      label: 'Article Paragraphs (one per line)',
      type: 'lines',
      rows: 4,
    },
    { key: 'highlights', label: 'Key Highlights (one per line)', type: 'lines', rows: 3 },
    { key: 'authorSourceCredit', label: 'Author / Source Credit', maxLength: 120 },
    { key: 'relevantLink', label: 'Related Reference URL', maxLength: 300 },
    {
      key: 'mainPhotograph',
      altKey: 'mainPhotoAlt',
      label: 'Lead Photograph',
      type: 'image',
      preset: 'hero',
      required: true,
    },
    { key: 'featuredArticle', label: 'Feature as Lead Story', type: 'checkbox' },
  ],
};

export const ANNOUNCEMENTS_SCHEMA = {
  word: 'announcements',
  title: 'Announcements & Notices',
  singularLabel: 'Notice',
  columns: [
    { key: 'noticeTitle', label: 'Notice Title' },
    { key: 'noticeCategory', label: 'Category' },
    {
      key: 'noticeDate',
      label: 'Date',
      render: (item) => (item.noticeDate ? String(item.noticeDate).slice(0, 10) : '—'),
    },
  ],
  getItemLabel: (item) => item.noticeTitle,
  fields: [
    { key: 'noticeTitle', label: 'Notice Title', required: true, maxLength: 160 },
    {
      key: 'noticeCategory',
      label: 'Category',
      type: 'select',
      options: ['Circular', 'Selection', 'Weigh-In', 'General'],
    },
    { key: 'noticeDate', label: 'Notice Date', type: 'date', required: true },
    { key: 'expiryDisplayUntilDate', label: 'Hide Automatically After (Optional)', type: 'date' },
    { key: 'noticeSummary', label: 'Summary', type: 'textarea', required: true, maxLength: 350 },
    { key: 'noticeContent', label: 'Full Notice Details', type: 'textarea', maxLength: 4000 },
    { key: 'relatedDocumentLink', label: 'Official Circular Link', maxLength: 300 },
    {
      key: 'attachmentPoster',
      altKey: 'attachmentPosterAlt',
      label: 'Attachment Poster (Optional)',
      type: 'image',
      preset: 'card',
    },
    { key: 'pinToTop', label: 'Pin Notice to Top', type: 'checkbox' },
  ],
};

export const EVENT_CALENDAR_ONE_SCHEMA = {
  word: 'event_calendar',
  title: 'Event Calendar Settings',
  subtitle: 'Supports Monthly Grid and List views (Week and Agenda views excluded).',
  beforeSave: (raw) => {
    const enabledViews = [];
    if (raw.enableMonthView !== false) enabledViews.push('month');
    if (raw.enableListView !== false) enabledViews.push('list');
    return {
      ...raw,
      enabledViews: enabledViews.length ? enabledViews : ['month'],
    };
  },
  fields: [
    { path: 'calendarHeading', label: 'Calendar Section Heading', required: true, maxLength: 120 },
    { path: 'calendarIntroduction', label: 'Introduction', type: 'textarea', maxLength: 350 },
    {
      path: 'defaultEventFilter',
      label: 'Default Timeframe Filter (All / Upcoming / Past)',
      maxLength: 30,
    },
    { path: 'enableMonthView', label: 'Enable Monthly Grid View', type: 'checkbox' },
    { path: 'enableListView', label: 'Enable Event List View', type: 'checkbox' },
    { path: 'emptyStateMessage', label: 'Empty Month Message', maxLength: 200 },
  ],
};

export const EVENTS_SCHEMA = {
  word: 'events',
  title: 'Events',
  singularLabel: 'Event',
  cascadeWarning: 'Deleting this event also deletes all linked Sub-events under it.',
  columns: [
    { key: 'eventName', label: 'Event Name' },
    { key: 'eventLevel', label: 'Level' },
    { key: 'eventStatus', label: 'Status' },
    {
      key: 'startDate',
      label: 'Start Date',
      render: (item) => (item.startDate ? String(item.startDate).slice(0, 10) : '—'),
    },
  ],
  getItemLabel: (item) => item.eventName,
  fields: [
    { key: 'eventName', label: 'Event Name', required: true, maxLength: 160 },
    { key: 'slug', label: 'URL Slug', maxLength: 120 },
    {
      key: 'eventLevel',
      label: 'Event Level',
      type: 'select',
      required: true,
      options: ['District', 'State', 'National', 'Open Invitational'],
    },
    {
      key: 'eventType',
      label: 'Event Type',
      type: 'select',
      options: ['Championship', 'Camp', 'Workshop', 'Demonstration'],
    },
    {
      key: 'eventStatus',
      label: 'Event Status',
      type: 'select',
      required: true,
      options: ['Upcoming', 'Ongoing', 'Completed', 'Cancelled'],
    },
    { key: 'startDate', label: 'Start Date', type: 'date', required: true },
    { key: 'endDate', label: 'End Date', type: 'date' },
    { key: 'startTime', label: 'Start Time (e.g. 08:00 AM)', maxLength: 40 },
    { key: 'endTime', label: 'End Time (e.g. 05:00 PM)', maxLength: 40 },
    { key: 'venueName', label: 'Venue Name', required: true, maxLength: 140 },
    { key: 'venueAddress', label: 'Venue Address', maxLength: 250 },
    {
      key: 'shortSummary',
      label: 'Short Summary',
      type: 'textarea',
      required: true,
      maxLength: 350,
    },
    { key: 'fullEventDescription', label: 'Full Description', type: 'textarea', maxLength: 5000 },
    {
      key: 'registrationLink',
      label: 'Registration URL (Leave empty if Completed/Cancelled)',
      maxLength: 300,
    },
    { key: 'poster', altKey: 'posterAlt', label: 'Event Poster', type: 'image', preset: 'hero' },
  ],
};

export const SUBEVENTS_SCHEMA = {
  word: 'subevents',
  title: 'Sub-Events',
  singularLabel: 'Sub-Event',
  parentFilterLabel: 'Filter by Parent Event',
  columns: [
    { key: 'subEventName', label: 'Sub-Event Name' },
    { key: 'venueArea', label: 'Area / Ring' },
    {
      key: 'subEventDate',
      label: 'Date',
      render: (item) => (item.subEventDate ? String(item.subEventDate).slice(0, 10) : '—'),
    },
  ],
  getItemLabel: (item) => item.subEventName,
  loadParentOptions: async () => {
    const res = await fetchCmsManyList('events', { page: 1 });
    return (res.items || []).map((ev) => ({
      value: ev._id,
      label: `${ev.eventName} (${String(ev.startDate || '').slice(0, 10)})`,
    }));
  },
  fields: [
    {
      key: 'parentEventId',
      label: 'Parent Event',
      type: 'select',
      required: true,
      dynamicParentOptions: true,
    },
    { key: 'subEventName', label: 'Sub-Event Name', required: true, maxLength: 150 },
    {
      key: 'subEventDate',
      label: 'Sub-Event Date (Within parent dates)',
      type: 'date',
      required: true,
    },
    { key: 'startTime', label: 'Start Time', maxLength: 40 },
    { key: 'endTime', label: 'End Time', maxLength: 40 },
    { key: 'venueArea', label: 'Arena / Venue Area', maxLength: 120 },
    { key: 'subEventDescription', label: 'Description', type: 'textarea', maxLength: 1000 },
    { key: 'participationInformation', label: 'Participation Notes', maxLength: 350 },
    { key: 'displayOrder', label: 'Display Order', type: 'number' },
  ],
};
