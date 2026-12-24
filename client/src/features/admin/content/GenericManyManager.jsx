import { useEffect, useState } from 'react';
import { fetchCmsManyList } from '../../../services/adminCmsService';
import { invalidateAllPublicDomains } from '../../../services/publicApiStore';
import CloudinaryImageInput from './CloudinaryImageInput';
import ManyListScreen from './ManyListScreen';

const toFormValue = (field, raw) => {
  if (field.type === 'date' && raw) {
    const parsed = new Date(raw);
    return Number.isNaN(parsed.getTime()) ? '' : parsed.toISOString().slice(0, 10);
  }
  if (field.type === 'tags') {
    return Array.isArray(raw) ? raw.join(', ') : String(raw || '');
  }
  if (field.type === 'lines') {
    return Array.isArray(raw) ? raw.join('\n') : String(raw || '');
  }
  if (field.type === 'checkbox') return Boolean(raw);
  return raw ?? field.defaultValue ?? '';
};

const toPayloadValue = (field, raw) => {
  if (field.type === 'number') return raw === '' ? 0 : Number(raw);
  if (field.type === 'checkbox') return Boolean(raw);
  if (field.type === 'tags') {
    return String(raw || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }
  if (field.type === 'lines') {
    return String(raw || '')
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
  }
  if (field.type === 'date') return raw ? new Date(`${raw}T00:00:00Z`).toISOString() : null;
  if (field.nullable && raw === '') return null;
  return raw;
};

/**
 * Schema-driven Many-type CRUD manager wired directly to /api/cms/many/:word.
 */
export default function GenericManyManager({ config, currentUser, cmsService, onNotify }) {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [parentId, setParentId] = useState('');
  const [parentOptions, setParentOptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [formValues, setFormValues] = useState({});
  const [saveError, setSaveError] = useState('');
  const [saving, setSaving] = useState(false);

  const reload = async (
    nextPage = page,
    nextQuery = query,
    nextStatus = status,
    nextParent = parentId,
  ) => {
    try {
      const data = await fetchCmsManyList(config.word, {
        page: nextPage,
        q: nextQuery,
        status: nextStatus,
        parentId: nextParent,
      });
      setItems(data.items || []);
      setTotal(data.total || 0);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      setError(err.message || 'Unable to load records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const loadParentPromise = config.loadParentOptions
      ? config.loadParentOptions().catch(() => [])
      : Promise.resolve([]);

    Promise.all([
      fetchCmsManyList(config.word, { page, q: query, status, parentId }),
      loadParentPromise,
    ])
      .then(([data, parents]) => {
        if (!active) return;
        setItems(data.items || []);
        setTotal(data.total || 0);
        setTotalPages(data.totalPages || 1);
        setParentOptions(parents || []);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load records.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [config, page, query, status, parentId]);

  const openEditor = (item = null) => {
    const initial = {};
    for (const field of config.fields) {
      initial[field.key] = toFormValue(field, item?.[field.key]);
      if (field.altKey) {
        initial[field.altKey] = item?.[field.altKey] || '';
      }
    }
    if (config.initExtraValues) {
      Object.assign(initial, config.initExtraValues(item));
    }
    setFormValues(initial);
    setSaveError('');
    setEditingItem(item || { _isNew: true });
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setSaveError('');
    setSaving(true);
    try {
      const payload = {};
      for (const field of config.fields) {
        payload[field.key] = toPayloadValue(field, formValues[field.key]);
        if (field.altKey) {
          payload[field.altKey] = String(formValues[field.altKey] || '').trim();
        }
      }
      if (config.transformExtraPayload) {
        Object.assign(payload, config.transformExtraPayload(formValues, editingItem));
      }

      if (editingItem?._isNew) {
        await cmsService.createCmsManyItem(config.word, payload);
        onNotify?.('success', `${config.singularLabel || 'Record'} created successfully.`);
      } else {
        await cmsService.updateCmsManyItem(config.word, editingItem._id, payload);
        onNotify?.('success', `${config.singularLabel || 'Record'} updated successfully.`);
      }
      invalidateAllPublicDomains();
      setEditingItem(null);
      await reload();
    } catch (err) {
      const msg = err.message || 'Could not save record.';
      setSaveError(msg);
      onNotify?.('error', msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      {config.parentFilterLabel && parentOptions.length > 0 && (
        <div className="flex items-center gap-2 text-sm">
          <span className="font-label text-xs">{config.parentFilterLabel}:</span>
          <select
            value={parentId}
            onChange={(e) => {
              setPage(1);
              setParentId(e.target.value);
            }}
            className="rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-3 py-1.5 text-sm"
          >
            <option value="">All</option>
            {parentOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      )}

      <ManyListScreen
        title={config.title}
        subtitle={config.subtitle}
        word={config.word}
        currentUser={currentUser}
        items={items}
        columns={config.columns}
        total={total}
        page={page}
        totalPages={totalPages}
        query={query}
        status={status}
        loading={loading}
        error={error}
        cascadeWarning={config.cascadeWarning}
        getItemLabel={config.getItemLabel}
        onChangeQuery={(val) => {
          setPage(1);
          setQuery(val);
        }}
        onChangeStatus={(val) => {
          setPage(1);
          setStatus(val);
        }}
        onChangePage={setPage}
        onCreateNew={() => openEditor(null)}
        onEditItem={(item) => openEditor(item)}
        onToggleVisibility={async (item) => {
          try {
            await cmsService.toggleCmsManyVisibility(config.word, item._id, !item.isHidden);
            invalidateAllPublicDomains();
            onNotify?.('success', !item.isHidden ? 'Record hidden.' : 'Record made visible.');
            await reload();
          } catch (err) {
            onNotify?.('error', err.message || 'Could not update visibility.');
          }
        }}
        onDeleteItem={async (item) => {
          try {
            await cmsService.deleteCmsManyItem(config.word, item._id);
            invalidateAllPublicDomains();
            onNotify?.('success', `${config.singularLabel || 'Record'} deleted successfully.`);
            await reload();
          } catch (err) {
            onNotify?.('error', err.message || 'Could not delete record.');
          }
        }}
      />

      {editingItem && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-lg font-bold">
                {editingItem._isNew
                  ? `Add ${config.singularLabel}`
                  : `Edit ${config.singularLabel}`}
              </h2>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="text-xs hover:underline"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              {config.fields.map((field) => {
                if (field.type === 'image') {
                  return (
                    <CloudinaryImageInput
                      key={field.key}
                      label={field.label}
                      preset={field.preset || 'card'}
                      folder={config.word}
                      required={field.required}
                      imageUrl={formValues[field.key] || ''}
                      altText={formValues[field.altKey] || ''}
                      onChangeImage={(val) =>
                        setFormValues((prev) => ({ ...prev, [field.key]: val }))
                      }
                      onChangeAlt={(val) =>
                        setFormValues((prev) => ({ ...prev, [field.altKey]: val }))
                      }
                    />
                  );
                }

                if (field.type === 'checkbox') {
                  return (
                    <label
                      key={field.key}
                      className="flex items-center gap-2 text-sm cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={Boolean(formValues[field.key])}
                        onChange={(e) =>
                          setFormValues((prev) => ({ ...prev, [field.key]: e.target.checked }))
                        }
                        className="h-4 w-4 accent-ocean-teal"
                      />
                      <span>{field.label}</span>
                    </label>
                  );
                }

                const options = field.dynamicParentOptions ? parentOptions : field.options;
                return (
                  <label key={field.key} className="flex flex-col gap-1 text-sm">
                    <span className="font-label font-medium">
                      {field.label} {field.required ? '*' : ''}
                    </span>
                    {field.type === 'textarea' || field.type === 'lines' ? (
                      <textarea
                        rows={field.rows || 3}
                        required={field.required}
                        maxLength={field.maxLength}
                        value={formValues[field.key] ?? ''}
                        onChange={(e) =>
                          setFormValues((prev) => ({ ...prev, [field.key]: e.target.value }))
                        }
                        placeholder={field.placeholder || ''}
                        className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/40 dark:bg-surface-dark px-3 py-2"
                      />
                    ) : field.type === 'select' ? (
                      <select
                        required={field.required}
                        value={formValues[field.key] ?? ''}
                        onChange={(e) =>
                          setFormValues((prev) => ({ ...prev, [field.key]: e.target.value }))
                        }
                        className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/40 dark:bg-surface-dark px-3 py-2"
                      >
                        <option value="">{field.emptyOption || 'Select...'}</option>
                        {(options || []).map((opt) => {
                          const value = typeof opt === 'string' ? opt : opt.value;
                          const label = typeof opt === 'string' ? opt : opt.label;
                          if (
                            !editingItem._isNew &&
                            field.dynamicParentOptions &&
                            value === editingItem._id
                          ) {
                            return null;
                          }
                          return (
                            <option key={value} value={value}>
                              {label}
                            </option>
                          );
                        })}
                      </select>
                    ) : (
                      <input
                        type={field.type || 'text'}
                        required={field.required}
                        maxLength={field.maxLength}
                        value={formValues[field.key] ?? ''}
                        onChange={(e) =>
                          setFormValues((prev) => ({ ...prev, [field.key]: e.target.value }))
                        }
                        placeholder={field.placeholder || ''}
                        className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/40 dark:bg-surface-dark px-3 py-2"
                      />
                    )}
                  </label>
                );
              })}

              {config.renderExtraFields && config.renderExtraFields({ formValues, setFormValues })}

              {saveError && (
                <p role="alert" className="text-sm text-heritage-red">
                  {saveError}
                </p>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2 rounded-lg border border-outline dark:border-outline-dark text-xs font-label"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 rounded-lg bg-ocean-teal text-white text-xs font-label font-semibold disabled:opacity-60"
                >
                  {saving ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
