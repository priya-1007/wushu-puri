import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { loginAdminUser } from '../../../services/adminAuthService';
import ForgotPasswordModal from './ForgotPasswordModal';
import PasswordField from './PasswordField';

const REMEMBER_EMAIL_STORAGE_KEY = 'pwa-admin-remember-email';

/**
 * Staff and administrator login screen (no public registration).
 */
export default function AdminLoginPage({
  currentUser,
  isDark = false,
  onToggleTheme,
  onAuthenticated,
  onNotify,
}) {
  const navigate = useNavigate();
  const [email, setEmail] = useState(() => {
    try {
      return localStorage.getItem(REMEMBER_EMAIL_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(() => {
    try {
      return Boolean(localStorage.getItem(REMEMBER_EMAIL_STORAGE_KEY));
    } catch {
      return false;
    }
  });
  const [loginMode, setLoginMode] = useState('association');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isPlatformMode = loginMode === 'platform';

  if (currentUser) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    setErrorMessage('');
    setSuccessMessage('');

    const trimmedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Enter a valid staff email address.');
      return;
    }
    if (!password) {
      setErrorMessage('Password is required.');
      return;
    }

    setIsSubmitting(true);
    try {
      const { user } = await loginAdminUser({ email: trimmedEmail, password, rememberMe });
      try {
        if (rememberMe) {
          localStorage.setItem(REMEMBER_EMAIL_STORAGE_KEY, trimmedEmail);
        } else {
          localStorage.removeItem(REMEMBER_EMAIL_STORAGE_KEY);
        }
      } catch {
        // Ignore storage errors in restricted browser modes
      }
      onAuthenticated?.(user);
      onNotify?.('success', `Welcome back, ${user?.displayName || 'Administrator'}.`);
      navigate('/admin', { replace: true });
    } catch (err) {
      const msg = err.message || 'Invalid email or password.';
      setErrorMessage(msg);
      onNotify?.('error', msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-sand-ivory dark:bg-surface-dark flex items-center justify-center px-4 py-12 text-on-surface dark:text-on-dark transition-colors relative">
      {onToggleTheme && (
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark text-xs font-label shadow-sm hover:border-ocean-teal dark:hover:border-temple-gold"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            {isDark ? 'light_mode' : 'dark_mode'}
          </span>
          <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
      )}
      <div className="w-full max-w-md bg-surface dark:bg-surface-dark-elevated rounded-2xl border border-outline dark:border-outline-dark shadow-lg p-8">
        <div className="mb-5">
          <p className="font-mono text-xs uppercase tracking-widest text-ocean-teal dark:text-temple-gold">
            Puri District Wushu Association
          </p>
          <h1 className="font-headline text-2xl font-bold mt-1">
            {isPlatformMode ? 'Platform Admin Login' : 'Association Admin Login'}
          </h1>
          <p className="font-body text-sm text-on-surface-variant dark:text-on-dark-muted mt-1">
            {isPlatformMode
              ? 'Protected system administrator login for Website Settings, branding, and platform controls.'
              : 'Sign in with your Association Admin or assigned staff account to manage content, users, and roles.'}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Admin login mode"
          className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-sand-ivory dark:bg-surface-dark border border-outline dark:border-outline-dark mb-5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!isPlatformMode}
            onClick={() => {
              setLoginMode('association');
              setErrorMessage('');
            }}
            className={`px-3 py-2 rounded-lg text-xs font-label font-semibold transition-colors ${
              !isPlatformMode
                ? 'bg-ocean-teal text-white shadow-sm'
                : 'text-on-surface-variant dark:text-on-dark-muted hover:text-on-surface dark:hover:text-on-dark'
            }`}
          >
            Association Admin
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isPlatformMode}
            onClick={() => {
              setLoginMode('platform');
              setErrorMessage('');
            }}
            className={`px-3 py-2 rounded-lg text-xs font-label font-semibold transition-colors ${
              isPlatformMode
                ? 'bg-ocean-teal text-white shadow-sm'
                : 'text-on-surface-variant dark:text-on-dark-muted hover:text-on-surface dark:hover:text-on-dark'
            }`}
          >
            Platform Admin
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-sm font-medium">Email Address</span>
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={
                isPlatformMode ? 'platform-admin@puriwushu.org' : 'association-admin@puriwushu.org'
              }
              className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/50 dark:bg-surface-dark px-3.5 py-2.5 text-sm text-on-surface dark:text-on-dark focus:outline-none focus:ring-2 focus:ring-ocean-teal dark:focus:ring-temple-gold"
            />
          </label>

          <PasswordField
            id="login-password"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />

          <div className="flex items-center justify-between gap-2 text-xs">
            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-outline dark:border-outline-dark accent-ocean-teal"
              />
              <span className="font-label text-on-surface dark:text-on-dark">Remember me</span>
            </label>
            <button
              type="button"
              onClick={() => setShowForgotModal(true)}
              className="text-ocean-teal dark:text-temple-gold hover:underline font-medium"
            >
              Forgot password?
            </button>
          </div>

          {successMessage && (
            <div
              role="status"
              className="rounded-lg border border-ocean-teal/40 dark:border-temple-gold/40 bg-ocean-teal/10 dark:bg-temple-gold/10 px-3.5 py-2.5 text-sm text-ocean-teal dark:text-temple-gold"
            >
              {successMessage}
            </div>
          )}

          {errorMessage && (
            <div
              role="alert"
              className="rounded-lg border border-heritage-red/40 bg-heritage-red/10 px-3.5 py-2.5 text-sm text-heritage-red"
            >
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-1 w-full rounded-lg bg-ocean-teal text-white font-label text-sm font-semibold py-2.5 hover:opacity-90 disabled:opacity-60 transition-opacity"
          >
            {isSubmitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-outline dark:border-outline-dark flex items-center justify-between text-xs">
          <span className="text-on-surface-variant dark:text-on-dark-muted">
            Session protected by HTTP-only cookies
          </span>
          <Link to="/" className="text-on-surface-variant dark:text-on-dark-muted hover:underline">
            Back to Public Site
          </Link>
        </div>
      </div>

      {showForgotModal && (
        <ForgotPasswordModal
          initialEmail={email}
          onNotify={onNotify}
          onClose={() => setShowForgotModal(false)}
          onResetSuccess={(message, resetEmail) => {
            setSuccessMessage(message);
            if (resetEmail) setEmail(resetEmail);
            setPassword('');
          }}
        />
      )}
    </div>
  );
}
