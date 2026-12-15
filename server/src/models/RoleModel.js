import mongoose from 'mongoose';
import { isValidPermissionCode, normalizePermissionsList } from '../config/permissionCatalog.js';

const roleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Role name is required.'],
      trim: true,
      minlength: [2, 'Role name must be at least 2 characters.'],
      maxlength: [60, 'Role name must be 60 characters or fewer.'],
      set(value) {
        const trimmed = typeof value === 'string' ? value.trim() : value;
        if (typeof trimmed === 'string') {
          this.nameLower = trimmed.toLowerCase();
        }
        return trimmed;
      },
    },
    nameLower: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      select: false,
      default() {
        return typeof this.name === 'string' ? this.name.trim().toLowerCase() : undefined;
      },
    },
    description: {
      type: String,
      trim: true,
      default: '',
      maxlength: [300, 'Role description must be 300 characters or fewer.'],
    },
    permissions: {
      type: [String],
      default: [],
      set: normalizePermissionsList,
      validate: {
        validator(codes) {
          return Array.isArray(codes) && codes.every((code) => isValidPermissionCode(code));
        },
        message: 'Role contains an invalid or unapproved permission code.',
      },
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.nameLower;
        delete ret.__v;
        return ret;
      },
    },
  },
);

roleSchema.pre('validate', function syncNormalizedRoleFields() {
  if (typeof this.name === 'string') {
    this.nameLower = this.name.trim().toLowerCase();
  }
  this.permissions = normalizePermissionsList(this.permissions);
});

export const RoleModel = mongoose.models.Role || mongoose.model('Role', roleSchema);
