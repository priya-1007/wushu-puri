import { getPublicStore } from './publicApiStore.js';

export function getDojosPageConfig() {
  const { dojosPageConfig } = getPublicStore();
  return {
    ...dojosPageConfig,
    trainingStandards: [...(dojosPageConfig.trainingStandards || [])],
  };
}

export function getLocalityOptions() {
  const { dojos } = getPublicStore();
  const localities = Array.from(
    new Set(
      (dojos || [])
        .filter((d) => d.isHidden !== true)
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
  const { dojos, dojoCoaches } = getPublicStore();
  const normalizedQuery = query.trim().toLowerCase();

  return (dojos || [])
    .filter((dojo) => dojo.isHidden !== true)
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
      const leadCoach = (dojoCoaches || [])
        .filter((c) => c.trainingCentreId === dojo.id && c.showCoachProfile === true)
        .sort((a, b) => a.displayOrder - b.displayOrder)[0];

      return {
        ...dojo,
        leadCoachName: leadCoach ? leadCoach.coachName : '[Coach Name]',
      };
    });
}

export function getDojoDetailsByIdOrSlug(idOrSlug) {
  if (!idOrSlug) return null;
  const { dojos, dojoCoaches, dojoGalleryItems, dojoTestimonials } = getPublicStore();
  const dojo = (dojos || []).find(
    (item) => item.isHidden !== true && (item.id === idOrSlug || item.slug === idOrSlug),
  );
  if (!dojo) return null;

  const coaches = (dojoCoaches || [])
    .filter((c) => c.trainingCentreId === dojo.id && c.showCoachProfile === true)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const gallery = (dojoGalleryItems || [])
    .filter((g) => g.dojoId === dojo.id && g.isHidden !== true)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const testimonials = (dojoTestimonials || []).filter(
    (t) => t.isHidden !== true && t.dojoId === dojo.id,
  );

  const facilitiesList = Array.isArray(dojo.facilities)
    ? dojo.facilities
    : dojo.facilities
      ? String(dojo.facilities)
          .split(';')
          .map((s) => s.trim())
          .filter(Boolean)
      : [];

  return {
    ...dojo,
    coaches,
    gallery,
    testimonials,
    facilitiesList,
  };
}

export function getDistrictMapConfig() {
  const { dojos, dojosPageConfig } = getPublicStore();
  const mappableDojos = (dojos || [])
    .filter((dojo) => dojo.isHidden !== true && Boolean(dojo.mapCoords))
    .sort((a, b) => a.displayOrder - b.displayOrder);

  return {
    mapSectionHeading: dojosPageConfig.mapSectionHeading,
    showDistrictMap: dojosPageConfig.showDistrictMap,
    dojos: mappableDojos,
  };
}

export function getDojoTestimonials(locality = 'all') {
  const { dojos, dojoTestimonials } = getPublicStore();
  const visibleDojoIds = new Set((dojos || []).filter((d) => d.isHidden !== true).map((d) => d.id));
  const approved = (dojoTestimonials || []).filter(
    (t) => t.isHidden !== true && visibleDojoIds.has(t.dojoId),
  );
  if (locality === 'all') return approved;

  const matchingDojoIds = new Set(
    (dojos || []).filter((d) => d.locationLocality === locality).map((d) => d.id),
  );
  return approved.filter((t) => matchingDojoIds.has(t.dojoId));
}
