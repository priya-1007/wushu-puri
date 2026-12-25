import mongoose from 'mongoose';
import {
  baseSchemaOptions,
  mediaPhotoSubSchema,
  sharedVisibilityAndSeedFields,
} from './modelHelpers.js';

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

export const AchievementModel =
  mongoose.models.Achievement || mongoose.model('Achievement', achievementSchema);
export const RecognitionModel =
  mongoose.models.Recognition || mongoose.model('Recognition', recognitionSchema);
export const SpotlightModel =
  mongoose.models.Spotlight || mongoose.model('Spotlight', spotlightSchema);
export const FaqItemModel = mongoose.models.FaqItem || mongoose.model('FaqItem', faqItemSchema);
