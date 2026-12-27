import GenericManyEditorModal from './GenericManyEditorModal';
import ManyListScreen from './ManyListScreen';
import { useManyRecords } from './useManyRecords';

/**
 * Schema-driven Many-type CRUD manager wired directly to /api/cms/many/:word.
 */
export default function GenericManyManager({ config, currentUser, cmsService, onNotify }) {
  const {
    state,
    setFilter,
    setPage,
    setFormValues,
    openEditor,
    closeEditor,
    saveRecord,
    toggleVisibility,
    removeRecord,
  } = useManyRecords({ config, cmsService, onNotify });

  return (
    <div className="space-y-4">
      {config.parentFilterLabel && state.parentOptions.length > 0 && (
        <div className="flex items-center gap-2 text-sm">
          <span className="font-label text-xs">{config.parentFilterLabel}:</span>
          <select
            value={state.parentId}
            onChange={(e) => setFilter('parentId', e.target.value)}
            className="rounded-lg border border-outline dark:border-outline-dark bg-surface dark:bg-surface-dark-elevated px-3 py-1.5 text-sm"
          >
            <option value="">All</option>
            {state.parentOptions.map((opt) => (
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
        items={state.items}
        columns={config.columns}
        total={state.total}
        page={state.page}
        totalPages={state.totalPages}
        query={state.query}
        status={state.status}
        loading={state.loading}
        error={state.error}
        cascadeWarning={config.cascadeWarning}
        getItemLabel={config.getItemLabel}
        onChangeQuery={(val) => setFilter('query', val)}
        onChangeStatus={(val) => setFilter('status', val)}
        onChangePage={setPage}
        onCreateNew={() => openEditor(null)}
        onEditItem={(item) => openEditor(item)}
        onToggleVisibility={toggleVisibility}
        onDeleteItem={removeRecord}
      />

      <GenericManyEditorModal
        config={config}
        editingItem={state.editingItem}
        formValues={state.formValues}
        setFormValues={setFormValues}
        parentOptions={state.parentOptions}
        categoryOptions={state.categoryOptions}
        saveError={state.saveError}
        saving={state.saving}
        onSave={saveRecord}
        onClose={closeEditor}
      />
    </div>
  );
}
