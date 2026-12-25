import { SiteContentOneModel } from '../models/SiteContentOneModel.js';

const escapeRegex = (str) => String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * MongoDB repository for One-type CMS sections, read-only visitor inboxes, and Many collections.
 */
export const defaultCmsRepo = {
  findOneSection: (sectionKey) => SiteContentOneModel.findOne({ sectionKey }).lean(),
  saveOneSection: (sectionKey, content) =>
    SiteContentOneModel.findOneAndUpdate(
      { sectionKey },
      { $set: { sectionKey, content } },
      { upsert: true, returnDocument: 'after', runValidators: true },
    ).lean(),
  async listInbox(spec, { page, limit, q }) {
    const filter = q
      ? { $or: spec.searchFields.map((f) => ({ [f]: new RegExp(escapeRegex(q), 'i') })) }
      : {};
    const [items, total] = await Promise.all([
      spec.model
        .find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      spec.model.countDocuments(filter),
    ]);
    return { items, total };
  },
  deleteInboxItem: (spec, id) => spec.model.findByIdAndDelete(id).lean(),
  async listMany(spec, { page, limit, status, parentId, q }) {
    const filter = {};
    if (status === 'shown') filter.isHidden = false;
    else if (status === 'hidden') filter.isHidden = true;
    if (spec.parentField && parentId) {
      filter[spec.parentField] = String(parentId);
    }
    if (q) {
      filter.$or = spec.searchFields.map((f) => ({ [f]: new RegExp(escapeRegex(q), 'i') }));
    }
    const [items, total] = await Promise.all([
      spec.model
        .find(filter)
        .sort(spec.defaultSort)
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      spec.model.countDocuments(filter),
    ]);
    return { items, total };
  },
  createManyItem: (spec, doc) => spec.model.create(doc),
  updateManyItem: (spec, id, payload) =>
    spec.model
      .findByIdAndUpdate(id, { $set: payload }, { returnDocument: 'after', runValidators: true })
      .lean(),
  setManyVisibility: (spec, id, isHidden) =>
    spec.model.findByIdAndUpdate(id, { $set: { isHidden } }, { returnDocument: 'after' }).lean(),
  deleteManyItem: (spec, id) => spec.model.findByIdAndDelete(id).lean(),
};
