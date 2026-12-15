/**
 * Inline editors for Dojo training batches and embedded Dojo coaches (privacy toggles included).
 */
export default function DojoStructuredEditor({ formValues, setFormValues }) {
  const batches = Array.isArray(formValues.batches) ? formValues.batches : [];
  const coaches = Array.isArray(formValues.coaches) ? formValues.coaches : [];

  const updateBatch = (index, key, value) => {
    const next = batches.map((b, idx) => (idx === index ? { ...b, [key]: value } : b));
    setFormValues((prev) => ({ ...prev, batches: next }));
  };

  const addBatch = () => {
    setFormValues((prev) => ({
      ...prev,
      batches: [...batches, { name: '', timing: '', ageGroup: '', level: 'Beginner' }],
    }));
  };

  const removeBatch = (index) => {
    setFormValues((prev) => ({ ...prev, batches: batches.filter((_, idx) => idx !== index) }));
  };

  const updateCoach = (index, key, value) => {
    const next = coaches.map((c, idx) => (idx === index ? { ...c, [key]: value } : c));
    setFormValues((prev) => ({ ...prev, coaches: next }));
  };

  const addCoach = () => {
    setFormValues((prev) => ({
      ...prev,
      coaches: [
        ...coaches,
        {
          coachName: '',
          coachRole: 'Coach',
          coachingQualification: '',
          coachingExperienceYears: 0,
          contactPhone: '',
          contactEmail: '',
          showContactPhonePublicly: false,
          showContactEmailPublicly: false,
        },
      ],
    }));
  };

  const removeCoach = (index) => {
    setFormValues((prev) => ({ ...prev, coaches: coaches.filter((_, idx) => idx !== index) }));
  };

  return (
    <div className="space-y-4 pt-2 border-t border-outline dark:border-outline-dark">
      <div className="grid grid-cols-2 gap-3">
        <label className="flex flex-col gap-1 text-xs">
          <span className="font-label">Map Pin X (%)</span>
          <input
            type="number"
            value={formValues.mapX ?? ''}
            onChange={(e) => setFormValues((prev) => ({ ...prev, mapX: e.target.value }))}
            className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/40 dark:bg-surface-dark px-3 py-1.5"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs">
          <span className="font-label">Map Pin Y (%)</span>
          <input
            type="number"
            value={formValues.mapY ?? ''}
            onChange={(e) => setFormValues((prev) => ({ ...prev, mapY: e.target.value }))}
            className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/40 dark:bg-surface-dark px-3 py-1.5"
          />
        </label>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-label text-sm font-medium">
            Training Batches ({batches.length})
          </span>
          <button
            type="button"
            onClick={addBatch}
            className="text-xs text-ocean-teal dark:text-temple-gold hover:underline"
          >
            + Add Batch
          </button>
        </div>
        {batches.map((batch, idx) => (
          <div
            key={idx}
            className="grid grid-cols-2 md:grid-cols-4 gap-2 p-2.5 rounded-lg border border-outline dark:border-outline-dark"
          >
            <input
              type="text"
              placeholder="Batch name"
              value={batch.name || ''}
              onChange={(e) => updateBatch(idx, 'name', e.target.value)}
              className="rounded border border-outline dark:border-outline-dark px-2 py-1 text-xs bg-transparent"
            />
            <input
              type="text"
              placeholder="Timing"
              value={batch.timing || ''}
              onChange={(e) => updateBatch(idx, 'timing', e.target.value)}
              className="rounded border border-outline dark:border-outline-dark px-2 py-1 text-xs bg-transparent"
            />
            <input
              type="text"
              placeholder="Age group"
              value={batch.ageGroup || ''}
              onChange={(e) => updateBatch(idx, 'ageGroup', e.target.value)}
              className="rounded border border-outline dark:border-outline-dark px-2 py-1 text-xs bg-transparent"
            />
            <button
              type="button"
              onClick={() => removeBatch(idx)}
              className="text-xs text-heritage-red hover:underline text-right"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-label text-sm font-medium">Dojo Coaches ({coaches.length})</span>
          <button
            type="button"
            onClick={addCoach}
            className="text-xs text-ocean-teal dark:text-temple-gold hover:underline"
          >
            + Add Coach
          </button>
        </div>
        {coaches.map((coach, idx) => (
          <div
            key={idx}
            className="space-y-2 p-3 rounded-lg border border-outline dark:border-outline-dark"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              <input
                type="text"
                placeholder="Coach name *"
                value={coach.coachName || ''}
                onChange={(e) => updateCoach(idx, 'coachName', e.target.value)}
                className="rounded border border-outline dark:border-outline-dark px-2 py-1 text-xs bg-transparent"
              />
              <input
                type="text"
                placeholder="Role (e.g. Head Coach)"
                value={coach.coachRole || ''}
                onChange={(e) => updateCoach(idx, 'coachRole', e.target.value)}
                className="rounded border border-outline dark:border-outline-dark px-2 py-1 text-xs bg-transparent"
              />
              <input
                type="text"
                placeholder="Qualification"
                value={coach.coachingQualification || ''}
                onChange={(e) => updateCoach(idx, 'coachingQualification', e.target.value)}
                className="rounded border border-outline dark:border-outline-dark px-2 py-1 text-xs bg-transparent"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={Boolean(coach.showContactPhonePublicly)}
                  onChange={(e) => updateCoach(idx, 'showContactPhonePublicly', e.target.checked)}
                />
                <span>Show phone publicly</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={Boolean(coach.showContactEmailPublicly)}
                  onChange={(e) => updateCoach(idx, 'showContactEmailPublicly', e.target.checked)}
                />
                <span>Show email publicly</span>
              </label>
            </div>
            <button
              type="button"
              onClick={() => removeCoach(idx)}
              className="text-xs text-heritage-red hover:underline"
            >
              Remove Coach
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
