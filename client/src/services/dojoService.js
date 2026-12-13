import {
  DOJO_COACHES,
  DOJO_GALLERY_ITEMS,
  DOJO_TESTIMONIALS,
} from '../data/dojoCoachesAndMediaData.js';
import { DOJOS_PAGE_CONFIG, DOJO_RECORDS } from '../data/dojosData.js';
import { sanitizePublicCoachRecord } from './publicRecordPrivacyFilter.js';

/**
 * Explore Dojos service managing directory search, locality filters, map pins,
 * privacy-safe coach profiles, dojo gallery items, and approved testimonials.
 */
export function getDojosPageConfig() {
  return {
    ...DOJOS_PAGE_CONFIG,
    trainingStandards: [...(DOJOS_PAGE_CONFIG.trainingStandards || [])],
  };
}

export function getLocalityOptions() {
  const localities = Array.from(
    new Set(
      DOJO_RECORDS.filter((d) => d.publishListing)
        .sort((a, b) => a.displayOrder - b.displayOrder)
        .map((d) => d.locationLocality),
    ),
  );
  return [
    { value: 'all', label: 'All Centres' },
    ...localities.map((l) => ({ value: l, label: l })),
  ];
}

export function getPublishedDojos({ locality = 'all', query = '' } = {}) {
  const normalizedQuery = query.trim().toLowerCase();

  return DOJO_RECORDS.filter((dojo) => dojo.publishListing)
    .filter((dojo) => (locality === 'all' ? true : dojo.locationLocality === locality))
    .filter((dojo) => {
      if (!normalizedQuery) return true;
      const haystack = [
        dojo.centreName,
        dojo.shortOverview,
        dojo.address,
        dojo.locationLocality,
        dojo.searchKeywords,
        dojo.disciplinesBadge,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    })
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((dojo) => {
      const leadCoach = DOJO_COACHES.filter((c) => c.trainingCentreId === dojo.id)
        .map(sanitizePublicCoachRecord)
        .filter(Boolean)
        .sort((a, b) => a.displayOrder - b.displayOrder)[0];

      return {
        ...dojo,
        leadCoachName: leadCoach ? leadCoach.coachName : '[Coach Name]',
      };
    });
}

export function getDojoDetailsByIdOrSlug(idOrSlug) {
  if (!idOrSlug) return null;
  const dojo = DOJO_RECORDS.find(
    (item) => item.publishListing && (item.id === idOrSlug || item.slug === idOrSlug),
  );
  if (!dojo) return null;

  const coaches = DOJO_COACHES.filter((c) => c.trainingCentreId === dojo.id)
    .map(sanitizePublicCoachRecord)
    .filter(Boolean)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const gallery = DOJO_GALLERY_ITEMS.filter((g) => g.dojoId === dojo.id).sort(
    (a, b) => a.displayOrder - b.displayOrder,
  );

  const testimonials = DOJO_TESTIMONIALS.filter(
    (t) => t.approvedForPublication && t.dojoId === dojo.id,
  );

  return {
    ...dojo,
    coaches,
    gallery,
    testimonials,
    facilitiesList: dojo.facilities
      ? dojo.facilities
          .split(';')
          .map((s) => s.trim())
          .filter(Boolean)
      : [],
  };
}

export function getDistrictMapConfig() {
  const mappableDojos = DOJO_RECORDS.filter(
    (dojo) => dojo.publishListing && dojo.showOnDistrictMap,
  ).sort((a, b) => a.displayOrder - b.displayOrder);

  return {
    mapSectionHeading: DOJOS_PAGE_CONFIG.mapSectionHeading,
    showDistrictMap: DOJOS_PAGE_CONFIG.showDistrictMap,
    dojos: mappableDojos,
  };
}

export function getDojoTestimonials(locality = 'all') {
  const approved = DOJO_TESTIMONIALS.filter((t) => t.approvedForPublication);
  if (locality === 'all') return approved;

  const matchingDojoIds = new Set(
    DOJO_RECORDS.filter((d) => d.locationLocality === locality).map((d) => d.id),
  );
  return approved.filter((t) => matchingDojoIds.has(t.dojoId));
}

export function getFeaturedDojosPreview(limit = 3) {
  return DOJO_RECORDS.filter((d) => d.publishListing && (d.showOnHomepage || d.featuredOnDirectory))
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .slice(0, limit);
}
