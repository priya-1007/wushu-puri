import mongoose from 'mongoose';

const adminUserSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, 'Email is required.'],
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: [150, 'Email must be 150 characters or fewer.'],
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email address.'],
    },
    displayName: {
      type: String,
      required: [true, 'Display name is required.'],
      trim: true,
      maxlength: [100, 'Display name must be 100 characters or fewer.'],
    },
    passwordHash: {
      type: String,
      required: [true, 'Password hash is required.'],
      select: false,
    },
    isPlatformAdmin: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    roleIds: {
      type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Role' }],
      default: [],
    },
    tokenVersion: {
      type: Number,
      default: 0,
      min: 0,
    },
    mustChangePassword: {
      type: Boolean,
      default: false,
    },
    lastLoginAt: {
      type: Date,
      default: null,
    },
    disabledAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.passwordHash;
        delete ret.__v;
        return ret;
      },
    },
  },
);

// Enforces at the database index layer that only one sole Platform Admin account can exist.
adminUserSchema.index(
  { isPlatformAdmin: 1 },
  { unique: true, partialFilterExpression: { isPlatformAdmin: true } },
);
adminUserSchema.index({ isActive: 1 });

export const AdminUserModel =
  mongoose.models.AdminUser || mongoose.model('AdminUser', adminUserSchema);
