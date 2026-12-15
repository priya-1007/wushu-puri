import mongoose from 'mongoose';

export const baseSchemaOptions = Object.freeze({
  timestamps: true,
  toJSON: {
    transform(_doc, ret) {
      delete ret.__v;
      return ret;
    },
  },
});

export const mediaPhotoSubSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true, maxlength: 500 },
    alt: { type: String, required: true, trim: true, maxlength: 180 },
  },
  { _id: false },
);

export const sharedVisibilityAndSeedFields = () => ({
  seedKey: {
    type: String,
    trim: true,
    maxlength: 100,
    index: { unique: true, sparse: true },
  },
  isHidden: {
    type: Boolean,
    default: false,
    index: true,
  },
});
