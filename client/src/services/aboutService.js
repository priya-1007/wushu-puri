import {
  ABOUT_ASSOCIATION_DATA,
  ABOUT_WUSHU_DATA,
  ASSOCIATION_BROCHURE_DATA,
} from '../data/aboutData.js';
import { ASSOCIATION_MEMBERS } from '../data/associationMembersData.js';

/**
 * About Us page data & organisational hierarchy service.
 */
export function getAssociationProfile() {
  return { ...ABOUT_ASSOCIATION_DATA };
}

export function getAboutWushu() {
  return { ...ABOUT_WUSHU_DATA };
}

export function getBrochureData() {
  return { ...ASSOCIATION_BROCHURE_DATA };
}

/**
 * Resolves a human-readable reporting line for any member record.
 */
export function getSupervisorLabel(member, allMembers = ASSOCIATION_MEMBERS) {
  if (!member) return '';
  if (!member.reportsTo) {
    return member.externalReportingNote || 'Top-Level Executive Role';
  }
  const parent = allMembers.find((m) => m.id === member.reportsTo);
  if (!parent) return 'Executive Council';
  return parent.roleTitle || parent.designation;
}

/**
 * Builds multi-tier organisational hierarchy from reportsTo relationships.
 * Level 1: Top-level nodes (reportsTo === null)
 * Level 2: Core direct reports to Level 1 (Vice President, Secretary, Treasurer)
 * Level 3: Technical, coaching, and executive council members
 */
export function getHierarchyTree() {
  const visible = [...ASSOCIATION_MEMBERS]
    .filter((member) => member.showMemberProfile)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((member) => ({
      ...member,
      reportsToLabel: getSupervisorLabel(member, ASSOCIATION_MEMBERS),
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
