import { useEffect, useState } from 'react';
import { fetchCmsOneSection, updateCmsOneSection } from '../../../services/adminCmsService';
import { invalidateAllPublicDomains } from '../../../services/publicApiStore';
import CloudinaryImageInput from './CloudinaryImageInput';
import OneScreenFormLayout from './OneScreenFormLayout';

const getNestedValue = (obj, path) =>
  path
    .split('.')
    .reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);

const setNestedValue = (obj, path, value) => {
  const parts = path.split('.');
  const copy = structuredClone(obj || {});
  let cursor = copy;
  for (let i = 0; i < parts.length - 1; i += 1) {
    const key = parts[i];
    if (!cursor[key] || typeof cursor[key] !== 'object') cursor[key] = {};
    cursor = cursor[key];
  }
  cursor[parts[parts.length - 1]] = value;
  return copy;
};

/**
 * Reusable One-screen form page supporting flat or dot-path fields, array options, and Cloudinary images.
 */
export default function OneScreenEditorPage({ config, currentUser, onNotify }) {
  const [content, setContent] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    let active = true;
    fetchCmsOneSection(config.word)
      .then((res) => {
        if (active) setContent(res.content || {});
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load content.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [config.word]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setStatusMessage('');
    setSaving(true);
    try {
      const nextPayload = config.beforeSave ? config.beforeSave(content) : content;
      const saved = await updateCmsOneSection(config.word, nextPayload);
      invalidateAllPublicDomains();
      setContent(saved.content || nextPayload);
      setStatusMessage('Saved changes to live database cleanly.');
      onNotify?.('success', `${config.title || 'Section'} updated successfully.`);
    } catch (err) {
      const msg = err.message || 'Could not save section.';
      setError(msg);
      onNotify?.('error', msg);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <p className="text-sm text-on-surface-variant dark:text-on-dark-muted">Loading section...</p>
    );
  }

  return (
    <OneScreenFormLayout
      title={config.title}
      subtitle={config.subtitle}
      word={config.word}
      currentUser={currentUser}
      saving={saving}
      error={error}
      statusMessage={statusMessage}
      onSubmit={handleSubmit}
    >
      {config.sharedNote && (
        <div className="rounded-lg bg-sand-ivory dark:bg-surface-dark border border-outline dark:border-outline-dark p-3 text-xs">
          {config.sharedNote}
        </div>
      )}

      <div className="rounded-xl bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark p-6 space-y-4">
        {config.fields.map((field) => {
          const val = getNestedValue(content, field.path);
          if (field.type === 'image') {
            return (
              <CloudinaryImageInput
                key={field.path}
                label={field.label}
                preset={field.preset || 'card'}
                folder={config.word}
                required={field.required}
                imageUrl={val || ''}
                altText={getNestedValue(content, field.altPath) || ''}
                onChangeImage={(nextVal) =>
                  setContent((prev) => setNestedValue(prev, field.path, nextVal))
                }
                onChangeAlt={(nextAlt) =>
                  setContent((prev) => setNestedValue(prev, field.altPath, nextAlt))
                }
              />
            );
          }

          if (field.type === 'tags') {
            return (
              <label key={field.path} className="flex flex-col gap-1 text-sm">
                <span className="font-label font-medium">{field.label}</span>
                <input
                  type="text"
                  value={Array.isArray(val) ? val.join(', ') : val || ''}
                  onChange={(e) =>
                    setContent((prev) =>
                      setNestedValue(
                        prev,
                        field.path,
                        e.target.value
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      ),
                    )
                  }
                  placeholder={field.placeholder || 'Comma-separated options'}
                  className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/40 dark:bg-surface-dark px-3 py-2"
                />
              </label>
            );
          }

          if (field.type === 'checkbox') {
            return (
              <label key={field.path} className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(val)}
                  onChange={(e) =>
                    setContent((prev) => setNestedValue(prev, field.path, e.target.checked))
                  }
                  className="h-4 w-4 accent-ocean-teal"
                />
                <span>{field.label}</span>
              </label>
            );
          }

          return (
            <label key={field.path} className="flex flex-col gap-1 text-sm">
              <span className="font-label font-medium">
                {field.label} {field.required ? '*' : ''}
              </span>
              {field.type === 'textarea' ? (
                <textarea
                  rows={3}
                  required={field.required}
                  maxLength={field.maxLength}
                  value={val || ''}
                  onChange={(e) =>
                    setContent((prev) => setNestedValue(prev, field.path, e.target.value))
                  }
                  className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/40 dark:bg-surface-dark px-3 py-2"
                />
              ) : (
                <input
                  type={field.type || 'text'}
                  required={field.required}
                  maxLength={field.maxLength}
                  value={val || ''}
                  onChange={(e) =>
                    setContent((prev) => setNestedValue(prev, field.path, e.target.value))
                  }
                  className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/40 dark:bg-surface-dark px-3 py-2"
                />
              )}
            </label>
          );
        })}

        {config.renderExtraSection && config.renderExtraSection({ content, setContent })}
      </div>
    </OneScreenFormLayout>
  );
}
