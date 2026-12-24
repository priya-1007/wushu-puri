import { getPublishedDojos } from './dojoService.js';
import { getPublicStore } from './publicApiStore.js';

/**
 * About Us page data & organisational hierarchy service.
 * Live Dojos and Coaches counts automatically compute from visible directory records.
 */
export function getAssociationProfile() {
  const { aboutAssociation, dojoCoaches, siteStats } = getPublicStore();
  const visibleDojos = getPublishedDojos();
  const visibleDojoIds = new Set(visibleDojos.map((d) => d.id));
  const dojosCount = siteStats?.affiliatedDojosCount ?? visibleDojos.length;
  const coachesCount =
    siteStats?.certifiedCoachesCount ??
    (dojoCoaches || []).filter(
      (c) => c.showCoachProfile !== false && visibleDojoIds.has(c.trainingCentreId),
    ).length;

  const profileStats = (aboutAssociation.profileStats || []).map((stat) => {
    if (stat.label === 'Dojos') {
      return { ...stat, value: String(dojosCount) };
    }
    if (stat.label === 'Coaches') {
      return { ...stat, value: String(coachesCount) };
    }
    return stat;
  });

  return {
    ...aboutAssociation,
    profileStats,
  };
}

export function getAboutWushu() {
  return { ...getPublicStore().aboutWushu };
}

export function getBrochureData() {
  return { ...getPublicStore().brochure };
}

export function getSupervisorLabel(member, allMembers = getPublicStore().members) {
  if (!member) return '';
  if (!member.reportsTo) {
    return member.externalReportingNote || 'Top-Level Executive Role';
  }
  const parent = allMembers.find((m) => m.id === member.reportsTo);
  if (!parent) return 'Executive Council';
  return parent.roleTitle || parent.designation;
}

export function getHierarchyTree() {
  const allMembers = getPublicStore().members || [];
  const sortedVisible = allMembers
    .filter((member) => member.showMemberProfile !== false)
    .sort((a, b) => a.displayOrder - b.displayOrder);
  const visible = sortedVisible.map((member) => ({
    ...member,
    reportsToLabel: getSupervisorLabel(member, sortedVisible),
  }));

  const roots = visible.filter((m) => !m.reportsTo);
  const rootIds = new Set(roots.map((r) => r.id));

  const coreRoles = new Set(['Vice President', 'Secretary', 'Treasurer']);
  const levelTwo = visible.filter(
    (m) =>
      m.reportsTo &&
      rootIds.has(m.reportsTo) &&
      coreRoles.has(m.designation) &&
      m.displayOrder <= 4,
  );
  const levelTwoIds = new Set(levelTwo.map((m) => m.id));

  const levelThree = visible.filter((m) => !rootIds.has(m.id) && !levelTwoIds.has(m.id));

  return {
    roots,
    levelTwo,
    levelThree,
    allVisibleMembers: visible,
  };
}
