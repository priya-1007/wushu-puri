import mongoose from 'mongoose';

const homepageSectionSettingSchema = new mongoose.Schema(
  {
    sectionKey: { type: String, required: true, trim: true, maxlength: 50 },
    label: { type: String, required: true, trim: true, maxlength: 80 },
    isVisible: { type: Boolean, default: true },
    order: { type: Number, required: true, min: 0 },
    previewLimit: { type: Number, default: 3, min: 1, max: 12 },
  },
  { _id: false },
);

const pageHeaderConfigSchema = new mongoose.Schema(
  {
    pageKey: { type: String, required: true, trim: true, maxlength: 40 },
    headingPrimary: { type: String, trim: true, maxlength: 120, default: '' },
    headingAccent: { type: String, trim: true, maxlength: 120, default: '' },
    eyebrow: { type: String, trim: true, maxlength: 80, default: '' },
    subtitle: { type: String, trim: true, maxlength: 350, default: '' },
    heroImage: { type: String, trim: true, maxlength: 300, default: '' },
    heroImageAlt: { type: String, trim: true, maxlength: 180, default: '' },
    extra: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { _id: false },
);

const websiteSettingsSchema = new mongoose.Schema(
  {
    settingsKey: {
      type: String,
      required: true,
      unique: true,
      enum: ['default'],
      default: 'default',
    },
    themeColors: {
      oceanTeal: { type: String, default: '#0F6B7A', trim: true, maxlength: 20 },
      templeGold: { type: String, default: '#D99B26', trim: true, maxlength: 20 },
      heritageRed: { type: String, default: '#B3261E', trim: true, maxlength: 20 },
      sandIvory: { type: String, default: '#FAF6EE', trim: true, maxlength: 20 },
      charcoal: { type: String, default: '#1E293B', trim: true, maxlength: 20 },
    },
    typography: {
      headingFont: { type: String, default: 'Plus Jakarta Sans', trim: true, maxlength: 80 },
      bodyFont: { type: String, default: 'Inter', trim: true, maxlength: 80 },
    },
    faviconUrl: { type: String, trim: true, maxlength: 300, default: '' },
    layoutMode: {
      type: String,
      enum: ['standard', 'compact'],
      default: 'standard',
    },
    homepageSections: {
      type: [homepageSectionSettingSchema],
      default: [],
    },
    contactOptions: {
      showPhoneChannel: { type: Boolean, default: true },
      showEmailChannel: { type: Boolean, default: true },
      showSocialLinks: { type: Boolean, default: true },
      showMapEmbed: { type: Boolean, default: true },
    },
    formSettings: {
      contactFormEnabled: { type: Boolean, default: true },
      showPhoneFieldInContact: { type: Boolean, default: true },
      showPreferredContactMethod: { type: Boolean, default: true },
      faqFormEnabled: { type: Boolean, default: true },
      showNameFieldInFaq: { type: Boolean, default: true },
      showEmailFieldInFaq: { type: Boolean, default: true },
    },
    pageHeaders: {
      type: [pageHeaderConfigSchema],
      default: [],
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
  },
);

export const WebsiteSettingsModel =
  mongoose.models.WebsiteSettings || mongoose.model('WebsiteSettings', websiteSettingsSchema);
