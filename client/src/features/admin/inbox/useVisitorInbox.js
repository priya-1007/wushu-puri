import { useEffect, useReducer } from 'react';
import { deleteVisitorInboxItem, fetchVisitorInbox } from '../../../services/adminCmsService';

const initialState = {
  items: [],
  total: 0,
  page: 1,
  totalPages: 1,
  query: '',
  loading: true,
  error: '',
  selectedItem: null,
  deleteTarget: null,
  deleting: false,
};

function inboxReducer(state, action) {
  switch (action.type) {
    case 'patch':
      return { ...state, ...action.patch };
    case 'setQuery':
      return { ...state, page: 1, query: action.query };
    default:
      return state;
  }
}

/**
 * Custom hook managing read-only visitor inbox pagination, search, preview, and deletion.
 */
export function useVisitorInbox({ word, onNotify }) {
  const [state, dispatch] = useReducer(inboxReducer, initialState);

  useEffect(() => {
    let active = true;
    fetchVisitorInbox(word, { page: state.page, q: state.query })
      .then((data) => {
        if (!active) return;
        dispatch({
          type: 'patch',
          patch: {
            items: data.items || [],
            total: data.total || 0,
            totalPages: data.totalPages || 1,
            loading: false,
          },
        });
      })
      .catch((err) => {
        if (active) {
          dispatch({
            type: 'patch',
            patch: { error: err.message || 'Unable to load inbox.', loading: false },
          });
        }
      });
    return () => {
      active = false;
    };
  }, [word, state.page, state.query]);

  const reload = async () => {
    const data = await fetchVisitorInbox(word, { page: state.page, q: state.query });
    dispatch({
      type: 'patch',
      patch: {
        items: data.items || [],
        total: data.total || 0,
        totalPages: data.totalPages || 1,
      },
    });
  };

  const confirmDelete = async () => {
    if (!state.deleteTarget) return;
    dispatch({ type: 'patch', patch: { deleting: true } });
    try {
      await deleteVisitorInboxItem(word, state.deleteTarget._id);
      dispatch({
        type: 'patch',
        patch: {
          deleteTarget: null,
          ...(state.selectedItem?._id === state.deleteTarget._id ? { selectedItem: null } : {}),
        },
      });
      onNotify?.('success', 'Submission deleted successfully.');
      await reload();
    } catch (err) {
      const msg = err.message || 'Could not delete submission.';
      dispatch({ type: 'patch', patch: { error: msg } });
      onNotify?.('error', msg);
    } finally {
      dispatch({ type: 'patch', patch: { deleting: false } });
    }
  };

  return {
    state,
    setQuery: (query) => dispatch({ type: 'setQuery', query }),
    setPage: (updater) =>
      dispatch({
        type: 'patch',
        patch: { page: typeof updater === 'function' ? updater(state.page) : updater },
      }),
    setSelectedItem: (selectedItem) => dispatch({ type: 'patch', patch: { selectedItem } }),
    setDeleteTarget: (deleteTarget) => dispatch({ type: 'patch', patch: { deleteTarget } }),
    confirmDelete,
  };
}
