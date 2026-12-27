import { hasAdminPermission } from '../../../services/adminAccessService.js';

const filterItems = (user, items) =>
  items.filter((item) =>
    item.platformAdminOnly ? Boolean(user?.isPlatformAdmin) : hasAdminPermission(user, item.perm),
  );

/**
 * Builds permission-filtered sidebar groups; Dashboard & My Account are always available when signed in.
 */
export function buildAdminNavGroups(
  user,
  { cmsItems = [], inboxItems = [], chromeItems = [] } = {},
) {
  const groups = [
    {
      heading: 'Overview',
      items: [{ label: 'Dashboard', to: '/admin', end: true }],
    },
  ];

  const visibleCms = filterItems(user, cmsItems);
  if (visibleCms.length > 0) {
    groups.push({ heading: 'Website Content', items: visibleCms });
  }

  const visibleInbox = filterItems(user, inboxItems);
  if (visibleInbox.length > 0) {
    groups.push({ heading: 'Messages from Visitors', items: visibleInbox });
  }

  const visibleChrome = filterItems(user, chromeItems);
  if (visibleChrome.length > 0) {
    groups.push({ heading: 'Navbar, Logo & Footer', items: visibleChrome });
  }

  const accessItems = filterItems(user, [
    { label: 'Roles', to: '/admin/roles', perm: 'roles.view' },
    { label: 'Users', to: '/admin/users', perm: 'users.view' },
  ]);
  if (accessItems.length > 0) {
    groups.push({ heading: 'Users & Roles', items: accessItems });
  }

  if (user?.isPlatformAdmin) {
    const platformItems = filterItems(user, [
      { label: 'Website Settings', to: '/admin/settings', platformAdminOnly: true },
      { label: 'Audit Log', to: '/admin/audit-log', platformAdminOnly: true },
    ]);
    groups.push({ heading: 'Platform Admin', items: platformItems });
  }

  groups.push({
    heading: 'Account',
    items: [{ label: 'My Account', to: '/admin/my-account', end: true }],
  });

  return groups;
}
