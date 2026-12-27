import { useEffect, useReducer } from 'react';
import { fetchCmsManyList } from '../../../services/adminCmsService';
import { invalidateAllPublicDomains } from '../../../services/publicApiStore';

const toFormValue = (field, raw) => {
  if (field.type === 'date' && raw) {
    const parsed = new Date(raw);
    return Number.isNaN(parsed.getTime()) ? '' : parsed.toISOString().slice(0, 10);
  }
  if (field.type === 'tags') return Array.isArray(raw) ? raw.join(', ') : String(raw || '');
  if (field.type === 'lines') return Array.isArray(raw) ? raw.join('\n') : String(raw || '');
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

const initialState = {
  items: [],
  total: 0,
  page: 1,
  totalPages: 1,
  query: '',
  status: 'all',
  parentId: '',
  parentOptions: [],
  categoryOptions: [],
  loading: true,
  error: '',
  editingItem: null,
  formValues: {},
  saveError: '',
  saving: false,
};

function manyReducer(state, action) {
  switch (action.type) {
    case 'patch':
      return { ...state, ...action.patch };
    case 'setFilter':
      return { ...state, page: 1, [action.key]: action.value };
    case 'setFormValues':
      return {
        ...state,
        formValues:
          typeof action.updater === 'function' ? action.updater(state.formValues) : action.updater,
      };
    default:
      return state;
  }
}

/**
 * Custom hook managing paginated loading, filtering, and CRUD actions for Many CMS screens.
 */
export function useManyRecords({ config, cmsService, onNotify }) {
  const [state, dispatch] = useReducer(manyReducer, initialState);

  const reload = async (
    nextPage = state.page,
    nextQuery = state.query,
    nextStatus = state.status,
    nextParent = state.parentId,
  ) => {
    try {
      const data = await fetchCmsManyList(config.word, {
        page: nextPage,
        q: nextQuery,
        status: nextStatus,
        parentId: nextParent,
      });
      dispatch({
        type: 'patch',
        patch: {
          items: data.items || [],
          total: data.total || 0,
          totalPages: data.totalPages || 1,
          categoryOptions: data.categoryOptions || [],
          loading: false,
        },
      });
    } catch (err) {
      dispatch({
        type: 'patch',
        patch: { error: err.message || 'Unable to load records.', loading: false },
      });
    }
  };

  useEffect(() => {
    let active = true;
    const loadParentPromise = config.loadParentOptions
      ? config.loadParentOptions().catch(() => [])
      : Promise.resolve([]);

    Promise.all([
      fetchCmsManyList(config.word, {
        page: state.page,
        q: state.query,
        status: state.status,
        parentId: state.parentId,
      }),
      loadParentPromise,
    ])
      .then(([data, parents]) => {
        if (!active) return;
        dispatch({
          type: 'patch',
          patch: {
            items: data.items || [],
            total: data.total || 0,
            totalPages: data.totalPages || 1,
            parentOptions: parents || [],
            categoryOptions: data.categoryOptions || [],
            loading: false,
          },
        });
      })
      .catch((err) => {
        if (active) {
          dispatch({
            type: 'patch',
            patch: { error: err.message || 'Unable to load records.', loading: false },
          });
        }
      });

    return () => {
      active = false;
    };
  }, [config, state.page, state.query, state.status, state.parentId]);

  const openEditor = (item = null) => {
    const initial = {};
    for (const field of config.fields) {
      initial[field.key] = toFormValue(field, item?.[field.key]);
      if (field.altKey) initial[field.altKey] = item?.[field.altKey] || '';
    }
    if (config.initExtraValues) Object.assign(initial, config.initExtraValues(item));
    dispatch({
      type: 'patch',
      patch: { formValues: initial, saveError: '', editingItem: item || { _isNew: true } },
    });
  };

  const saveRecord = async (event) => {
    event.preventDefault();
    dispatch({ type: 'patch', patch: { saveError: '', saving: true } });
    try {
      const payload = {};
      for (const field of config.fields) {
        payload[field.key] = toPayloadValue(field, state.formValues[field.key]);
        if (field.altKey)
          payload[field.altKey] = String(state.formValues[field.altKey] || '').trim();
      }
      if (config.transformExtraPayload) {
        Object.assign(payload, config.transformExtraPayload(state.formValues, state.editingItem));
      }
      if (state.editingItem?._isNew) {
        await cmsService.createCmsManyItem(config.word, payload);
        onNotify?.('success', `${config.singularLabel || 'Record'} created successfully.`);
      } else {
        await cmsService.updateCmsManyItem(config.word, state.editingItem._id, payload);
        onNotify?.('success', `${config.singularLabel || 'Record'} updated successfully.`);
      }
      invalidateAllPublicDomains();
      dispatch({ type: 'patch', patch: { editingItem: null } });
      await reload();
    } catch (err) {
      const msg = err.message || 'Could not save record.';
      dispatch({ type: 'patch', patch: { saveError: msg } });
      onNotify?.('error', msg);
    } finally {
      dispatch({ type: 'patch', patch: { saving: false } });
    }
  };

  const toggleVisibility = async (item) => {
    try {
      await cmsService.toggleCmsManyVisibility(config.word, item._id, !item.isHidden);
      invalidateAllPublicDomains();
      onNotify?.('success', !item.isHidden ? 'Record hidden.' : 'Record made visible.');
      await reload();
    } catch (err) {
      onNotify?.('error', err.message || 'Could not update visibility.');
    }
  };

  const removeRecord = async (item) => {
    try {
      await cmsService.deleteCmsManyItem(config.word, item._id);
      invalidateAllPublicDomains();
      onNotify?.('success', `${config.singularLabel || 'Record'} deleted successfully.`);
      await reload();
    } catch (err) {
      onNotify?.('error', err.message || 'Could not delete record.');
    }
  };

  return {
    state,
    setFilter: (key, value) => dispatch({ type: 'setFilter', key, value }),
    setPage: (page) => dispatch({ type: 'patch', patch: { page } }),
    setFormValues: (updater) => dispatch({ type: 'setFormValues', updater }),
    openEditor,
    closeEditor: () => dispatch({ type: 'patch', patch: { editingItem: null } }),
    saveRecord,
    toggleVisibility,
    removeRecord,
  };
}
