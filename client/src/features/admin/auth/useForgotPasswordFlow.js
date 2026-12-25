import { useEffect, useReducer } from 'react';
import {
  completePasswordResetWithOtp,
  requestPasswordResetOtp,
  validateStrongAdminPassword,
  verifyPasswordResetOtp,
} from '../../../services/adminAuthService';

function forgotReducer(state, action) {
  switch (action.type) {
    case 'patch':
      return { ...state, ...action.patch };
    case 'tick':
      return { ...state, cooldown: Math.max(0, state.cooldown - 1) };
    default:
      return state;
  }
}

/**
 * Custom hook encapsulating the 3-step Forgot Password OTP request, verify, and reset flow.
 */
export function useForgotPasswordFlow({ initialEmail = '', onClose, onResetSuccess, onNotify }) {
  const [state, dispatch] = useReducer(forgotReducer, {
    step: 'email',
    email: initialEmail,
    otp: '',
    newPassword: '',
    confirmPassword: '',
    cooldown: 0,
    busy: false,
    error: '',
    statusMessage: '',
  });

  useEffect(() => {
    if (state.cooldown <= 0) return undefined;
    const timer = setTimeout(() => dispatch({ type: 'tick' }), 1000);
    return () => clearTimeout(timer);
  }, [state.cooldown]);

  const requestOtp = async (event) => {
    event?.preventDefault();
    dispatch({ type: 'patch', patch: { error: '', statusMessage: '' } });
    const normalized = state.email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
      dispatch({ type: 'patch', patch: { error: 'Enter a valid registered email address.' } });
      return;
    }
    dispatch({ type: 'patch', patch: { busy: true } });
    try {
      const res = await requestPasswordResetOtp({ email: normalized });
      const msg =
        res.message || 'Verification code sent. Check your inbox (expires in 10 minutes).';
      dispatch({
        type: 'patch',
        patch: {
          statusMessage: msg,
          cooldown: res.resendAfterSeconds || 60,
          step: 'verify',
        },
      });
      onNotify?.('success', 'Verification code sent to your email.');
    } catch (err) {
      const msg = err.message || 'Could not send verification code.';
      dispatch({
        type: 'patch',
        patch: { error: msg, ...(err.statusCode === 429 ? { step: 'verify' } : {}) },
      });
      onNotify?.('error', msg);
    } finally {
      dispatch({ type: 'patch', patch: { busy: false } });
    }
  };

  const verifyOtp = async (event) => {
    event.preventDefault();
    dispatch({ type: 'patch', patch: { error: '', statusMessage: '' } });
    if (!/^\d{6}$/.test(state.otp.trim())) {
      dispatch({ type: 'patch', patch: { error: 'Enter the 6-digit verification code.' } });
      return;
    }
    dispatch({ type: 'patch', patch: { busy: true } });
    try {
      const res = await verifyPasswordResetOtp({
        email: state.email.trim().toLowerCase(),
        otp: state.otp.trim(),
      });
      dispatch({
        type: 'patch',
        patch: {
          statusMessage: res.message || 'Code verified. Create your new password.',
          step: 'reset',
        },
      });
      onNotify?.('success', 'Verification code confirmed.');
    } catch (err) {
      const msg = err.message || 'Invalid verification code.';
      dispatch({ type: 'patch', patch: { error: msg } });
      onNotify?.('error', msg);
    } finally {
      dispatch({ type: 'patch', patch: { busy: false } });
    }
  };

  const completeReset = async (event) => {
    event.preventDefault();
    dispatch({ type: 'patch', patch: { error: '', statusMessage: '' } });
    const strengthErr = validateStrongAdminPassword(state.newPassword);
    if (strengthErr) {
      dispatch({ type: 'patch', patch: { error: strengthErr } });
      return;
    }
    if (state.newPassword !== state.confirmPassword) {
      dispatch({ type: 'patch', patch: { error: 'New password and confirmation do not match.' } });
      return;
    }
    dispatch({ type: 'patch', patch: { busy: true } });
    try {
      const res = await completePasswordResetWithOtp({
        email: state.email.trim().toLowerCase(),
        otp: state.otp.trim(),
        newPassword: state.newPassword,
      });
      const msg = res.message || 'Password reset successfully. Sign in with your new password.';
      onNotify?.('success', 'Password changed successfully.');
      onResetSuccess?.(msg, state.email.trim().toLowerCase());
      onClose?.();
    } catch (err) {
      const msg = err.message || 'Could not reset password.';
      dispatch({ type: 'patch', patch: { error: msg } });
      onNotify?.('error', msg);
    } finally {
      dispatch({ type: 'patch', patch: { busy: false } });
    }
  };

  return {
    state,
    setField: (key, value) => dispatch({ type: 'patch', patch: { [key]: value } }),
    requestOtp,
    verifyOtp,
    completeReset,
  };
}
