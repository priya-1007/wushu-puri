import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import PageLoading from '../../components/common/PageLoading';
import { fetchCurrentAdminUser, logoutAdminUser } from '../../services/adminAuthService';
import { hasAdminPermission } from '../../services/adminAccessService';
import RoleEditorPage from './access/RoleEditorPage';
import RolesListPage from './access/RolesListPage';
import AdminLoginPage from './auth/AdminLoginPage';
import MyAccountPage from './auth/MyAccountPage';
import AdminLayoutShell from './layout/AdminLayoutShell';

const buildNavGroups = (user) => {
  const accessItems = [];
  if (hasAdminPermission(user, 'roles.view')) {
    accessItems.push({ label: 'Roles', to: '/admin/roles' });
  }
  const groups = [];
  if (accessItems.length > 0) {
    groups.push({ heading: 'Access Control', items: accessItems });
  }
  groups.push({
    heading: 'Account',
    items: [{ label: 'My Account', to: '/admin/my-account', end: true }],
  });
  return groups;
};

/**
 * Root router for /admin/* screens, checking live cookie auth state on mount.
 */
export default function AdminRoutesApp() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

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
    } finally {
      setCurrentUser(null);
      navigate('/admin/login', { replace: true });
    }
  };

  if (checkingAuth) {
    return <PageLoading />;
  }

  return (
    <Routes>
      <Route
        path="login"
        element={<AdminLoginPage currentUser={currentUser} onAuthenticated={setCurrentUser} />}
      />
      <Route
        path="*"
        element={
          currentUser ? (
            <AdminLayoutShell
              currentUser={currentUser}
              navGroups={buildNavGroups(currentUser)}
              onLogout={handleLogout}
            >
              <Routes>
                <Route path="roles" element={<RolesListPage currentUser={currentUser} />} />
                <Route path="roles/new" element={<RoleEditorPage currentUser={currentUser} />} />
                <Route path="roles/:id" element={<RoleEditorPage currentUser={currentUser} />} />
                <Route
                  path="my-account"
                  element={<MyAccountPage currentUser={currentUser} onLogout={handleLogout} />}
                />
                <Route path="*" element={<Navigate to="/admin/my-account" replace />} />
              </Routes>
            </AdminLayoutShell>
          ) : (
            <Navigate to="/admin/login" replace />
          )
        }
      />
    </Routes>
  );
}
