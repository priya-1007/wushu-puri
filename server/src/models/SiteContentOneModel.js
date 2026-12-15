import mongoose from 'mongoose';
import { ONE_WORDS } from '../config/permissionCatalog.js';

const CALENDAR_ALLOWED_VIEWS = Object.freeze(['month', 'list']);

const validateOneContentRules = (sectionKey, content) => {
  if (!content || typeof content !== 'object' || Array.isArray(content)) {
    return 'Content payload must be an object.';
  }
  if (sectionKey === 'navbar_logo') {
    if (!String(content.imageUrl || '').trim()) {
      return 'Association logo imageUrl is required.';
    }
    if (!String(content.imageAlt || '').trim()) {
      return 'Association logo imageAlt is required.';
    }
  }
  if (sectionKey === 'event_calendar' && Array.isArray(content.enabledViews)) {
    const hasDisallowedView = content.enabledViews.some(
      (view) => !CALENDAR_ALLOWED_VIEWS.includes(view),
    );
    if (hasDisallowedView) {
      return 'Event Calendar supports only Month and List views.';
    }
  }
  return null;
};

const siteContentOneSchema = new mongoose.Schema(
  {
    sectionKey: {
      type: String,
      required: [true, 'Section key is required.'],
      unique: true,
      enum: {
        values: ONE_WORDS,
        message: 'Section key must match an approved One-type CMS word.',
      },
    },
    content: {
      type: mongoose.Schema.Types.Mixed,
      required: [true, 'Content payload is required.'],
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

siteContentOneSchema.pre('validate', function checkSectionContent() {
  const err = validateOneContentRules(this.sectionKey, this.content);
  if (err) {
    this.invalidate('content', err);
  }
});

export const SiteContentOneModel =
  mongoose.models.SiteContentOne || mongoose.model('SiteContentOne', siteContentOneSchema);
