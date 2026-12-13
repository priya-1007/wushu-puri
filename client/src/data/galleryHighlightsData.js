/**
 * Highlighted Gallery slider and masonry tile layout definitions.
 * References canonical records in ALBUM_MEDIA_ITEMS (galleryData.js) by mediaItemId
 * so each photograph path lives in a single place without duplication.
 */
export const FEATURED_GALLERY_SLIDES = [
  {
    mediaItemId: 'comp-1',
    tag: 'Competitions',
    title: 'Taolu Aerial Kick',
    alt: 'Wushu athlete executing high-flying aerial kick',
  },
  {
    mediaItemId: 'comp-4',
    tag: 'Taolu Sword',
    title: 'Jianshu Form Leap',
    alt: 'Taolu competition sword leap',
  },
  {
    mediaItemId: 'comp-5',
    tag: 'Sanda Finals',
    title: 'Sanda Championship Exchange',
    alt: 'Sanda championship bout exchange',
  },
  {
    mediaItemId: 'ach-2',
    tag: 'Podium',
    title: 'State Medal Presentation',
    alt: 'State championship medal presentation',
  },
];

export const GALLERY_MASONRY_TILES = [
  {
    id: 'tile-floor',
    mediaItemId: 'comp-2',
    badge: 'Competitions',
    spanClass: 'md:col-span-7',
  },
  {
    id: 'tile-weapon',
    mediaItemId: 'train-1',
    badge: 'Training',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'tile-sanda',
    mediaItemId: 'comp-3',
    badge: 'Sanda',
    spanClass: 'md:col-span-3',
  },
  {
    id: 'tile-awards',
    mediaItemId: 'ach-1',
    badge: 'Achievements',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'tile-workshop',
    mediaItemId: 'work-1',
    badge: 'Workshops',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'tile-squad',
    mediaItemId: 'train-2',
    badge: 'Team Puri',
    spanClass: 'md:col-span-4',
  },
];
