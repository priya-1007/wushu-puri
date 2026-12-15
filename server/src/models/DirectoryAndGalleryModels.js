import mongoose from 'mongoose';
import { baseSchemaOptions, sharedVisibilityAndSeedFields } from './modelHelpers.js';

const GALLERY_CATEGORIES = Object.freeze([
  'Championships',
  'Training Camps',
  'Grading & Seminars',
  'Community & Demonstrations',
]);

const testimonialSchema = new mongoose.Schema(
  {
    ...sharedVisibilityAndSeedFields(),
    personDisplayName: {
      type: String,
      required: [true, 'Name is required.'],
      trim: true,
      maxlength: 100,
    },
    roleLabel: {
      type: String,
      required: [true, 'Role label is required.'],
      trim: true,
      maxlength: 100,
    },
    contextLine: { type: String, trim: true, maxlength: 140, default: '' },
    tag: { type: String, trim: true, maxlength: 40, default: '' },
    tagVariant: { type: String, trim: true, maxlength: 40, default: '' },
    testimonialText: {
      type: String,
      required: [true, 'Testimonial text is required.'],
      trim: true,
      maxlength: 600,
    },
    profilePhotograph: { type: String, trim: true, maxlength: 500, default: '' },
    profilePhotographAlt: { type: String, trim: true, maxlength: 180, default: '' },
    darkCard: { type: Boolean, default: false },
    displayOrder: { type: Number, default: 0, min: 0 },
  },
  baseSchemaOptions,
);

const partnerSchema = new mongoose.Schema(
  {
    ...sharedVisibilityAndSeedFields(),
    partnerName: {
      type: String,
      required: [true, 'Partner name is required.'],
      trim: true,
      maxlength: 140,
    },
    partnerType: { type: String, trim: true, maxlength: 80, default: 'Sponsor' },
    logoImage: {
      type: String,
      required: [true, 'Partner logo image is required.'],
      trim: true,
      maxlength: 500,
    },
    logoAlt: {
      type: String,
      required: [true, 'Partner logo alt text is required.'],
      trim: true,
      maxlength: 180,
    },
    websiteUrl: { type: String, trim: true, maxlength: 300, default: '' },
    shortNote: { type: String, trim: true, maxlength: 220, default: '' },
    displayOrder: { type: Number, default: 0, min: 0 },
  },
  baseSchemaOptions,
);

const associationMemberSchema = new mongoose.Schema(
  {
    ...sharedVisibilityAndSeedFields(),
    memberDisplayName: {
      type: String,
      required: [true, 'Member name is required.'],
      trim: true,
      maxlength: 120,
    },
    designation: {
      type: String,
      required: [true, 'Designation is required.'],
      trim: true,
      maxlength: 120,
    },
    subtitle: { type: String, trim: true, maxlength: 140, default: '' },
    shortProfile: { type: String, trim: true, maxlength: 600, default: '' },
    memberPhotograph: {
      type: String,
      required: [true, 'Member photograph is required.'],
      trim: true,
      maxlength: 500,
    },
    memberPhotographAlt: {
      type: String,
      required: [true, 'Member photograph alt text is required.'],
      trim: true,
      maxlength: 180,
    },
    zone: { type: String, trim: true, maxlength: 80, default: '' },
    tenure: { type: String, trim: true, maxlength: 60, default: '' },
    credentials: { type: [String], default: [] },
    contact: { type: String, trim: true, maxlength: 150, default: '' },
    showContactPublicly: { type: Boolean, default: false },
    reportsTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AssociationMember',
      default: null,
      index: true,
    },
    externalReportingNote: { type: String, trim: true, maxlength: 200, default: '' },
    displayOrder: { type: Number, default: 0, min: 0 },
  },
  baseSchemaOptions,
);

const dojoCoachSubSchema = new mongoose.Schema(
  {
    coachName: { type: String, required: true, trim: true, maxlength: 120 },
    coachRole: { type: String, trim: true, maxlength: 100, default: 'Coach' },
    disciplinesCoached: { type: [String], default: [] },
    coachingQualification: { type: String, trim: true, maxlength: 180, default: '' },
    coachingExperienceYears: { type: Number, min: 0, max: 70, default: 0 },
    shortProfile: { type: String, trim: true, maxlength: 500, default: '' },
    coachPhotograph: { type: String, trim: true, maxlength: 500, default: '' },
    coachPhotographAlt: { type: String, trim: true, maxlength: 180, default: '' },
    contactPhone: { type: String, trim: true, maxlength: 25, default: '' },
    contactEmail: { type: String, trim: true, maxlength: 150, default: '' },
    showContactPhonePublicly: { type: Boolean, default: false },
    showContactEmailPublicly: { type: Boolean, default: false },
  },
  { _id: false },
);

const dojoSchema = new mongoose.Schema(
  {
    ...sharedVisibilityAndSeedFields(),
    slug: {
      type: String,
      required: [true, 'Dojo slug is required.'],
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 100,
    },
    centreName: {
      type: String,
      required: [true, 'Dojo centre name is required.'],
      trim: true,
      maxlength: 150,
    },
    shortOverview: {
      type: String,
      required: [true, 'Short overview is required.'],
      trim: true,
      maxlength: 350,
    },
    detailedOverview: { type: String, trim: true, maxlength: 3000, default: '' },
    address: { type: String, required: [true, 'Address is required.'], trim: true, maxlength: 200 },
    fullAddress: { type: String, trim: true, maxlength: 350, default: '' },
    locationLocality: {
      type: String,
      required: [true, 'Locality is required.'],
      trim: true,
      maxlength: 100,
    },
    searchKeywords: { type: [String], default: [] },
    cardPhotograph: {
      type: String,
      required: [true, 'Dojo photograph is required.'],
      trim: true,
      maxlength: 500,
    },
    cardAlt: {
      type: String,
      required: [true, 'Dojo photograph alt text is required.'],
      trim: true,
      maxlength: 180,
    },
    contactPhone: { type: String, trim: true, maxlength: 25, default: '' },
    contactEmail: { type: String, trim: true, maxlength: 150, default: '' },
    mapLocationLink: { type: String, trim: true, maxlength: 400, default: '' },
    disciplinesOffered: { type: [String], default: [] },
    disciplinesBadge: { type: String, trim: true, maxlength: 80, default: '' },
    focusBadge: { type: String, trim: true, maxlength: 80, default: '' },
    trainingDays: { type: String, trim: true, maxlength: 120, default: '' },
    trainingTimings: { type: String, trim: true, maxlength: 120, default: '' },
    batches: { type: [mongoose.Schema.Types.Mixed], default: [] },
    facilities: { type: [String], default: [] },
    coaches: { type: [dojoCoachSubSchema], default: [] },
    mapMarkerLabel: { type: String, trim: true, maxlength: 80, default: '' },
    mapRegionTag: { type: String, trim: true, maxlength: 60, default: '' },
    mapCoords: { type: { x: Number, y: Number }, default: null },
    displayOrder: { type: Number, default: 0, min: 0 },
  },
  baseSchemaOptions,
);

const dojoGalleryItemSchema = new mongoose.Schema(
  {
    ...sharedVisibilityAndSeedFields(),
    dojoId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Dojo',
      required: [true, 'Dojo reference is required.'],
      index: true,
    },
    galleryItemTitle: {
      type: String,
      required: [true, 'Photo title is required.'],
      trim: true,
      maxlength: 140,
    },
    mediaThumbnail: {
      type: String,
      required: [true, 'Photo image is required.'],
      trim: true,
      maxlength: 500,
    },
    mediaAlt: {
      type: String,
      required: [true, 'Photo alt text is required.'],
      trim: true,
      maxlength: 180,
    },
    displayOrder: { type: Number, default: 0, min: 0 },
  },
  baseSchemaOptions,
);

const dojoTestimonialSchema = new mongoose.Schema(
  {
    ...sharedVisibilityAndSeedFields(),
    dojoId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Dojo',
      required: [true, 'Dojo reference is required.'],
      index: true,
    },
    personDisplayName: {
      type: String,
      required: [true, 'Name is required.'],
      trim: true,
      maxlength: 100,
    },
    role: { type: String, required: [true, 'Role is required.'], trim: true, maxlength: 80 },
    contextLine: { type: String, trim: true, maxlength: 120, default: '' },
    testimonialText: {
      type: String,
      required: [true, 'Testimonial text is required.'],
      trim: true,
      maxlength: 500,
    },
    displayOrder: { type: Number, default: 0, min: 0 },
  },
  baseSchemaOptions,
);

const galleryAlbumSchema = new mongoose.Schema(
  {
    ...sharedVisibilityAndSeedFields(),
    slug: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 120,
      index: { unique: true, sparse: true },
    },
    albumTitle: {
      type: String,
      required: [true, 'Album title is required.'],
      trim: true,
      maxlength: 150,
    },
    albumDescription: { type: String, trim: true, maxlength: 400, default: '' },
    albumCategory: {
      type: String,
      required: [true, 'Album category is required.'],
      enum: GALLERY_CATEGORIES,
    },
    coverImage: {
      type: String,
      required: [true, 'Album cover photo is required.'],
      trim: true,
      maxlength: 500,
    },
    coverAlt: {
      type: String,
      required: [true, 'Album cover alt text is required.'],
      trim: true,
      maxlength: 180,
    },
    albumDate: { type: Date, required: [true, 'Album date is required.'], index: true },
    relatedEventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', default: null },
    displayOrder: { type: Number, default: 0, min: 0 },
  },
  baseSchemaOptions,
);

const galleryPhotoSchema = new mongoose.Schema(
  {
    ...sharedVisibilityAndSeedFields(),
    parentAlbumId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'GalleryAlbum',
      required: [true, 'Parent album is required.'],
      index: true,
    },
    mediaTitle: {
      type: String,
      required: [true, 'Photo title is required.'],
      trim: true,
      maxlength: 140,
    },
    photographFile: {
      type: String,
      required: [true, 'Photograph URL/path is required.'],
      trim: true,
      maxlength: 500,
    },
    caption: { type: String, trim: true, maxlength: 300, default: '' },
    alternativeText: {
      type: String,
      required: [true, 'Alternative text is required.'],
      trim: true,
      maxlength: 180,
    },
    mediaCredit: { type: String, trim: true, maxlength: 120, default: '' },
    displayOrder: { type: Number, default: 0, min: 0 },
  },
  baseSchemaOptions,
);

export const TestimonialModel =
  mongoose.models.Testimonial || mongoose.model('Testimonial', testimonialSchema);
export const PartnerModel = mongoose.models.Partner || mongoose.model('Partner', partnerSchema);
export const AssociationMemberModel =
  mongoose.models.AssociationMember || mongoose.model('AssociationMember', associationMemberSchema);
export const DojoModel = mongoose.models.Dojo || mongoose.model('Dojo', dojoSchema);
export const DojoGalleryItemModel =
  mongoose.models.DojoGalleryItem || mongoose.model('DojoGalleryItem', dojoGalleryItemSchema);
export const DojoTestimonialModel =
  mongoose.models.DojoTestimonial || mongoose.model('DojoTestimonial', dojoTestimonialSchema);
export const GalleryAlbumModel =
  mongoose.models.GalleryAlbum || mongoose.model('GalleryAlbum', galleryAlbumSchema);
export const GalleryPhotoModel =
  mongoose.models.GalleryPhoto || mongoose.model('GalleryPhoto', galleryPhotoSchema);
