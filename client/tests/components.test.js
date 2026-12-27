import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { createServer } from 'vite';

/**
 * NOTE: These Node SSR tests load React modules via Vite (`ssrLoadModule`) and render
 * initial static HTML via `renderToStaticMarkup`.
 * They verify initial markup, route rendering, URL deep-link state, Brochure placement,
 * and section content. They do NOT test browser DOM events, useEffect hooks, CSS media
 * queries, or responsive mobile/tablet viewports (covered separately in M11 Task 03).
 */

// Only Navbar.jsx reads `localStorage` synchronously inside useState initialiser during render;
// no window, document, matchMedia, or Observer mocks are needed for initial SSR markup.
if (!globalThis.localStorage) {
  const store = new Map();
  globalThis.localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
  };
}

let viteServer;

const NAMED_ENTITIES = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
};

const decodeHtmlEntities = (text) =>
  text
    .replace(/&([a-z]+);/gi, (full, name) => NAMED_ENTITIES[name.toLowerCase()] ?? full)
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)));

const visibleText = (html) =>
  decodeHtmlEntities(html.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();

const renderRoute = async (modulePath, initialEntry = '/', routePattern = null) => {
  const mod = await viteServer.ssrLoadModule(modulePath);
  const Component = mod.default;

  const element = routePattern
    ? React.createElement(
        Routes,
        null,
        React.createElement(Route, { path: routePattern, element: React.createElement(Component) }),
      )
    : React.createElement(Component);

  return renderToStaticMarkup(
    React.createElement(MemoryRouter, { initialEntries: [initialEntry] }, element),
  );
};

test('All 10 visitor routes, 404 fallback, Brochure rule, and global Navbar/Footer render cleanly via Vite SSR', async (t) => {
  viteServer = await createServer({
    root: process.cwd(),
    server: { middlewareMode: true, hmr: false },
    appType: 'custom',
    logLevel: 'silent',
  });

  const store = await viteServer.ssrLoadModule('/src/services/publicApiStore.js');
  await store.resetPublicStoreForTests({ useBundledDemo: true });

  t.after(async () => {
    store.resetPublicStoreForTests();
    await viteServer.close();
  });

  // Global Navbar & Footer shell
  const navbarHtml = await renderRoute('/src/components/common/Navbar.jsx', '/');
  const navbarText = visibleText(navbarHtml);
  assert.ok(navbarText.includes('Puri District Wushu Association'));
  assert.ok(navbarText.includes('Explore Dojos'));
  assert.ok(navbarText.includes('Join Us'));
  assert.ok(navbarHtml.includes('"/admin"') && navbarText.includes('Admin Login'));

  const footerHtml = await renderRoute('/src/components/common/Footer.jsx', '/');
  const footerText = visibleText(footerHtml);
  assert.ok(footerText.includes('Puri Wushu'));
  assert.ok(footerText.includes('Quick Links'));
  assert.ok(footerHtml.includes('"/admin"') && footerText.includes('Admin Login'));

  // 1. Home ('/') — must include key preview sections and NEVER Brochure
  const homeText = visibleText(await renderRoute('/src/pages/HomePage.jsx', '/'));
  assert.match(homeText, /the spirit of wushu/i);
  assert.ok(homeText.includes('Explore Dojos'));
  assert.ok(homeText.includes('Achievements'));
  assert.ok(homeText.includes('Featured Gallery Albums'));
  assert.equal(homeText.includes('View Brochure'), false);
  assert.equal(homeText.includes('Official Association Brochure'), false);

  // 2. About Us ('/about-us') — includes About Wushu, Hierarchy Tree, and Brochure
  const aboutText = visibleText(await renderRoute('/src/pages/AboutUsPage.jsx', '/about-us'));
  assert.ok(aboutText.includes('Puri District Wushu Association – Brochure'));
  assert.ok(aboutText.includes('View Brochure'));
  assert.ok(aboutText.includes('Mission'));
  assert.ok(aboutText.includes('Vision'));

  const aboutSvc = await viteServer.ssrLoadModule('/src/services/aboutService.js');
  const tree = aboutSvc.getHierarchyTree();
  assert.ok(tree.roots.length >= 1 && tree.levelTwo.length >= 1 && tree.levelThree.length >= 1);

  // 3. Explore Dojos ('/explore-dojos')
  const dojosText = visibleText(
    await renderRoute('/src/pages/ExploreDojosPage.jsx', '/explore-dojos'),
  );
  assert.ok(dojosText.includes('Affiliated Wushu Dojos'));
  assert.ok(dojosText.includes('[Puri Sadar Central Dojo]'));
  assert.ok(dojosText.includes('Find a Dojo Near You'));
  assert.ok(dojosText.includes('Built for Championship Readiness'));

  // 4. Dojo Details Route ('/dojos/:slug') — renders matching dojo detail modal without coach PII
  const dojoDetailText = visibleText(
    await renderRoute(
      '/src/pages/ExploreDojosPage.jsx',
      '/dojos/puri-sadar-central-dojo',
      '/dojos/:slug',
    ),
  );
  assert.ok(dojoDetailText.includes('Coaching & Technical Staff'));
  assert.ok(dojoDetailText.includes('Training Batches'));
  assert.ok(dojoDetailText.includes('Facilities & Gear'));
  assert.equal(dojoDetailText.includes('private@example.org'), false);

  // 5. News ('/news' & '?article=national-camp')
  const newsText = visibleText(await renderRoute('/src/pages/NewsPage.jsx', '/news'));
  assert.ok(newsText.includes('District Updates. Every Victory Shared.'));
  assert.ok(newsText.includes('Puri Contingent Prepares for Odisha State Wushu Championship'));
  const newsModalText = visibleText(
    await renderRoute('/src/pages/NewsPage.jsx', '/news?article=national-camp'),
  );
  assert.ok(
    newsModalText.includes('Several standout medalists from Puri District Wushu Association'),
  );

  // 6. Events ('/events' & '?event=district-championship')
  const eventsText = visibleText(await renderRoute('/src/pages/EventsPage.jsx', '/events'));
  assert.ok(eventsText.includes('Competitions & Camps'));
  assert.ok(eventsText.includes('Upcoming Events & Calendar'));
  assert.ok(eventsText.includes('Workshops & Training Camps'));
  const eventModalText = visibleText(
    await renderRoute('/src/pages/EventsPage.jsx', '/events?event=district-championship'),
  );
  assert.ok(eventModalText.includes('Sub-Events'));

  // 7. Achievements ('/achievements')
  const achievementsText = visibleText(
    await renderRoute('/src/pages/AchievementsPage.jsx', '/achievements'),
  );
  assert.ok(achievementsText.includes('Total Medals'));
  assert.ok(achievementsText.includes('Roll of Honor'));
  assert.ok(achievementsText.includes('Medal Archive'));
  assert.ok(achievementsText.includes('Athlete & Student Spotlights'));
  assert.ok(achievementsText.includes('Official Recognitions & Affiliations'));
  assert.ok(achievementsText.includes('WAO District Unit'));

  // 8. Gallery ('/gallery' & '?album=competitions')
  const galleryText = visibleText(await renderRoute('/src/pages/GalleryPage.jsx', '/gallery'));
  assert.ok(galleryText.includes('Moments in Motion'));
  assert.ok(galleryText.includes('Photo Collection'));
  assert.ok(galleryText.includes('Browse Complete Albums'));
  assert.ok(galleryText.includes('Video Highlights'));
  const albumModalText = visibleText(
    await renderRoute('/src/pages/GalleryPage.jsx', '/gallery?album=competitions'),
  );
  assert.ok(albumModalText.includes('Competitions Gallery'));

  // 9. FAQs ('/faqs')
  const faqsText = visibleText(await renderRoute('/src/pages/FaqsPage.jsx', '/faqs'));
  assert.ok(faqsText.includes('Frequently Asked Questions'));
  assert.ok(faqsText.includes('How can I join Wushu training in Puri district?'));
  assert.ok(faqsText.includes('Ask a Question'));
  assert.ok(faqsText.includes('Submit Question'));

  // 10. Contact Us ('/contact-us')
  const contactText = visibleText(await renderRoute('/src/pages/ContactUsPage.jsx', '/contact-us'));
  assert.ok(contactText.includes('Connect With Puri Wushu'));
  assert.ok(contactText.includes('Association Contact Details'));
  assert.ok(contactText.includes('Enquiry Form'));
  assert.ok(contactText.includes('Phone Number (10 digits)'));
  assert.ok(contactText.includes('Puri District Headquarters'));

  // 11. 404 Fallback ('*')
  const notFoundText = visibleText(await renderRoute('/src/pages/NotFoundPage.jsx', '/unknown'));
  assert.ok(notFoundText.includes('404'));
  assert.ok(notFoundText.includes('Page Not Found'));
  assert.ok(notFoundText.includes('Back to Home'));

  // SiteImage lazy/eager behavior check
  const siteImageMod = await viteServer.ssrLoadModule('/src/components/common/SiteImage.jsx');
  const SiteImage = siteImageMod.default;
  const lazyHtml = renderToStaticMarkup(
    React.createElement(SiteImage, {
      imagePath: 'gallery/taolu-competition-floor.webp',
      alt: 'Lazy test',
      width: 800,
      height: 600,
    }),
  );
  assert.ok(lazyHtml.includes('loading="lazy"'));
  assert.ok(lazyHtml.includes('decoding="async"'));
  assert.ok(lazyHtml.includes('src="/images/gallery/taolu-competition-floor.webp"'));
  assert.equal(lazyHtml.includes('fetchpriority="high"'), false);

  const eagerHtml = renderToStaticMarkup(
    React.createElement(SiteImage, {
      imagePath: 'home/hero-golden-duel-motion.webp',
      alt: 'Hero test',
      priority: true,
    }),
  );
  assert.ok(eagerHtml.includes('loading="eager"'));
  assert.ok(eagerHtml.includes('decoding="async"'));
  assert.match(eagerHtml, /fetchpriority="high"/i);
});
