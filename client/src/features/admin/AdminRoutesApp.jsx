import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import PageLoading from '../../components/common/PageLoading';
import { fetchCurrentAdminUser, logoutAdminUser } from '../../services/adminAuthService';
import * as adminCmsService from '../../services/adminCmsService';
import RoleEditorPage from './access/RoleEditorPage';
import RolesListPage from './access/RolesListPage';
import UsersListPage from './access/UsersListPage';
import AdminLoginPage from './auth/AdminLoginPage';
import MyAccountPage from './auth/MyAccountPage';
import GenericManyManager from './content/GenericManyManager';
import OneScreenEditorPage from './content/OneScreenEditorPage';
import {
  BROCHURE_ONE_SCHEMA,
  DOJO_GALLERY_SCHEMA,
  DOJO_TESTIMONIALS_SCHEMA,
  DOJOS_SCHEMA,
  HOME_ONE_SCHEMA,
  LIVE_UPDATES_SCHEMA,
  MEMBERS_SCHEMA,
  PARTNERS_SCHEMA,
  TESTIMONIALS_SCHEMA,
} from './content/schemasHomeAndAbout';
import AdminLayoutShell from './layout/AdminLayoutShell';
import { buildAdminNavGroups } from './layout/adminNavigationConfig';
import DirectUrlPermissionGuard from './layout/DirectUrlPermissionGuard';

const M16_ONE_SCREENS = [
  { label: 'Home Page', to: '/admin/cms/home', perm: 'home.view', schema: HOME_ONE_SCHEMA },
  {
    label: 'Brochure',
    to: '/admin/cms/brochure',
    perm: 'brochure.view',
    schema: BROCHURE_ONE_SCHEMA,
  },
];

const M16_MANY_SCREENS = [
  {
    label: 'Live Updates',
    to: '/admin/cms/live_updates',
    perm: 'live_updates.view',
    schema: LIVE_UPDATES_SCHEMA,
  },
  {
    label: 'Testimonials',
    to: '/admin/cms/testimonials',
    perm: 'testimonials.view',
    schema: TESTIMONIALS_SCHEMA,
  },
  { label: 'Partners', to: '/admin/cms/partners', perm: 'partners.view', schema: PARTNERS_SCHEMA },
  { label: 'Members', to: '/admin/cms/members', perm: 'members.view', schema: MEMBERS_SCHEMA },
  { label: 'Explore Dojos', to: '/admin/cms/dojos', perm: 'dojos.view', schema: DOJOS_SCHEMA },
  {
    label: 'Dojo Gallery',
    to: '/admin/cms/dojo_gallery',
    perm: 'dojo_gallery.view',
    schema: DOJO_GALLERY_SCHEMA,
  },
  {
    label: 'Dojo Testimonials',
    to: '/admin/cms/dojo_testimonials',
    perm: 'dojo_testimonials.view',
    schema: DOJO_TESTIMONIALS_SCHEMA,
  },
];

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

  const navGroups = buildAdminNavGroups(currentUser, {
    cmsItems: [...M16_ONE_SCREENS, ...M16_MANY_SCREENS],
  });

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
              navGroups={navGroups}
              onLogout={handleLogout}
            >
              <Routes>
                {M16_ONE_SCREENS.map(({ schema }) => (
                  <Route
                    key={schema.word}
                    path={`cms/${schema.word}`}
                    element={
                      <DirectUrlPermissionGuard
                        currentUser={currentUser}
                        permission={`${schema.word}.view`}
                      >
                        <OneScreenEditorPage config={schema} currentUser={currentUser} />
                      </DirectUrlPermissionGuard>
                    }
                  />
                ))}
                {M16_MANY_SCREENS.map(({ schema }) => (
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
                          cmsService={adminCmsService}
                        />
                      </DirectUrlPermissionGuard>
                    }
                  />
                ))}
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
