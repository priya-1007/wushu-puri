import { getApiConfig } from './apiClient.js';

const buildApiUrl = (path) => {
  const { apiBaseUrl } = getApiConfig();
  const base = apiBaseUrl ? `${apiBaseUrl}/api` : '/api';
  return `${base}${path}`;
};

export async function adminApiFetch(path, options = {}) {
  const { headers, ...rest } = options;
  const response = await fetch(buildApiUrl(path), {
    ...rest,
    credentials: 'include',
    headers: {
      ...(rest.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...(headers || {}),
    },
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
