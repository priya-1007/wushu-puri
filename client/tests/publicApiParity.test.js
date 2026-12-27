import assert from 'node:assert/strict';
import test from 'node:test';
import { getAssociationProfile } from '../src/services/aboutService.js';
import {
  calculateMedalStatistics,
  getArchiveFilterOptions,
  getPublishedAchievements,
} from '../src/services/achievementService.js';
import {
  getCalendarMonthData,
  getUpcomingEvents,
  getVisibleEvents,
} from '../src/services/eventService.js';
import {
  applyPublicDomainPayload,
  resetPublicStoreForTests,
} from '../src/services/publicApiStore.js';
import { getFooterData, getLiveUpdates, getNavbarData } from '../src/services/siteService.js';

test('About Us automatically calculates visible Dojos and Coaches counts without [XX+] placeholders', async () => {
  await resetPublicStoreForTests({ useBundledDemo: true });
  const initialProfile = getAssociationProfile();
  const initialDojos = initialProfile.profileStats.find((s) => s.label === 'Dojos')?.value;
  const initialCoaches = initialProfile.profileStats.find((s) => s.label === 'Coaches')?.value;
  assert.equal(initialDojos, '4');
  assert.equal(initialCoaches, '8');

  applyPublicDomainPayload('dojos', {
    dojos: [
      {
        _id: 'd1',
        slug: 'puri-stadium',
        centreName: 'Puri Stadium',
        isHidden: false,
        coaches: [{ coachName: 'Coach 1' }, { coachName: 'Coach 2' }],
      },
      {
        _id: 'd2',
        slug: 'hidden-dojo',
        centreName: 'Hidden',
        isHidden: true,
        coaches: [{ coachName: 'Hidden Coach' }],
      },
    ],
    stats: { affiliatedDojosCount: 1, certifiedCoachesCount: 2 },
  });

  const updatedProfile = getAssociationProfile();
  assert.equal(updatedProfile.profileStats.find((s) => s.label === 'Dojos')?.value, '1');
  assert.equal(updatedProfile.profileStats.find((s) => s.label === 'Coaches')?.value, '2');
});

test('API hydration updates Navbar/Footer shared sources, Calendar ISO plots, and Achievement stats safely', () => {
  resetPublicStoreForTests();

  applyPublicDomainPayload('site-chrome', {
    navbarLogo: {
      imageUrl: 'https://res.cloudinary.com/demo/image/upload/logo.webp',
      imageAlt: 'PWSA Logo',
      organizationName: 'Puri Wushu',
    },
    navbar: {
      navigationItems: [{ label: 'Home', to: '/', displayOrder: 1 }],
    },
    footer: {
      footerAssociationSummary: 'District Unit',
      formattedAddress: 'Puri Stadium Road, Puri',
      phoneAndEmailList: [{ emailAddress: 'office@puriwushu.org', displayOrder: 1 }],
    },
    liveUpdates: [
      { _id: 'lu1', title: 'Visible DB Ticker', category: 'News', isHidden: false },
      { _id: 'lu2', title: 'Hidden DB Ticker', category: 'News', isHidden: true },
    ],
  });

  const navbar = getNavbarData();
  const footer = getFooterData();
  assert.equal(navbar.associationLogo, 'https://res.cloudinary.com/demo/image/upload/logo.webp');
  assert.equal(footer.footerLogo, navbar.associationLogo);
  assert.equal(footer.quickLinks.length, 1);

  applyPublicDomainPayload('events', {
    events: [
      {
        _id: 'ev1',
        seedKey: 'state-open',
        eventName: 'State Open',
        startDate: '2026-12-20T00:00:00.000Z',
        endDate: '2026-12-21T00:00:00.000Z',
        eventStatus: 'Upcoming',
        isHidden: false,
      },
      {
        _id: 'ev2',
        seedKey: 'hidden-meet',
        eventName: 'Hidden Meet',
        startDate: '2026-12-22T00:00:00.000Z',
        endDate: '2026-12-22T00:00:00.000Z',
        eventStatus: 'Upcoming',
        isHidden: true,
      },
    ],
  });

  const decCalendar = getCalendarMonthData(2026, 11);
  assert.equal(decCalendar.eventsInMonth.length, 1);
  assert.equal(decCalendar.eventsInMonth[0].eventName, 'State Open');

  applyPublicDomainPayload('achievements', {
    achievements: [
      {
        _id: 'a1',
        achievementTitle: 'Gold Changquan',
        athleteDisplayName: 'Aarav',
        competitionName: 'Odisha Open',
        achievementCategory: 'State',
        ageCategory: 'Senior',
        medalType: 'Gold',
        disciplineType: 'Taolu',
        competitionDate: '2026-08-15T00:00:00.000Z',
        relatedEventId: 'ev1',
        guardianConsentConfirmed: true,
        isHidden: false,
      },
      {
        _id: 'a2',
        achievementTitle: 'Hidden Silver',
        athleteDisplayName: 'Private Minor',
        competitionName: 'Odisha Open',
        achievementCategory: 'State',
        ageCategory: 'Sub-Junior',
        medalType: 'Silver',
        disciplineType: 'Sanda',
        competitionDate: '2026-08-15T00:00:00.000Z',
        guardianConsentConfirmed: false,
        isHidden: false,
      },
    ],
  });

  const visibleAchievements = getPublishedAchievements();
  assert.equal(visibleAchievements.length, 1);
  assert.equal(calculateMedalStatistics().totalMedals, 1);
  assert.equal(getArchiveFilterOptions().tournaments[0].value, 'ev1');
  assert.equal(
    getLiveUpdates().some((item) => item.text === 'Hidden DB Ticker'),
    false,
  );

  resetPublicStoreForTests();
});

test('Fix 11: client event normalizer derives past/upcoming from endDate/server timeframe while preserving Cancelled', () => {
  resetPublicStoreForTests();
  applyPublicDomainPayload('events', {
    events: [
      {
        _id: 'past-1',
        eventName: 'Archived 2023 Meet',
        startDate: '2023-02-01T00:00:00.000Z',
        endDate: '2023-02-03T00:00:00.000Z',
        eventStatus: 'Upcoming',
        isHidden: false,
      },
      {
        _id: 'future-cancelled',
        eventName: 'Cancelled Seminar',
        startDate: '2099-06-10T00:00:00.000Z',
        endDate: '2099-06-12T00:00:00.000Z',
        eventStatus: 'Cancelled',
        isHidden: false,
      },
    ],
  });

  assert.equal(
    getVisibleEvents({ timeframe: 'Past' })
      .map((e) => e.id)
      .includes('past-1'),
    true,
  );
  assert.equal(
    getUpcomingEvents().some((e) => e.id === 'past-1'),
    false,
  );
  const cancelled = getUpcomingEvents().find((e) => e.id === 'future-cancelled');
  assert.equal(cancelled?.eventStatus, 'Cancelled');
  resetPublicStoreForTests();
});
