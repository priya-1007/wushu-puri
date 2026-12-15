import { hasAdminPermission } from '../../../services/adminAccessService.js';

const filterItems = (user, items) =>
  items.filter((item) =>
    item.platformAdminOnly ? Boolean(user?.isPlatformAdmin) : hasAdminPermission(user, item.perm),
  );

/**
 * Builds permission-filtered sidebar groups; My Account is always present for authenticated users.
 */
export function buildAdminNavGroups(
  user,
  { cmsItems = [], inboxItems = [], chromeItems = [] } = {},
) {
  const groups = [];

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
    ]);
    groups.push({ heading: 'Platform Admin', items: platformItems });
  }

  groups.push({
    heading: 'Account',
    items: [{ label: 'My Account', to: '/admin/my-account', end: true }],
  });

  return groups;
}
