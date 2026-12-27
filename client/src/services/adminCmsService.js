import { adminApiFetch } from './adminAuthService.js';

export const fetchCmsOneSection = (word) => adminApiFetch(`/cms/one/${word}`);
export const updateCmsOneSection = (word, content) =>
  adminApiFetch(`/cms/one/${word}`, {
    method: 'PUT',
    body: JSON.stringify({ content }),
  });

export const fetchCmsManyList = (
  word,
  { page = 1, q = '', status = 'all', parentId = '' } = {},
) => {
  const params = new URLSearchParams({
    page: String(page),
    limit: '20',
    status,
  });
  if (q.trim()) params.set('q', q.trim());
  if (parentId) params.set('parentId', parentId);
  return adminApiFetch(`/cms/many/${word}?${params.toString()}`);
};

export const createCmsManyItem = (word, payload) =>
  adminApiFetch(`/cms/many/${word}`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });

export const updateCmsManyItem = (word, id, payload) =>
  adminApiFetch(`/cms/many/${word}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });

export const toggleCmsManyVisibility = (word, id, isHidden) =>
  adminApiFetch(`/cms/many/${word}/${id}/visibility`, {
    method: 'PATCH',
    body: JSON.stringify({ isHidden }),
  });

export const deleteCmsManyItem = (word, id) =>
  adminApiFetch(`/cms/many/${word}/${id}`, { method: 'DELETE' });

export const uploadAdminPhoto = (file, { preset = 'card', section = '', folder = 'cms' } = {}) => {
  const form = new FormData();
  form.append('file', file);
  form.append('preset', preset);
  form.append('section', section || folder);
  return adminApiFetch('/uploads/image', {
    method: 'POST',
    body: form,
  });
};

export const fetchVisitorInbox = (word, { page = 1, q = '' } = {}) => {
  const params = new URLSearchParams({ page: String(page), limit: '20' });
  if (q.trim()) params.set('q', q.trim());
  return adminApiFetch(`/cms/inboxes/${word}?${params.toString()}`);
};

export const deleteVisitorInboxItem = (word, id) =>
  adminApiFetch(`/cms/inboxes/${word}/${id}`, { method: 'DELETE' });

export const fetchPlatformSettings = () => adminApiFetch('/settings');
export const updatePlatformSettings = (payload) =>
  adminApiFetch('/settings', {
    method: 'PUT',
    body: JSON.stringify(payload),
  });

export const fetchAuditLogs = ({ page = 1, module = 'all', outcome = 'all', q = '' } = {}) => {
  const params = new URLSearchParams({ page: String(page), limit: '25' });
  if (module && module !== 'all') params.set('module', module);
  if (outcome && outcome !== 'all') params.set('outcome', outcome);
  if (q.trim()) params.set('q', q.trim());
  return adminApiFetch(`/audit-logs?${params.toString()}`);
};
