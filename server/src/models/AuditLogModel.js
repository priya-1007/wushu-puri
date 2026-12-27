import mongoose from 'mongoose';

const auditLogSchema = new mongoose.Schema(
  {
    actorUserId: { type: String, trim: true, default: '', maxlength: 80 },
    actorEmail: {
      type: String,
      trim: true,
      lowercase: true,
      default: '',
      maxlength: 160,
      index: true,
    },
    actorName: { type: String, trim: true, default: '', maxlength: 120 },
    actorIsPlatformAdmin: { type: Boolean, default: false },
    module: {
      type: String,
      required: true,
      enum: ['auth', 'users', 'roles', 'cms', 'inboxes', 'settings', 'uploads'],
      index: true,
    },
    action: { type: String, required: true, trim: true, maxlength: 80, index: true },
    targetType: { type: String, trim: true, default: '', maxlength: 80 },
    targetId: { type: String, trim: true, default: '', maxlength: 120 },
    summary: { type: String, required: true, trim: true, maxlength: 300 },
    method: { type: String, required: true, trim: true, maxlength: 10 },
    path: { type: String, required: true, trim: true, maxlength: 200 },
    statusCode: { type: Number, required: true, min: 100, max: 599 },
    outcome: {
      type: String,
      required: true,
      enum: ['Success', 'Denied', 'Failed'],
      index: true,
    },
    ipAddress: { type: String, trim: true, default: '', maxlength: 80 },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  },
);

auditLogSchema.index({ createdAt: -1 });

export const AuditLogModel = mongoose.models.AuditLog || mongoose.model('AuditLog', auditLogSchema);
