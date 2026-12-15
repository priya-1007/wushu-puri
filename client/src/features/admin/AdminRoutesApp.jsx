import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import PageLoading from '../../components/common/PageLoading';
import { fetchCurrentAdminUser, logoutAdminUser } from '../../services/adminAuthService';
import RoleEditorPage from './access/RoleEditorPage';
import RolesListPage from './access/RolesListPage';
import UsersListPage from './access/UsersListPage';
import AdminLoginPage from './auth/AdminLoginPage';
import MyAccountPage from './auth/MyAccountPage';
import AdminLayoutShell from './layout/AdminLayoutShell';
import { buildAdminNavGroups } from './layout/adminNavigationConfig';
import DirectUrlPermissionGuard from './layout/DirectUrlPermissionGuard';

/**
 * Root router for /admin/* screens enforcing live cookie auth and Direct-URL permissions.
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
              navGroups={buildAdminNavGroups(currentUser)}
              onLogout={handleLogout}
            >
              <Routes>
                <Route
                  path="roles"
                  element={
                    <DirectUrlPermissionGuard currentUser={currentUser} permission="roles.view">
                      <RolesListPage currentUser={currentUser} />
                    </DirectUrlPermissionGuard>
                  }
                />
                <Route
                  path="roles/new"
                  element={
                    <DirectUrlPermissionGuard currentUser={currentUser} permission="roles.create">
                      <RoleEditorPage currentUser={currentUser} />
                    </DirectUrlPermissionGuard>
                  }
                />
                <Route
                  path="roles/:id"
                  element={
                    <DirectUrlPermissionGuard currentUser={currentUser} permission="roles.edit">
                      <RoleEditorPage currentUser={currentUser} />
                    </DirectUrlPermissionGuard>
                  }
                />
                <Route
                  path="users"
                  element={
                    <DirectUrlPermissionGuard currentUser={currentUser} permission="users.view">
                      <UsersListPage currentUser={currentUser} />
                    </DirectUrlPermissionGuard>
                  }
                />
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
