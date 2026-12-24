import { toast } from 'react-toastify';

/**
 * Unified admin toast dispatcher with safe success, error, warning, and info variants.
 */
export function notifyAdmin(type, message) {
  if (!message) return;
  if (type === 'success') {
    toast.success(message);
    return;
  }
  if (type === 'error') {
    toast.error(message);
    return;
  }
  if (type === 'warning') {
    toast.warn(message);
    return;
  }
  toast.info(message);
}
