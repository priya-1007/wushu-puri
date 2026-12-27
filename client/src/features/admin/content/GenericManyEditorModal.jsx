import CloudinaryImageInput from './CloudinaryImageInput';

/**
 * Modal editor rendered by GenericManyManager for creating and updating Many-type records.
 */
export default function GenericManyEditorModal({
  config,
  editingItem,
  formValues,
  setFormValues,
  parentOptions = [],
  categoryOptions = [],
  saveError = '',
  saving = false,
  onSave,
  onClose,
}) {
  if (!editingItem) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-lg font-bold">
            {editingItem._isNew ? `Add ${config.singularLabel}` : `Edit ${config.singularLabel}`}
          </h2>
          <button type="button" onClick={onClose} className="text-xs hover:underline">
            Close
          </button>
        </div>

        <form onSubmit={onSave} className="space-y-4">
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
                  onChangeImage={(val) => setFormValues((prev) => ({ ...prev, [field.key]: val }))}
                  onChangeAlt={(val) => setFormValues((prev) => ({ ...prev, [field.altKey]: val }))}
                />
              );
            }

            if (field.type === 'checkbox') {
              return (
                <label key={field.key} className="flex items-center gap-2 text-sm cursor-pointer">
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

            const options = field.dynamicParentOptions
              ? parentOptions
              : field.dynamicCategoryOptions
                ? categoryOptions
                : field.options;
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
              onClick={onClose}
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
  );
}
