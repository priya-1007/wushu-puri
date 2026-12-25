import { Router } from 'express';
import { ONE_WORDS } from '../config/permissionCatalog.js';
import { SiteContentOneModel } from '../models/SiteContentOneModel.js';
import {
  CmsValidationError,
  INBOX_REGISTRY,
  MANY_CMS_REGISTRY,
  runCascadeOnDelete,
  stripDisallowedCmsFields,
  validateDomainSpecificSave,
  validateLinkFieldsRecursive,
  validateOneSectionSave,
} from '../services/cmsDomainGuards.js';
import { hasPermission } from '../services/permissionService.js';

const escapeRegex = (str) => String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const handleCmsError = (err, res, next) => {
  if (err instanceof CmsValidationError || err?.name === 'ValidationError') {
    return res.status(err.statusCode || 400).json({ error: err.message });
  }
  if (err?.name === 'CastError') {
    return res.status(404).json({ error: 'Record not found.' });
  }
  return next(err);
};

export const shouldCreatedRecordStartHidden = (adminUser, word, spec) =>
  Boolean(spec?.defaultHiddenOnCreate) || !hasPermission(adminUser, `${word}.hide`);

export function createCmsRouter({ requireAuthSession }) {
  const router = Router();
  router.use(requireAuthSession);

  // --- ONE SCREENS ---
  router.get('/one/:word', async (req, res, next) => {
    try {
      const { word } = req.params;
      if (!ONE_WORDS.includes(word)) {
        return res.status(404).json({ error: 'Unknown content section.' });
      }
      if (!hasPermission(req.adminUser, `${word}.view`)) {
        return res.status(403).json({ error: 'You do not have permission to view this section.' });
      }
      const doc = await SiteContentOneModel.findOne({ sectionKey: word }).lean();
      return res.json({ sectionKey: word, content: doc?.content || {} });
    } catch (err) {
      return next(err);
    }
  });

  router.put('/one/:word', async (req, res, next) => {
    try {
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
      const doc = await SiteContentOneModel.findOneAndUpdate(
        { sectionKey: word },
        { $set: { sectionKey: word, content: payload } },
        { upsert: true, returnDocument: 'after', runValidators: true },
      ).lean();
      return res.json({ sectionKey: doc.sectionKey, content: doc.content });
    } catch (err) {
      return handleCmsError(err, res, next);
    }
  });

  // --- READ-ONLY VISITOR INBOXES (View & Delete Only) ---
  router.get('/inboxes/:word', async (req, res, next) => {
    try {
      const { word } = req.params;
      const spec = INBOX_REGISTRY[word];
      if (!spec) return res.status(404).json({ error: 'Unknown inbox.' });
      if (!hasPermission(req.adminUser, `${word}.view`)) {
        return res.status(403).json({ error: 'You do not have permission to view submissions.' });
      }

      const page = Math.max(1, Number.parseInt(String(req.query.page || '1'), 10) || 1);
      const limit = 20;
      const q = String(req.query.q || '').trim();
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
      return res.json({ items, total, page, totalPages: Math.max(1, Math.ceil(total / limit)) });
    } catch (err) {
      return next(err);
    }
  });

  router.delete('/inboxes/:word/:id', async (req, res, next) => {
    try {
      const { word, id } = req.params;
      const spec = INBOX_REGISTRY[word];
      if (!spec) return res.status(404).json({ error: 'Unknown inbox.' });
      if (!hasPermission(req.adminUser, `${word}.delete`)) {
        return res.status(403).json({ error: 'You do not have permission to delete submissions.' });
      }
      const deleted = await spec.model.findByIdAndDelete(id).lean();
      if (!deleted) return res.status(404).json({ error: 'Submission not found.' });
      return res.json({ ok: true });
    } catch (err) {
      return handleCmsError(err, res, next);
    }
  });

  // --- MANY SCREENS ---
  router.get('/many/:word', async (req, res, next) => {
    try {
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
      const filter = {};
      if (req.query.status === 'shown') filter.isHidden = false;
      else if (req.query.status === 'hidden') filter.isHidden = true;

      if (spec.parentField && req.query.parentId) {
        filter[spec.parentField] = String(req.query.parentId);
      }
      const q = String(req.query.q || '').trim();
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
      return res.json({ items, total, page, totalPages: Math.max(1, Math.ceil(total / limit)) });
    } catch (err) {
      return next(err);
    }
  });

  router.post('/many/:word', async (req, res, next) => {
    try {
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
      const created = await spec.model.create({
        ...payload,
        isHidden: shouldCreatedRecordStartHidden(req.adminUser, word, spec),
      });
      return res.status(201).json({ item: created });
    } catch (err) {
      return handleCmsError(err, res, next);
    }
  });

  router.put('/many/:word/:id', async (req, res, next) => {
    try {
      const { word, id } = req.params;
      const spec = MANY_CMS_REGISTRY[word];
      if (!spec) return res.status(404).json({ error: 'Unknown content collection.' });
      if (!hasPermission(req.adminUser, `${word}.edit`)) {
        return res.status(403).json({ error: 'You do not have permission to edit records here.' });
      }

      const payload = stripDisallowedCmsFields(req.body || {});
      await validateDomainSpecificSave({ word, recordId: id, payload });
      const updated = await spec.model
        .findByIdAndUpdate(id, { $set: payload }, { returnDocument: 'after', runValidators: true })
        .lean();
      if (!updated) return res.status(404).json({ error: 'Record not found.' });
      return res.json({ item: updated });
    } catch (err) {
      return handleCmsError(err, res, next);
    }
  });

  router.patch('/many/:word/:id/visibility', async (req, res, next) => {
    try {
      const { word, id } = req.params;
      const spec = MANY_CMS_REGISTRY[word];
      if (!spec) return res.status(404).json({ error: 'Unknown content collection.' });
      if (!hasPermission(req.adminUser, `${word}.hide`)) {
        return res.status(403).json({ error: 'You do not have permission to hide or show items.' });
      }
      const nextHidden = Boolean(req.body?.isHidden);
      const updated = await spec.model
        .findByIdAndUpdate(id, { $set: { isHidden: nextHidden } }, { returnDocument: 'after' })
        .lean();
      if (!updated) return res.status(404).json({ error: 'Record not found.' });
      return res.json({ item: updated });
    } catch (err) {
      return handleCmsError(err, res, next);
    }
  });

  router.delete('/many/:word/:id', async (req, res, next) => {
    try {
      const { word, id } = req.params;
      const spec = MANY_CMS_REGISTRY[word];
      if (!spec) return res.status(404).json({ error: 'Unknown content collection.' });
      if (!hasPermission(req.adminUser, `${word}.delete`)) {
        return res
          .status(403)
          .json({ error: 'You do not have permission to delete records here.' });
      }
      const deleted = await spec.model.findByIdAndDelete(id).lean();
      if (!deleted) return res.status(404).json({ error: 'Record not found.' });
      await runCascadeOnDelete(word, deleted);
      return res.json({ ok: true });
    } catch (err) {
      return handleCmsError(err, res, next);
    }
  });

  return router;
}
