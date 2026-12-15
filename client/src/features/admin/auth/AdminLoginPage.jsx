import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { loginAdminUser } from '../../../services/adminAuthService';

/**
 * Staff and administrator login screen (no public registration).
 */
export default function AdminLoginPage({ currentUser, onAuthenticated }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [showForgotHelp, setShowForgotHelp] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (currentUser) {
    return <Navigate to="/admin/my-account" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    setErrorMessage('');
    setIsSubmitting(true);
    try {
      const { user } = await loginAdminUser({ email, password });
      onAuthenticated?.(user);
      navigate('/admin/my-account', { replace: true });
    } catch (err) {
      setErrorMessage(err.message || 'Invalid email or password.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-sand-ivory dark:bg-surface-dark flex items-center justify-center px-4 py-12 text-on-surface dark:text-on-dark">
      <div className="w-full max-w-md bg-surface dark:bg-surface-dark-elevated rounded-2xl border border-outline dark:border-outline-dark shadow-lg p-8">
        <div className="mb-6">
          <p className="font-mono text-xs uppercase tracking-widest text-ocean-teal dark:text-temple-gold">
            Puri District Wushu Association
          </p>
          <h1 className="font-headline text-2xl font-bold mt-1">Admin CMS Sign In</h1>
          <p className="font-body text-sm text-on-surface-variant dark:text-on-dark-muted mt-1">
            Sign in with your assigned staff account. Self-registration is disabled.
          </p>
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
              placeholder="name@puriwushu.org"
              className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/50 dark:bg-surface-dark px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-teal dark:focus:ring-temple-gold"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-sm font-medium">Password</span>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/50 dark:bg-surface-dark px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ocean-teal dark:focus:ring-temple-gold"
            />
          </label>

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
          <button
            type="button"
            onClick={() => setShowForgotHelp((prev) => !prev)}
            className="text-ocean-teal dark:text-temple-gold hover:underline font-medium"
          >
            Forgot password?
          </button>
          <Link to="/" className="text-on-surface-variant dark:text-on-dark-muted hover:underline">
            Back to Public Site
          </Link>
        </div>

        {showForgotHelp && (
          <div className="mt-3 rounded-lg bg-sand-ivory dark:bg-surface-dark p-3 text-xs text-on-surface-variant dark:text-on-dark-muted border border-outline dark:border-outline-dark">
            Contact an administrator who holds <strong>Manage Users</strong> permission to reset
            your staff password. Platform Admin recovery runs exclusively via the server CLI
            recovery tool.
          </div>
        )}
      </div>
    </div>
  );
}
