import mongoose from 'mongoose';
import { ONE_WORDS } from '../config/permissionCatalog.js';
import {
  INBOX_REGISTRY,
  MANY_CMS_REGISTRY,
  runCascadeOnDelete,
  stripDisallowedCmsFields,
  validateDomainSpecificSave,
  validateLinkFieldsRecursive,
  validateOneSectionSave,
} from '../services/cmsDomainGuards.js';
import { hasPermission } from '../services/permissionService.js';

export const shouldCreatedRecordStartHidden = (adminUser, word, spec) =>
  Boolean(spec?.defaultHiddenOnCreate) || !hasPermission(adminUser, `${word}.hide`);

/**
 * Builds HTTP controllers for One sections, read-only visitor inboxes, and Many collections.
 */
export function createCmsController({ cmsRepo }) {
  return {
    async getOne(req, res) {
      const { word } = req.params;
      if (!ONE_WORDS.includes(word)) {
        return res.status(404).json({ error: 'Unknown content section.' });
      }
      if (!hasPermission(req.adminUser, `${word}.view`)) {
        return res.status(403).json({ error: 'You do not have permission to view this section.' });
      }
      const doc = await cmsRepo.findOneSection(word);
      return res.json({ sectionKey: word, content: doc?.content || {} });
    },

    async updateOne(req, res) {
      const { word } = req.params;
      if (!ONE_WORDS.includes(word)) {
        return res.status(404).json({ error: 'Unknown content section.' });
      }
      if (!hasPermission(req.adminUser, `${word}.edit`)) {
        return res.status(403).json({ error: 'You do not have permission to edit this section.' });
      }
      const payload = stripDisallowedCmsFields(req.body?.content || {});
      validateOneSectionSave(word, payload);
      validateLinkFieldsRecursive(payload);
      const doc = await cmsRepo.saveOneSection(word, payload);
      return res.json({ sectionKey: doc.sectionKey, content: doc.content });
    },

    async listInbox(req, res) {
      const { word } = req.params;
      const spec = INBOX_REGISTRY[word];
      if (!spec) return res.status(404).json({ error: 'Unknown inbox.' });
      if (!hasPermission(req.adminUser, `${word}.view`)) {
        return res.status(403).json({ error: 'You do not have permission to view submissions.' });
      }
      const page = Math.max(1, Number.parseInt(String(req.query.page || '1'), 10) || 1);
      const limit = 20;
      const q = String(req.query.q || '').trim();
      const { items, total } = await cmsRepo.listInbox(spec, { page, limit, q });
      return res.json({
        items,
        total,
        page,
        totalPages: Math.max(1, Math.ceil(total / limit)),
        ...(spec.categoryOptions ? { categoryOptions: [...spec.categoryOptions] } : {}),
      });
    },

    async deleteInboxItem(req, res) {
      const { word, id } = req.params;
      const spec = INBOX_REGISTRY[word];
      if (!spec) return res.status(404).json({ error: 'Unknown inbox.' });
      if (!hasPermission(req.adminUser, `${word}.delete`)) {
        return res.status(403).json({ error: 'You do not have permission to delete submissions.' });
      }
      const deleted = await cmsRepo.deleteInboxItem(spec, id);
      if (!deleted) return res.status(404).json({ error: 'Submission not found.' });
      return res.json({ ok: true });
    },

    async listMany(req, res) {
      const { word } = req.params;
      const spec = MANY_CMS_REGISTRY[word];
      if (!spec) return res.status(404).json({ error: 'Unknown content collection.' });
      if (!hasPermission(req.adminUser, `${word}.view`)) {
        return res.status(403).json({ error: 'You do not have permission to view these records.' });
      }
      const page = Math.max(1, Number.parseInt(String(req.query.page || '1'), 10) || 1);
      const limit = Math.min(
        100,
        Math.max(1, Number.parseInt(String(req.query.limit || '20'), 10) || 20),
      );
      const parentId = req.query.parentId ? String(req.query.parentId).trim() : '';
      if (spec.parentField && parentId && !mongoose.isValidObjectId(parentId)) {
        return res.status(400).json({ error: 'Invalid parentId filter.' });
      }
      const { items, total } = await cmsRepo.listMany(spec, {
        page,
        limit,
        status: req.query.status,
        parentId: parentId || undefined,
        q: String(req.query.q || '').trim(),
      });
      return res.json({
        items,
        total,
        page,
        totalPages: Math.max(1, Math.ceil(total / limit)),
        ...(spec.categoryOptions ? { categoryOptions: [...spec.categoryOptions] } : {}),
      });
    },

    async createMany(req, res) {
      const { word } = req.params;
      const spec = MANY_CMS_REGISTRY[word];
      if (!spec) return res.status(404).json({ error: 'Unknown content collection.' });
      if (!hasPermission(req.adminUser, `${word}.create`)) {
        return res
          .status(403)
          .json({ error: 'You do not have permission to create records here.' });
      }
      const payload = stripDisallowedCmsFields(req.body || {});
      await validateDomainSpecificSave({ word, payload });
      const created = await cmsRepo.createManyItem(spec, {
        ...payload,
        isHidden: shouldCreatedRecordStartHidden(req.adminUser, word, spec),
      });
      return res.status(201).json({ item: created });
    },

    async updateMany(req, res) {
      const { word, id } = req.params;
      const spec = MANY_CMS_REGISTRY[word];
      if (!spec) return res.status(404).json({ error: 'Unknown content collection.' });
      if (!hasPermission(req.adminUser, `${word}.edit`)) {
        return res.status(403).json({ error: 'You do not have permission to edit records here.' });
      }
      const payload = stripDisallowedCmsFields(req.body || {});
      await validateDomainSpecificSave({ word, recordId: id, payload });
      const updated = await cmsRepo.updateManyItem(spec, id, payload);
      if (!updated) return res.status(404).json({ error: 'Record not found.' });
      return res.json({ item: updated });
    },

    async setManyVisibility(req, res) {
      const { word, id } = req.params;
      const spec = MANY_CMS_REGISTRY[word];
      if (!spec) return res.status(404).json({ error: 'Unknown content collection.' });
      if (!hasPermission(req.adminUser, `${word}.hide`)) {
        return res.status(403).json({ error: 'You do not have permission to hide or show items.' });
      }
      const updated = await cmsRepo.setManyVisibility(spec, id, Boolean(req.body?.isHidden));
      if (!updated) return res.status(404).json({ error: 'Record not found.' });
      return res.json({ item: updated });
    },

    async deleteMany(req, res) {
      const { word, id } = req.params;
      const spec = MANY_CMS_REGISTRY[word];
      if (!spec) return res.status(404).json({ error: 'Unknown content collection.' });
      if (!hasPermission(req.adminUser, `${word}.delete`)) {
        return res
          .status(403)
          .json({ error: 'You do not have permission to delete records here.' });
      }
      const deleted = await cmsRepo.deleteManyItem(spec, id);
      if (!deleted) return res.status(404).json({ error: 'Record not found.' });
      await runCascadeOnDelete(word, deleted);
      return res.json({ ok: true });
    },
  };
}
