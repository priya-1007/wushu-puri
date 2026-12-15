import assert from 'node:assert/strict';
import test from 'node:test';
import { buildSeedDatasets } from '../src/scripts/buildSeedDatasets.js';
import { seedPlatformAdminAccount, seedWebsiteContent } from '../src/services/seedService.js';

const createMemoryModel = (keyField = 'seedKey') => {
  const rows = [];
  let seq = 1;

  return {
    rows,
    async updateOne(filter, update, options = {}) {
      const idx = rows.findIndex((row) => row[keyField] === filter[keyField]);
      if (idx === -1 && options.upsert) {
        rows.push({ _id: `id_${seq++}`, ...(update.$setOnInsert || {}), ...(update.$set || {}) });
      } else if (idx !== -1 && update.$set) {
        rows[idx] = { ...rows[idx], ...update.$set };
      }
    },
    async find(filter) {
      const targetKeys = filter?.seedKey?.$in;
      if (!Array.isArray(targetKeys)) return rows;
      return rows.filter((row) => targetKeys.includes(row.seedKey));
    },
  };
};

test('seedPlatformAdminAccount enforces password length, hashes secret, is idempotent, and blocks duplicates', async () => {
  const store = [];
  const mockUserModel = {
    async findOne(query) {
      return store.find((u) => u.isPlatformAdmin === query.isPlatformAdmin) || null;
    },
    async create(payload) {
      const doc = { _id: 'pa_1', ...payload };
      store.push(doc);
      return doc;
    },
  };

  await assert.rejects(
    () =>
      seedPlatformAdminAccount({
        email: 'admin@puriwushu.org',
        password: 'short',
        userModel: mockUserModel,
      }),
    /at least 12 characters/,
  );

  const first = await seedPlatformAdminAccount({
    email: 'admin@puriwushu.org',
    password: 'StrongPassword#2026',
    userModel: mockUserModel,
  });
  assert.deepEqual(first, { created: true, email: 'admin@puriwushu.org' });
  assert.equal(store.length, 1);
  assert.notEqual(store[0].passwordHash, 'StrongPassword#2026');
  assert.ok(store[0].passwordHash.startsWith('$2'));

  const second = await seedPlatformAdminAccount({
    email: 'admin@puriwushu.org',
    password: 'StrongPassword#2026',
    userModel: mockUserModel,
  });
  assert.deepEqual(second, { created: false, email: 'admin@puriwushu.org' });
  assert.equal(store.length, 1);

  await assert.rejects(
    () =>
      seedPlatformAdminAccount({
        email: 'other@puriwushu.org',
        password: 'StrongPassword#2026',
        userModel: mockUserModel,
      }),
    /Refusing to create a second Platform Admin/,
  );
});

test('buildSeedDatasets converts Phase 1 datasets cleanly without videos or duplicated footer sources', () => {
  const dataset = buildSeedDatasets();
  assert.equal(dataset.oneSections.length, 11);

  const footer = dataset.oneSections.find((s) => s.sectionKey === 'footer')?.content;
  assert.ok(footer);
  assert.equal('footerLogo' in footer, false);
  assert.equal('quickLinks' in footer, false);
  assert.equal('footerContactLines' in footer, false);

  assert.equal(dataset.galleryPhotos.length, 15);
  assert.ok(dataset.news.every((item) => item.publicationDate instanceof Date));
  assert.ok(
    dataset.events.every(
      (item) => item.startDate instanceof Date && item.endDate >= item.startDate,
    ),
  );
});

test('seedWebsiteContent is strictly idempotent when run twice', async () => {
  const dataset = buildSeedDatasets();
  const models = {
    WebsiteSettingsModel: createMemoryModel('settingsKey'),
    SiteContentOneModel: createMemoryModel('sectionKey'),
    LiveUpdateModel: createMemoryModel(),
    TestimonialModel: createMemoryModel(),
    PartnerModel: createMemoryModel(),
    AssociationMemberModel: createMemoryModel(),
    DojoModel: createMemoryModel(),
    DojoGalleryItemModel: createMemoryModel(),
    DojoTestimonialModel: createMemoryModel(),
    EventModel: createMemoryModel(),
    SubEventModel: createMemoryModel(),
    AchievementModel: createMemoryModel(),
    RecognitionModel: createMemoryModel(),
    SpotlightModel: createMemoryModel(),
    NewsArticleModel: createMemoryModel(),
    AnnouncementModel: createMemoryModel(),
    GalleryAlbumModel: createMemoryModel(),
    GalleryPhotoModel: createMemoryModel(),
    FaqItemModel: createMemoryModel(),
  };

  await seedWebsiteContent({ dataset, models });
  const countsAfterFirst = Object.values(models).map((m) => m.rows.length);

  await seedWebsiteContent({ dataset, models });
  const countsAfterSecond = Object.values(models).map((m) => m.rows.length);

  assert.deepEqual(countsAfterSecond, countsAfterFirst);
  assert.equal(
    models.GalleryPhotoModel.rows.every((p) => Boolean(p.parentAlbumId)),
    true,
  );
  const memberWithParent = models.AssociationMemberModel.rows.find(
    (m) => m.seedKey === 'vice-president',
  );
  assert.ok(memberWithParent?.reportsTo);
});

test('every built seed record passes strict Mongoose schema validation offline', async () => {
  const { defaultSeedModels } = await import('../src/services/seedService.js');
  const mongoose = (await import('mongoose')).default;
  const dataset = buildSeedDatasets();
  const fakeId = new mongoose.Types.ObjectId();

  const validations = [
    [defaultSeedModels.WebsiteSettingsModel, [dataset.settings]],
    [defaultSeedModels.SiteContentOneModel, dataset.oneSections],
    [defaultSeedModels.LiveUpdateModel, dataset.liveUpdates],
    [defaultSeedModels.TestimonialModel, dataset.testimonials],
    [defaultSeedModels.PartnerModel, dataset.partners],
    [defaultSeedModels.AssociationMemberModel, dataset.members],
    [defaultSeedModels.DojoModel, dataset.dojos],
    [
      defaultSeedModels.DojoGalleryItemModel,
      dataset.dojoGalleryItems.map((x) => ({ ...x, dojoId: fakeId })),
    ],
    [
      defaultSeedModels.DojoTestimonialModel,
      dataset.dojoTestimonials.map((x) => ({ ...x, dojoId: fakeId })),
    ],
    [defaultSeedModels.EventModel, dataset.events],
    [
      defaultSeedModels.SubEventModel,
      dataset.subEvents.map((x) => ({ ...x, parentEventId: fakeId })),
    ],
    [defaultSeedModels.AchievementModel, dataset.achievements],
    [defaultSeedModels.RecognitionModel, dataset.recognitions],
    [defaultSeedModels.SpotlightModel, dataset.spotlights],
    [defaultSeedModels.NewsArticleModel, dataset.news],
    [defaultSeedModels.AnnouncementModel, dataset.announcements],
    [defaultSeedModels.GalleryAlbumModel, dataset.albums],
    [
      defaultSeedModels.GalleryPhotoModel,
      dataset.galleryPhotos.map((x) => ({ ...x, parentAlbumId: fakeId })),
    ],
    [defaultSeedModels.FaqItemModel, dataset.faqs],
  ];

  for (const [Model, rows] of validations) {
    for (const row of rows) {
      await new Model(row).validate();
    }
  }
});
