import mongoose from 'mongoose';
import { AuditLogModel } from '../models/AuditLogModel.js';

const escapeRegex = (str) => String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * MongoDB repository for recording and querying Platform-Admin audit trail events.
 */
export const defaultAuditLogRepo = {
  async createEntry(entry) {
    if (mongoose.connection.readyState !== 1) return null;
    const doc = await AuditLogModel.create(entry);
    return doc.toObject ? doc.toObject() : doc;
  },

  async listEntries({ page = 1, limit = 25, module = '', outcome = '', q = '' } = {}) {
    if (mongoose.connection.readyState !== 1) {
      return { items: [], total: 0 };
    }
    const filter = {};
    if (module && module !== 'all') {
      filter.module = String(module).trim();
    }
    if (outcome && outcome !== 'all') {
      filter.outcome = String(outcome).trim();
    }
    if (q) {
      const rx = new RegExp(escapeRegex(q), 'i');
      filter.$or = [
        { actorEmail: rx },
        { actorName: rx },
        { action: rx },
        { targetType: rx },
        { targetId: rx },
        { summary: rx },
      ];
    }

    const [items, total] = await Promise.all([
      AuditLogModel.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      AuditLogModel.countDocuments(filter),
    ]);
    return { items, total };
  },
};
