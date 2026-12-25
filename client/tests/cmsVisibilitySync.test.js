import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';
import { createServer } from 'vite';
import {
  getDiscoverPuriWushuData,
  getGalleryPreview,
  getHomeTestimonialsSlides,
  getPartnersAndSponsors,
  isHomepageSectionVisible,
} from '../src/services/homeService.js';
import {
  applyPublicDomainPayload,
  hasPublicDomainLoaded,
  invalidatePublicDomains,
  resetPublicStoreForTests,
} from '../src/services/publicApiStore.js';

const CLIENT_ROOT = path.resolve(import.meta.dirname, '..');

test('homepageSections isVisible false is preserved and gates only that section', () => {
  resetPublicStoreForTests();
  assert.equal(isHomepageSectionVisible('partners'), true);

  applyPublicDomainPayload('home', {
    homepageSections: [
      {
        sectionKey: 'partners',
        label: 'Partners & Sponsors',
        isVisible: false,
        order: 12,
        previewLimit: 8,
      },
    ],
    home: {},
    partners: [
      {
        _id: 'p1',
        seedKey: 'partner-visible',
        partnerName: 'Visible Partner',
        displayOrder: 1,
        isHidden: false,
      },
      {
        _id: 'p2',
        seedKey: 'partner-hidden',
        partnerName: 'Hidden Partner',
        displayOrder: 2,
        isHidden: true,
      },
    ],
  });

  assert.equal(isHomepageSectionVisible('partners'), false);
  assert.equal(isHomepageSectionVisible('hero'), true);
  assert.equal(isHomepageSectionVisible('gallery'), true);
  assert.deepEqual(
    getPartnersAndSponsors().items.map((item) => item.id),
    ['partner-visible'],
  );
  const [visiblePartner] = getPartnersAndSponsors().items;
  assert.equal(visiblePartner.partnerName, 'Visible Partner');
  assert.equal('partnerSponsorName' in visiblePartner, false);
  assert.equal('websiteLink' in visiblePartner, false);
  assert.equal('showLogo' in visiblePartner, false);
  resetPublicStoreForTests();
});

test('site-chrome settings homepageSections and re-enabling restore visibility', () => {
  resetPublicStoreForTests();
  applyPublicDomainPayload('site-chrome', {
    settings: {
      homepageSections: [
        {
          sectionKey: 'gallery',
          label: 'Gallery Preview',
          isVisible: false,
          order: 10,
          previewLimit: 2,
        },
      ],
    },
  });
  assert.equal(isHomepageSectionVisible('gallery'), false);

  applyPublicDomainPayload('home', {
    homepageSections: [
      {
        sectionKey: 'gallery',
        label: 'Gallery Preview',
        isVisible: true,
        order: 10,
        previewLimit: 2,
      },
    ],
    home: {},
  });
  assert.equal(isHomepageSectionVisible('gallery'), true);
  resetPublicStoreForTests();
});

test('quickNavCards showCard false is preserved and previewLimit applies', () => {
  resetPublicStoreForTests();
  applyPublicDomainPayload('home', {
    homepageSections: [
      {
        sectionKey: 'quick_nav',
        label: 'Quick Navigation',
        isVisible: true,
        order: 2,
        previewLimit: 1,
      },
      {
        sectionKey: 'testimonials',
        label: 'Testimonials',
        isVisible: true,
        order: 11,
        previewLimit: 2,
      },
    ],
    home: {
      quickNavCards: [
        { id: 'quick-a', cardTitle: 'A', displayOrder: 1, showCard: false },
        { id: 'quick-b', cardTitle: 'B', displayOrder: 2 },
        { id: 'quick-c', cardTitle: 'C', displayOrder: 3 },
        { id: 'quick-d', cardTitle: 'D', displayOrder: 4, isHidden: true },
      ],
      aboutWushuPreview: {},
      wushuPillars: [{ title: 'P1' }, { title: 'P2' }],
    },
    testimonials: [
      { _id: 't1', seedKey: 't1', displayOrder: 1, isHidden: false },
      { _id: 't2', seedKey: 't2', displayOrder: 2, isHidden: true },
      { _id: 't3', seedKey: 't3', displayOrder: 3, isHidden: false },
      { _id: 't4', seedKey: 't4', displayOrder: 4, isHidden: false },
    ],
  });

  const discover = getDiscoverPuriWushuData();
  assert.deepEqual(
    discover.quickCards.map((card) => card.id),
    ['quick-b'],
  );
  const flat = getHomeTestimonialsSlides().flat();
  assert.deepEqual(
    flat.map((item) => item.id),
    ['t1', 't3'],
  );
  resetPublicStoreForTests();
});

test('gallery preview respects previewLimit and does not resurrect fallback albums after API load', () => {
  resetPublicStoreForTests();
  applyPublicDomainPayload('home', {
    homepageSections: [
      {
        sectionKey: 'gallery',
        label: 'Gallery Preview',
        isVisible: true,
        order: 10,
        previewLimit: 1,
      },
    ],
    home: {},
    albums: [
      {
        _id: 'a1',
        seedKey: 'album-one',
        albumTitle: 'One',
        albumDescription: 'd',
        albumCategory: 'Championships',
        coverImage: 'x.webp',
        displayOrder: 1,
        isHidden: false,
      },
      {
        _id: 'a2',
        seedKey: 'album-two',
        albumTitle: 'Two',
        albumDescription: 'd',
        albumCategory: 'Championships',
        coverImage: 'y.webp',
        displayOrder: 2,
        isHidden: false,
      },
    ],
  });
  assert.deepEqual(
    getGalleryPreview().albums.map((a) => a.id),
    ['album-one'],
  );

  applyPublicDomainPayload('home', { homepageSections: [], home: {}, albums: [] });
  assert.deepEqual(getGalleryPreview().albums, []);
  resetPublicStoreForTests();
});

test('invalidatePublicDomains clears loaded state so next sync refetches', () => {
  resetPublicStoreForTests();
  applyPublicDomainPayload('home', { home: {} });
  assert.equal(hasPublicDomainLoaded('home'), true);
  invalidatePublicDomains(['home', 'site-chrome']);
  assert.equal(hasPublicDomainLoaded('home'), false);
  resetPublicStoreForTests();
});

test('HomePage SSR omits hidden partners section and keeps hero', async () => {
  const vite = await createServer({
    root: CLIENT_ROOT,
    logLevel: 'silent',
    server: { middlewareMode: true, hmr: false },
    appType: 'custom',
  });

  try {
    const store = await vite.ssrLoadModule('/src/services/publicApiStore.js');
    store.applyPublicDomainPayload('home', {
      homepageSections: [
        {
          sectionKey: 'partners',
          label: 'Partners & Sponsors',
          isVisible: false,
          order: 12,
          previewLimit: 8,
        },
        {
          sectionKey: 'testimonials',
          label: 'Testimonials',
          isVisible: false,
          order: 11,
          previewLimit: 6,
        },
      ],
      home: {
        hero: {
          heroHeadingPrimary: 'THE SPIRIT OF WUSHU.',
          heroHeadingAccent: 'THE PRIDE OF PURI.',
          primaryButtonLabel: 'Explore',
          primaryButtonDestination: '/about-us',
        },
        galleryPreview: {
          sectionHeading: 'Featured Gallery Albums',
        },
      },
      partners: [
        {
          _id: 'p1',
          seedKey: 'partner-visible',
          partnerName: 'Visible',
          displayOrder: 1,
          isHidden: false,
        },
      ],
      testimonials: [],
    });

    const React = await import('react');
    const { renderToString } = await import('react-dom/server');
    const { MemoryRouter } = await import('react-router-dom');
    const { default: HomePage } = await vite.ssrLoadModule('/src/pages/HomePage.jsx');

    const html = renderToString(
      React.createElement(MemoryRouter, null, React.createElement(HomePage)),
    );
    assert.ok(html.includes('THE SPIRIT OF WUSHU.'));
    assert.equal(html.includes('Our Sponsors'), false);
    assert.equal(html.includes('What Our Athletes'), false);
    assert.ok(html.includes('Featured Gallery Albums'));

    // Re-enabling partners shows live CMS partner card + uploaded logo cleanly
    store.applyPublicDomainPayload('home', {
      homepageSections: [
        {
          sectionKey: 'partners',
          label: 'Partners & Sponsors',
          isVisible: true,
          order: 12,
          previewLimit: 8,
        },
      ],
      home: {
        hero: {
          heroHeadingPrimary: 'THE SPIRIT OF WUSHU.',
          heroHeadingAccent: 'THE PRIDE OF PURI.',
        },
        partnersHeading: 'Our Sponsors & Partners',
      },
      partners: [
        {
          _id: 'p1',
          seedKey: 'partner-visible',
          partnerName: 'Puri Sports Council',
          partnerType: 'Institutional',
          logoImage: 'https://res.cloudinary.com/demo/image/upload/v1/partner.webp',
          logoAlt: 'Puri Sports Council Logo',
          displayOrder: 1,
          isHidden: false,
        },
      ],
    });
    const visibleHtml = renderToString(
      React.createElement(MemoryRouter, null, React.createElement(HomePage)),
    );
    assert.ok(visibleHtml.includes('Our Sponsors'));
    assert.ok(visibleHtml.includes('Puri Sports Council'));
    assert.ok(visibleHtml.includes('https://res.cloudinary.com/demo/image/upload/v1/partner.webp'));
  } finally {
    await vite.close();
  }
});
