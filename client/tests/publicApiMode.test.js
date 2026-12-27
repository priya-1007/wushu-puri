import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { createServer } from 'vite';
import {
  getApiConfig,
  isLocalDemoMode,
  setDataSourceModeForTests,
} from '../src/services/apiClient.js';
import { getAboutAssociationPreview, getHomeHero } from '../src/services/homeService.js';
import {
  applyPublicDomainPayload,
  getPublicDomainError,
  getPublicStore,
  hasPublicDomainLoaded,
  resetPublicStoreForTests,
  syncPublicDomain,
} from '../src/services/publicApiStore.js';
import { getFooterData } from '../src/services/siteService.js';

const CLIENT_ROOT = path.resolve(import.meta.dirname, '..');

test('Fix 10: API mode is default and publicStore starts empty without bundled demo data', () => {
  setDataSourceModeForTests(null);
  resetPublicStoreForTests();

  assert.equal(getApiConfig().dataSourceMode, 'api');
  assert.equal(isLocalDemoMode(), false);
  assert.equal(getHomeHero().heroHeadingPrimary, undefined);
  assert.equal(getPublicStore().news.length, 0);
  assert.equal(getPublicStore().albums.length, 0);
  assert.equal(getPublicStore().members.length, 0);
});

test('Fix 10: applyPublicDomainPayload builds purely from API response without merging bundled fields', () => {
  resetPublicStoreForTests();

  applyPublicDomainPayload('home', {
    home: {
      hero: { heroHeadingPrimary: 'Custom Live Headline' },
      aboutPreview: { sectionTitle: 'Live About Title' },
    },
  });

  const hero = getHomeHero();
  assert.equal(hero.heroHeadingPrimary, 'Custom Live Headline');
  assert.equal(hero.heroHeadingAccent, undefined);
  assert.equal(hero.supportingStatement, undefined);

  const aboutPreview = getAboutAssociationPreview();
  assert.equal(aboutPreview.sectionTitle, 'Live About Title');
  assert.equal(aboutPreview.overviewSummary, undefined);

  // Overwriting home again with cleared hero leaves heroHeadingPrimary undefined
  applyPublicDomainPayload('home', { home: {} });
  assert.equal(getHomeHero().heroHeadingPrimary, undefined);

  applyPublicDomainPayload('site-chrome', {
    navbarLogo: { organizationName: 'Live Puri Unit' },
    navbar: { navigationItems: [{ label: 'News', to: '/news', displayOrder: 1 }] },
    footer: { footerAssociationSummary: 'Official Footer Summary' },
  });
  const footer = getFooterData();
  assert.equal(footer.organizationName, 'Live Puri Unit');
  assert.equal(footer.quickLinks.length, 1);
  assert.equal(footer.footerAssociationSummary, 'Official Footer Summary');
  assert.equal(footer.footerContactLines.length, 0);

  resetPublicStoreForTests();
});

test('Fix 10: syncPublicDomain records error on failure, clears on retry, and PublicLoadError shows retry UI', async () => {
  resetPublicStoreForTests();
  const prevFetch = globalThis.fetch;

  let shouldFail = true;
  globalThis.fetch = async () => {
    if (shouldFail) {
      return { ok: false, status: 503, text: async () => 'Service unavailable' };
    }
    return {
      ok: true,
      status: 200,
      json: async () => ({
        home: { hero: { heroHeadingPrimary: 'Recovered Headline' } },
      }),
    };
  };

  const vite = await createServer({
    root: CLIENT_ROOT,
    logLevel: 'silent',
    server: { middlewareMode: true, hmr: false },
    appType: 'custom',
  });

  try {
    await syncPublicDomain('home', { force: true });
    assert.equal(hasPublicDomainLoaded('home'), false);
    assert.ok(getPublicDomainError('home'));

    const { default: PublicLoadError } = await vite.ssrLoadModule(
      '/src/components/common/PublicLoadError.jsx',
    );
    const errorHtml = renderToStaticMarkup(
      React.createElement(PublicLoadError, { onRetry: () => {} }),
    );
    assert.ok(
      errorHtml.includes('Couldn&#x27;t load the latest content') ||
        errorHtml.includes("Couldn't load the latest content"),
    );
    assert.ok(errorHtml.includes('Try again'));

    shouldFail = false;
    await syncPublicDomain('home', { force: true });
    assert.equal(hasPublicDomainLoaded('home'), true);
    assert.equal(getPublicDomainError('home'), null);
    assert.equal(getHomeHero().heroHeadingPrimary, 'Recovered Headline');
  } finally {
    await vite.close();
    globalThis.fetch = prevFetch;
    resetPublicStoreForTests();
  }
});

test('Fix 10: AppShell SSR renders loading state in API mode rather than bundled fallback copy', async () => {
  if (!globalThis.localStorage) {
    const store = new Map();
    globalThis.localStorage = {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k),
    };
  }

  const vite = await createServer({
    root: CLIENT_ROOT,
    logLevel: 'silent',
    server: { middlewareMode: true, hmr: false },
    appType: 'custom',
  });

  try {
    const store = await vite.ssrLoadModule('/src/services/publicApiStore.js');
    store.resetPublicStoreForTests();
    const { default: PublicAppShell } = await vite.ssrLoadModule('/src/PublicAppShell.jsx');
    const html = renderToStaticMarkup(
      React.createElement(
        MemoryRouter,
        { initialEntries: ['/'] },
        React.createElement(PublicAppShell),
      ),
    );
    assert.ok(html.includes('Loading page...'));
    assert.equal(html.includes('THE SPIRIT OF WUSHU.'), false);
  } finally {
    await vite.close();
  }
});

test('applyPublicDomainPayload hydrates pageHeader hero configs across all 8 sub-pages', () => {
  resetPublicStoreForTests();
  try {
    applyPublicDomainPayload('about', {
      pageHeader: {
        headingPrimary: 'ABOUT',
        headingAccent: 'US',
        subtitle: 'About district association.',
        heroImage: 'about/hero-squad-formation.webp',
        heroImageAlt: 'Squad',
      },
    });
    applyPublicDomainPayload('dojos', {
      pageHeader: {
        headingPrimary: 'EXPLORE',
        headingAccent: 'DOJOS',
        subtitle: 'Find a training centre.',
        heroImage: 'dojos/hero.webp',
        heroImageAlt: 'Dojo mat',
      },
      dojos: [],
    });
    applyPublicDomainPayload('news', {
      pageHeader: {
        headingPrimary: 'LATEST',
        headingAccent: 'NEWS',
        subtitle: 'News updates.',
        heroImage: 'news/hero.webp',
        heroImageAlt: 'News photo',
      },
      news: [],
      announcements: [],
    });
    applyPublicDomainPayload('events', {
      pageHeader: {
        headingPrimary: 'DISTRICT',
        headingAccent: 'EVENTS',
        subtitle: 'Upcoming tournaments.',
        heroImage: 'events/hero-championship-arena.webp',
        heroImageAlt: 'Arena',
      },
      events: [],
    });
    applyPublicDomainPayload('achievements', {
      pageHeader: {
        headingPrimary: 'PRIDE OF',
        headingAccent: 'PURI',
        subtitle: 'Medals and honours.',
        heroImage: 'achievements/hero-podium-celebration.webp',
        heroImageAlt: 'Podium',
      },
      achievements: [],
    });
    applyPublicDomainPayload('gallery', {
      pageHeader: {
        headingPrimary: 'MEDIA',
        headingAccent: 'GALLERY',
        subtitle: 'Photos from championships.',
        heroImage: 'gallery/hero.webp',
        heroImageAlt: 'Gallery backdrop',
      },
      albums: [
        { _id: 'a1', seedKey: 'album-1', albumTitle: 'Camp Album', coverImage: 'gallery/c1.webp' },
      ],
      photos: [
        {
          _id: 'p1',
          parentAlbumId: 'a1',
          mediaTitle: 'Opening March',
          photographFile: 'gallery/p1.webp',
          alternativeText: 'Opening march photo',
        },
      ],
    });
    applyPublicDomainPayload('contact', {
      pageHeader: {
        headingPrimary: 'CONTACT',
        headingAccent: 'US',
        subtitle: 'Reach our office.',
        heroImage: 'contact/hero.webp',
        heroImageAlt: 'Contact hall',
      },
      associationAddress: {
        officeAssociationDisplayName: 'Puri District Wushu Association',
        officeHours: 'Mon-Sat 6 AM - 8 PM',
      },
    });
    applyPublicDomainPayload('faqs', {
      pageHeader: {
        headingPrimary: 'FREQUENTLY',
        headingAccent: 'ASKED',
        eyebrow: 'Help Desk',
        subtitle: 'Common questions.',
        heroImage: 'about/coastal-sunset-training.webp',
        heroImageAlt: 'Sunset practice',
      },
      faqs: [],
    });

    const s = getPublicStore();
    assert.equal(s.aboutAssociation.headingPrimary, 'ABOUT');
    assert.equal(s.aboutAssociation.heroImage, 'about/hero-squad-formation.webp');
    assert.equal(s.dojosPageConfig.headingPrimary, 'EXPLORE');
    assert.equal(s.dojosPageConfig.heroImage, 'dojos/hero.webp');
    assert.equal(s.newsHeroConfig.headingPrimary, 'LATEST');
    assert.equal(s.newsHeroConfig.heroImage, 'news/hero.webp');
    assert.equal(s.eventsHeroConfig.headingPrimary, 'DISTRICT');
    assert.equal(s.eventsHeroConfig.heroImage, 'events/hero-championship-arena.webp');
    assert.equal(s.achievementsHeroConfig.headingPrimary, 'PRIDE OF');
    assert.equal(s.achievementsHeroConfig.heroImage, 'achievements/hero-podium-celebration.webp');
    assert.equal(s.galleryHeroConfig.headingPrimary, 'MEDIA');
    assert.equal(s.galleryHeroConfig.heroImage, 'gallery/hero.webp');
    assert.equal(s.galleryHeroConfig.sliderOne.length, 1);
    assert.equal(s.contactInfo.headingPrimary, 'CONTACT');
    assert.equal(s.contactInfo.heroImage, 'contact/hero.webp');
    assert.equal(s.contactInfo.officeHours, 'Mon-Sat 6 AM - 8 PM');
    assert.equal(s.faqHeroConfig.headingPrimary, 'FREQUENTLY');
    assert.equal(s.faqHeroConfig.eyebrow, 'Help Desk');
    assert.equal(s.faqHeroConfig.heroImage, 'about/coastal-sunset-training.webp');
  } finally {
    resetPublicStoreForTests();
  }
});

test('GalleryPage SSR renders cleanly when API pageHeader omits sliderOne/sliderTwo', async () => {
  if (!globalThis.localStorage) {
    const store = new Map();
    globalThis.localStorage = {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k),
    };
  }

  const vite = await createServer({
    root: CLIENT_ROOT,
    logLevel: 'silent',
    server: { middlewareMode: true, hmr: false },
    appType: 'custom',
  });

  try {
    const store = await vite.ssrLoadModule('/src/services/publicApiStore.js');
    store.resetPublicStoreForTests();
    store.applyPublicDomainPayload('gallery', {
      pageHeader: {
        headingPrimary: 'GALLERY',
        headingAccent: 'HIGHLIGHT',
        subtitle: 'District photo archive.',
        heroImage: 'gallery/hero.webp',
        heroImageAlt: 'Gallery Hero',
      },
      albums: [],
      photos: [],
    });
    // Mark loaded via stubbed sync path isn't needed if GalleryHeroSection renders from getGalleryHero()
    const GalleryHeroSection = (
      await vite.ssrLoadModule('/src/features/gallery/components/GalleryHeroSection.jsx')
    ).default;
    const { getGalleryHeroConfig } = await vite.ssrLoadModule('/src/services/galleryService.js');
    const html = renderToStaticMarkup(
      React.createElement(
        MemoryRouter,
        null,
        React.createElement(GalleryHeroSection, { hero: getGalleryHeroConfig() }),
      ),
    );
    assert.ok(html.includes('GALLERY'));
    assert.ok(html.includes('HIGHLIGHT'));
    assert.ok(html.includes('District photo archive.'));
  } finally {
    await vite.close();
  }
});

test('All 9 public pages SSR render without crashing under sparse API payloads', async () => {
  if (!globalThis.localStorage) {
    const map = new Map();
    globalThis.localStorage = {
      getItem: (k) => (map.has(k) ? map.get(k) : null),
      setItem: (k, v) => map.set(k, String(v)),
      removeItem: (k) => map.delete(k),
    };
  }
  const vite = await createServer({
    root: CLIENT_ROOT,
    logLevel: 'silent',
    server: { middlewareMode: true, hmr: false },
    appType: 'custom',
  });
  try {
    const store = await vite.ssrLoadModule('/src/services/publicApiStore.js');
    store.resetPublicStoreForTests();
    store.applyPublicDomainPayload('site-chrome', {
      navbarLogo: {},
      navbar: {},
      footer: {},
      liveUpdates: [],
    });
    store.applyPublicDomainPayload('home', {
      home: {},
      brochure: {},
      liveUpdates: [],
      news: [],
      events: [],
      dojos: [],
      achievements: [],
      albums: [],
      testimonials: [],
      partners: [],
      faqs: [],
      homepageSections: [],
    });
    store.applyPublicDomainPayload('about', {
      pageHeader: { headingPrimary: 'ABOUT', headingAccent: 'US' },
      members: [],
    });
    store.applyPublicDomainPayload('dojos', {
      pageHeader: { headingPrimary: 'DOJOS', headingAccent: 'PURI' },
      dojos: [],
    });
    store.applyPublicDomainPayload('news', {
      pageHeader: { headingPrimary: 'NEWS', headingAccent: 'FEED' },
      news: [],
      announcements: [],
    });
    store.applyPublicDomainPayload('events', {
      pageHeader: { headingPrimary: 'EVENTS', headingAccent: '2026' },
      events: [],
    });
    store.applyPublicDomainPayload('achievements', {
      pageHeader: { headingPrimary: 'PRIDE', headingAccent: 'PURI' },
      achievements: [],
    });
    store.applyPublicDomainPayload('gallery', {
      pageHeader: { headingPrimary: 'GALLERY', headingAccent: 'MEDIA' },
      albums: [],
      photos: [],
    });
    store.applyPublicDomainPayload('contact', {
      pageHeader: { headingPrimary: 'CONTACT', headingAccent: 'US' },
    });
    store.applyPublicDomainPayload('faqs', {
      pageHeader: { headingPrimary: 'FAQS', headingAccent: 'HELP' },
      faqs: [],
    });
    for (const [route, mod] of [
      ['/', '/src/pages/HomePage.jsx'],
      ['/about-us', '/src/pages/AboutUsPage.jsx'],
      ['/news', '/src/pages/NewsPage.jsx'],
      ['/events', '/src/pages/EventsPage.jsx'],
      ['/achievements', '/src/pages/AchievementsPage.jsx'],
      ['/gallery', '/src/pages/GalleryPage.jsx'],
      ['/explore-dojos', '/src/pages/ExploreDojosPage.jsx'],
      ['/faqs', '/src/pages/FaqsPage.jsx'],
      ['/contact-us', '/src/pages/ContactUsPage.jsx'],
    ]) {
      const Page = (await vite.ssrLoadModule(mod)).default;
      const html = renderToStaticMarkup(
        React.createElement(MemoryRouter, { initialEntries: [route] }, React.createElement(Page)),
      );
      assert.ok(html.length > 500, `${route} rendered empty`);
    }
  } finally {
    await vite.close();
  }
});
