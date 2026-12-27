import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import PageLoading from '../../components/common/PageLoading';
import { fetchCurrentAdminUser, logoutAdminUser } from '../../services/adminAuthService';
import {
  createCmsManyItem,
  deleteCmsManyItem,
  toggleCmsManyVisibility,
  updateCmsManyItem,
} from '../../services/adminCmsService';
import { notifyAdmin } from '../../services/adminToastService';
import AdminDashboardPage from './AdminDashboardPage';
import RoleEditorPage from './access/RoleEditorPage';
import RolesListPage from './access/RolesListPage';
import UsersListPage from './access/UsersListPage';
import AdminLoginPage from './auth/AdminLoginPage';
import FirstLoginPasswordModal from './auth/FirstLoginPasswordModal';
import MyAccountPage from './auth/MyAccountPage';
import GenericManyManager from './content/GenericManyManager';
import OneScreenEditorPage from './content/OneScreenEditorPage';
import VisitorInboxPage from './inbox/VisitorInboxPage';
import AdminLayoutShell from './layout/AdminLayoutShell';
import { buildAdminNavGroups } from './layout/adminNavigationConfig';
import {
  CHROME_SCREENS,
  INBOX_SCREENS,
  MANY_SCREENS,
  ONE_SCREENS,
} from './layout/adminScreenRegistry';
import DirectUrlPermissionGuard from './layout/DirectUrlPermissionGuard';
import PlatformAuditLogPage from './settings/PlatformAuditLogPage';
import PlatformSettingsPage from './settings/PlatformSettingsPage';

const MANY_CMS_SERVICE = {
  createCmsManyItem,
  updateCmsManyItem,
  toggleCmsManyVisibility,
  deleteCmsManyItem,
};

/**
 * Root router for /admin/* screens enforcing live cookie auth, first-login password lock, dark theme, and permissions.
 */
export default function AdminRoutesApp() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('pwa-theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('pwa-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted browser environments
    }
  }, [isDark]);

  const handleToggleTheme = () => setIsDark((prev) => !prev);

  useEffect(() => {
    let active = true;
    fetchCurrentAdminUser()
      .then((res) => {
        if (active) setCurrentUser(res.user || null);
      })
      .catch(() => {
        if (active) setCurrentUser(null);
      })
      .finally(() => {
        if (active) setCheckingAuth(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleLogout = async () => {
    try {
      await logoutAdminUser();
      notifyAdmin('info', 'Signed out cleanly.');
    } finally {
      setCurrentUser(null);
      navigate('/admin/login', { replace: true });
    }
  };

  if (checkingAuth) {
    return <PageLoading />;
  }

  const navGroups = buildAdminNavGroups(currentUser, {
    cmsItems: [...ONE_SCREENS, ...MANY_SCREENS],
    inboxItems: INBOX_SCREENS,
    chromeItems: CHROME_SCREENS,
  });

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3500}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme={isDark ? 'dark' : 'light'}
      />
      <Routes>
        <Route
          path="login"
          element={
            <AdminLoginPage
              currentUser={currentUser}
              isDark={isDark}
              onToggleTheme={handleToggleTheme}
              onAuthenticated={setCurrentUser}
              onNotify={notifyAdmin}
            />
          }
        />
        <Route
          path="*"
          element={
            currentUser ? (
              currentUser.mustChangePassword ? (
                <div className="min-h-screen bg-sand-ivory/60 dark:bg-surface-dark text-on-surface dark:text-on-dark">
                  <FirstLoginPasswordModal
                    currentUser={currentUser}
                    onLogout={handleLogout}
                    onPasswordChanged={(updatedUser) => {
                      setCurrentUser(updatedUser);
                      notifyAdmin('success', 'Password changed successfully.');
                      navigate('/admin', { replace: true });
                    }}
                  />
                </div>
              ) : (
                <AdminLayoutShell
                  currentUser={currentUser}
                  navGroups={navGroups}
                  isDark={isDark}
                  onToggleTheme={handleToggleTheme}
                  onLogout={handleLogout}
                >
                  <Routes>
                    <Route
                      index
                      element={
                        <AdminDashboardPage currentUser={currentUser} navGroups={navGroups} />
                      }
                    />
                    {[...ONE_SCREENS, ...CHROME_SCREENS].map(({ schema }) => (
                      <Route
                        key={schema.word}
                        path={`cms/${schema.word}`}
                        element={
                          <DirectUrlPermissionGuard
                            currentUser={currentUser}
                            permission={`${schema.word}.view`}
                          >
                            <OneScreenEditorPage
                              config={schema}
                              currentUser={currentUser}
                              onNotify={notifyAdmin}
                            />
                          </DirectUrlPermissionGuard>
                        }
                      />
                    ))}
                    {MANY_SCREENS.map(({ schema }) => (
                      <Route
                        key={schema.word}
                        path={`cms/${schema.word}`}
                        element={
                          <DirectUrlPermissionGuard
                            currentUser={currentUser}
                            permission={`${schema.word}.view`}
                          >
                            <GenericManyManager
                              config={schema}
                              currentUser={currentUser}
                              cmsService={MANY_CMS_SERVICE}
                              onNotify={notifyAdmin}
                            />
                          </DirectUrlPermissionGuard>
                        }
                      />
                    ))}
                    {INBOX_SCREENS.map((inbox) => (
                      <Route
                        key={inbox.word}
                        path={`inboxes/${inbox.word}`}
                        element={
                          <DirectUrlPermissionGuard
                            currentUser={currentUser}
                            permission={inbox.perm}
                          >
                            <VisitorInboxPage
                              word={inbox.word}
                              title={inbox.label}
                              subtitle={inbox.subtitle}
                              currentUser={currentUser}
                              onNotify={notifyAdmin}
                            />
                          </DirectUrlPermissionGuard>
                        }
                      />
                    ))}
                    <Route
                      path="roles"
                      element={
                        <DirectUrlPermissionGuard currentUser={currentUser} permission="roles.view">
                          <RolesListPage currentUser={currentUser} onNotify={notifyAdmin} />
                        </DirectUrlPermissionGuard>
                      }
                    />
                    <Route
                      path="roles/new"
                      element={
                        <DirectUrlPermissionGuard
                          currentUser={currentUser}
                          permission="roles.create"
                        >
                          <RoleEditorPage currentUser={currentUser} onNotify={notifyAdmin} />
                        </DirectUrlPermissionGuard>
                      }
                    />
                    <Route
                      path="roles/:id"
                      element={
                        <DirectUrlPermissionGuard currentUser={currentUser} permission="roles.edit">
                          <RoleEditorPage currentUser={currentUser} onNotify={notifyAdmin} />
                        </DirectUrlPermissionGuard>
                      }
                    />
                    <Route
                      path="users"
                      element={
                        <DirectUrlPermissionGuard currentUser={currentUser} permission="users.view">
                          <UsersListPage currentUser={currentUser} onNotify={notifyAdmin} />
                        </DirectUrlPermissionGuard>
                      }
                    />
                    <Route
                      path="settings"
                      element={
                        <DirectUrlPermissionGuard currentUser={currentUser} requirePlatformAdmin>
                          <PlatformSettingsPage onNotify={notifyAdmin} />
                        </DirectUrlPermissionGuard>
                      }
                    />
                    <Route
                      path="audit-log"
                      element={
                        <DirectUrlPermissionGuard currentUser={currentUser} requirePlatformAdmin>
                          <PlatformAuditLogPage />
                        </DirectUrlPermissionGuard>
                      }
                    />
                    <Route
                      path="my-account"
                      element={
                        <MyAccountPage
                          currentUser={currentUser}
                          onLogout={handleLogout}
                          onNotify={notifyAdmin}
                        />
                      }
                    />
                    <Route path="*" element={<Navigate to="/admin" replace />} />
                  </Routes>
                </AdminLayoutShell>
              )
            ) : (
              <Navigate to="/admin/login" replace />
            )
          }
        />
      </Routes>
    </>
  );
}
