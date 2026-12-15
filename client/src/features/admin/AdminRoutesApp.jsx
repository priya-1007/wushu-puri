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
import NavbarRouteLabelsEditor from './content/NavbarRouteLabelsEditor';
import OneScreenEditorPage from './content/OneScreenEditorPage';
import {
  ACHIEVEMENT_MEDAL_STATS_ONE_SCHEMA,
  ACHIEVEMENTS_SCHEMA,
  ALBUMS_SCHEMA,
  GALLERY_PHOTOS_SCHEMA,
  RECOGNITIONS_SCHEMA,
  SPOTLIGHTS_SCHEMA,
} from './content/schemasAchievementsAndGallery';
import {
  ASSOCIATION_ADDRESS_ONE_SCHEMA,
  FAQS_SCHEMA,
  LOCATION_ONE_SCHEMA,
  QUESTION_FORM_ONE_SCHEMA,
  SEND_ENQUIRY_ONE_SCHEMA,
} from './content/schemasContactAndFaqs';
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
import {
  FOOTER_ONE_SCHEMA,
  NAVBAR_LOGO_ONE_SCHEMA,
  NAVBAR_ONE_SCHEMA,
} from './content/schemasNavbarAndFooter';
import {
  ANNOUNCEMENTS_SCHEMA,
  EVENT_CALENDAR_ONE_SCHEMA,
  EVENTS_SCHEMA,
  NEWS_SCHEMA,
  SUBEVENTS_SCHEMA,
} from './content/schemasNewsAndEvents';
import VisitorInboxPage from './inbox/VisitorInboxPage';
import AdminLayoutShell from './layout/AdminLayoutShell';
import { buildAdminNavGroups } from './layout/adminNavigationConfig';
import DirectUrlPermissionGuard from './layout/DirectUrlPermissionGuard';
import PlatformSettingsPage from './settings/PlatformSettingsPage';

const ONE_SCREENS = [
  { label: 'Home Page', to: '/admin/cms/home', perm: 'home.view', schema: HOME_ONE_SCHEMA },
  {
    label: 'Brochure',
    to: '/admin/cms/brochure',
    perm: 'brochure.view',
    schema: BROCHURE_ONE_SCHEMA,
  },
  {
    label: 'Medal Stats Config',
    to: '/admin/cms/achievement_medal_stats',
    perm: 'achievement_medal_stats.view',
    schema: ACHIEVEMENT_MEDAL_STATS_ONE_SCHEMA,
  },
  {
    label: 'Event Calendar',
    to: '/admin/cms/event_calendar',
    perm: 'event_calendar.view',
    schema: EVENT_CALENDAR_ONE_SCHEMA,
  },
  {
    label: 'Contact Address',
    to: '/admin/cms/association_address',
    perm: 'association_address.view',
    schema: ASSOCIATION_ADDRESS_ONE_SCHEMA,
  },
  {
    label: 'Map Location',
    to: '/admin/cms/location',
    perm: 'location.view',
    schema: LOCATION_ONE_SCHEMA,
  },
  {
    label: 'Enquiry Form Config',
    to: '/admin/cms/send_enquiry',
    perm: 'send_enquiry.view',
    schema: SEND_ENQUIRY_ONE_SCHEMA,
  },
  {
    label: 'FAQ Question Form',
    to: '/admin/cms/question_form',
    perm: 'question_form.view',
    schema: QUESTION_FORM_ONE_SCHEMA,
  },
];

const CHROME_SCREENS = [
  {
    label: 'Navbar Labels',
    to: '/admin/cms/navbar',
    perm: 'navbar.view',
    schema: {
      ...NAVBAR_ONE_SCHEMA,
      renderExtraSection: (props) => <NavbarRouteLabelsEditor {...props} />,
    },
  },
  {
    label: 'Shared Association Logo',
    to: '/admin/cms/navbar_logo',
    perm: 'navbar_logo.view',
    schema: NAVBAR_LOGO_ONE_SCHEMA,
  },
  {
    label: 'Footer Content',
    to: '/admin/cms/footer',
    perm: 'footer.view',
    schema: FOOTER_ONE_SCHEMA,
  },
];

const MANY_SCREENS = [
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
  { label: 'News Articles', to: '/admin/cms/news', perm: 'news.view', schema: NEWS_SCHEMA },
  {
    label: 'Announcements',
    to: '/admin/cms/announcements',
    perm: 'announcements.view',
    schema: ANNOUNCEMENTS_SCHEMA,
  },
  { label: 'Events', to: '/admin/cms/events', perm: 'events.view', schema: EVENTS_SCHEMA },
  {
    label: 'Sub-Events',
    to: '/admin/cms/subevents',
    perm: 'subevents.view',
    schema: SUBEVENTS_SCHEMA,
  },
  {
    label: 'Achievements',
    to: '/admin/cms/achievements',
    perm: 'achievements.view',
    schema: ACHIEVEMENTS_SCHEMA,
  },
  {
    label: 'Recognitions',
    to: '/admin/cms/recognitions',
    perm: 'recognitions.view',
    schema: RECOGNITIONS_SCHEMA,
  },
  {
    label: 'Spotlights',
    to: '/admin/cms/spotlights',
    perm: 'spotlights.view',
    schema: SPOTLIGHTS_SCHEMA,
  },
  { label: 'Gallery Albums', to: '/admin/cms/albums', perm: 'albums.view', schema: ALBUMS_SCHEMA },
  {
    label: 'Gallery Photos',
    to: '/admin/cms/gallery_photos',
    perm: 'gallery_photos.view',
    schema: GALLERY_PHOTOS_SCHEMA,
  },
  { label: 'FAQs', to: '/admin/cms/faqs', perm: 'faqs.view', schema: FAQS_SCHEMA },
];

const INBOX_SCREENS = [
  {
    word: 'enquiries',
    label: 'Enquiries Inbox',
    to: '/admin/inboxes/enquiries',
    perm: 'enquiries.view',
    subtitle: 'Original messages submitted through the Contact Us page.',
  },
  {
    word: 'questions',
    label: 'FAQ Questions Inbox',
    to: '/admin/inboxes/questions',
    perm: 'questions.view',
    subtitle: 'Original questions submitted from the FAQs Ask-a-Question form.',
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
    cmsItems: [...ONE_SCREENS, ...MANY_SCREENS],
    inboxItems: INBOX_SCREENS,
    chromeItems: CHROME_SCREENS,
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
                {[...ONE_SCREENS, ...CHROME_SCREENS].map(({ schema }) => (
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
                          cmsService={adminCmsService}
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
                      <DirectUrlPermissionGuard currentUser={currentUser} permission={inbox.perm}>
                        <VisitorInboxPage
                          word={inbox.word}
                          title={inbox.label}
                          subtitle={inbox.subtitle}
                          currentUser={currentUser}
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
                  path="settings"
                  element={
                    <DirectUrlPermissionGuard currentUser={currentUser} requirePlatformAdmin>
                      <PlatformSettingsPage />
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
