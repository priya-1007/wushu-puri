import mongoose from 'mongoose';
import {
  baseSchemaOptions,
  mediaPhotoSubSchema,
  sharedVisibilityAndSeedFields,
} from './modelHelpers.js';

const liveUpdateSchema = new mongoose.Schema(
  {
    ...sharedVisibilityAndSeedFields(),
    title: {
      type: String,
      required: [true, 'Update text is required.'],
      trim: true,
      maxlength: 160,
    },
    category: { type: String, trim: true, maxlength: 50, default: 'General' },
    link: { type: String, trim: true, maxlength: 300, default: '' },
    displayOrder: { type: Number, default: 0, min: 0 },
  },
  baseSchemaOptions,
);

const newsArticleSchema = new mongoose.Schema(
  {
    ...sharedVisibilityAndSeedFields(),
    slug: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 120,
      index: { unique: true, sparse: true },
    },
    headline: {
      type: String,
      required: [true, 'Headline is required.'],
      trim: true,
      maxlength: 180,
    },
    summary: { type: String, required: [true, 'Summary is required.'], trim: true, maxlength: 400 },
    fullArticleContent: { type: [String], default: [] },
    highlights: { type: [String], default: [] },
    mainPhotograph: {
      type: String,
      required: [true, 'Main photograph is required.'],
      trim: true,
      maxlength: 500,
    },
    mainPhotoAlt: {
      type: String,
      required: [true, 'Main photograph alt text is required.'],
      trim: true,
      maxlength: 180,
    },
    additionalPhotographs: { type: [mediaPhotoSubSchema], default: [] },
    publicationDate: { type: Date, required: [true, 'Publication date is required.'], index: true },
    newsCategory: {
      type: String,
      required: [true, 'Category is required.'],
      trim: true,
      maxlength: 60,
    },
    filterGroup: { type: String, trim: true, maxlength: 60, default: 'Championship' },
    relevantLink: { type: String, trim: true, maxlength: 300, default: '' },
    authorSourceCredit: { type: String, trim: true, maxlength: 120, default: '' },
    featuredArticle: { type: Boolean, default: false },
  },
  baseSchemaOptions,
);

const announcementSchema = new mongoose.Schema(
  {
    ...sharedVisibilityAndSeedFields(),
    noticeTitle: {
      type: String,
      required: [true, 'Notice title is required.'],
      trim: true,
      maxlength: 160,
    },
    noticeSummary: {
      type: String,
      required: [true, 'Notice summary is required.'],
      trim: true,
      maxlength: 350,
    },
    noticeContent: { type: String, trim: true, maxlength: 4000, default: '' },
    noticeDate: { type: Date, required: [true, 'Notice date is required.'], index: true },
    noticeCategory: { type: String, trim: true, maxlength: 60, default: 'Circular' },
    attachmentPoster: { type: String, trim: true, maxlength: 500, default: '' },
    attachmentPosterAlt: { type: String, trim: true, maxlength: 180, default: '' },
    relatedDocumentLink: { type: String, trim: true, maxlength: 300, default: '' },
    expiryDisplayUntilDate: { type: Date, default: null },
    pinToTop: { type: Boolean, default: false },
  },
  baseSchemaOptions,
);

const eventSchema = new mongoose.Schema(
  {
    ...sharedVisibilityAndSeedFields(),
    slug: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 120,
      index: { unique: true, sparse: true },
    },
    eventName: {
      type: String,
      required: [true, 'Event name is required.'],
      trim: true,
      maxlength: 160,
    },
    shortSummary: {
      type: String,
      required: [true, 'Short summary is required.'],
      trim: true,
      maxlength: 350,
    },
    fullEventDescription: { type: String, trim: true, maxlength: 5000, default: '' },
    startDate: { type: Date, required: [true, 'Start date is required.'], index: true },
    endDate: {
      type: Date,
      default: null,
      validate: {
        validator(value) {
          return !value || !this.startDate || value >= this.startDate;
        },
        message: 'End date cannot be earlier than start date.',
      },
    },
    startTime: { type: String, trim: true, maxlength: 40, default: '' },
    endTime: { type: String, trim: true, maxlength: 40, default: '' },
    venueName: {
      type: String,
      required: [true, 'Venue name is required.'],
      trim: true,
      maxlength: 140,
    },
    venueAddress: { type: String, trim: true, maxlength: 250, default: '' },
    mapLink: { type: String, trim: true, maxlength: 400, default: '' },
    eventLevel: {
      type: String,
      required: [true, 'Event level is required.'],
      trim: true,
      maxlength: 60,
    },
    eventType: { type: String, trim: true, maxlength: 60, default: 'Championship' },
    registrationInformation: { type: String, trim: true, maxlength: 500, default: '' },
    registrationLink: { type: String, trim: true, maxlength: 300, default: '' },
    poster: { type: String, trim: true, maxlength: 500, default: '' },
    posterAlt: { type: String, trim: true, maxlength: 180, default: '' },
    relatedPhotographs: { type: [mediaPhotoSubSchema], default: [] },
    eventStatus: {
      type: String,
      enum: ['Upcoming', 'Ongoing', 'Completed', 'Cancelled'],
      default: 'Upcoming',
    },
    details: { type: [mongoose.Schema.Types.Mixed], default: [] },
  },
  baseSchemaOptions,
);

const subEventSchema = new mongoose.Schema(
  {
    ...sharedVisibilityAndSeedFields(),
    parentEventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: [true, 'Parent event is required.'],
      index: true,
    },
    subEventName: {
      type: String,
      required: [true, 'Sub-event name is required.'],
      trim: true,
      maxlength: 150,
    },
    subEventDescription: { type: String, trim: true, maxlength: 1000, default: '' },
    subEventDate: { type: Date, required: [true, 'Sub-event date is required.'], index: true },
    startTime: { type: String, trim: true, maxlength: 40, default: '' },
    endTime: { type: String, trim: true, maxlength: 40, default: '' },
    venueArea: { type: String, trim: true, maxlength: 120, default: '' },
    participationInformation: { type: String, trim: true, maxlength: 350, default: '' },
    displayOrder: { type: Number, default: 0, min: 0 },
  },
  baseSchemaOptions,
);

const achievementSchema = new mongoose.Schema(
  {
    ...sharedVisibilityAndSeedFields(),
    tournamentKey: { type: String, trim: true, maxlength: 80, default: '' },
    achievementTitle: {
      type: String,
      required: [true, 'Achievement title is required.'],
      trim: true,
      maxlength: 180,
    },
    athleteDisplayName: {
      type: String,
      required: [true, 'Athlete display name is required.'],
      trim: true,
      maxlength: 120,
    },
    competitionName: {
      type: String,
      required: [true, 'Competition name is required.'],
      trim: true,
      maxlength: 160,
    },
    achievementCategory: {
      type: String,
      required: [true, 'Level is required.'],
      trim: true,
      maxlength: 60,
    },
    ageCategory: {
      type: String,
      required: [true, 'Age category is required.'],
      trim: true,
      maxlength: 60,
    },
    medalType: {
      type: String,
      required: true,
      enum: ['Gold', 'Silver', 'Bronze', 'Participation'],
    },
    disciplineType: { type: String, required: true, enum: ['Taolu', 'Sanda', 'Other'] },
    disciplineEvent: {
      type: String,
      required: [true, 'Discipline/event is required.'],
      trim: true,
      maxlength: 100,
    },
    competitionDate: { type: Date, required: [true, 'Competition date is required.'], index: true },
    competitionLocation: { type: String, trim: true, maxlength: 140, default: '' },
    achievementPhotograph: {
      type: String,
      required: [true, 'Photograph is required.'],
      trim: true,
      maxlength: 500,
    },
    achievementPhotographAlt: {
      type: String,
      required: [true, 'Photograph alt text is required.'],
      trim: true,
      maxlength: 180,
    },
    supportingPhotographs: { type: [mediaPhotoSubSchema], default: [] },
    certificateResultLink: { type: String, trim: true, maxlength: 300, default: '' },
    shortAchievementSummary: {
      type: String,
      required: [true, 'Summary is required.'],
      trim: true,
      maxlength: 350,
    },
    detailedAchievementDescription: { type: String, trim: true, maxlength: 3000, default: '' },
    relatedEventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', default: null },
    isMinor: { type: Boolean, default: false },
    guardianConsentConfirmed: { type: Boolean, default: false },
  },
  baseSchemaOptions,
);

const recognitionSchema = new mongoose.Schema(
  {
    ...sharedVisibilityAndSeedFields(),
    recognitionAffiliationName: {
      type: String,
      required: [true, 'Recognition name is required.'],
      trim: true,
      maxlength: 160,
    },
    issuingOrganisation: {
      type: String,
      required: [true, 'Issuing organisation is required.'],
      trim: true,
      maxlength: 160,
    },
    recognitionType: { type: String, trim: true, maxlength: 80, default: 'Affiliation' },
    eyebrow: { type: String, trim: true, maxlength: 80, default: '' },
    modalTitle: { type: String, trim: true, maxlength: 160, default: '' },
    description: {
      type: String,
      required: [true, 'Description is required.'],
      trim: true,
      maxlength: 1200,
    },
    effectiveDate: { type: Date, default: null },
    expiryDate: { type: Date, default: null },
    evidenceCertificateImage: { type: String, trim: true, maxlength: 500, default: '' },
    evidenceCertificateAlt: { type: String, trim: true, maxlength: 180, default: '' },
    officialReferenceLink: { type: String, trim: true, maxlength: 300, default: '' },
    certificateItems: { type: [mongoose.Schema.Types.Mixed], default: [] },
    icon: { type: String, trim: true, maxlength: 40, default: 'verified' },
    iconColor: { type: String, trim: true, maxlength: 40, default: 'text-primary' },
    darkCard: { type: Boolean, default: false },
    displayOrder: { type: Number, default: 0, min: 0 },
  },
  baseSchemaOptions,
);

const spotlightSchema = new mongoose.Schema(
  {
    ...sharedVisibilityAndSeedFields(),
    spotlightDisplayName: {
      type: String,
      required: [true, 'Spotlight name is required.'],
      trim: true,
      maxlength: 120,
    },
    spotlightCategoryLevel: {
      type: String,
      required: [true, 'Category level is required.'],
      trim: true,
      maxlength: 80,
    },
    disciplineEvent: {
      type: String,
      required: [true, 'Discipline/event is required.'],
      trim: true,
      maxlength: 100,
    },
    profilePhotograph: {
      type: String,
      required: [true, 'Profile photograph is required.'],
      trim: true,
      maxlength: 500,
    },
    profilePhotographAlt: {
      type: String,
      required: [true, 'Profile photograph alt text is required.'],
      trim: true,
      maxlength: 180,
    },
    shortProfileSummary: {
      type: String,
      required: [true, 'Profile summary is required.'],
      trim: true,
      maxlength: 350,
    },
    achievementHighlightBadge: { type: String, trim: true, maxlength: 100, default: '' },
    dojoSquadLocality: { type: String, trim: true, maxlength: 120, default: '' },
    isMinor: { type: Boolean, default: false },
    guardianConsentConfirmed: { type: Boolean, default: false },
    darkCard: { type: Boolean, default: false },
    displayOrder: { type: Number, default: 0, min: 0 },
  },
  baseSchemaOptions,
);

const faqItemSchema = new mongoose.Schema(
  {
    ...sharedVisibilityAndSeedFields(),
    faqCategory: {
      type: String,
      required: [true, 'FAQ category is required.'],
      trim: true,
      maxlength: 60,
    },
    question: {
      type: String,
      required: [true, 'Question is required.'],
      trim: true,
      maxlength: 260,
    },
    answer: { type: String, required: [true, 'Answer is required.'], trim: true, maxlength: 1500 },
    displayOrder: { type: Number, default: 0, min: 0 },
  },
  baseSchemaOptions,
);

export const LiveUpdateModel =
  mongoose.models.LiveUpdate || mongoose.model('LiveUpdate', liveUpdateSchema);
export const NewsArticleModel =
  mongoose.models.NewsArticle || mongoose.model('NewsArticle', newsArticleSchema);
export const AnnouncementModel =
  mongoose.models.Announcement || mongoose.model('Announcement', announcementSchema);
export const EventModel = mongoose.models.Event || mongoose.model('Event', eventSchema);
export const SubEventModel = mongoose.models.SubEvent || mongoose.model('SubEvent', subEventSchema);
export const AchievementModel =
  mongoose.models.Achievement || mongoose.model('Achievement', achievementSchema);
export const RecognitionModel =
  mongoose.models.Recognition || mongoose.model('Recognition', recognitionSchema);
export const SpotlightModel =
  mongoose.models.Spotlight || mongoose.model('Spotlight', spotlightSchema);
export const FaqItemModel = mongoose.models.FaqItem || mongoose.model('FaqItem', faqItemSchema);
