import { getApiConfig } from './apiClient.js';

const buildApiUrl = (path) => {
  const { apiBaseUrl } = getApiConfig();
  const base = apiBaseUrl ? `${apiBaseUrl}/api` : '/api';
  return `${base}${path}`;
};

export async function adminApiFetch(path, options = {}) {
  const response = await fetch(buildApiUrl(path), {
    credentials: 'include',
    headers: {
      ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...(options.headers || {}),
    },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.error || 'Request failed.');
    error.statusCode = response.status;
    error.fieldErrors = payload.errors || null;
    throw error;
  }
  return payload;
}

export const loginAdminUser = ({ email, password, rememberMe = false }) =>
  adminApiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password, rememberMe }),
  });

export const logoutAdminUser = () =>
  adminApiFetch('/auth/logout', {
    method: 'POST',
  });

export const fetchCurrentAdminUser = () => adminApiFetch('/auth/me');

export const changeOwnAdminPassword = ({ currentPassword, newPassword }) =>
  adminApiFetch('/auth/change-password', {
    method: 'POST',
    body: JSON.stringify({ currentPassword, newPassword }),
  });

export const requestPasswordResetOtp = ({ email }) =>
  adminApiFetch('/auth/forgot-password/request', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });

export const verifyPasswordResetOtp = ({ email, otp }) =>
  adminApiFetch('/auth/forgot-password/verify', {
    method: 'POST',
    body: JSON.stringify({ email, otp }),
  });

export const completePasswordResetWithOtp = ({ email, otp, newPassword }) =>
  adminApiFetch('/auth/forgot-password/reset', {
    method: 'POST',
    body: JSON.stringify({ email, otp, newPassword }),
  });

export const validateStrongAdminPassword = (password) => {
  if (typeof password !== 'string' || password.length < 12) {
    return 'Password must be at least 12 characters long.';
  }
  if (!/[a-z]/.test(password)) return 'Password must include a lowercase letter.';
  if (!/[A-Z]/.test(password)) return 'Password must include an uppercase letter.';
  if (!/[0-9]/.test(password)) return 'Password must include a number.';
  if (!/[^A-Za-z0-9]/.test(password)) return 'Password must include a symbol.';
  return '';
};
